// Plan aus Notizen: Marvins Format (Übungsliste, darunter nummerierte Ergebnisse) und umgeschriebene Fassung. node e2e/plan.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { serve, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const T1 = fs.readFileSync(path.join(__dirname, 'plan-marvin.txt'), 'utf8'), T2 = fs.readFileSync(path.join(__dirname, 'plan-marvin2.txt'), 'utf8');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await serve(ctx, {}); const pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.goto(URL); await pg.waitForFunction(() => { try { return !!S.fd; } catch { return false; } });
  await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '27', h: '182', w: '80', act: 1, goal: 'muscle', lvl: 'adv', place: 'gym', days: 3, consent: 1 }); render(); });
  const sum = t => pg.evaluate(t => parsePlan(t).days.map(d => ({ n: d.name, ex: d.ex.map(x => ({ id: x.id, src: x.src, s: x.s, lo: x.lo, hi: x.hi, b: (x.base || []).map(s => s.w + 'x' + s.r).join(' ') })) })), t);
  for (const [nm, t] of [['Original', T1], ['Umgeschrieben', T2]]) {
    const d = await sum(t);
    ok(d.length === 3 && d.map(x => x.n.replace(/^Tag /, '')).join(',') === 'Push,Pull,Beine', `${nm}: 3 Tage Push, Pull, Beine ` + d.map(x => x.n));
    ok(d[0].ex.length === 6 && d[1].ex.length === 7 && d[2].ex.length === 7, `${nm}: 6, 7, 7 Übungen`);
    const f = (di, i) => d[di].ex[i];
    ok(f(0, 0).id === 'bench' || /Bankdr/.test(f(0, 0).src), `${nm}: Bankdrücken erkannt`);
    ok(f(0, 0).b === '40x12 40x12 40x9' && f(0, 0).lo === 8 && f(0, 0).hi === 12, `${nm}: Bankdrücken 40 kg 12/12/9, 8-12 ` + JSON.stringify(f(0, 0)));
    ok(f(0, 1).b === '14x12 14x12 16x12', `${nm}: Schrägbank 14/14/16 ` + f(0, 1).b);
    ok(f(0, 5).b === '40x12 35x12 35x12', `${nm}: Überkopf 40/35/35 ` + f(0, 5).b);
    ok(f(1, 0).id === 'pull' && f(1, 0).b === '0x8 0x7 0x4', `${nm}: Klimmzüge 8/7/4 Wdh ` + f(1, 0).b);
    ok(f(1, 1).b === '70x12 70x12 70x8', `${nm}: Latzug 70 kg 12/12/8 ` + f(1, 1).b);
    ok(f(1, 5).b === '10x15 10x15 10x10', `${nm}: Hammer 10 kg 15/15/10 ` + f(1, 5).b);
    ok(f(2, 0).b === '150x12 190x12 190x12', `${nm}: Beinpresse 150/190/190 ` + f(2, 0).b);
    ok(f(2, 5).id === 'hyper' && f(2, 5).b === '75x12 80x12 85x12', `${nm}: Rückenstrecker statt RDL ` + JSON.stringify(f(2, 5)));
    ok(f(2, 6).b === '80x12 85x12 90x12', `${nm}: Bauchmaschine ` + f(2, 6).b);
    ok(d.every(x => x.ex.every(e => !/^\d/.test(e.src) && !/raps|mal\b/i.test(e.src))), `${nm}: keine Ergebniszeile als Übung`);
  }
  // Übernehmen über die Oberfläche
  await pg.evaluate(() => { U.tab = 'train'; U.tv = 'imp'; render(); });
  if (!(await pg.locator('[data-imp]').count())) await pg.evaluate(() => { U.ip = { txt: '', res: null }; U.tv = 'imp'; render(); });
  await pg.fill('[data-imp]', T1); await pg.click('[data-a=impgo]');
  ok(/3 Tage und 20 Übungen erkannt/.test(await pg.locator('#app').innerText()), 'Oberfläche: 3 Tage, 20 Übungen');
  await pg.click('[data-a=impok]');
  const r = await pg.evaluate(() => ({ order: T().plan.order.map(k => T().plan.names[k]), base: T().base, own: T().own.map(o => o.n), hy: Object.entries(T().plan.days).flatMap(([, v]) => v.map(x => exOf(x.id).n)) }));
  ok(r.order.join(',') === 'Push,Pull,Beine', 'Plan übernommen ' + r.order);
  ok(r.base.bench && r.base.bench.sets.map(s => s.w).join('/') === '40/40/40', 'Ausgangsgewicht Bankdrücken');
  ok(r.base.hyper && r.base.hyper.sets.map(s => s.w).join('/') === '75/80/85' && r.own.length === 1, 'Rückenstrecker behält Gewicht, nur Bauchmaschine eigene Übung ' + r.own);
  ok(!errs.length, 'keine JS-Fehler ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
