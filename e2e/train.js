// Training (Schritt 3): Plan, Woche, Einheit, Steigerung, Tauschen, Plan bearbeiten, Cardio, Laufplan, Einstellungen. node e2e/train.js
const { chromium } = require('playwright');
const { serve, DB, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
async function dev(b, opts = {}, w = 390) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
  await serve(ctx, opts);
  const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message));
  pg.on('console', m => m.type() === 'error' && !/mock\.test/.test(m.text()) && pg.errs.push(m.text()));
  pg.on('dialog', d => d.accept(pg.promptVal || ''));
  await pg.addInitScript(() => { window.__wl = 0; Object.defineProperty(navigator, 'wakeLock', { value: { request: async () => { window.__wl++; return { release: async () => { window.__wl--; }, addEventListener() { } }; } } }); });
  await pg.goto(URL); return pg;
}
// Profil setzen; heute ist immer ein Trainingstag (erster Tag der Liste)
async function setup(pg, p = {}, tr = {}) {
  await pg.evaluate(([p, tr]) => {
    S.onb = 1; Object.assign(S.prof, { name: 'Test', sex: 'm', age: '28', h: '180', w: '80', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 }, p);
    S.tr = Object.assign(clone(DEF.tr), tr); S.tr.opt = Object.assign(clone(DEF.tr.opt), tr.opt || {});
    if (tr.rel) S.tr.wd = tr.rel.map(x => (wdi() + x) % 7);
    delete S.tr.rel; S.tr.plan = null; S.days = {}; U.tab = 'train'; U.tv = ''; render();
  }, [p, tr]);
}
const txt = pg => pg.textContent('#app');
const overflow = pg => pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
(async () => {
  const b = await chromium.launch();
  const pg = await dev(b);
  // ---- Plan und Woche
  await setup(pg, { goal: 'lose' }, { rel: [0, 2, 4] });
  let w = await pg.evaluate(() => week().map(x => x.t));
  ok(w.filter(x => x === 'kraft').length === 2 && w.filter(x => x === 'cardio').length === 1, 'Anfänger, 3 Tage, Abnehmen: 2 Kraft + 1 Cardio');
  ok(w[await pg.evaluate(() => wdi())] === 'kraft', 'Heute ist ein Krafttag');
  ok(await pg.evaluate(() => split().join('')) === 'AB', 'Ganzkörper A/B');
  ok((await txt(pg)).includes('so nimmt das Cardio dem Krafttraining keine Energie'), 'Erklärung der Verteilung');
  await setup(pg, { lvl: 'adv', goal: 'muscle' }, { rel: [0, 1, 3, 4] });
  ok(await pg.evaluate(() => split().join('')) === 'OU', 'Fortgeschritten 4 Tage: Ober/Unter');
  await setup(pg, { lvl: 'pro', goal: 'muscle' }, { rel: [0, 1, 2, 3, 4, 5] });
  ok(await pg.evaluate(() => split().join('') + sCount()) === 'PZL6', 'Profi 6 Tage: Drücken/Ziehen/Beine, 6 Krafttage');
  await setup(pg, { lvl: 'beg', goal: 'keep' }, { rel: [0, 1, 2, 3, 4], opt: { cardio: 0 } });
  w = await pg.evaluate(() => week().map(x => x.t));
  ok(w.filter(x => x === 'kraft').length === 3 && w.filter(x => x === 'erh').length === 2 && !w.includes('cardio'), 'Cardio aus: 3 Kraft, Rest locker');
  ok(await pg.evaluate(() => { const w = week(), k = w.map((x, i) => x.t === 'kraft' ? i : -1).filter(i => i >= 0); return k.every((d, i) => i === 0 || d - k[i - 1] >= 2) || k.length < 2; }), 'Krafttage nicht direkt hintereinander, wo möglich');
  // Dauer
  for (const [d, n] of [[30, 4], [45, 5], [60, 6]]) { await setup(pg, {}, { rel: [0, 2, 4], dur: d }); ok(await pg.evaluate(() => S.tr.plan.days.A.length) === n, `${d} Minuten: ${n} Übungen`); }
  // Zu Hause ohne Geräte / mit Kurzhanteln
  await setup(pg, { place: 'home', sex: 'f' }, { rel: [0, 2, 4] });
  let eqs = await pg.evaluate(() => Object.values(S.tr.plan.days).flat().map(x => exOf(x.id).eq));
  ok(eqs.length >= 4 && eqs.every(e => e === 'k'), 'Zu Hause ohne Geräte: nur Körpergewicht ' + eqs.join(','));
  ok(await pg.evaluate(() => S.tr.plan.days.A.slice(0, 3).some(x => exOf(x.id).m === 'po')), 'Damen: Po weit vorn im Plan');
  await pg.evaluate(() => H.tab('set'));
  ok(await pg.isVisible('text=Was hast du zu Hause?'), 'Ausstattung in Einstellungen bei Zu Hause');
  await pg.click('#tset [data-a=teq][data-v=kh]');
  eqs = await pg.evaluate(() => { ensurePlan(); return Object.values(S.tr.plan.days).flat().map(x => exOf(x.id).eq); });
  ok(eqs.includes('kh') && eqs.every(e => e === 'k' || e === 'kh'), 'Mit Kurzhanteln: Kurzhantel-Übungen');
  ok(!(await pg.evaluate(() => Object.values(S.tr.plan.days).flat().some(x => exOf(x.id).g))), 'Ohne Hantelbank keine Bank-Übungen');
  await setup(pg, {}, { rel: [0, 2, 4] }); await pg.evaluate(() => H.tab('set'));
  ok(!(await pg.isVisible('text=Was hast du zu Hause?')), 'Ausstattung ausgeblendet im Studio');
  // Beschwerden
  await pg.click('#tset [data-a=tinj][data-v=knie]');
  ok(await pg.evaluate(() => { ensurePlan(); return Object.values(S.tr.plan.days).flat().every(x => !exOf(x.id).j.includes('knie')); }), 'Knie-Beschwerden: keine Knie-Übungen');
  // ---- Einheit
  await setup(pg, {}, { rel: [0, 2, 4] });
  await pg.click('text=Training starten');
  ok(await pg.isVisible('text=Training beenden'), 'Training gestartet');
  ok(await pg.isVisible('text=Aufwärmen') && (await txt(pg)).includes('Dehnen'), 'Aufwärmen und Dehnen sichtbar');
  ok((await txt(pg)).includes('Erstes Mal'), 'Erstes Mal: Hinweis');
  ok(await pg.isVisible('.srow.wu >> text=Aufwärmsatz'), 'Aufwärmsatz-Zeile beim ersten Mal');
  ok(await pg.evaluate(() => window.__wl) === 0, 'Bildschirm-an aus: keine Sperre angefordert');
  const n0 = await pg.evaluate(() => S.tr.cur.ex.length);
  // Übung 0: 40 kg, alle 12 Wdh, leicht
  const fill = async (i, wt, reps, feel) => {
    const sets = await pg.evaluate(i => S.tr.cur.ex[i].sets.length, i);
    for (let j = 0; j < sets; j++) {
      if (wt != null && await pg.$(`[data-sx="${i}.${j}.w"]`)) await pg.fill(`[data-sx="${i}.${j}.w"]`, String(wt));
      await pg.fill(`[data-sx="${i}.${j}.r"]`, String(reps));
      await pg.click(`[data-a=sck][data-v="${i}.${j}"]`);
    }
    if (feel) await pg.click(`[data-a=feel][data-v="${i}.${feel}"]`);
  };
  const id0 = await pg.evaluate(() => S.tr.cur.ex[0].id), e0 = await pg.evaluate(id => exOf(id), id0);
  await fill(0, 40, e0.hi, 'l');
  await fill(1, 20, 8, 's');
  // Satz ohne Eingaben abhaken übernimmt Vorschlag/untere Wdh
  await pg.click('[data-a=sck][data-v="2.0"]');
  ok(await pg.evaluate(() => S.tr.cur.ex[2].sets[0].r) !== '', 'Leer abgehakt: Wiederholungen ergänzt');
  await pg.waitForTimeout(250); await pg.reload(); await pg.waitForTimeout(300);
  ok(await pg.evaluate(() => S.tr.cur && S.tr.cur.ex[0].sets.every(s => s.ok)), 'Laufendes Training übersteht Neuladen');
  await pg.evaluate(() => { U.tab = 'train'; U.tv = 'ses'; render(); });
  await pg.click('text=Training beenden');
  ok(await pg.isVisible('text=Geschafft'), 'Zusammenfassung');
  const sess = await pg.evaluate(() => day().tr);
  ok(sess && sess.length === 1 && sess[0].ex.length === 3 && sess[0].kcal > 0, `Gespeichert: 3 Übungen, ${sess && sess[0].kcal} kcal`);
  await pg.click('text=Fertig');
  // Startseite: Ziel + Training
  await pg.evaluate(() => H.tab('start'));
  const goal0 = await pg.evaluate(() => withK(dkey(), () => calc()).kcal), burn = sess[0].kcal;
  ok((await txt(pg)).includes(`von ${(goal0 + burn).toLocaleString('de-DE')} kcal`), 'Startseite: Tagesziel plus Training');
  ok((await txt(pg)).includes('Heute erledigt'), 'Startseite: Training erledigt');
  // ---- Steigerung beim nächsten Mal
  await pg.evaluate(() => H.tab('train'));
  await pg.click('text=Nochmal trainieren');
  let x0 = await pg.evaluate(() => S.tr.cur.ex[0]);
  const inc = await pg.evaluate(id => INC[exOf(id).eq], id0);
  ok(x0.sg === 40 + inc, `Leicht + alles geschafft: ${40 + inc} kg vorgeschlagen (${x0.sg})`);
  ok((await txt(pg)).includes('Letztes Mal'), 'Letztes Mal angezeigt');
  const wuTxt = await pg.textContent('.srow.wu');
  ok(/Aufwärmsatz/.test(wuTxt) && wuTxt.includes(String(Math.round((40 + inc) * 0.5 / inc) * inc).replace('.', ',')), 'Aufwärmsatz mit halbem Gewicht: ' + wuTxt.replace(/\s+/g, ' '));
  let x1 = await pg.evaluate(() => S.tr.cur.ex[1]);
  ok(x1.sg === 20 && /Gleiches Gewicht/.test(x1.note), 'Schwer: gleiches Gewicht');
  // zweimal schwer -> weniger
  await fill(1, 20, 8, 's'); await pg.click('text=Training beenden'); await pg.click('text=Fertig');
  await pg.click('text=Nochmal trainieren');
  x1 = await pg.evaluate(() => S.tr.cur.ex[1]);
  ok(x1.sg < 20 && /Zweimal schwer/.test(x1.note), `Zweimal schwer: weniger (${x1.sg} kg)`);
  await pg.click('text=Training abbrechen');
  // ---- wenig Energie, 20 Minuten, heute zu Hause
  await pg.click('[data-a=tlow]'); await pg.click('[data-a=tgo]');
  x0 = await pg.evaluate(() => S.tr.cur.ex[0]);
  ok(x0.sets.length === 2 && x0.sg < 40 + inc && /Wenig Energie/.test(x0.note), 'Wenig Energie: weniger Sätze, leichter');
  await pg.click('text=Training abbrechen'); await pg.click('[data-a=tlow]');
  await pg.click('text=Heute nur 20 Minuten');
  ok(await pg.evaluate(() => S.tr.cur.ex.length === 3 && S.tr.cur.ex.every(x => x.sets.length === 2) && S.tr.cur.short), '20 Minuten: 3 Übungen, 2 Sätze');
  ok(!(await pg.isVisible('text=Aufwärmen')), '20 Minuten: ohne Aufwärm-Block');
  await pg.click('text=Training abbrechen');
  await pg.click('[data-a=thome]');
  ok(await pg.isVisible('text=Was hast du zu Hause?'), 'Heute zu Hause: Ausstattung abfragen');
  await pg.click('.hero [data-a=teq][data-v=kh]');
  await pg.click('[data-a=tgo]');
  const he = await pg.evaluate(() => S.tr.cur.ex.map(x => exOf(x.id).eq));
  ok(he.length >= 3 && he.every(e => e === 'k' || e === 'kh'), 'Heute zu Hause: nur Übungen für zu Hause ' + he.join(','));
  ok(await pg.evaluate(() => Object.values(S.tr.plan.days).flat().some(x => ['ma', 'lh', 'ka'].includes(exOf(x.id).eq))), 'Studio-Plan bleibt unverändert');
  await pg.click('text=Training abbrechen'); await pg.click('[data-a=thome]');
  // ---- Tauschen und Sperren
  await pg.click('text=Mein Plan');
  const before = await pg.evaluate(() => S.tr.plan.days.A[0].id);
  await pg.click('[data-a=swp][data-v="plan.A.0"]');
  ok(await pg.$$eval('[data-a=swtake]', e => e.length) === 3, 'Tauschen: 3 Alternativen');
  const pick = await pg.getAttribute('[data-a=swtake] >> nth=1', 'data-v');
  await pg.click('[data-a=swtake] >> nth=1');
  ok(await pg.evaluate(() => S.tr.plan.days.A[0].id) === pick, 'Getauscht im Plan');
  await pg.evaluate(() => { S.tr.dur = 60; render(); });
  ok(await pg.evaluate(() => S.tr.plan.days.A[0].id) === pick, 'Tausch bleibt nach Plan-Neuberechnung');
  await pg.click('[data-a=swp][data-v="plan.A.0"]'); await pg.click('text=Nie wieder vorschlagen');
  ok(await pg.evaluate(id => S.tr.ban.includes(id) && !Object.values(S.tr.plan.days).flat().some(x => x.id === id), pick), 'Nie wieder vorschlagen: gesperrt und ersetzt');
  await pg.evaluate(() => H.tab('set'));
  ok(await pg.isVisible('text=Wieder erlauben'), 'Gesperrte Übung in Einstellungen');
  await pg.click('text=Wieder erlauben');
  ok(await pg.evaluate(() => !S.tr.ban.length), 'Wieder erlaubt');
  // ---- Plan bearbeiten, eigene Übung, Link
  await pg.evaluate(() => { H.tab('train'); H.tv('plan'); });
  const len = await pg.evaluate(() => S.tr.plan.days.B.length);
  await pg.click('[data-a=pdel][data-v="B.0"]');
  await pg.click('[data-a=pset][data-v="B.0.1"]');
  await pg.click('[data-a=pmv][data-v="B.1"]');
  await pg.click('[data-a=padd][data-v=B]');
  await pg.fill('[data-q]', 'Hammer'); await pg.waitForTimeout(100);
  ok(await pg.$$eval('#addlist [data-a=addex]', e => e.length) === 1, 'Suche filtert Übungen');
  await pg.click('#addlist [data-a=addex]');
  await pg.click('[data-a=padd][data-v=A]'); await pg.click('text=Eigene Übung anlegen');
  await pg.fill('[data-of=n]', 'Seilrudern <b>'); await pg.click('[data-a=ofm][data-v=rueH]'); await pg.fill('[data-of=link]', 'Schau mal https://www.tiktok.com/@x/video/123 cool');
  await pg.click('text=Speichern und hinzufügen');
  const own = await pg.evaluate(() => S.tr.own[0]);
  ok(own && own.link === 'https://www.tiktok.com/@x/video/123' && await pg.evaluate(() => S.tr.plan.days.A.some(x => x.id.startsWith('own_'))), 'Eigene Übung mit Link im Plan');
  ok((await txt(pg)).includes('Seilrudern <b>'), 'Eigener Name wird sicher angezeigt');
  ok(await pg.evaluate(l => S.tr.plan.days.B.length === l && S.tr.plan.ed === 1, len), 'Plan bearbeitet (entfernt, hinzugefügt)');
  await pg.evaluate(() => { S.tr.dur = 30; H.tv(''); });
  ok(await pg.isVisible('text=Deine Einstellungen haben sich geändert'), 'Eigener Plan: Rückfrage statt Überschreiben');
  await pg.click('[data-a=pkeep]');
  ok(!(await pg.isVisible('text=Deine Einstellungen haben sich geändert')) && await pg.evaluate(() => S.tr.plan.days.A.some(x => x.id.startsWith('own_'))), 'Behalten: eigener Plan bleibt');
  pg.promptVal = 'https://youtu.be/abc';
  await pg.evaluate(() => H.tv('plan')); await pg.click('[data-a=swp][data-v="plan.A.0"]'); await pg.click('[data-a=tlink]');
  const lid = await pg.evaluate(() => S.tr.plan.days.A[0].id);
  ok(await pg.evaluate(id => S.tr.links[id] === 'https://youtu.be/abc', lid), 'Video-Link gespeichert');
  // ---- Cardio
  await pg.evaluate(() => H.tv('cardio'));
  await pg.click('[data-a=cft][data-v=rad]'); await pg.fill('[data-cf=min]', '30'); await pg.fill('[data-cf=km]', '8,5');
  ok((await pg.textContent('#cfk')).includes('kcal'), 'Cardio: Kalorien vorab');
  await pg.click('[data-a=cfsave]');
  const cd = await pg.evaluate(() => day().cardio);
  ok(cd && cd[0].type === 'rad' && cd[0].km === 8.5 && cd[0].kcal === Math.round((6.8 - 1) * 80 * 0.5), 'Cardio gespeichert (232 kcal)');
  ok((await txt(pg)).includes('Radfahren'), 'Cardio in "Zuletzt"');
  await pg.click('[data-a=tdel][data-v$="cardio|0"]');
  ok(await pg.evaluate(() => !day().cardio), 'Eintrag gelöscht');
  // ---- Laufplan
  await setup(pg, {}, { rel: [0, 2, 4] });
  await pg.click('text=Laufplan erstellen');
  ok((await txt(pg)).includes('8 Wochen'), 'Anfänger 5 km: 8 Wochen vorgeschlagen');
  for (let i = 0; i < 3; i++) await pg.click('[data-a=rwk][data-v="-1"]');
  ok(await pg.isVisible('text=mindestens 8 Wochen'), 'Zu kurz: Hinweis');
  await pg.click('[data-a=rkm][data-v="5"]'); await pg.click('text=Plan erstellen');
  const rs = await pg.evaluate(() => Array.from({ length: S.tr.run.wk * 3 }, (_, j) => runSes(j)));
  ok(rs.length === 24 && /×/.test(rs[0].txt) && /Ziel: 5 km/.test(rs[23].txt) && /am Stück/.test(rs[21].txt), `Laufplan: ${rs[0].txt} … ${rs[23].txt}`);
  const runMin = t => { const m = t.match(/(\d+) × \(([\d,]+) Min/); return m ? m[1] * parseFloat(m[2].replace(',', '.')) : /(\d+) Minuten am Stück/.test(t) ? +t.match(/(\d+) Minuten/)[1] : 999; };
  ok(rs.slice(0, -1).every((s, i) => i === 0 || runMin(s.txt) >= runMin(rs[i - 1].txt)), 'Laufzeit steigt von Woche zu Woche');
  ok(rs.slice(0, -1).every(s => runMin(s.txt) <= 38), 'Kein Trainingslauf länger als der Ziellauf');
  await pg.click('text=Lauf geschafft');
  ok(await pg.evaluate(() => S.tr.run.done === 1 && day().cardio[0].type === 'laufen'), 'Lauf eingetragen');
  await pg.click('text=Letzten Lauf zurücknehmen');
  ok(await pg.evaluate(() => S.tr.run.done === 0 && !(day().cardio || []).length), 'Lauf zurückgenommen');
  // Laufplan an Cardio-Tagen
  await pg.evaluate(() => { S.tr.wd = [wdi()]; S.tr.opt.cardio = 1; S.prof.goal = 'lose'; S.tr.wd = [wdi(), (wdi() + 2) % 7, (wdi() + 4) % 7]; });
  await pg.evaluate(() => { const w = week(); const i = w.findIndex(x => x.t === 'cardio'); S.tr.wd = S.tr.wd.map(d => (d - i + wdi() + 7) % 7); H.tv(''); });
  if (await pg.evaluate(() => todayPlan().t) === 'cardio') ok(await pg.isVisible('.hero >> text=Laufplan'), 'Cardio-Tag zeigt nächsten Lauf');
  // ---- Einstellungen: Schalter
  await setup(pg, {}, { rel: [0, 2, 4], opt: { warm: 0, stretch: 0, wake: 1 } });
  await pg.click('text=Training starten');
  ok(!(await pg.$('.srow.wu')) && !(await pg.isVisible('text=Aufwärmen')) && !(await txt(pg)).includes('Dehnen'), 'Aufwärmen und Dehnen aus');
  ok(await pg.evaluate(() => window.__wl) === 1, 'Bildschirm bleibt an: angefordert');
  await pg.click('text=Training abbrechen');
  ok(await pg.evaluate(() => window.__wl) === 0, 'Bildschirm-Sperre wieder freigegeben');
  await pg.evaluate(() => H.tab('set'));
  await pg.click(`#tset [data-a=wd][data-v="${await pg.evaluate(() => (wdi() + 6) % 7)}"]`);
  ok(await pg.evaluate(() => S.tr.wd.length === 4 && S.prof.days === 4), 'Trainingstag hinzugefügt');
  await pg.click('#tset [data-a=topt][data-v=rest]');
  ok(await pg.evaluate(() => !week().some(x => x.t === 'ruhe')), 'Ruhetage aus');
  // ---- Layout und alle Knöpfe in allen Trainingsansichten
  for (const wdt of [320, 390]) {
    const q = await dev(b, {}, wdt);
    await setup(q, {}, { rel: [0, 2, 4] });
    for (const v of ['', 'plan', 'add', 'own', 'cardio', 'run', 'pick']) { await q.evaluate(v => H.tv(v), v); ok(!(await overflow(q)), `${wdt}px Training ${v || 'Start'} ohne Querscrollen`); }
    await q.evaluate(() => { H.tv(''); }); await q.click('text=Training starten');
    await q.fill('[data-sx="0.0.w"]', '122,5'); await q.fill('[data-sx="0.0.r"]', '12');
    ok(!(await overflow(q)), `${wdt}px Training läuft ohne Querscrollen`);
    const small = await q.evaluate(() => [...document.querySelectorAll('#app button,#app input')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height < 40 && e.getAttribute('role') !== 'switch'; }).map(e => e.textContent.trim().slice(0, 15)));
    ok(!small.length, `${wdt}px Tippflächen im Training ${small.join(', ')}`);
    await q.screenshot({ path: SHOT + `t_ses${wdt}.png`, fullPage: true });
    // alle Knöpfe
    let n = 0;
    for (const v of ['', 'plan', 'cardio', 'run', 'pick', 'ses']) {
      const cnt = await q.evaluate(v => { H.tv(v); return document.querySelectorAll('#app [data-a]').length; }, v);
      for (let i = 0; i < cnt; i++) {
        await q.evaluate(v => { if (v === 'ses' && !S.tr.cur) startSes('A'); U.tab = 'train'; U.tv = v; render(); }, v);
        const el = (await q.$$('#app [data-a]'))[i]; if (!el || !(await el.isVisible())) continue;
        const a = await el.getAttribute('data-a'); if (['tabort', 'runend', 'tdel', 'owndel', 'preset'].includes(a)) continue;
        await el.click().catch(() => { }); n++;
      }
    }
    ok(n > 60, `${wdt}px: ${n} Knöpfe im Training angeklickt`);
    ok(!q.errs.length, `${wdt}px: keine JS-Fehler ${q.errs.join(' | ')}`);
    await q.context().close();
  }
  // ---- Abgleich: Plan und Training auf zweitem Gerät
  {
    const A = await dev(b, { mock: 1 }), B2 = await dev(b, { mock: 1 });
    DB.users['t@x.de'] = { pw: 'geheim1', id: 'u-t' };
    for (const P of [A, B2]) { await P.waitForFunction(() => window.__emit); }
    await setup(A, {}, { rel: [0, 2, 4] });
    await A.evaluate(async () => { await sb.auth.signInWithPassword({ email: 't@x.de', password: 'geheim1' }); });
    await A.waitForTimeout(800);
    await A.click('text=Training starten'); await A.fill('[data-sx="0.0.w"]', '50'); await A.click('[data-a=sck][data-v="0.0"]'); await A.click('text=Training beenden'); await A.waitForTimeout(2200);
    await B2.evaluate(async () => { await sb.auth.signInWithPassword({ email: 't@x.de', password: 'geheim1' }); });
    await B2.waitForTimeout(1200);
    ok(await B2.evaluate(() => S.onb === 1 && (day().tr || []).length === 1 && !!S.tr.plan), 'Zweites Gerät: Profil, Plan und Training übernommen');
    await B2.evaluate(() => { U.tab = 'train'; U.tv = ''; render(); });
    await B2.click('text=Nochmal trainieren');
    ok(await B2.evaluate(() => (S.tr.cur.ex[0].note || '').length > 0 && lastTxt(S.tr.cur.ex[0].id).includes('50 kg')), 'Zweites Gerät: Letztes Mal 50 kg');
    ok(!A.errs.length && !B2.errs.length, 'Abgleich: keine JS-Fehler ' + A.errs.concat(B2.errs).join(' | '));
  }
  ok(!pg.errs.length, 'Haupttest: keine JS-Fehler ' + pg.errs.join(' | '));
  await b.close();
  console.log(fails ? `\n${fails} Fehler` : '\nAlles bestanden'); process.exitCode = fails ? 1 : 0;
})();
