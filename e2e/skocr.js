// Haut: Produkt vom Foto (Etikett lesen, The Ordinary ohne Barcode, Inhaltsstoffe, Open Beauty Facts ergänzt). node e2e/skocr.js
const { chromium } = require('playwright'); const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const label = async (pg, lines) => Buffer.from(await pg.evaluate(async L => { const c = document.createElement('canvas'); c.width = 1000; c.height = 120 + L.length * 56; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#111'; L.forEach(([t, sz], i) => { g.font = `${sz >= 40 ? 'bold ' : ''}${sz}px Arial`; g.fillText(t, 40, 80 + i * 56); }); const bl = await new Promise(r => c.toBlob(r, 'image/jpeg', .92)); const u = new Uint8Array(await bl.arrayBuffer()); let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s); }, lines), 'base64');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' }); await serve(ctx);
  let obf = 0;
  await ctx.route(/openbeautyfacts/, r => { obf++; r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ products: [{ code: '769915190', product_name: 'Hyaluronic Acid 2% + B5', brands: 'The Ordinary', ingredients_text: 'Aqua (Water), Sodium Hyaluronate, Pentylene Glycol, Propanediol, Sodium Hyaluronate Crosspolymer, Panthenol, Ahnfeltia Concinna Extract, Glycerin', periods_after_opening: '12 M' }, { product_name: 'Hyaluronic Acid 5%', brands: 'Other', ingredients_text: 'Aqua, X, Y' }] }) }); });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message)); await pg.goto(URL);
  await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '22', h: '182', w: '78', consent: 1 }); SKF().prod = []; U.tab = 'skin'; U.sv = 'add'; render(); });
  ok(/Foto vom Produkt/.test(await pg.textContent('#app')), 'Knopf Foto vom Produkt');
  // 1. The Ordinary Niacinamide (kleine Flasche, kein Barcode, keine Inhaltsstoffe auf dem Foto)
  await pg.setInputFiles('#skimg', { name: 'n.jpg', mimeType: 'image/jpeg', buffer: await label(pg, [['The Ordinary.', 30], ['Niacinamide 10% + Zinc 1%', 48], ['High-Strength Vitamin and Mineral', 26], ['Blemish Formula', 26], ['30ml / 1 Fl.Oz.', 24]]) });
  await pg.waitForSelector('[data-a=sksave]', { timeout: 90000 });
  let p = await pg.evaluate(() => U.sp), t = await pg.textContent('#app');
  ok(p.n === 'Niacinamide 10% + Zinc 1%' && p.b === 'The Ordinary' && p.type === 'serum' && /Pickel/.test(p.info), 'Niacinamide erkannt ' + JSON.stringify({ n: p.n, b: p.b, type: p.type }));
  ok(/Niacinamid/.test(t) && await pg.inputValue('[data-skp=info]') === p.info, 'Wirkstoff-Tag und "Was es kann" im Formular');
  await pg.click('[data-a=sksave]');
  ok(await pg.evaluate(() => SKF().prod.length === 1 && !SKF().prod[0].ocr && actsOf(SKF().prod[0]).includes('nia')), 'gespeichert, Wirkstoff in der Liste, gelesener Text nicht gespeichert');
  // 2. Hyaluronic: Inhaltsstoffe aus Open Beauty Facts
  await pg.evaluate(() => { U.sv = 'add'; render(); });
  await pg.setInputFiles('#skimg', { name: 'h.jpg', mimeType: 'image/jpeg', buffer: await label(pg, [['The Ordinary.', 30], ['Hyaluronic Acid 2% + B5', 48], ['Hydration Support Formula', 26]]) });
  await pg.waitForSelector('[data-a=sksave]', { timeout: 90000 });
  p = await pg.evaluate(() => U.sp);
  ok(p.n === 'Hyaluronic Acid 2% + B5' && /Sodium Hyaluronate, Pentylene/.test(p.inci) && p.pao === 12 && obf > 0 && /Open Beauty Facts/.test(await pg.textContent('#app')), 'Hyaluron + Inhaltsstoffe aus Open Beauty Facts ' + JSON.stringify({ n: p.n, pao: p.pao, inci: p.inci.slice(0, 30) }));
  await pg.click('[data-a=sksave]');
  // 3. Unbekanntes Produkt mit Inhaltsstoffen auf dem Etikett
  await pg.evaluate(() => { U.sv = 'add'; render(); });
  await pg.setInputFiles('#skimg', { name: 'c.jpg', mimeType: 'image/jpeg', buffer: await label(pg, [['CeraVe', 30], ['HYDRATING CLEANSER', 50], ['For normal to dry skin', 24], ['Ingredients: Aqua, Glycerin, Cetearyl Alcohol,', 24], ['Ceramide NP, Ceramide AP, Sodium Hyaluronate,', 24], ['Phenoxyethanol. Made in France', 24], ['12M', 24]]) });
  await pg.waitForSelector('[data-a=sksave]', { timeout: 90000 });
  p = await pg.evaluate(() => U.sp);
  ok(/hydrating cleanser/i.test(p.n) && p.b === 'CeraVe' && p.type === 'rein' && /Ceramide NP/.test(p.inci) && !/France/.test(p.inci) && p.pao === 12 && /Ceramide/.test(p.info), 'CeraVe Reiniger mit Inhaltsstoffen ' + JSON.stringify({ n: p.n, type: p.type, pao: p.pao, inci: p.inci, info: p.info }));
  ok(/Bewertung/.test(await pg.textContent('#app')) && /Gut|Okay/.test(await pg.textContent('#skrate')), 'Bewertung aus gelesenen Inhaltsstoffen');
  // 4. Inhaltsstoffe nachträglich per Foto
  await pg.evaluate(() => { U.sp.inci = ''; render(); });
  await pg.setInputFiles('#skimg2', { name: 'i.jpg', mimeType: 'image/jpeg', buffer: await label(pg, [['INGREDIENTS: Aqua, Glycerin, Niacinamide,', 26], ['Panthenol, Parfum, Linalool, Limonene.', 26]]) });
  await pg.waitForFunction(() => U.sp && /Niacinamide/.test(U.sp.inci), null, { timeout: 60000 });
  ok(/Parfum/.test(await pg.evaluate(() => U.sp.inci)) && /Duftstoffe/.test(await pg.textContent('#skrate')), 'Inhaltsstoffe vom zweiten Foto, Bewertung aktualisiert');
  // 5. leeres Foto
  await pg.evaluate(() => { U.sv = 'add'; render(); });
  await pg.setInputFiles('#skimg', { name: 'e.jpg', mimeType: 'image/jpeg', buffer: await label(pg, [['', 20]]) });
  await pg.waitForFunction(() => U.skerr, null, { timeout: 60000 });
  ok(/keinen Text/.test(await pg.textContent('#app')), 'Hinweis bei Foto ohne Text');
  // Parser direkt
  const r = await pg.evaluate(() => [skFromText('THE ORDINARY\nRetinol 0.5% in Squalane\nModerate-Strength Retinoid'), skFromText('The Ordinary\nAHA 30% + BHA 2% Peeling Solution'), skFromText('Lactic Acid 10% + HA 2%')].map(p => [p.n, p.type, p.am, p.pm].join('|')));
  ok(r[0] === 'Retinol 0.5% in Squalane|serum|0|1' && r[1] === 'AHA 30% + BHA 2% Peeling Solution|peel|0|1' && r[2] === 'Lactic Acid 10% + HA|serum|0|1', 'Parser: ' + r.join(' / '));
  ok(!errs.length, 'keine JS-Fehler ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
