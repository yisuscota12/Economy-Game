// v2.6g — genera src/fonts_v26g.js con las fuentes en base64 (subconjunto latino, licencia SIL OFL 1.1).
// Uso: node herramientas/fuentes/build_fuentes.js <carpeta con los woff2 de @fontsource (paquete files/)>
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
if (!dir) { console.error('Falta la carpeta de los woff2'); process.exit(1); }
const faces = [
  ['Cinzel', 700, 'cinzel-latin-700-normal.woff2'],
  ['Cinzel', 900, 'cinzel-latin-900-normal.woff2'],
  ['Orbitron', 500, 'orbitron-latin-500-normal.woff2'],
  ['Orbitron', 700, 'orbitron-latin-700-normal.woff2'],
  ['Orbitron', 900, 'orbitron-latin-900-normal.woff2'],
  ['PressStart', 400, 'press-start-2p-latin-400-normal.woff2'],
];
let css = '';
for (const [fam, w, file] of faces) {
  const b64 = fs.readFileSync(path.join(dir, file)).toString('base64');
  // PressStart se declara con su nombre interno para no chocar con la familia del sistema
  const name = fam === 'PressStart' ? "'Press Start 2P'" : fam;
  css += `@font-face{font-family:${name};font-weight:${w};font-style:normal;font-display:swap;src:url(data:font/woff2;base64,${b64}) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}`;
}
const out = `/* v2.6g — fuentes incrustadas (subconjunto latino). Generado por herramientas/fuentes/build_fuentes.js.
   Cinzel, Orbitron y Press Start 2P: licencia SIL Open Font License 1.1 (Google Fonts / @fontsource). Sin red. */
const V26G_FONTS_CSS = ${JSON.stringify(css)};
`;
fs.writeFileSync('src/fonts_v26g.js', out);
console.log('src/fonts_v26g.js', out.length, 'bytes');
