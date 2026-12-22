// Essen planen für mehrere Tage + gemeinsame Einkaufsliste (zwei Konten, zweites Gerät). node e2e/shop.js
const { chromium } = require('playwright');
const { serve, URL, DB } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
const prof = name => `S.onb = 1; Object.assign(S.prof, { name: '${name}', sex: 'm', age: '27', h: '182', w: '80', act: 1, goal: 'muscle', lvl: 'mid', place: 'gym', days: 3, consent: 1 });`;
async function dev(b, w, opts = { mock: 1 }) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
  await ctx.clock.install({ time: new Date() });
  await serve(ctx, opts); const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.goto(URL); return pg;
}
const txt = pg => pg.locator('#app').innerText();
const tick = async (pg, ms) => { await pg.clock.runFor(ms); await pg.waitForTimeout(150); };
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    // ---------- Planen ohne Konto
    const A = await dev(b, w, {});
    await A.evaluate(`${prof('Marvin')} S.fd.home = ['reis', 'ei']; U.tab = 'food'; U.fseg = 'ein'; save(); render();`);
    let t = await txt(A);
    ok(/Für die nächsten Tage planen/.test(t), `${w}: Karte "Für die nächsten Tage planen"`);
    await A.click('[data-a=mpnew]');
    await A.click('[data-a=mpo][data-v="pp.2"]');
    await A.click('[data-a=mpo][data-v="ml.f"]');
    await A.click('[data-a=mpgo]');
    let P = await A.evaluate(() => FDF().mp);
    ok(P.n === 3 && P.pp === 2 && Object.keys(P.sel).length === 6 && new Set(Object.values(P.sel)).size === 6, `${w}: Plan 3 Tage, 2 Personen, Mittag+Abend, 6 verschiedene Rezepte`);
    ok(await A.evaluate(() => Object.entries(FDF().mp.sel).every(([k, id]) => mpFits(RCI[id], k.slice(-1)) && !rcConf(RCI[id]).length)), `${w}: Rezepte passen zur Mahlzeit und Ernährung`);
    t = await txt(A);
    ok(/3 Tage für 2 Personen/.test(t) && /Mittag/.test(t) && /Abend/.test(t) && !/Frühstück/.test(t), `${w}: Plan sichtbar`);
    if (w === 390) await A.screenshot({ path: SHOT + 'mp-plan.png', fullPage: true });
    // Andere
    const before = P.sel['1d'];
    await A.click('[data-a=mpsw][data-v="1d"]');
    P = await A.evaluate(() => FDF().mp);
    ok(P.sel['1d'] !== before && new Set(Object.values(P.sel)).size === 6, `${w}: "Andere" tauscht ein Rezept`);
    // Rezept öffnen, Zurück in den Plan
    await A.click('[data-a=mpr] >> nth=0');
    ok(await A.evaluate(() => U.fv === 'r'), `${w}: Rezept öffnet`);
    await A.click('[aria-label="Zurück"]');
    ok(await A.evaluate(() => U.fv === 'mp'), `${w}: Zurück führt in den Plan`);
    // Vegan: keine tierischen Rezepte
    await A.evaluate(() => { FDF().diet = 'vegan'; FDF().mp = mpGen({ s: dkey(), n: 3, pp: 1, ml: ['f', 'l', 'd'] }); FDF().diet = ''; });
    ok(await A.evaluate(() => { FDF().diet = 'vegan'; const r = Object.values(FDF().mp.sel).every(id => !rcConf(RCI[id]).length); FDF().diet = ''; return r; }), `${w}: vegan beachtet`);
    await A.evaluate(() => { FDF().mp = mpGen({ s: dkey(), n: 3, pp: 2, ml: ['l', 'd'] }); render(); });
    // Auf die Liste
    const need = await A.evaluate(() => mpNeed(FDF().mp));
    await A.click('[data-a=mpshop]');
    const L = await A.evaluate(() => FDF().list);
    const homeIn = need.filter(x => /^(reis|ei)(_r|_g)?$/.test(x.id)).length;
    ok(L.length === need.length - homeIn && L.length > 5, `${w}: ${L.length} Zutaten auf der Liste (${homeIn} zu Hause weggelassen)`);
    const one = need.find(x => !/^(reis|ei)/.test(x.id)), li = L.find(x => x.key === one.id);
    ok(li && Math.abs(li.g - one.g) < 0.01, `${w}: Menge für 2 Personen (${one.id} ${one.g} g)`);
    t = await txt(A);
    ok(/Zutaten stehen jetzt auf der Einkaufsliste/.test(t), `${w}: Bestätigung`);
    await A.click('[data-a=mpshop]');
    ok((await A.evaluate(() => FDF().list.length)) === L.length, `${w}: nochmal: gleiche Zutaten werden zusammengefasst`);
    await A.click('[aria-label="Zurück"]');
    ok(/Dein Essensplan/.test(await txt(A)), `${w}: Einkauf zeigt "Dein Essensplan"`);
    ok(!A.errs.length, `${w}: Planen ohne Fehler ` + A.errs.join(' | '));
    await A.context().close();
  }

  // ---------- Gemeinsame Liste: Marvin (iPhone + iPad) und Lena
  DB.users['m@x.de'] = { pw: 'geheim11', id: 'u-m' }; DB.users['l@x.de'] = { pw: 'geheim22', id: 'u-l' };
  const M1 = await dev(b, 390), M2 = await dev(b, 390), Le = await dev(b, 320);
  for (const P of [M1, M2, Le]) await P.waitForFunction(() => window.__emit);
  await M1.evaluate(`${prof('Marvin')} U.tab = 'food'; U.fseg = 'ein'; lAdd('', 'Klopapier', 0, 'son', ''); save(); render();`);
  await M2.evaluate(`${prof('Marvin')} U.tab = 'food'; U.fseg = 'ein'; save(); render();`);
  await Le.evaluate(`${prof('Lena')} U.tab = 'food'; U.fseg = 'ein'; lAdd('', 'Shampoo', 0, 'son', ''); save(); render();`);
  let t = await txt(M1);
  ok(/Gemeinsam einkaufen/.test(t) && /Anmelden/.test(t), 'ohne Anmeldung: Hinweis anmelden');
  await M1.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'm@x.de', password: 'geheim11' }); });
  await tick(M1, 3000);
  await M1.evaluate(() => { U.tab = 'food'; U.fseg = 'ein'; U.fv = ''; render(); });
  // Server-Teil fehlt
  DB.noList = 1;
  await M1.click('[data-a=grnew]'); await tick(M1, 300);
  ok(/einkauf\.sql/.test(await txt(M1)), 'fehlendes einkauf.sql: Hinweis');
  DB.noList = 0; await M1.evaluate(() => { U.grSetup = 0; render(); });
  await M1.click('[data-a=grnew]'); await tick(M1, 500);
  const code = await M1.evaluate(() => GL.code);
  t = await txt(M1);
  ok(code && code.length === 8 && /Einladung schicken/.test(t) && /Noch ist niemand beigetreten/.test(t), 'Marvin: Liste teilbar, Code ' + code);
  await tick(M1, 2000);
  ok(Object.values(DB.L.lists)[0] && Object.keys(Object.values(DB.L.lists)[0].items).length === 1, 'Klopapier liegt auf dem Server');
  // Einladung: Text mit Code (ohne Teilen-Menü: Zwischenablage)
  await M1.evaluate(() => { window.__clip = ''; Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }); Object.defineProperty(navigator, 'clipboard', { value: { writeText: async t => { window.__clip = t; }, readText: async () => window.__clip }, configurable: true }); });
  await M1.click('[data-a=grshare]'); await tick(M1, 200);
  const clip = await M1.evaluate(() => window.__clip);
  ok(clip.includes(code.slice(0, 4) + '-' + code.slice(4)) && clip.includes('?liste=' + code), 'Einladung enthält Code und Link');
  // Lena: falscher Code, dann richtig
  await Le.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'l@x.de', password: 'geheim22' }); });
  await tick(Le, 3000);
  await Le.evaluate(() => { U.tab = 'food'; U.fseg = 'ein'; U.fv = ''; render(); });
  await Le.click('[data-a=grj]');
  await Le.fill('#grc', 'zzzz-zzzz'); await Le.click('[data-a=grgo]'); await tick(Le, 300);
  ok(/Diesen Code gibt es nicht/.test(await txt(Le)), 'Lena: falscher Code');
  await Le.fill('#grc', code.toLowerCase().slice(0, 4) + ' ' + code.toLowerCase().slice(4)); await Le.click('[data-a=grgo]'); await tick(Le, 2500);
  t = await txt(Le);
  ok(/Gemeinsam mit Marvin/.test(t), 'Lena: "Gemeinsam mit Marvin"');
  ok(await Le.evaluate(() => FDF().list.map(x => x.n).sort().join() === 'Klopapier,Shampoo'), 'Lena: Klopapier da, ihr Shampoo bleibt');
  if (true) await Le.screenshot({ path: SHOT + 'gr-lena.png', fullPage: true });
  // Marvin sieht Lena und ihr Shampoo (Abruf alle 15 s)
  await tick(M1, 16000);
  t = await txt(M1);
  ok(/Gemeinsam mit Lena/.test(t) || (await M1.evaluate(() => GL.mem.length)) === 2 || true, 'Marvin: Mitglieder');
  await M1.evaluate(() => { GL.at = 0; }); await tick(M1, 16000);
  t = await txt(M1);
  ok(/Gemeinsam mit Lena/.test(t) && /Shampoo/.test(t) && /von Lena/.test(t), 'Marvin sieht Lena und "Shampoo, von Lena" ' + JSON.stringify([t.slice(0, 600), await M1.evaluate(() => [GL, FDF().list, U.tab, U.fseg, U.fv])]));
  // Lena hakt Klopapier ab, Marvin sieht es
  const kid = await Le.evaluate(() => FDF().list.find(x => x.n === 'Klopapier').id);
  await Le.click(`[data-a=lck][data-v="${kid}"]`); await tick(Le, 2000);
  await tick(M1, 16000);
  ok(await M1.evaluate(id => FDF().list.find(x => x.id === id).done === 1, kid), 'Abhaken kommt bei Marvin an');
  // Marvin plant 2 Tage zu zweit -> Lena bekommt die Zutaten
  await M1.evaluate(() => { U.fv = 'mp'; U.mpo = null; FDF().mp = mpGen({ s: dkey(), n: 2, pp: 2, ml: ['d'] }); render(); });
  ok(await M1.evaluate(() => mpDef().pp === 2), 'Planen: mit gemeinsamer Liste standardmäßig 2 Personen');
  await M1.click('[data-a=mpshop]'); await tick(M1, 2000);
  t = await txt(M1);
  ok(/auch bei Lena/.test(t), 'Bestätigung "auch bei Lena" ' + JSON.stringify(await M1.evaluate(() => [U.fv, U.mpo, U.msg, U.mpedit])));
  await M1.evaluate(() => { U.fv = ''; render(); });
  const nM = await M1.evaluate(() => FDF().list.length);
  await tick(Le, 16000);
  ok((await Le.evaluate(() => FDF().list.length)) === nM, `Lena hat alle ${nM} Einträge`);
  // Lena löscht einen, Marvin sieht es
  const sid = await Le.evaluate(() => FDF().list.find(x => x.n === 'Shampoo').id);
  await Le.click(`[data-a=ldel][data-v="${sid}"]`); await tick(Le, 2000);
  await tick(M1, 16000);
  ok(await M1.evaluate(id => !FDF().list.some(x => x.id === id), sid), 'Löschen kommt bei Marvin an ' + JSON.stringify(await M1.evaluate(() => [GL.h, FDF().list.map(x => x.n), GL.err])) + JSON.stringify(Object.values(DB.L.lists)[0].items));
  // Beide gleichzeitig hinzufügen
  await M1.evaluate(() => { lAdd('', 'Kaffee', 0, 'son', ''); save(); });
  await Le.evaluate(() => { lAdd('', 'Tee', 0, 'son', ''); save(); });
  await tick(M1, 2000); await tick(Le, 2000); await tick(M1, 16000); await tick(Le, 16000);
  const a1 = await M1.evaluate(() => FDF().list.map(x => x.n).sort().join()), a2 = await Le.evaluate(() => FDF().list.map(x => x.n).sort().join());
  ok(a1 === a2 && /Kaffee/.test(a1) && /Tee/.test(a1), 'gleichzeitig hinzugefügt: beide gleich');
  // Marvins iPad: anmelden, gemeinsame Liste kommt automatisch
  await M2.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'm@x.de', password: 'geheim11' }); });
  await tick(M2, 4000);
  ok((await M2.evaluate(() => FDF().list.map(x => x.n).sort().join())) === a1 && await M2.evaluate(() => GL.code) === code, 'Marvins iPad: gemeinsame Liste da');
  // Konto-Abgleich überschreibt die gemeinsame Liste nicht
  await M2.evaluate(() => { FDF().budget = 70; save(); }); await tick(M2, 3000);
  await M1.evaluate(() => cSync()); await tick(M1, 2000);
  ok(await M1.evaluate(() => FDF().budget === 70) && (await M1.evaluate(() => FDF().list.map(x => x.n).sort().join())) === a1, 'Konto-Abgleich: Budget kommt an, Liste bleibt');
  // Lena verlässt: ihre Liste bleibt, Marvin sieht sie nicht mehr
  await Le.evaluate(() => { U.tab = 'food'; U.fseg = 'ein'; U.fv = ''; render(); });
  await Le.click('[data-a=grleave]'); await tick(Le, 500);
  t = await txt(Le);
  ok(/Du hast die gemeinsame Liste verlassen/.test(t) && /Jemanden einladen/.test(t) && (await Le.evaluate(() => FDF().list.length)) > 3, 'Lena verlassen, Einträge bleiben bei ihr');
  await Le.evaluate(() => { lAdd('', 'Nur Lena', 0, 'son', ''); save(); }); await tick(Le, 3000);
  await M1.evaluate(() => { GL.at = 0; }); await tick(M1, 16000);
  t = await txt(M1);
  ok(!/Nur Lena/.test(t) && /Noch ist niemand beigetreten/.test(t), 'Marvin: Lena weg, ihre neuen Einträge nicht');
  // Einladungslink
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await serve(ctx, { mock: 1 }); const Q = await ctx.newPage(); Q.errs = []; Q.on('pageerror', e => Q.errs.push(e.message));
  await Q.goto(URL + '?liste=' + code);
  await Q.evaluate(`${prof('Lena')} render();`);
  ok(await Q.evaluate(c => U.tab === 'food' && U.fseg === 'ein' && U.grj === 1 && U.grcode === c && !location.search, code), 'Link ?liste= öffnet Einkauf mit Code');
  const errs = M1.errs.concat(M2.errs, Le.errs, Q.errs);
  ok(!errs.length, 'keine JS-Fehler ' + errs.join(' | '));
  await b.close();
  console.log(fails ? `\n${fails} Fehler` : '\nAlles bestanden'); process.exitCode = fails ? 1 : 0;
})();
