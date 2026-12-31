'use strict';
/* Tierheim, zweite Erweiterung: Name, Zoom, Speichern, weniger Besucher, Alter, Krankheiten, Tierarzt, Tierfriedhof */

/* ---------- Pixelschrift ergänzen (Schild am Haus) ---------- */
Object.assign(FONT,{B:'110101110101110',C:'111100100100111',D:'110101101101110',F:'111100110100100',J:'001001001101111',K:'101101110101101',N:'110101101101101',O:'111101101101111',P:'111101111100100',Q:'111101101111001',S:'111100111001111',V:'101101101101010',W:'101101111111101',X:'101101010101101',Y:'101101010010010',Z:'111001010100111','Ä':'101010111101101','Ö':'101000111101111','Ü':'101000101101111',' ':'000000000000000','.':'000000000000010'});

/* ---------- Name des Tierheims ---------- */
const thName=()=>(G.thn||'').trim()||'Tierheim';
const _houseExt=houseExt;houseExt=function(x,X,Y){_houseExt(x,X,Y);const t=thName().toUpperCase().replace(/ß/g,'SS').slice(0,13),TOP=Y+50,w=Math.max(48,t.length*4+7);Rr(x,'#6e4022',X+72-w/2,TOP+3,w,11);Rr(x,'#c98a52',X+72-w/2+1,TOP+4,w-2,9);ptxt(x,t,Math.round(X+72-(t.length*4-1)/2),TOP+6,'#4a2a14')};
const _hud9=hud;hud=function(){_hud9();const e=$('#lvt');if(e)e.textContent=`${thName()} · Stufe ${lv(G.ans)}`};
DLG.thname=first=>`<h2>${first?'Wie soll dein Tierheim heißen?':'Tierheim benennen'}</h2><p class="mut">Der Name steht auf dem Schild über der Tür. Du kannst ihn später im Menü ändern.</p><div class="ren"><input id="thn" maxlength="13" placeholder="z. B. Pfotenglück" value="${esc(G.thn||'')}" aria-label="Name des Tierheims"></div>${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}<div class="btns"><button class="px grn" data-a="thnok">Speichern</button>${first?'<button class="px alt" data-a="dclose">Später</button>':''}</div>`;
H.thnok=()=>{const v=(($('#thn')||{}).value||'').trim().slice(0,13);if(!v){D.msg='Gib einen Namen ein.';return renderD()}G.thn=v;save();HB=null;hofBg();hud();closeD();toast(`Willkommen im ${v}.`)};
H.thname=()=>openD('thname',0);
const _psave3=H.psave;H.psave=()=>{const first=!G.pl;_psave3();if(first&&G.pl&&!G.thn&&!D)openD('thname',1)};
const _menu9=DLG.menu;DLG.menu=v=>{const er=JSON.parse(localStorage.getItem('th-err')||'[]');const h=_menu9(v)+(er.length?`<details class="mut" style="margin-top:8px"><summary>Fehlerbericht (Bildschirmfoto für Claude)</summary><p style="font-size:12px;word-break:break-all">${er.map(x=>esc(x.t+': '+x.m)).join('<br>')}</p><button class="px alt sm" data-a="errx">Leeren</button></details>`:'');return h.replace('<button class="px" data-a="env">','<button class="px" data-a="thname">Tierheim benennen</button><button class="px" data-a="vet">Tierarzt</button><button class="px" data-a="env">')};

