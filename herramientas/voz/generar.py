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
    partes = re.split(r'(?<=[.!?…:;])\s+', texto.strip())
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
        while len(p) > 220:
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
    """Ritmo variable: lo breve y lo que pide atención va más despacio."""
    n = len(f.split())
    v = 1.0
    if n <= 5:
        v = 0.9
    elif f.strip().startswith('¿') or f.strip().endswith('?'):
        v = 0.95
    elif re.match(r'^(Mira|Observa|Fíjate|Imagina|Respira|Sigue|Ahora|Detente|Escucha)', f.strip()):
        v = 0.94
    elif n > 24:
        v = 1.03
    return v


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


def main() -> None:
    filtros = sys.argv[1:]
    textos = json.load(open(os.path.join(AQUI, 'textos.json'), encoding='utf-8'))
    if filtros:
        textos = [t for t in textos if any(f in t['archivo'] for f in filtros)]
    print(f'{len(textos)} audios por generar', flush=True)

    api = TTS('tts_models/multilingual/multi-dataset/xtts_v2').to('cpu')
    modelo = api.synthesizer.tts_model
    gpt, voz = modelo.get_conditioning_latents(
        audio_path=[os.path.join(AQUI, 'muestra.flac')], gpt_cond_len=30, max_ref_length=30
    )

    pausas = cargar_pausas()
    for t in textos:
        inicio = time.time()
        lista = frases(t['texto'])
        rng = random.Random(t['archivo'])  # mismas pausas en cada corrida
        trozos = []
        desde_respiro = 0
        for i, f in enumerate(lista):
            out = modelo.inference(
                f, 'es', gpt, voz,
                temperature=0.78, top_p=0.9, top_k=60, repetition_penalty=9.0,
                speed=velocidad(f), enable_text_splitting=False,
            )
            w = recortar(np.asarray(out['wav'], dtype=np.float32))
            trozos.append(w)
            if i == len(lista) - 1:
                break
            # pausa según la puntuación y el peso de lo que viene
            sig = lista[i + 1]
            dur = {'?': 0.75, '!': 0.7, ':': 0.45, ';': 0.5}.get(f.rstrip()[-1], 0.55)
            if f.rstrip().endswith(','):
                dur = 0.3
            if len(f.split()) <= 5 or len(sig.split()) <= 5:
                dur += 0.25  # frases cortas: dejar que respiren
            dur += rng.uniform(-0.08, 0.12)
            desde_respiro += len(f.split())
            respira = desde_respiro >= 22 and dur >= 0.5
            if respira:
                desde_respiro = 0
                dur = max(dur, 0.75)
            nivel = float(np.sqrt(np.mean(w ** 2)) + 1e-6)
            trozos.append(pausa(pausas, dur, respira, nivel, rng))
        wav = np.concatenate(trozos)
        destino = os.path.join(RAIZ, 'public', t['archivo'])
        os.makedirs(os.path.dirname(destino), exist_ok=True)
        with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
            sf.write(tmp.name, wav, SR)
            subprocess.run(
                ['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp.name,
                 '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '96k', destino],
                check=True,
            )
        dur = len(wav) / SR
        print(f'{t["archivo"]}: {dur:.1f} s de audio en {time.time() - inicio:.0f} s', flush=True)


if __name__ == '__main__':
    main()
