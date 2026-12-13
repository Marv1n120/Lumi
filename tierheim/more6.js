/* ---------- Nachtwache: passives Reptil (Schatzsucher), Kennzeichnung passiver Tiere ---------- */
TWD.rab.pas=1;TWD.hed.pas=1;
TWD.rep={c:40,r:40,d:'Sonnt sich am Rand und findet Schätze: bringt Taler fürs Tierheim. Mit Ausbau lähmt sein Blick die Gegner in der Nähe',
ro:'Schatzsucher',pas:1,hit:'greift nicht an, wirkt auf alle in der Nähe',gut:'Taler verdienen, Gegner an engen Stellen bremsen',schw:'macht ohne Gift-Ausbau keinen Schaden',
p:[['Schatzsuche',[['Glänzende Steine','50 % mehr Taler'],['Schatzkarte','Doppelt so viele Taler'],['Goldader','Dreifach, plus 15 Taler nach jeder Welle']]],['Blick',[['Starrer Blick','Gegner in der Nähe 15 % langsamer'],['Hypnose','30 % langsamer, mehr Reichweite, auch Vögel'],['Giftblick','Gegner in der Nähe verlieren laufend Leben']]]]};
TWD.rep.ab=['Häutung','Sofort 25 Taler fürs Tierheim',30];TWD.rep.br=[['Schatzsuche','mehr Taler'],['Blick','bremst Gegner']];
ABL.rep=[['Häutung','Sofort 25 Taler fürs Tierheim',30],['Tarnblick','Alle Gegner 4 Sekunden halb so schnell',28],['Goldregen','40 Taler und 30 Leckerli',36]];
ELN.rep=['',''];
TEAM.push({id:-6,sp:'rep',name:'Gustav',c:Object.keys(COATS.rep).find(c=>!COATS.rep[c].x&&COATS.rep[c].r==='g')||'gecko',trust:40,tr:[],team:1});
function repTd(t,dt){if(!N||N.st!=='run')return;const s=tst(t),lf=1+.05*((t.xl||1)-1);t.gt=(t.gt||0)+dt;
if(s.aura)N.en.forEach(e=>{if(ENM[e.t].air&&!s.auraAir)return;const[p,q]=epos(e);if(Math.hypot(p-t.x,q-t.y)>s.r)return;e.slow=Math.max(e.slow||0,.3);e.sf=Math.min(e.sf||1,1-s.aura);if(s.pois){CUR=t;hit(e,1.4*dt*lf,1);CUR=null}});
if(t.gt>=8){t.gt=0;const v=Math.max(1,Math.round(s.tal*lf));G.taler+=v;N.earn.t+=v;N.ef.push({k:'txt',x:t.x,y:t.y-22,s:'+'+v+' T',c:'#ffe27a',t:0,d:1.1});t.atk=.3;xpGain(t,1)}}
const _useAbR=useAb;useAb=function(t){if(t.sp!=='rep')return _useAbR(t);if(!abOn(t))return;const Q=abl(t),i=abTier(t);if(t.ab<Q[2])return;t.ab=0;const p=abPow(t);
if(i===0){const v=Math.round(25*p);G.taler+=v;N.earn.t+=v;N.ef.push({k:'txt',x:t.x,y:t.y-26,s:'+'+v+' T',c:'#ffe27a',t:0,d:1.4})}
if(i===1){N.en.forEach(e=>{e.slow=4*Math.min(1.5,p);e.sf=Math.min(e.sf||1,.5)});N.ef.push({k:'ring',x:t.x,y:t.y-8,r:120,t:0,d:.8})}
if(i===2){const v=Math.round(40*p);G.taler+=v;N.earn.t+=v;N.lk+=30;N.ef.push({k:'txt',x:t.x,y:t.y-26,s:'+'+v+' T',c:'#ffe27a',t:0,d:1.4});N.ef.push({k:'car',x:t.x,y:t.y-10,t:0,d:1})}
tray()};
const _tbookR=DLG.tbook;DLG.tbook=sp=>{const h=_tbookR(sp),B=TWD[TWD[sp]?sp:'cat'];return B.pas?h.replace('<p><b>Trifft:</b>','<p class="msg">Passiv: arbeitet von selbst, ohne zu zielen. Setz es früh, dann lohnt es sich am meisten.</p><p><b>Trifft:</b>'):h};