/* ---------- Zoom ---------- */
const ZS=[.5,.75,1,1.25,1.5];let ZM=Number(localStorage.getItem('th-zoom'))||1;if(!ZS.includes(ZM))ZM=1;
const _layout=layout;layout=function(){_layout();zmBar();if(scene==='td'||ZM===1)return;const st=$('#stage'),W=st.clientWidth,H2=st.clientHeight,s=Math.max(1,Math.round(SC*ZM*2)/2);if(s===SC)return;SC=s;CW=Math.ceil(W/s);CH=Math.ceil(H2/s);cvs.width=CW;cvs.height=CH;cvs.style.width=CW*s+'px';cvs.style.height=CH*s+'px';X.imageSmoothingEnabled=false;camSnap()};
addEventListener('resize',()=>{layout();labels()});
function zmSet(d){const i=Math.max(0,Math.min(ZS.length-1,ZS.indexOf(ZM)+d));if(ZS[i]===ZM)return;ZM=ZS[i];localStorage.setItem('th-zoom',String(ZM));layout();labels()}
function zmBar(){let b=$('#zm');if(!b){b=document.createElement('div');b.id='zm';b.innerHTML='<button class="px alt sm" data-a="zin" aria-label="Hineinzoomen">+</button><button class="px alt sm" data-a="zout" aria-label="Herauszoomen">−</button>';$('#stage').appendChild(b)}b.hidden=scene==='td';const i=ZS.indexOf(ZM);b.children[0].disabled=i>=ZS.length-1;b.children[1].disabled=i<=0}
H.zin=()=>zmSet(1);H.zout=()=>zmSet(-1);
(()=>{const pts=new Map();let d0=0;cvs.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);if(typeof P!=='undefined'){P.path=[];P.then=null}}});
cvs.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size!==2||scene==='td'||!d0)return;const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d/d0>1.3){zmSet(1);d0=d}else if(d/d0<.77){zmSet(-1);d0=d}});
const up=e=>{pts.delete(e.pointerId);if(pts.size<2)d0=0};cvs.addEventListener('pointerup',up);cvs.addEventListener('pointercancel',up)})();
cvs.style.touchAction='none';

/* ---------- Speichern beim Verlassen ---------- */
addEventListener('pagehide',()=>save());setInterval(()=>save(),15000);

/* ---------- Weniger Familien auf einmal ---------- */
if(G.v2==null){G.v2=1;if(!G.pl)G.req=G.req.slice(0,1);G.rqt=Date.now()+rnd(8,14)*60000;save()}
/* Versteckter Ruf G.rep (0 bis 100, je Standort): steigt beim Vermitteln, sinkt, wenn Familien unverrichteter Dinge gehen oder lange niemand vermittelt wird. Bestimmt, wie oft und wie viele Familien kommen. Nicht angezeigt. */
const repV=()=>{if(G.rep==null)G.rep=20;return G.rep};
function repAdd(d){G.rep=Math.max(0,Math.min(100,repV()+d))}
const maxReq=()=>{const r=repV();return Math.min(4,(r<20?2:r<45?2:r<75?3:4)+(G.loc==='strand'?1:0))+(window.adX?adX():0)};
const rqGap=()=>{const base=20-repV()*.14;return base*(G.loc==='strand'?.6:1)*(.75+Math.random()*.5)*60000*(window.adG?adG():1)};
/* Wartezeit zählt nur, solange das Spiel offen ist */
function repTick(dt){if(!G.pl||(G.intro!=null&&G.intro<3))return;let ch=0;
G.req.forEach(q=>{if(q.wx==null)q.wx=(20+Math.random()*15)*60;q.w=(q.w||0)+dt});
const gone=G.req.filter(q=>q.w>=q.wx);if(gone.length){G.req=G.req.filter(q=>q.w<q.wx);gone.forEach(()=>repAdd(-4));ch=1;if(typeof mkVis==='function')mkVis();if(scene==='hof'||scene==='werk')toast(gone.length>1?'Ein paar Familien haben zu lange gewartet und sind weitergezogen.':'Eine Familie hat zu lange gewartet und ist weitergezogen.')}
if(G.an.some(a=>!a.kr||!a.kr.ch)){G.idl=(G.idl||0)+dt;if(G.idl>=40*60){G.idl=0;repAdd(-2);ch=1}}
if(ch)save()}
setInterval(()=>{if(!document.hidden)repTick(30)},30000);
function reqTick(){if(!G.pl||(G.intro!=null&&G.intro<3))return;const now=Date.now();if(!G.rqt)G.rqt=now+rqGap();if(G.req.length<maxReq()&&now>=G.rqt){G.req.push(newReq());G.rqt=now+rqGap();mkVis();save();if(scene==='hof')toast('Eine Familie wartet am Tor und sucht ein Tier.')}}
setInterval(reqTick,20000);setTimeout(reqTick,3000);
const _board=DLG.board;DLG.board=()=>G.req.length?_board():`<h2>Pinnwand: Vermittlung</h2><p class="mut">Gerade sucht niemand ein Tier. Familien kommen immer wieder mal vorbei, die nächste ${G.req.length<maxReq()?'in etwa '+Math.max(1,Math.round((G.rqt-Date.now())/60000))+' Minuten':'sobald du bekannter bist'}.</p>`;

