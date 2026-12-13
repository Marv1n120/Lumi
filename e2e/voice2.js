// Spracheingabe wie auf iOS: stop() ohne end, doppelte/aufsummierte Ergebnisse, gar kein Ergebnis. node e2e/voice2.js
const { chromium } = require('playwright'); const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  // Attrappe wie iOS-Homescreen: stop() und abort() schicken kein end
  await ctx.addInitScript(() => { window.__n = 0; window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { window.__rec = this; window.__n++; } stop() { window.__stop = (window.__stop || 0) + 1; } abort() { window.__abort = (window.__abort || 0) + 1; } }; });
  await serve(ctx); const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message)); await pg.goto(URL);
  await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'L', sex: 'f', age: '22', h: '170', w: '60', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 }); S.days = {}; U.tab = 'food'; render(); });
  await pg.click('[data-a=fvoice]'); await pg.click('.vmic');
  ok(/Ich höre zu/.test(await pg.textContent('.vmic')), 'hört zu');
  // iOS schickt aufsummierte Ergebnisse doppelt
  await pg.evaluate(() => __rec.onresult({ results: [[{ transcript: 'eine Banane' }], [{ transcript: 'eine Banane und 200 Gramm Magerquark' }]] }));
  ok(await pg.evaluate(() => U.vt) === 'eine Banane und 200 Gramm Magerquark', 'keine doppelten Sätze: ' + await pg.evaluate(() => U.vt));
  await pg.click('.vmic');
  ok(!/Ich höre zu/.test(await pg.textContent('.vmic')) && await pg.evaluate(() => !VREC && !U.vl), 'Tippen beendet sofort, auch ohne end von iOS');
  await pg.waitForTimeout(1400); ok(await pg.evaluate(() => __abort) >= 1, 'danach hart abgebrochen');
  ok(await pg.evaluate(() => U.vp.items.length) === 2, 'Text bleibt und wird erkannt');
  // Pause beendet automatisch
  await pg.click('.vmic'); await pg.evaluate(() => __rec.onresult({ results: [[{ transcript: 'ein Apfel' }]] }));
  await pg.waitForTimeout(2600); ok(await pg.evaluate(() => !U.vl && /Apfel/.test(U.vt)), 'nach 2 Sek. Pause automatisch fertig');
  // Gar kein Ergebnis
  await pg.evaluate(() => { U.vt = ''; render(); }); await pg.click('.vmic'); await pg.waitForTimeout(8500);
  ok(await pg.evaluate(() => !U.vl) && /Tastatur/.test(await pg.textContent('#app')), 'ohne Ergebnis nach 8 Sek. Hinweis auf Tastatur');
  await pg.click('[data-a=vkbd]'); ok(await pg.evaluate(() => document.activeElement.id) === 'vtx', 'Mit Tastatur sprechen setzt den Cursor ins Feld');
  ok(!errs.length, 'keine JS-Fehler ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles OK'); process.exit(fails ? 1 : 0);
})();
