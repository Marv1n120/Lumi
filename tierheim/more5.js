/* ---------- Hundeshow: Einladung per Post ab Stufe 4, Training, Wettbewerb gegen andere Hundeführer ---------- */
const HST=[{n:'Dorfschau',lo:36,hi:56,tal:120,ans:30},{n:'Kreisschau',lo:50,hi:68,tal:200,ans:45},{n:'Landesschau',lo:62,hi:80,tal:320,ans:60},{n:'Bundessiegerschau',lo:74,hi:91,tal:500,ans:90}];
const HSD={geh:'Gehorsam',agi:'Parcours',auf:'Auftreten'},HSK=['geh','agi','auf'],HSTR=4;
const HSN=['Frau Kowalski','Herr Brandt','Jana','Familie Petersen','Herr Okafor','Lea','Opa Willi','Frau Demir','Tom','Herr Lindqvist','Mira','Frau Haas'];
const HSDN=['Ajax','Luna','Kira','Rocky','Bella','Nala','Odin','Paula','Sammy','Fiete','Zora','Bruno'];
const HSCMD={sitz:'Sitz',platz:'Platz',pfote:'Pfote',dreh:'Dreh dich'};
function hsSt(){if(!G.hs)G.hs={tier:0,wins:0,next:0};return G.hs}
function hsSk(a){if(!a.hs)a.hs={geh:0,agi:0,auf:0};return a.hs}
function hsLeft(a){const t=a.hst;return t&&t.d===dKey(Date.now())?Math.max(0,HSTR-t.n):HSTR}
function hsUse(a){const k=dKey(Date.now());if(!a.hst||a.hst.d!==k)a.hst={d:k,n:0};a.hst.n++}
function hsMail(){return(G.mail||[]).find(m=>m.k==='show'&&!m.done)}
function hsDay0(t){const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()}
const hsP=v=>(v/10).toFixed(1).replace('.',',');
function hsScore(g,a,perf){const s=hsSk(a)[g];return Math.round(g==='auf'?.4*s+.4*perf+.2*a.trust:.5*s+.5*perf)}
function hsTick(){if(!G.pl||(G.intro!=null&&G.intro<3))return;const s=hsSt(),now=Date.now(),m=hsMail();
if(m){if(now>=m.day&&!m.rem&&m.loc===G.loc){m.rem=1;m.read=0;save();toast(`Heute ist die ${HST[m.tier].n}. Die Einladung liegt in der Post.`);if(scene==='hof')labels()}
 if(now>m.day+2*864e5){m.done=1;m.exp=1;s.next=now+2*864e5;save()}return}
if(lv(G.ans)<4||!G.an.some(a=>a.sp==='dog'))return;
if(!s.next){s.next=now+90000;save();return}
if(now<s.next)return;
const t=s.tier,T=HST[t],day=hsDay0(now)+3*864e5,wd=new Date(day).toLocaleDateString('de-DE',{weekday:'long'});
letter({k:'show',tier:t,day,dog:0,from:'Hundeverein '+((LOCD[G.loc]||{}).n||''),sub:'Einladung: '+T.n,
 txt:`Hallo! Wir laden dich herzlich zur ${T.n} ein. Sie findet am ${wd} statt, also in drei Tagen. Melde einen deiner Hunde an und übe vorher mit ihm: Gehorsam, Parcours und Auftreten. Die Richter vergeben in jeder Runde bis zu 10 Punkte.${t?' Diesmal treten erfahrenere Hundeführer gegen dich an.':' Gegen dich treten andere Hundeführer aus der Gegend an.'}`});
s.next=0;save()}
setInterval(hsTick,30000);setTimeout(hsTick,6000);