/* ---------- Alter ---------- */
const YEAR=10*864e5;/* ein Tierjahr = 10 echte Tage */
const AGE={cat:{j:2,s:9,max:16},dog:{j:2,s:8,max:14},rab:{j:1,s:6,max:10},hed:{j:1,s:4,max:7},owl:{j:2,s:10,max:18}};
const ageY=a=>a.born?(Date.now()-a.born)/YEAR:3;
const aStage=a=>{const y=ageY(a),g=AGE[a.sp];return y<g.j?'jung':y>=g.s?'senior':'erw'};
const STN={jung:'Jungtier',erw:'Erwachsen',senior:'Senior'};
const ageTxt=a=>{const y=ageY(a);return y<1?`${Math.max(1,Math.floor(y*12))} Monate`:`${Math.floor(y)} ${Math.floor(y)===1?'Jahr':'Jahre'}`};
function rollAge(sp){const g=AGE[sp],r=Math.random();const y=r<.25?rnd(.2,g.j):r<.85?rnd(g.j,g.s):rnd(g.s,Math.min(g.max-3,g.s+3));return Date.now()-y*YEAR}

/* ---------- Krankheiten ---------- */
const KR={floh:{n:'Flöhe',c:40,d:'juckt sich ständig'},zahn:{n:'Zahnschmerzen',c:70,d:'frisst nur vorsichtig'},pfote:{n:'Verletzte Pfote',c:80,d:'humpelt etwas'},erk:{n:'Erkältung',c:45,d:'niest und ist schlapp'},
herz:{n:'Herzschwäche',ch:1,d:'braucht viel Ruhe'},niere:{n:'Nierenleiden',ch:1,d:'braucht Spezialfutter'},alt:{n:'Altersschwäche',ch:1,d:'ist sehr alt und schwach'}};
const vetC=k=>{const c=(KR[k].c||30)*(G.loc==='stadt'?1.5:1);return Math.ceil(G.biz&&G.biz.arzt?c/2:c)};
const isX=a=>COATS[a.sp][a.c]&&(COATS[a.sp]?.[a.c]||{}).x;
function rollKr(a){const sen=aStage(a)==='senior',r=Math.random();if(!isX(a)&&r<(sen?.14:.05))return chron(a,pick(sen?['herz','niere','alt']:['herz','niere']));if(r<(G.loc==='stadt'?.6:.3))a.kr=pick(['floh','zahn','pfote','erk'])}
function chron(a,k){a.kr=k;a.end=Date.now()+rnd(30,55)*864e5}
/* bestehende Tiere: Alter nachtragen */
G.an.forEach(a=>{if(!a.born)a.born=rollAge(a.sp)});if(G.stray&&!G.stray.born){G.stray.born=rollAge(G.stray.sp)}G.grave=G.grave||[];

