/* ===== Gesundheit und Tierheim: echte Schritte werden zu Pfoten (selbst Gassi gehen, spielen), Training macht die Tiere froh
   und lässt einen Trainingspartner aufsteigen, das Trainings-Wochenziel aus Lumi bringt einen Wochenpreis. Nur Belohnung, nie Strafe. ===== */
const GHPF=1000,GHMAX=15,GHMS=[[4000,'Leckerli-Tüte','+10 Futter'],[8000,'Lumi-Box','eine Lumi-Box'],[12000,'Sportlerpreis','+25 Taler, +3 Herzen']];
const GHLV=[[3,'Stirnband (Zubehör)'],[7,'Trainingspokal (Deko)'],[12,'Hundeparcours (Deko, draußen)']];
Object.assign(ACC,{stirnband:{n:'Stirnband',s:'h',r:'l',ev:'fit'}});
Object.assign(DEKO,{pokal:{n:'Trainingspokal',ev:'fit'},parcours:{n:'Hundeparcours',ev:'fit',out:1}});
{const _ad=accDraw;accDraw=function(x,k,p,fr){if(k==='stirnband'){const[a,b]=p;Rr(x,'#4E7356',a-4,b+1,9,2);Rr(x,'#7fa886',a-4,b+1,9,1);dot(x,'#f4f0e9',a+3,b+1,1,1);return}return _ad(x,k,p,fr)}}
{const _dk=dkS;dkS=function(k,f){if(k!=='pokal'&&k!=='parcours')return _dk(k,f);const id='gh'+k+(f||0);if(DKC[id])return DKC[id];
 let c;if(k==='pokal'){c=cv(24,30);const x=c.getContext('2d'),b=29;Rr(x,'#5a3a22',6,b-4,12,4);Rr(x,'#7a5232',6,b-4,12,1);Rr(x,'#c9a227',10,b-10,4,6);Rr(x,'#e8c84a',7,b-20,10,10);Rr(x,'#f7e08a',8,b-19,3,7);Rr(x,'#c9a227',5,b-18,2,4);Rr(x,'#c9a227',17,b-18,2,4);Rr(x,'#a8841c',7,b-11,10,1);dot(x,'#4E7356',11,b-16,2,2)}
 else{c=cv(48,30);const x=c.getContext('2d'),b=29;[[4,'#c8462c'],[18,'#f2c94c'],[32,'#4f7fc0']].forEach(([a,col])=>{Rr(x,'#e8e2d6',a,b-14,2,14);Rr(x,'#e8e2d6',a+10,b-14,2,14);Rr(x,col,a,b-12,12,2);Rr(x,'rgba(0,0,0,.18)',a,b-10,12,1)});Rr(x,'#6b4428',0,b-1,48,1)}
 return DKC[id]=c}}
const ghS=()=>{if(!G.gh)G.gh={d:'',pf:0,ms:{},tw:'',tl:'',par:null,lv:0,got:{}};return G.gh};
function ghL(){return INLUMI?lumiDay():null}
function ghDay(){const s=ghS(),k=tKey();if(s.d!==k){s.d=k;s.pf=0;s.ms={}}return s}
function ghPf(){const L=ghL();if(!L||L.st==null)return 0;return Math.max(0,Math.min(GHMAX,Math.floor(L.st/GHPF))-ghDay().pf)}
/* Training heute: einmal am Tag freuen sich alle Tiere, der Trainingspartner steigt auf */
function ghTrain(){const L=ghL();if(!L||!L.tr||!G.pl||(G.intro!=null&&G.intro<3))return;const s=ghS(),k=tKey();if(s.tl===k)return;s.tl=k;
 (G.an||[]).forEach(a=>{a.trust=Math.min(100,(a.trust||0)+3)});let m='Du warst heute trainieren. Deine Tiere spüren deine gute Laune: alle +3 Vertrauen.';
 const p=s.par&&G.an.find(a=>a.id===s.par);if(p){s.lv++;p.trust=Math.min(100,p.trust+5);m+=` ${p.name} ist dein Trainingspartner und jetzt auf Stufe ${s.lv}.`;
  GHLV.forEach(([n,t])=>{if(s.lv===n&&!s.got[n]){s.got[n]=1;if(n===3){G.inv.stirnband=(G.inv.stirnband||0)+1}else{const dk=n===7?'pokal':'parcours';G.dinv[dk]=(G.dinv[dk]||0)+1}m+=` Belohnung: ${t}!`}});
  if(s.lv>12&&s.lv%5===0){G.box=(G.box||0)+1;m+=' Dazu eine Lumi-Box.'}}
 if(scene==='hof')for(let j=0;j<8;j++)FX.push({k:'h',x:180+Math.random()*120,y:200+Math.random()*60,vy:-18,t:0,d:1.2,sc:'hof'});
 save();hud();setTimeout(()=>toast(m),900)}
