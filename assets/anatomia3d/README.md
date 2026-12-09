# Modelos 3D de anatomía

## heart.glb (corazón)
- Fuente: NIH 3D, entrada 3DPX-001549 (https://3d.nih.gov/entries/3DPX-001549).
- Licencia: dominio público (según la propia entrada del NIH 3D).
- Procesado: compresión meshopt con `@gltf-transform/cli`; el modelo original pesa 29 MB. En el artefacto va como three/heart_b64.js (base64), porque .glb no se admite como archivo adjunto.

## Librerías de three.js (carpeta three/ del artefacto)
- three.module.min.js, GLTFLoader.js, BufferGeometryUtils.js, meshopt_decoder.module.js: three.js r160, licencia MIT.
- Copyright del proyecto three.js. Ver https://github.com/mrdoob/three.js/blob/r160/LICENSE

Los demás órganos y el esqueleto de la vista 3D son geometría generada por código, sin modelos de terceros.
