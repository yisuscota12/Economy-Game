"""Ficha de provincia, paso 3 (v2.6o): cobertura del suelo ESA WorldCover 2020 v100 por provincia.
Uso: python3 herramientas/ficha/ficha_cobertura.py [--limite N] [--muestras 16] [salida=raw/ficha_cobertura.json]
Fuente: ESA WorldCover 10 m 2020 v100 (Zanaga et al. 2021), licencia CC BY 4.0.
Método: por cada provincia se toman hasta `muestras` píxeles de raw/id.png (distribuidos de forma determinista)
y se leen solo esos puntos del GeoTIFF de cada tesela de 3°, por HTTP con rangos (no se descargan los mosaicos).
La clase de la provincia es la más frecuente entre sus muestras terrestres (sin agua); se guardan también la fracción de esa clase y la fracción de agua."""
import sys, os, json, time, argparse, collections, urllib.request, urllib.error, numpy as np
from PIL import Image
import rasterio
from pyproj import Transformer

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
ap = argparse.ArgumentParser()
ap.add_argument('salida', nargs='?', default=os.path.join(ROOT, 'raw', 'ficha_cobertura.json'))
ap.add_argument('--limite', type=int, default=0, help='procesar solo las N primeras provincias (prueba)')
ap.add_argument('--muestras', type=int, default=16)
ap.add_argument('--segundos', type=int, default=0, help='parar con punto de control tras N segundos (0 = sin límite)')
args = ap.parse_args()

# clases de ESA WorldCover
CLASES = {10:'bosque',20:'matorral',30:'pastizal',40:'cultivo',50:'urbano',60:'suelo desnudo',
          70:'nieve y hielo',80:'agua',90:'humedal herbáceo',95:'manglar',100:'musgo y liquen'}
BASE = 'https://esa-worldcover.s3.eu-central-1.amazonaws.com/v100/2020/map/ESA_WorldCover_10m_2020_v100_{}_Map.tif'

# proyección del mapa (misma que ficha_bioma.py)
W, H, XMAX = 4096, 1755, 17005833.333
S = W / (2 * XMAX)
L = json.load(open(os.path.join(ROOT, 'raw', 'latfit.json')))
lat_t, ypx = np.array(L['lat']), np.array(L['ypx'])
fwd = Transformer.from_crs('EPSG:4326', '+proj=robin +lon_0=0 +x_0=0 +y_0=0 +datum=WGS84 +units=m', always_xy=True)
inv = Transformer.from_crs('+proj=robin +lon_0=0 +x_0=0 +y_0=0 +datum=WGS84 +units=m', 'EPSG:4326', always_xy=True)
gy_t = np.array([fwd.transform(0, la)[1] for la in lat_t])
YMAX = float(np.median(ypx / S + gy_t))
def lonlat_arr(x, y):
    lo, la = inv.transform((x + 0.5) / S - XMAX, YMAX - (y + 0.5) / S)
    return np.asarray(lo), np.asarray(la)

def nombre_tesela(lat, lon):
    la = int(np.floor(lat / 3) * 3); lo = int(np.floor(lon / 3) * 3)
    return f"{'N' if la >= 0 else 'S'}{abs(la):02d}{'E' if lo >= 0 else 'W'}{abs(lo):03d}"

# píxeles por provincia desde id.png
a = np.array(Image.open(os.path.join(ROOT, 'raw', 'id.png')).convert('RGB')).astype(np.int32)
ID = a[..., 0] + 256 * a[..., 1]
order = np.argsort(ID.ravel(), kind='stable')
vals = ID.ravel()[order]
bounds = np.searchsorted(vals, np.arange(vals.max() + 2))
M = json.load(open(os.path.join(ROOT, 'raw', 'map2.json')))['regions']
items = list(M.items())
if args.limite: items = items[:args.limite]

# muestras por provincia y su tesela
puntos = {}   # tesela -> [(rid, lon, lat)]
for rid, r in items:
    i = r['i']
    ids = order[bounds[i]:bounds[i + 1]]
    if ids.size == 0: continue
    k = min(args.muestras, ids.size)
    sel = ids[np.linspace(0, ids.size - 1, k).astype(int)]
    ys, xs = np.divmod(sel, W)
    lo, la = lonlat_arr(xs, ys)
    for lon_, lat_ in zip(lo, la):
        if not (np.isfinite(lon_) and np.isfinite(lat_)): continue  # bordes de Robinson fuera de dominio
        puntos.setdefault(nombre_tesela(lat_, lon_), []).append((rid, float(lon_), float(lat_)))
