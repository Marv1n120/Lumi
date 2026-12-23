// Verläufe und Mini-Tagebuch. node e2e/vl.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block', deviceScaleFactor: 2 });
    await ctx.clock.setFixedTime(new Date('2026-12-23T10:00:00'));
    await serve(ctx, {}); const pg = await ctx.newPage(); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); await pg.goto(URL);
    await pg.evaluate(() => {
      S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '27', h: '182', w: '82', act: 1, goal: 'lose', gw: '78', lvl: 'mid', place: 'gym', days: 3, consent: 1 });
      S.set.look = 'soft'; S.days = {}; S.hk = {}; const c = calc(), ref = Object.values(FD).find(x => x.id === 'hafer');
      for (let i = 0; i < 120; i++) { const k = shiftK(dkey(), -i); if (i % 5 === 3) continue;
        S.days[k] = { ml: 1500 + (i * 37) % 1500, food: [{ id: 'f' + i, n: ref.n, per: ref.per, q: Math.round((c.kcal - 300 + (i * 53) % 600) / ref.per.k * 100), u: 'g', m: 'f' }] };
        S.hk[k] = { steps: String(6000 + (i * 911) % 6000), sleep: (6 + (i % 4) * .5).toString().replace('.', ','), kg: (82 - (120 - i) * 0.03 + Math.sin(i) * .3).toFixed(1).replace('.', ','), t: 1 };
        if (i % 3 === 0) S.days[k].tr = [{ n: 'Push', ex: [{ id: 'bench', sets: [{ w: String(60 + (120 - i) * .2), r: '8' }, { w: String(60 + (120 - i) * .2), r: '6' }] }, { id: 'sq_bw', sets: [{ w: '', r: String(15 + (120 - i) / 10 | 0) }] }] }];
        if (i > 0 && i < 20) S.days[k].mj = { mo: 1 + i % 5, en: 1 + (i * 2) % 5, sl: 3 };
      }
      U.tab = 'start'; save(); render();
    });
    ok(await pg.locator('[data-a="vlgo"]').count() === 1, w + ': Link Verläufe auf der Startseite');
    ok(await pg.locator('.mjb').count() === 15, w + ': Mini-Tagebuch mit 15 Knöpfen');
    await pg.locator('[data-a="mj"][data-v="mo|4"]').click(); await pg.locator('[data-a="mj"][data-v="en|3"]').click();
    await pg.fill('#mjn', 'Gut geschlafen'); await pg.locator('[data-a="mj"][data-v="sl|5"]').click();
    ok(await pg.evaluate(() => { const j = day().mj; return j.mo === 4 && j.en === 3 && j.sl === 5 && j.n === 'Gut geschlafen'; }), w + ': Tagebuch gespeichert');
    if (w === 390) { await pg.addStyleTag({ content: '*{animation:none!important;transition:none!important}' }); await pg.evaluate(() => { day().mj = { mo: 4 }; render(); }); await pg.screenshot({ path: SHOT + 'mj1.png', fullPage: true }); await pg.evaluate(() => { day().mj = { mo: 4, en: 3, n: 'Gut geschlafen' }; render(); }); await pg.locator('[data-a="mj"][data-v="sl|5"]').click(); }
    await pg.locator('[data-a="mjok"]').click().catch(() => {});
    ok(await pg.locator('[data-a="mjed"]').count() === 1, w + ': Tagebuch zusammengeklappt');
    await pg.locator('[data-a="vlgo"]').click();
    ok(await pg.locator('h1', { hasText: 'Verläufe' }).count() === 1, w + ': Ansicht Verläufe');
    const svgs = await pg.locator('svg[role="img"]').count(); ok(svgs >= 8, w + ': ' + svgs + ' Diagramme');
    const ov = await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1 || [...document.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).map(e => e.tagName + '.' + e.className + ':' + (e.textContent||'').slice(0,30)).slice(0,4).join(' ; ')); ok(ov === true, w + ': kein Querscrollen ' + (ov === true ? '' : ov));
    if (w === 390) await pg.screenshot({ path: SHOT + 'vl1.png', fullPage: true });
    await pg.locator('[data-a="vlp"][data-v="kg|3"]').first().dispatchEvent('click');
    ok(/kg/.test(await pg.locator('.card').first().innerText()), w + ': Wert beim Tippen');
    await pg.locator('[data-a="vlr"][data-v="365"]').click(); ok(await pg.locator('svg[role="img"]').count() >= 8, w + ': 1 Jahr');
    await pg.locator('[data-a="vlex"]').nth(1).click(); ok(await pg.locator('[data-a="vlex"].on').count() === 1, w + ': Übung wechseln');
    if (w === 390) await pg.screenshot({ path: SHOT + 'vl2.png', fullPage: true });
    await pg.fill('#vlkg', '81,4'); await pg.locator('[data-a="vlkg"]').click();
    ok(await pg.evaluate(() => S.prof.w === '81,4' && day().kg === '81,4'), w + ': Gewicht eingetragen');
    await pg.fill('#vlkg', '9'); await pg.locator('[data-a="vlkg"]').click(); ok(/zwischen 25 und 400/.test(await pg.content()), w + ': falsches Gewicht abgelehnt');
    await pg.evaluate(() => { S.days = {}; S.hk = {}; render(); }); ok(/Noch keine Werte/.test(await pg.content()), w + ': leer ohne Fehler');
    await pg.evaluate(() => { U.tab = 'start'; render(); }); await pg.locator('[data-a="mjoff"]').click(); ok(await pg.locator('.mjb').count() === 0, w + ': Tagebuch ausblenden');
    await pg.evaluate(() => { U.tab = 'set'; U.sec = 'look'; render(); }); await pg.locator('[data-a="mjt"]').click(); ok(await pg.evaluate(() => mjOn()), w + ': in Einstellungen wieder an');
    ok(!pg.errs.length, w + ': keine JS-Fehler ' + pg.errs.join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(fails ? fails + ' Fehler' : 'Alles OK'); process.exit(fails ? 1 : 0);
})();