const _spawnStray2=spawnStray;spawnStray=function(){const had=G.stray;_spawnStray2();const s=G.stray;if(s&&s!==had&&!s.born){s.born=rollAge(s.sp);rollKr(s);save()}};
const _take=H.take;H.take=()=>{const s=G.stray,n=G.an.length;_take();if(G.an.length>n&&s){const a=G.an[G.an.length-1];a.born=s.born||rollAge(a.sp);if(s.kr){a.kr=s.kr;if(KR[s.kr].ch)a.end=s.end||Date.now()+rnd(30,55)*864e5}save();if(D&&D.k==='animal')renderD()}};
const _dStray=DLG.stray;DLG.stray=()=>{let h=_dStray();const s=G.stray;if(!s||!h)return h;const ex=`<div class="mut">${STN[aStage(s)]}, etwa ${ageTxt(s)}${s.kr?` · <b class="krk">${KR[s.kr].n}</b>`:''}</div>`;return h.replace(/(<div class="mut">Wirkt:)/,ex+'$1')};

/* täglich: selten wird ein Tier krank, sehr alte Tiere werden schwach, Gnadentiere schlafen irgendwann ein */
function lifeTick(){const now=Date.now(),day=new Date().toDateString();if(G.lday!==day){G.lday=day;G.an.forEach(a=>{if(!a.kr&&Math.random()<.02)a.kr=pick(['floh','erk','zahn','pfote'])})}
G.an.forEach(a=>{if(!a.kr||!KR[a.kr].ch){if(!isX(a)&&ageY(a)>=AGE[a.sp].max-1)chron(a,'alt')}});
const gone=G.an.filter(a=>a.end&&now>=a.end&&a.kr&&KR[a.kr].ch);if(gone.length){gone.forEach(a=>{G.an=G.an.filter(x=>x!==a);delete ENT[a.id];G.grave.push({name:a.name,sp:a.sp,c:a.c,col:a.col,ag:ageTxt(a),kr:KR[a.kr].n,d:new Date().toLocaleDateString('de-DE'),fl:''})});RB.werk=null;save();if(!D)openD('rip',gone.map(a=>a.name).join(' und '));else G.ripq=gone.map(a=>a.name).join(' und ')}}
setInterval(lifeTick,60000);setTimeout(lifeTick,4000);
DLG.rip=n=>`<h2>Abschied</h2><p>${esc(n)} ist friedlich eingeschlafen. Du hast ${n.includes(' und ')?'sie':esc(n)} bis zuletzt begleitet, mit Wärme, Futter und einem ruhigen Platz.</p><p class="mut">Auf dem Tierfriedhof im Hinterhof ${n.includes(' und ')?'haben sie':'hat '+esc(n)} jetzt einen Platz. Dort kannst du Blumen hinlegen.</p><div class="btns"><button class="px" data-a="dclose">Schließen</button></div>`;
const _closeD2=closeD;closeD=function(){_closeD2();if(G.ripq&&!D){const n=G.ripq;G.ripq=null;setTimeout(()=>{if(!D)openD('rip',n)},300)}};

