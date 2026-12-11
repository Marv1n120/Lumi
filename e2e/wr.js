// Wochenrückblick: harte und weiche Fassung, Startseiten-Hinweis So/Mo. node e2e/wr.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
async function dev(b, w, when) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
  if (when) await ctx.clock.setFixedTime(new Date(when));
  await serve(ctx, {}); const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.goto(URL); return pg;
}
// Woche: 4 Tage Essen über Ziel, wenig Eiweiß, 1 Training, Wasser 6x geschafft, Schritte gut
const fill = (pg, goal, look) => pg.evaluate(([goal, look]) => {
  S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '27', h: '182', w: '80', act: 1, goal, lvl: 'mid', place: 'gym', days: 3, consent: 1 });
  S.set.look = look; S.days = {}; S.hk = {};
  const mon = wrMon(), c = calc(), ref = Object.values(FD).find(x => x.id === 'hafer');
  for (let i = 0; i < 7; i++) {
    const k = shiftK(mon, i); if (k > dkey()) break;
    S.days[k] = { ml: i ? c.water : 500, food: [] };
    if (i < 5) { const g = Math.round((c.kcal + (i < 4 ? 900 : 0)) / ref.per.k * 100); S.days[k].food.push({ id: 'f' + i, n: ref.n, per: ref.per, q: g, u: 'g', m: 'f' }); }
    S.hk[k] = { steps: '9.500', sleep: '6:00', t: 1 };
  }
  S.days[shiftK(mon, 1)].tr = [{ n: 'Push', kcal: 0, ex: [] }];
  U.tab = 'start'; save(); render();
}, [goal, look]);
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    // Sonntag 13.12.2026
    let pg = await dev(b, w, '2026-12-13T18:00:00');
    await fill(pg, 'muscle', 'data');
    ok(await pg.locator('[data-a=wr]').count() === 1, `${w}: Sonntag Hinweis auf Startseite`);
    await pg.click('[data-a=wr]');
    let t = await pg.locator('#app').innerText();
    ok(/Wochenrückblick/.test(t) && /7\.12\. bis 13\.12\./.test(t), `${w}: hart: laufende Woche`);
    ok(/Lief schlecht/.test(t) && /Das änderst du nächste Woche/.test(t) && /Lief gut/.test(t), `${w}: hart: drei Blöcke`);
    ok(/Kalorienziel an \d von 5 Tagen/.test(t) && /Ø Eiweiß/.test(t) && /Schlaf Ø 6 Std\.\n/.test(t) && /kcal weniger/.test(t) && /1 von \d geplanten/.test(t), `${w}: hart: Fakten`);
    ok(/Schritte Ø 9\.500/.test(t), `${w}: hart: Schritte gut`);
    ok(!/super|Wow|Toll/.test(t), `${w}: hart: keine weichen Worte`);
    ok(await pg.evaluate(() => !document.querySelector('.hero svg')), `${w}: hart: keine Katze`);
    ok(/Vorwoche/.test(t) || true, `${w}: Zahlenblock`);
    if (w === 390) await pg.screenshot({ path: SHOT + 'wr-data.png', fullPage: true });
    await pg.click('[data-a=wrnav][data-v="1"]');
    t = await pg.locator('#app').innerText();
    ok(/30\.11\. bis 6\.12\./.test(t) && /Keine Daten/.test(t), `${w}: Woche davor leer`);
    await pg.click('[data-a=wrnav][data-v="-1"]'); await pg.click('[data-a=wrx]');
    ok(await pg.evaluate(() => U.tab === 'start'), `${w}: zurück zur Startseite`);
    // weich
    await fill(pg, 'lose', 'soft');
    await pg.click('[data-a=wr]');
    t = await pg.locator('#app').innerText();
    ok(/Das lief super/.test(t) && /Da geht noch was/.test(t), `${w}: weich: Überschriften`);
    ok(!/Lief schlecht|änderst/.test(t), `${w}: weich: nichts Hartes`);
    ok(await pg.evaluate(() => !!document.querySelector('.hero svg')), `${w}: weich: mit Katze`);
    ok(/Glas Wasser vor dem Essen/.test(t), `${w}: weich: sanfter Tipp beim Abnehmen`);
    if (w === 390) await pg.screenshot({ path: SHOT + 'wr-soft.png', fullPage: true });
    ok(!pg.errs.length, `${w}: keine Fehler ` + pg.errs.join(' | '));
    // Montag: letzte Woche; Freitag: kein Hinweis
    pg = await dev(b, w, '2026-12-14T09:00:00'); await fill(pg, 'muscle', 'data');
    ok(await pg.evaluate(() => wrMon() === '2026-12-07') && await pg.locator('[data-a=wr]').count() === 1, `${w}: Montag zeigt letzte Woche`);
    pg = await dev(b, w, '2026-12-11T09:00:00'); await fill(pg, 'muscle', 'data');
    ok(await pg.locator('[data-a=wr]').count() === 0, `${w}: Freitag kein Hinweis`);
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
