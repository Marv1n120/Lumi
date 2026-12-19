// Krankheitstage: eintragen, nachtragen, Reaktion von Training, Essen, Pfotenspur, Wochenrückblick. node e2e/ill.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
    await ctx.clock.setFixedTime(new Date('2026-12-17T10:00:00'));
    await serve(ctx, {}); const pg = await ctx.newPage(); pg.errs = [];
    pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => d.accept());
    await pg.goto(URL);
    await pg.evaluate(() => {
      S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '27', h: '182', w: '80', act: 1, goal: 'lose', lvl: 'mid', place: 'gym', days: 3, consent: 1 });
      S.days = {}; U.tab = 'start'; save(); render();
    });
    const c0 = await pg.evaluate(() => calc());
    ok(await pg.locator('[data-a=illgo]').count() >= 1, `${w}: Startseite: Link "Krank? Hier eintragen"`);
    await pg.click('[data-a=illgo]');
    let t = await pg.locator('#app').innerText();
    ok(/Krankheitstage/.test(t) && /Heute gesund/.test(t), `${w}: Ansicht offen`);
    await pg.click('[data-a=illt]');
    t = await pg.locator('#app').innerText();
    ok(/Heute krank/.test(t) && /Was hast du/.test(t), `${w}: heute krank, Beschwerden wählbar`);
    await pg.click('[data-a=ills][data-v=fie]');
    ok(await pg.evaluate(() => illHas(dkey(), 'fie')), `${w}: Fieber gespeichert`);
    const c1 = await pg.evaluate(() => calc());
    ok(c1.kcal === c0.tdee && c0.kcal < c0.tdee, `${w}: Abnehmen pausiert: Ziel ${c0.kcal} → ${c1.kcal} (Bedarf)`);
    ok(c1.water === c0.water + 500, `${w}: mehr Wasser bei Fieber`);
    // Startseite
    await pg.click('[data-a=tab][data-v=start]');
    t = await pg.locator('#app').innerText();
    ok(/Gute Besserung/.test(t) && /Fieber/.test(t), `${w}: Startseite: Gute Besserung`);
    if (w === 390) await pg.screenshot({ path: SHOT + 'ill-home.png', fullPage: true });
    // Training
    await pg.evaluate(() => { U.tab = 'train'; render(); });
    t = await pg.locator('#app').innerText();
    ok(/Training pausiert/.test(t) && /gar keinen Sport/.test(t), `${w}: Training pausiert (Fieber)`);
    // Essen: Tipp, kein Restplan
    ok(await pg.evaluate(() => /Flüssigkeit/.test(fTip(tot(day()), calc().kcal, calc(), dkey()))), `${w}: Essens-Tipp bei Fieber`);
    ok(await pg.evaluate(() => restCard(dkey(), tot(day()), calc().kcal, calc()) === ''), `${w}: kein "Passt zu heute"-Restplan`);
    // Nachtragen: 3 Tage letzte Woche
    await pg.evaluate(() => { U.tab = 'start'; render(); });
    await pg.click('[data-a=illgo]');
    for (const k of ['2026-12-08', '2026-12-09', '2026-12-10']) await pg.click(`[data-a=illd][data-v="${k}"]`);
    ok(await pg.evaluate(() => ['2026-12-08', '2026-12-09', '2026-12-10'].every(illOn)), `${w}: drei Tage nachgetragen`);
    await pg.click('[data-a=illd][data-v="2026-12-10"]');
    ok(await pg.evaluate(() => !illOn('2026-12-10')), `${w}: nochmal tippen entfernt`);
    await pg.click('[data-a=illd][data-v="2026-12-10"]');
    await pg.click('[data-a=ills][data-v=erk]');
    ok(await pg.evaluate(() => illHas('2026-12-10', 'erk')), `${w}: Beschwerde am nachgetragenen Tag`);
    if (w === 390) await pg.screenshot({ path: SHOT + 'ill-view.png', fullPage: true });
    // Wochenrückblick der Vorwoche zählt sie nicht
    const r = await pg.evaluate(() => wrStats('2026-12-07'));
    ok(r.ill === 3 && r.n === 4, `${w}: Wochenrückblick: 3 krank, 4 Tage gezählt`);
    await pg.evaluate(() => { U.wro = 0; U.tab = 'wr'; render(); });
    t = await pg.locator('#app').innerText();
    ok(/3 Tage krank/.test(t), `${w}: Wochenrückblick nennt Krankheitstage`);
    // Pfotenspur: nachträglich krank statt gerissen
    const g = await pg.evaluate(() => {
      S.set.look = 'soft'; S.g = null; S.days = {}; const f = Object.values(FD).find(x => x.id === 'hafer');
      // 10. bis 16.: gegessen an 10, 11, 13..16, am 12. nichts (würde ohne Joker reißen)
      for (const k of ['2026-12-10', '2026-12-11', '2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16']) S.days[k] = { ml: 0, food: [{ id: 'a' + k, n: f.n, per: f.per, q: 300, u: 'g', m: 'f' }, { id: 'b' + k, n: f.n, per: f.per, q: 300, u: 'g', m: 'm' }] };
      S.g = Object.assign(clone(GDEF), { start: '2026-12-10', last: '2026-12-09', jw: wkOf('2026-12-12') }); gSync();
      const before = { st: S.g.st, d: S.g.ds['2026-12-12'] };
      illSet('2026-12-12', true); const after = { st: S.g.st, d: S.g.ds['2026-12-12'] };
      illSet('2026-12-12', false); const back = { st: S.g.st, d: S.g.ds['2026-12-12'] };
      illSet('2026-12-12', true); return { before, after, back };
    });
    ok(g.before.d === 'x' && g.after.d === 'k' && g.after.st === 6 && g.back.d === 'x', `${w}: Pfotenspur ${JSON.stringify(g)}`);
    // Gestern krank → Frage; Wieder gesund → leichter Einstieg
    await pg.evaluate(() => { S.days = {}; illSet('2026-12-14', true); illSet('2026-12-15', true); illSet('2026-12-16', true); localStorage.removeItem('lumi-illq'); U.tab = 'start'; render(); });
    t = await pg.locator('#app').innerText();
    ok(/Bist du noch krank/.test(t), `${w}: Frage "Bist du noch krank?"`);
    await pg.click('[data-a=illno]');
    t = await pg.locator('#app').innerText();
    ok(!/Bist du noch krank/.test(t), `${w}: Frage weg nach "Wieder gesund"`);
    const bk = await pg.evaluate(() => illBack());
    ok(bk && bk.len === 3 && bk.need === 2, `${w}: Wiedereinstieg: 2 leichte Einheiten nach 3 Tagen`);
    await pg.evaluate(() => { U.tab = 'train'; render(); });
    t = await pg.locator('#app').innerText();
    ok(/Willkommen zurück/.test(t) && /nächsten 2 Einheiten/.test(t), `${w}: Hinweis im Training`);
    const low = await pg.evaluate(() => { const d = (T().plan.days && Object.keys(T().plan.days)[0]); if (d == null) return 'kein Plan'; startSes(d); const l = T().cur && T().cur.low; T().cur = null; T().low = ''; save(); return l; });
    ok(low === true, `${w}: Einheit startet leichter (${low})`);
    // "Ja, noch krank" übernimmt Beschwerden
    await pg.evaluate(() => { S.days = {}; illSet('2026-12-16', true, ['mag']); localStorage.removeItem('lumi-illq'); U.tab = 'start'; render(); });
    await pg.click('[data-a=illyes]');
    ok(await pg.evaluate(() => illT() && illHas(dkey(), 'mag')), `${w}: "Ja, noch krank" übernimmt Magen-Darm`);
    // Gute-Besserung-Geschenk: 20 Pfötchen, einmal pro Woche, kein An-und-Aus-Sammeln
    const gg = await pg.evaluate(() => {
      S.set.look = 'soft'; S.days = {}; S.g = Object.assign(clone(GDEF), { start: '2026-12-01', last: '2026-12-16' });
      const c0 = gCoins(); illSet(dkey(), true); const c1 = gCoins();
      illSet(dkey(), false); const c2 = gCoins(); illSet(dkey(), true); const c3 = gCoins();
      illSet('2026-12-16', true); const c4 = gCoins();
      illSet('2026-12-01', true); const c5 = gCoins();
      return [c0, c1, c2, c3, c4, c5];
    });
    ok(gg[1] - gg[0] === 20 && gg[2] === gg[0] && gg[3] - gg[0] === 20 && gg[4] === gg[3] && gg[5] === gg[3], `${w}: Geschenk 20 Pfötchen ${gg.join(',')}`);
    await pg.evaluate(() => { U.tab = 'start'; render(); });
    ok(/Gute-Besserung-Geschenk: 20 Pfötchen/.test(await pg.locator('#app').innerText()), `${w}: Geschenk auf der Startseite`);
    // Einstellungen
    await pg.evaluate(() => { U.tab = 'set'; render(); });
    t = await pg.locator('#app').innerText();
    ok(/Krankheitstage/.test(t), `${w}: Einstellungen: Krankheitstage`);
    ok(!pg.errs.length, `${w}: keine Fehler ` + pg.errs.join(' | '));
    await ctx.close();
  }
  await b.close();
  console.log(fails ? `${fails} FEHLER` : 'Alles OK'); process.exit(fails ? 1 : 0);
})();