/* ---------- Tierdialog: Alter, Krankheit, Tierarzt ---------- */
const _dAnimal2=DLG.animal;DLG.animal=id=>{let h=_dAnimal2(id);const a=A(id);if(!a||!h)return h;const k=a.kr&&KR[a.kr];
let ex=`<div class="mut">${STN[aStage(a)]}, ${ageTxt(a)}${aStage(a)==='senior'?' · ältere Tiere finden schwerer ein Zuhause':aStage(a)==='jung'?' · Jungtiere sind sehr gefragt':''}${a.kills?` · ${a.kills} Siege in der Nachtwache`:''}</div>`;
if(k)ex+=k.ch?`<p class="msg krk">${esc(a.name)} hat ${k.n} und ${k.d}. Deshalb bleibt ${esc(a.name)} für immer bei dir im Tierheim (Gnadenplatz) und wird nicht vermittelt.</p><div class="btns"><button class="px" data-a="vmed" data-v="${a.id}"${(a.med&&Date.now()-a.med<864e5)||G.taler<vetC(a.kr)?' disabled':''}>Tierarzt: Medizin <small>${a.med&&Date.now()-a.med<864e5?'heute schon bekommen':vetC(a.kr)+' Taler, gibt Kraft und Vertrauen'}</small></button></div>`:`<p class="msg krk">${esc(a.name)} hat ${k.n} und ${k.d}. Erst nach dem Tierarzt kann ${esc(a.name)} vermittelt werden.</p><div class="btns"><button class="px grn" data-a="vtreat" data-v="${a.id}"${G.taler<vetC(a.kr)?' disabled':''}>Zum Tierarzt <small>${vetC(a.kr)} Taler${G.biz&&G.biz.arzt?', halber Preis dank Tierarztpraxis':''}</small></button></div>`;
return h.replace(/(Wohnt im [^<]*<\/div>)/,'$1'+ex)};
H.vtreat=v=>{const a=A(Number(v));if(!a||!a.kr||KR[a.kr].ch)return;const c=vetC(a.kr);if(G.taler<c)return;G.taler-=c;const n=KR[a.kr].n;delete a.kr;a.trust=Math.min(100,a.trust+5);save();hud();if(D){D.msg=`Beim Tierarzt: ${n} behandelt. ${a.name} geht es wieder gut.`;renderD()}};
H.vmed=v=>{const a=A(Number(v));if(!a||!a.kr||!KR[a.kr].ch)return;const c=vetC(a.kr);if(G.taler<c||(a.med&&Date.now()-a.med<864e5))return;G.taler-=c;a.med=Date.now();a.end=(a.end||Date.now())+2*864e5;a.trust=Math.min(100,a.trust+4);save();hud();if(D){D.msg=`${a.name} hat Medizin bekommen und wirkt munterer.`;renderD()}};
DLG.vet=()=>{const L=G.an.filter(a=>a.kr);return`<h2>Tierarzt</h2><p class="mut">${G.biz&&G.biz.arzt?'Deine Tierarztpraxis im Hinterhof behandelt zum halben Preis.':'Mit einer Tierarztpraxis im Hinterhof wird es günstiger.'} Kranke Tiere werden erst nach der Behandlung vermittelt. Tiere mit chronischer Krankheit bleiben für immer bei dir.</p><div class="alist">${L.length?L.map(a=>{const k=KR[a.kr];return`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b><br><span class="mut">${k.n}, ${ageTxt(a)}${k.ch?', Gnadenplatz':''}</span></span>${k.ch?`<button class="px" data-a="vmed" data-v="${a.id}"${(a.med&&Date.now()-a.med<864e5)||G.taler<vetC(a.kr)?' disabled':''}>Medizin <small>${vetC(a.kr)} Taler</small></button>`:`<button class="px grn" data-a="vtreat" data-v="${a.id}"${G.taler<vetC(a.kr)?' disabled':''}>Behandeln <small>${vetC(a.kr)} Taler</small></button>`}</div>`}).join(''):'<p class="mut">Alle Tiere sind gesund.</p>'}</div>`};
H.vet=()=>openD('vet');

