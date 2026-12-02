"""Ficha de provincia, paso 1 (v2.6o): bioma y ecorregión RESOLVE por provincia.
Uso: python3 herramientas/ficha/ficha_bioma.py <ruta a Ecoregions2017.shp> [salida=raw/ficha_bioma.json]
Fuente: RESOLVE Ecoregions 2017 (Dinerstein et al. 2017, BioScience), licencia CC BY 4.0 según Google Earth Engine.
Coordenadas: la proyección del mapa es Robinson (ver reproj.py). Se invierte con latfit.json (y→lat) y XMAX de Robinson.
Precisión estimada: ≈0.05° en longitud y ≈0.3° en latitud (contrastada con Tokio y Ciudad de México)."""
import sys, json, os, numpy as np
from pyproj import Transformer
from shapely.geometry import shape, Point
from shapely.strtree import STRtree
import shapefile

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
shp = sys.argv[1]
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, 'raw', 'ficha_bioma.json')

# --- proyección del mapa (misma que reproj.py / latfit.json) ---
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

# --- ecorregiones ---
rd = shapefile.Reader(shp, encoding='latin-1')
fields = [f[0] for f in rd.fields[1:]]
polys, meta = [], []
for sr, rec in zip(rd.iterShapes(), rd.iterRecords()):
    g = shape(sr.__geo_interface__)
    if not g.is_valid: g = g.buffer(0)
    polys.append(g)
    a = dict(zip(fields, rec))
    meta.append({'biome': int(a['BIOME_NUM']), 'eco': a['ECO_NAME'], 'realm': a['REALM']})
tree = STRtree(polys)

# --- provincias del juego ---
M = json.load(open(os.path.join(ROOT, 'raw', 'map2.json')))
res, miss = {}, 0
for rid, r in M['regions'].items():
    lo, la = lonlat(*r['c'])
    p = Point(lo, la)
    hit = [i for i in tree.query(p) if polys[i].contains(p)]
    if not hit:
        # sin polígono (mar o costa): ecorregión más cercana
        i = int(tree.nearest(p)); miss += 1
    else:
        i = hit[0]
    m = meta[i]
    res[rid] = [m['biome'], m['eco'], round(lo, 3), round(la, 3)]

json.dump({'fuente': 'RESOLVE Ecoregions 2017, CC BY 4.0 (verificar en la fuente original)', 'provincias': res}, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
print('provincias:', len(res), '| sin polígono (cercana):', miss, '| salida:', out)
