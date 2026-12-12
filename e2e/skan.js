// Hautanalyse: Fragebogen, eigene Beschreibung, Auswertung, Routine, Produktprüfung, Hautarzt-Hinweise, Quellen, Verlauf. node e2e/skan.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
const ans = async (pg, o) => { for (const [k, v] of Object.entries(o)) for (const i of [].concat(v)) await pg.click(`[data-a=${Array.isArray(v) ? 'skam' : 'ska'}][data-v="${k}|${i}"]`); };
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
    await serve(ctx); const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
    await pg.goto(URL);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Lea', sex: 'f', age: '26', h: '168', w: '60', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 });
      const m = (id, n, type, inci, am = 1, pm = 1) => ({ ...SKDEF, id, n, type, inci, am, pm });
      S.sk.prod = [m('c', 'Waschgel', 'rein', 'Aqua, Glycerin'), m('r', 'Retinol Serum', 'serum', 'Aqua, Retinol, Squalane', 1, 1), m('k', 'Duftcreme', 'creme', 'Aqua, Glycerin, Parfum, Linalool')]; S.sk.list = []; U.tab = 'skin'; render(); });
    ok(/Haut analysieren/.test(await pg.textContent('#app')), w + ': Karte Hautanalyse');
    await pg.click('[data-a=skan]');
    ok((await pg.$$('.sksc')).length === 10 && /ab 13 gilt Haut als empfindlich/.test(await pg.textContent('#app')), w + ': Skala mit 10 Beschwerden');
    ok(await pg.isVisible('text=Werden die Pickel vor der Periode') && await pg.isVisible('text=schwanger'), w + ': Damen-Fragen da');
    await ans(pg, { fett: 2, glanz: 2, tupf: 1, trock: 1, poren: 2, ss1: 3, ss2: 4, ss4: 5, ss5: 2, rot: 1, ader: 0, ekz: 0, allerg: 1, akne: 2, wo: [3], narb: 1, zyk: 2, farbe: 1, sonne: 1, braun: 1, fleck: 1, spf: 2, falt: 0, schw: 0, ziel: [0, 4] });
    ok(/14 von 100/.test(await pg.textContent('#skssum')), w + ': Summe live 14 von 100');
    await pg.fill('#skatx', 'Am Kinn kommen vor der Periode Pickel, die Wangen spannen im Winter und es brennt manchmal.');
    ok(/Unreinheiten/.test(await pg.textContent('#skakw')) && /brennt/.test(await pg.textContent('#skakw')), w + ': Stichwörter live erkannt');
    await pg.click('[data-a=ska][data-v="falt|1"]');
    ok(/Am Kinn kommen/.test(await pg.inputValue('#skatx')), w + ': Text bleibt beim Antippen erhalten');
    await pg.click('[data-a=skasave]');
    let t = await pg.textContent('#app');
    ok(/Mischhaut/.test(t) && /etwas empfindlich|empfindlich/.test(t) && /Lichttyp II/.test(t), w + ': Zusammenfassung ' + (await pg.textContent('.hero')).trim().slice(0, 120));
    ok(/14 von 100 Punkten, empfindlich \(ab 13\)/.test(t) && /Talg-Wert \d+ von 100/.test(t) && /Stufe 2 von 4/.test(t), w + ': Werte mit Zahlen');
    ok(/Benzoylperoxid 2,5 bis 5/.test(t) && /Adapalen/.test(t) && /LSF 50/.test(t) && /Getönt mit Eisenoxiden/.test(t) && /Niacinamid 4 bis 5/.test(t), w + ': Routine: BPO, Retinoid, LSF 50 getönt, Niacinamid');
    ok(/Pickel vor der Periode/.test(t), w + ': Zyklus-Hinweis');
    ok(/Retinoide nur abends/.test(t) && /Enthält Duftstoffe/.test(t), w + ': Produkte geprüft (Retinol morgens, Duftstoffe)');
    ok(/Hast du: Retinol Serum/.test(t) && /Hast du: Waschgel/.test(t), w + ': eigene Produkte zugeordnet');
    ok(!/Hautarztpraxis anschauen lassen/.test(t), w + ': leichte Akne ohne Arzt-Hinweis');
    ok(await pg.$$eval('.ref', a => a.length) >= 10, w + ': Quellen-Verweise');
    await pg.click('[data-a=skabuy] >> nth=0');
    ok(await pg.evaluate(() => S.sk.list.some(l => /Benzoylperoxid|Niacinamid|Sonnenschutz/.test(l.n))), w + ': Fehlendes auf die Einkaufsliste');
    ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), w + ': kein Überlauf');
    if (w === 390) await pg.screenshot({ path: SHOT + 'skan1.png', fullPage: true });
    await pg.click('[data-a=sv][data-v=ansrc]');
    t = await pg.textContent('#app');
    ok(/Fitzpatrick TB/.test(t) && /Reynolds RV/.test(t) && /Hughes MCB/.test(t) && (await pg.$$eval('.card p b', a => a.filter(x => /^\[\d+\]$/.test(x.textContent)).length)) === 27 && /Sensitive Scale-10/.test(t) && /EuroGuiDerm evidence-based guideline for the treatment of acne/.test(t) && /Lin L et al/.test(t) && /Cochrane/.test(t), w + ': Quellenseite mit 27 Quellen, neueste Leitlinien');
    await pg.click('[data-a=sv][data-v=anr]');
    // Schwangerschaft, Rosazea, starke Akne
    await pg.evaluate(() => { S.sk.an.at = S.sk.an.hist[0].at = shiftK(dkey(), -29); render(); });
    await pg.click('[data-a=skan]'); await ans(pg, { schw: 1, rot: 3, ader: 2, akne: 4 }); await pg.click('[data-a=skasave]');
    t = await pg.textContent('#app');
    ok(/In Schwangerschaft und Stillzeit bitte nicht benutzen/.test(t) && !/Adapalen \(Hautarztpraxis\)/.test(t), w + ': Schwanger: Retinoid-Warnung, kein Adapalen');
    ok(/Hautarztpraxis anschauen lassen/.test(t) && /Rosazea/.test(t) && /tiefe, schmerzhafte Knoten|Knoten können Narben/.test(t), w + ': Arzt-Hinweise Rosazea und starke Akne');
    ok(/Seit dem letzten Mal/.test(t), w + ': Vergleich mit dem letzten Mal');
    // Alte Antworten ohne Skala (brenn) werden weiter ausgewertet
    await pg.evaluate(() => { S.sk.an.a = { fett: 1, brenn: 3, rot: 2, akne: 0, sonne: 2 }; U.sv = 'anr'; render(); });
    t = await pg.textContent('#app'); ok(/Normale Haut/.test(t) && /empfindlich/.test(t) && /Lichttyp III/.test(t) && !/von 100 Punkten/.test(t), w + ': alte Antworten ohne Skala');
    // Herren: keine Damen-Fragen
    await pg.evaluate(() => { S.prof.sex = 'm'; U.sv = ''; render(); }); await pg.click('[data-a=sv][data-v=anr]'); await pg.click('[data-a=skan]');
    ok(!(await pg.$('[data-v="zyk|0"]')) && !(await pg.$('[data-v="schw|0"]')), w + ': Herren ohne Zyklus- und Schwangerschaftsfrage ' + await pg.isVisible('text=vor der Periode') + await pg.isVisible('text=schwanger'));
    await pg.click('[data-a=skasave]'); t = await pg.textContent('#app');
    ok(!/Schwangerschaft/.test(t) && !/vor der Periode/.test(t), w + ': Herren-Auswertung ohne Damen-Hinweise');
    // Trocken, Neurodermitis, ohne Produkte
    await pg.evaluate(() => { S.sk.prod = []; S.sk.an = null; U.sv = ''; render(); }); await pg.click('[data-a=skan]');
    await ans(pg, { fett: 0, glanz: 0, trock: 3, ekz: 2, akne: 0, sonne: 3, spf: 0 }); await pg.click('[data-a=skasave]'); t = await pg.textContent('#app');
    ok(/Trockene Haut/.test(t) && /Urea/.test(t) && /Jucken und Ekzeme/.test(t) && /noch keinen Sonnenschutz/.test(t) && !/Benzoylperoxid/.test(t), w + ': trockene Haut mit Ekzem ' + (t.match(/.{90}Benzoylperoxid.{30}/) || [''])[0] + (t.match(/.{80}Benzoylperoxid.{40}/) || [''])[0] + [/Trockene Haut/.test(t), /Urea/.test(t), /Jucken und Ekzeme/.test(t), /noch keinen Sonnenschutz/.test(t), !/Benzoylperoxid/.test(t)]);
    await pg.evaluate(() => H.tab('skin')); ok(/Trockene Haut/.test(await pg.textContent('#app')), w + ': Karte zeigt Ergebnis');
    await pg.evaluate(() => { S.sk.an.at = shiftK(dkey(), -30); render(); }); ok(/Vier Wochen um/.test(await pg.textContent('#app')), w + ': nach 4 Wochen neu einschätzen');
    const small = await pg.$$eval('[data-a]', a => a.filter(e => { const r = e.getBoundingClientRect(); return r.height && r.height < 30 && !e.classList.contains('lnk2') && !e.classList.contains('btn3'); }).map(e => e.dataset.a));
    ok(!small.length, w + ': Tippflächen groß genug ' + small.join(','));
    ok(!errs.length, w + ': keine JS-Fehler ' + errs.join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
