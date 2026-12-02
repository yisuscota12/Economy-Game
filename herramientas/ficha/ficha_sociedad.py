"""Ficha de provincia, paso 5 (v2.6o): indicadores de sociedad a nivel NACIONAL, asignados a cada provincia de su país.
Uso: python3 herramientas/ficha/ficha_sociedad.py [salida=raw/ficha_sociedad.json]
Fuente: Banco Mundial, API v2 (api.worldbank.org), licencia CC BY 4.0. Solo los indicadores que tienen el dato al nivel de país;
el Banco Mundial no publica estos datos por provincia, así que la ficha debe mostrarlos como «dato nacional (año)».
Por cada indicador se toma el valor más reciente no nulo de los últimos 10 años."""
import sys, os, json, urllib.request

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'raw', 'ficha_sociedad.json')
INDICADORES = {
    'urbanizacion_pct': 'SP.URB.TOTL.IN.ZS',       # población urbana (% del total)
    'agua_potable_pct': 'SH.H2O.BASW.ZS',           # acceso básico a agua potable (% de la población)
    'pm25_ug_m3': 'EN.ATM.PM25.MC.M3',              # PM2.5 medio anual, µg/m³ (calidad del aire)
    'camas_hospital_1000': 'SH.MED.BEDS.ZS',        # camas hospitalarias por cada 1,000 habitantes
}

def bajar(codigo):
    url = f'https://api.worldbank.org/v2/country/all/indicator/{codigo}?format=json&per_page=20000&mrv=10'
    d = json.loads(urllib.request.urlopen(url, timeout=120).read())
    mejor = {}
    for fila in d[1] or []:
        iso, v, año = fila['countryiso3code'], fila['value'], fila['date']
        if v is None or len(iso) != 3: continue
        if iso not in mejor or int(año) > mejor[iso][1]:
            mejor[iso] = [round(v, 2), int(año)]
    return mejor

datos = {k: bajar(c) for k, c in INDICADORES.items()}
paises = sorted(set().union(*[set(v) for v in datos.values()]))
res = {iso: {k: datos[k][iso] for k in INDICADORES if iso in datos[k]} for iso in paises}
json.dump({'fuente': 'Banco Mundial, API v2, CC BY 4.0', 'nivel': 'nacional',
           'indicadores': INDICADORES, 'paises': res}, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
print('países con al menos un dato:', len(res), '| salida:', out)
for k in INDICADORES:
    print(k, 'países:', len(datos[k]))
