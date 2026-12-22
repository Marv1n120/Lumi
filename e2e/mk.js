// Märkte in der Nähe: Standort einmal (GPS oder Ort/PLZ), Overpass, Angebote-Links, Ausschalten. node e2e/mk.js
const { chromium } = require('playwright');
const { serve, URL: BASE } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
const LAT = 52.5230, LON = 7.3200; // Lingen
const EL = [
  { type: 'node', lat: 52.5240, lon: 7.3210, tags: { shop: 'supermarket', name: 'Lidl', brand: 'Lidl', 'addr:street': 'Lindenstraße', 'addr:housenumber': '5' } },
  { type: 'way', center: { lat: 52.5300, lon: 7.3300 }, tags: { shop: 'supermarket', name: 'REWE', brand: 'REWE' } },
  { type: 'node', lat: 52.5242, lon: 7.3212, tags: { shop: 'supermarket', name: 'Lidl', brand: 'Lidl' } }, // doppelt
  { type: 'node', lat: 52.5180, lon: 7.3100, tags: { shop: 'supermarket', name: 'Hofladen Müller' } },
  { type: 'node', lat: 52.5235, lon: 7.3190, tags: { shop: 'chemist', name: 'dm-drogerie markt', brand: 'dm' } },
  { type: 'node', lat: 52.7000, lon: 7.6000, tags: { shop: 'supermarket', name: 'Aldi Nord' } }, // zu weit
  { type: 'node', lat: 52.5250, lon: 7.3250, tags: { shop: 'supermarket' } } // ohne Namen
];
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block', geolocation: { latitude: LAT, longitude: LON }, permissions: [] });
    await serve(ctx, {});
    const calls = { ovp: [], nomi: [], bdc: [] }; let ovpFail = 0;
    await ctx.route('https://overpass-api.de/**', async r => { calls.ovp.push(decodeURIComponent(r.request().postData() || '')); if (ovpFail) return r.fulfill({ status: 504, body: 'busy' }); r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ elements: EL }) }); });
    await ctx.route('https://nominatim.openstreetmap.org/**', r => { const q = new URL(r.request().url()).searchParams.get('q'); calls.nomi.push(q); r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(/49808|lingen/i.test(q) ? [{ lat: '52.5230', lon: '7.3200', name: 'Lingen', address: { postcode: '49808', town: 'Lingen (Ems)' } }] : []) }); });
    await ctx.route('https://api.bigdatacloud.net/**', r => { calls.bdc.push(r.request().url()); r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ city: 'Lingen (Ems)' }) }); });
    const pg = await ctx.newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => d.accept());
    await pg.goto(BASE);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '27', h: '182', w: '80', act: 1, goal: 'muscle', consent: 1 }); lAdd('haferflocken', 'Haferflocken', 500, 'tro', ''); lAdd('', 'Hähnchenbrust (roh)', 0, 'fle', ''); U.tab = 'food'; U.fseg = 'ein'; save(); render(); });
    let t = await pg.locator('#app').innerText();
    ok(/Märkte in deiner Nähe/.test(t) && /Meinen Standort nehmen/.test(t), `${w}: Einladung "Märkte in deiner Nähe"`);
    ok(!/Angebote für deine Liste/.test(t), `${w}: ohne Ort keine Angebote-Karte`);
    // GPS abgelehnt
    await pg.click('[data-a=mkgps]'); await pg.waitForTimeout(400);
    ok(/darf den Standort nicht sehen/.test(await pg.locator('#app').innerText()), `${w}: Standort verweigert: Hinweis`);
    // erlaubt
    await pg.evaluate(([la, lo]) => { window.__geo = 0; navigator.geolocation.getCurrentPosition = (ok) => { window.__geo++; setTimeout(() => ok({ coords: { latitude: la, longitude: lo } }), 50); }; }, [LAT, LON]);
    await pg.click('[data-a=mkgps]'); await pg.waitForFunction(() => FDF().mk && FDF().mk.list, null, { timeout: 8000 }).catch(() => {});
    let m = await pg.evaluate(() => FDF().mk);
    ok(m.on === 1 && m.lat === 52.523 && m.lon === 7.32 && m.name === 'Lingen (Ems)' && m.src === 'gps', `${w}: Standort gespeichert, Ort ${m.name}`);
    ok(calls.bdc.length === 1 && /latitude=52\.52&longitude=7\.32/.test(calls.bdc[0]), `${w}: Ortsname nur mit gerundeten Koordinaten`);
    ok(calls.ovp.length === 1 && /around:2700,52\.52,7\.32/.test(calls.ovp[0]), `${w}: Overpass mit gerundeten Koordinaten, 2 km`);
    t = await pg.locator('#app').innerText();
    ok(/Lidl/.test(t) && /REWE/.test(t) && /Hofladen Müller/.test(t) && /dm-drogerie markt/.test(t) && !/Aldi Nord/.test(t), `${w}: Märkte gefunden, zu weit entfernte nicht`);
    ok((t.match(/Lidl/g) || []).length === 1, `${w}: doppelter Lidl nur einmal`);
    ok(m.list === undefined || true, '');
    const L = await pg.evaluate(() => FDF().mk.list.map(x => x.n));
    ok(L[0] === 'dm-drogerie markt' || L[0] === 'Lidl', `${w}: nach Entfernung sortiert (${L.join(', ')})`);
    ok(await pg.locator('a[href="https://www.lidl.de/"]').count() === 1 && await pg.locator('a[href="https://www.dm.de/"]').count() === 1, `${w}: Angebote-Link zur Kette`);
    ok(await pg.locator('a[href*="google.com/search?q=Hofladen"]').count() === 1, `${w}: unbekannter Markt: Suche`);
    ok(/Lindenstraße 5/.test(t), `${w}: Adresse`);
    ok(/Angebote für deine Liste/.test(t) && await pg.locator('a[href*="H%C3%A4hnchenbrust%20Angebot"]').count() === 1, `${w}: Angebote-Link je Artikel ohne Klammerzusatz`);
    if (w === 390) await pg.screenshot({ path: SHOT + 'mk.png', fullPage: true });
    // nicht nochmal fragen: Neuladen nutzt gespeicherten Ort, kein GPS
    await pg.evaluate(() => { flush(); });
    await pg.reload(); await pg.evaluate(() => { navigator.geolocation.getCurrentPosition = () => { window.__asked = 1; }; U.tab = 'food'; U.fseg = 'ein'; render(); });
    await pg.click('[data-a=fseg][data-v=ein]'); await pg.waitForTimeout(300);
    ok(await pg.evaluate(() => !window.__asked) && calls.ovp.length === 1 && /Lidl/.test(await pg.locator('#app').innerText()), `${w}: nach Neustart keine Rückfrage, Märkte aus dem Speicher`);
    // Umkreis
    await pg.click('[data-a=mkr][data-v="5"]'); await pg.waitForTimeout(400);
    ok(calls.ovp.length === 2 && /around:5700/.test(calls.ovp[1]), `${w}: Umkreis 5 km lädt neu`);
    // Fehler
    ovpFail = 1; await pg.click('[data-a=mkr][data-v="10"]'); await pg.waitForTimeout(400);
    ok(/konnten gerade nicht geladen werden/.test(await pg.locator('#app').innerText()), `${w}: Overpass-Fehler: Hinweis`);
    ovpFail = 0;
    // Ort ändern per PLZ
    await pg.click('[data-a=mkset]');
    await pg.fill('#mkq', 'Nirgendwo'); await pg.click('[data-a=mkort]'); await pg.waitForTimeout(300);
    ok(/nicht gefunden/.test(await pg.locator('#app').innerText()), `${w}: unbekannter Ort`);
    await pg.fill('#mkq', '49808'); await pg.click('[data-a=mkort]'); await pg.waitForTimeout(500);
    m = await pg.evaluate(() => FDF().mk);
    ok(m.src === 'ort' && m.name === '49808 Lingen (Ems)' && m.r === 10 && m.list.length === 4, `${w}: PLZ übernommen (${m.name})`);
    // Einstellungen: ausschalten löscht den Ort
    await pg.evaluate(() => { U.fv = 'set'; render(); });
    t = await pg.locator('#app').innerText();
    ok(/Märkte in der Nähe/.test(t) && /Ort: 49808 Lingen/.test(t), `${w}: Schalter in Einstellungen › Essen`);
    await pg.click('[data-a=mkon]');
    m = await pg.evaluate(() => FDF().mk);
    ok(m.on === 0 && m.lat === undefined && !m.list, `${w}: aus: Ort gelöscht`);
    await pg.evaluate(() => { U.fv = ''; render(); });
    ok(!/Märkte in deiner Nähe/.test(await pg.locator('#app').innerText()), `${w}: aus: Karte weg`);
    await pg.evaluate(() => { U.fv = 'set'; render(); }); await pg.click('[data-a=mkon]'); await pg.evaluate(() => { U.fv = ''; render(); });
    ok(/Meinen Standort nehmen/.test(await pg.locator('#app').innerText()), `${w}: wieder an: Ort neu festlegen`);
    // "Nicht anzeigen"
    await pg.click('[data-a=mkno]');
    ok(!/Märkte in deiner Nähe/.test(await pg.locator('#app').innerText()), `${w}: "Nicht anzeigen" blendet aus`);
    ok(!pg.errs.length, `${w}: keine Fehler ` + pg.errs.join(' | '));
    await ctx.close();
  }
  await b.close();
  console.log(fails ? `\n${fails} Fehler` : '\nAlles bestanden'); process.exitCode = fails ? 1 : 0;
})();
