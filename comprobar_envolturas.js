// Fase 2 (congelar envolturas): falla si aparece una reasignación TS2630 que no esté en la línea base.
// Uso: node comprobar_envolturas.js          → compara con docs/envolturas_base.json
//      node comprobar_envolturas.js --actualizar → reescribe la línea base (solo tras una migración aprobada)
// Compara por archivo y nombre (no por línea), así que mover código no lo dispara.
const path = require('path'), fs = require('fs');
const ROOT = __dirname;
const ts = require(path.join(ROOT, 'node_modules/typescript'));
const BASE = path.join(ROOT, 'docs/envolturas_base.json');
const parsed = ts.parseJsonConfigFileContent(ts.readConfigFile(path.join(ROOT, 'tsconfig.json'), ts.sys.readFile).config, ts.sys, ROOT);
const program = ts.createProgram(parsed.fileNames, parsed.options);
const diags = ts.getPreEmitDiagnostics(program).filter(d => d.code === 2630);
const actual = {};
for (const d of diags) {
  const name = d.messageText.toString().match(/'([^']+)'/)[1];
  const key = path.basename(d.file.fileName) + '|' + name;
  actual[key] = (actual[key] || 0) + 1;
}
const total = diags.length;
if (process.argv.includes('--actualizar')) {
  fs.writeFileSync(BASE, JSON.stringify({ total, reasignaciones: actual }, null, 1) + '\n');
  console.log('línea base escrita:', total, 'envolturas');
  process.exit(0);
}
const base = JSON.parse(fs.readFileSync(BASE, 'utf8'));
const nuevas = [], subieron = [];
for (const [k, n] of Object.entries(actual)) {
  if (!(k in base.reasignaciones)) nuevas.push(k + ' x' + n);
  else if (n > base.reasignaciones[k]) subieron.push(k + ' ' + base.reasignaciones[k] + '→' + n);
}
if (nuevas.length || subieron.length) {
  console.error('FALLA: hay envolturas que no están en la línea base.');
  for (const x of nuevas) console.error('  nueva:   ' + x);
  for (const x of subieron) console.error('  subió:   ' + x);
  console.error('Total TS2630: ' + total + ' (línea base ' + base.total + ').');
  process.exit(1);
}
console.log('OK: ' + total + ' envolturas, sin nuevas (línea base ' + base.total + ').');
