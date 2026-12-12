// Hautanalyse mit Foto: Gesicht erkennen, Vorschläge vorwählen, markieren, entfernen, speichern. node e2e/skfoto.js [bild]
// Braucht ein echtes Porträtfoto (nicht im Projekt), Standard: Scratchpad.
const { chromium } = require('playwright');
const { serve, URL } = require('./srv'); const fs = require('fs');
const IMG = process.argv[2] || '/tmp/claude-0/s/934083108126/scratchpad/dl/portrait.jpg';
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
    await serve(ctx); const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(URL);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Lea', sex: 'f', age: '26', consent: 1 }); S.sk.prod = []; U.tab = 'skin'; render(); });
    // Foto mit aufgemalten Pickeln erzeugen
    const painted = Buffer.from(await pg.evaluate(async b64 => {
      const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0)), im = await createImageBitmap(new Blob([bin]));
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
      const L = (await skFL()).detect(c).faceLandmarks[0].map(p => ({ x: p.x * c.width, y: p.y * c.height })), d = Math.hypot(L[33].x - L[263].x, L[33].y - L[263].y);
      const mid = (a, b) => ({ x: (L[a].x + L[b].x) / 2, y: (L[a].y + L[b].y) / 2 });
      for (const [p, ox] of [[mid(50, 205), .05], [mid(280, 425), -.04], [mid(17, 152), .06], [mid(50, 205), -.06]]) { const x = p.x + ox * d, y = p.y, r = .035 * d, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(200,40,50,.75)'); gr.addColorStop(1, 'rgba(200,40,50,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
      const bl = await new Promise(r => c.toBlob(r, 'image/jpeg', .9)); const u = new Uint8Array(await bl.arrayBuffer()); let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s);
    }, fs.readFileSync(IMG).toString('base64')), 'base64');
    await pg.click('[data-a=skan]');
    ok(/Fotos vom Gesicht/.test(await pg.textContent('#app')) && /nicht hochgeladen und nicht gespeichert/.test(await pg.textContent('#app')), w + ': Foto-Karte mit Datenschutz-Hinweis');
    await pg.click('[data-a=ska][data-v="glanz|3"]');
    await pg.fill('#skatx', 'Am Kinn Pickel');
    await pg.setInputFiles('#skfin', { name: 'gesicht.jpg', mimeType: 'image/jpeg', buffer: painted });
    await pg.waitForSelector('.skph img', { timeout: 30000 });
    let t = await pg.textContent('#app');
    ok(/Unreinheiten: Leicht/.test(t) && /4 rote Stellen: /.test(t) && /Von vorn/.test(t), w + ': Pickel erkannt ' + (t.match(/\d+ rote Stellen?[^.]{0,60}/) || [''])[0]);
    ok(/ganze Gesichtshaut ohne Augen/.test(t), w + ': ganze Gesichtshaut erklärt');
    const a = await pg.evaluate(() => U.ska.a);
    ok(a.akne === 2 && a.glanz === 3 && a.rot === 0 && a.fleck != null && JSON.stringify(a.wo) === '[2,3]', w + ': vorgewählt, eigene Antwort (Glanz) bleibt ' + JSON.stringify(a));
    ok((await pg.$$('.fsg')).length >= 4 && await pg.isVisible('[data-v="akne|2"] .fsg'), w + ': Vorschläge mit "Foto" markiert');
    ok(/Am Kinn Pickel/.test(await pg.inputValue('#skatx')), w + ': Text bleibt erhalten');
    ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), w + ': kein Überlauf');
    // Seitenfotos dazu (zwei auf einmal), Stellen zählen nicht doppelt
    const side = n => fs.readFileSync('/tmp/claude-0/s/934083108126/scratchpad/dl/' + n);
    await pg.setInputFiles('#skfin', [{ name: 'l.jpg', mimeType: 'image/jpeg', buffer: side('side_l.jpg') }, { name: 'r.jpg', mimeType: 'image/jpeg', buffer: side('side_r.jpg') }]);
    await pg.waitForFunction(() => document.querySelectorAll('.skph').length === 3 && !U.ska.fb, null, { timeout: 60000 });
    t = await pg.textContent('#app'); const fc = await pg.evaluate(() => U.ska.fc.m);
    ok(/Linke Seite/.test(t) && /Rechte Seite/.test(t) && fc.n === 3 && fc.rs >= 4 && fc.rs <= 5, w + ': 3 Fotos, Seiten erkannt, nicht doppelt gezählt ' + JSON.stringify(fc));
    ok(!(await pg.$('label:has(#skfin)')), w + ': höchstens 3 Fotos');
    if (w === 390) await pg.screenshot({ path: '/tmp/claude-0/s/934083108126/scratchpad/lumi/skfoto.png', fullPage: true });
    await pg.click('[data-a=skfdel][data-v="2"]');
    ok(await pg.evaluate(() => U.ska.fp.length === 2 && U.ska.fc.m.n === 2) && !!(await pg.$('label:has(#skfin)')), w + ': einzelnes Foto entfernen');
    // Vorschläge entfernen und erneut
    await pg.click('[data-a=skfx]');
    ok(await pg.evaluate(() => U.ska.a.akne == null && U.ska.a.glanz === 3 && !U.ska.fc && !U.ska.fp.length), w + ': Vorschläge entfernt, eigene Antwort bleibt');
    await pg.setInputFiles('#skfin', { name: 'gesicht.jpg', mimeType: 'image/jpeg', buffer: painted });
    await pg.waitForSelector('.skph img', { timeout: 30000 });
    await pg.click('[data-a=ska][data-v="akne|1"]');
    await pg.click('[data-a=skasave]'); t = await pg.textContent('#app');
    const an = await pg.evaluate(() => S.sk.an);
    ok(an.a.akne === 1 && an.fs && an.fs.m.rs === 4 && !JSON.stringify(an).includes('data:image'), w + ': gespeichert mit Messwerten, ohne Foto, Änderung übernommen');
    ok(/Aus deinem Foto vom .* gemessen/.test(t) && /4 rote und \d dunkle Stellen/.test(t), w + ': Ergebnis zeigt Messwerte');
    // Bild ohne Gesicht
    await pg.click('[data-a=skan]');
    const blank = Buffer.from(await pg.evaluate(async () => { const c = document.createElement('canvas'); c.width = 400; c.height = 400; const g = c.getContext('2d'); g.fillStyle = '#8ab'; g.fillRect(0, 0, 400, 400); const bl = await new Promise(r => c.toBlob(r, 'image/jpeg')); const u = new Uint8Array(await bl.arrayBuffer()); let s = ''; for (const x of u) s += String.fromCharCode(x); return btoa(s); }), 'base64');
    await pg.evaluate(() => { U.ska.fc = null; U.ska.fp = []; render(); });
    await pg.setInputFiles('#skfin', { name: 'x.jpg', mimeType: 'image/jpeg', buffer: blank });
    await pg.waitForFunction(() => /kein Gesicht gefunden/.test(document.body.textContent) && !U.ska.fb, null, { timeout: 30000 });
    ok(true, w + ': kein Gesicht: Hinweis');
    // Quellen
    await pg.click('[data-a=skasave]'); await pg.click('[data-a=sv][data-v=ansrc]'); t = await pg.textContent('#app');
    ok(/Kartynnik/.test(t) && /Takiwaki/.test(t) && /Den Hautton schätzt Lumi bewusst nicht/.test(t), w + ': Quellen und Erklärung zum Foto');
    const small = await pg.$$eval('[data-a]', a => a.filter(e => { const r = e.getBoundingClientRect(); return r.height && r.height < 30 && !e.classList.contains('lnk2') && !e.classList.contains('btn3'); }).map(e => e.dataset.a));
    ok(!small.length, w + ': Tippflächen groß genug ' + small.join(','));
    ok(!errs.length, w + ': keine JS-Fehler ' + errs.join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