/* Woche: Trainings-Ziel aus dem Lumi-Plan geschafft */
function ghWeek(){const L=ghL();if(!L||!L.tp)return;const s=ghS();if(L.tn>=L.tp&&s.tw!==L.wk){s.tw=L.wk;G.taler+=60;G.box=(G.box||0)+2;save();hud();
 if(typeof letter==='function')letter({k:'letter',from:'Dr. Ahrens',sub:'Respekt!',txt:`Ich habe gehört, du hast diese Woche alle ${L.tp} Trainings geschafft. Wer auf sich selbst so gut aufpasst, passt auch gut auf seine Tiere auf. Hier sind 60 Taler und zwei Lumi-Boxen für dein Tierheim.`});
 setTimeout(()=>toast('Wochenziel Training geschafft! +60 Taler, 2 Lumi-Boxen. Post von Dr. Ahrens.'),2600)}}
function ghBar(n,m){const p=Math.max(0,Math.min(100,m?n/m*100:0));return`<div style="height:8px;background:#e8dcc4;border:1px solid #6b4428;margin:4px 0 8px"><div style="height:100%;width:${p}%;background:#4E7356"></div></div>`}
DLG.gesund=()=>{const L=ghL(),s=ghDay();if(!INLUMI)return'<h2>Bewegung</h2><p>Das gibt es nur, wenn du das Tierheim in Lumi spielst.</p>';
 const st=L&&L.st!=null?L.st:null,pf=ghPf(),dogs=G.an.filter(a=>a.sp==='dog'&&!a.kr&&!(typeof gkWalking==='function'&&gkWalking(a))),oth=G.an.filter(a=>a.sp!=='dog'&&!a.kr);
 let h=`<h2>Bewegung und Tiere</h2><p class="mut">Was du im echten Leben machst, hilft deinen Tieren. Nichts davon ist Pflicht.</p>${D.ghm?`<p class="msg">${esc(D.ghm)}</p>`:''}`;
 h+=`<h3>Schritte heute</h3>`;
 if(st==null)h+=`<p>${L&&L.hk?'Für heute sind noch keine Schritte da. Öffne Lumi einmal, damit Apple Health sie schickt.':'Deine Schritte kommen aus Apple Health. In Lumi unter Profil › Apple Health verbinden, dann werden je 1.000 Schritte zu einer Pfote.'}</p>`;
 else{h+=`<p><b>${st.toLocaleString('de-DE')}</b> Schritte · <b>${pf}</b> Pfote${pf===1?'':'n'} frei <span class="mut">(je 1.000 Schritte eine, höchstens ${GHMAX} am Tag)</span></p>${ghBar(Math.min(st,12000),12000)}`;
  h+=`<div class="alist">${GHMS.map(([n,t,r])=>{const got=s.ms[n];return`<div class="arow"><span><b>${n.toLocaleString('de-DE')} Schritte: ${t}</b><br><span class="mut">${r}</span></span><button class="px" data-a="ghms" data-v="${n}"${st>=n&&!got?'':' disabled'}>${got?'Abgeholt':st>=n?'Abholen':'Noch offen'}</button></div>`}).join('')}</div>`;
  if(dogs.length)h+=`<h3>Selbst Gassi gehen <span class="mut">(2 Pfoten)</span></h3><div class="alist">${dogs.map(a=>`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b><br><span class="mut">Vertrauen ${Math.round(a.trust)}</span></span><button class="px grn" data-a="ghgo" data-v="${a.id}"${pf<2?' disabled':''}>Gassi</button></div>`).join('')}</div>`;
  if(oth.length)h+=`<h3>Spielen <span class="mut">(1 Pfote)</span></h3><div class="alist">${oth.slice(0,8).map(a=>`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b><br><span class="mut">Vertrauen ${Math.round(a.trust)}</span></span><button class="px" data-a="ghpl" data-v="${a.id}"${pf<1?' disabled':''}>Spielen</button></div>`).join('')}</div>`}
 h+=`<h3>Training</h3>`;
 if(L&&L.tp)h+=`<p>Diese Woche: <b>${L.tn} von ${L.tp}</b> Trainings${s.tw===L.wk?' · Wochenpreis abgeholt':' · geschafft gibt es 60 Taler und 2 Lumi-Boxen'}</p>${ghBar(L.tn,L.tp)}`;
 h+=`<p>${L&&L.tr?'Heute trainiert: Deine Tiere freuen sich (alle +3 Vertrauen).':'Trainierst du heute in Lumi, freuen sich deine Tiere (alle +3 Vertrauen), und dein Trainingspartner steigt eine Stufe auf.'}</p>`;
 const p=s.par&&G.an.find(a=>a.id===s.par);
 if(p){const nx=GHLV.find(([n])=>n>s.lv);h+=`<div class="arow"><img src="${portraitA(p)}" alt=""><span><b>${esc(p.name)}</b>, Trainingspartner<br><span class="mut">Stufe ${s.lv}${nx?` · bei Stufe ${nx[0]}: ${nx[1]}`:' · alle 5 Stufen eine Lumi-Box'}</span></span><button class="px alt" data-a="ghpar" data-v="">Wechseln</button></div>`}
 else if(G.an.length)h+=`<p class="mut">Such dir einen Trainingspartner aus. Er steigt mit jedem echten Trainingstag auf und bekommt Belohnungen.</p><div class="alist">${G.an.filter(a=>!a.kr).slice(0,10).map(a=>`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b></span><button class="px" data-a="ghpar" data-v="${a.id}">Wählen</button></div>`).join('')}</div>`;
 return h};
