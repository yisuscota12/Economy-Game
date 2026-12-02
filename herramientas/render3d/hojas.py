#!/usr/bin/env python3
"""Empaqueta los render 3D de provincia (atlas/scn3d/<ID>.webp, 556x314) en hojas de 48 provincias.

Cada hoja es una cuadrícula de 6 columnas × 8 filas (3.336 × 2.512 px) en atlas/scn3d_hojas/h<NN>.webp.
El orden de las provincias es el de herramientas/render3d/provs.json (el orden del juego).
Uso: python3 hojas.py [--calidad 92]
Escribe también el índice que usa src/ui_v26s.js (SCN3D_IDS) en hojas_indice.js.
"""
import argparse
import json
import os
import re
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
W, H, COLS, ROWS = 556, 314, 6, 8
PER = COLS * ROWS


def nombre(idjuego):
    # mismo nombre de archivo que usa el juego: id.replace(/[^\w-]/g,'_')
    return re.sub(r'[^\w-]', '_', idjuego)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--calidad', type=int, default=92)
    ap.add_argument('--salida', default=os.path.join(REPO, 'atlas', 'scn3d_hojas'))
    args = ap.parse_args()
    provs = json.load(open(os.path.join(HERE, 'provs.json'), encoding='utf-8'))
    ids = [p['id'] for p in provs]
    fuente = os.path.join(REPO, 'atlas', 'scn3d')
    os.makedirs(args.salida, exist_ok=True)
    for h in range((len(ids) + PER - 1) // PER):
        grupo = ids[h * PER:(h + 1) * PER]
        hoja = Image.new('RGB', (COLS * W, ROWS * H), (0, 0, 0))
        for i, idj in enumerate(grupo):
            im = Image.open(os.path.join(fuente, nombre(idj) + '.webp')).convert('RGB')
            hoja.paste(im, ((i % COLS) * W, (i // COLS) * H))
        hoja.save(os.path.join(args.salida, 'h%02d.webp' % h), 'WEBP', quality=args.calidad, method=6)
    # índice: id del juego -> posición (la hoja y la celda se derivan de la posición)
    with open(os.path.join(HERE, 'hojas_indice.js'), 'w', encoding='utf-8') as f:
        f.write("const SCN3D_IDS='" + ','.join(ids) + "'.split(',');\n")
    print('hojas', (len(ids) + PER - 1) // PER, 'provincias', len(ids))


if __name__ == '__main__':
    main()