/* ---------- Vermittlung: Alter und Gesundheit zählen ---------- */
const ageAdd=(a,q)=>{const s=aStage(a);if(q&&q.age==='alt')return s==='senior'?-10:0;return s==='senior'?20:s==='jung'?-10:0};
function canAdopt(a,q){if(a.kr)return{ok:0,why:KR[a.kr].ch?'Gnadenplatz, bleibt bei dir':'muss erst zum Tierarzt'};if(q.age==='jung'&&aStage(a)!=='jung')return{ok:0,why:'sie möchten ein Jungtier'};const need=Math.max(10,q.min+ageAdd(a,q));if(!a.tr.includes(q.tr))return{ok:0,why:'passt nicht'};if(a.trust<need)return{ok:0,why:`noch zu scheu (braucht ${need})`};return{ok:1,why:'passt'}}
const _newReq=newReq;newReq=function(){const q=_newReq(),r=Math.random();if(r<.25){q.age='jung';q.txt=q.txt.replace(/\.$/,', am liebsten ein Jungtier.')}else if(r<.35){q.age='alt';q.txt=q.txt.replace(/\.$/,'. Gern auch ein älteres Tier.')}return q};
DLG.req=i=>{const q=G.req[i];if(!q)return'';const c=resid(q.sp);return`<div class="dh"><img class="por hum" src="${humU(q)}" alt=""><div><h2>${esc(q.who)}</h2><p>„${esc(q.txt)}“</p></div></div><div class="mut">Gesucht: ${SPN[q.sp]}, ${q.tr}, Vertrauen ab ${q.min}${q.age==='jung'?', Jungtier':''}. Ältere Tiere brauchen mehr Vertrauen${q.age==='alt'?', hier aber nicht':''}. Belohnung ${q.t} Taler und ${q.a} Ansehen.</div><div class="alist">${c.length?c.map(a=>{const r=canAdopt(a,q);return`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b> <span class="mut">${STN[aStage(a)]}</span><br>${tags(a.tr,q.tr)}<span class="mut">Vertrauen ${a.trust}, ${r.why}</span></span><button class="px grn" data-a="adopt" data-v="${i}:${a.id}"${r.ok?'':' disabled'}>Vermitteln</button></div>`}).join(''):`<p class="mut">Du hast gerade keine passenden Tiere.</p>`}</div>`};
const _adopt9=H.adopt;H.adopt=v=>{const[i,id]=v.split(':').map(Number);const q=G.req[i],a=A(id);if(!a||!q||!canAdopt(a,q).ok)return;const n=G.req.length;_adopt9(v);repAdd(6);G.idl=0;if(G.req.length===n&&G.req[i]!==q){G.req.splice(i,1);if(!G.rqt||G.rqt<Date.now())G.rqt=Date.now()+rqGap();mkVis();save()}};