/* Einladung in der Post */
const _letterH=DLG.letter;DLG.letter=id=>{const m=G.mail.find(q=>String(q.id)===String(id));if(!m||m.k!=='show')return _letterH(id);m.read=1;save();
const back='<div class="btns"><button class="px alt" data-a="mail">Zurück zur Post</button></div>',now=Date.now();
let h=`<p class="mut">Von: ${esc(m.from)}</p><h2>${esc(m.sub)}</h2><div class="letter"><p>${esc(m.txt)}</p></div>`;
if(m.exp)return h+'<p class="mut">Leider verpasst. Der Verein lädt dich bald wieder ein.</p>'+back;
if(m.done)return h+`<p class="mut">Vorbei.${m.res?` Du bist Platz ${m.res} von 5 geworden.`:''}</p>`+back;
if(m.loc!==G.loc)return h+`<p class="msg">Die Show ist beim ${esc(LOCD[m.loc].t)}. Reise dorthin, um teilzunehmen.</p>`+back;
const dl=Math.ceil((m.day-hsDay0(now))/864e5),day=new Date(m.day).toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
h+=`<p class="mut">Termin: ${day}${now>=m.day?', also heute.':dl===1?', also morgen.':`, noch ${dl} Tage.`}</p>`;
const dogs=G.an.filter(a=>a.sp==='dog'),a=A(m.dog);
if(!dogs.length)return h+'<p class="msg">Du hast gerade keinen Hund im Tierheim.</p>'+back;
h+=`<b>${a?'Angemeldet':'Welchen Hund meldest du an?'}</b><div class="alist">${dogs.map(d=>{const s=hsSk(d),on=a&&a.id===d.id;return`<button class="arow${on?' hson':''}" data-a="hsdog" data-v="${d.id}"><img src="${portraitA(d)}" alt=""><span><b>${esc(d.name)}</b>${on?' · angemeldet':''}<br><span class="mut">Gehorsam ${s.geh} · Parcours ${s.agi} · Auftreten ${s.auf} · Vertrauen ${d.trust}</span></span></button>`}).join('')}</div>`;
if(a)h+=`<div class="btns"><button class="px" data-a="hstr" data-v="${a.id}">Mit ${esc(a.name)} trainieren</button>${now>=m.day?`<button class="px grn" data-a="hsgo" data-v="${m.id}">Zur Show</button>`:''}</div>${now<m.day?'<p class="mut">Am Tag der Show kannst du hier hingehen.</p>':''}`;
return h+back};
H.hsdog=v=>{const m=D&&D.k==='letter'&&G.mail.find(q=>String(q.id)===String(D.v));if(!m||m.k!=='show'||m.done)return;m.dog=Number(v);save();renderD()};

/* Training */
DLG.hstr=id=>{const a=A(id);if(!a)return'';const s=hsSk(a),l=hsLeft(a);
return`<div class="dh"><img class="por" src="${portraitA(a)}" alt=""><div><h2>Training mit ${esc(a.name)}</h2><div class="mut">Für die Hundeshow</div></div></div>
${HSK.map(k=>`<div class="mut">${HSD[k]} ${s[k]} von 100</div>${bar(s[k])}`).join('')}<div class="mut">Vertrauen ${a.trust} von 100 (zählt beim Auftreten mit)</div>
<p class="mut">${l?`Heute noch ${l} von ${HSTR} Trainings.`:`Für heute ist ${esc(a.name)} müde. Morgen geht es weiter.`} Je besser du spielst, desto mehr lernt ${esc(a.name)}.</p>
<div class="btns">${HSK.map(k=>`<button class="px" data-a="hsplay" data-v="${k}"${l?'':' disabled'}>${k==='auf'?'Bürsten':HSD[k]} üben</button>`).join('')}</div>
<div class="btns">${D&&D.back?`<button class="px alt" data-a="lread" data-v="${D.back}">Zurück zur Einladung</button>`:`<button class="px alt" data-a="hsan" data-v="${a.id}">Zurück</button>`}</div>`};
H.hstr=v=>{const back=D&&D.k==='letter'?D.v:D&&D.k==='hstr'?D.back:null;openD('hstr',Number(v));D.back=back;renderD()};
H.hsan=v=>openD('animal',Number(v));
H.hsplay=g=>{const a=D&&A(D.v);if(!a||!HSK.includes(g)||hsLeft(a)<1)return;hgOpen({g,a,mode:'tr',back:D.back})};
const _animalH=DLG.animal;DLG.animal=id=>{const h=_animalH(id),a=A(id);if(!h||!a||a.sp!=='dog'||lv(G.ans)<4)return h;return h.replace('<button class="px alt" data-a="inout">',`<button class="px" data-a="hstr" data-v="${a.id}">Training</button><button class="px alt" data-a="inout">`)};

