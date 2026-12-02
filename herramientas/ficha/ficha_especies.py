"""Ficha de provincia, paso 4 (v2.6o): especies más registradas por provincia (fauna y flora) desde GBIF.
Uso: python3 herramientas/ficha/ficha_especies.py [--limite N] [salida=raw/ficha_especies.json]
Fuente: GBIF (api.gbif.org). Solo registros con licencia CC0 1.0 o CC BY 4.0 (filtro en la consulta).
Método: caja de la provincia (raw/map2.json, campo bb convertido a lon/lat) → top 3 especies de Animalia (reino 1)
y top 3 de Plantae (reino 6) por número de registros. Aviso: el conteo refleja dónde se observa más, no solo
lo emblemático; el juego debe presentar estas especies como «registradas más en esta zona», no como endémicas."""
import sys, os, json, time, argparse, urllib.request, urllib.parse, numpy as np
from pyproj import Transformer

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
ap = argparse.ArgumentParser()
ap.add_argument('salida', nargs='?', default=os.path.join(ROOT, 'raw', 'ficha_especies.json'))
ap.add_argument('--limite', type=int, default=0)
ap.add_argument('--segundos', type=int, default=0, help='parar con punto de control tras N segundos (0 = sin límite)')
args = ap.parse_args()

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

GET = lambda url: json.loads(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'economy-game-ficha/1.0'}), timeout=60).read())
LIC = '&license=CC0_1_0&license=CC_BY_4_0&hasCoordinate=true'
nombres = {}
def nombre(key):
    if key not in nombres:
        try:
            d = GET(f'https://api.gbif.org/v1/species/{key}')
            nombres[key] = {'sp': d.get('species') or d.get('canonicalName') or str(key), 'es': d.get('vernacularName') or None}
        except Exception:
            nombres[key] = {'sp': str(key), 'es': None}
    return nombres[key]

# cultivos y animales domésticos: GBIF los registra igual que la fauna y la flora silvestres; se excluyen.
# AVISO: la lista no es exhaustiva; la flora necesita revisión de un botánico antes de publicar.
EXCLUIR = {'Triticum aestivum','Hordeum vulgare','Oryza sativa','Zea mays','Glycine max','Cicer arietinum',
  'Solanum tuberosum','Solanum lycopersicum','Vitis vinifera','Malus domestica','Citrus sinensis','Saccharum officinarum',
  'Sorghum bicolor','Gossypium hirsutum','Brassica napus','Helianthus annuus','Phaseolus vulgaris','Pisum sativum',
  'Lens culinaris','Cucumis sativus','Coffea arabica','Musa acuminata','Manihot esculenta','Prunus persica','Prunus dulcis',
  'Olea europaea','Triticum turgidum','Avena sativa','Vicia faba','Vicia lens','Medicago sativa','Lathyrus sativus','Secale cereale','Hordeum distichon','Ficus carica','Punica granatum','Cucurbita pepo','Capsicum annuum','Allium cepa','Allium sativum',
  'Homo sapiens','Bos taurus','Ovis aries','Capra hircus','Gallus gallus','Canis lupus familiaris','Felis catus',
  'Equus caballus','Sus scrofa domesticus','Camelus dromedarius','Bubalus bubalis','Cavia porcellus','Apis mellifera'}

def top(reino, geo):
    for intento in range(4):
        out = _top(reino, geo)
        if out is not None: return out
        time.sleep(4 * (intento + 1))
    return None

def _top(reino, geo):
    url = ('https://api.gbif.org/v1/occurrence/search?limit=0&taxonRank=SPECIES&facet=speciesKey&facetLimit=15'
           f'&kingdomKey={reino}{LIC}&geometry={urllib.parse.quote(geo)}')
    try:
        d = GET(url)
    except Exception:
        return None
    f = d.get('facets', [])
    if not f: return []
    out = []
    for c in f[0]['counts']:
        e = {'key': int(c['name']), 'n': c['count'], **nombre(int(c['name']))}
        if e['sp'] in EXCLUIR: continue
        out.append(e)
        if len(out) == 3: break
    return out

M = json.load(open(os.path.join(ROOT, 'raw', 'map2.json')))['regions']
items = list(M.items())
if args.limite: items = items[:args.limite]

# punto de control: provincias ya consultadas y caché de nombres; se guarda cada 25 provincias
CKPT = args.salida + '.ckpt.json'
res, fallos = {}, 0
if os.path.exists(CKPT):
    C = json.load(open(CKPT, encoding='utf-8'))
    res, nombres = C['provincias'], {int(k): v for k, v in C['nombres'].items()}
    print('retomando desde el punto de control: provincias ya consultadas', len(res), flush=True)

def guardar_control():
    tmp = CKPT + '.tmp'
    json.dump({'provincias': res, 'nombres': {str(k): v for k, v in nombres.items()}},
              open(tmp, 'w', encoding='utf-8'), ensure_ascii=False)
    os.replace(tmp, CKPT)

from concurrent.futures import ThreadPoolExecutor
def procesar(rid, r):
    x0, y0, x1, y1 = r['bb']
    p = [lonlat(x0, y0), lonlat(x1, y0), lonlat(x1, y1), lonlat(x0, y1), lonlat(x0, y0)]
    if any(not all(np.isfinite(v) for v in q) for q in p):
        return rid, 'nulo', None
    # GBIF rechaza cajas degeneradas (provincias muy pequeñas): se da un mínimo de 0.1° por lado
    lons = [q[0] for q in p]; lats = [q[1] for q in p]
    cx, cy = (min(lons) + max(lons)) / 2, (min(lats) + max(lats)) / 2
    hw = max((max(lons) - min(lons)) / 2, 0.05); hh = max((max(lats) - min(lats)) / 2, 0.05)
    rect = [(cx - hw, cy - hh), (cx + hw, cy - hh), (cx + hw, cy + hh), (cx - hw, cy + hh), (cx - hw, cy - hh)]
    geo = 'POLYGON((' + ','.join(f'{lo:.4f} {la:.4f}' for lo, la in rect) + '))'
    fa, fl = top(1, geo), top(6, geo)
    if fa is None or fl is None:
        return rid, 'fallo', None          # no se guarda: se reintenta al retomar
    return rid, 'ok', {'fauna': fa, 'flora': fl}

pendientes = [(rid, r) for rid, r in items if rid not in res]
T0 = time.time()
with ThreadPoolExecutor(max_workers=6) as pool:
    for i in range(0, len(pendientes), 24):
        if args.segundos and time.time() - T0 > args.segundos:
            guardar_control(); print('pausa con punto de control. provincias:', len(res), flush=True); raise SystemExit(0)
        for rid, estado, val in pool.map(lambda a: procesar(*a), pendientes[i:i + 24]):
            if estado == 'nulo': res[rid] = None
            elif estado == 'ok': res[rid] = val
            else: fallos += 1
        guardar_control(); print('provincias:', len(res), flush=True)
guardar_control()
json.dump({'fuente': 'GBIF (CC0 / CC BY 4.0), conteo de registros en la caja de la provincia',
           'nota': 'conteo de observación, no de endemismo', 'provincias': res},
          open(args.salida, 'w'), ensure_ascii=False, separators=(',', ':'))
print('listas:', sum(1 for v in res.values() if v), '| fallos de red:', fallos, '| nombres:', len(nombres), '| salida:', args.salida)
