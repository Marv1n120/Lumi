// Essen (Schritt 4) und Haut-Produkte: Tagebuch, Suche, Barcode, Rezepte, Meal Prep, Einkauf, Budget, Allergien, Haut-Regal und Routine, Abgleich. node e2e/food.js
const { chromium } = require('playwright');
const { serve, DB, URL } = require('./srv');
const { bits, drawFn } = require('./ean');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
// Nachgebaute Produktdatenbanken
const OFF = { '4000000000006': { product_name_de: 'Proteinbrot', brands: 'Testbäcker', nutriments: { 'energy-kcal_100g': 260, proteins_100g: 22, carbohydrates_100g: 8, fat_100g: 14 }, serving_quantity: 50, product_quantity_unit: 'g', allergens_tags: ['en:gluten', 'en:soybeans'], ingredients_analysis_tags: ['en:vegan'] } };
const OBF = { '4005800000004': { product_name: 'Nachtcreme Retinol', brands: 'Testmarke', ingredients_text: 'Aqua, Glycerin, Retinol, Niacinamide, Parfum', periods_after_opening: '12 M', categories_tags: ['en:night-creams'] } };
const net = { off: 1 };
async function dev(b, opts = {}, w = 390) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
  await serve(ctx, opts);
  const db = (r, src) => {
    if (!net.off) return r.abort();
    const u = new globalThis.URL(r.request().url()), m = u.pathname.match(/product\/(\d+)\.json/);
    const j = o => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(o) });
    if (m) return src[m[1]] ? j({ status: 1, product: Object.assign({ code: m[1] }, src[m[1]]) }) : r.fulfill({ status: 404, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: '{"status":0}' });
    if (u.pathname.includes('search')) { const q = (u.searchParams.get('search_terms') || '').toLowerCase(); return j({ products: Object.entries(src).filter(([, p]) => JSON.stringify(p).toLowerCase().includes(q)).map(([code, p]) => Object.assign({ code }, p)) }); }
    j({});
  };
  await ctx.route('https://world.openfoodfacts.org/**', r => db(r, OFF));
  await ctx.route('https://world.openbeautyfacts.org/**', r => db(r, OBF));
  const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message));
  pg.on('console', m => m.type() === 'error' && !/mock\.test|openfoodfacts|openbeautyfacts|404|ERR_FAILED/.test(m.text()) && pg.errs.push(m.text()));
  pg.on('dialog', d => d.accept());
  // Kamera-Attrappe: Video zeigt den Barcode aus window.__ean
  await pg.addInitScript(fn => {
    if (!navigator.mediaDevices) Object.defineProperty(navigator, 'mediaDevices', { value: {}, configurable: true });
    navigator.mediaDevices.getUserMedia = async () => {
      const draw = eval(fn), c = document.createElement('canvas'); c.width = 640; c.height = 480; const x = c.getContext('2d');
      const tickF = () => { x.fillStyle = '#ddd'; x.fillRect(0, 0, 640, 480); if (window.__ean) { const b = draw(window.__ean, 3); x.drawImage(b, (640 - b.width) / 2, (480 - b.height) / 2); } };
      tickF(); setInterval(tickF, 100); window.__camOn = (window.__camOn || 0) + 1; return c.captureStream(10);
    };
  }, drawFn);
  await pg.goto(URL); return pg;
}
async function setup(pg, p = {}) {
  await pg.evaluate(p => {
    S.onb = 1; Object.assign(S.prof, { name: 'Test', sex: 'f', age: '27', h: '168', w: '62', act: 1, goal: 'lose', lvl: 'beg', place: 'gym', days: 3, consent: 1 }, p);
    S.fd = clone(DEF.fd); S.sk = clone(DEF.sk); S.days = {}; U.tab = 'food'; U.fv = ''; U.fseg = ''; U.fd = ''; render();
  }, p);
}
const txt = pg => pg.textContent('#app');
const overflow = pg => pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
const T = (pg, f) => pg.evaluate(f);
(async () => {
  const b = await chromium.launch();
  const pg = await dev(b);
  await setup(pg);
  // ---- Tagebuch
  let t = await txt(pg);
  ok(['Frühstück', 'Mittag', 'Abend', 'Snacks', 'Tagebuch', 'Rezepte', 'Einkauf', 'kcal übrig', 'Diese Woche'].every(x => t.includes(x)), 'Tagebuch mit vier Mahlzeiten, Ring, Woche und Reitern');
  await pg.click('[data-a=fadd][data-v=f]');
  await pg.fill('[data-fq]', 'banane');
  ok((await txt(pg)).includes('Banane'), 'Suche findet Banane');
  await pg.click('#flist [data-a=fpick] >> nth=0');
  t = await txt(pg);
  ok(t.includes('107 kcal') && (await pg.inputValue('[data-iq]')) === '1', 'Banane: 1 Stück = 107 kcal');
  await pg.fill('[data-iq]', '2');
  ok((await pg.textContent('#itn')).includes('214 kcal'), 'Menge 2: 214 kcal sofort berechnet');
  await pg.click('[data-a=fu][data-v=g]');
  ok((await pg.inputValue('[data-iq]')) === '240', 'Umschalten auf Gramm: 240 g');
  await pg.click('text=Hinzufügen');
  ok(await T(pg, () => day().food.length === 1 && day().food[0].m === 'f' && tot(day()).k === 214), 'Eintrag im Frühstück, 214 kcal');
  ok((await txt(pg)).includes('214 von'), 'Ring zeigt 214 kcal');
  // bearbeiten, verschieben, Favorit
  await pg.click('[data-a=fedit][data-v="0"]');
  await pg.fill('[data-iq]', '120'); await pg.click('[data-a=fim][data-v=s]'); await pg.click('text=Zu Favoriten'); await pg.click('text=Speichern');
  ok(await T(pg, () => day().food[0].m === 's' && day().food[0].q === 120 && S.fd.fav.length === 1), 'Bearbeitet: 120 g, in Snacks, Favorit');
  // roh/gekocht
  await pg.click('[data-a=fadd][data-v=l]'); await pg.fill('[data-fq]', 'reis roh');
  await pg.click('#flist [data-a=fpick] >> nth=0');
  await pg.fill('[data-iq]', '70');
  ok((await pg.textContent('#itn')).includes('245 kcal'), 'Reis roh 70 g = 245 kcal');
  await pg.click('[data-a=fpair]:not(.on)');
  ok((await pg.textContent('#itn')).includes('91 kcal') && (await txt(pg)).includes('Reis (gekocht)'), 'Umschalten auf gekocht: 91 kcal');
  await pg.click('text=Hinzufügen');
  // Zuletzt und Favoriten
  await pg.click('[data-a=fadd][data-v=d]'); t = await txt(pg);
  ok(t.includes('Favoriten') && t.includes('Zuletzt gegessen') && t.includes('Reis (gekocht)'), 'Favoriten und Zuletzt gegessen');
  await pg.click('#flist [data-a=fpick] >> nth=0');
  ok((await pg.inputValue('[data-iq]')) === '120', 'Favorit übernimmt letzte Menge (120 g)');
  await pg.click('[data-a=fv][data-v=add]');
  // Nur Kalorien
  await pg.click('text=Nur Kalorien'); await pg.fill('[data-qk=k]', '650'); await pg.fill('[data-qk=n]', 'Pasta beim Italiener'); await pg.click('[data-a=qksave]');
  ok(await T(pg, () => day().food.some(e => e.n === 'Pasta beim Italiener' && eV(e).k === 650 && e.m === 'd')), 'Nur Kalorien: 650 kcal am Abend');
  // Eintrag löschen
  const n0 = await T(pg, () => day().food.length);
  await pg.click('text=Pasta beim Italiener'); await pg.click('text=Eintrag löschen');
  ok(await T(pg, () => day().food.length) === n0 - 1, 'Eintrag gelöscht');
  // eigene Mahlzeit
  await pg.click('[data-a=fadd][data-v=s]'); await pg.fill('[data-fq]', 'skyr'); await pg.click('#flist [data-a=fpick] >> nth=0'); await pg.click('text=Hinzufügen');
  await pg.click('[data-a=fmealnew][data-v=s]'); await pg.fill('[data-mn]', 'Mein Snack'); await pg.click('[data-a=fmealsave]');
  ok(await T(pg, () => S.fd.meals.length === 1 && S.fd.meals[0].items.length === 2), 'Eigene Mahlzeit aus 2 Teilen gespeichert');
  await pg.click('[data-a=fadd][data-v=f]'); await pg.click('text=Mein Snack');
  ok(await T(pg, () => day().food.filter(e => e.m === 'f').length === 2), 'Eigene Mahlzeit mit einem Tipp eingetragen');
  // Tage: gestern, kopieren, Navigation
  await T(pg, () => { const y = day(shiftK(dkey(), -1)); y.food = [Object.assign(refOnly(fdRef('hafer')), { id: 'y1', q: 60, u: 'g', m: 'f' }), Object.assign(refOnly(fdRef('milch15')), { id: 'y2', q: 200, u: 'g', m: 'f' })]; save(); render(); });
  await pg.click('[data-a=fadd][data-v=f]');
  ok((await txt(pg)).includes('Frühstück wie gestern'), 'Hinweis „wie gestern“');
  await pg.click('text=Frühstück wie gestern');
  ok(await T(pg, () => day().food.filter(e => e.m === 'f').length === 4), 'Frühstück von gestern übernommen');
  await pg.click('[data-a=fday][data-v="-1"]');
  ok((await txt(pg)).includes('Gestern') && (await txt(pg)).includes('Haferflocken'), 'Tag zurück: gestern mit Einträgen');
  await pg.click('[data-a=fday][data-v="-1"]');
  ok((await txt(pg)).includes('Einen Tag übernehmen'), 'Leerer Tag bietet Kopieren an');
  await pg.click('[data-a=fcopy]:has-text("Gestern")');
  ok(await T(pg, () => (S.days[fday()].food || []).length === 2), 'Tag kopiert');
  ok(await pg.isDisabled('[data-a=fday][data-v="1"]') === false, 'Vor-Knopf aktiv in der Vergangenheit');
  await pg.click('[data-a=fday][data-v="1"]'); await pg.click('[data-a=fday][data-v="1"]');
  ok(await pg.isDisabled('[data-a=fday][data-v="1"]'), 'Kein Blättern in die Zukunft');
  ok((await txt(pg)).includes('Durchschnitt'), 'Wochenübersicht mit Durchschnitt');
  // Startseite nutzt das Essen
  await pg.click('nav [data-v=start]');
  ok(await T(pg, () => document.querySelector('.rsvg text').textContent === de(tot(day()).k)), 'Startseite zeigt gegessene kcal');
  await pg.click('[data-a=tab][data-v=food].card'); ok(await T(pg, () => U.tab === 'food'), 'Ring auf der Startseite öffnet Essen');
  // ---- Barcode mit Kamera
  await T(pg, () => { window.__ean = null; });
  await pg.click('[data-a=fadd][data-v=f]'); await pg.click('text=Barcode scannen');
  await pg.waitForFunction(() => window.__camOn === 1, null, { timeout: 5000 });
  await pg.evaluate(b => { window.__ean = b; }, bits('400000000000'));
  await pg.waitForFunction(() => U.fv === 'item', null, { timeout: 15000 }).catch(() => { });
  t = await txt(pg);
  ok(t.includes('Proteinbrot') && t.includes('Testbäcker'), 'Kamera liest Barcode, Produkt aus Open Food Facts');
  ok(await T(pg, () => U.it.u === 'srv' && !!S.fd.prod['4000000000006'] && !SC), 'Portion vorgewählt, Produkt gemerkt, Kamera aus');
  await pg.click('text=Hinzufügen');
  ok(await T(pg, () => day().food.some(e => e.n === 'Proteinbrot' && Math.round(eV(e).k) === 130)), 'Proteinbrot 1 Portion = 130 kcal');
  // unbekannter Barcode per Nummer
  await T(pg, () => { window.__ean = null; });
  await pg.click('[data-a=fadd][data-v=l]'); await pg.click('text=Barcode scannen');
  await pg.fill('#scn', '4011111111118'); await pg.click('[data-a=scnum]');
  await pg.waitForFunction(() => U.fv === 'prod', null, { timeout: 5000 }).catch(() => { });
  ok((await txt(pg)).includes('kennt die Datenbank noch nicht'), 'Unbekannter Barcode: Formular');
  await pg.click('[data-a=pfsave]'); ok((await txt(pg)).includes('Bitte einen Namen'), 'Formular prüft Name');
  await pg.fill('[data-pf=n]', 'Hausmarke Granola'); await pg.fill('[data-pf=k]', '450'); await pg.fill('[data-pf=p]', '9'); await pg.fill('[data-pf=c]', '60'); await pg.fill('[data-pf=f]', '18'); await pg.fill('[data-pf=srv]', '45'); await pg.click('[data-a=pfal][data-v=gl]');
  await pg.click('[data-a=pfsave]');
  ok((await txt(pg)).includes('Hausmarke Granola') && await T(pg, () => U.it.u === 'srv' && Math.round(eV(U.it).k) === 203), 'Eigenes Produkt gespeichert, Portion 45 g = 203 kcal');
  await pg.click('text=Hinzufügen');
  await pg.click('[data-a=fadd][data-v=l]'); await pg.fill('[data-fq]', 'granola');
  ok((await pg.textContent('#flist')).includes('Hausmarke Granola'), 'Eigenes Produkt in der Suche');
  // ohne Netz
  net.off = 0;
  await pg.click('text=Barcode scannen'); await pg.fill('#scn', '4022222222225'); await pg.click('[data-a=scnum]');
  await pg.waitForFunction(() => U.fv === 'prod', null, { timeout: 15000 }).catch(() => { });
  ok((await txt(pg)).includes('Keine Verbindung'), 'Ohne Netz: Hinweis und Formular');
  net.off = 1;
  // Foto vom Barcode
  await pg.click('[data-a=fv][data-v=add]'); await pg.click('text=Barcode scannen');
  const png = await pg.evaluate(([bt, fn]) => eval(fn)(bt, 4).toDataURL('image/png').split(',')[1], [bits('400000000000'), drawFn]);
  await pg.setInputFiles('#scf', { name: 'bc.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') });
  await pg.waitForFunction(() => U.fv === 'item', null, { timeout: 15000 }).catch(() => { });
  ok((await txt(pg)).includes('Proteinbrot'), 'Foto vom Barcode wird gelesen');
  // Online-Suche
  await pg.click('[data-a=fv][data-v=add]'); await pg.fill('[data-fq]', 'proteinbrot'); await T(pg, () => { delete S.fd.prod['4000000000006']; fRefresh(); });
  await pg.click('text=Markenprodukte online suchen');
  await pg.waitForSelector('text=Produkte aus Open Food Facts');
  await pg.click('text=Produkte aus Open Food Facts >> xpath=.. >> [data-a=fpick]');
  ok((await txt(pg)).includes('Proteinbrot') && await T(pg, () => !!S.fd.prod['4000000000006']), 'Online-Suche: Produkt übernommen');
  // ---- Allergien und Vorlieben
  await T(pg, () => H.fv(''));
  await pg.click('text=Allergien und Vorlieben');
  await pg.click('[data-a=fal][data-v=gl]');
  await pg.fill('#fnoin', 'Pilze'); await pg.press('#fnoin', 'Enter');
  ok(await T(pg, () => S.fd.al.includes('gl') && S.fd.no.includes('Pilze')), 'Gluten und „Pilze“ gespeichert');
  await T(pg, () => { H.fadd('f'); }); await pg.fill('[data-fq]', 'haferflocken');
  ok((await pg.textContent('#flist')).includes('Gluten'), 'Suche zeigt Gluten-Hinweis');
  await pg.click('#flist [data-a=fpick] >> nth=0');
  ok((await txt(pg)).includes('Achtung: Gluten'), 'Lebensmittel zeigt Achtung: Gluten');
  await T(pg, () => H.fseg('rez')); t = await txt(pg);
  const hidden = await T(pg, () => RC.filter(r => rcConf(r).length).length);
  ok(!t.includes('Spaghetti Bolognese') && !t.includes('Gemüse-Omelett') && t.includes('Chili con Carne') && t.includes(`${hidden} Rezepte passen nicht`), `Gluten und Pilze: ${hidden} Rezepte ausgeblendet`);
  await pg.click('[data-a=fdiet][data-v=vegan]').catch(() => { });
  await T(pg, () => { S.fd.diet = 'vegan'; render(); }); t = await txt(pg);
  ok(!t.includes('Chili con Carne') && t.includes('Chili sin Carne'), 'Vegan: nur vegane Rezepte');
  await T(pg, () => { S.fd.diet = ''; S.fd.al = []; S.fd.no = []; render(); });
  // ---- Rezepte, Filter, Einkauf, Meal Prep
  const all = await T(pg, () => document.querySelectorAll('[data-a=ropen]').length);
  await pg.click('[data-a=rfil][data-v=s]');
  const snacks = await T(pg, () => document.querySelectorAll('[data-a=ropen]').length);
  await pg.click('[data-a=rfil][data-v=""]'); await pg.click('[data-a=ropt][data-v=prep]');
  const prep = await T(pg, () => document.querySelectorAll('[data-a=ropen]').length);
  ok(all === 47 && snacks > 3 && snacks < all && prep > 5 && prep < all, `Rezepte ${all}, Snacks ${snacks}, Meal Prep ${prep}`);
  ok(await T(pg, () => { const ids = [...document.querySelectorAll('[data-a=ropen]')].map(e => e.dataset.v), r = ids.map(id => rcScore(rcPer(RCI[id]))), lo = Math.min(...r), hi = Math.max(...r), s = ids.map((id, i) => (r[i] - lo) / (hi - lo) + 0.7 * rcMiScore(RCI[id])); return s.every((x, i) => !i || s[i - 1] >= x - 1e-9); }), 'Sortiert nach Ziel und Vitaminen');
  await pg.click('[data-a=ropen][data-v=chili]'); t = await txt(pg);
  ok(t.includes('Zutaten') && t.includes('So geht’s') && t.includes('pro Portion'), 'Rezept mit Zutaten, Schritten, Preis');
  for (let i = 0; i < 3; i++) await pg.click('[data-a=rpor][data-v="1"]');
  ok((await txt(pg)).includes('480 g'), '4 Portionen: 480 g Hack');
  await pg.click('text=Zutaten auf die Einkaufsliste');
  ok(await T(pg, () => S.fd.list.find(x => x.key === 'rhack').g === 480), 'Auf der Einkaufsliste: 480 g Hack');
  await pg.click('text=Zutaten auf die Einkaufsliste');
  ok(await T(pg, () => S.fd.list.filter(x => x.key === 'rhack').length === 1 && S.fd.list.find(x => x.key === 'rhack').g === 960), 'Gleiche Zutat wird zusammengefasst (960 g)');
  await pg.click('text=4 Portionen vorkochen');
  ok(await T(pg, () => S.fd.prep[0].left === 4) && (await txt(pg)).includes('im Vorrat'), 'Meal Prep: 4 Portionen im Vorrat');
  await pg.click('[data-a=reat][data-v=l]');
  ok(await T(pg, () => day().food.some(e => e.n === 'Chili con Carne' && e.m === 'l')), 'Rezept als Mittag eingetragen');
  await T(pg, () => H.fadd('d'));
  ok((await txt(pg)).includes('Aus dem Vorrat'), 'Vorrat beim Eintragen');
  await pg.click('text=Aus dem Vorrat (Meal Prep) >> xpath=.. >> [data-a=fpick]'); await pg.click('text=Hinzufügen');
  ok(await T(pg, () => S.fd.prep[0].left === 3), 'Vorrat: noch 3 Portionen');
  await T(pg, () => H.fseg('rez'));
  ok((await txt(pg)).includes('Im Vorrat') && (await txt(pg)).includes('noch 3 Portionen'), 'Vorrat in den Rezepten');
  await pg.click('[data-a=ropen][data-v=oats]'); await pg.click('text=Rezept merken'); await T(pg, () => H.fv(''));
  await pg.click('[data-a=ropt][data-v=prep]'); await pg.click('[data-a=ropt][data-v=fav]');
  ok(await T(pg, () => document.querySelectorAll('[data-a=ropen]').length === 1), 'Filter Gemerkt');
  await pg.click('[data-a=ropt][data-v=fav]');
  // ---- Einkauf und Budget
  await T(pg, () => H.fseg('ein')); t = await txt(pg);
  ok(t.includes('Fleisch und Wurst') && t.includes('für Chili con Carne') && /ca. \d+ Stück/.test(t), 'Liste nach Bereichen, mit Rezept und Stückzahl');
  await pg.fill('#lin', 'Milch'); await pg.press('#lin', 'Enter');
  ok(await T(pg, () => S.fd.list.some(x => x.n === 'Milch' && x.cat === 'kue')), 'Eigener Artikel landet im Kühlregal');
  const id = await T(pg, () => S.fd.list.find(x => x.n === 'Milch').id);
  await pg.click(`[data-a=lck][data-v="${id}"]`); await pg.click('text=Erledigte entfernen');
  ok(await T(pg, () => !S.fd.list.some(x => x.n === 'Milch')), 'Abgehakt und entfernt');
  await pg.fill('[data-bud]', '80'); await pg.dispatchEvent('[data-bud]', 'change');
  await pg.fill('#spin', '34,90'); await pg.click('text=Einkauf speichern');
  t = await txt(pg);
  ok(t.includes('34,90 € von 80 €') && t.includes('Noch 45,10 € diese Woche'), 'Budget: 34,90 € von 80 €');
  await pg.fill('#spin', '50'); await pg.press('#spin', 'Enter');
  ok((await txt(pg)).includes('4,90 € über dem Budget'), 'Über dem Budget');
  await pg.click('[data-a=spdel][data-v="1"]');
  ok(await T(pg, () => S.fd.spent[wkKey()].length === 1), 'Einkauf gelöscht');
  // ---- Einstellungen
  await T(pg, () => H.tab('set')); t = await txt(pg);
  ok(t.includes('Allergien und Unverträglichkeiten') && t.includes('Kleine Tipps beim Essen'), 'Essen in den Einstellungen');
  await pg.click('[data-a=ftip]'); ok(await T(pg, () => S.fd.tips === 0), 'Tipps aus');
  // ---- Haut
  await T(pg, () => H.tab('skin')); t = await txt(pg);
  ok(t.includes('Meine Produkte') && t.includes('Morgens') && t.includes('Einkaufsliste') && t.includes('Haut analysieren'), 'Haut: Routine, Regal, Liste, Ausblick KI');
  await pg.click('[data-a=sv][data-v=add]'); await pg.click('text=Barcode scannen');
  await pg.fill('#scn', '4005800000004'); await pg.click('[data-a=scnum]');
  await pg.waitForFunction(() => U.sv === 'edit', null, { timeout: 5000 }).catch(() => { });
  t = await txt(pg);
  ok(await T(pg, () => U.sp.n === 'Nachtcreme Retinol' && U.sp.type === 'creme' && U.sp.pao === 12) && t.includes('Retinol') && t.includes('Niacinamid') && t.includes('Duftstoffe'), 'Barcode: Produkt aus Open Beauty Facts mit Wirkstoffen');
  await pg.click('[data-a=skwhen][data-v=am]');
  await pg.click('[data-a=sksave]');
  ok(await T(pg, () => S.sk.prod.length === 1 && S.sk.prod[0].pm && !S.sk.prod[0].am), 'Gespeichert, nur abends');
  // Toner mit Säure, von Hand
  await pg.click('[data-a=sv][data-v=add]'); await pg.click('text=Selbst eintragen');
  await pg.fill('[data-skp=n]', 'AHA Toner'); await pg.click('[data-a=skty][data-v=toner]'); await pg.fill('[data-skp=inci]', 'Aqua, Glycolic Acid, Glycerin');
  await pg.fill('[data-skp=open]', new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10)); await pg.dispatchEvent('[data-skp=open]', 'change');
  await pg.selectOption('[data-skp=pao]', '12'); await pg.waitForTimeout(80);
  ok((await txt(pg)).includes('abgelaufen'), 'Haltbarkeit: abgelaufen');
  await pg.click('[data-a=sksave]');
  await pg.click('[data-a=skt][data-v=pm]'); t = await txt(pg);
  ok(t.includes('AHA Toner') && t.indexOf('AHA Toner') < t.indexOf('Nachtcreme Retinol'), 'Abends: Toner vor der Creme');
  ok(t.includes('nicht am selben Abend') && t.includes('morgens Sonnenschutz'), 'Hinweise: Retinol + Säure, Sonnenschutz');
  await pg.click('[data-a=skck] >> nth=0');
  ok(await T(pg, () => day().skin.pm.length === 1) && (await txt(pg)).includes('Abends: 1 von 2'), 'Routine abhaken');
  // Suche
  await pg.click('[data-a=sv][data-v=add]'); await pg.fill('#skq', 'retinol'); await pg.click('[data-a=skfind]');
  await pg.waitForSelector('text=Aus Open Beauty Facts');
  ok((await txt(pg)).includes('Nachtcreme Retinol'), 'Haut-Suche online');
  // doppelter Barcode
  await pg.click('text=Barcode scannen'); await pg.fill('#scn', '4005800000004'); await pg.click('[data-a=scnum]');
  await pg.waitForFunction(() => U.sv === 'edit', null, { timeout: 5000 }).catch(() => { });
  ok((await txt(pg)).includes('schon in deinem Regal'), 'Schon vorhanden erkannt');
  await pg.click('[data-a=sv][data-v=""] >> nth=0').catch(() => T(pg, () => H.sv('')));
  await T(pg, () => H.sv(''));
  // Schalter "Leer" direkt in der Liste
  const pid = await T(pg, () => S.sk.prod[0].id);
  await pg.click(`[data-a=skleer][data-v="${pid}"]`);
  ok(await T(pg, () => S.sk.prod[0].gone === 1 && S.sk.list.some(x => x.n === 'Nachtcreme Retinol' && x.pid === S.sk.prod[0].id && !x.done)), 'Leer: auf der Einkaufsliste');
  t = await txt(pg);
  ok(t.includes('steht auf der Einkaufsliste') && t.includes('Leer: Nachtcreme Retinol') && !(await T(pg, () => skRoutine('pm').some(p => p.n === 'Nachtcreme Retinol'))), 'Leer: Hinweis, raus aus der Routine');
  await pg.click('[data-a=skundo]');
  ok(await T(pg, () => !S.sk.prod[0].gone && !S.sk.list.some(x => x.n === 'Nachtcreme Retinol')), 'Rückgängig');
  await pg.click(`[data-a=skleer][data-v="${pid}"]`);
  const li = await T(pg, () => S.sk.list.find(x => x.n === 'Nachtcreme Retinol').id);
  await pg.click(`[data-a=sklck][data-v="${li}"]`);
  ok(await T(pg, () => !S.sk.prod[0].gone && skRoutine('pm').some(p => p.n === 'Nachtcreme Retinol')), 'Gekauft abgehakt: wieder in der Routine');
  await pg.click(`[data-a=sklck][data-v="${li}"]`); await pg.click('[data-a=sklclr]').catch(() => {});
  await pg.click(`[data-a=skleer][data-v="${pid}"]`).catch(() => {});
  await pg.click(`[data-a=skedit][data-v="${pid}"]`); await pg.click('text=Wieder in Benutzung');
  ok(await T(pg, () => !S.sk.prod[0].gone && !S.sk.list.some(x => !x.done && x.n === 'Nachtcreme Retinol')), 'Wieder in Benutzung: von der Liste');
  await pg.click(`[data-a=skedit][data-v="${pid}"]`); await pg.click('text=Leer, auf die Einkaufsliste');
  ok(await T(pg, () => S.sk.prod[0].gone === 1 && S.sk.list.filter(x => !x.done && x.n === 'Nachtcreme Retinol').length === 1), 'Leer im Bearbeiten: einmal auf der Liste');
  ok((await txt(pg)).includes('Leer:'), 'Leere unten gelistet');
  await pg.fill('#skin', 'Sonnencreme LSF 50'); await pg.press('#skin', 'Enter');
  ok(await T(pg, () => S.sk.list.filter(x => !x.done).length === 2), 'Eigener Eintrag auf der Haut-Liste');
  await pg.click('[data-a=skedit] >> nth=0'); await pg.click('text=Produkt löschen');
  ok(await T(pg, () => S.sk.prod.length === 1), 'Produkt gelöscht');
  ok(!pg.errs.length, 'Haupttest: keine JS-Fehler ' + pg.errs.join(' | '));
  // ---- Layout, Tippflächen und alle Knöpfe
  for (const w of [320, 390]) {
    const q = await dev(b, {}, w);
    await setup(q);
    await T(q, () => { const d = day(); d.food = [Object.assign(refOnly(fdRef('banane')), { id: 'a', q: 1, u: 'stk', m: 'f' }), Object.assign(refOnly(fdRef('reis_g')), { id: 'b', q: 200, u: 'g', m: 'l' })]; lAdd('rhack', 'Rinderhackfleisch', 300, 'fle', 'Chili con Carne'); S.fd.budget = 60; S.sk.prod.push(Object.assign(clone(SKDEF), { id: 'p1', n: 'Creme mit langem Namen für die Nacht', inci: 'Retinol' })); save(); render(); });
    const views = { 'food ': () => H.fseg(''), 'food add': () => H.fadd('f'), 'food item': () => openItem(fdRef('banane')), 'food prod': () => H.fprodnew(), 'food quick': () => { H.fadd('d'); H.fv('quick'); }, 'food rez': () => H.fseg('rez'), 'food rezept': () => H.ropen('chili'), 'food ein': () => H.fseg('ein'), 'food set': () => H.fv('set'), 'food scan': () => H.fscan(), 'skin ': () => H.tab('skin'), 'skin add': () => H.sv('add'), 'skin edit': () => H.skedit('p1') };
    for (const [k, f] of Object.entries(views)) {
      await q.evaluate(`(${f.toString()})()`); await q.waitForTimeout(50);
      ok(!(await overflow(q)), `${w}px ${k}: kein Querscrollen`);
      const s = await q.evaluate(() => [...document.querySelectorAll('#app button,#app input,#app select,#app label.btn2')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.height < 40 || r.width < 40) && e.getAttribute('role') !== 'switch' && e.type !== 'file' && !e.classList.contains('lnk2') && !(e.classList.contains('btn3') && r.height >= 30); }).map(e => (e.textContent || e.id).trim().slice(0, 18)));
      ok(!s.length, `${w}px ${k}: Tippflächen ${s.join(', ')}`);
      if (w === 390) await q.screenshot({ path: SHOT + `f_${k.replace(' ', '_')}.png`, fullPage: true });
    }
    await T(q, () => H.fv(''));
    let n = 0;
    const scenes = { diary: () => { U.tab = 'food'; U.fseg = ''; U.fv = ''; }, add: () => { U.tab = 'food'; U.fv = 'add'; U.m = 'f'; }, item: () => { U.tab = 'food'; openItem(fdRef('ei')); }, rez: () => { U.tab = 'food'; U.fseg = 'rez'; U.fv = ''; }, rcp: () => { U.tab = 'food'; U.fv = 'r'; U.rid = 'linsencurry'; }, ein: () => { U.tab = 'food'; U.fseg = 'ein'; U.fv = ''; }, skin: () => { U.tab = 'skin'; U.sv = ''; }, skedit: () => { U.tab = 'skin'; U.sv = 'edit'; U.sp = clone(S.sk.prod[0]); } };
    for (const [k, f] of Object.entries(scenes)) {
      const cnt = await q.evaluate(`(${f.toString()})(), render(), document.querySelectorAll('#app [data-a]').length`);
      for (let i = 0; i < cnt; i++) {
        await q.evaluate(`(${f.toString()})(), render()`);
        const el = (await q.$$('#app [data-a]'))[i]; if (!el || !(await el.isVisible())) continue;
        const a = await el.getAttribute('data-a'); if (['skdel', 'fmealdel', 'fscan', 'skscan'].includes(a)) continue;
        await el.click({ timeout: 2000 }).catch(() => { }); n++;
      }
    }
    ok(n > 80, `${w}px: ${n} Knöpfe in Essen und Haut angeklickt`);
    ok(!q.errs.length, `${w}px: keine JS-Fehler ${q.errs.join(' | ')}`);
    await q.context().close();
  }
  // ---- Abgleich auf zweites Gerät
  {
    const A = await dev(b, { mock: 1 }), B2 = await dev(b, { mock: 1 });
    DB.users['f@x.de'] = { pw: 'geheim1', id: 'u-f' };
    for (const P of [A, B2]) await P.waitForFunction(() => window.__emit);
    await setup(A);
    await A.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'f@x.de', password: 'geheim1' }); });
    await A.waitForTimeout(800);
    await A.evaluate(() => { const d = day(); d.food = [Object.assign(refOnly(fdRef('skyr')), { id: 's1', q: 250, u: 'g', m: 'f' })]; S.fd.al = ['gl']; lAdd('ei', 'Ei', 330, 'kue', ''); S.sk.prod.push(Object.assign(clone(SKDEF), { id: 'p9', n: 'Sonnencreme', type: 'spf', am: 1, pm: 0 })); save(); });
    await A.waitForTimeout(2500);
    await B2.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'f@x.de', password: 'geheim1' }); });
    await B2.waitForTimeout(1500);
    ok(await B2.evaluate(() => tot(day()).k === 158 && S.fd.al.includes('gl') && S.fd.list.length === 1 && S.sk.prod[0].n === 'Sonnencreme'), 'Zweites Gerät: Essen, Allergien, Einkaufsliste, Haut übernommen');
    ok(!A.errs.length && !B2.errs.length, 'Abgleich: keine JS-Fehler ' + A.errs.concat(B2.errs).join(' | '));
  }
  await b.close();
  console.log(fails ? `\n${fails} Fehler` : '\nAlles bestanden'); process.exitCode = fails ? 1 : 0;
})();
