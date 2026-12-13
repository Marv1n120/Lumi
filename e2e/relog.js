// Wieder anmelden nach Datenverlust: Konto mit Daten, Konto ohne Daten, Lesefehler beim Start. node e2e/relog.js
const { chromium } = require('playwright');
const { serve, URL, DB } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const dev = async () => { const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' }); await serve(ctx, { mock: 1 }); const pg = await ctx.newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => { pg.dlg = 1; d.accept(); }); await pg.goto(URL); await pg.waitForTimeout(400); return pg; };
  const login = async (pg, em, pw) => { await pg.click('[data-a=obl][data-v="1"]'); await pg.fill('#em', em); await pg.fill('#pw', pw); await pg.click('[data-a=login]'); await pg.waitForTimeout(900); };
  // Konto A mit Daten anlegen (Gerät 1)
  DB.users['a@x.de'] = { pw: 'geheim123', id: 'u-a', ok: 1 };
  for (const [k, data] of [['onb', 1], ['prof', { name: 'Marvin', sex: 'm', age: '28', h: '182', w: '80', consent: 1 }]]) DB.rows.push({ user_id: 'u-a', k, data, deleted: false, updated_at: new Date(Date.now() - 5000).toISOString() });
  // Gerät leer: anmelden mit A -> Daten zurück
  let p2 = await dev();
  await login(p2, 'a@x.de', 'geheim123');
  ok(await p2.evaluate(() => S.onb === 1 && S.prof.name === 'Marvin'), 'Anmelden mit A holt Profil zurück');
  await p2.context().close();
  // Konto B ohne Daten
  DB.users['b@x.de'] = { pw: 'geheim123', id: 'u-b', ok: 1 };
  let p3 = await dev();
  await login(p3, 'b@x.de', 'geheim123');
  let t = await p3.textContent('#app');
  ok(t.includes('noch keine Lumi-Daten') && t.includes('b@x.de') && t.includes('Andere E-Mail'), 'Konto ohne Daten: klarer Hinweis mit E-Mail');
  await p3.screenshot({ path: '/tmp/claude-0/s/934083108126/scratchpad/lumi/relog_b.png' });
  await p3.click('button[data-a=logout]'); await p3.waitForTimeout(300);
  ok(await p3.isVisible('#em') && await p3.isVisible('[data-a=login]'), 'Andere E-Mail: Anmeldeformular wieder da');
  await p3.fill('#em', 'a@x.de'); await p3.fill('#pw', 'geheim123'); await p3.click('[data-a=login]'); await p3.waitForTimeout(1200);
  ok(await p3.evaluate(() => S.onb === 1 && S.prof.name === 'Marvin'), 'Danach mit A angemeldet, Profil da');
  ok(!p3.dlg, 'keine Rückfrage, wenn das Gerät leer ist');
  ok(!p3.errs.length, 'keine JS-Fehler ' + p3.errs.join('|'));
  await p3.context().close();
  // Neu einrichten bleibt möglich
  let p4 = await dev(); await login(p4, 'b@x.de', 'geheim123');
  await p4.click('text=Lumi mit diesem Konto neu einrichten'); await p4.waitForTimeout(200);
  ok(await p4.evaluate(() => !U.login && !S.onb), 'Neu einrichten führt in die Einführung');
  await p4.context().close();
  // Lesefehler beim Start: Hinweis, nichts überschrieben
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' }); await serve(ctx, { mock: 1 });
  await ctx.addInitScript(() => { const o = IDBObjectStore.prototype.get; IDBObjectStore.prototype.get = function () { if (window.__bad) throw new Error('kaputt'); return o.apply(this, arguments); }; if (sessionStorage.getItem('bad')) window.__bad = 1; });
  const p5 = await ctx.newPage(); await p5.goto(URL); await p5.waitForTimeout(300);
  await p5.evaluate(() => { S.onb = 1; S.prof.name = 'Echt'; save(); }); await p5.waitForTimeout(400);
  await p5.evaluate(() => sessionStorage.setItem('bad', '1')); await p5.reload(); await p5.waitForTimeout(1500);
  ok((await p5.textContent('#app')).includes('Kurz neu öffnen'), 'Lesefehler: Hinweis statt Einführung');
  await p5.evaluate(() => { sessionStorage.removeItem('bad'); }); await p5.reload(); await p5.waitForTimeout(600);
  ok(await p5.evaluate(() => S.onb === 1 && S.prof.name === 'Echt'), 'Danach sind die Daten noch da');
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles OK'); process.exit(fails ? 1 : 0);
})();
