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

# Mapa de profundidad de cada objeto (objeto-K-prof.png): volumen redondeado a partir
# de la silueta más un poco de relieve por luminancia. La vitrina 3D lo usa para
# levantar el objeto en relieve, igual que el platillo principal.
import cv2
for f in sorted(glob.glob(os.path.join(RAIZ, 'public', 'salas', '*', 'objeto-*-recorte.webp'))):
    a = np.array(Image.open(f))[..., 3]
    m = (a > 40).astype(np.uint8)
    d = cv2.distanceTransform(m, cv2.DIST_L2, 5)
    p = np.sqrt(d / (d.max() + 1e-6))
    l = cv2.GaussianBlur(cv2.cvtColor(np.array(Image.open(f).convert('RGB')), cv2.COLOR_RGB2GRAY).astype(np.float32) / 255, (0, 0), 3)
    p = cv2.GaussianBlur(np.clip(p * 0.85 + (l - 0.5) * 0.15 * m, 0, 1), (0, 0), 2) * m
    Image.fromarray((p * 255).astype(np.uint8)).save(f.replace('-recorte.webp', '-prof.png'))
