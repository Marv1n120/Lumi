// Leere Haut-Produkte erscheinen auch auf der Einkaufsliste beim Essen. node e2e/skshop.js
const { chromium } = require('playwright'); const { serve, URL } = require('./srv');
let fails = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' }); await serve(ctx);
    const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message)); await pg.goto(URL);
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Lea', sex: 'f', age: '26', consent: 1 }); S.sk.prod = [{ ...SKDEF, id: 'p1', n: 'Feuchtigkeitscreme', b: 'Marke X', type: 'creme', am: 1, pm: 1 }]; S.sk.list = []; FDF().list = []; skEmpty(S.sk.prod[0]); U.tab = 'food'; U.fseg = 'ein'; render(); });
    let t = await pg.textContent('#app');
    ok(/Haut und Pflege/.test(t) && /Feuchtigkeitscreme/.test(t) && /leer/.test(t) && !/Die Liste ist leer/.test(t), w + ': Haut-Eintrag auf der Essens-Liste');
    const id = await pg.evaluate(() => S.sk.list[0].id);
    await pg.click(`[data-a=sklck][data-v="${id}"]`);
    ok(await pg.evaluate(() => S.sk.list[0].done === 1 && !S.sk.prod[0].gone), w + ': abhaken holt das Produkt zurück');
    await pg.click('[data-a=lclr]');
    ok(await pg.evaluate(() => !S.sk.list.length) && /Die Liste ist leer/.test(await pg.textContent('#app')), w + ': Erledigte entfernen leert auch Haut-Einträge');
    await pg.evaluate(() => { skEmpty(S.sk.prod[0]); render(); });
    await pg.click(`[data-a=skldel]`);
    ok(await pg.evaluate(() => !S.sk.list.length), w + ': Eintrag entfernen');
    ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) && !errs.length, w + ': kein Überlauf, keine Fehler ' + errs.join('|'));
    await ctx.close();
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
