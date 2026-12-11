// Lebensmittel-Datenbank: Vollständigkeit der Einträge und Suche nach Alltagsnamen. node e2e/fdb.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await serve(ctx, {});
  const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.goto(URL); await pg.waitForFunction(() => { try { return !!S.fd; } catch { return false; } });
  const r = await pg.evaluate(() => {
    const all = Object.values(FD), bad = [];
    for (const x of all) {
      if (!FCAT[x.c]) bad.push(x.id + ' cat');
      if (!(x.per.k >= 0) || [x.per.p, x.per.c, x.per.f].some(v => !(v >= 0))) bad.push(x.id + ' per');
      if (!x.mi || MICK.some(k => !(x.mi[k] >= 0))) bad.push(x.id + ' mi');
      if (x.al.some(a => !ALGN[a])) bad.push(x.id + ' al');
    }
    const top = q => fSearch(q).slice(0, 5).map(rf => null).filter(Boolean).map(x => x.n);
    const qs = ['weizenbrot', 'weißbrot', 'brezel', 'leberkäse', 'spätzle', 'bratwurst', 'kohlrabi', 'buttermilch', 'apfelschorle', 'maultaschen', 'kaiserschmarrn', 'mehrkornbrötchen', 'vollkornweizenbrot', 'hähnchenschenkel', 'erdbeerjoghurt', 'nudelsalat', 'wasser', 'kartoffelsalat', 'frikadelle', 'pfirsich'];
    const res = {}; for (const q of qs) res[q] = fSearch(q).length;
    return { n: all.length, bad, res, names: { weizenbrot: fSearch('weizenbrot').slice(0, 3) } };
  });
  ok(r.n >= 500, 'Lebensmittel insgesamt: ' + r.n);
  ok(!r.bad.length, 'alle Einträge vollständig ' + r.bad.slice(0, 10).join(', '));
  for (const [q, n] of Object.entries(r.res)) ok(n > 0, `Suche "${q}": ${n} Treffer`);
  console.log('weizenbrot →', JSON.stringify(r.names.weizenbrot));
  ok(!errs.length, 'keine JS-Fehler ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
