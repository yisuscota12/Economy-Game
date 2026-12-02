"""Ficha de provincia, paso 7 (v2.6q): control de la corrupción a nivel NACIONAL, asignado a cada provincia de su país.
Uso: python3 herramientas/ficha/ficha_corrupcion.py [salida=raw/ficha_corrupcion.json]
Fuente: Worldwide Governance Indicators (WGI), Banco Mundial, API v2, fuente 3, indicador GOV_WGI_CC.SC
(puntuación de control de la corrupción 0–100; más alto = mejor control). Licencia CC BY 4.0 (catálogo de datos del Banco Mundial).
Por cada país se toma el valor más reciente no nulo de 2015–2025. Solo países con código ISO3 (los agregados regionales no entran)."""
import sys, os, json, urllib.request

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'raw', 'ficha_corrupcion.json')
INDICADOR = 'GOV_WGI_CC.SC'
URL = 'https://api.worldbank.org/v2/country/all/indicator/%s?format=json&date=2015:2025&per_page=1000&page=%d'

def pagina(n):
    with urllib.request.urlopen(URL % (INDICADOR, n), timeout=120) as r:
        return json.load(r)

primera = pagina(1)
total_paginas = primera[0]['pages']
filas = list(primera[1] or [])
for n in range(2, total_paginas + 1):
    filas += pagina(n)[1] or []

mejor = {}
for f in filas:
    iso = f.get('countryiso3code')
    if not iso or f.get('value') is None:
        continue
    año = int(f['date'])
    if iso not in mejor or año > mejor[iso][1]:
        mejor[iso] = [round(f['value'], 1), año]

with open(out, 'w', encoding='utf-8') as fh:
    json.dump({'fuente': 'WGI (Banco Mundial), GOV_WGI_CC.SC, 0-100 (más alto = mejor control)',
               'licencia': 'CC BY 4.0', 'paises': mejor}, fh, ensure_ascii=False, separators=(',', ':'))
print('países con dato:', len(mejor), '| páginas:', total_paginas, '| salida:', out)
