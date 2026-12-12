// Zyklus: Kalender, Eintragen, Vorhersage, Phasen, Hinweise in Training/Essen, Startseite, Einstellungen, Abgleich; Schlaf aus Health. node e2e/cy.js
const { chromium } = require('playwright');
const { serve, DB, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
async function dev(b, w = 390, mock = 0) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
  await serve(ctx, { mock }); const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.goto(URL); return pg;
}
const prof = (pg, sex = 'f') => pg.evaluate(sex => { S.onb = 1; Object.assign(S.prof, { name: 'Lea', sex, age: '26', h: '168', w: '60', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 }); S.cy = clone(DEF.cy); S.hk = {}; S.days = {}; U.tab = 'start'; render(); }, sex);
// Perioden: Startdaten relativ zu heute, je 5 Tage
const seed = (pg, starts, len = 5) => pg.evaluate(([starts, len]) => { const t = dkey(); for (const s of starts) for (let i = 0; i < len; i++) { const k = shiftK(t, s + i); if (k <= t) S.cy.days[k] = { p: i < 2 ? 3 : 1, s: [] }; } save(); render(); }, [starts, len]);
(async () => {
  const b = await chromium.launch();
  // Logik
  {
    const pg = await dev(b); await prof(pg);
    ok(await pg.evaluate(() => cyAt() === null), 'ohne Einträge kein Stand');
    await seed(pg, [-66, -38, -10]); // Zyklen 28 Tage, letzte Periode vor 10 Tagen
    let c = await pg.evaluate(() => { const c = cyAt(); return { day: c.day, L: c.L, ph: c.ph, late: c.late, avg: c.st.avg, plen: c.st.plen, n: c.st.lens.length }; });
    ok(c.day === 11 && c.L === 28 && c.avg === 28 && c.plen === 5 && c.n === 2 && c.ph === 'foll' && c.late === -18, 'Tag 11, 28 Tage, Follikelphase, in 18 Tagen ' + JSON.stringify(c));
    ok(await pg.evaluate(() => cyAt(shiftK(dkey(), 4)).ph === 'ovu' && cyAt(shiftK(dkey(), 10)).ph === 'lut' && cyAt(shiftK(dkey(), -9)).ph === 'mens'), 'Phasen über den Zyklus');
    await pg.evaluate(() => { S.cy.days = {}; }); await seed(pg, [-95, -64, -30, -2], 4); // 31, 34 Tage
    c = await pg.evaluate(() => { const c = cyAt(); return { day: c.day, L: c.L, ph: c.ph, plen: c.st.plen }; });
    ok(c.L === 31 && c.ph === 'mens' && c.day === 3 && c.plen === 4, 'Durchschnitt 31, laufende Periode ' + JSON.stringify(c));
    await pg.evaluate(() => { S.cy.days = {}; }); await seed(pg, [-35]);
    c = await pg.evaluate(() => { const c = cyAt(); return { late: c.late, L: c.L }; });
    ok(c.L === 28 && c.late === 7, 'ein Zyklus: Standard 28, 7 Tage drüber');
    await pg.evaluate(() => { S.cy.len = 35; });
    ok(await pg.evaluate(() => cyAt().late === 0), 'eigene Zykluslänge 35');
    // Lücke von 2 Tagen gehört zur Periode, Ausreißer zählen nicht
    await pg.evaluate(() => { S.cy.len = null; S.cy.days = {}; const t = dkey(); for (const d of [-80, -79, -77, -76]) S.cy.days[shiftK(t, d)] = { p: 2, s: [] }; for (const d of [-60, -52, -24]) S.cy.days[shiftK(t, d)] = { p: 2, s: [] }; });
    c = await pg.evaluate(() => { const s = cyStats(); return { n: s.P.length, lens: s.lens }; });
    ok(c.n === 4 && JSON.stringify(c.lens) === '[20,28]', 'Lücke zusammengefasst, 8-Tage-Abstand verworfen ' + JSON.stringify(c));
    await pg.context().close();
  }
  for (const w of [390, 320]) {
    const pg = await dev(b, w); await prof(pg);
    let t = await pg.textContent('#app');
    ok(t.includes('Periode eintragen'), `${w}: Startseite Damen zeigt Zyklus`);
    await pg.click('[data-a=cygo]');
    t = await pg.textContent('#app');
    ok(t.includes('Noch keine Periode eingetragen') && t.includes('nicht zur Verhütung'), `${w}: leerer Kalender mit Hinweis`);
    // Periode heute eintragen, dann Stärke und Beschwerden
    await pg.click('[data-a=cytoday]');
    ok(await pg.evaluate(() => S.cy.days[dkey()].p === 2) && (await pg.textContent('#app')).includes('Heute keine Periode'), `${w}: heute eingetragen`);
    await pg.click('[data-a=cyp][data-v="3"]'); await pg.click('[data-a=cys][data-v=kr]'); await pg.click('[data-a=cys][data-v=mued]');
    ok(await pg.evaluate(() => { const e = S.cy.days[dkey()]; return e.p === 3 && e.s.join() === 'kr,mued'; }), `${w}: Stärke und Beschwerden`);
    // früherer Tag per Kalender, auch nur Beschwerden ohne Periode
    const y = await pg.evaluate(() => shiftK(dkey(), -1));
    if (y.slice(0, 7) !== (await pg.evaluate(() => dkey().slice(0, 7)))) await pg.click('[data-a=cymon][data-v="-1"]');
    await pg.click(`[data-a=cyday][data-v="${y}"]`); await pg.click('[data-a=cys][data-v=kopf]');
    ok(await pg.evaluate(y => S.cy.days[y].p === 0 && S.cy.days[y].s[0] === 'kopf', y), `${w}: nur Beschwerden an einem Tag`);
    await pg.click('[data-a=cys][data-v=kopf]');
    ok(await pg.evaluate(y => !S.cy.days[y], y), `${w}: leerer Tag wird entfernt`);
    ok(await pg.evaluate(() => [...document.querySelectorAll('.cyc')].filter(e => e.disabled).every(e => e.dataset.v > shiftK(dkey(), 60))), `${w}: mehr als 60 Tage voraus nicht wählbar`);
    // Vormonate eintragen
    await pg.click('[data-a=cymon][data-v="-1"]');
    ok(await pg.evaluate(() => document.querySelectorAll('.cyc:not([disabled])').length >= 28), `${w}: Vormonat ganz wählbar`);
    await pg.evaluate(() => { const t = dkey(); for (const s of [-56, -28]) for (let i = 0; i < 5; i++) S.cy.days[shiftK(t, s + i)] = { p: 2, s: [] }; save(); render(); });
    await pg.click('[data-a=cymon][data-v="1"]');
    t = await pg.textContent('#app');
    ok(t.includes('Zyklustag 1') && t.includes('Periode') && t.includes('28 Tage') && t.includes('Durchschnitt aus 2 Zyklen'), `${w}: Stand und Statistik`);
    ok(await pg.evaluate(() => document.querySelectorAll('.cyc.p').length >= 1), `${w}: Periodentage markiert`);
    for (let i = 0; i < 4; i++) { if (await pg.evaluate(() => document.querySelector('[data-a=cymon][data-v="1"]').disabled)) break; await pg.click('[data-a=cymon][data-v="1"]'); }
    ok(await pg.evaluate(() => { const m = U.cym; return document.querySelector('[data-a=cymon][data-v="1"]').disabled && m === shiftK(dkey(), 60).slice(0, 7); }), `${w}: Kalender bis zwei Monate voraus`);
    await pg.evaluate(() => { U.cym = ''; render(); });
    ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), `${w}: kein Überlauf`);
    const small = await pg.$$eval('.cyc', a => a.filter(e => e.getBoundingClientRect().height < 36).length);
    ok(!small, `${w}: Kalendertage groß genug`);
    await pg.screenshot({ path: SHOT + `c_cal${w}.png`, fullPage: true });
    // Startseite, Training, Essen
    await pg.evaluate(() => H.tab('start')); t = await pg.textContent('#app');
    ok(t.includes('Zyklus · Tag 1') && t.includes('Periode'), `${w}: Startseite zeigt Periode`);
    await pg.evaluate(() => H.tab('train')); t = await pg.textContent('#app');
    ok(t.includes('Hör auf deinen Körper'), `${w}: Trainingshinweis Periode`);
    await pg.evaluate(() => H.tab('food')); await pg.evaluate(() => { day().food = [Object.assign(refOnly(fdRef('banane')), { id: uid(), q: 1, u: 'stk', m: 'f' })]; render(); });
    t = await pg.textContent('#app'); ok(t.includes('verlierst du Eisen'), `${w}: Essens-Tipp Eisen`);
    ok(await pg.evaluate(() => { const a = todayGap().fe; S.cy.on = 0; const b = todayGap().fe; S.cy.on = null; return a > b; }), `${w}: Eisen zählt bei „Passt zu heute“ mehr`);
    // Lutealphase kurz vor der Periode
    await pg.evaluate(() => { S.cy.days = {}; const t = dkey(); for (const s of [-52, -24]) for (let i = 0; i < 5; i++) S.cy.days[shiftK(t, s + i)] = { p: 2, s: [] }; render(); });
    await pg.evaluate(() => H.tab('train')); ok((await pg.textContent('#app')).includes('Die Tage vor der Periode'), `${w}: Hinweis vor der Periode`);
    await pg.evaluate(() => H.tab('start')); ok((await pg.textContent('#app')).includes('Periode in etwa 4 Tagen'), `${w}: Startseite in 4 Tagen`);
    await pg.waitForTimeout(1500); await pg.screenshot({ path: SHOT + `c_home${w}.png`, fullPage: true });
    // Einstellungen: aus und an
    await pg.evaluate(() => H.tab('set')); await pg.click('[data-a=cyon]');
    await pg.evaluate(() => H.tab('start')); ok(!(await pg.textContent('#app')).includes('Zyklus ·'), `${w}: ausgeschaltet`);
    await pg.evaluate(() => H.tab('train')); ok(!(await pg.textContent('#app')).includes('vor der Periode'), `${w}: kein Trainingshinweis aus`);
    await pg.evaluate(() => H.tab('set')); await pg.click('[data-a=cyon]');
    ok(await pg.evaluate(() => cyOn() && Object.keys(S.cy.days).length === 10), `${w}: wieder an, Daten bleiben`);
    // Herren: aus, einschaltbar
    await pg.evaluate(() => { S.prof.sex = 'm'; S.cy.on = null; H.tab('start'); });
    ok(!(await pg.textContent('#app')).includes('Zyklus'), `${w}: Herren sieht keinen Zyklus`);
    // Neustart
    await pg.evaluate(() => { S.prof.sex = 'f'; save(); }); await pg.waitForTimeout(300); await pg.reload();
    await pg.waitForFunction(() => { try { return !!S.cy; } catch (e) { return false; } });
    ok(await pg.evaluate(() => Object.keys(S.cy.days).length === 10), `${w}: bleibt nach Neustart`);
    // Schlaf
    const r = await pg.evaluate(() => ['7,5', '7:30', '7 Std. 30 Min.', '450 min', '27000 s', '27000', '450', '7.5 h', '27.000', 'x'].map(hkSleep));
    ok(JSON.stringify(r.map(x => x == null ? null : Math.round(x * 100) / 100)) === '[7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,null]', `${w}: Schlaf-Formate ${JSON.stringify(r)}`);
    await pg.evaluate(() => { hkTake(hkParse(`lumi;d=${dkey()};steps=5000;sleep=5 Std. 20 Min.`), 'kb'); H.tab('start'); });
    t = await pg.textContent('#app'); ok(t.includes('Schlaf letzte Nacht') && t.includes('5 Std. 20 Min.') && t.includes('Wenig Schlaf'), `${w}: Schlaf auf der Startseite`);
    ok(await pg.evaluate(() => hkParse('lumi;steps=1;sleep=40').sleep === undefined || hkParse('lumi;steps=1;sleep=40').sleep < 1), `${w}: unmöglicher Schlaf ignoriert`);
    ok(!pg.errs.length, `${w}: keine JS-Fehler ${pg.errs.join(' | ')}`);
    await pg.context().close();
  }
  // Abgleich: zweites Handy bekommt Zyklus
  {
    const A = await dev(b, 390, 1), B2 = await dev(b, 390, 1);
    DB.users['c@x.de'] = { pw: 'geheim1', id: 'u-c' };
    for (const P of [A, B2]) { await P.waitForFunction(() => window.__emit); await prof(P); }
    await A.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'c@x.de', password: 'geheim1' }); }); await A.waitForTimeout(800);
    await A.evaluate(() => H.cygo()); await A.click('[data-a=cytoday]'); await A.waitForTimeout(2200);
    await B2.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'c@x.de', password: 'geheim1' }); }); await B2.waitForTimeout(1200);
    ok(await B2.evaluate(() => S.cy.days[dkey()] && S.cy.days[dkey()].p === 2), 'Abgleich: Zyklus auf zweitem Gerät');
    ok(!A.errs.length && !B2.errs.length, 'Abgleich: keine JS-Fehler ' + A.errs.concat(B2.errs).join(' | '));
  }
  await b.close();
  console.log(fails ? `${fails} Fehler` : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
