# Modelos 3D de anatomía

## heart.glb (corazón)
- Fuente: NIH 3D, entrada 3DPX-001549 (https://3d.nih.gov/entries/3DPX-001549).
- Licencia: dominio público (según la propia entrada del NIH 3D).
- Procesado: compresión meshopt con `@gltf-transform/cli`; el modelo original pesa 29 MB. En el artefacto va como three/heart_b64.js (base64), porque .glb no se admite como archivo adjunto.

## Librerías de three.js (carpeta three/ del artefacto)
- three.module.min.js, GLTFLoader.js, BufferGeometryUtils.js, meshopt_decoder.module.js: three.js r160, licencia MIT.
- Copyright del proyecto three.js. Ver https://github.com/mrdoob/three.js/blob/r160/LICENSE

Los demás órganos y el esqueleto de la vista 3D son geometría generada por código, sin modelos de terceros.

## skeleton.glb (esqueleto)
- Fuente: NIH 3D, entrada 3DPX-016838 (https://3d.nih.gov/entries/3DPX-016838), creado con My Segmenter.
- Licencia: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Crédito obligatorio: "Esqueleto: NIH 3D, 3DPX-016838, CC BY 4.0".
- Procesado: compresión meshopt con `@gltf-transform/cli`; el original pesa 44.7 MB.

## lung_vh.glb (pulmón)
- Fuente: NIH 3D, entrada 3DPX-021008 (https://3d.nih.gov/entries/3DPX-021008), a partir de datos Visible Human de la National Library of Medicine.
- Licencia: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Crédito obligatorio: "Pulmón: NIH 3D, 3DPX-021008, Visible Human (NLM), CC BY 4.0".
- Procesado: compresión meshopt con `@gltf-transform/cli`; el original pesa 21.3 MB. Se usa un lado y su reflejo para el otro.
- Descartado: 3DPX-021148 (árbol bronquial sin tejido pulmonar).

### Modificación del esqueleto (CC BY 4.0)
- El archivo skeleton.glb de arriba está modificado respecto al original del NIH: los antebrazos y las manos se giraron alrededor de los codos para que los brazos queden junto al cuerpo (postura anatómica aproximada). La malla es de una sola pieza, sin huesos articulados.
