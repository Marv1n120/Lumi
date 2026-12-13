// Adventskalender: Türchen bis heute, verpasste nachholen, Zukunft gesperrt, Seltenheiten, Türchen 24 legendär, Winter-Sachen nur in der Saison. node e2e/adv.js
const { chromium } = require('playwright'); const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
async function dev(b, w, when) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block', deviceScaleFactor: 1 });
  await ctx.clock.setFixedTime(new Date(when)); await serve(ctx);
  const pg = await ctx.newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); await pg.goto(URL);
  await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Lena', sex: 'w', age: '26', h: '168', w: '64', act: 1, goal: 'keep', lvl: 'beg', place: 'home', days: 3, consent: 1 }); S.set.look = 'soft'; S.g = {}; U.tab = 'start'; save(); render(); });
  return pg;
}
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    let pg = await dev(b, w, '2026-12-13T10:00:00');
    const row = pg.locator('.gamr'); ok(/Adventskalender/.test(await row.innerText()) && /13 Türchen/.test(await row.innerText()), w + ': Startseite: 13 Türchen warten');
    await row.click();
    ok(await pg.evaluate(() => U.gs === 'adv') && await pg.locator('.adr').count() === 24, w + ': Kalender mit 24 Türchen');
    ok(await pg.locator('.adr[disabled]').count() === 11 && await pg.locator('.adr[data-v="14"][disabled]').count() === 1, w + ': Türchen 14 bis 24 gesperrt');
    ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), w + ': kein Querscrollen');
    if (w === 390) await pg.screenshot({ path: SHOT + 'adv1.png', fullPage: true });
    await pg.locator('.adr[data-v="13"]').dispatchEvent('click');
    await pg.waitForSelector('.gres', { state: 'visible' });
    let o = await pg.evaluate(() => S.g.adv.o[13]); ok(!!o && ['g', 's', 'e'].includes(o.r) && /Türchen 13/.test(await pg.textContent('.gov')), w + ': Türchen 13 geöffnet: ' + JSON.stringify(o));
    await pg.waitForTimeout(1700); if (w === 390) await pg.screenshot({ path: SHOT + 'adv2.png' });
    await pg.click('[data-a=gresx]');
    ok(await pg.locator('.adr.op[data-v="13"]').count() === 1, w + ': geöffnetes Türchen zeigt die Sache');
    await pg.locator('.adr[data-v="13"]').dispatchEvent('click'); ok(await pg.locator('.gov.ag').count() === 1, w + ': nochmal ansehen ohne neue Ziehung'); await pg.click('[data-a=gresx]');
    ok(await pg.evaluate(() => Object.keys(S.g.adv.o).length) === 1, w + ': nichts doppelt gezogen');
    // Gesperrte Tür per Handler: nichts passiert
    await pg.evaluate(() => H.advo('20')); ok(await pg.evaluate(() => !S.g.adv.o[20]), w + ': Zukunft lässt sich nicht öffnen');
    // alle verpassten öffnen
    for (let i = 1; i <= 12; i++) await pg.evaluate(i => { H.advo(String(i)); U.gres = null; }, i);
    await pg.evaluate(() => render());
    ok(await pg.evaluate(() => advWait()) === 0 && /alles offen/.test(await pg.textContent('.advh')), w + ': nachgeholt, für heute alles offen');
    if (w === 390) await pg.screenshot({ path: SHOT + 'adv3.png', fullPage: true });
    ok(!pg.errs.length, w + ': keine JS-Fehler ' + pg.errs.join(' | '));
    await pg.context().close();
  }
  // Statistik der Seltenheiten (Türchen 1 bis 23) und Winter-Anteil
  let pg = await dev(b, 390, '2026-12-24T10:00:00');
  const st = await pg.evaluate(() => { const c = { g: 0, s: 0, e: 0, l: 0 }; let win = 0; for (let k = 0; k < 4000; k++) { S.g.own = []; const r = advDraw(1 + k % 23); c[r.r]++; if (GIT[r.id][3] === 'winter') win++; } return { c, win }; });
  ok(Math.abs(st.c.g / 4000 - .6) < .04 && Math.abs(st.c.s / 4000 - .3) < .04 && Math.abs(st.c.e / 4000 - .1) < .03 && st.c.l === 0, '4000 Ziehungen: ' + JSON.stringify(st.c));
  ok(st.win / 4000 > .6, 'Winter-Sachen bevorzugt: ' + (st.win / 40).toFixed(0) + ' %');
  const d24 = await pg.evaluate(() => { S.g.own = []; S.g.adv = null; U.tab = 'gam'; U.gs = 'adv'; render(); H.advo('24'); return S.g.adv.o[24]; });
  ok(d24.id === 'schlitten' && d24.r === 'l', 'Türchen 24: Schlittenfahrt (legendär)');
  await pg.waitForTimeout(1800); await pg.screenshot({ path: SHOT + 'adv4.png' });
  await pg.evaluate(() => { U.gres = null; render(); });
  const d24b = await pg.evaluate(() => { S.g.adv = null; return advDraw(24); });
  ok(d24b.r === 'l' && d24b.id !== 'schlitten' && !d24b.dup, 'Türchen 24 mit Schlitten schon da: anderes Legendäres ' + d24b.id);
  const d24c = await pg.evaluate(() => { S.g.own = Object.keys(GIT); return advDraw(24); });
  ok(d24c.dup === 400, 'alles gesammelt: Pfötchen statt Doppeltem');
  // Neues bevorzugt: nach allen g-Sachen wird nicht doppelt gezogen solange anderes frei ist
  const nd = await pg.evaluate(() => { S.g.own = Object.keys(GIT).filter(id => GIT[id][1] === 'g'); const r = []; for (let i = 0; i < 20; i++) r.push(advDraw(3)); return r.filter(x => x.dup).length; });
  ok(nd === 0, 'Gewöhnliches komplett: es kommt trotzdem Neues');
  // Saison: Boxen
  const inS = await pg.evaluate(() => { S.g.own = []; S.g.gp = 0; let w = 0; for (let i = 0; i < 300; i++) { S.g.own = []; const r = gDraw('n'); if (GIT[r.id][3] === 'winter') w++; } return w; });
  ok(inS > 0, 'Dezember: Winter-Sachen auch in Boxen (' + inS + ' von 300)');
  // Galerie aller neuen Sachen
  await pg.evaluate(() => { const ids = Object.keys(GIT).filter(id => GIT[id][3] === 'winter'); document.body.innerHTML = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px;background:#F4F1EA">${ids.map(id => `<div style="text-align:center;font:11px sans-serif">${catSVG('sit', 90, { [GIT[id][2]]: id })}<br>${GIT[id][0]} (${GIT[id][1]})</div>`).join('')}</div>`; });
  await pg.addStyleTag({ content: '*{animation:none!important}' }); await pg.screenshot({ path: SHOT + 'adv5.png', fullPage: true });
  ok(!pg.errs.length, 'keine JS-Fehler ' + pg.errs.join(' | '));
  await pg.context().close();
  // Januar: kein Kalender, Winter nicht in Boxen ab 7.1.
  pg = await dev(b, 390, '2027-01-08T10:00:00');
  const jan = await pg.evaluate(() => { let w = 0; for (let i = 0; i < 300; i++) { S.g.own = []; const r = gDraw('n'); if (GIT[r.id][3] === 'winter') w++; } return { w, on: advOn(), row: (document.querySelector('.gamr') || {}).innerText || '' }; });
  ok(jan.w === 0 && !jan.on && !/Advent/.test(jan.row), 'ab 7. Januar: kein Kalender, keine Winter-Sachen in Boxen');
  await pg.evaluate(() => { U.tab = 'gam'; U.gs = 'adv'; render(); });
  ok(/Schrank/.test(await pg.textContent('.gtabs')) && !/Advent/.test(await pg.textContent('.gtabs')) && await pg.locator('.ggrid').count() === 1, 'altes Reiter-Ziel Advent fällt auf Kleiderschrank zurück');
  ok(await pg.locator('.advb').count() === 0, 'Januar: kein Kalender-Knopf');
  await pg.context().close();
  // Darstellung Daten: nichts
  pg = await dev(b, 390, '2026-12-13T10:00:00');
  await pg.evaluate(() => { S.set.look = 'data'; render(); });
  ok(!(await pg.textContent('#app')).includes('Adventskalender'), 'Darstellung Daten: kein Kalender');
  ok(await pg.evaluate(() => !advOn()), 'Darstellung Daten: Kalender aus');
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
