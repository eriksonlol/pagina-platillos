"""Genera la narración del museo con la voz clonada de la guía (XTTS-v2).

Uso:  python herramientas/voz/generar.py [filtro ...]
  - Lee herramientas/voz/textos.json  (archivo destino + texto).
  - Usa herramientas/voz/muestra.flac como voz de referencia.
  - Escribe public/<archivo>.mp3.  Con filtros, sólo los archivos que contengan alguno.

Corre en GitHub Actions (.github/workflows/voz.yml) porque necesita descargar el modelo.
"""
import json
import random
import os
import re
import subprocess
import sys
import tempfile
import time

import numpy as np
import soundfile as sf
import torch
from TTS.api import TTS

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(os.path.dirname(AQUI))
SR = 24000

torch.set_num_threads(os.cpu_count() or 4)
torch.manual_seed(7)


def frases(texto: str) -> list[str]:
    """Parte en oraciones (XTTS en español rinde mejor con fragmentos cortos)."""
    partes = re.split(r'(?<=[.!?…])\s+', texto.strip())
    # frases de una o dos palabras se pegan a la siguiente: XTTS divaga con textos tan cortos
    juntas: list[str] = []
    for p in partes:
        if juntas and len(juntas[-1].split()) <= 2:
            juntas[-1] = juntas[-1] + ' ' + p
        else:
            juntas.append(p)
    partes = juntas
    salida: list[str] = []
    for p in partes:
        # oraciones muy largas: se cortan en la coma más cercana a la mitad
        while len(p) > 235:
            comas = [m.start() for m in re.finditer(r',\s', p)]
            if not comas:
                break
            c = min(comas, key=lambda i: abs(i - len(p) / 2))
            salida.append(p[: c + 1].strip())
            p = p[c + 1 :].strip()
        if p:
            salida.append(p)
    return salida


def velocidad(f: str) -> float:
    """Ritmo estable de guía: sólo lo muy breve o las preguntas van apenas más despacio.
    (Velocidades lejos de 1.0 producen arrastres y titubeos en XTTS.)"""
    if len(f.split()) <= 6 or f.strip().endswith('?'):
        return 0.99
    return 1.03  # paso seguro de guía


def puntaje(w: np.ndarray, f: str, ritmo: float) -> float:
    """Menor es mejor. Castiga duración anómala (titubeos, repeticiones, palabras
    alargadas) y silencios largos a mitad de la frase (cortes abruptos)."""
    esperado = len(f) / ritmo
    dur = len(w) / SR
    p = abs(np.log(dur / esperado))
    h = int(SR * 0.02)
    marcos = len(w) // h
    if marcos < 10:
        return 9.0
    rms = np.sqrt(np.mean(w[: marcos * h].reshape(marcos, h) ** 2, axis=1))
    callado = rms < 0.06 * np.percentile(rms, 90)
    racha = 0
    for c in callado[5:-5]:
        racha = racha + 1 if c else 0
        if racha == 17:  # 0.34 s de silencio dentro de la frase
            p += 0.5
    return float(p)


def recortar(w: np.ndarray) -> np.ndarray:
    """Quita el silencio digital al inicio y al final de cada frase generada."""
    umbral = 0.01 * np.max(np.abs(w))
    idx = np.where(np.abs(w) > umbral)[0]
    if len(idx) == 0:
        return w
    a = max(idx[0] - int(SR * 0.03), 0)
    b = min(idx[-1] + int(SR * 0.08), len(w))
    return w[a:b]


def cargar_pausas() -> list[dict]:
    """Pausas reales de la muestra de voz (con su aire y sus respiraciones)."""
    carpeta = os.path.join(AQUI, 'pausas')
    indice = json.load(open(os.path.join(carpeta, 'indice.json')))
    for p in indice:
        audio, sr = sf.read(os.path.join(carpeta, p['archivo']), dtype='float32')
        if sr != SR:
            import librosa
            audio = librosa.resample(audio, orig_sr=sr, target_sr=SR)
        p['audio'] = audio
    return indice


def pausa(pausas: list[dict], dur: float, respira: bool, nivel: float, rng: random.Random) -> np.ndarray:
    """Una pausa de la duración pedida, tomada de la muestra y ajustada al nivel de la voz."""
    tipo = 'respiro' if respira else 'silencio'
    candidatas = [p for p in pausas if p['tipo'] == tipo and p['dur'] >= dur * 0.8] or \
        [p for p in pausas if p['dur'] >= dur * 0.8] or pausas
    p = rng.choice(candidatas)
    n = int(SR * dur)
    a = p['audio']
    if respira:
        seg = a[-n:] if len(a) >= n else a  # la inhalación suele ir al final de la pausa
    else:
        seg = a[:n]
    if len(seg) < n:
        seg = np.concatenate([np.zeros(n - len(seg), dtype=np.float32), seg])
    seg = seg.copy()
    f = int(SR * 0.03)
    seg[:f] *= np.linspace(0, 1, f)
    seg[-f:] *= np.linspace(1, 0, f)
    return seg * (nivel / 0.1)


BANDAS = [(120, 250, 200), (250, 500, 350), (500, 1000, 700), (1000, 2000, 1400),
          (2000, 4000, 2800), (4000, 6000, 4900)]


def perfil(x: np.ndarray, sr: int) -> np.ndarray:
    """Reparto de energía por bandas (dB relativos) sólo en los tramos con voz."""
    from scipy.signal import welch
    h = int(sr * 0.02)
    n = len(x) // h
    r = np.sqrt(np.mean(x[: n * h].reshape(n, h) ** 2, axis=1))
    voz = np.repeat(r > 0.25 * np.percentile(r, 90), h)
    f, p = welch(x[: len(voz)][voz], sr, nperseg=4096)
    tot = p.sum()
    return np.array([10 * np.log10(p[(f >= a) & (f < b)].sum() / tot) for a, b, _ in BANDAS])


