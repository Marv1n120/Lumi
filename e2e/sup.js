// Nahrungsergänzung: scannen, Vorlage, selbst eintragen, täglich abhaken, Anrechnung, Höchstmengen, Startseite. node e2e/sup.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
const { drawFn, bits } = require('./ean');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
// Omega-3: Portion = 3 Kapseln mit 2000 mg EPA+DHA (Werte in Gramm wie bei Open Food Facts)
const OFF = { '4250519600000': { product_name: 'Super Omega-3', brands: 'Testmarke', serving_size: '3 Kapseln (4,2 g)', serving_quantity: 4.2, nutriments: { 'eicosapentaenoic-acid_serving': 1.2, 'docosahexaenoic-acid_serving': 0.8, 'vitamin-e_serving': 0.012, 'energy-kcal_serving': 38 } },
  '4250519600017': { product_name: 'Vitamin D3 Drops', brands: 'Testmarke', serving_size: '1 Tropfen', nutriments: { 'vitamin-d_serving': 0.000025 } } };
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
    await serve(ctx);
    await ctx.route('https://world.openfoodfacts.org/**', r => { const m = r.request().url().match(/product\/(\d+)\.json/); const j = m && OFF[m[1]]; r.fulfill({ status: j ? 200 : 404, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(j ? { status: 1, product: j } : { status: 0 }) }); });
    const pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
    await pg.addInitScript(fn => {
      if (!navigator.mediaDevices) Object.defineProperty(navigator, 'mediaDevices', { value: {}, configurable: true });
      navigator.mediaDevices.getUserMedia = async () => { const draw = eval(fn), c = document.createElement('canvas'); c.width = 640; c.height = 480; const x = c.getContext('2d'); setInterval(() => { x.fillStyle = '#ddd'; x.fillRect(0, 0, 640, 480); if (window.__ean) { const bb = draw(window.__ean, 3); x.drawImage(bb, (640 - bb.width) / 2, (480 - bb.height) / 2); } }, 100); return c.captureStream(10); };
    }, drawFn);
    await pg.goto(URL);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Test', sex: 'm', age: '28', h: '182', w: '80', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 }); S.fd = clone(DEF.fd); S.days = {}; U.tab = 'food'; U.fv = ''; U.fseg = ''; render(); });
    const txt = () => pg.textContent('#app'), ov = () => pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    ok((await txt()).includes('Nahrungsergänzung eintragen'), `${w}: Link im Tagebuch`);
    await pg.click('[data-a=fseg][data-v=pil]');
    // Scannen mit Kamera
    await pg.click('[data-a=supscan]');
    await pg.evaluate(b => { window.__ean = b; }, bits('425051960000'));
    await pg.waitForFunction(() => U.fv === 'supe', null, { timeout: 15000 });
    let s = await pg.evaluate(() => U.su);
    ok(s.n === 'Super Omega-3' && s.unit === 'Kapsel' && s.dose === 3 && Math.round(s.mi.epa) === 667, `${w}: Scan: 3 Kapseln, 667 mg EPA+DHA je Kapsel ${JSON.stringify(s)}`);
    ok((await txt()).includes('Gefunden'), `${w}: Hinweis Gefunden`);
    await pg.screenshot({ path: SHOT + `s_edit${w}.png`, fullPage: true });
    await pg.click('[data-a=supsave]');
    // Nummer eintippen
    await pg.evaluate(() => { window.__ean = ''; }); await pg.click('[data-a=supscan]');
    await pg.fill('#scn', '4250519600017'); await pg.click('[data-a=scnum]');
    await pg.waitForFunction(() => U.fv === 'supe', null, { timeout: 8000 });
    s = await pg.evaluate(() => U.su); ok(s.unit === 'Tropfen' && s.mi.vd === 25 && s.dose === 1, `${w}: Vitamin D Tropfen 25 µg`);
    await pg.fill('[data-su=dose]', '2'); await pg.click('[data-a=supsave]');
    // Duplikat
    await pg.click('[data-a=supscan]'); await pg.fill('#scn', '4250519600017'); await pg.click('[data-a=scnum]');
    await pg.waitForFunction(() => U.fv === 'supe', null, { timeout: 8000 });
    ok((await txt()).includes('schon eingetragen'), `${w}: Doppelt erkannt`);
    await pg.click('.ib[data-a=fv]');
    // unbekannt
    await pg.click('[data-a=supscan]'); await pg.fill('#scn', '4006381333931'); await pg.click('[data-a=scnum]');
    await pg.waitForFunction(() => U.fv === 'supe', null, { timeout: 8000 });
    ok((await txt()).includes('kennt die Datenbank noch nicht'), `${w}: Unbekanntes Produkt`);
    await pg.fill('[data-su=n]', 'Magnesium Citrat'); await pg.click('[data-a=supunit][data-v=Kapsel]');
    await pg.fill('[data-su=dose]', '3'); await pg.fill('[data-sumi=mg]', '125');
    await pg.click('[data-a=supsave]');
    // Vorlage
    await pg.click('[data-a=suptpl] >> text=Zink');
    await pg.click('[data-a=supsave]');
    let t = await txt();
    ok(['Super Omega-3', 'Vitamin D3 Drops', 'Magnesium Citrat', 'Zink'].every(x => t.includes(x)), `${w}: vier Supplemente in der Liste`);
    ok(t.includes('Magnesium: 375 mg') && t.includes('250 mg'), `${w}: Hinweis Höchstmenge Magnesium`);
    ok(!t.includes('Vitamin D:'), `${w}: Vitamin D 50 µg unter Höchstmenge`);
    await pg.screenshot({ path: SHOT + `s_list${w}.png`, fullPage: true });
    // Pflichtfelder
    await pg.click('[data-a=supnew]'); await pg.click('[data-a=supsave]');
    ok((await txt()).includes('Bitte einen Namen'), `${w}: Name Pflicht`);
    await pg.click('.ib[data-a=fv]');
    // Tagebuch: abhaken
    await pg.click('[data-a=fseg][data-v=""]');
    t = await txt(); ok(t.includes('0 von 4 genommen') && t.includes('3 Kapseln') && t.includes('2 Tropfen'), `${w}: Tageskarte mit Mengen`);
    const id = await pg.evaluate(() => FDF().sup[0].id);
    await pg.click(`.ck[data-a=suptk][data-v^="${id}|"]`);
    ok((await txt()).includes('1 von 4 genommen'), `${w}: abgehakt`);
    ok(await pg.evaluate(() => Math.round(dayMi(day()).o.epa) === 2000), `${w}: 2000 mg EPA+DHA im Tag`);
    t = await txt(); ok(t.includes('Vitamine und Mineralstoffe') && t.includes('Inklusive 1 genommenes Supplement') && !t.includes('EPA und DHA kommen fast nur'), `${w}: Nährstoffkarte rechnet Supplement mit`);
    // Snack-Idee berücksichtigt geplantes Magnesium
    await pg.evaluate(() => { const d = day(); d.food = [Object.assign(refOnly(fdRef('hafer')), { id: uid(), q: 50, u: 'g', m: 'f' })]; render(); });
    ok(await pg.evaluate(() => { const g = todayGap(); return g.mg < 0.01 && g.zn < 0.4; }), `${w}: Lücken zählen geplante Supplemente`);
    await pg.click(`.ck[data-a=suptk][data-v^="${id}|"]`);
    ok(await pg.evaluate(() => !(day().sup || []).length), `${w}: Haken wieder weg`);
    await pg.click(`.ck[data-a=suptk][data-v^="${id}|"]`);
    // anderer Tag
    await pg.click('[data-a=fday][data-v="-1"]');
    t = await txt(); ok(t.includes('An dem Tag war nichts dran'), `${w}: gestern eigener Stand`);
    await pg.click('[data-a=fday][data-v="1"]');
    // Bearbeiten, pausieren
    await pg.click('[data-a=fseg][data-v=pil]');
    const zid = await pg.evaluate(() => FDF().sup.find(s => s.n === 'Zink').id);
    await pg.click(`[data-a=supedit][data-v="${zid}"]`); await pg.click('[data-a=supoff]');
    ok((await txt()).includes('pausiert'), `${w}: pausiert`);
    await pg.click('[data-a=fseg][data-v=""]');
    ok((await txt()).includes('1 von 3 genommen'), `${w}: pausiertes nicht in Tageskarte`);
    // Dosis ändern betrifft alte Haken nicht
    await pg.click('[data-a=fseg][data-v=pil]'); await pg.click(`[data-a=supedit][data-v="${id}"]`);
    await pg.fill('[data-su=dose]', '1'); await pg.click('[data-a=supsave]');
    ok(await pg.evaluate(() => Math.round(dayMi(day()).o.epa) === 2000), `${w}: alter Haken bleibt bei 2000 mg`);
    // Löschen
    await pg.click(`[data-a=supedit][data-v="${zid}"]`); await pg.click('[data-a=supdel]');
    ok(await pg.evaluate(() => FDF().sup.length === 3), `${w}: gelöscht`);
    ok(!(await ov()), `${w}: kein Überlauf`);
    // Startseite
    await pg.evaluate(() => H.tab('home'));
    t = await txt(); ok(t.includes("Pillenbox") && t.includes('1 von 3 genommen'), `${w}: Startseite zeigt Supplemente`);
    await pg.screenshot({ path: SHOT + `s_home${w}.png`, fullPage: true });
    await pg.click('[data-a=hsup]');
    ok(await pg.evaluate(() => U.tab === 'food' && U.fseg === 'pil'), `${w}: Startseite führt zur Pillenbox`); await pg.click('[data-a=fseg][data-v=""]');
    await pg.screenshot({ path: SHOT + `s_diary${w}.png`, fullPage: true });
    // Tippziele
    const small = await pg.$$eval(".ck[data-a=suptk]", a => a.filter(e => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).length);
    ok(!small, `${w}: Haken groß genug`);
    // Speichern über Neustart
    await pg.waitForTimeout(400); await pg.reload(); await pg.waitForFunction(() => { try { return S.fd && U; } catch (e) { return false; } });
    ok(await pg.evaluate(() => FDF().sup.length === 3 && (day().sup || []).length === 1), `${w}: bleibt nach Neustart`);
    ok(!errs.length, `${w}: keine JS-Fehler ${errs.join(' | ')}`);
    await ctx.close();
  }
  await b.close();
  console.log(fails ? `${fails} Fehler` : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
