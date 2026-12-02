// Vuelca los datos de provincia del build (sin modificar el repositorio).
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.goto('file://' + require('path').resolve(__dirname, '../../imperio.html'), { waitUntil: 'load' });
  await p.waitForTimeout(1500);
  const out = await p.evaluate(() => {
    const r = [];
    for (const id of Object.keys(FICHA_IDX)) {
      const i0 = FICHA_IDX[id];
      if (i0 === undefined || !FICHA_BIO || !FICHA_BIO[i0]) continue;
      const bk = FICHA_BIO[i0];
      const x = RG[id];
      r.push({ id, bk, nom: FICHA_BIO_NOM[bk] || '', gk: scnGround(bk), kind: scnKind(bk), cub: FICHA_CUB ? FICHA_CUB[i0] : 255, pop: x && x.pop > 0 ? x.pop : 0 });
    }
    return r;
  });
  require('fs').writeFileSync(__dirname + '/provs.json', JSON.stringify(out));
  const dry = out.filter(o => o.gk !== 0);
  console.log('total', out.length, 'secas (gk!=0):', dry.length, 'desierto', dry.filter(o => o.gk === 1).length, 'tundra', dry.filter(o => o.gk === 2).length);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