/* ---------- Tierfriedhof im Hinterhof ---------- */
MAPS2.werk.w=600;RB.werk=null;
const GYD={x0:486,x1:594,y0:30,y1:104};
const _werkBg2=werkBg;werkBg=function(){const c=_werkBg2(),x=c.getContext('2d'),{x0,x1,y0,y1}=GYD;
Rr(x,'rgba(0,0,0,.08)',x0,y0,x1-x0,y1-y0);
for(let i=x0;i<x1;i+=6){Rr(x,'#8a8a90',i,y0,4,4);Rr(x,'#8a8a90',i,y1-4,4,4)}Rr(x,'#76767c',x0,y0+2,x1-x0,2);Rr(x,'#76767c',x0,y1-2,x1-x0,2);for(let j=y0;j<y1;j+=6){Rr(x,'#8a8a90',x0,j,4,4);Rr(x,'#8a8a90',x1-4,j,4,4)}
Rr(x,GSA()[0]||'#5f9a3a',x0+30,y1-4,22,4);/* Durchgang */
Rr(x,'#5a3820',x1-22,y0+8,4,18);E(x,'#3f7a3a',x1-20,y0+8,12,10);E(x,'#4f8f45',x1-22,y0+5,8,6);

const L=G.grave.slice(-12),today=new Date().toDateString();L.forEach((g,i)=>{const gx=x0+12+(i%4)*22,gy=y0+30+Math.floor(i/4)*22;E(x,'rgba(0,0,0,.18)',gx+5,gy+14,7,2);Rr(x,'#a8a8b0',gx,gy+2,10,12);Rr(x,'#a8a8b0',gx+1,gy+1,8,1);Rr(x,'#c8c8d0',gx+1,gy+2,8,2);Rr(x,'#8a8a92',gx+9,gy+3,1,11);Rr(x,'#6a6a72',gx+3,gy+6,4,1);Rr(x,'#6a6a72',gx+3,gy+9,4,1);if(g.fl===today){dot(x,'#e8556a',gx-2,gy+12,2,2);dot(x,'#f2c94c',gx+10,gy+12,2,2);dot(x,'#3f7a3a',gx-1,gy+14,1,2)}});
if(!L.length){E(x,'#e8556a',x0+40,y0+55,2,2);E(x,'#f2c94c',x0+60,y0+65,2,2);E(x,'#9ee0ff',x0+76,y0+50,2,2)}
Rr(x,'#5a3820',0,0,4,MAPS2.werk.h);Rr(x,'#5a3820',MAPS2.werk.w-4,0,4,MAPS2.werk.h);return c};
const _solids2=solids;solids=function(s){if(s!=='werk')return _solids2(s);const R=_solids2(s).filter(r=>!(r[0]===476&&r[2]===480));R.push([480,0,600,22],[596,0,600,176],[480,172,600,176],[GYD.x0,GYD.y0,GYD.x1,GYD.y1-6]);return R};
const _objs2=objs;objs=function(s){const O=_objs2(s);if(s==='werk')O.push({rc:[GYD.x0,GYD.y0,GYD.x1,GYD.y1],ap:[GYD.x0+41,GYD.y1+10],lab:'Tierfriedhof',lp:[(GYD.x0+GYD.x1)/2,GYD.y0+4],a:'grave',v:''});return O};
LIGHTS.werk.push([540,70,36]);
H.grave=()=>openD('grave');
DLG.grave=()=>{const today=new Date().toDateString();return`<h2>Tierfriedhof</h2><p class="mut">Ein ruhiger Platz unter dem Baum. Hier erinnerst du dich an Tiere, die bis zuletzt bei dir gewohnt haben.</p><div class="alist">${G.grave.length?G.grave.slice().reverse().map((g,j)=>{const i=G.grave.length-1-j;return`<div class="arow"><img src="${portrait(g.sp,g.c,g.col)}" alt="" style="filter:grayscale(.5)"><span><b>${esc(g.name)}</b><br><span class="mut">${SPN[g.sp]}, ${esc(g.ag)}, ${esc(g.kr)} · ${esc(g.d)}</span></span><button class="px alt" data-a="gflow" data-v="${i}"${g.fl===today?' disabled':''}>${g.fl===today?'Blumen liegen da':'Blumen hinlegen'}</button></div>`}).join(''):'<p class="mut">Hier liegt noch niemand.</p>'}</div>`};
H.gflow=v=>{const g=G.grave[Number(v)];if(!g)return;g.fl=new Date().toDateString();RB.werk=null;werkBg();save();renderD()};

/* ---------- Stil ---------- */
(()=>{const st=document.createElement('style');st.textContent='#zm{position:absolute;right:calc(env(safe-area-inset-right) + 8px);bottom:calc(env(safe-area-inset-bottom) + 8px);z-index:4;display:flex;gap:6px}#zm[hidden]{display:none}#zm .px{min-width:40px;font-size:20px;line-height:1;padding:6px 0}.krk{color:#a8432e}';document.head.appendChild(st)})();
zmBar();hud();hofBg();

H.errx=()=>{localStorage.removeItem('th-err');renderD()};

/* ---------- Zeichenfläche heilen: iOS gibt sie nach dem Wechsel in andere Apps manchmal leer zurück ---------- */
function cvsFix(){try{cvs.width=1;cvs.height=1;layout();if(scene!=='td')labels();RB.werk=null;if(scene==='werk')werkBg()}catch(e){logErr(e)}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(cvsFix,60)});addEventListener('pageshow',e=>{if(e.persisted)cvsFix()});
cvs.addEventListener('contextrestored',cvsFix);
setInterval(()=>{if(document.hidden)return;try{const d=X.getImageData(Math.floor(cvs.width/2),Math.floor(cvs.height/2),1,1).data;if(d[3]===0){logErr('Bild leer, neu aufgebaut');cvsFix()}}catch(e){}},2000);