def ecualizacion(wav: np.ndarray, ref: np.ndarray) -> str:
    """EQ que acerca el timbre al de la muestra original (calidez y presencia) y
    recorta por encima de 7 kHz, donde vive la estridencia digital del modelo."""
    dif = ref - perfil(wav, SR)
    dif = np.clip(dif - dif[1], -3, 7)  # 250-500 Hz como ancla
    dif[0] += 1.0  # un poco más de cuerpo en graves-medios
    filtros = [f'equalizer=f={fc}:t=q:w=1:g={g:.1f}' for (_, _, fc), g in zip(BANDAS, dif) if abs(g) > 0.5]
    filtros += ['lowpass=f=8000', 'deesser=i=0.3']
    # vibración del vocoder: reducción de ruido suave; fuerza de narración: compresión
    # que sostiene la voz, cuerpo en graves y una sala pequeña que la vuelve natural
    filtros += ['afftdn=nr=6:nf=-42',
                'acompressor=threshold=-22dB:ratio=2.5:attack=10:release=180:makeup=1.5',
                'equalizer=f=180:t=q:w=1:g=1.5',
                'aecho=0.9:0.8:23|41:0.07|0.04']
    return ','.join(filtros)


def main() -> None:
    filtros = sys.argv[1:]
    textos = json.load(open(os.path.join(AQUI, 'textos.json'), encoding='utf-8'))
    if filtros:
        textos = [t for t in textos if any(f in t['archivo'] for f in filtros)]
    # reparto entre máquinas: PARTE=i, PARTES=n (cargas parecidas por longitud de texto)
    partes = int(os.environ.get('PARTES', '1'))
    if partes > 1:
        parte = int(os.environ['PARTE'])
        cargas = [0] * partes
        mias = []
        for t in sorted(textos, key=lambda t: -len(t['texto'])):
            k = cargas.index(min(cargas))
            cargas[k] += len(t['texto'])
            if k == parte:
                mias.append(t)
        textos = mias
    if not textos:
        print('nada que generar en esta parte')
        return
    print(f'{len(textos)} audios por generar', flush=True)

    api = TTS('tts_models/multilingual/multi-dataset/xtts_v2').to('cpu')
    modelo = api.synthesizer.tts_model
    gpt, voz = modelo.get_conditioning_latents(
        audio_path=[os.path.join(AQUI, 'muestra.flac')], gpt_cond_len=60, gpt_cond_chunk_len=6, max_ref_length=80
    )

    pausas = cargar_pausas()
    muestra, sr_m = sf.read(os.path.join(AQUI, 'muestra.flac'), dtype='float32')
    ref = perfil(muestra, sr_m)
    ritmo, ritmos = 16.0, []  # caracteres por segundo, se ajusta con lo generado
    for t in textos:
        inicio = time.time()
        lista = frases(t['texto'])
        rng = random.Random(t['archivo'])  # mismas pausas en cada corrida
        trozos = []
        desde_respiro = 0
        for i, f in enumerate(lista):
            mejor, mejor_p = None, 99.0
            for intento in range(4):
                out = modelo.inference(
                    f, 'es', gpt, voz,
                    temperature=0.75, top_p=0.85, top_k=50, repetition_penalty=11.0,
                    length_penalty=1.0, speed=velocidad(f), enable_text_splitting=False,
                )
                cand = recortar(np.asarray(out['wav'], dtype=np.float32))
                pc = puntaje(cand, f, ritmo)
                if pc < mejor_p:
                    mejor, mejor_p = cand, pc
                if mejor_p < 0.12:
                    break
            if mejor_p < 0.3:
                ritmos.append(len(f) / (len(mejor) / SR))
                ritmo = float(np.median(ritmos[-40:]))
            if mejor_p >= 0.3:
                print(f'   ! frase dudosa ({mejor_p:.2f}): {f}', flush=True)
            w = mejor
            trozos.append(w)
            if i == len(lista) - 1:
                break
            # pausa según la puntuación y el peso de lo que viene
            sig = lista[i + 1]
            dur = {'?': 0.7, '!': 0.65}.get(f.rstrip()[-1], 0.55)
            if f.rstrip().endswith(','):
                dur = 0.2  # corte de oración larga: casi continuo
            if len(f.split()) <= 5 or len(sig.split()) <= 5:
                dur += 0.15  # frases cortas: un respiro breve
            dur += rng.uniform(-0.05, 0.08)
            desde_respiro += len(f.split())
            respira = desde_respiro >= 22 and dur >= 0.5 and not f.rstrip().endswith(',')
            if respira:
                desde_respiro = 0
                dur = max(dur, 0.75)
            nivel = float(np.sqrt(np.mean(w ** 2)) + 1e-6)
            trozos.append(pausa(pausas, dur, respira, nivel, rng))
        wav = np.concatenate(trozos)
        destino = os.path.join(RAIZ, os.environ.get('SALIDA', 'public'), t['archivo'])
        os.makedirs(os.path.dirname(destino), exist_ok=True)
        with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
            sf.write(tmp.name, wav, SR)
            subprocess.run(
                ['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp.name,
                 '-af', ecualizacion(wav, ref) + ',loudnorm=I=-16:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '96k', destino],
                check=True,
            )
        dur = len(wav) / SR
        print(f'{t["archivo"]}: {dur:.1f} s de audio en {time.time() - inicio:.0f} s', flush=True)


if __name__ == '__main__':
    main()