/* Minispiele (Vollbild wie der Parcours) */
let HG=null;
const HGI={geh:a=>`Oben steht ein Kommando. Tippe schnell auf den passenden Knopf. Je mehr ${esc(a.name)} geübt hat, desto öfter hört ${esc(a.name)} auf dich.`,
agi:a=>`Tippe irgendwo, damit ${esc(a.name)} springt. Am schönsten ist es, wenn ${esc(a.name)} ganz oben über der Stange ist.`,
auf:a=>`Im Fell sind Knoten. Tippe sie an, bevor sie wieder verschwinden.`};
function hgOpen(o){closeD();hgClose();const a=o.a;HG=Object.assign(o,{ph:'intro',sc:[],i:0});const el=document.createElement('div');el.id='hsg';
el.innerHTML=`<div class="pkt"><b>${o.mode==='show'?esc(HST[o.tier].n)+': ':''}${HSD[o.g]} mit ${esc(a.name)}</b><span id="hss"></span><button class="px alt" data-a="hsx">${o.mode==='show'?'Aufgeben':'Aufhören'}</button></div><div id="hsb"></div><p id="hsh">${HGI[o.g](a)} <button class="px grn" data-a="hsgs">Start</button></p>`;
$('#stage').appendChild(el);const b=$('#hsb');
if(o.g==='geh')b.innerHTML=`<div id="hsq">&nbsp;</div><canvas id="hsc" width="160" height="70"></canvas><div class="tb" id="hstb"><i style="width:100%"></i></div><div class="btns hscm">${Object.entries(HSCMD).map(([k,n])=>`<button class="px" data-a="hscmd" data-v="${k}">${n}</button>`).join('')}</div>`;
else if(o.g==='agi')b.innerHTML='<canvas id="hsc" width="320" height="120"></canvas>';
else b.innerHTML=`<div id="hsf"><img src="${portraitA(a)}" alt=""></div><div class="tb" id="hstb"><i style="width:100%"></i></div>`;
el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();if(HG&&HG.g==='agi'&&HG.ph==='run'&&HG.y===0)HG.vy=-(165+hsSk(HG.a).agi*.4)});
hgDraw(performance.now());}
function hgClose(){HG=null;const o=$('#hsg');if(o)o.remove()}
H.hsgs=()=>{const g=HG;if(!g||g.ph!=='intro')return;if(g.mode==='tr'){if(hsLeft(g.a)<1)return;hsUse(g.a);save()}g.ph='run';g.last=performance.now();g.t=0;$('#hsh').innerHTML='&nbsp;';
const T=g.mode==='show'?g.tier:0;
if(g.g==='geh'){g.n=g.mode==='show'?6:5;g.W=2.4-.2*T;hgAsk()}
else if(g.g==='agi'){g.n=g.mode==='show'?7:6;g.sp=85+10*T;g.y=0;g.vy=0;g.ob=[];g.next=60;g.made=0;g.fr=0;g.dist=0}
else{g.dur=9;g.ev=.58-.04*T;g.life=1.5-.12*T;g.nx=.3;g.spawn=0;g.ok=0;g.kn=[]}
requestAnimationFrame(hgLoop)};
function hgAsk(){const g=HG;g.cmd=pick(Object.keys(HSCMD).filter(k=>k!==g.cmd));g.t0=performance.now();g.st='ask';g.pose='sit';$('#hsq').textContent=`${g.a.name}, ${HSCMD[g.cmd]}!`;$('#hss').textContent=`${g.i+1} von ${g.n}`}
H.hscmd=v=>{const g=HG;if(!g||g.g!=='geh'||g.st!=='ask')return;const dt=(performance.now()-g.t0)/1000,a=g.a;let sc,msg;
if(v!==g.cmd){sc=0;msg='Das war das falsche Kommando.';g.pose='bark'}
else if(Math.random()<.5+hsSk(a).geh/220+a.trust/600){sc=Math.round(100-45*Math.min(1,dt/g.W));msg='Brav!';g.pose=v==='platz'?'sleep':v==='pfote'?'swipe':v==='dreh'?'dreh':'sit'}
else{sc=15;msg=`${a.name} schnüffelt lieber am Boden.`;g.pose='walk0'}
hgRes(sc,msg)};
function hgRes(sc,msg){const g=HG;g.sc.push(sc);g.st='show';g.ts=performance.now();$('#hsq').textContent=msg}
function hgLoop(now){const g=HG;if(!g||!$('#hsg')||g.ph!=='run')return;const dt=Math.min(.05,(now-g.last)/1000);g.last=now;g.t+=dt;
if(g.g==='geh'){if(g.st==='ask'){const f=1-(now-g.t0)/1000/g.W;$('#hstb i').style.width=Math.max(0,f*100)+'%';if(f<=0){g.pose='walk0';hgRes(0,'Zu langsam.')}}
 else if(now-g.ts>950){g.i++;if(g.i>=g.n)return hgEnd();hgAsk()}}
else if(g.g==='agi'){const GY=98;g.vy+=520*dt;g.y=Math.min(0,g.y+g.vy*dt);if(g.y===0)g.vy=0;g.fr+=dt*g.sp/40;g.dist+=g.sp*dt*.5;
 g.next-=g.sp*dt;if(g.next<=0&&g.made<g.n){g.ob.push({x:330,d:0});g.made++;g.next=120+Math.random()*80}
 g.ob.forEach(o=>{o.x-=g.sp*dt;if(!o.d&&o.x<60&&o.x>48){if(g.y<-12){o.d=1;g.sc.push(g.y<-22?100:75)}else{o.d=2;g.sc.push(0)}}});
 g.ob=g.ob.filter(o=>o.x>-20);$('#hss').textContent=`${g.sc.length} von ${g.n}`;if(g.made>=g.n&&!g.ob.length)return hgEnd()}
else{const f=$('#hsf');g.nx-=dt;if(g.t<g.dur&&g.nx<=0){g.nx=g.ev;g.spawn++;const k=document.createElement('button');k.className='hsk';k.dataset.a='hsknot';k.dataset.v=g.spawn;k.style.left=(18+Math.random()*64)+'%';k.style.top=(22+Math.random()*58)+'%';f.appendChild(k);g.kn.push({id:g.spawn,t:g.t,el:k})}
 g.kn=g.kn.filter(k=>{if(g.t-k.t>g.life){k.el.remove();return false}return true});$('#hstb i').style.width=Math.max(0,100-g.t/g.dur*100)+'%';$('#hss').textContent=`${g.ok} Knoten`;
 if(g.t>=g.dur+g.life){g.sc=[g.spawn?Math.round(g.ok/g.spawn*100):0];return hgEnd()}}
hgDraw(now);requestAnimationFrame(hgLoop)}
H.hsknot=v=>{const g=HG;if(!g||g.g!=='auf'||g.ph!=='run')return;const i=g.kn.findIndex(k=>String(k.id)===String(v));if(i<0)return;g.kn[i].el.remove();g.kn.splice(i,1);g.ok++};
function hgDraw(now){const g=HG,c=$('#hsc');if(!g||!c)return;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
if(g.g==='geh'){x.fillStyle='#b8d8f0';x.fillRect(0,0,160,70);x.fillStyle=GSA()[0];x.fillRect(0,46,160,24);Rr(x,'#c98a52',0,44,160,2);
 let pose=g.pose||'sit',fl=0;if(pose==='dreh'){fl=Math.floor(now/120)%2;pose='walk0'}else if(pose==='walk0'&&g.st==='show')pose=Math.floor(now/250)%2?'walk1':'walk0';
 const s=aSprA(g.a,pose,fl),w=s.width*2,h=s.height*2;x.fillStyle='rgba(0,0,0,.2)';x.fillRect(80-w/2+4,60,w-8,3);x.drawImage(s,Math.round(80-w/2),62-h,w,h);return}
if(g.g==='agi'){const GY=98;x.fillStyle=season()==='wi'?'#dfe8f0':'#b8d8f0';x.fillRect(0,0,320,120);for(let i=0;i<320;i+=12)Rr(x,'#a8693a',(i-((g.dist||0)|0)%12+12)%332-12,34,8,12);Rr(x,'#c98a52',0,40,320,2);
 x.fillStyle=GSA()[0];x.fillRect(0,44,320,76);Rr(x,'#8aa060',0,GY+2,320,20);
 (g.ob||[]).forEach(o=>{const a=Math.round(o.x);Rr(x,'#f4f0e9',a,GY-12,2,14);Rr(x,'#f4f0e9',a+10,GY-12,2,14);if(o.d===2){Rr(x,'#c8462c',a-2,GY,14,2)}else for(let i=0;i<3;i++)Rr(x,i%2?'#f4f0e9':'#c8462c',a+i*4,GY-12,4,2)});
 const run=g.ph==='run',sp=aSprA(g.a,!run?'sit':g.y<0?'walk1':Math.floor(g.fr||0)%2?'walk1':'walk0',0);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(48,GY+1,22,2);x.drawImage(sp,Math.round(60-sp.width/2),Math.round(GY+2-sp.height+(g.y||0)))}}
