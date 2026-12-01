// usage: node render.js <outdir> <fps> <t0> <t1> [workers]   or   node render.js <outdir> stills t1,t2,...
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [outdir, mode, a, b, wk] = process.argv.slice(2);
fs.mkdirSync(outdir, { recursive: true });
const url = 'file://' + path.join(__dirname, 'reel.html');

async function page(browser) {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  p.on('console', m => { if (m.type() === 'error') console.error('PAGE:', m.text()); });
  p.on('pageerror', e => console.error('PAGEERR:', e.message));
  await p.goto(url); await p.evaluate(() => window.ready);
  return p;
}
async function shot(p, t, file) {
  await p.evaluate(t => window.renderFrame(t), t);
  await p.screenshot({ path: file, clip: { x: 0, y: 0, width: 1920, height: 1080 }, type: 'png' });
}
(async () => {
  const browser = await chromium.launch({ args: ['--disable-gpu-vsync'] });
  if (mode === 'stills') {
    const p = await page(browser);
    for (const t of a.split(',').map(Number)) { const t0 = Date.now(); await shot(p, t, `${outdir}/s_${t.toFixed(2)}.png`); console.log(t, Date.now() - t0, 'ms'); }
  } else {
    const fps = +mode, f0 = Math.round(+a * fps), f1 = Math.round(+b * fps), n = +(wk || 4);
    const frames = []; for (let f = f0; f < f1; f++) frames.push(f);
    let next = 0, done = 0; const t0 = Date.now();
    await Promise.all(Array.from({ length: n }, async () => {
      const p = await page(browser);
      while (next < frames.length) {
        const f = frames[next++];
        await shot(p, f / fps, `${outdir}/f_${String(f).padStart(5, '0')}.png`);
        if (++done % 120 === 0) console.log(done, '/', frames.length, ((Date.now() - t0) / 1000).toFixed(0) + 's');
      }
    }));
  }
  await browser.close();
})();
