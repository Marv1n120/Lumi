// Fehleranalyse: alle Ansichten, alle Knöpfe, Layout, Abgleich mit Attrappe. node e2e/full.js
const { chromium } = require('playwright');
const { serve, DB, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
async function dev(b, opts = {}, w = 390) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block', acceptDownloads: true });
  await serve(ctx, opts);
  const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message));
  pg.on('console', m => m.type() === 'error' && !/mock\.test|ERR_FAILED/.test(m.text()) && pg.errs.push(m.text()));
  pg.on('dialog', d => { pg.lastDialog = d.message(); d[pg.dlg === false ? 'dismiss' : 'accept'](); });
  await pg.goto(URL); return pg;
}
async function onboard(pg, name = 'Marvin', sex = 'Herren') {
  await pg.click('text=Los geht’s');
  await pg.fill('[data-f=name]', name); await pg.click(`.chip:has-text("${sex}")`); await pg.click('[data-a=obn]');
  await pg.fill('[data-f=age]', '25'); await pg.fill('[data-f=h]', '180'); await pg.fill('[data-f=w]', '80'); await pg.click('[data-a=obn]');
  await pg.click('[data-a=obn]'); await pg.click('text=Abnehmen'); await pg.click('[data-a=obn]');
  await pg.click('text=Anfänger'); await pg.click('text=Im Studio'); await pg.click('[data-a=obn]');
  await pg.check('[data-a=consent]'); await pg.click('[data-a=obn]');
}
const overflow = pg => pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
const small = pg => pg.evaluate(() => [...document.querySelectorAll('#app button, nav button, #app input')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.height < 40 || r.width < 40) && e.type !== 'checkbox' && e.getAttribute('role') !== 'switch'; }).map(e => (e.textContent || e.dataset.a || e.dataset.f).trim().slice(0, 20)));
(async () => {
  const b = await chromium.launch();
  // ---- 1. Einführung, Layout, schmaler Bildschirm
  for (const w of [320, 390]) {
    const pg = await dev(b, {}, w);
    ok(!(await pg.isVisible('nav')), `${w}px: keine Leiste während der Einführung`);
    await pg.click('text=Los geht’s');
    for (let i = 1; i <= 6; i++) { ok(!(await overflow(pg)), `${w}px: Einführung Schritt ${i} ohne Querscrollen`); if (i === 1) { await pg.fill('[data-f=name]', 'Maximiliane-Sophie'); await pg.click('.chip:has-text("Damen")'); } if (i === 2) { await pg.fill('[data-f=age]', '30'); await pg.fill('[data-f=h]', '165'); await pg.fill('[data-f=w]', '60,5'); await pg.press('[data-f=w]', 'Enter'); if (await pg.isVisible('[data-f=w]')) await pg.click('[data-a=obn]'); continue; } if (i === 4) await pg.click('text=Muskeln aufbauen'); if (i === 5) { await pg.click('text=Profi'); await pg.click('text=Zu Hause'); await pg.click('.chip:has-text("6")'); } await pg.click('[data-a=obn]'); }
    ok(!(await overflow(pg)), `${w}px: Zusammenfassung ohne Querscrollen`);
    // Damen 30J 165 60,5: 605+1031.25-150-161=1325.25*1.375=1822.2+250=2072.2 -> 2070
    ok((await pg.textContent('#app')).includes('2.070 kcal'), `${w}px: Damenformel mit Komma-Gewicht (2.070 kcal)`);
    await pg.check('[data-a=consent]'); await pg.click('[data-a=obn]');
    for (const t of ['start', 'train', 'food', 'skin', 'set']) {
      await pg.evaluate(t => H.tab(t), t);
      ok(!(await overflow(pg)), `${w}px: Ansicht ${t} ohne Querscrollen`);
      const s = await small(pg); ok(!s.length, `${w}px: Ansicht ${t} Tippflächen groß genug ${s.join(', ')}`);
    }
    await pg.evaluate(() => H.tab('start'));
    await pg.screenshot({ path: `/tmp/claude-0/s/934083108126/scratchpad/lumi/w${w}.png`, fullPage: true });
    ok(!pg.errs.length, `${w}px: keine JS-Fehler ${pg.errs.join(' | ')}`);
    await pg.context().close();
  }
  // ---- 2. Alle Knöpfe in allen Ansichten
  {
    const pg = await dev(b); await onboard(pg);
    let n = 0;
    for (const t of ['start', 'train', 'food', 'skin', 'set']) {
      await pg.evaluate(t => H.tab(t), t);
      const cnt = await pg.$$eval('[data-a]', e => e.length);
      for (let i = 0; i < cnt; i++) {
        await pg.evaluate(t => { U.tab = t; render(); }, t);
        const els = await pg.$$('[data-a]'); const el = els[i]; if (!el) continue;
        const a = await el.getAttribute('data-a'); if (['dwipe', 'upd', 'dexp'].includes(a) || !(await el.isVisible())) continue;
        await el.click(); n++;
      }
    }
    ok(n > 40, `${n} Knöpfe angeklickt`);
    ok(!pg.errs.length, 'Knöpfe: keine JS-Fehler ' + pg.errs.join(' | '));
    // Einstellungen: ungültiges Gewicht
    await pg.evaluate(() => H.tab('set'));
    await pg.fill('[data-f=w]', '8'); await pg.waitForTimeout(700);
    ok(await pg.isVisible('.err'), 'Einstellungen: Hinweis bei Gewicht 8');
    ok((await pg.evaluate(() => document.activeElement && document.activeElement.dataset.f)) === 'w', 'Einstellungen: Feld behält Fokus beim Tippen');
    await pg.evaluate(() => H.tab('start'));
    const home = await pg.textContent('#app');
    ok(!/ 0 kcal/.test(home), 'Startseite bei ungültigem Profil zeigt nicht "0 kcal"');
    // Export
    await pg.evaluate(() => H.tab('set'));
    const [dl] = await Promise.all([pg.waitForEvent('download', { timeout: 3000 }).catch(() => null), pg.click('[data-a=dexp]')]);
    ok(dl && /lumi-meine-daten-\d{4}-\d\d-\d\d\.json/.test(dl.suggestedFilename()), 'Daten herunterladen');
    // Gerät leeren
    await pg.click('[data-a=dwipe]'); await pg.waitForTimeout(300);
    ok(await pg.isVisible('text=Los geht’s'), 'Gerät leeren: zurück zur Einführung');
    await pg.reload(); ok(await pg.isVisible('text=Los geht’s'), 'Gerät leeren: auch nach Neuladen leer');
    ok(!pg.errs.length, 'keine JS-Fehler ' + pg.errs.join(' | '));
    await pg.context().close();
  }
  // ---- 3. Konten und Abgleich
  {
    const A = await dev(b, { mock: 1 });
    ok(await A.isVisible('text=Ich habe schon ein Konto'), 'Einführung: Anmelden für bestehendes Konto möglich');
    await onboard(A);
    await A.evaluate(() => H.tab('set'));
    await A.fill('#em', 'm@x.de'); await A.fill('#pw', 'geheim12'); await A.press('#pw', 'Enter'); await A.waitForTimeout(200);
    ok((await A.textContent('#acct')).includes('Noch kein Konto'), 'Anmelden ohne Konto: Hinweis auf Neues Konto');
    await A.click('[data-a=amode][data-v=new]');
    ok(await A.inputValue('#em') === 'm@x.de' && await A.getAttribute('#pw', 'autocomplete') === 'new-password', 'Neues Konto: E-Mail bleibt, neues Passwort');
    await A.fill('#pw', 'kurz12'); await A.click('[data-a=signup]'); await A.waitForTimeout(100);
    ok((await A.textContent('#acct')).includes('mindestens 8'), 'Neues Konto: Passwort zu kurz');
    await A.fill('#pw', 'geheim12'); await A.press('#pw', 'Enter');
    await A.waitForTimeout(200); ok((await A.textContent('#acct')).includes('bestätige') && DB.users['m@x.de'], 'Konto anlegen per Eingabetaste: Bestätigungshinweis');
    ok(await A.isVisible('[data-a=login]'), 'Nach Konto anlegen: zurück zu Anmelden');
    await A.click('[data-a=amode][data-v=new]'); await A.fill('#pw', 'geheim12'); await A.click('[data-a=signup]'); await A.waitForTimeout(200);
    ok((await A.textContent('#acct')).includes('schon ein Konto') && await A.isVisible('[data-a=login]'), 'Neues Konto mit vorhandener E-Mail: Hinweis, Anmelden');
    await A.fill('#pw', 'falsch'); await A.click('[data-a=login]'); await A.waitForTimeout(200);
    ok((await A.textContent('#acct')).includes('stimmt nicht'), 'Falsches Passwort: deutscher Hinweis');
    await A.fill('#pw', 'geheim12'); await A.click('[data-a=login]'); await A.waitForTimeout(800);
    ok((await A.textContent('#acct')).includes('Angemeldet als'), 'Anmelden');
    ok(DB.rows.some(r => r.k === 'prof' && r.data.name === 'Marvin'), 'Profil in der Cloud');
    await A.evaluate(() => H.tab('start')); await A.click('[data-a=water][data-v="100"]'); await A.click('[data-a=water][data-v="100"]');
    await A.waitForTimeout(2200);
    const today = await A.evaluate(() => dkey());
    ok(DB.rows.find(r => r.k === 'd/' + today)?.data.ml === 200, 'Wasser in der Cloud (200 ml)');
    // Gerät B: frisch, Anmelden ohne Einführung
    const B = await dev(b, { mock: 1 });
    if (await B.isVisible('text=Ich habe schon ein Konto')) {
      await B.click('text=Ich habe schon ein Konto');
      await B.fill('#em', 'm@x.de'); await B.fill('#pw', 'geheim12'); await B.click('[data-a=login]'); await B.waitForTimeout(1000);
    }
    ok(await B.isVisible('nav') && (await B.textContent('h1')).includes('Marvin'), 'Gerät B: nach Anmelden direkt Startseite mit Profil');
    ok((await B.textContent('.water')).includes('200 ml'), 'Gerät B: Wasser übernommen');
    // Konflikt: B ändert, dann A ändert später -> A gewinnt überall
    await B.click('[data-a=water][data-v="100"]'); await B.waitForTimeout(2200);
    await A.evaluate(() => cSync()); await A.waitForTimeout(500);
    ok((await A.textContent('.water')).includes('300 ml'), 'Gerät A: Änderung von B angekommen');
    await A.click('[data-a=water][data-v="-100"]'); await A.waitForTimeout(300); await A.click('[data-a=water][data-v="-100"]'); await A.waitForTimeout(2200);
    await B.evaluate(() => cSync()); await B.waitForTimeout(500);
    ok((await B.textContent('.water')).includes('100 ml'), 'Gerät B: spätere Änderung von A gewinnt');
    // Gleichzeitig offline geändert: spätere gewinnt
    DB.offline = 1;
    await B.evaluate(() => { S.prof.name = 'Alt'; save(); }); await B.waitForTimeout(300);
    await A.waitForTimeout(50); await A.evaluate(() => { S.prof.name = 'Neu'; save(); }); await A.waitForTimeout(2000);
    DB.offline = 0;
    await A.evaluate(() => cSync()); await A.waitForTimeout(500); await B.evaluate(() => cSync()); await B.waitForTimeout(500);
    ok(await B.evaluate(() => S.prof.name) === 'Neu' && await A.evaluate(() => S.prof.name) === 'Neu', 'Offline-Konflikt: spätere Änderung gewinnt');
    // Fehler beim Abgleich
    DB.fail = 1; await A.evaluate(() => H.tab('set')); await A.click('[data-a=syncnow]'); await A.waitForTimeout(400);
    ok((await A.textContent('#acct')).includes('fehlgeschlagen'), 'Abgleich-Fehler wird angezeigt'); DB.fail = 0;
    // Kontowechsel
    DB.users['f@x.de'] = { pw: 'geheim2', id: 'u-9' };
    await A.click('[data-a=logout]'); await A.waitForTimeout(200);
    ok((await A.textContent('h1')).length > 0 && await A.evaluate(() => S.prof.name) === 'Neu', 'Abmelden: Daten bleiben');
    await A.fill('#em', 'f@x.de'); await A.fill('#pw', 'geheim2'); await A.click('[data-a=login]'); await A.waitForTimeout(800);
    ok(/anderen Kontos/.test(A.lastDialog || ''), 'Kontowechsel: Rückfrage');
    ok(await A.isVisible('text=Los geht’s') || await A.isVisible('text=Wer bist du'), 'Kontowechsel ohne Cloud-Daten: Einführung für neues Konto');
    ok(!DB.rows.some(r => r.user_id === 'u-9' && r.k === 'prof' && r.data.name === 'Neu'), 'Kontowechsel: alte Daten nicht ins neue Konto');
    // Passwort zurücksetzen auf frischem Gerät
    const C = await dev(b, { mock: 1 }); await C.waitForFunction(() => window.__emit);
    await C.evaluate(() => window.__emit('PASSWORD_RECOVERY', { user: { id: 'u-0', email: 'm@x.de' } })); await C.waitForTimeout(800);
    ok(await C.isVisible('#pw1'), 'Passwort-Link auf neuem Gerät: Feld für neues Passwort sichtbar');
    if (await C.isVisible('#pw1')) { await C.fill('#pw1', 'neu123'); await C.click('[data-a=newpw]'); await C.waitForTimeout(400); ok(DB.users['m@x.de'].pw === 'neu123', 'Neues Passwort gespeichert'); }
    for (const [n, p] of [['A', A], ['B', B], ['C', C]]) ok(!p.errs.length, `Gerät ${n}: keine JS-Fehler ${p.errs.join(' | ')}`);
  }
  await b.close();
  console.log(fails ? `\n${fails} Fehler` : '\nAlles bestanden'); process.exitCode = fails ? 1 : 0;
})();
