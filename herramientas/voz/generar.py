"""Genera la narración del museo con la voz clonada de la guía (XTTS-v2).

Uso:  python herramientas/voz/generar.py [filtro ...]
  - Lee herramientas/voz/textos.json  (archivo destino + texto).
  - Usa herramientas/voz/muestra.flac como voz de referencia.
  - Escribe public/<archivo>.mp3.  Con filtros, sólo los archivos que contengan alguno.

Corre en GitHub Actions (.github/workflows/voz.yml) porque necesita descargar el modelo.
"""
import json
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

    silencio = np.zeros(int(SR * 0.32), dtype=np.float32)
    for t in textos:
        inicio = time.time()
        trozos = []
        for f in frases(t['texto']):
            out = modelo.inference(
                f, 'es', gpt, voz,
                temperature=0.6, top_p=0.85, top_k=50, repetition_penalty=10.0, speed=1.0,
                enable_text_splitting=False,
            )
            trozos += [np.asarray(out['wav'], dtype=np.float32), silencio]
        wav = np.concatenate(trozos[:-1])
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
