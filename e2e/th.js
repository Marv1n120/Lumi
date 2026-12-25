// Tierheim in Lumi: Startseite, Spiel im Rahmen, Post mit echten Tageswerten, zurück zu Lumi. node e2e/th.js
const { chromium } = require('playwright'); const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, serviceWorkers: 'block', hasTouch: true }); await serve(ctx);
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push('lumi: ' + e.message)); pg.on('frameattached', () => {});
  pg.on('console', m => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) errs.push('console: ' + m.text()); });
  await pg.goto(URL);
  await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '24', h: '180', w: '78', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 }); S.days = {}; const d = day(); d.tr = [{ id: 'x' }]; d.ml = 5000; U.tab = 'start'; save(); render(); localStorage.removeItem('lumi-tierheim-3'); });
  const t = await pg.textContent('#app');
  ok(/Tierheim/.test(t) && /Post aus Lumi: 2 Boni/.test(t), 'Startseite: Tierheim mit 2 Boni');
  await pg.click('[data-a=thgo]');
  const fr = await (await pg.waitForSelector('#thw iframe')).contentFrame();
  await fr.waitForSelector('#pn'); await fr.fill('#pn', 'Marvin'); await fr.click('.dbox [data-a=psave]');
  ok(await fr.locator('[data-a=thback]').count() === 1, 'Knopf zurück zu Lumi im Spiel');
  ok(await fr.evaluate(() => JSON.stringify(G.daily)) === '{"tr":1,"wa":1,"sk":0}', 'Post: Training und Wasser bereit, Haut nicht: ' + await fr.evaluate(() => JSON.stringify(G.daily)));
  await fr.evaluate(() => openD('mail')); const mt = await fr.textContent('.dbox');
  ok(/Noch offen/.test(mt) && !/Beispielwerten/.test(mt), 'Post zeigt echte Werte');
  const box0 = await fr.evaluate(() => G.box); await fr.click('[data-a=claim][data-v=tr]');
  ok(await fr.evaluate(() => G.box) === box0 + 1 && /Abgeholt/.test(await fr.textContent('.dbox')), 'Training abgeholt: Box +1');
  await fr.evaluate(() => { G.howto = 1; closeD(); postSync(); }); ok(await fr.evaluate(() => G.daily.tr) === 0, 'nicht doppelt abholbar');
  const ff = await fr.evaluate(() => getComputedStyle(document.body).fontFamily); ok(/Pixelify/.test(ff), 'Schrift lokal');
  ok(await fr.evaluate(() => document.fonts.check("16px 'Pixelify Sans'")), 'Pixelschrift geladen');
  await pg.screenshot({ path: SHOT + 'th1.png' });
  await fr.evaluate(() => document.querySelector('[data-a=thback]').click()); await pg.waitForSelector('#thw', { state: 'detached' }); // direkt, weil der Brief der Tante nach closeD wieder aufgeht
  ok(await pg.locator('#thw').count() === 0 && !(await pg.evaluate(() => document.body.classList.contains('thon'))), 'zurück in Lumi');
  // wieder öffnen: Spielstand bleibt, Haut jetzt erledigt
  await pg.evaluate(() => { day().skin = { am: ['p1'], pm: [] }; save(); });
  await pg.click('[data-a=thgo]'); const fr2 = await (await pg.waitForSelector('#thw iframe')).contentFrame(); await fr2.waitForFunction(() => typeof G !== 'undefined' && G.pl);
  ok(await fr2.evaluate(() => G.pl.name === 'Marvin' && G.daily.sk === 1 && G.daily.tr === 0), 'Spielstand bleibt, Haut-Bonus jetzt da');
  ok(!errs.length, 'keine Fehler ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles OK'); process.exit(fails ? 1 : 0);
})();
