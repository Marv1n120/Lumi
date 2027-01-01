// Challenges: starten, Tag abhaken, Plus-Knöpfe, Timer, nachtragen, Kalender, Ende, XP. node e2e/ch.js
const { chromium } = require('playwright');
const { serve, URL } = require('./srv');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FEHL ') + m); if (!c) fails++; };
const SHOT = '/tmp/claude-0/s/934083108126/scratchpad/lumi/';
async function dev(b, w, when) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await ctx.clock.install({ time: new Date(when) });
  await serve(ctx, {}); const pg = await ctx.newPage(); pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.goto(URL); return pg;
}
const txt = pg => pg.locator('#app').innerText();
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 320]) {
    const pg = await dev(b, w, '2026-12-16T08:00:00');
    await pg.evaluate(() => { S.onb = 1; Object.assign(S.prof, { name: 'Marvin', sex: 'm', age: '27', h: '182', w: '80', act: 1, goal: 'muscle', lvl: 'adv', place: 'gym', days: 4, consent: 1 }); S.tr.chl = []; S.days = {}; S.hk = {}; U.tab = 'train'; U.tv = ''; save(); render(); });
    let t = await txt(pg);
    ok(/Challenges/.test(t) && await pg.locator('[data-a=tv][data-v=chn]').count() >= 1, `${w}: Karte Challenges im Training`);
    await pg.click('.btn2[data-a=tv][data-v=chn]');
    t = await txt(pg);
    ok(/Liegestütze/.test(t) && /Klimmzüge/.test(t) && /Plank/.test(t) && /Eigene Challenge/.test(t), `${w}: Auswahl`);
    await pg.screenshot({ path: SHOT + `ch_list_${w}.png`, fullPage: true });
    await pg.click('[data-a=chpick][data-v=push]');
    t = await txt(pg); ok(/Start am ersten Tag/.test(t) && /10/.test(t) && /Am letzten Tag: 39 Wdh\./.test(t), `${w}: Liegestütze Fortgeschritten 10 bis 39`);
    await pg.click('[data-a=chfv][data-v="a:-1"]'); t = await txt(pg); ok(/Am letzten Tag: 38 Wdh\./.test(t), `${w}: Start verringern`);
    await pg.click('[data-a=chgo]');
    t = await txt(pg); ok(/Tag 1 von 30/.test(t) && /9\s*Wdh\./.test(t), `${w}: gestartet, heute 9`);
    await pg.click('[data-a=chadd][data-v$="|5"]'); t = await txt(pg); ok(/5 von 9/.test(t), `${w}: +5`);
    await pg.click('[data-a=chok]'); t = await txt(pg); ok(/Geschafft für heute/.test(t), `${w}: Geschafft`);
    await pg.screenshot({ path: SHOT + `ch_det_${w}.png`, fullPage: true });
    // Zwei Tage später: Tag 3, gestern verpasst, nachtragen
    await pg.clock.setFixedTime(new Date('2026-12-18T08:00:00'));
    await pg.evaluate(() => { U.tab = 'start'; render(); });
    t = await txt(pg); ok(/Challenge · Tag 3 von 30/.test(t) && /Heute 11 Wdh\. Liegestütze/.test(t), `${w}: Startseite Tag 3, heute 11`);
    await pg.click('[data-a=chd][data-t="1"]');
    ok(await pg.locator('.chc.miss').count() === 1, `${w}: gestern verpasst markiert`);
    await pg.click('.chc.miss'); ok(await pg.locator('.chc.on').count() === 2 && await pg.locator('.chc.miss').count() === 0, `${w}: nachgetragen`);
    t = await txt(pg); ok(/2 \/ 30/.test(t), `${w}: 2 von 30`);
    // Plank mit Timer
    await pg.evaluate(() => { U.tv = 'chn'; U.chs = null; render(); });
    await pg.click('[data-a=chpick][data-v=plank]'); await pg.click('[data-a=chgo]');
    t = await txt(pg); ok(/40\s*Sek\./.test(t), `${w}: Plank 40 Sek.`);
    await pg.click('[data-a=chtim]'); await pg.clock.runFor(41000); await pg.waitForTimeout(100);
    t = await txt(pg); ok(/Geschafft für heute/.test(t), `${w}: Timer hakt ab`);
    // Eigene
    await pg.evaluate(() => { U.tv = 'chn'; U.chs = null; render(); });
    await pg.click('[data-a=chpick][data-v=own]'); await pg.click('[data-a=chgo]'); ok(/Namen/.test(await txt(pg)), `${w}: eigene ohne Namen: Hinweis`);
    await pg.fill('#chn', 'Rudern mit Band'); await pg.click('[data-a=chfv][data-v="d:-7"]'); await pg.click('[data-a=chgo]');
    t = await txt(pg); ok(/Rudern mit Band/.test(t) && /Tag 1 von 23/.test(t), `${w}: eigene gestartet, 23 Tage`);
    // XP
    const xp = await pg.evaluate(() => xpAll().W[kyMon(dkey())].ch); ok(xp === 30, `${w}: XP Challenges ${xp}`);
    // Schritte automatisch
    await pg.evaluate(() => { U.tv = 'chn'; U.chs = null; render(); });
    await pg.click('[data-a=chpick][data-v=steps]'); await pg.click('[data-a=chgo]');
    await pg.evaluate(() => { S.hk[dkey()] = { steps: '10500', t: 1 }; render(); });
    ok(/Geschafft für heute/.test(await txt(pg)), `${w}: Schritte über Health`);
    // Training-Startseite, Beenden
    await pg.evaluate(() => { U.tv = ''; render(); });
    ok(await pg.locator('.chr').count() === 4, `${w}: 4 laufende Challenges`);
    await pg.click('.chr >> nth=0'); await pg.click('[data-a=chend]');
    ok(await pg.locator('.chr').count() === 3 && await pg.locator('[data-a=tv][data-v=chh]').count() === 1, `${w}: beendet, Link Beendete`);
    await pg.click('[data-a=tv][data-v=chh]'); t = await txt(pg); ok(/Liegestütze/.test(t) && /2 von 30 Tagen/.test(t), `${w}: Beendete Liste`);
    // Ablauf nach 30 Tagen
    await pg.clock.setFixedTime(new Date('2027-01-20T08:00:00'));
    await pg.evaluate(() => { U.tv = ''; render(); });
    ok(await pg.locator('.chr').count() === 0, `${w}: nach Ablauf keine laufenden`);
    await pg.evaluate(() => { U.tab = 'lv'; render(); }); ok(/Challenges/.test(await txt(pg)), `${w}: Level-Ansicht nennt Challenges`);
    ok(await pg.evaluate(() => !isNaN(xpAll().tot)), `${w}: XP gültig`);
    ok(pg.errs.length === 0, `${w}: keine JS-Fehler (${pg.errs.join(' | ')})`);
    await pg.context().close();
  }
  await b.close();
  console.log(fails ? `\n${fails} Fehler` : '\nAlles bestanden'); process.exitCode = fails ? 1 : 0;
})();
