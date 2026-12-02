# Render 3D de provincias (atlas/scn3d)

Herramienta para regenerar las imágenes 3D de las provincias. No forma parte del juego: `imperio.html` no la usa.

Las imágenes finales están en `atlas/scn3d/<ID>.webp` (556×314). Esta carpeta contiene lo necesario para rehacer los renders de las provincias secas (desierto `scnGround = 1` y tundra `scnGround = 2`).

## Contenido

- `www/index.html`: escena three.js. Replica la disposición de `scnSVG` (`src/ui_v26s.js`): misma semilla FNV-1a por provincia, misma cuadrícula, calzada con aceras, farolas, niveles de edificio por población y vegetación por bioma. Cámara isométrica 2:1 (yaw 45°, pitch 30°).
- `www/models/*.glb`: 30 modelos del pack «Low Poly Desert Buildings» (Anker's Assets, CC0 1.0), convertidos de FBX.
- `convert.mjs`: conversión FBX → GLB con three.js. Uso: `node convert.mjs www/models <archivos.fbx...>` (sólo si se quiere rehacer los GLB desde el zip original).
- `dump.js`: extrae de `imperio.html` los datos de provincia (bioma, suelo, cubierta, población) a `provs.json`.
- `runner.js`: renderiza con Playwright las provincias secas a una carpeta de salida.
- Licencia y origen: `atlas/LICENCIA_desierto_anker.txt`.

## Pasos

```sh
cd herramientas/render3d
npm install          # instala three@0.160.0
sh preparar.sh       # copia three.js, GLTFLoader y el atlas de suelo a www/
cd ../.. && node build.js && cd herramientas/render3d   # genera imperio.html (necesario para dump.js)
node dump.js         # crea provs.json (3.422 provincias; 400 secas)
npm run servir &     # sirve www/ en http://127.0.0.1:8765
node runner.js /ruta/de/salida all     # o una lista de IDs: AFG10,AUS8
```

Variables opcionales: `PLAYWRIGHT_PATH` (ruta al paquete `playwright` si no está instalado en el proyecto), `CHROME_PATH` (ejecutable de Chromium) y `RENDER_URL`.

Para pasar las salidas a la app: copiar `<salida>/<ID>.webp` a `atlas/scn3d/`.