/* ---------- Kurze Anleitung beim ersten Start ---------- */
const HOW=[
{h:'Dein Ziel',t:`<p>Tante Hilde hat dir ihr kleines Tierheim vererbt. Kümmere dich um die Tiere, bis sie dir vertrauen, und finde für jedes ein gutes Zuhause.</p><p>Mit jeder Vermittlung steigt dein Tierheim eine Stufe höher. Später eröffnest du weitere Tierheime am Strand und in der Stadt.</p>`},
{h:'Was du machen kannst',t:`<ul class="how"><li><b>Tiere versorgen:</b> füttern, streicheln, spielen. So wächst das Vertrauen.</li><li><b>Vermitteln:</b> Am Tor warten Familien. Passt ein Tier, bringt das Taler und einen guten Ruf.</li><li><b>Post:</b> Im Briefkasten am Tor liegen Rechnungen, Aufträge und Einladungen.</li><li><b>Nachtwache:</b> Mit deinen Tieren die Waschbärenbande abwehren. Jedes Tier hat eine Aufgabe, das Tierbuch erklärt sie.</li><li><b>Ausbauen:</b> Unter ··· findest du Bauen und Deko, ab Stufe 4 kommt die Einladung zur Hundeshow.</li></ul>`},
{h:'Zurück zu Lumi',t:()=>window.parent!==window?`<p>Oben rechts ist der Knopf <b>Lumi</b>. Damit kommst du jederzeit zurück zu Lumi. Dein Spiel wird automatisch gespeichert.</p><p>Was du in Lumi schaffst, zum Beispiel Training oder genug Wasser, bringt dir hier Boni per Post.</p>`:`<p>Wenn du das Spiel aus Lumi heraus öffnest, ist oben rechts der Knopf <b>Lumi</b>. Damit kommst du jederzeit zurück. Dein Spiel wird automatisch gespeichert.</p><p>Was du in Lumi schaffst, bringt dir hier Boni per Post.</p>`}];
DLG.howto=v=>{const i=Math.max(0,Math.min(HOW.length-1,Number(v)||0)),s=HOW[i];howHl(i===2);
return`<p class="mut">Kurze Anleitung · ${i+1} von ${HOW.length}</p><h2>${s.h}</h2>${typeof s.t==='function'?s.t():s.t}${i===HOW.length-1?'<p class="mut">Diese Anleitung findest du jederzeit unter ··· im Menü.</p>':''}
<div class="btns">${i?`<button class="px alt" data-a="howgo" data-v="${i-1}">Zurück</button>`:''}${i<HOW.length-1?`<button class="px grn" data-a="howgo" data-v="${i+1}">Weiter</button>`:'<button class="px grn" data-a="dclose">Los geht’s</button>'}</div>`};
function howHl(on){const b=$('#hb [data-a=thback]');if(b)b.classList.toggle('hlb',!!on)}
H.howgo=v=>{D.v=Number(v);renderD()};H.howto=()=>{G.howto=1;save();openD('howto',0)};
const _closeHow=closeD;closeD=function(){const was=D&&D.k;_closeHow();if(was==='howto')howHl(false);setTimeout(()=>{if(!D&&G.pl&&!G.howto&&scene!=="td"&&!window.__oldStart){G.howto=1;save();openD('howto',0)}},200)};
setTimeout(()=>{if(!D&&G.pl&&!G.howto&&scene!=="td"&&!window.__oldStart){G.howto=1;save();openD('howto',0)}},1500);
const _menuHow=DLG.menu;DLG.menu=v=>_menuHow(v).replace('<button class="px" data-a="char">','<button class="px" data-a="howto">Spielanleitung</button><button class="px" data-a="char">');

(()=>{const st=document.createElement('style');st.textContent=`.how{margin:6px 0;padding-left:18px}.how li{margin:4px 0}
#hb .hlb{outline:3px solid #f2c94c;animation:hlb 1s ease-in-out infinite}@keyframes hlb{50%{outline-color:#fff4c8;transform:scale(1.08)}}
.xlt{display:inline-block;font-size:11px;padding:0 4px;border-radius:6px;background:#3a2a1a;color:#f6ead2}.xlt.mx{background:linear-gradient(90deg,#b8860b,#f2c94c,#b8860b);color:#3a2a10;font-weight:700}`;document.head.appendChild(st)})();
