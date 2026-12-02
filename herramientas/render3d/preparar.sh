#!/bin/sh
# Copia three.js y el atlas de suelo a www/ (ejecutar tras `npm install` en esta carpeta).
set -e
cd "$(dirname "$0")"
cp node_modules/three/build/three.module.js www/
mkdir -p www/loaders www/utils
cp node_modules/three/examples/jsm/loaders/GLTFLoader.js www/loaders/
cp node_modules/three/examples/jsm/utils/BufferGeometryUtils.js www/utils/
cp ../../atlas/suelo_v26s.webp ../../atlas/calles3d_v26t.webp www/
echo "www/ listo"
