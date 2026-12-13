// Spiel: Pfötchen, Pfotenspur mit Joker, Boxen, Kleiderschrank, Aufgaben, Abzeichen. node e2e/gam.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
async function dev(b, w, when) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
  if (when) await ctx.clock.setFixedTime(new Date(when));
  await ctx.addInitScript(() => { window.__noAdv = 1; }); // Adventskalender eigener Test (e2e/adv.js)
  await serve(ctx, {}); const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => d.accept());
  pg.on('console', m => m.type() === 'error' && !/404|ERR_FAILED/.test(m.text()) && pg.errs.push(m.text()));
  await pg.goto(URL); return pg;
}
const prof = (pg, look = 'soft') => pg.evaluate(look => { S.onb = 1; Object.assign(S.prof, { name: 'Lena', sex: 'w', age: '26', h: '168', w: '64', act: 1, goal: 'lose', lvl: 'beg', place: 'home', days: 3, consent: 1 }); S.set.look = look; S.days = {}; S.hk = {}; S.g = {}; U.tab = 'start'; save(); render(); }, look);
// guter Tag: 2 Mahlzeiten nahe am Ziel, Wasser, Training
const good = (pg, k, opt = {}) => pg.evaluate(([k, o]) => {
  const c = calc(), ref = Object.values(FD).find(x => x.id === 'hafer'), g = Math.round(c.kcal / ref.per.k * 100 / 2);
  S.days[k] = { ml: o.nowater ? 0 : c.water, food: o.empty ? [] : [{ id: 'a' + k, n: ref.n, per: ref.per, q: g, u: 'g', m: 'f', src: { t: 'db', id: 'hafer' } }, { id: 'b' + k, n: ref.n, per: ref.per, q: g, u: 'g', m: 'l', src: { t: 'db', id: 'hafer' } }] };
  if (o.tr) S.days[k].tr = [{ n: 'Ganzkörper', kcal: 0, ex: [] }];
  save();
}, [k, opt]);
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    // Start: Montag 7.12.2026
    let pg = await dev(b, w, '2026-12-07T10:00:00');
    await prof(pg);
    ok(await pg.evaluate(() => S.g.start === '2026-12-07' && S.g.box.length === 1 && S.g.box[0].id === 'start'), `${w}: Start: Geschenkbox zum Start`);
    ok(await pg.locator('.gamr').count() === 1 && /Geschenk wartet/.test(await pg.locator('.gamr').innerText()), `${w}: Startseite: Pfötchen-Zeile mit Geschenk`);
    await pg.click('.gamr');
    ok(await pg.evaluate(() => U.tab === 'gam' && U.gs === 'box'), `${w}: öffnet Boxen`);
    await pg.click('[data-a=gopen]');
    ok(await pg.locator('.gov').count() === 1, `${w}: Ziehung angezeigt`);
    const got = await pg.evaluate(() => U.gres);
    ok(got && ['g', 's', 'e'].includes(got.r) && await pg.evaluate(() => S.g.own.length === 1), `${w}: Gegenstand erhalten ${got && got.id} (${got && got.r})`);
    await pg.waitForTimeout(1700);
    if (w === 390) await pg.screenshot({ path: SHOT + 'gam-draw.png' });
    await pg.click('[data-a=gwearx]');
    ok(await pg.evaluate(id => Object.values(S.g.wear).includes(id), got.id), `${w}: angezogen`);
    if (w === 390) await pg.screenshot({ path: SHOT + 'gam-kl.png', fullPage: true });
    // Katze antippen auf Startseite öffnet Kleiderschrank
    await pg.evaluate(() => { U.tab = 'start'; render(); });
    await pg.click('.hero svg[data-a=gcat]');
    ok(await pg.evaluate(() => U.tab === 'gam' && U.gs === 'kl'), `${w}: Katze antippen öffnet Kleiderschrank`);
    // Woche: Mo bis Sa gut, Mittwoch fehlt (Joker), So gut
    for (const k of ['2026-12-07', '2026-12-08', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13']) await good(pg, k, { tr: k === '2026-12-08' });
    pg = await (async () => { const st = await pg.evaluate(() => JSON.stringify(S)); const p2 = await dev(b, w, '2026-12-14T09:00:00'); await p2.evaluate(s => { S = JSON.parse(s); save(); render(); }, st); return p2; })();
    const G = await pg.evaluate(() => ({ ds: S.g.ds, st: S.g.st, box: S.g.box.map(x => x.id), d: S.g.d, coins: gCoins() }));
    ok(G.ds['2026-12-09'] === 'j' && G.st === 6, `${w}: Joker am Mittwoch, Serie 6 ` + JSON.stringify(G.ds));
    ok(G.box.includes('w:2026-12-13'), `${w}: volle Woche: Geschenkbox`);
    ok(G.d['2026-12-13'] >= 20 && G.d['2026-12-08'] === 17, `${w}: Pfötchen pro Tag ` + JSON.stringify(G.d));
    // Aufgaben letzte Woche ausgezahlt (l7 nicht, da Mittwoch fehlt)
    const ch = await pg.evaluate(() => ({ paid: S.g.ch['2026-12-07'], st: gChalState('2026-12-07') }));
    ok(Array.isArray(ch.paid), `${w}: Aufgaben bewertet ` + JSON.stringify(ch.paid));
    // Abzeichen: Erster Tag
    ok(await pg.evaluate(() => !!S.g.bdg.tag1 && !!S.g.bdg.box1), `${w}: Abzeichen Erster Tag und Erste Box`);
    // zweiter Fehltag in einer Woche bricht die Serie
    pg = await (async () => { const st = await pg.evaluate(() => JSON.stringify(S)); const p2 = await dev(b, w, '2026-12-17T09:00:00'); await p2.evaluate(s => { S = JSON.parse(s); save(); render(); }, st); return p2; })();
    ok(await pg.evaluate(() => S.g.ds['2026-12-14'] === 'j' && S.g.ds['2026-12-15'] === 'x' && S.g.st === 0 && S.g.best === 6), `${w}: zweiter Fehltag: Serie weg, Rekord bleibt`);
    // Kaufen: zu wenig, dann genug
    ok(await pg.evaluate(() => { U.tab = 'gam'; U.gs = 'box'; render(); return document.querySelector('[data-a=gbuy][data-v=g]').disabled; }), `${w}: Goldbox zu teuer gesperrt`);
    await pg.evaluate(() => { S.g.bc += 5000; render(); });
    const before = await pg.evaluate(() => gCoins());
    await pg.click('[data-a=gbuy][data-v=g]');
    ok(await pg.evaluate(b => gCoins() === b - 1200 && S.g.box.some(x => x.t === 'g' && !x.o), before), `${w}: Goldbox gekauft`);
    // Sicher legendär spätestens bei der 4.
    const rs = await pg.evaluate(() => { const out = []; S.g.gp = 0; for (let i = 0; i < 12; i++) out.push(gDraw('g').r); return out; });
    let run = 0, okp = true; for (const r of rs) { if (r === 'l') run = 0; else if (++run >= 4) okp = false; }
    ok(okp && rs.every(r => r !== 'g'), `${w}: Goldbox: nie 4 ohne Legendär, nie gewöhnlich ` + rs.join(''));
    ok(await pg.evaluate(() => { const o = []; for (let i = 0; i < 60; i++) o.push(gDraw('n').r); return o.every(r => r !== 'l'); }), `${w}: Geschenkbox nie legendär`);
    // alles öffnen, legendäre Ziehung ansehen
    await pg.evaluate(() => { S.g.box.push({ id: 'k:x', t: 'g', o: 0 }); S.g.gp = 3; U.gs = 'box'; render(); });
    await pg.click('[data-a=gopen][data-v="k:x"]');
    await pg.waitForTimeout(2300);
    ok(await pg.evaluate(() => U.gres.r === 'l') && await pg.locator('.gov.l .gcf').count() > 20, `${w}: legendäre Ziehung mit Konfetti`);
    if (w === 390) await pg.screenshot({ path: SHOT + 'gam-leg.png' });
    await pg.click('[data-a=gwearx]');
    // jeden Gegenstand einmal zeichnen (keine Fehler)
    const n = await pg.evaluate(() => { let c = 0; for (const id of Object.keys(GIT)) for (const p of ['sit', 'cheer', 'sleep', 'lift', 'bowl', 'mask']) { const s = catSVG(p, 80, { [GIT[id][2]]: id }); if (s.includes('<svg')) c++; } return c; });
    ok(n === (await pg.evaluate(() => Object.keys(GIT).length)) * 6, `${w}: alle ${n / 6} Gegenstände in allen Posen gezeichnet`);
    // Tabs
    for (const t of ['kl', 'box', 'auf', 'abz']) { await pg.click(`.gtabs [data-v=${t}]`); ok(await pg.evaluate(t => U.gs === t, t), `${w}: Tab ${t}`); if (w === 390) await pg.screenshot({ path: SHOT + 'gam-' + t + '.png', fullPage: true }); }
    for (const sl of ['kopf', 'gesicht', 'hals', 'pfote', 'bg', 'fell']) { await pg.click('[data-a=gam][data-v=kl]'); await pg.click(`[data-a=gsl][data-v=${sl}]`); ok(await pg.locator('.git').count() > 2, `${w}: Kleiderschrank ${sl}`); }
    // Daten-Darstellung: nichts davon
    await pg.evaluate(() => { S.set.look = 'data'; U.tab = 'start'; render(); });
    ok(await pg.locator('.gamr, [data-a=gcat]').count() === 0, `${w}: Daten-Darstellung ohne Spiel`);
    await pg.evaluate(() => { U.tab = 'gam'; render(); });
    ok(await pg.evaluate(() => U.tab === 'start'), `${w}: Sammlung in Daten-Darstellung nicht erreichbar`);
    // Synchronisierung: Schlüssel g
    ok(await pg.evaluate(() => 'g' in keysOf()), `${w}: wird synchronisiert`);
    ok(!pg.errs.length, `${w}: keine Fehler ` + pg.errs.join(' | '));
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
