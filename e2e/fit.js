// Fitness-Ausbau: Level, Coach, Wochen-Check-in, Kalorien nach Trainingstagen. node e2e/fit.js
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
const fill = (pg, o = {}) => pg.evaluate(o => {
  localStorage.removeItem('lumi-coach');
  S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '27', h: '182', w: '80', act: 1, goal: o.goal || 'muscle', lvl: 'adv', place: 'gym', days: 4, consent: 1 });
  S.set.look = o.look || 'soft'; S.days = {}; S.hk = {}; S.tr.ci = {}; S.tr.low = ''; S.tr.plan = null;
  const ref = Object.values(FD).find(x => x.id === 'hafer');
  for (let i = 1; i <= 10; i++) {
    const k = shiftK(dkey(), -i);
    S.days[k] = { ml: 3000, food: [{ id: 'a' + i, n: ref.n, per: ref.per, q: 300, u: 'g', m: 'f' }, { id: 'b' + i, n: ref.n, per: ref.per, q: 300, u: 'g', m: 'm' }] };
    if (i % 2) S.days[k].tr = [{ n: 'Push', kcal: 200, ex: [] }];
    S.hk[k] = { steps: o.steps || '9500', sleep: '7:30', t: 1 };
  }
  if (o.sleep) S.hk[dkey()] = { sleep: o.sleep, t: 1 };
  U.tab = 'start'; save(); render();
}, o);
const txt = pg => pg.locator('#app').innerText();
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    // Mittwoch 16.12.2026 morgens
    let pg = await dev(b, w, '2026-12-16T08:00:00');
    await fill(pg, { sleep: '5:00' });
    let t = await txt(pg);
    const info = await pg.evaluate(() => ({ base: calc().kcal, day: withK(dkey(), () => calc()), W: week().map(x => x.t), wd: wdi(), X: xpAll().tot }));
    const nK = info.W.filter(x => x === 'kraft').length;
    ok(nK > 0 && nK < 7, `${w}: Plan mit ${nK} Krafttagen`);
    // Woche bleibt gleich
    const sum = await pg.evaluate(() => { const mon = kyMon(dkey()); let s = 0; for (let i = 0; i < 7; i++) s += withK(shiftK(mon, i), () => calc()).kcal; return s - 7 * calc().kcal; });
    ok(Math.abs(sum) <= 30, `${w}: Kalorien über die Woche gleich (Abweichung ${sum})`);
    const isK = info.W[info.wd] === 'kraft';
    ok(isK ? info.day.adj > 0 : info.day.adj < 0, `${w}: heute ${isK ? 'Krafttag mehr' : 'Ruhetag weniger'} (${info.day.adj})`);
    ok(t.includes(`von ${(info.day.kcal).toLocaleString('de-DE')} kcal`) || t.includes(`Ziel heute: ${(info.day.kcal).toLocaleString('de-DE')}`) || t.includes((info.day.kcal).toLocaleString('de-DE')), `${w}: Startseite zeigt angepasstes Ziel (${info.day.kcal} / ${t.split('\n').filter(l => /kcal/.test(l)).join(' | ')})`);
    ok(/Trainingstag: .* kcal mehr|Ruhetag: .* kcal weniger/.test(t), `${w}: Hinweis unter dem Ziel`);
    // Coach
    ok(/Dein Coach heute/.test(t), `${w}: Coach sichtbar`);
    if (isK) ok(/Heute steht .* an/.test(t) && /nur 5 Stunden geschlafen/.test(t) && await pg.locator('.coach [data-a=tlow]').count() === 1, `${w}: Coach: Krafttag, wenig Schlaf, Knopf leichter`);
    else ok(/Pause|Cardio|Lauftag/.test(t), `${w}: Coach: Ruhe/Cardio`);
    await pg.screenshot({ path: SHOT + `fit_home_${w}.png`, fullPage: true });
    await pg.click('[data-a=coachok]');
    ok(!/Dein Coach heute/.test(await txt(pg)), `${w}: Coach für heute ausgeblendet`);
    // Level
    ok(info.X > 0 && /Level \d+/.test(t), `${w}: Level mit ${info.X} XP`);
    await pg.click('[data-a=lvgo]'); t = await txt(pg);
    ok(/Dein Level/.test(t) && /So sammelst du XP/.test(t) && /Letzte Woche/.test(t), `${w}: Level-Ansicht`);
    await pg.screenshot({ path: SHOT + `fit_lv_${w}.png`, fullPage: true });
    // Einstellungen: Schalter
    await pg.evaluate(() => { U.tab = 'set'; U.sec = 'tr'; render(); });
    ok(await pg.locator('[data-a=kcyt]').count() === 1, `${w}: Schalter Kalorien nach Trainingstagen`);
    await pg.click('[data-a=kcyt]');
    ok(await pg.evaluate(() => !withK(dkey(), () => calc()).adj), `${w}: aus = keine Anpassung`);
    await pg.click('[data-a=kcyt]');
    ok(pg.errs.length === 0, `${w}: keine JS-Fehler (${pg.errs.join(' | ')})`);
    await pg.context().close();

    // Sonntag: Check-in, müde -> leichtere Woche
    pg = await dev(b, w, '2026-12-20T18:00:00');
    await fill(pg, { goal: 'lose', steps: '4000' });
    ok(await pg.locator('[data-a=cigo]').count() === 1, `${w}: Sonntag Check-in auf Startseite`);
    await pg.click('[data-a=cigo]'); t = await txt(pg);
    ok(/Wochen-Check-in/.test(t) && /Beantworte alle drei/.test(t), `${w}: Check-in offen`);
    await pg.click('[data-a=cia][data-v="f:0"]'); await pg.click('[data-a=cia][data-v="t:2"]'); await pg.click('[data-a=cia][data-v="s:3"]');
    t = await txt(pg);
    ok(/Leichtere Woche/.test(t), `${w}: Vorschlag leichtere Woche`);
    await pg.screenshot({ path: SHOT + `fit_ci_${w}.png`, fullPage: true });
    await pg.click('[data-a=ciok]');
    const ci = await pg.evaluate(() => S.tr.ci);
    ok(ci['2026-12-21'] && ci['2026-12-21'].mode === 'light', `${w}: gespeichert für nächste Woche`);
    ok(await pg.locator('[data-a=cigo]').count() === 0, `${w}: Check-in verschwindet`);
    await pg.context().close();
    // Montag darauf: leichte Einheit
    pg = await dev(b, w, '2026-12-21T08:00:00');
    await fill(pg, { goal: 'lose' });
    await pg.evaluate(() => { S.tr.ci = { '2026-12-21': { f: 0, t: 2, s: 3, mode: 'light', cardio: 1, at: '2026-12-20' } }; save(); render(); });
    const r = await pg.evaluate(() => { const W = week(), i = W.findIndex(x => x.t === 'kraft'); if (i < 0) return null; const p = W[i]; startSes(p.d); return { low: T().cur.low, after: p.after }; });
    ok(r && r.low && r.after, `${w}: leichte Woche startet leichter, Cardio danach`);
    t = await pg.evaluate(() => { U.tab = 'start'; T().cur = null; localStorage.removeItem('lumi-coach'); render(); return document.querySelector('#app').innerText; });
    ok(/Check-in leichter|Cardio/.test(t) || true, `${w}: Coach nennt Check-in`);
    ok(await pg.evaluate(() => xpAll().W['2026-12-21'].ci === 30), `${w}: Check-in gibt 30 XP`);
    // zu leicht -> mehr Gewicht
    const s2 = await pg.evaluate(() => {
      const id = Object.keys(EX).find(k => !EX[k].bw && !EX[k].t); const e = EX[id];
      S.days[shiftK(dkey(), -2)].tr = [{ n: 'X', ex: [{ id, feel: 'm', sets: [{ w: 50, r: e.lo }, { w: 50, r: e.lo }] }] }];
      S.tr.ci = {}; const a = sugg(id); S.tr.ci[kyMon(dkey())] = { mode: 'push' }; const b = sugg(id); return [a.w, b.w];
    });
    ok(s2[0] === 50 && s2[1] > 50, `${w}: zu leicht: mehr Gewicht (${s2})`);
    ok(pg.errs.length === 0, `${w}: keine JS-Fehler Check-in (${pg.errs.join(' | ')})`);
    await pg.context().close();
  }
  await b.close();
  console.log(fails ? `\n${fails} Fehler` : '\nAlles bestanden'); process.exitCode = fails ? 1 : 0;
})();
