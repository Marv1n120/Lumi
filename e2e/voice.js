// Essen per Sprache (Spracherkennung nachgebaut) und per Text (Tastatur-Diktat), Markenprodukte. node e2e/voice.js
const { chromium } = require('playwright'); const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
const PROF = () => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '22', h: '182', w: '78', act: 1, goal: 'keep', lvl: 'beg', place: 'gym', days: 3, consent: 1 }); S.days = {}; U.tab = 'food'; U.fseg = ''; U.fv = ''; render(); };
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    // 1. Mit Spracherkennung (Attrappe)
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
    await ctx.addInitScript(() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { window.__rec = this; setTimeout(() => { this.onresult({ results: [[{ transcript: window.__say || '' }]] }); setTimeout(() => this.onend(), 50); }, 100); } stop() { this.onend && this.onend(); } }; });
    await serve(ctx); const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message)); await pg.goto(URL);
    await pg.evaluate(PROF);
    ok(await pg.locator('[data-a=fvoice]').count() === 1, w + ': Knopf im Tagebuch');
    await pg.click('[data-a=fvoice]');
    ok(await pg.locator('.vmic').count() === 1, w + ': Mikrofon-Knopf da');
    await pg.evaluate(() => { window.__say = 'Zum Frühstück 200 Gramm Magerquark, eine Banane und ein Joghurt mit der Ecke'; });
    await pg.click('.vmic');
    await pg.waitForFunction(() => U.vp && U.vp.items.length === 3 && !U.vl);
    let P = await pg.evaluate(() => [U.vm, U.vp.items.map(i => i.ref.n + '=' + i.q + i.u)]);
    ok(P[0] === 'f' && P[1][0] === 'Magerquark=200g' && P[1][1] === 'Banane=1stk' && /Joghurt mit der Ecke/.test(P[1][2]), w + ': erkannt ' + JSON.stringify(P));
    ok(await pg.inputValue('#vtx') === 'Zum Frühstück 200 Gramm Magerquark, eine Banane und ein Joghurt mit der Ecke', w + ': gesprochener Text im Feld');
    // andere Sorte wählen, Menge ändern, entfernen
    await pg.click('[data-a=valt][data-v^="2|"] >> nth=0');
    ok(await pg.evaluate(() => /Joghurt mit der Ecke/.test(U.vp.items[2].ref.n)), w + ': andere Sorte gewählt ' + await pg.evaluate(() => U.vp.items[2].ref.n));
    await pg.click('[data-a=vq][data-v="0|1"]'); ok(await pg.evaluate(() => U.vp.items[0].q) === 250, w + ': Menge + (250 g)');
    if (w === 390) await pg.screenshot({ path: SHOT + 'voice1.png', fullPage: true });
    ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), w + ': kein Querscrollen');
    await pg.click('[data-a=vsave]');
    const F = await pg.evaluate(() => S.days[dkey()].food.map(e => [e.n, e.q, e.u, e.m]));
    ok(F.length === 3 && F.every(e => e[3] === 'f') && F[0][1] === 250, w + ': eingetragen ' + JSON.stringify(F));
    ok(/3 Lebensmittel eingetragen/.test(await pg.textContent('#app')), w + ': Bestätigung im Tagebuch');
    // 2. Aus "Hinzufügen" einer Mahlzeit, Text getippt, Mahlzeit von dort
    await pg.click('[data-a=fadd][data-v=d]'); await pg.click('[data-a=fvoice]');
    ok(await pg.evaluate(() => U.vm) === 'd', w + ': Mahlzeit aus Hinzufügen (Abend)');
    await pg.fill('#vtx', '250 g Nudeln gekocht mit Tomatensoße, 3 EL Olivenöl und ein Glas Cola Zero, dazu irgendwas Komisches');
    await pg.waitForFunction(() => U.vp && U.vp.items.length >= 4);
    P = await pg.evaluate(() => U.vp.items.map(i => (i.ref ? i.ref.n : '??') + '=' + i.q + i.u));
    ok(P[0] === 'Nudeln (gekocht)=250g' && /Tomatensoße/.test(P[1]) && P[2] === 'Olivenöl=3stk' && /Cola Zero=200g/.test(P[3]) && P[4] === '??=0g', w + ': getippt ' + JSON.stringify(P));
    ok(/Nicht gefunden/.test(await pg.textContent('#vlist')), w + ': Hinweis bei Unbekanntem');
    await pg.click('[data-a=vmeal][data-v=s]'); ok(await pg.evaluate(() => U.vm) === 's', w + ': Mahlzeit von Hand');
    await pg.fill('#vtx', '250 g Nudeln gekocht zum Abendessen'); await pg.waitForTimeout(400);
    ok(await pg.evaluate(() => U.vm) === 's', w + ': von Hand gewählte Mahlzeit bleibt');
    await pg.click('[data-a=vsave]');
    ok(await pg.evaluate(() => S.days[dkey()].food.filter(e => e.m === 's').length) === 1, w + ': Snack eingetragen');
    // Fehler: Mikrofon verboten
    await pg.evaluate(() => { window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { setTimeout(() => { this.onerror({ error: 'not-allowed' }); this.onend(); }, 50); } stop() { } }; });
    await pg.click('[data-a=fvoice]'); await pg.click('.vmic'); await pg.waitForSelector('.err');
    ok(/Mikrofon nicht benutzen/.test(await pg.textContent('.err')), w + ': Hinweis ohne Mikrofon-Erlaubnis');
    ok(!errs.length, w + ': keine JS-Fehler ' + errs.join(' | '));
    await ctx.close();
    // 3. Ohne Spracherkennung (z. B. ältere iOS-Homescreen-App): Textfeld mit Tastatur-Hinweis
    const c2 = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
    await c2.addInitScript(() => { window.webkitSpeechRecognition = undefined; window.SpeechRecognition = undefined; });
    await serve(c2); const p2 = await c2.newPage(); await p2.goto(URL); await p2.evaluate(PROF);
    await p2.click('[data-a=fvoice]');
    ok(await p2.locator('.vmic').count() === 0 && /iPhone-Tastatur/.test(await p2.textContent('#app')), w + ': ohne Spracherkennung: Textfeld und Hinweis');
    await p2.fill('#vtx', 'ein Red Bull und zwei Kinder Riegel'); await p2.waitForFunction(() => U.vp && U.vp.items.length === 2);
    ok(await p2.evaluate(() => U.vp.items.map(i => i.ref.n + '=' + i.q + i.u).join()) === 'Red Bull=1stk,Kinder Riegel=2stk', w + ': Markenprodukte erkannt');
    await c2.close();
  }
  // Suche findet Markenprodukte
  const c3 = await b.newContext({ serviceWorkers: 'block' }); await serve(c3); const p3 = await c3.newPage(); await p3.goto(URL);
  const r = await p3.evaluate(() => ['Joghurt mit der Ecke', 'Müllermilch', 'Ristorante', 'Haribo', 'Rügenwalder'].map(q => q + ': ' + fSearch(q).slice(0, 2).map(x => x.n).join(' / ')));
  ok(/Ecke/.test(r[0]) && /Müllermilch/.test(r[1]) && /Ristorante/.test(r[2]) && /Goldbären/.test(r[3]) && /Rügenwalder/.test(r[4]), 'Suche: ' + r.join(' | '));
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
