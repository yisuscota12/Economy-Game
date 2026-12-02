// Renderiza provincias secas con la escena three.js. Uso: node runner.js <salida> [id1,id2,...|all]
const fs = require('fs');
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
(async () => {
  const [outDir, which] = process.argv.slice(2);
  fs.mkdirSync(outDir, { recursive: true });
  const all = JSON.parse(fs.readFileSync(path.join(__dirname, 'provs.json'), 'utf8')).filter(o => o.gk !== 0);
  const list = !which || which === 'all' ? all : all.filter(o => which.split(',').includes(o.id));
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1112, height: 628 } });
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(process.env.RENDER_URL || 'http://127.0.0.1:8765/index.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.ready === true, null, { timeout: 60000 });
  let n = 0;
  for (const it of list) {
    const url = await p.evaluate(async (item) => {
      // Reinicia el estado de la escena entre provincias
      return await window.renderProv(item);
    }, it);
    fs.writeFileSync(path.join(outDir, it.id.replace(/[^\w-]/g, '_') + '.webp'), Buffer.from(url.split(',')[1], 'base64'));
    n++;
    if (n % 50 === 0) console.log('render', n, '/', list.length);
  }
  console.log('hechos', n, 'errores JS:', errs.length ? errs.slice(0, 5) : 'ninguno');
  await b.close();
})().catch(e => { console.error('FALLO', e); process.exit(1); });
