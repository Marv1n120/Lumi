// Kurztest Schritt 1: node e2e/smoke.js (liefert Dateien per Playwright-route, kein Server)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TYPES = { html: 'text/html', js: 'text/javascript', json: 'application/json', png: 'image/png', woff2: 'font/woff2' };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await ctx.route('http://lumi.test/**', r => {
    let p = new URL(r.request().url()).pathname.replace(/^\/+/, '') || 'index.html';
    const f = path.join(ROOT, p);
    if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[p.split('.').pop()] || 'application/octet-stream' });
  });
  const pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  pg.on('console', m => m.type() === 'error' && errs.push(m.text()));
  const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) process.exitCode = 1; };
  await pg.goto('http://lumi.test/');
  await pg.click('text=Los geht’s');
  await pg.click('[data-a=obn]'); ok(await pg.isVisible('.err'), 'Profil fehlt: Hinweis');
  await pg.fill('[data-f=name]', 'Marvin'); await pg.click('text=Herren'); await pg.click('[data-a=obn]');
  await pg.fill('[data-f=age]', '25'); await pg.fill('[data-f=h]', '180'); await pg.fill('[data-f=w]', '80'); await pg.click('[data-a=obn]');
  await pg.click('text=Leicht aktiv'); await pg.click('[data-a=obn]');
  await pg.click('[data-a=obn]'); ok(await pg.isVisible('.err'), 'Ziel fehlt: Hinweis');
  await pg.click('text=Abnehmen'); await pg.click('[data-a=obn]');
  await pg.click('text=Anfänger'); await pg.click('text=Im Studio'); await pg.click('[data-a=obn]');
  // BMR 10*80+6.25*180-5*25+5 = 1805, *1.375 = 2481.9, -500 = 1981.9 -> 1980
  ok((await pg.textContent('#app')).includes('1.980 kcal'), 'Kalorien 1.980');
  await pg.click('[data-a=obn]'); ok(await pg.isVisible('.err'), 'Einwilligung fehlt: Hinweis');
  await pg.check('[data-a=consent]'); await pg.click('[data-a=obn]');
  ok(await pg.isVisible('nav'), 'Startseite mit Leiste');
  ok((await pg.textContent('h1')).includes('Marvin'), 'Begrüßung mit Name');
  await pg.click('[data-a=water][data-v="100"]'); await pg.click('[data-a=water][data-v="100"]');
  ok((await pg.textContent('.water')).includes('200 ml'), 'Wasser 200 ml');
  for (const t of ['Training', 'Essen', 'Haut']) { await pg.click(`nav >> text=${t}`); ok((await pg.textContent('h1')) === t, 'Tab ' + t); }
  await pg.click('nav >> text=Fitness'); await pg.click('[aria-label=Einstellungen]');
  await pg.click('[data-a=sec][data-v=look]'); await pg.click('[data-a=catt]'); ok(!(await pg.$('#app svg.pop')), 'Katze aus');
  await pg.click('[data-a=sec][data-v=prof]'); await pg.fill('[data-f=w]', '90'); await pg.waitForTimeout(600);
  ok((await pg.inputValue('[data-f=w]')) === '90', 'Feld bleibt nach Neuzeichnen');
  ok((await pg.textContent('#app')).includes('2.120 kcal'), 'Neu berechnet bei 90 kg');
  await pg.waitForTimeout(400); await pg.reload();
  ok((await pg.textContent('h1')).includes('Marvin') && (await pg.textContent('.water')).includes('200 ml'), 'Nach Neuladen gespeichert');
  await pg.screenshot({ path: process.env.SHOT || '/tmp/lumi.png' });
  ok(!errs.length, 'Keine JS-Fehler ' + errs.join(' | '));
  await b.close();
})();