print('provincias:', len(items), '| teselas necesarias:', len(puntos), flush=True)

# lectura por teselas, con punto de control: se guarda cada 25 teselas y al terminar
CKPT = args.salida + '.ckpt.json'
hechas, sin_tesela = set(), []
conteo = collections.defaultdict(collections.Counter)
if os.path.exists(CKPT):
    C = json.load(open(CKPT, encoding='utf-8'))
    hechas, sin_tesela = set(C['hechas']), C['sin']
    for rid, d in C['conteo'].items(): conteo[rid] = collections.Counter({int(k): v for k, v in d.items()})
    print('retomando desde el punto de control: teselas ya leídas', len(hechas), flush=True)

def guardar_control():
    tmp = CKPT + '.tmp'
    json.dump({'hechas': sorted(hechas), 'sin': sin_tesela,
               'conteo': {r: {str(k): v for k, v in c.items()} for r, c in conteo.items()}},
              open(tmp, 'w', encoding='utf-8'))
    os.replace(tmp, CKPT)

def existe_tesela(url):
    """True si la tesela está publicada, False si da 404 (océano), None si hubo otro error."""
    try:
        urllib.request.urlopen(urllib.request.Request(url, method='HEAD'), timeout=30).close(); return True
    except urllib.error.HTTPError as e:
        return False if e.code == 404 else None
    except Exception:
        return None

def leer_tesela(tesela, pts):
    """Reintenta hasta 4 veces; devuelve la lista de valores o None si no se pudo leer."""
    url = BASE.format(tesela)
    for intento in range(4):
        try:
            with rasterio.open(url) as ds:
                return [int(v[0]) for v in ds.sample([(p[1], p[2]) for p in pts], indexes=1)]
        except Exception:
            time.sleep(5 * (intento + 1))
    return None

from concurrent.futures import ThreadPoolExecutor
pendientes = [(t, pts) for t, pts in sorted(puntos.items()) if t not in hechas]
T0 = time.time()
with ThreadPoolExecutor(max_workers=6) as pool:
    for i in range(0, len(pendientes), 24):
        if args.segundos and time.time() - T0 > args.segundos:
            guardar_control(); print('pausa con punto de control. teselas leídas:', len(hechas), flush=True); raise SystemExit(0)
        lote = pendientes[i:i + 24]
        for tesela, pts, vals_ in pool.map(lambda tp: (tp[0], tp[1], leer_tesela(tp[0], tp[1])), lote):
            if vals_ is None:
                if existe_tesela(BASE.format(tesela)) is False:
                    sin_tesela.append(tesela); hechas.add(tesela)   # océano: no está publicada
            else:
                for (rid, _, _), v in zip(pts, vals_):
                    if v in CLASES: conteo[rid][v] += 1
                hechas.add(tesela)
        guardar_control(); print('teselas leídas:', len(hechas), flush=True)
guardar_control()

# clase dominante TERRESTRE (sin agua) y fracción de agua aparte: el mar dentro de una provincia costera no es su cobertura
res = {}
for rid, _ in items:
    c = conteo.get(rid)
    if not c: res[rid] = None; continue
    total = sum(c.values()); agua = c.get(80, 0) / total
    tierra = {k: v for k, v in c.items() if k != 80}
    if not tierra:
        res[rid] = [80, CLASES[80], 0.0, round(agua, 2)]; continue
    cl, k = max(tierra.items(), key=lambda kv: kv[1])
    res[rid] = [cl, CLASES[cl], round(k / sum(tierra.values()), 2), round(agua, 2)]
json.dump({'fuente': 'ESA WorldCover 2020 v100 (Zanaga et al. 2021), CC BY 4.0', 'muestras': args.muestras,
           'clases': CLASES, 'provincias': res}, open(args.salida, 'w'), ensure_ascii=False, separators=(',', ':'))
print('listas:', sum(1 for v in res.values() if v), 'sin dato:', sum(1 for v in res.values() if not v),
      '| teselas sin publicar (océano):', len(sin_tesela), '| salida:', args.salida)
