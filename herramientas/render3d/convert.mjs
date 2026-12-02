// Convierte FBX -> GLB con three.js (FBXLoader + GLTFExporter). Solo lee datos binarios.
import fs from 'node:fs';
import path from 'node:path';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { Box3, Vector3 } from 'three';
// Polyfill mínimo de FileReader (GLTFExporter lo usa en modo binario).
globalThis.FileReader = class {
  readAsArrayBuffer(blob) { blob.arrayBuffer().then((ab) => { this.result = ab; this.onloadend && this.onloadend(); this.onload && this.onload(); }); }
  readAsDataURL(blob) { blob.arrayBuffer().then((ab) => { this.result = 'data:' + (blob.type||'application/octet-stream') + ';base64,' + Buffer.from(ab).toString('base64'); this.onloadend && this.onloadend(); this.onload && this.onload(); }); }
};
const [,, outDir, ...files] = process.argv;
fs.mkdirSync(outDir, { recursive: true });
for (const f of files) {
  const buf = fs.readFileSync(f);
  const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
  const obj = new FBXLoader().parse(ab, '');
  const box = new Box3().setFromObject(obj);
  const size = new Vector3(); box.getSize(size);
  const glb = await new Promise((res, rej) => new GLTFExporter().parse(obj, res, rej, { binary: true }));
  const name = path.basename(f, '.fbx').replace(/\s+/g, '_');
  fs.writeFileSync(path.join(outDir, name + '.glb'), Buffer.from(glb));
  console.log(name, 'size', size.x.toFixed(1), size.y.toFixed(1), size.z.toFixed(1), 'bytes', glb.byteLength);
}
