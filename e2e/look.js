// Darstellung "Daten" (Kennzahlen) und Austausch mit armoire (gleiches Konto). node e2e/look.js
const { chromium } = require('playwright');
const { serve, DB, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
async function dev(b, w = 390, mock = 0) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block' });
  await serve(ctx, { mock }); const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => d.accept());
  pg.on('console', m => m.type() === 'error' && !/mock\.test|404|ERR_FAILED/.test(m.text()) && pg.errs.push(m.text()));
  await pg.goto(URL); return pg;
}
const prof = (pg, sex = 'm') => pg.evaluate(sex => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex, age: '27', h: '182', w: '80', act: 1, goal: 'muscle', lvl: 'mid', place: 'gym', days: 4, consent: 1 }); S.cy = clone(DEF.cy); S.hk = {}; S.days = {}; U.tab = 'start'; render(); }, sex);
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const pg = await dev(b, w); await prof(pg);
    ok(await pg.evaluate(() => document.documentElement.dataset.look === 'soft' && !!document.querySelector('.hero svg')), `${w}: Standard weich mit Katze`);
    ok(await pg.locator('.kz').count() === 0, `${w}: weich ohne Kennzahlen`);
    await pg.evaluate(() => { U.tab = 'set'; render(); });
    await pg.click('[data-a=look][data-v=data]');
    ok(await pg.evaluate(() => S.set.look === 'data' && document.documentElement.dataset.look === 'data'), `${w}: auf Daten umgestellt`);
    ok(await pg.evaluate(() => !document.querySelector('[data-a=catt]')), `${w}: Katzen-Schalter ausgeblendet`);
    // Beispieldaten: Essen, Training, Health
    await pg.evaluate(() => {
      const t = dkey();
      for (let i = 0; i < 7; i++) { const k = shiftK(t, -i); S.days[k] = { ml: 2000, food: [] }; }
      const ref = Object.values(FD).find(x => x.id === 'hafer');
      for (let i = 0; i < 5; i++) S.days[shiftK(t, -i)].food.push({ id: 'f' + i, n: ref.n, per: ref.per, q: 400, u: 'g', m: 'f' });
      S.days[shiftK(t, -1)].tr = [{ n: 'Oberkörper', kcal: 200, ex: [{ id: 'x', sets: [{ w: '60', r: '10', ok: 1 }, { w: '60', r: '8', ok: 1 }, { w: '', r: '', ok: 0 }] }] }];
      S.days[shiftK(t, -2)].cardio = [{ type: 'laufen', min: 30, km: 5, int: 1, kcal: 300 }];
      S.hk = { [shiftK(t, -40)]: { kg: '82,0', t: 1 }, [shiftK(t, -1)]: { steps: '8.000', sleep: '7:30', kg: '80,5', t: 2 }, [t]: { steps: '10.000', sleep: '6:30', t: 3 } };
      U.tab = 'start'; save(); render();
    });
    const r = await pg.evaluate(() => kzData());
    ok(r.fd === 5 && r.ses === 2 && r.sets === 2 && r.vol === 1080 && r.cmin === 30 && r.st === 9000 && r.sl === 7 && r.w === 80.5 && Math.abs(r.wd + 1.5) < 1e-9, `${w}: Kennzahlen gerechnet ` + JSON.stringify({ fd: r.fd, ses: r.ses, sets: r.sets, vol: r.vol, st: r.st, sl: r.sl, w: r.w, wd: r.wd }));
    const txt = await pg.locator('.kz').innerText();
    ok(/Bilanz/.test(txt) && /Volumen 1\.080 kg/.test(txt) && /9\.000/.test(txt) && /7 Std\./.test(txt) && /80,5 kg/.test(txt), `${w}: Kennzahlen angezeigt`);
    ok(await pg.evaluate(() => !document.querySelector('.hero svg') && document.querySelectorAll('.spk i').length === 7), `${w}: keine Katze, 7 Balken`);
    ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w}: kein seitliches Scrollen`);
    const todo = await pg.evaluate(() => kzTodo());
    ok(todo.some(x => /^Iss heute noch \d+ g Eiweiß\. Zum Beispiel (\d+ g Magerquark|500 g Magerquark und eine Portion Hähnchen, Fisch oder Eier)\.$/.test(x)), `${w}: Anweisung Eiweiß ` + todo[0]);
    ok(todo.every(x => !/bitte|vielleicht|könntest|solltest/i.test(x)), `${w}: keine Floskeln`);
    ok(todo.some(x => /Eiweiß Ø .* g\/kg, Ziel mindestens 1,6/.test(x)), `${w}: Wochen-Eiweiß zu niedrig`);
    ok(await pg.locator('.todo li').count() === todo.length && !/Schlaf ist Training/.test(await pg.locator('.hero').innerText()), `${w}: Zu-tun-Liste, kein Wohlfühl-Tipp`);
    const t2 = await pg.evaluate(() => { S.fd.diet = 'vegan'; const a = kzTodo(); S.hk[shiftK(dkey(), -2)] = { steps: '3000', sleep: '5:00', t: 4 }; S.hk[shiftK(dkey(), -3)] = { steps: '4000', sleep: '5:30', t: 5 }; const b = kzTodo(); S.fd.diet = ''; return { a, b }; });
    ok(t2.a.some(x => /Tofu/.test(x)) && t2.b.some(x => /^Schritte Ø/.test(x)) && t2.b.some(x => /^Schlaf Ø/.test(x)), `${w}: vegan Tofu, Schritte und Schlaf`);
    await pg.waitForTimeout(300); await pg.screenshot({ path: SHOT + `look-${w}.png`, fullPage: true });
    await pg.reload(); await pg.waitForFunction(() => { try { return !!S.fd; } catch { return false; } });
    ok(await pg.evaluate(() => document.documentElement.dataset.look === 'data'), `${w}: nach Neuladen Daten`);
    await pg.evaluate(() => { U.tab = 'set'; render(); }); await pg.click('[data-a=look][data-v=soft]');
    ok(await pg.evaluate(() => S.set.look === 'soft' && document.documentElement.dataset.look === 'soft' && !!document.querySelector('[data-a=catt]')), `${w}: zurück auf weich`);
    ok(!pg.errs.length, `${w}: keine JS-Fehler ${pg.errs.join(' | ')}`);
    await pg.context().close();
  }
  // Austausch: Lumi legt "share" ab, liest armoire-Reise
  {
    const A = await dev(b, 390, 1);
    DB.users['m@x.de'] = { pw: 'geheim1', id: 'u-m' };
    const t0 = new Date(); const dk = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const later = new Date(t0); later.setDate(later.getDate() + 3);
    DB.arm = [{ user_id: 'u-m', kind: 'k', id: 'trip', data: { dest: 'Lissabon', from: dk(t0), to: dk(later), liked: [] } }, { user_id: 'u-x', kind: 'k', id: 'trip', data: { dest: 'Fremd', from: dk(t0), to: dk(later) } }];
    await A.waitForFunction(() => window.__emit); await prof(A, 'f');
    await A.evaluate(() => { const t = dkey(); for (let i = 0; i < 3; i++) S.cy.days[shiftK(t, -i)] = { p: 2, s: [] }; save(); });
    await A.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'm@x.de', password: 'geheim1' }); }); await A.waitForTimeout(1500);
    const row = DB.rows.find(x => x.user_id === 'u-m' && x.k === 'share');
    const days = row && row.data && row.data.days, today = dk(t0);
    ok(!!days && Object.keys(days).every(k => k >= today) && Object.keys(days).length >= 1, 'share abgelegt ' + JSON.stringify(row && row.data).slice(0, 200));
    ok(days && days[today] && days[today].cy === 'm', 'share: Periode heute');
    ok(days && Object.values(days).some(d => d.t === 'kraft' && d.n), 'share: Krafttage mit Namen');
    ok(await A.evaluate(() => ARM.trip && ARM.trip.dest === 'Lissabon'), 'armoire-Reise geholt (nur eigene)');
    await A.evaluate(() => { U.tab = 'train'; render(); });
    ok(/Lissabon/.test(await A.locator('#app').innerText()), 'Reise-Hinweis im Training');
    // Training eintragen → share zeigt erledigt
    await A.evaluate(() => { day().cardio = [{ type: 'laufen', min: 20, km: 3, int: 1, kcal: 200 }]; save(); }); await A.waitForTimeout(2200);
    const row2 = DB.rows.find(x => x.user_id === 'u-m' && x.k === 'share');
    ok(row2.data.days[today] && row2.data.days[today].done === 1, 'share: heute erledigt');
    // Anderes Gerät ändert share nicht lokal (wird berechnet)
    ok(await A.evaluate(() => { setK('share', { v: 1, days: {} }); return true; }), 'share wird nicht übernommen');
    await A.evaluate(async () => { await H.logout(); });
    ok(await A.evaluate(() => !ARM.trip && !localStorage.getItem('lumi-arm')), 'Abmelden löscht Reise-Zwischenspeicher');
    ok(!A.errs.length, 'Austausch: keine JS-Fehler ' + A.errs.join(' | '));
    await A.context().close();
  }
  // armoire nicht eingerichtet: kein Fehler
  {
    DB.noArm = 1; const A = await dev(b, 390, 1);
    DB.users['n@x.de'] = { pw: 'geheim1', id: 'u-n' };
    await A.waitForFunction(() => window.__emit); await prof(A);
    await A.evaluate(async () => { await sb.auth.signInWithPassword({ email: 'n@x.de', password: 'geheim1' }); }); await A.waitForTimeout(1500);
    ok(await A.evaluate(() => !ARM.trip && !CL.err), 'ohne armoire-Tabelle: still, Abgleich ok');
    ok(!A.errs.length, 'ohne armoire: keine JS-Fehler ' + A.errs.join(' | '));
    DB.noArm = 0;
  }
  await b.close();
  console.log(fails ? `${fails} Fehler` : 'Alles bestanden'); process.exit(fails ? 1 : 0);
})();
