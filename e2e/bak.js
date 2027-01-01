// Zweite Kopie im localStorage: IndexedDB geleert -> Daten kommen zurück. node e2e/bak.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ serviceWorkers: 'block' }); await serve(ctx, {});
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto(URL);
  await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '27', h: '182', w: '80', act: 1, goal: 'muscle', lvl: 'adv', place: 'gym', days: 4, consent: 1 }); day().ml = 700; bakSave(1); save(); });
  await pg.waitForTimeout(400);
  ok(await pg.evaluate(() => !!localStorage.getItem('lumi-bak')), 'Kopie angelegt');
  await pg.evaluate(() => new Promise(r => { DB.then(d => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').delete('state'); t.oncomplete = r; }); }));
  await pg.reload(); await pg.waitForTimeout(500);
  const t = await pg.locator('#app').innerText();
  ok(/Marvin/.test(t) && !/Los geht/.test(t), 'nach leerer IndexedDB: Daten wieder da');
  ok(await pg.evaluate(() => day().ml === 700), 'Tageswert erhalten');
  await pg.reload(); await pg.waitForTimeout(500);
  ok(await pg.evaluate(() => S.onb === 1), 'in IndexedDB zurückgeschrieben');
  await pg.evaluate(() => H.dwipe && 0);
  ok(errs.length === 0, 'keine JS-Fehler ' + errs.join(' | '));
  await b.close(); console.log(fails ? `\n${fails} Fehler` : '\nAlles bestanden'); process.exitCode = fails ? 1 : 0;
})();
