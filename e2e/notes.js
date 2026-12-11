// Plan aus Notizen übernehmen: Erkennung verschiedener Schreibweisen und Übernahme. node e2e/notes.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const N1 = `Push Day (Montag)
Bankdrücken 4x8 70kg
Schrägbank KH 3x10 24kg
Schulterdrücken Maschine 3x12 40
Seitheben 3x15 10kg
Trizeps Seil 3x12 25kg
Dips 3x max

Pull (Mittwoch)
Latzug 4x10 60 kg
Rudern Kabel 3x12 55kg
Face Pulls 3x15 20
Bizeps Curls SZ 3x10 30kg
Hammer Curls 3x12 12kg

Beine Freitag
Kniebeugen: 80kg 8/8/6
Beinpresse 3x12 150kg
Beinbeuger 3 Sätze à 12 Wdh 45kg
Wadenheben 4x15
Plank 3x60s`;
const N2 = `Montag
Bankdrücken
Satz 1: 60kg x 10
Satz 2: 60kg x 9
Satz 3: 57,5kg x 8
Rudern einarmig 3x12 22,5kg

Donnerstag
- Hip Thrust 4 x 10 @ 80
- Bulgarian Split Squats 3x10 je Bein 12kg
- Abduktoren 3x15 50kg
- Kettlebell Swings 3x15 16kg`;
const N3 = `Tag 1: Oberkörper
1. Bench Press 3 sets of 8 @ 60kg
2. Lat Pulldown 3x10-12 50kg
3. Arnold Press 3x10 14kg
Tag 2: Unterkörper
1. Squat 5x5 90kg
2. Romanian Deadlift 3x8 70kg
3. Leg Curl 3x12 40kg
Mittwoch: Ruhetag`;
const N4 = `Bankdrücken 3x10 50kg
Latzug 3x10 45kg
Kniebeugen 3x8 60kg`;
const N5 = `Mo + Do Ganzkörper
Goblet Squat 3x12 16kg
Liegestütze 3x10
Rudern mit Band 3x15

