// Pillenbox: Vorlagen, Etikett lesen (Texterkennung), Rhythmus (täglich, alle N Tage, Wochentage), Wochenansicht, Abhaken. node e2e/pil.js
const { chromium } = require('playwright'); const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const label = async (pg, lines) => Buffer.from(await pg.evaluate(async L => { const c = document.createElement('canvas'); c.width = 1000; c.height = 120 + L.length * 52; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#123'; L.forEach(([t, sz], i) => { g.font = `${sz >= 40 ? 'bold ' : ''}${sz}px Arial`; g.fillText(t, 40, 80 + i * 52); }); const bl = await new Promise(r => c.toBlob(r, 'image/jpeg', .92)); const u = new Uint8Array(await bl.arrayBuffer()); let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s); }, lines), 'base64');
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' }); await serve(ctx);
    const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message)); await pg.goto(URL);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '22', h: '182', w: '78', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 }); FDF().sup = []; U.tab = 'food'; U.fseg = ''; render(); });
    await pg.click('[data-a=fseg][data-v=pil]');
    ok(/Etikett fotografieren/.test(await pg.textContent('#app')), w + ': Reiter Pillenbox');
    // Kreatin aus Vorlage
    await pg.click('[data-a=suptpl] >> text=Kreatin');
    let t = await pg.textContent('#app');
    ok(/Gut zu wissen: Kreatin/.test(t) && /3 bis 5 g/.test(t) && await pg.inputValue('[data-su=dose]') === '3', w + ': Kreatin-Vorlage mit Empfehlung und Quelle');
    await pg.fill('[data-su=note]', 'In den Shake');
    await pg.click('[data-a=supsave]');
    // Etikett: Vitamin D3 K2 Depot, alle 3 Tage
    await pg.setInputFiles('#supimg', { name: 'd.jpg', mimeType: 'image/jpeg', buffer: await label(pg, [['SUNDAY NATURAL', 30], ['Vitamin D3 + K2 Depot', 46], ['20.000 I.E. Vitamin D3 und 200 µg K2 pro Kapsel', 28], ['Verzehrempfehlung: Alle 3 Tage 1 Kapsel mit', 26], ['einer Mahlzeit und Flüssigkeit verzehren.', 26], ['60 Kapseln', 26]]) });
    await pg.waitForSelector('[data-a=supsave]', { timeout: 60000 });
    let su = await pg.evaluate(() => U.su);
    ok(/Vitamin D3 und K2 Depot 20\.000 IE/.test(su.n) && su.rh === 'n' && su.ev === 3 && su.dose === 1 && su.unit === 'Kapsel' && su.mi.vd === 500 && /Mahlzeit/.test(su.note) && /Sunday/.test(su.b), w + ': D3K2 Depot vom Etikett ' + JSON.stringify({ n: su.n, b: su.b, rh: su.rh, ev: su.ev, d: su.dose, u: su.unit, mi: su.mi, note: su.note }));
    ok(/Vom Etikett gelesen/.test(await pg.textContent('#app')) && /Gut zu wissen: Vitamin D3 und K2/.test(await pg.textContent('#app')), w + ': gelesener Text und Hinweise sichtbar');
    await pg.click('[data-a=supsave]');
    // Omega-3 Etikett: täglich 3 Kapseln
    await pg.setInputFiles('#supimg', { name: 'o.jpg', mimeType: 'image/jpeg', buffer: await label(pg, [['Omega-3 Fischöl', 46], ['1000 mg Fischöl, davon EPA und DHA 300 mg pro Kapsel', 26], ['Verzehrempfehlung: täglich 3 Kapseln zu einer Mahlzeit.', 26]]) });
    await pg.waitForFunction(() => U.su && /Omega/.test(U.su.n), null, { timeout: 60000 });
    su = await pg.evaluate(() => U.su);
    ok(su.dose === 3 && su.rh === 'd' && su.mi.epa === 300, w + ': Omega-3: 3 Kapseln täglich, 300 mg je Kapsel ' + JSON.stringify({ d: su.dose, rh: su.rh, mi: su.mi }));
    await pg.click('[data-a=supsave]');
    // Magnesium an bestimmten Tagen
    await pg.click('[data-a=suptpl] >> text=Magnesium'); await pg.click('[data-a=suprh][data-v=w]');
    await pg.click('[data-a=supwd][data-v="0"]'); await pg.click('[data-a=supwd][data-v="3"]');
    const wd = await pg.evaluate(() => U.su.wd);
    await pg.click('[data-a=supsave]');
    t = await pg.textContent('#app');
    ok(/Deine Supplemente/.test(t) && /alle 3 Tage/.test(t) && /In den Shake/.test(t) && /Diese Woche/.test(t), w + ': Liste mit Rhythmus und Notiz, Woche');
    ok(/Vitamin D: .*Höchstmenge/.test(t), w + ': Warnung Vitamin D (20.000 IE alle 3 Tage über 4000 IE am Tag)');
    // Woche: heute D3K2 dran (noch nie genommen), abhaken, dann morgen/übermorgen nicht, in 3 Tagen wieder
    const today = await pg.evaluate(() => dkey()), id = await pg.evaluate(() => SUF().find(s => /K2/.test(s.n)).id);
    await pg.click(`[data-a=suptk][data-v="${id}|${today}"]`);
    const due = await pg.evaluate(id => { const s = SUF().find(x => x.id === id); return [1, 2, 3, 6].map(i => supDue(s, shiftK(dkey(), i))); }, id);
    ok(due.join() === 'false,false,true,true', w + ': alle 3 Tage ab heute: ' + due.join());
    const mg = await pg.evaluate(() => { const s = SUF().find(x => /Magnesium/.test(x.n)); return [0, 1, 2, 3, 4, 5, 6].map(i => supDue(s, shiftK(dkey(), i - wdi()))); });
    const wi = await pg.evaluate(() => wdi()); ok(mg.join() === [0, 1, 2, 3, 4, 5, 6].map(i => wd.includes(i) && i >= wi).join(), w + ': Magnesium nur an gewählten Tagen ' + mg.join());
    // Vergessen: vor 4 Tagen genommen, dazwischen nichts → heute dran
    await pg.evaluate(id => { S.days[dkey()].sup = []; const k = shiftK(dkey(), -4); day(k).sup = [{ id, q: 1, mi: {} }]; SUF().find(x => x.id === id).from = shiftK(dkey(), -10); render(); }, id);
    ok(await pg.evaluate(id => supDue(SUF().find(x => x.id === id), dkey()), id), w + ': nach Pause wieder dran');
    const past = await pg.evaluate(() => { const s = SUF().find(x => /Kreatin/.test(x.n)); return supDue(s, shiftK(dkey(), -1)); });
    ok(!past, w + ': Tage vor dem Eintragen sind nicht dran');
    // Tagebuch-Karte und Startseite
    await pg.click('[data-a=fseg][data-v=""]'); t = await pg.textContent('#app'); if (!/Pillenbox/.test(t)) console.log(await pg.evaluate(() => [U.fseg, U.fv, U.fd, fday()].join()), t.slice(0, 400));
    ok(/Pillenbox/.test(t) && /Kreatin/.test(t) && /0 von/.test(t), w + ': Tagebuch zeigt fällige ' + (t.match(/\d von \d genommen/) || [''])[0]);
    const kr = await pg.evaluate(() => SUF().find(x => /Kreatin/.test(x.n)).id);
    await pg.click(`[data-a=suptk][data-v="${kr}|${today}"]`);
    ok(await pg.evaluate(id => !!supTk(S.days[dkey()], id), kr), w + ': im Tagebuch abgehakt');
    await pg.evaluate(() => { U.tab = 'home'; render(); }); t = await pg.textContent('#app');
    ok(/Pillenbox/.test(t) && /genommen/.test(t), w + ': Startseite');
    // Woche zurück/vor, kein Überlauf
    await pg.evaluate(() => { U.tab = 'food'; U.fseg = 'pil'; render(); }); await pg.click('[data-a=pw][data-v="-1"]');
    ok(/Letzte Woche/.test(await pg.textContent('#app')), w + ': Woche zurück');
    ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), w + ': kein Überlauf');
    if (w === 390) { await pg.click('[data-a=pw][data-v="1"]'); await pg.screenshot({ path: '/tmp/claude-0/s/934083108126/scratchpad/lumi/pil.png', fullPage: true }); }
    // Kein Text auf dem Foto
    await pg.setInputFiles('#supimg', { name: 'x.jpg', mimeType: 'image/jpeg', buffer: await label(pg, []) });
    await pg.waitForFunction(() => /keinen Text lesen/.test(document.body.textContent), null, { timeout: 60000 }); ok(true, w + ': leeres Foto: Hinweis');
    ok(!errs.length, w + ': keine JS-Fehler ' + errs.join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