function hgEnd(){const g=HG;g.ph='end';const perf=g.sc.length?Math.round(g.sc.reduce((s,v)=>s+v,0)/(g.g==='auf'?1:g.n)):0,a=g.a;g.perf=perf;let msg;
if(g.mode==='tr'){const s=hsSk(a),gain=Math.max(1,Math.round(perf/100*9*(1-s[g.g]/110)));s[g.g]=Math.min(100,s[g.g]+gain);if(a.trust<100)a.trust++;save();
 msg=`<b>${perf} von 100 Punkten.</b> ${HSD[g.g]} +${gain}, jetzt ${s[g.g]}. Heute noch ${hsLeft(a)} Trainings.`}
else{const sc=hsScore(g.g,a,perf);HS.me[g.g]=sc;HS.r++;HS.ph='res';msg=`<b>Geschafft.</b> Die Richter beraten …`}
$('#hsh').innerHTML=`${msg} <button class="px grn" data-a="hsge">Weiter</button>`;hgDraw(performance.now())}
H.hsge=()=>{const g=HG;if(!g)return;hgClose();if(g.mode==='tr'){openD('hstr',g.a.id);D.back=g.back;renderD()}else openD('hshow')};
H.hsx=()=>{const g=HG;if(!g)return;if(g.mode==='show'&&g.ph!=='end'){if(g.ph==='intro'){hgClose();openD('hshow');return}while(g.sc.length<(g.g==='auf'?1:g.n))g.sc.push(0);if(g.g==='auf')g.sc=[g.spawn?Math.round(g.ok/g.spawn*100):0];hgEnd();return}hgClose();if(g.mode==='tr'){openD('hstr',g.a.id);D.back=g.back;renderD()}else openD('hshow')};

