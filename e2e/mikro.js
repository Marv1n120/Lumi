// Mikronährstoffe, Snack-Idee, vegetarisch/vegan, Shampoo-Bewertung, Lauf aus GPX/TCX. node e2e/mikro.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
const fs = require('fs');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
const gpx = (start, pts) => `<?xml version="1.0"?><gpx version="1.1" creator="StravaGPX" xmlns="http://www.topografix.com/GPX/1/1"><metadata><time>${start}</time></metadata><trk><name>Morgenlauf</name><type>running</type><trkseg>${pts.map(([la, lo, t]) => `<trkpt lat="${la}" lon="${lo}"><ele>30</ele><time>${t}</time></trkpt>`).join('')}</trkseg></trk></gpx>`;
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
    await serve(ctx); const pg = await ctx.newPage(); const errs = [];
    pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
    await pg.goto(URL);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Test', sex: 'f', age: '27', h: '168', w: '62', act: 1, goal: 'lose', lvl: 'beg', place: 'gym', days: 3, consent: 1 }); S.fd = clone(DEF.fd); S.sk = clone(DEF.sk); S.days = {}; U.tab = 'food'; render(); });
    const txt = () => pg.textContent('#app'), ov = () => pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    // Mikronährstoffe: leerer Tag zeigt keine Karte, nach dem Frühstück schon
    let t = await txt();
    ok(!t.includes('Snack-Idee'), `${w}: leerer Tag ohne Snack-Idee`);
    await pg.evaluate(() => { const d = day(); d.food = [Object.assign(refOnly(fdRef('hafer')), { id: uid(), q: 60, u: 'g', m: 'f' }), Object.assign(refOnly(fdRef('milch15')), { id: uid(), q: 200, u: 'ml', m: 'f' })]; render(); });
    t = await txt();
    ok(/Vitamin C|Vitamine/.test(t) && t.includes('Omega-3'), `${w}: Nährstoff-Karte im Tagebuch`);
    const late = new Date().getHours() >= 10;
    ok(!late || t.includes('Snack-Idee'), `${w}: Snack-Idee da`);
    if (!late) await pg.evaluate(() => { U.snk = SNK ? null : null; });
    const snk = await pg.evaluate(() => U.snk && U.snk.id);
    if (late) await pg.click('[data-a=snkadd]');
    ok(!late || await pg.evaluate(() => (day().food || []).some(f => f.m === 's')), `${w}: Snack-Idee eingetragen (${snk})`);
    await pg.click('[data-a=miw][data-v="1"]');
    ok((await txt()).includes('7 Tage'), `${w}: 7-Tage-Ansicht`);
    ok(!(await ov()), `${w}: kein Überlauf Tagebuch`);
    await pg.screenshot({ path: SHOT + `m_diary${w}.png`, fullPage: true });
    // Rezepte: vegan/vegetarisch
    await pg.evaluate(() => H.fseg('rez'));
    const cnt = () => pg.$$eval('[data-a=ropen]', a => a.length);
    const all = await cnt();
    await pg.click('[data-a=fdiet][data-v=vegan]'); const vg = await cnt();
    ok(await pg.evaluate(() => [...document.querySelectorAll('[data-a=ropen]')].every(e => !rcConf(RCI[e.dataset.v]).length)), `${w}: vegan zeigt nur vegane (${vg} von ${all})`);
    await pg.click('[data-a=fdiet][data-v=veg]'); const vv = await cnt();
    ok(vv > vg && vv < all, `${w}: vegetarisch ${vv}`);
    await pg.click('[data-a=fdiet][data-v=""]');
    ok(await cnt() === all, `${w}: Alles wieder`);
    const gapBtn = await pg.$('[data-a=ropt][data-v=gap], [data-a=rfil][data-v=gap]');
    if (gapBtn) { await gapBtn.click(); ok((await cnt()) > 0, `${w}: Passt zu heute sortiert`); } else ok(false, 'Knopf Passt zu heute fehlt');
    await pg.evaluate(() => H.ropen('lachsbowl'));
    t = await txt(); ok(t.includes('Omega-3') && t.includes('Dazu passt'), `${w}: Rezept zeigt Nährstoffe und Snack`);
    ok(!(await ov()), `${w}: kein Überlauf Rezept`);
    await pg.screenshot({ path: SHOT + `m_rez${w}.png`, fullPage: true });
    // Haut: Shampoo und Duschgel
    await pg.evaluate(() => { H.tab('skin'); U.skq = 'Mildes Shampoo'; H.sknew(); });
    await pg.click('[data-a=skty][data-v=shampoo]');
    t = await txt(); ok(!t.includes('In der Routine') && t.includes('Trag die Inhaltsstoffe'), `${w}: Shampoo ohne Routine, Hinweis Inhaltsstoffe`);
    await pg.fill('[data-skp=inci]', 'Aqua, Sodium Laureth Sulfate, Coco-Glucoside, Glycerin, Panthenol, Citric Acid');
    ok((await pg.textContent('#skrate')).includes('Gut'), `${w}: mildes Shampoo = Gut (live)`);
    await pg.click('[data-a=sksave]');
    await pg.evaluate(() => { U.skq = 'Duschgel Frische'; H.sknew(); });
    await pg.click('[data-a=skty][data-v=dusch]');
    await pg.fill('[data-skp=inci]', 'Aqua, Sodium Lauryl Sulfate, Cocamidopropyl Betaine, Parfum, Methylisothiazolinone, Limonene, Linalool, Polyethylene');
    t = await pg.textContent('#skrate');
    ok(t.includes('Eher nicht so gut') && t.includes('Methylisothiazolinon') && t.includes('Mikroplastik'), `${w}: Duschgel = Eher nicht so gut mit Gründen`);
    await pg.click('[data-a=sksave]');
    t = await txt(); ok(t.includes('Körper und Haare') && t.includes('Gut') && t.includes('Eher nicht so gut'), `${w}: Regal mit Bewertungen`);
    ok(await pg.evaluate(() => !skRoutine || !JSON.stringify(skRoutine('am')).includes('Shampoo')), `${w}: Shampoo nicht in Gesichtsroutine`);
    ok(await pg.evaluate(() => skGuessType('Head Shoulders Shampoo') === 'shampoo' && skGuessType('Nivea Duschgel') === 'dusch' && skGuessType('Body Lotion') === 'body'), `${w}: Art aus Namen`);
    ok(!(await ov()), `${w}: kein Überlauf Haut`);
    await pg.screenshot({ path: SHOT + `m_skin${w}.png`, fullPage: true });
    // GPX-Import
    await pg.evaluate(() => { U.tab = 'train'; H.tv('cardio'); });
    const y = new Date(Date.now() - 864e5), iso = s => new Date(y.getTime() + s * 1000).toISOString();
    const pts = []; for (let i = 0; i <= 30; i++) pts.push([52.5 + i * 0.0015, 7.3, iso(i * 60)]); // ca. 5 km in 30 Min.
    fs.writeFileSync(SHOT + 'lauf.gpx', gpx(iso(0), pts));
    await pg.setInputFiles('#gpxf', SHOT + 'lauf.gpx'); await pg.waitForTimeout(200);
    const f = await pg.evaluate(() => U.cf);
    ok(f.type === 'laufen' && f.min === '30' && Math.abs(parseFloat(f.km.replace(',', '.')) - 5.0) < 0.1, `${w}: GPX gelesen ${JSON.stringify(f)}`);
    ok((await txt()).includes('Wird eingetragen für'), `${w}: Datum gestern angezeigt`);
    await pg.screenshot({ path: SHOT + `m_gpx${w}.png`, fullPage: true });
    await pg.click('[data-a=cfsave]');
    ok(await pg.evaluate(k => (S.days[k].cardio || []).length === 1 && !(day().cardio || []).length, (await pg.evaluate(() => dkey(new Date(Date.now() - 864e5))))), `${w}: Lauf am richtigen Tag gespeichert`);
    // TCX

    await pg.evaluate(() => H.tv('cardio'));
    fs.writeFileSync(SHOT + 'rad.tcx', `<?xml version="1.0"?><TrainingCenterDatabase><Activities><Activity Sport="Biking"><Id>x</Id><Lap StartTime="${new Date().toISOString()}"><TotalTimeSeconds>3600</TotalTimeSeconds><DistanceMeters>22000</DistanceMeters></Lap></Activity></Activities></TrainingCenterDatabase>`);
    await pg.setInputFiles('#gpxf', SHOT + 'rad.tcx'); await pg.waitForTimeout(200);
    const g = await pg.evaluate(() => U.cf);
    ok(g.type === 'rad' && g.min === '60' && g.km === '22' && g.int === 1 && !g.date || g.date === (await pg.evaluate(() => dkey())), `${w}: TCX Rad ${JSON.stringify(g)}`);
    fs.writeFileSync(SHOT + 'kaputt.gpx', 'kein xml');
    await pg.setInputFiles('#gpxf', SHOT + 'kaputt.gpx'); await pg.waitForTimeout(200);
    ok((await txt()).includes('nicht lesen'), `${w}: kaputte Datei gemeldet`);
    ok(!errs.length, `${w}: keine JS-Fehler ${errs.join(' | ')}`);
    await ctx.close();
  }
  await b.close();
  console.log(fails ? `${fails} Fehler` : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
