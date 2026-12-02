"""Ficha de provincia, paso 2 (v2.6o): clima Köppen-Geiger por provincia.
Uso: python3 herramientas/ficha/ficha_koppen.py <Beck_KG_V1_present_0p083.tif> <legend.txt> [salida=raw/ficha_koppen.json]
Fuente: Beck, Zimmermann, McVicar et al. (2018), Present and future Köppen-Geiger climate classification maps at 1-km resolution,
figshare 6396959, licencia CC BY 4.0 (confirmada en la API de figshare). Versión 0.083° (≈9 km), presente.
Coordenadas: misma proyección que ficha_bioma.py (Robinson del mapa, invertida con latfit.json)."""
import sys, os, re, json, numpy as np
from PIL import Image
from pyproj import Transformer

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
tif, legend = sys.argv[1], sys.argv[2]
out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(ROOT, 'raw', 'ficha_koppen.json')

# leyenda: "    1:  Af   Tropical, rainforest  [0 0 255]" -> {1:'Af', ...}
codes = {}
for ln in open(legend, encoding='utf-8', errors='replace'):
    m = re.match(r'\s*(\d+):\s+(\S+)', ln)
    if m: codes[int(m.group(1))] = m.group(2)

# proyección del mapa
W, H, XMAX = 4096, 1755, 17005833.333
S = W / (2 * XMAX)
L = json.load(open(os.path.join(ROOT, 'raw', 'latfit.json')))
lat_t, ypx = np.array(L['lat']), np.array(L['ypx'])
fwd = Transformer.from_crs('EPSG:4326', '+proj=robin +lon_0=0 +x_0=0 +y_0=0 +datum=WGS84 +units=m', always_xy=True)
inv = Transformer.from_crs('+proj=robin +lon_0=0 +x_0=0 +y_0=0 +datum=WGS84 +units=m', 'EPSG:4326', always_xy=True)
gy_t = np.array([fwd.transform(0, la)[1] for la in lat_t])
YMAX = float(np.median(ypx / S + gy_t))
def lonlat(x, y):
    lo, la = inv.transform((x + 0.5) / S - XMAX, YMAX - (y + 0.5) / S)
    return float(lo), float(la)

# ráster: filas de 90 a -90, columnas de -180 a 180
A = np.array(Image.open(tif))
nh, nw = A.shape
R = 3  # vecindario de 7x7 celdas para cubrir costa y océano
def clase(lo, la):
    c = int((lo + 180) / 360 * nw); r = int((90 - la) / 180 * nh)
    c = min(max(c, 0), nw - 1); r = min(max(r, 0), nh - 1)
    v = int(A[r, c])
    if v: return v, False
    for rad in (R, 10, 30):  # costa y islas: se amplía el vecindario hasta encontrar tierra
        win = A[max(0, r - rad):r + rad + 1, max(0, c - rad):c + rad + 1].ravel()
        win = win[win > 0]
        if win.size: return int(np.bincount(win).argmax()), True
    return 0, True

M = json.load(open(os.path.join(ROOT, 'raw', 'map2.json')))
res, costa, sin = {}, 0, 0
for rid, r in M['regions'].items():
    lo, la = lonlat(*r['c'])
    v, aprox = clase(lo, la)
    if v == 0: sin += 1; res[rid] = None; continue
    if aprox: costa += 1
    res[rid] = codes.get(v, '?')
json.dump({'fuente': 'Beck et al. (2018), figshare 6396959, CC BY 4.0', 'version': 'presente 0.083°',
           'provincias': res}, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
print('provincias:', len(res), '| aproximadas (costa, vecindario):', costa, '| sin dato:', sin, '| salida:', out)