/* Die Show */
let HS=null;
function hsAI(t){const T=HST[t],ns=HSN.slice().sort(()=>Math.random()-.5),ds=HSDN.slice().sort(()=>Math.random()-.5),cs=Object.keys(COATS.dog).filter(k=>COATS.dog[k].r!=='m');
return[0,1,2,3].map(i=>({who:ns[i],dog:ds[i],c:pick(cs),b:rnd(T.lo,T.hi),sc:{}}))}
H.hsgo=v=>{const m=G.mail.find(q=>String(q.id)===String(v));if(!m||m.k!=='show'||m.done||Date.now()<m.day||m.loc!==G.loc)return;const a=A(m.dog);if(!a)return;
if(!HS||HS.mid!==m.id)HS={mid:m.id,tier:m.tier,a,r:0,me:{},ai:hsAI(m.tier),ph:'intro'};openD('hshow')};
H.hsrun=()=>{if(!HS||HS.r>=3)return;const g=HSK[HS.r];HS.ai.forEach(o=>{if(o.sc[g]==null)o.sc[g]=Math.round(Math.max(0,Math.min(100,o.b+rnd(-8,8))))});hgOpen({g,a:HS.a,mode:'show',tier:HS.tier})};
function hsTot(o){return HSK.reduce((s,k)=>s+(o.sc?o.sc[k]||0:o[k]||0),0)}
function hsTable(upto){const rows=[{me:1,who:'dir',dog:HS.a.name,sc:HS.me}].concat(HS.ai.map(o=>({who:o.who,dog:o.dog,c:o.c,sc:o.sc})));
rows.forEach(r=>{r.tot=HSK.slice(0,upto).reduce((s,k)=>s+(r.sc[k]||0),0)});rows.sort((p,q)=>q.tot-p.tot||(q.me?1:0)-(p.me?1:0));
return`<div class="alist">${rows.map((r,i)=>`<div class="arow${r.me?' hson':''}"><b style="width:22px">${i+1}.</b><img src="${r.me?portraitA(HS.a):portrait('dog',r.c,1)}" alt=""><span><b>${esc(r.dog)}</b> <span class="mut">mit ${esc(r.who)}</span><br><span class="mut">${HSK.slice(0,upto).map(k=>`${HSD[k]} ${hsP(r.sc[k]||0)}`).join(' · ')}</span></span><b>${hsP(r.tot)}</b></div>`).join('')}</div>`}
DLG.hshow=()=>{if(!HS)return'';const T=HST[HS.tier],a=HS.a,s=hsSk(a);
if(HS.ph==='intro')return`<h2>${T.n}</h2><p>Willkommen auf dem Platz! Drei Runden: Gehorsam, Parcours und Auftreten. Die Richter geben je bis zu 10 Punkte. Am Ende gewinnt die höchste Summe.</p>
<div class="dh"><img class="por" src="${portraitA(a)}" alt=""><div><b>Du mit ${esc(a.name)}</b><div class="mut">Gehorsam ${s.geh} · Parcours ${s.agi} · Auftreten ${s.auf} · Vertrauen ${a.trust}</div></div></div>
<b>Deine Gegner</b><div class="alist">${HS.ai.map(o=>`<div class="arow"><img src="${portrait('dog',o.c,1)}" alt=""><span><b>${esc(o.dog)}</b><br><span class="mut">mit ${esc(o.who)}</span></span></div>`).join('')}</div>
<div class="btns"><button class="px grn" data-a="hsrun">Erste Runde: Gehorsam</button></div>`;
if(HS.ph==='res'){const g=HSK[HS.r-1];return`<h2>${T.n}: Runde ${HS.r} von 3</h2><p>${HSD[g]}: Du bekommst <b>${hsP(HS.me[g])} Punkte</b>.</p>${hsTable(HS.r)}
<div class="btns">${HS.r<3?`<button class="px grn" data-a="hsrun">Nächste Runde: ${HSD[HSK[HS.r]]}</button>`:'<button class="px grn" data-a="hsfin">Zur Siegerehrung</button>'}</div>`}
return`<h2>${T.n}: Siegerehrung</h2><p class="msg">${HS.place===1?`Gewonnen! ${esc(a.name)} ist Sieger der ${T.n}.`:HS.place<=3?`Platz ${HS.place}! Ein Platz auf dem Treppchen.`:`Platz ${HS.place}. Beim nächsten Mal klappt es besser, übt weiter.`}</p>${hsTable(3)}<p>${HS.rew}</p><div class="btns"><button class="px grn" data-a="dclose">Fertig</button></div>`};
H.hsfin=()=>{if(!HS||HS.r<3||HS.ph==='fin')return;const st=hsSt(),T=HST[HS.tier],a=HS.a,me=hsTot(HS.me);const place=1+HS.ai.filter(o=>hsTot(o)>me).length;HS.place=place;
const f=place===1?1:place===2?.5:place===3?.3:0,tal=f?Math.round(T.tal*f):20,ans=Math.round(T.ans*f),o=lv(G.ans);G.taler+=tal;if(ans){G.ans+=ans;lvlCheck(o)}if(place<=3&&typeof repAdd==='function')repAdd(place===1?8:place===2?5:3);
const sk=hsSk(a);HSK.forEach(k=>sk[k]=Math.min(100,sk[k]+2));let r=`Belohnung: ${tal} Taler${ans?`, ${ans} Ansehen`:''}.`;
if(place===1){G.inv.rosette=(G.inv.rosette||0)+1;st.wins=(st.wins||0)+1;r+=' Dazu eine Siegerschleife für die Tasche.';if(st.tier<HST.length-1){st.tier++;r+=` Ab jetzt wirst du zur ${HST[st.tier].n} eingeladen.`}}
r+=` ${esc(a.name)} hat auf der Show dazugelernt: +2 in allen Bereichen.`;HS.rew=r;
const m=G.mail.find(q=>q.id===HS.mid);if(m){m.done=1;m.res=place}st.next=Date.now()+rnd(2,4)*864e5;HS.ph='fin';save();hud();goalPill();renderD()};
const _closeH=closeD;closeD=function(){if(HS&&HS.ph==='fin'&&D&&D.k==='hshow')HS=null;_closeH()};

