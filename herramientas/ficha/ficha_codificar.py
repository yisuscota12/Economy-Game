"""Ficha de provincia, paso 6 (v2.6p): genera src/ficha_data.js con las lentes de bioma, clima y cobertura.
Uso: python3 herramientas/ficha/ficha_codificar.py
Entradas: raw/map2.json (orden de provincias), raw/ficha_bioma.json, raw/ficha_koppen.json, raw/ficha_cobertura.json.
Salida: src/ficha_data.js (≈40 KB; no se lee a mano). Índices pequeños por provincia, en el mismo orden que raw/map2.json."""
import json, os
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
def leer(p): return json.load(open(os.path.join(ROOT, p), encoding='utf-8'))
regs = leer('raw/map2.json')['regions']
keys = list(regs.keys())
soc = leer('raw/ficha_sociedad.json')['paises']
cor = leer('raw/ficha_corrupcion.json')['paises']
bio = leer('raw/ficha_bioma.json')['provincias']
kop = leer('raw/ficha_koppen.json')['provincias']
cub = leer('raw/ficha_cobertura.json')['provincias']
kop_nombres = sorted({v for v in kop.values() if v})
kop_idx = {n: i for i, n in enumerate(kop_nombres)}
cub_clases = [10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100]
cub_idx = {c: i for i, c in enumerate(cub_clases)}
B = []; K = []; C = []; S = []; R = []
for k in keys:
    b = bio.get(k); B.append(b[0] if b else 0)                   # 1..14, 0 = sin dato
    K.append(kop_idx.get(kop.get(k), 255) if kop.get(k) else 255)  # 255 = sin dato
    c = cub.get(k); C.append(cub_idx.get(c[0], 255) if c else 255)
    camas = soc.get(regs[k]['n'], {}).get('camas_hospital_1000')            # camas por 1,000 hab. (dato nacional)
    S.append(min(250, round(camas[0] * 10)) if camas else 255)              # décimas de cama por 1,000; 255 = sin dato
    c2 = cor.get(regs[k]['n'])
    R.append(round(100 - c2[0]) if c2 else 255)                             # riesgo de corrupción 0-100 (100 - puntuación WGI); 255 = sin dato
js = f"""/* generado por herramientas/ficha/ficha_codificar.py (v2.6p). No editar a mano. */
const FICHA_KEYS = {json.dumps(','.join(keys))}.split(',');
const FICHA_BIO = [{','.join(map(str, B))}];
const FICHA_KOP = [{','.join(map(str, K))}];
const FICHA_KOP_NOMBRES = {json.dumps(kop_nombres)};
const FICHA_CUB = [{','.join(map(str, C))}];
const FICHA_CUB_CLASES = {json.dumps(cub_clases)};
const FICHA_SAL = [{','.join(map(str, S))}];
const FICHA_COR = [{','.join(map(str, R))}];
"""
open(os.path.join(ROOT, 'src', 'ficha_data.js'), 'w', encoding='utf-8').write(js)
print('provincias:', len(keys), '| climas:', len(kop_nombres), '| sin bioma:', B.count(0),
      '| sin clima:', K.count(255), '| sin cobertura:', C.count(255), '| sin camas:', S.count(255), '| sin corrupción:', R.count(255), '| bytes:', len(js))
