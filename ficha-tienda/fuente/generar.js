// Genera las imágenes de la ficha de la Chrome Web Store con la calculadora real.
// Uso (desde la carpeta del proyecto):  node ficha-tienda/fuente/generar.js
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const OUT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const HISTORY = [
  { e: '1.250 × 12', r: '15000' },
  { e: '89,90 − 15 %', r: '76.415' },
  { e: '2.400 ÷ 3', r: '800' },
  { e: '45,5 + 18,75', r: '64.25' },
  { e: '320 × 1,21', r: '387.2' },
  { e: '1.000 − 365', r: '635' },
];

const JOBS = [
  { name: 'captura-1-calculadora', shot: '1', w: 1280, h: 800, keys: ['Escape', ...'1250*12', 'Enter'] },
  { name: 'captura-2-historial', shot: '2', w: 1280, h: 800, keys: ['Escape', ...'15000'], history: true, open: 'h' },
  { name: 'captura-3-sonidos', shot: '3', w: 1280, h: 800, keys: ['Escape', ...'2400/3', 'Enter'], toast: 'SONIDO · MECÁNICO' },
  { name: 'captura-4-teclado', shot: '4', w: 1280, h: 800, keys: ['Escape', ...'845,5+120'] },
  { name: 'captura-5-copiar', shot: '5', w: 1280, h: 800, keys: ['Escape', ...'1234,56*2', 'Enter'], toast: 'COPIADO' },
  { name: 'mosaico-440x280', shot: 'tile', w: 440, h: 280, keys: ['Escape', ...'1234,5*2', 'Enter'] },
  { name: 'marquesina-1400x560', shot: 'marquee', w: 1400, h: 560, keys: ['Escape', ...'1250*12', 'Enter'] },
];

(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  for (const j of JOBS) {
    const page = await browser.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
    // Estado de partida: sin sonido raro guardado y con historial de ejemplo si toca.
    await page.goto(base + '/popup.html');
    await page.evaluate((h) => {
      localStorage.clear();
      localStorage.setItem('calc.sound', 'mecanico');
      if (h) localStorage.setItem('calc.history', JSON.stringify(h));
    }, j.history ? HISTORY : null);
    await page.goto(`${base}/ficha-tienda/fuente/plantilla.html?shot=${j.shot}&w=${j.w}&h=${j.h}`);
    const frame = page.frameLocator('#calc');
    await frame.locator('#value').waitFor();
    await page.waitForTimeout(800);
    const f = page.frames().find((x) => x.url().endsWith('/popup.html'));
    // Pulsa los botones reales de la calculadora
    const SEL = { '*': '[data-op="*"]', '/': '[data-op="/"]', '+': '[data-op="+"]', '-': '[data-op="-"]',
                  ',': '[data-action="dot"]', 'Enter': '[data-action="equals"]', 'Escape': '[data-action="clear"]' };
    for (const k of j.keys) await f.click(SEL[k] || `[data-digit="${k}"]`);
    if (j.open) await f.click('#historyBtn');
    if (j.toast) await f.evaluate((t) => { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('show'); }, j.toast);
    // quitar el resaltado de tecla pulsada y el foco
    await f.evaluate(() => { document.activeElement && document.activeElement.blur(); document.querySelectorAll('.pressed').forEach((b) => b.classList.remove('pressed')); });
    await page.waitForTimeout(900);
    if (j.toast) await f.evaluate((t) => { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('show'); }, j.toast);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, j.name + '.png') });
    await page.close();
    console.log('OK', j.name);
  }
  await browser.close();
  server.close();
})();
