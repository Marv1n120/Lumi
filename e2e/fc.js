// Form-Check: Code einfügen, Ergebnis, Vergleich, Plan-Ausrichtung, ungültiger Code, Löschen. node e2e/fc.js
const { chromium } = require('playwright'); const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
const enc = o => 'LUMI-FC1.' + Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const R1 = { v: 1, d: '1.11.2026', p: 'm', g: 'auf', z: 'Gute Basis, Schultern hinten schwächer.', m: { brust: 3, schulter: 3, seite: 2, hint: 2, bizeps: 3, trizeps: 3, rueH: 3, rueV: 3, bauch: 3 }, s: { hint: 'niedrig' }, kf: [15, 19], st: ['Brust'], au: ['hintere Schulter'], h: 'Leicht runde Schultern.', pl: [{ id: 'hint', w: '+4 Sätze pro Woche', u: ['Face Pulls'] }, { id: 'seite', w: '+3 Sätze', u: ['Seitheben'] }], vg: '' };
const R2 = Object.assign({}, R1, { d: '13.12.2026', m: Object.assign({}, R1.m, { hint: 3 }), vg: 'Hintere Schulter sichtbar besser. Füge <b>x</b> ein.', pl: [{ id: 'haltung', w: 'Rudern betonen', u: [] }, { id: 'rueV', w: '+3 Sätze', u: [] }] });
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' }); await serve(ctx);
    const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
    await pg.goto(URL);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '24', h: '180', w: '78', act: 1, goal: 'gain', lvl: 'adv', place: 'gym', days: 4, consent: 1 }); U.tab = 'train'; save(); render(); });
    ok(/Muskeln per Foto einschätzen/.test(await pg.textContent('#app')), w + ': Kachel Form-Check');
    await pg.click('[data-a=tv][data-v=fc]');
    ok(await pg.getAttribute('a[href*="claude.ai/artifact"]', 'href') !== null, w + ': Link zur Form-Check-Seite');
    const before = await pg.evaluate(() => JSON.stringify(T().plan.days.O.map(x => exOf(x.id).m)));
    await pg.fill('[data-fc]', 'quatsch'); await pg.click('[data-a=fcadd]');
    ok(/kein gültiger Code/.test(await pg.textContent('#app')), w + ': ungültiger Code abgelehnt');
    await pg.fill('[data-fc]', 'Hier dein Code: ' + enc(R1) + ' danke'); await pg.click('[data-a=fcadd]');
    let t = await pg.textContent('#app');
    ok(/Ergebnis vom 1.11.2026/.test(t) && /15 bis 19 %/.test(t) && /schlecht zu sehen/.test(t), w + ': Ergebnis angezeigt');
    const O = await pg.evaluate(() => T().plan.days.O.map(x => [exOf(x.id).m, x.s]));
    ok(O.some(x => x[0] === 'hint') && O.some(x => x[0] === 'rueV') && O.find(x => x[0] === 'hint')[1] === 4, w + ': hintere Schulter früher und mit 4 Sätzen ' + JSON.stringify(O) + ' vorher ' + before);
    ok(await pg.evaluate(() => fcPri().join()) === 'hint,seite', w + ': Prioritäten hint, seite');
    await pg.fill('[data-fc]', enc(R2)); await pg.click('[data-a=fcadd]'); t = await pg.textContent('#app');
    ok(/\+1 seit 1.11.2026/.test(t) && /Frühere Checks/.test(t) && /vorher 15 bis 19/.test(t), w + ': Vergleich mit letztem Mal');
    ok(await pg.locator('#app b:text("x")').count() === 0 && t.includes('<b>x</b>'), w + ': Text aus dem Code wird nicht als HTML ausgeführt');
    ok(await pg.evaluate(() => fcPri().join()) === 'hint,rueV', w + ': Haltung → hintere Schulter');
    if (w === 390) await pg.screenshot({ path: SHOT + 'fc.png', fullPage: true });
    ok(/Nächster Check lohnt sich ab/.test(t), w + ': nächster Termin genannt');
    await pg.evaluate(() => { T().fc[0].at -= 43 * 864e5; U.tv = ''; render(); });
    ok(/Zeit für einen neuen Form-Check/.test(await pg.textContent('#app')) && /neuer fällig/.test(await pg.textContent('#app')), w + ': Hinweis nach 6 Wochen');
    await pg.click('[data-a=fcsn]'); ok(!/Zeit für einen neuen Form-Check/.test(await pg.textContent('#app')), w + ': in einer Woche wieder');
    await pg.evaluate(() => { T().fcSn = Date.now() - 1; render(); }); ok(/Zeit für einen neuen Form-Check/.test(await pg.textContent('#app')), w + ': nach der Woche wieder da');
    await pg.click('[data-a=tv][data-v=fc]');
    await pg.click('[data-a=fcuse]'); ok(await pg.evaluate(() => T().fcUse === 0 && fcPri().length === 0), w + ': Ausrichten aus');
    await pg.click('[data-a=fcdel]'); ok(await pg.evaluate(() => T().fc.length) === 1, w + ': Löschen');
    ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), w + ': kein Querscrollen');
    ok(!errs.length, w + ': keine JS-Fehler ' + errs.join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles OK'); process.exit(fails ? 1 : 0);
})();
