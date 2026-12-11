// Einstellungen als aufklappbare Liste, Ziel ändern, Sprünge aus Training/Essen, Datenschutzseite. node e2e/set.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
    await serve(ctx, { secReal: 1 }); const pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
    await pg.goto(URL); await pg.waitForFunction(() => { try { return !!S.fd; } catch { return false; } });
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '27', h: '182', w: '80', act: 1, goal: 'muscle', lvl: 'adv', place: 'gym', days: 3, consent: 1 }); U.tab = 'start'; render(); });
    await pg.click('[aria-label=Einstellungen]');
    const n = await pg.locator('.sech').count(), H = await pg.evaluate(() => document.querySelector('#app').scrollHeight);
    ok(n === 10 && await pg.locator('.secb').count() === 0, `${w}: ${n} Einträge, alle zu`);
    ok(H < 1100, `${w}: kurze Seite (${H} px)`);
    ok(/Muskeln aufbauen · [\d.]+ kcal/.test(await pg.locator('#sec-ziel').innerText()), `${w}: Ziel-Zeile zeigt Ziel und kcal`);
    await pg.screenshot({ path: SHOT + `set-${w}.png` });
    // Ziel ändern
    await pg.click('[data-a=sec][data-v=ziel]');
    ok(await pg.locator('#sec-ziel .secb').count() === 1 && await pg.locator('#sec-ziel [data-v="goal:gain"]').count() === 1, `${w}: Ziele offen mit Auswahl`);
    const k1 = await pg.evaluate(() => calc().kcal);
    await pg.click('#sec-ziel [data-v="goal:gain"]');
    const k2 = await pg.evaluate(() => ({ g: S.prof.goal, k: calc().kcal }));
    ok(k2.g === 'gain' && k2.k !== k1 && /Zunehmen/.test(await pg.locator('#sec-ziel .sech').innerText()) && await pg.locator('#sec-ziel .secb').count() === 1, `${w}: auf Zunehmen gestellt, bleibt offen`);
    await pg.fill('#sec-ziel [data-f=gw]', '85'); await pg.waitForTimeout(500);
    ok(await pg.evaluate(() => S.prof.gw === '85'), `${w}: Zielgewicht`);
    // nur ein Bereich offen
    await pg.click('[data-a=sec][data-v=prof]');
    ok(await pg.locator('.secb').count() === 1 && await pg.locator('#sec-prof .secb').count() === 1, `${w}: Profil offen, Ziele zu`);
    await pg.fill('#sec-prof [data-f=w]', '90'); await pg.waitForTimeout(600);
    ok(/[\d.]+ kcal/.test(await pg.locator('#sec-ziel .sech').innerText()) && await pg.evaluate(() => document.querySelector('#sec-ziel .sech').innerText.includes(de(calc().kcal))), `${w}: Ziel-Zeile rechnet live mit`);
    await pg.click('[data-a=sec][data-v=prof]'); ok(await pg.locator('.secb').count() === 0, `${w}: zuklappen`);
    for (const k of ['tr', 'fd', 'look', 'cy', 'hk', 'konto', 'daten']) { await pg.click(`[data-a=sec][data-v=${k}]`); ok(await pg.locator(`#sec-${k} .secb .card`).count() >= 1, `${w}: ${k} öffnet`); }
    // Sprünge
    await pg.evaluate(() => { U.tab = 'train'; U.tv = ''; render(); }); await pg.click('h1 ~ [data-a=setgo]');
    ok(await pg.evaluate(() => U.tab === 'set' && U.sec === 'tr') && await pg.locator('#sec-tr .secb').count() === 1, `${w}: Zahnrad im Training öffnet Training`);
    await pg.evaluate(() => { U.tab = 'food'; U.fv = ''; render(); }); await pg.click('h1 ~ [data-a=setgo]');
    ok(await pg.evaluate(() => U.sec === 'fd'), `${w}: Zahnrad bei Essen öffnet Essen`);
    await pg.evaluate(() => { U.tab = 'start'; render(); }); await pg.click('[aria-label=Einstellungen]');
    ok(await pg.locator('.secb').count() === 0, `${w}: von der Startseite alles zu`);
    // Datenschutz
    await pg.click('[data-a=legal]');
    const t = await pg.locator('#app').innerText();
    ok(/Gesundheitsdaten und Einwilligung/.test(t) && /Lingen/.test(t) && /armoire/.test(t) && /Open Food Facts/.test(t) && /Apple Health/.test(t), `${w}: Datenschutzseite vollständig, Impressum aus config`);
    ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w}: kein seitliches Scrollen`);
    await pg.click('[aria-label="Zurück"]'); ok(await pg.evaluate(() => U.tab === 'set'), `${w}: zurück zu Einstellungen`);
    // Daten-Darstellung
    await pg.click('[data-a=sec][data-v=look]'); await pg.click('[data-a=look][data-v=data]');
    ok(await pg.locator('#sec-look .secb').count() === 1 && /Daten/.test(await pg.locator('#sec-look .sech').innerText()), `${w}: Darstellung umgestellt, bleibt offen`);
    await pg.click('[data-a=sec][data-v=look]'); await pg.screenshot({ path: SHOT + `set-data-${w}.png` });
    ok(!errs.length, `${w}: keine JS-Fehler ${errs.join(' | ')}`);
    await ctx.close();
  }
  // Einführung: Datenschutz lesen und zurück
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
    await serve(ctx, { secReal: 1 }); const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(URL); await pg.waitForFunction(() => { try { return !!S.fd; } catch { return false; } });
    await pg.evaluate(() => { U.ob = 6; render(); });
    await pg.click('[data-a=legal]'); ok(/Datenschutz/.test(await pg.textContent('h1')), 'Einführung: Datenschutz lesbar');
    await pg.click('[aria-label="Zurück"]'); ok(await pg.locator('[data-a=consent]').count() === 1, 'Einführung: zurück bei der Einwilligung');
    ok(!errs.length, 'Einführung: keine JS-Fehler ' + errs.join(' | '));
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