/* Siegerschleife */
Object.assign(ACC,{rosette:{n:'Siegerschleife',s:'n',r:'l',ev:'hs'}});
const _accDrawH=accDraw;accDraw=function(x,k,p,fr){return _accDrawH(x,k==='rosette'?'fliege':k,p,fr)};

(()=>{const st=document.createElement('style');st.textContent=`#hsg{position:absolute;inset:0;z-index:6;background:rgba(20,14,8,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:calc(env(safe-area-inset-top) + 8px) calc(env(safe-area-inset-right) + 10px) calc(env(safe-area-inset-bottom) + 8px) calc(env(safe-area-inset-left) + 10px);color:var(--par);touch-action:none}
#hsg .pkt{width:min(100%,560px)}#hsb{width:min(100%,560px);display:flex;flex-direction:column;align-items:center;gap:6px}#hsb .tb{width:100%}
#hsc{width:100%;max-height:calc(100vh - 200px);object-fit:contain;image-rendering:pixelated;border:3px solid var(--wood2)}
#hsq{font-size:20px;font-weight:600;min-height:26px;text-align:center}.hscm{justify-content:center}#hsh{margin:0;text-align:center;max-width:560px}
#hsf{position:relative;width:min(70vw,calc(100vh - 170px),300px);aspect-ratio:1;background:#e9f1dc;border:3px solid var(--wood2)}#hsf img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated}
.hsk{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #6b4428;background:radial-gradient(circle,#c79a62 30%,#8a5a30 70%);cursor:pointer;padding:0;animation:hskp .25s ease-out}
@keyframes hskp{from{transform:scale(.3)}to{transform:scale(1)}}.arow.hson{border-color:#d4a514;background:#fff4c8}`;document.head.appendChild(st)})();