H.ghms=v=>{const n=+v,L=ghL(),s=ghDay();if(!L||L.st==null||L.st<n||s.ms[n])return;s.ms[n]=1;if(n===4000)G.futter+=10;else if(n===8000)G.box=(G.box||0)+1;else{G.taler+=25;G.herz+=3}D.ghm=`${GHMS.find(m=>m[0]===n)[1]} abgeholt.`;save();hud();renderD()};
function ghFind(){const r=Math.random();if(r<.15){const t=5+Math.floor(Math.random()*11);G.taler+=t;return` Unterwegs gefunden: ${t} Taler.`}if(r<.3){G.futter+=5;return' Unterwegs hat dir jemand eine Tüte Futter geschenkt (+5).'}return''}
H.ghgo=v=>{const a=G.an.find(q=>q.id===Number(v));if(!a||ghPf()<2)return;ghDay().pf+=2;a.trust=Math.min(100,a.trust+10);a.gassi=(a.gassi||0)+1;G.herz+=2;if(typeof wkProg==='function')wkProg('gassi',1);
 D.ghm=`Ihr dreht eine große Runde. ${a.name} schnüffelt an jedem Zaun und kommt glücklich zurück. +10 Vertrauen, +2 Herzen.`+ghFind();if(ENT[a.id])for(let j=0;j<4;j++)FX.push({k:'h',x:ENT[a.id].x,y:ENT[a.id].y-8,vy:-18,t:0,d:1,sc:scene});save();hud();renderD()};
H.ghpl=v=>{const a=G.an.find(q=>q.id===Number(v));if(!a||ghPf()<1)return;ghDay().pf+=1;a.trust=Math.min(100,a.trust+6);G.herz+=1;D.ghm=`${a.name} spielt ausgelassen mit dir. +6 Vertrauen, +1 Herz.`;save();hud();renderD()};
H.ghpar=v=>{const s=ghS();if(!v){s.par=null;renderD();return}const a=G.an.find(q=>q.id===Number(v));if(!a)return;if(s.par!==a.id)s.lv=s.par?Math.floor(s.lv/2):s.lv;s.par=a.id;D.ghm=`${a.name} ist jetzt dein Trainingspartner.`;save();renderD()};
H.gesund=()=>{closeD();openD('gesund','')};
/* Zugang: Menü, "Post aus Lumi" im Briefkasten */
{const _m=DLG.menu;DLG.menu=v=>{const h=_m(v);return INLUMI?h.replace('<button class="px" data-a="env">','<button class="px" data-a="gesund">Bewegung und Tiere</button><button class="px" data-a="env">'):h}}
{const _ml=DLG.mail;DLG.mail=()=>{const h=_ml();if(!INLUMI)return h;const pf=ghPf();return h+`<button class="px grn" data-a="gesund" style="margin-top:8px">Bewegung und Tiere${pf?` · ${pf} Pfote${pf===1?'':'n'} frei`:''}</button>`}}
/* beim Start und wenn Lumi neue Daten schickt */
function ghCheck(){try{if(!INLUMI||!G||!G.pl)return;ghTrain();ghWeek();const s=ghDay(),pf=ghPf();if(pf>=2&&s.hint!==tKey()){s.hint=tKey();save();setTimeout(()=>toast(`Deine Schritte sind ${pf} Pfoten wert. Damit kannst du selbst mit deinen Hunden Gassi gehen: Menü › Bewegung und Tiere.`),4200)}}catch(e){}}
setTimeout(ghCheck,2500);window.addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.lumi==='th-day')ghCheck()});