Pause 90 Sekunden
Cardio 20 min Laufband`;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await serve(ctx);
  const pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.goto(URL);
  await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'T', sex: 'm', age: '28', h: '180', w: '80', goal: 'muscle', lvl: 'adv', place: 'gym', days: 3, consent: 1 }); render(); });
  const P = t => pg.evaluate(t => parsePlan(t), t);
  let r = await P(N1);
  ok(r.days.length === 3 && r.days.map(d => d.name).join('|') === 'Push Day|Pull|Beine', 'N1: 3 Tage mit Namen ' + r.days.map(d => d.name).join('|'));
  ok(r.days.map(d => d.wd.join()).join('|') === '0|2|4', 'N1: Wochentage Mo, Mi, Fr');
  const f = (d, i) => r.days[d].ex[i];
  ok(f(0, 0).id === 'bench' && f(0, 0).s === 4 && f(0, 0).lo === 8 && f(0, 0).w === 70, 'Bankdrücken 4x8 70kg');
  ok(f(0, 1).id === 'incl_kh' && f(0, 1).w === 24, 'Schrägbank KH 24 kg');
  ok(f(0, 2).id === 'sp_ma' && f(0, 2).w === 40 && f(0, 2).lo === 12, 'Schulterdrücken Maschine 3x12 40 (Zahl ohne kg)');
  ok(f(0, 3).id === 'lat_kh' && f(0, 4).id === 'pushdown' && f(0, 4).w === 25, 'Seitheben, Trizeps Seil');
  ok(f(0, 5).id === 'dips_bar' && f(0, 5).s === 3, 'Dips 3x max (Studio: Barren)');
  ok(f(1, 0).id === 'lat' && f(1, 0).w === 60 && f(1, 1).id === 'row_ka' && f(1, 2).id === 'facepull' && f(1, 2).w === 20, 'Pull-Tag');
  ok(f(1, 3).id === 'curl_sz' && f(1, 4).id === 'hammer', 'Curls SZ und Hammer');
  ok(f(2, 0).id === 'sq_lh' && f(2, 0).s === 3 && f(2, 0).w === 80 && f(2, 0).base.map(x => x.r).join() === '8,8,6', 'Kniebeugen: 80kg 8/8/6');
  ok(f(2, 2).id === 'curl_lie' && f(2, 2).s === 3 && f(2, 2).lo === 12 && f(2, 2).w === 45, 'Beinbeuger 3 Sätze à 12 Wdh 45kg');
  ok(f(2, 3).id === 'calf' && f(2, 4).id === 'plank' && f(2, 4).lo === 60 && f(2, 4).t === 60, 'Wadenheben, Plank 3x60s');
  r = await P(N2);
  ok(r.days.length === 2 && r.days[0].ex[0].id === 'bench' && r.days[0].ex[0].s === 3 && r.days[0].ex[0].w === 60 && r.days[0].ex[0].base[2].w === 57.5, 'N2: Satz-Zeilen unter Übung (57,5 kg)');
  ok(r.days[0].ex[1].id === 'row_kh' && r.days[0].ex[1].w === 22.5, 'N2: Rudern einarmig 22,5 kg');
  ok(r.days[1].ex[0].id === 'hipthrust' && r.days[1].ex[0].w === 80 && r.days[1].ex[0].s === 4, 'N2: Hip Thrust 4 x 10 @ 80');
  ok(r.days[1].ex[1].id === 'bulg' && r.days[1].ex[2].id === 'abd' && r.days[1].ex[3].id === 'swing', 'N2: Bulgarian, Abduktoren, Swings');
  ok(r.days[0].wd[0] === 0 && r.days[1].wd[0] === 3, 'N2: Mo und Do');
  r = await P(N3);
  ok(r.days.length === 2 && r.days[0].name === 'Oberkörper' && r.days[1].name === 'Unterkörper', 'N3: Tag 1/Tag 2 Namen, Ruhetag ignoriert');
  ok(r.days[0].ex[0].id === 'bench' && r.days[0].ex[0].s === 3 && r.days[0].ex[0].lo === 8 && r.days[0].ex[0].w === 60, 'N3: Bench Press 3 sets of 8 @ 60kg');
  ok(r.days[0].ex[1].id === 'lat' && r.days[0].ex[1].lo === 10 && r.days[0].ex[1].hi === 12, 'N3: Lat Pulldown 3x10-12');
  ok(r.days[0].ex[2].id === 'sp_kh' || !r.days[0].ex[2].id, 'N3: Arnold Press → Schulterdrücken oder eigene Übung');
  ok(r.days[1].ex.map(x => x.id).join() === 'sq_lh,rdl,curl_lie' && r.days[1].ex[0].s === 5, 'N3: Squat 5x5, RDL, Leg Curl');
  r = await P(N4);
  ok(r.days.length === 1 && r.days[0].name === 'Mein Training' && r.days[0].ex.length === 3, 'N4: ohne Überschrift ein Tag');
  r = await P(N5);
  ok(r.days.length === 1 && r.days[0].wd.join() === '0,3' && r.days[0].ex.length === 3 && r.skipped === 2, 'N5: Mo + Do, Pause/Cardio übersprungen');
  ok(r.days[0].ex[1].id === 'push' && r.days[0].ex[2].id === 'row_band', 'N5: Liegestütze, Rudern mit Band');
  // ---- Übernahme über die Oberfläche
  await pg.evaluate(() => { U.tab = 'train'; H.tv('plan'); });
  await pg.click('text=Plan aus Notizen übernehmen');
  await pg.fill('[data-imp]', N1 + '\nSchulter-Rotation mit Band 2x15');
  await pg.click('[data-a=impgo]');
  ok(await pg.isVisible('text=3 Tage und 17 Übungen erkannt, davon 1 als eigene Übung'), 'Vorschau: Anzahl ' + (await pg.textContent('.ok')).slice(0, 80));
  ok(await pg.isVisible('text=Trainingstage: Mo, Mi, Fr'), 'Vorschau: Trainingstage');
  await pg.click('[data-a=impx][data-v="0.5"]');
  await pg.click('text=Als Trainingsplan übernehmen');
  const st = await pg.evaluate(() => ({ cu: S.tr.plan.cu, order: S.tr.plan.order, names: S.tr.plan.names, wd: S.tr.wd, days: S.prof.days, n: Object.values(S.tr.plan.days).flat().length, own: S.tr.own.map(o => o.n + ':' + o.m), base: S.tr.base.bench }));
  ok(st.cu && st.order.length === 3 && st.wd.join() === '0,2,4' && st.days === 3 && st.n === 16, 'Plan übernommen, Tage gesetzt, Dips entfernt');
  ok(st.base && st.base.sets.length === 4 && st.base.sets[0].w === 70, 'Gewichte als Ausgangswert');
  ok((await pg.textContent('#app')).includes('Aus deinen Notizen übernommen') && (await pg.textContent('#app')).includes('Push Day'), 'Planansicht zeigt übernommenen Plan');
  // Woche: Montag = Push Day
  const wk = await pg.evaluate(() => week().map(x => x.t === 'kraft' ? dayName(x.d) : x.t));
  ok(wk[0] === 'Push Day' && wk[2] === 'Pull' && wk[4] === 'Beine', 'Woche: ' + wk.join(', '));
  // Training starten mit Push Day
  await pg.evaluate(() => { startSes('c1'); });
  const x0 = await pg.evaluate(() => S.tr.cur.ex[0]);
  ok(x0.sg === 70 && x0.lo === 8 && x0.hi === 8, 'Training: 70 kg vorgeschlagen, Ziel 8 Wdh.');
  ok((await pg.textContent('#app')).includes('Aus deinen Notizen: 70 kg × 8, 8, 8, 8'), 'Training: "Aus deinen Notizen"');
  ok(await pg.evaluate(() => S.tr.cur.n) === 'Push Day', 'Training heißt "Push Day"');
  // nach einem echten Training normale Steigerung
  await pg.evaluate(() => { const x = S.tr.cur.ex[0]; x.sets.forEach(s => { s.w = '70'; s.r = '8'; s.ok = 1; }); x.feel = 'l'; render(); });
  await pg.click('text=Training beenden'); await pg.click('text=Fertig');
  await pg.evaluate(() => startSes('c1'));
  ok(await pg.evaluate(() => S.tr.cur.ex[0].sg) === 72.5, 'Danach normale Steigerung: 72,5 kg');
  await pg.evaluate(() => { S.tr.cur = null; });
  // Einstellungen ändern überschreibt den übernommenen Plan nicht
  await pg.evaluate(() => { S.tr.dur = 30; S.prof.lvl = 'beg'; H.tv(''); });
  ok(await pg.evaluate(() => S.tr.plan.cu === 1) && !(await pg.isVisible('text=Deine Einstellungen haben sich geändert')), 'Einstellungen ändern lässt übernommenen Plan in Ruhe');
  // Fehlerfall
  await pg.evaluate(() => H.tv('imp')); await pg.fill('[data-imp]', 'Einkaufen\nMilch'); await pg.click('[data-a=impgo]');
  ok(await pg.isVisible('text=keine Übungen erkannt'), 'Unsinn: Hinweis, nichts übernommen');
  // Zurück zum Plan von Lumi
  await pg.evaluate(() => H.tv('plan')); await pg.click('text=Zurück zum Plan von Lumi');
  ok(await pg.evaluate(() => !S.tr.plan.cu && S.tr.plan.days.A), 'Zurück zum automatischen Plan');
  // schmaler Bildschirm
  await pg.setViewportSize({ width: 320, height: 700 });
  await pg.evaluate(t => { H.tv('imp'); U.ip.txt = t; H.impgo(); }, N1);
  ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), '320 px: Vorschau ohne Querscrollen');
  await pg.screenshot({ path: '/tmp/claude-0/s/934083108126/scratchpad/lumi/notes.png', fullPage: true });
  ok(!errs.length, 'keine JS-Fehler ' + errs.join(' | '));
  await b.close();
  console.log(fails ? `\n${fails} Fehler` : '\nAlles bestanden'); process.exitCode = fails ? 1 : 0;
})();
