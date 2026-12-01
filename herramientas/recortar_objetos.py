"""Recorta los objetos de época de su fondo para exhibirlos en 3D dentro de las vitrinas.
Usa rembg (modelo isnet-general-use). Escribe public/salas/NN/objeto-K-recorte.webp con transparencia.
Uso: python herramientas/recortar_objetos.py <carpeta con objeto-NN-K.png>"""
import glob, os, re, sys
import numpy as np
from PIL import Image
from rembg import new_session, remove

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sesion = new_session('isnet-general-use')
for ruta in sorted(glob.glob(os.path.join(sys.argv[1], '*objeto-*.png'))):
    n, k = re.search(r'objeto-(\d+)-(\d)\.png$', ruta).groups()
    im = Image.open(ruta).convert('RGB')
    im.thumbnail((1024, 1024))
    out = remove(im, session=sesion, post_process_mask=True)
    a = np.array(out)[..., 3]
    ys, xs = np.where(a > 20)
    out = out.crop((max(xs.min() - 6, 0), max(ys.min() - 6, 0), xs.max() + 6, ys.max() + 6))
    out.thumbnail((512, 512))
    out.save(os.path.join(RAIZ, 'public', 'salas', n, f'objeto-{k}-recorte.webp'), quality=88)
    print(n, k, out.size, flush=True)
