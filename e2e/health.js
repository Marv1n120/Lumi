// Apple Health über den Kurzbefehl: Einsetzen, Text von Hand, Startseite, Gewicht, Anleitung, Schlüssel, automatischer Weg über das Konto. node e2e/health.js
const { chromium } = require('playwright');
const { serve, healthPush, DB, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
async function dev(b, w = 390, mock = 0) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
  await serve(ctx, { mock });
  const pg = await ctx.newPage(); pg.errs = [];
  // Testseite ist http: Zwischenablage nachbauen (auf dem iPhone gibt es sie über https)
  await pg.addInitScript(() => { let c = ''; Object.defineProperty(navigator, 'clipboard', { value: { readText: async () => { if (window.__clipDeny) throw new Error('NotAllowed'); return c; }, writeText: async t => { c = String(t); } }, configurable: true }); });
  pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.goto(URL); return pg;
}
const prof = pg => pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Test', sex: 'm', age: '28', h: '182', w: '82', act: 1, goal: 'lose', lvl: 'beg', place: 'gym', days: 3, consent: 1 }); S.hk = {}; S.set.hk = 0; S.days = {}; U.tab = 'start'; render(); });
const clip = (pg, t) => pg.evaluate(t => navigator.clipboard.writeText(t), t);
(async () => {
  const b = await chromium.launch();
  // Parser
  {
    const pg = await dev(b);
    const r = await pg.evaluate(() => [
      hkParse('lumi;d=2026-12-11;steps=8.123;kcal=1.432,5;km=5,23;kg=80,4'),
      hkParse('lumi;d=2026-12-11;steps=8123;kcal=432.5;km=5.234;kg=80.4 kg'),
      hkParse('lumi;d=2026-12-11;steps=;kcal=;km=;kg='),
      hkParse('Hallo Welt'),
      hkParse('lumi;steps=12 345 Schritte;kcal=0'),
      hkParse('lumi;d=2026-12-11;steps=8123;kg=999')
    ]);
    ok(r[0].steps === 8123 && r[0].kcal === 1432.5 && r[0].km === 5.23 && r[0].kg === 80.4, 'Deutsche Zahlen ' + JSON.stringify(r[0]));
    ok(r[1].steps === 8123 && r[1].kcal === 432.5 && r[1].km === 5.23 && r[1].kg === 80.4, 'Punkt und Einheiten ' + JSON.stringify(r[1]));
    ok(r[2] === null && r[3] === null, 'leere Werte und fremder Text');
    ok(r[4].steps === 12345 && r[4].kcal === 0, 'Leerzeichen und Null');
    ok(r[5].steps === 8123 && r[5].kg === undefined, 'unmögliches Gewicht ignoriert');
    await pg.context().close();
  }
  for (const w of [390, 320]) {
    const pg = await dev(b, w); await prof(pg);
    let t = await pg.textContent('#app');
    ok(t.includes('Mit Apple Health verbinden') && t.includes('Verbinden'), `${w}: Startseite bietet Verbinden`);
    await pg.click('[data-a=hkgo]');
    t = await pg.textContent('#app');
    ok(t.includes('Kurzbefehl bauen') && t.includes('Health-Stichproben suchen') && t.includes('Health-Aktion nicht gefunden') && t.includes('lumi;steps=') && t.includes('Mehr Werte') && t.includes('Konto › Anmelden') && !(await pg.locator('[data-a=hktok]').count()), `${w}: Anleitung vollständig, ohne Konto Hinweis auf Konten`);
    ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), `${w}: Anleitung ohne Überlauf`);
    await pg.screenshot({ path: SHOT + `h_guide${w}.png`, fullPage: true });
    // Zugriff verweigert
    await pg.evaluate(() => { window.__clipDeny = 1; }); await pg.click('.card [data-a=hkpaste]');
    ok((await pg.textContent('#app')).includes('nicht lesen'), `${w}: verweigerte Zwischenablage gemeldet`);
    await pg.evaluate(() => { window.__clipDeny = 0; });
    // Zwischenablage fremd
    await clip(pg, 'irgendwas');
    await pg.click('.card [data-a=hkpaste]');
    ok((await pg.textContent('#app')).includes('keine Werte vom Kurzbefehl'), `${w}: fremde Zwischenablage gemeldet`);
    // richtig
    const today = await pg.evaluate(() => dkey()), y = await pg.evaluate(() => shiftK(dkey(), -1));
    await clip(pg, `lumi;d=${today};steps=8123;kcal=432,5;km=5,23;kg=80,4`);
    await pg.click('.card [data-a=hkpaste]');
    ok((await pg.textContent('#app')).includes('Übernommen: 8.123 Schritte'), `${w}: eingesetzt`);
    ok(await pg.evaluate(() => S.prof.w === '80,4' && S.set.hk === 1), `${w}: Gewicht ins Profil übernommen`);
    // Startseite
    await pg.evaluate(() => H.tab('start'));
    t = await pg.textContent('#app');
    ok(t.includes('8.123') && t.includes('433 kcal aktiv') && t.includes('5,2 km') && t.includes('Einsetzen'), `${w}: Startseite zeigt Health-Werte`);
    const goal = await pg.evaluate(() => calc().kcal);
    ok(!t.includes(String(goal + 433)), `${w}: aktive Kalorien nicht doppelt im Ziel`);
    await pg.screenshot({ path: SHOT + `h_home${w}.png`, fullPage: true });
    // später am Tag, Einsetzen auf der Startseite
    await clip(pg, `lumi;d=${today};steps=10.050;kcal=610;km=7,1`);
    await pg.click('.tile [data-a=hkpaste]');
    t = await pg.textContent('#app'); ok(t.includes('10.050') && t.includes('610 kcal aktiv') && await pg.evaluate(() => S.hk[dkey()].kg === 80.4), `${w}: neuer Stand, Gewicht bleibt`);
    // älteres Gewicht überschreibt neueres nicht
    await clip(pg, `lumi;d=${y};steps=7000;kg=83`);
    await pg.click('.tile [data-a=hkpaste]');
    ok(await pg.evaluate(() => S.prof.w === '80,4' && S.hk[shiftK(dkey(), -1)].steps === 7000), `${w}: gestern nachgetragen, Gewicht bleibt aktuell`);
    // zu alt / Zukunft
    await clip(pg, 'lumi;d=2020-01-01;steps=1');
    await pg.click('.tile [data-a=hkpaste]');
    ok(await pg.evaluate(() => !S.hk['2020-01-01'] && U.tab === 'hk'), `${w}: zu altes Datum abgelehnt`);
    // von Hand
    await pg.fill('#hkt', `lumi;d=${today};steps=11000`); await pg.click('[data-a=hkman]');
    ok(await pg.evaluate(() => S.hk[dkey()].steps === 11000 && S.hk[dkey()].kcal === 610), `${w}: Text von Hand`);
    await pg.fill('#hkt', 'quatsch'); await pg.click('[data-a=hkman]');
    ok((await pg.textContent('#app')).includes('beginnt mit'), `${w}: falscher Text gemeldet`);
    // Zurück führt zur vorherigen Ansicht
    await pg.click('[data-a=tab][aria-label=Zurück]');
    ok(await pg.evaluate(() => U.tab === 'start'), `${w}: Zurück zur Startseite`);
    // Einstellungen
    await pg.evaluate(() => H.tab('set'));
    ok((await pg.textContent('#app')).includes('Anleitung und Einstellungen'), `${w}: Karte in den Einstellungen`);
    // Neustart
    await pg.waitForTimeout(300); await pg.reload(); await pg.waitForFunction(() => { try { return !!S.hk; } catch (e) { return false; } });
    ok(await pg.evaluate(() => S.hk[dkey()].steps === 11000), `${w}: bleibt nach Neustart`);
    ok(!pg.errs.length, `${w}: keine JS-Fehler ${pg.errs.join(' | ')}`);
    await pg.context().close();
  }
  // Automatisch über das Konto, zwei Geräte
  {
    const A = await dev(b, 390, 1), B2 = await dev(b, 390, 1);
    DB.users['h@x.de'] = { pw: 'geheim1', id: 'u-h' };
    for (const P of [A, B2]) { await P.waitForFunction(() => window.__emit); await prof(P); }
    await A.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'h@x.de', password: 'geheim1' }); });
    await A.waitForTimeout(800);
    await A.evaluate(() => H.hkgo());
    await A.click('[data-a=hktok]'); await A.waitForTimeout(300);
    let t = await A.textContent('#app');
    const tok = await A.evaluate(() => U.hktok);
    ok(tok && t.includes(tok) && t.includes('http://mock.test/rest/v1/rpc/health_push') && t.includes('Inhalte von URL abrufen'), 'Schlüssel und Adresse angezeigt');
    await A.screenshot({ path: SHOT + 'h_auto.png', fullPage: true });
    await A.click('[data-a=hkcp][data-v=hk3]');
    ok(await A.evaluate(() => navigator.clipboard.readText()) === tok, 'Schlüssel kopiert');
    const today = await A.evaluate(() => dkey());
    ok(healthPush(tok, today, { steps: '9.876', kcal: '512,3', km: '6,4', kg: '79,9' }), 'Server nimmt Werte an');
    ok(!healthPush('falsch', today, { steps: '1' }), 'falscher Schlüssel abgelehnt');
    await A.evaluate(() => cSync()); await A.waitForTimeout(800);
    await A.evaluate(() => H.tab('start')); t = await A.textContent('#app');
    ok(t.includes('9.876') && t.includes('512 kcal aktiv') && await A.evaluate(() => S.prof.w === '79,9'), 'Gerät A: automatisch übernommen, Gewicht aktualisiert');
    await B2.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'h@x.de', password: 'geheim1' }); }); await B2.waitForTimeout(1200);
    ok(await B2.evaluate(() => hkOf(dkey()).steps === 9876), 'Gerät B: auch da');
    // Einsetzen auf A nach automatischem Wert, dann Abgleich: kein Löschen
    await A.evaluate(t => navigator.clipboard.writeText(t), `lumi;d=${today};steps=12000`);
    await A.click('.tile [data-a=hkpaste]'); await A.waitForTimeout(2200);
    ok(DB.rows.find(r => r.k === 'h/' + today && !r.deleted).data.steps === 12000, 'Einsetzen wird abgeglichen');
    // neuer Schlüssel macht alten ungültig
    await A.evaluate(() => H.hkgo()); await A.click('[data-a=hktok]'); await A.waitForTimeout(300);
    ok(!healthPush(tok, today, { steps: '1' }) && await A.evaluate(() => U.hktok) !== tok, 'neuer Schlüssel, alter ungültig');
    ok(!A.errs.length && !B2.errs.length, 'Konto: keine JS-Fehler ' + A.errs.concat(B2.errs).join(' | '));
  }
  await b.close();
  console.log(fails ? `${fails} Fehler` : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
