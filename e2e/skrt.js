// Haut 2: Produkt-Check, Routine aus eigenen Produkten, Wochenplan, Update, Kalender, Produktliste. node e2e/skrt.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block', acceptDownloads: true });
    await serve(ctx); const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
    await pg.goto(URL);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Lea', sex: 'f', age: '26', h: '168', w: '60', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 });
      const m = (id, n, type, o = {}) => Object.assign({ ...SKDEF, id, n, type, am: SKTN[type][3], pm: SKTN[type][4] }, o);
      const old = new Date(); old.setMonth(old.getMonth() - 14);
      S.sk.prod = [m('c', 'Waschgel', 'rein', { inci: 'Aqua, Glycerin, Coco-Glucoside' }), m('c2', 'Schaumreiniger', 'rein', { inci: 'Aqua, Sodium Laureth Sulfate' }),
        m('r', 'Retinol Serum', 'ret', { inci: 'Aqua, Retinol, Squalane' }), m('r2', 'Retinal Booster', 'serum', { inci: 'Aqua, Retinal', am: 0 }),
        m('b', 'BHA Liquid', 'exfol', { inci: 'Aqua, Salicylic Acid' }), m('k', 'Duftcreme', 'creme', { inci: 'Aqua, Glycerin, Parfum, Linalool, Limonene' }), m('k2', 'Nachtcreme', 'nacht', { inci: 'Aqua, Glycerin, Ceramide NP' }),
        m('s', 'Sonnenfluid LSF 50', 'spf'), m('e', 'Augencreme', 'auge'), m('v', 'Vitamin C Serum', 'vitc', { inci: 'Aqua, Ascorbic Acid', open: old.toISOString().slice(0, 10), pao: 6 }),
        m('bp', 'Benzoylperoxid Gel 5 %', 'spot', { kw: 'benzoyl peroxide' }), m('sc', 'Walnuss Scrub', 'peel')];
      S.sk.an = { a: { fett: 2, glanz: 2, tupf: 1, poren: 2, trock: 1, akne: 2, farbe: 1, sonne: 1, braun: 1, fleck: 1, spf: 3, falt: 0, schw: 0 }, txt: '', at: dkey(), hist: [] };
      save(); U.tab = 'skin'; U.sv = ''; render(); });
    await pg.waitForTimeout(300);
    let t = await pg.textContent('#app');
    ok(/Routine aus deinen Produkten bauen/.test(t), w + ': Karte Routine auf der Haut-Seite');
    await pg.click('[data-a=sv][data-v=rt]'); t = await pg.textContent('#app');
    ok(/Deine Produkte im Check/.test(t) && /Brauchst du/.test(t) && /Doppelt/.test(t), w + ': Produkt-Check mit Gruppen');
    const v = await pg.evaluate(() => { const e = skEval(S.sk.an), A = skAudit(e, skPlan(e)); return Object.fromEntries(A.out.map(o => [o.p.id, o.v])); });
    ok(v.r === 'need' && v.r2 === 'dup', w + ': zwei Retinoide: eins brauchst du, eins doppelt ' + v.r + '/' + v.r2);
    ok(v.v === 'exp', w + ': abgelaufenes Vitamin C ersetzen ' + v.v);
    ok(v.e === 'opt' && v.s === 'need' && v.bp === 'need', w + ': Augencreme optional, LSF und BPO nötig ' + [v.e, v.s, v.bp]);
    ok(v.sc === 'no', w + ': Rubbel-Peeling bei Akne weglassen ' + v.sc);
    ok(/So:/.test(t) && /Warum:/.test(t) && /Erbsengroße Menge/.test(t) && /zwei Fingerlängen/.test(t), w + ': Schritte mit So und Warum');
    ok(/Routine starten/.test(t), w + ': Start-Knopf');
    await pg.click('[data-a=skrstart]'); t = await pg.textContent('#app');
    const wk = await pg.evaluate(() => { const e = skEval(S.sk.an); return skWeek(e, S.sk.prod.filter(p => !p.gone)).W.map(x => x.join('+')); });
    ok(wk.filter(x => x.includes('ret')).length === 2 && !wk.some(x => x.split('+').length > 1), w + ': Stufe 1: Retinoid 2x, nie zwei Wirkstoffe an einem Abend ' + wk.join('|'));
    ok(/Wochenplan für Wirkstoffe/.test(t) && /Stufe 1 von 3/.test(t) && /Nächstes Update/.test(t), w + ': Wochenplan und Termin');
    const ev = await pg.evaluate(() => skRt().ev[0]);
    ok(ev && ev.s === 'Skincare Routine Update' && ev.t === '20:00', w + ': Termin angelegt ' + JSON.stringify(ev));
    const ics = await pg.evaluate(() => skIcsTxt(skRt().ev));
    ok(/BEGIN:VEVENT/.test(ics) && /SUMMARY:Skincare Routine Update/.test(ics) && /BEGIN:VALARM/.test(ics) && /DTSTART:\d{8}T200000/.test(ics), w + ': ICS-Datei gültig');
    const g = await pg.evaluate(() => skGcalUrl()); ok(/calendar\.google\.com/.test(g) && /T200000\/\d{8}T201000/.test(g), w + ': Google-Link');
    // Stufe 3 nach 5 Wochen
    const wk3 = await pg.evaluate(() => { skRt().at = shiftK(dkey(), -35); const e = skEval(S.sk.an); return skWeek(e, S.sk.prod.filter(p => !p.gone)).W.map(x => x.join('+')); });
    ok(wk3.filter(x => x.includes('ret')).length === 4, w + ': nach 5 Wochen jeden zweiten Abend ' + wk3.join('|'));
    // Heute-Ansicht: Pause-Zeile abends
    await pg.evaluate(() => { U.sv = ''; U.st = 'pm'; render(); });
    t = await pg.textContent('#app'); const td = await pg.evaluate(() => { const e = skEval(S.sk.an); return skWeek(e, S.sk.prod.filter(p => !p.gone)).W[new Date().getDay()]; });
    ok(td.length === 0 || /Heute Pause|Retinol Serum|BHA/.test(t), w + ': Abendliste nach Plan ' + td);
    ok(/Heute Pause/.test(t) === true, w + ': Pause-Hinweis sichtbar');
    // Update fällig
    await pg.evaluate(() => { skRt().at = shiftK(dkey(), -15); skRt().chk = []; U.sv = ''; render(); });
    t = await pg.textContent('#app'); ok(/Zeit für dein Skincare-Update/.test(t), w + ': Update fällig nach 2 Wochen');
    await pg.click('[data-a=sv][data-v=chk]');
    await pg.click('[data-a=skcok]'); ok(/ersten drei Fragen/.test(await pg.textContent('#app')), w + ': Pflichtfragen');
    for (const x of ['brenn|2', 'rot|1', 'pick|2', 'fleck|1', 'gut|1']) await pg.click(`[data-a=skca][data-v="${x}"]`);
    await pg.fill('#skctx', 'Kinn trocken'); await pg.click('[data-a=skcok]');
    t = await pg.textContent('#app'); const R = await pg.evaluate(() => skRt());
    ok(R.pause > await pg.evaluate(() => dkey()) && /Ergebnis vom|Pause bis/.test(t), w + ': Reizung -> Pause ' + R.pause);
    ok(R.chk.length === 1 && R.chk[0].txt === 'Kinn trocken', w + ': Update gespeichert');
    const wkp = await pg.evaluate(() => skWeek(skEval(S.sk.an), S.sk.prod).W.every(x => !x.length)); ok(wkp, w + ': in der Pause keine Wirkstoffe');
    ok(/Nächstes Update/.test(t) && !/Zeit für dein Skincare-Update/.test(t), w + ': nächster Termin');
    // Kalender verbinden ohne Konto
    await pg.click('[data-a=sv][data-v=kal]'); ok(/Lumi-Konto|Melde dich zuerst an/.test(await pg.textContent('#app')), w + ': Kalender ohne Konto: Hinweis');
    // Produktliste
    await pg.evaluate(() => { U.sv = 'add'; U.skq = 'cerave'; render(); });
    t = await pg.textContent('#app'); ok(/Aus Lumis Produktliste/.test(t) && /Hydrating Cleanser/.test(t) && /PM Facial/.test(t), w + ': lokale Suche CeraVe');
    await pg.click('[data-a=skpickl][data-v="0"]'); const sp = await pg.evaluate(() => U.sp);
    ok(sp && sp.b === 'CeraVe' && sp.n, w + ': übernommen ' + (sp && sp.n));
    await pg.evaluate(() => { U.sv = 'add'; U.skq = ''; render(); });
    await pg.click('summary:has-text("Typische Produkte")'); await pg.click('[data-a=skpickg]:has-text("Adapalen")');
    const sp2 = await pg.evaluate(() => ({ t: U.sp.type, a: actsOf(U.sp) })); ok(sp2.t === 'ret' && sp2.a.includes('ret'), w + ': Vorlage Adapalen ' + JSON.stringify(sp2));
    const gt = await pg.evaluate(() => [skGuessType('Mizellenwasser'), skGuessType('Cleansing Balm'), skGuessType('Retinol 0.5 Serum'), skGuessType('Glycolic Acid Toner'), skGuessType('Nachtcreme'), skGuessType('Tagescreme LSF 30'), skGuessType('Sonnencreme LSF 50'), skGuessType('Shampoo')]);
    ok(gt.join() === 'mizell,oelrein,ret,exfol,nacht,tagspf,spf,shampoo', w + ': Arten aus Namen ' + gt);
    const bk = await pg.evaluate(() => actsOf({ inci: 'Aqua, Bakuchiol', type: 'serum' })); ok(bk.includes('bak') && !bk.includes('ret'), w + ': Bakuchiol kein Retinoid');
    // ohne Analyse
    await pg.evaluate(() => { S.sk.an = null; U.sv = 'rt'; render(); }); t = await pg.textContent('#app');
    ok(/Ohne Hautanalyse/.test(t) && /Deine Produkte im Check/.test(t), w + ': ohne Analyse Grundroutine');
    const ov = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth); ok(!ov, w + ': kein Überlauf');
    await pg.evaluate(() => { U.sv = 'rt'; render(); scrollTo(0, 0); }); await pg.screenshot({ path: SHOT + 'skrt' + w + '.png', fullPage: true });
    ok(!errs.length, w + ': keine JS-Fehler ' + errs.join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles OK'); process.exit(fails ? 1 : 0);
})();
