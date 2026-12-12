// Zyklus: Periode nachtragen, "Ich glaube, sie kommt bald", Erwartung im Kalender. node e2e/cy2.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
    await serve(ctx); const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
    await pg.goto(URL);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Lea', sex: 'f', age: '26', h: '168', w: '60', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 }); S.cy = clone(DEF.cy); U.tab = 'start'; render(); });
    await pg.click('[data-a=cygo]');
    ok(await pg.isVisible('[data-a=cyadd]') && await pg.isVisible('[data-a=cysoon]'), w + ': Knöpfe Nachtragen und Kommt bald');
    // Nachtragen
    await pg.click('[data-a=cyadd]');
    const t = await pg.evaluate(() => dkey()), s1 = await pg.evaluate(() => shiftK(dkey(), -20)), e1 = await pg.evaluate(() => shiftK(dkey(), -16));
    await pg.click('[data-a=cyaok]'); ok(/ersten Tag/.test(await pg.textContent('#cyadd')), w + ': ohne Datum Hinweis');
    await pg.fill('#cya1', s1); await pg.fill('#cya2', shiftK2(s1, -3)); await pg.click('[data-a=cyaok]');
    ok(/vor dem ersten/.test(await pg.textContent('#cyadd')), w + ': Ende vor Anfang: Hinweis');
    await pg.fill('#cya2', e1); await pg.click('[data-a=cyap][data-v="3"]');
    ok(await pg.inputValue('#cya1') === s1 && await pg.inputValue('#cya2') === e1, w + ': Daten bleiben beim Wählen der Stärke');
    await pg.click('[data-a=cyaok]');
    ok(await pg.evaluate(([s, e]) => { const d = Object.keys(S.cy.days).sort(); return d.length === 5 && d[0] === s && d[4] === e && d.every(k => S.cy.days[k].p === 3); }, [s1, e1]), w + ': 5 Tage nachgetragen, Stärke Stark');
    let tx = await pg.textContent('#app');
    ok(/Zyklustag 21/.test(tx) && /Periode in etwa 8 Tagen/.test(tx), w + ': Vorhersage nach dem Nachtragen');
    // ohne letzten Tag: Länge 5, "läuft noch"
    await pg.click('[data-a=cyadd]'); await pg.fill('#cya1', await pg.evaluate(() => shiftK(dkey(), -50)));
    await pg.click('[data-a=cyaok]');
    ok(await pg.evaluate(() => [0, 1, 2, 3, 4].every(i => S.cy.days[shiftK(dkey(), -50 + i)].p === 2) && !S.cy.days[shiftK(dkey(), -45)]), w + ': ohne letzten Tag: 5 Tage Mittel');
    await pg.click('[data-a=cyadd]'); await pg.fill('#cya1', await pg.evaluate(() => shiftK(dkey(), -2))); await pg.click('[data-a=cyarun]');
    ok(await pg.isDisabled('#cya2'), w + ': läuft noch sperrt letzten Tag');
    await pg.click('[data-a=cyaok]');
    ok(await pg.evaluate(() => S.cy.days[dkey()].p === 2 && cyAt().ph === 'mens'), w + ': läuft noch: bis heute, Periode');
    ok(!(await pg.isVisible('[data-a=cysoon]')), w + ': während der Periode kein "kommt bald"');
    await pg.evaluate(() => { for (let i = -2; i <= 0; i++) delete S.cy.days[shiftK(dkey(), i)]; render(); });
    // Kommt bald
    await pg.click('[data-a=cysoon]'); await pg.click('[data-a=cyx]:has-text("In 3 Tagen")');
    const x3 = await pg.evaluate(() => shiftK(dkey(), 3));
    ok(await pg.evaluate(x => S.cy.exp.k === x && cyAt().next === x && cyAt().late === -3, x3), w + ': Erwartung in 3 Tagen');
    tx = await pg.textContent('#app');
    ok(/Periode könnte in 3 Tagen kommen/.test(tx) && /Von dir erwartet am/.test(tx), w + ': Kopf zeigt eigene Erwartung');
    ok(await pg.evaluate(x => document.querySelector(`.cyc[data-v="${x}"]`).classList.contains('xp'), x3), w + ': Kalender markiert Erwartung');
    await pg.evaluate(() => H.tab('start'));
    ok(/Periode könnte in 3 Tagen kommen/.test(await pg.textContent('#app')), w + ': Startseite: könnte in 3 Tagen kommen');
    ok(await pg.evaluate(() => { const o = lumiShare(); return Object.values(o.days).some(d => d.cy === 'pre'); }), w + ': Austausch mit armoire: bald');
    // Zukunftstag antippen
    await pg.click('[data-a=cygo]'); const x5 = await pg.evaluate(() => shiftK(dkey(), 5));
    if (!(await pg.$(`.cyc[data-v="${x5}"]`))) await pg.click('[data-a=cymon][data-v="1"]');
    await pg.click(`.cyc[data-v="${x5}"]`); ok(/Hier erwarte ich sie/.test(await pg.textContent('#app')), w + ': Zukunftstag: Erwartung setzen');
    await pg.click('[data-a=cyx]:has-text("Hier erwarte ich sie")');
    ok(await pg.evaluate(x => S.cy.exp.k === x, x5), w + ': Erwartung auf Tag 5 geändert');
    await pg.click('[data-a=cyx]:has-text("Doch nicht")'); ok(await pg.evaluate(() => !S.cy.exp), w + ': Erwartung gelöscht');
    // Periode beginnt -> Erwartung erledigt
    await pg.evaluate(() => { U.cym = ''; render(); }); await pg.click('[data-a=cysoon]'); await pg.click('[data-a=cyx]:has-text("Morgen")');
    await pg.click('[data-a=cytoday]');
    ok(await pg.evaluate(() => cyExp() === null && cyAt().ph === 'mens'), w + ': Periode eingetragen: Erwartung erledigt');
    // ganz neu: nur Erwartung
    await pg.evaluate(() => { S.cy.days = {}; S.cy.exp = { k: shiftK(dkey(), 1), at: dkey() }; render(); });
    tx = await pg.textContent('#app');
    ok(/Von dir erwartet/.test(tx) && /Periode könnte in 1 Tag kommen/.test(tx), w + ': ohne Einträge nur mit Erwartung');
    await pg.evaluate(() => H.tab('start')); ok(/Periode könnte morgen kommen/.test(await pg.textContent('#app')), w + ': Startseite ohne Einträge');
    await pg.evaluate(() => { S.cy.exp = { k: shiftK(dkey(), -9), at: shiftK(dkey(), -12) }; render(); });
    ok(await pg.evaluate(() => cyAt() === null), w + ': Erwartung verfällt nach 7 Tagen');
    await pg.evaluate(() => { S.cy.exp = { k: shiftK(dkey(), 2), at: dkey() }; S.cy.days = {}; const t = dkey(); for (const d of [-26, -25, -24]) S.cy.days[shiftK(t, d)] = { p: 2, s: [] }; H.cygo(); });
    ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), w + ': kein Überlauf');
    if (w === 390) { await pg.click('[data-a=cysoon]'); await pg.screenshot({ path: SHOT + 'cy2a.png', fullPage: true }); await pg.click('[data-a=cyadd]'); await pg.screenshot({ path: SHOT + 'cy2b.png', fullPage: true }); }
    ok(!errs.length, w + ': keine JS-Fehler ' + errs.join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
function shiftK2(k, n) { const d = new Date(k + 'T12:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
