'use strict';
/* Tierheim, dritte Erweiterung: echter Start mit Brief und Aufräumen, Post mit Rechnungen und Aufträgen,
   Ziele je Standort, Standorte Dorf, Strand und Stadt mit eigener Nachtwache, Hundeklappe */

/* ---------- neue Bilder ---------- */
Object.assign(PROPS,{
palm:()=>bake(28,44,x=>{Rr(x,'#8a6a42',12,14,4,28);for(let i=0;i<6;i++)Rr(x,'#6e5232',12,16+i*4,4,1);Pg(x,'#2f7a3a',[14,12,0,18,4,10]);Pg(x,'#3d9445',[14,12,28,18,24,9]);Pg(x,'#2f7a3a',[14,12,6,2,12,4]);Pg(x,'#3d9445',[14,12,22,2,17,4]);E(x,'#6b4428',15,13,2,2)},['#8a6a42','#6e5232','#2f7a3a','#3d9445','#6b4428']),
umb:()=>bake(24,30,x=>{Rr(x,'#e8e0c8',11,8,2,22);Pg(x,'#d8463a',[0,10,12,1,24,10]);Pg(x,'#f4f0e9',[6,10,12,1,9,10]);Pg(x,'#f4f0e9',[15,10,12,1,18,10]);E(x,'#c9b06a',12,28,8,2)},['#e8e0c8','#d8463a','#f4f0e9','#c9b06a']),
crate:()=>bake(16,16,x=>{Rr(x,'#a8793a',1,3,14,12);Rr(x,'#8a5a2a',1,3,14,2);Rr(x,'#8a5a2a',1,8,14,1);Rr(x,'#8a5a2a',7,3,2,12)},['#a8793a','#8a5a2a']),
boat:()=>bake(30,18,x=>{Pg(x,'#a8693a',[0,8,30,8,25,16,5,16]);Rr(x,'#8a5a34',3,8,24,2);Rr(x,'#f4f0e9',13,0,2,9);Pg(x,'#f4f0e9',[15,1,24,8,15,8])},['#a8693a','#8a5a34','#f4f0e9']),
bin:()=>bake(14,18,x=>{Rr(x,'#4f6a5a',2,5,10,12);Rr(x,'#3e5548',1,3,12,3);Rr(x,'#3e5548',5,1,4,2);Rr(x,'#5f7f6c',4,7,1,8);Rr(x,'#5f7f6c',8,7,1,8)},['#4f6a5a','#3e5548','#5f7f6c']),
car:()=>bake(30,20,x=>{Rr(x,'#b5483a',1,8,28,8);Pg(x,'#b5483a',[6,8,9,2,21,2,24,8]);Rr(x,'#bfe0f0',9,3,5,5);Rr(x,'#bfe0f0',16,3,5,5);E(x,'#2a2a30',7,16,3,3);E(x,'#2a2a30',23,16,3,3);Rr(x,'#f2c94c',27,10,2,2)},['#b5483a','#bfe0f0','#2a2a30','#f2c94c'])});

/* ---------- Standorte ---------- */
const LOCD={dorf:{n:'Dorf',t:'Tierheim im Dorf',d:'Das kleine Tierheim deiner Tante Hilde am Dorfrand.'},
strand:{n:'Strand',t:'Strandhaus',d:'Ein Tierheim direkt am Meer. Völlig überfüllt, dort wurde lange niemand vermittelt. Familien kommen hier aber oft vorbei.'},
stadt:{n:'Stadt',t:'Stadttierheim',d:'Mitten in der Stadt. Viele kranke Tiere, der Tierarzt ist teurer und die Rechnungen höher. Hier musst du gut rechnen.'}};
const LORD=['dorf','strand','stadt'];
const LOCF=['fur','rep','idl','an','req','built','cap','biz','deco','ans','stray','tdr','td','rqt','thn','grave','gs','clean','intro','flap','bt','qt'];
G.loc=G.loc||'dorf';G.locs=G.locs||{};G.locs.dorf=G.locs.dorf||{};G.locs.dorf.un=1;G.mail=G.mail||[];G.gs=G.gs||{ad:0,heal:0,wv:0,care:0,take:0};
const locM=k=>G.locs[k]||(G.locs[k]={});
function locStore(){const o=locM(G.loc);LOCF.forEach(f=>{o[f]=G[f]})}
function locLoad(k){const o=locM(k);LOCF.forEach(f=>{G[f]=o[f]});G.loc=k}
function mkAnimal(sp,sick){const cs=Object.keys(COATS[sp]).filter(c=>!(COATS[sp]?.[c]||{}).x),w={g:60,s:26,e:11,l:3};let tot=cs.reduce((s,c)=>s+w[(COATS[sp]?.[c]||{}).r],0),r=Math.random()*tot,c=cs[0];for(const q of cs){r-=w[(COATS[sp]?.[q]||{}).r];if(r<0){c=q;break}}
const t1=pick(TRAITS),t2=pick(TRAITS.filter(t=>t!==t1));const a={id:G.aid++,sp,c,name:pick(NAMES[sp]),tr:[t1,t2],trust:Math.round(rnd(8,45)),col:Math.random()<.3?1:0,born:rollAge(sp)};if(sick)a.kr=pick(['floh','zahn','pfote','erk']);if(!G.seen.includes(sp+':'+c))G.seen.push(sp+':'+c);return a}
function locInit(k){const o=locM(k);o.ans=0;o.rep=k==='strand'?40:15;o.idl=0;o.biz={};o.deco=[];o.stray=null;o.tdr=null;o.td={};o.grave=[];o.gs={ad:0,heal:0,wv:0,care:0,take:0};o.clean=[];o.intro=9;o.flap=0;o.thn=LOCD[k].t;o.req=[];o.rqt=Date.now()+60000;o.bt=Date.now()+2*864e5;o.qt=Date.now()+5*60000;
if(k==='strand'){o.built={cat:1,dog:1,rab:1,hed:0,owl:0,cg:0,dr:0,pond:0};o.cap={cat:3,dog:3,rab:2,hed:2,owl:2};o.an=[...Array(4)].map(()=>mkAnimal('cat')).concat([...Array(4)].map(()=>mkAnimal('dog')),[...Array(3)].map(()=>mkAnimal('rab')))}
if(k==='stadt'){o.built={cat:1,dog:1,rab:0,hed:0,owl:0,cg:0,dr:0,pond:0};o.cap={cat:4,dog:3,rab:2,hed:2,owl:2};o.an=[...Array(4)].map((_,i)=>mkAnimal('cat',i<3)).concat([...Array(3)].map((_,i)=>mkAnimal('dog',i<2)))}}
function applyLoc(){MAPS.length=0;MAPS.push(...LMAPS[G.loc]);MSEL=0;N=null;MAPS2.hof.n=thName();for(const k in ENT)delete ENT[k];G.an.forEach(ent);STRAY=null;mkStray();if(STRAY){STRAY.x=232;STRAY.arr=1}mkVis();VIS.forEach((v,i)=>{v.x=276+i*24;v.mv=0});HB=null;for(const k in RB)delete RB[k];hofBg();hud();goalPill();enter('hof')}
function travel(k){if(k===G.loc||!locM(k).un)return;locStore();if(!locM(k).an)locInit(k);locLoad(k);closeD();applyLoc();save();setTimeout(()=>toast(`Willkommen im ${thName()}.`),400);if(!locM(k).seen){locM(k).seen=1;setTimeout(()=>openD('arrive',k),900)}}
DLG.arrive=k=>`<h2>${esc(LOCD[k].t)}</h2><p>${esc(LOCD[k].d)}</p><p class="mut">Dein Ziel hier siehst du oben links unter der Stufe. Dein anderes Tierheim läuft weiter und schickt dir Spenden per Post. Wechseln kannst du jederzeit im Menü unter Standorte.</p><div class="btns"><button class="px grn" data-a="dclose">Los geht’s</button></div>`;
DLG.prest=()=>`<h2>Standorte</h2><div class="alist">${LORD.map(k=>{const o=locM(k),cur=k===G.loc;return`<div class="arow"><span><b>${esc((cur?G.thn:o.thn)||LOCD[k].t)}</b> <span class="mut">${LOCD[k].n}</span><br><span class="mut">${!o.un?'Noch gesperrt. Schließe zuerst die Ziele im vorigen Tierheim ab.':o.done?'Ziele geschafft, bringt dir Spenden.':cur?'Hier bist du gerade.':esc(LOCD[k].d)}</span></span>${o.un&&!cur?`<button class="px grn" data-a="travel" data-v="${k}">Hinreisen</button>`:''}</div>`}).join('')}</div><p class="mut">Jeder geschaffte Standort gibt dauerhaft +25 % auf Taler und Belohnungen. Tiere, Gebäude und Deko bleiben an ihrem Ort, Taler, Futter, Herzen und deine Tasche nimmst du mit.</p>`;
H.travel=v=>travel(v);
const _menu3=DLG.menu;DLG.menu=v=>_menu3(v).replace(/Neues Tierheim[^<]*/,'Standorte');
G.pr=LORD.filter(k=>locM(k).done).length;

/* Aussehen des Hofs je Standort */
const LSKIN={strand:['#e8d49a','#dcc483','#cfb46e','#f2e2b0'],stadt:['#b3aea4','#a6a197','#99948a','#c0bbb1']};
const GRASS=[['#80bc56','#6caa48','#5e9a40','#9ad470'],GDAY,['#9aa64e','#86903f','#6f7a34','#b0b45e'],['#86bf5c','#72ab4c','#5a9440','#9fd070'],['#a4ac56','#8e9644','#76803a','#b8bc66']];
const SNOW=[['#eef3f8','#dde6ef','#cdd8e4','#ffffff']];
const _hofBg3=hofBg;hofBg=function(){const r=_hofBg3();locSkin();return r};
function locSkin(){if(!HB||G.loc==='dorf'||!LSKIN[G.loc])return;const x=HB.getContext('2d'),im=x.getImageData(0,0,480,320),d=im.data,M=new Map(),T2=LSKIN[G.loc].map(hx);
(G.loc==='strand'?GRASS.concat(SNOW):GRASS).forEach(P=>P.forEach((c,i)=>{const v=hx(c);M.set((v[0]<<16)|(v[1]<<8)|v[2],T2[i])}));
for(let i=0;i<d.length;i+=4){const t=M.get((d[i]<<16)|(d[i+1]<<8)|d[i+2]);if(t){d[i]=t[0];d[i+1]=t[1];d[i+2]=t[2]}}x.putImageData(im,0,0);const r=rng(5);
if(G.loc==='strand'){Rr(x,'#3f86bc',0,294,480,26);for(let i=0;i<120;i++)dot(x,pick(['#8fd0f0','#5aa8d8','#2f6fa0']),r()*480|0,296+r()*24|0,4,1);for(let i=0;i<480;i+=3)dot(x,'#f4f8fc',i,294+(i%6?0:1),3,2);x.drawImage(prop('palm'),20,224);x.drawImage(prop('palm'),436,224);x.drawImage(prop('umb'),110,232)}
if(G.loc==='stadt'){for(let i=0;i<480;i+=60){x.drawImage(prop('car'),i+14,292)}x.drawImage(prop('bin'),300,238);x.drawImage(prop('bin'),150,238)}}
const _thName=thName;

/* ---------- Ziele je Standort ---------- */
const capSum=()=>['cat','dog','rab','hed','owl'].reduce((s,k)=>s+(G.built[k]||k==='cat'||k==='dog'?G.cap[k]:0),0);
const unpaid=()=>G.mail.filter(m=>m.k==='bill'&&!m.done&&m.loc===G.loc).length;
function goals(){const L=lv(G.ans),g=G.gs||{};if(G.loc==='strand')return[['Tiere vermitteln',g.ad||0,12],['Nicht mehr überfüllt',G.an.length<=capSum()?1:0,1,`${G.an.length} Tiere, ${capSum()} Plätze`],['Stufe erreichen',L,4]];
if(G.loc==='stadt')return[['Kranke Tiere heilen',g.heal||0,8],['Tiere vermitteln',g.ad||0,10],['Stufe erreichen',L,4],['Keine offenen Rechnungen',unpaid()?0:1,1]];
return[['Tierheim aufräumen',CLEANN-(G.clean||[]).length,CLEANN],['Tiere vermitteln',g.ad||0,5],['Futterküche eröffnen',G.biz&&G.biz.kueche?1:0,1],['Stufe erreichen',L,5]]}
function goalCheck(){const o=locM(G.loc);if(o.done||(G.intro!=null&&G.intro<3))return;if(goals().every(([_,c,n])=>c>=n)){o.done=1;o.it=Date.now();G.pr=LORD.filter(k=>locM(k).done).length;const nx=LORD[LORD.indexOf(G.loc)+1];if(nx&&!locM(nx).un){locM(nx).un=1;letter({k:'letter',from:'Tierschutzverband',sub:nx==='strand'?'Hilfe am Strand gesucht':'Notruf aus der Stadt',txt:nx==='strand'?`Hallo ${G.pl.name}, dein Tierheim läuft großartig. Am Strand gibt es ein Tierheim, das völlig überfüllt ist. Die Leiterin ist krank geworden und niemand hat dort vermittelt. Kannst du übernehmen? Dein Tierheim im Dorf läuft weiter und schickt dir regelmäßig Spenden. Reisen kannst du im Menü unter Standorte.`:`Hallo ${G.pl.name}, du hast das Strandhaus gerettet. Jetzt brauchen wir dich in der Stadt: Dort kommen viele kranke Tiere an, und das Geld ist knapp. Überleg gut, wofür du Taler ausgibst. Reisen kannst du im Menü unter Standorte.`})}else if(!nx)letter({k:'letter',from:'Tierschutzverband',sub:'Danke!',txt:`Alle drei Tierheime laufen. Du kannst zwischen ihnen wechseln, wann du willst. Jedes bringt dir Spenden.`});save();toast(`Alle Ziele geschafft! ${G.pr*25} % Bonus. Schau in die Post.`);goalPill()}}
function goalPill(){let e=$('#gp');if(!e){e=document.createElement('button');e.id='gp';e.dataset.a='goals';$('#hud').appendChild(e)}const o=locM(G.loc);if(G.intro===0){e.hidden=true;return}e.hidden=false;
if(G.intro===1){e.textContent=`Aufräumen: ${CLEANN-G.clean.length} von ${CLEANN}`;return}if(o.done){e.textContent='Ziele geschafft · Standorte im Menü';return}const g=goals().find(([_,c,n])=>c<n);e.textContent=g?`Ziel: ${g[0]} (${Math.min(g[1],g[2])}/${g[2]})`:'Ziele geschafft'}
DLG.goals=()=>`<h2>Ziele: ${esc(thName())}</h2><div class="alist">${goals().map(([t,c,n,x])=>`<div class="arow"><span class="gk${c>=n?' ok':''}"></span><span><b>${esc(t)}</b><br><span class="mut">${x?esc(x):`${Math.min(c,n)} von ${n}`}</span></span></div>`).join('')}</div><p class="mut">${locM(G.loc).done?'Hier ist alles geschafft. Unter Standorte im Menü kannst du weiterreisen.':'Sind alle Ziele erreicht, wartet ein neuer Standort auf dich.'}</p><div class="btns"><button class="px alt" data-a="prest">Standorte</button></div>`;
H.goals=()=>openD('goals');
setInterval(()=>{goalCheck();goalPill()},5000);

/* ---------- Echter Start ---------- */
const CLEAN0=[{s:'hof',x:96,y:200,k:'laub'},{s:'hof',x:334,y:204,k:'muell'},{s:'hof',x:404,y:176,k:'kiste'},{s:'hof',x:62,y:238,k:'unkraut'},{s:'hof',x:150,y:172,k:'muell'},{s:'hof',x:304,y:240,k:'laub'},{s:'hof',x:430,y:226,k:'unkraut'},{s:'flur',x:150,y:130,k:'staub'},{s:'flur',x:320,y:140,k:'kiste'},{s:'cat',x:200,y:130,k:'staub'},{s:'dog',x:180,y:130,k:'muell'}];
const CLEANN=CLEAN0.length;
function newStart(){Object.assign(G,{taler:60,futter:20,herz:5,ans:0,rep:0,idl:0,box:1,aid:3,req:[],stray:null,intro:0,tut:'w',rqt:null,
an:[{id:1,sp:'cat',c:'rot',name:'Rudi',tr:['verspielt','verfressen'],trust:35,col:1,born:Date.now()-4*YEAR},{id:2,sp:'dog',c:'misch',name:'Balu',tr:['mutig','verschmust'],trust:30,col:1,born:Date.now()-6*YEAR}],
cap:{cat:2,dog:2,rab:2,hed:2,owl:2},built:{cat:1,dog:1,rab:0,hed:0,owl:0,cg:0,dr:0,pond:0},seen:['cat:rot','dog:misch'],
clean:CLEAN0.map((c,i)=>({...c,id:i+1})),gs:{ad:0,heal:0,wv:0,care:0,take:0},bt:Date.now()+2*864e5,qt:Date.now()+20*60000})}
if(G.v3==null){G.v3=1;if(!G.pl&&!window.__oldStart)newStart();else G.intro=9;save()}
const _psave4=H.psave;H.psave=()=>{_psave4();if(G.intro===0&&G.pl){G.tut='w';const b=$('#tut');if(b)b.hidden=true;if(!D)openD('aunt')}};
const _closeD3=closeD;closeD=function(){_closeD3();if(G.intro===0&&G.pl&&!D)setTimeout(()=>{if(!D&&G.intro===0)openD('aunt')},250)};
DLG.aunt=()=>`<div class="letter"><p class="mut">Ein Brief liegt auf der Fußmatte.</p><p>Liebe${G.pl.g==='w'?'':'r'} ${esc(G.pl.name)},</p><p>ich werde langsam zu alt für mein kleines Tierheim. Darum vererbe ich es dir, zusammen mit meinen zwei Lieblingen: dem roten Kater Rudi und Balu, dem gutmütigsten Hund der Welt.</p><p>Ich muss gestehen, es sieht ein bisschen wild aus. Laub, Kisten, Müll. Räum bitte erst einmal auf, dann kommen auch wieder Familien vorbei. Und kümmere dich gut um die beiden.</p><p>Deine Tante Hilde</p><p class="mut">PS: Im Briefkasten am Tor liegt ab jetzt deine Post. Da kommen Rechnungen, Aufträge und ab und zu eine Spende.</p></div><div class="btns"><button class="px grn" data-a="auntok">Ärmel hochkrempeln</button></div>`;
H.auntok=()=>{G.intro=1;save();_closeD3();goalPill();toast('Räum auf: Tippe auf Laub, Kisten und Müll. Auch drinnen im Haus.')};
DLG.aunt2=()=>`<div class="letter"><p>Liebe${G.pl.g==='w'?'':'r'} ${esc(G.pl.name)},</p><p>die Nachbarn haben mir erzählt, wie schön es wieder aussieht. Ich bin so stolz auf dich! Hier sind 100 Taler für den Anfang.</p><p>Bald kommen die ersten Familien ans Tor, und bestimmt läuft dir auch bald ein Tier zu. Für jede Vermittlung bekommst du eine Schutzgebühr, davon lebt das Tierheim. Aber denk an die Rechnungen.</p><p>Deine Tante Hilde</p></div><div class="btns"><button class="px grn" data-a="aunt2ok">100 Taler annehmen</button></div>`;
H.aunt2ok=()=>{if(G.intro!==2)return;G.intro=3;G.taler+=100;G.rqt=Date.now()+90000;G.tut=0;save();hud();_closeD3();goalPill();setTimeout(()=>{if(!G.stray)spawnStray()},45000);setTimeout(()=>{if(typeof tutBox==='function')tutBox()},400)};
const _spawnStray3=spawnStray;spawnStray=function(){if(G.intro!=null&&G.intro<3)return;_spawnStray3()};
/* Aufräum-Stellen zeichnen und antippen */
const CSPR={};function cSpr(k){if(CSPR[k])return CSPR[k];const f={
laub:x=>{E(x,'#a8551e',10,9,9,4);E(x,'#c8743c',8,7,6,3);E(x,'#d9a040',13,6,4,2);dot(x,'#7a4a26',5,9,2,1)},
muell:x=>{E(x,'#2f3a34',9,8,7,6);E(x,'#3e4a43',8,6,4,3);Rr(x,'#c9a578',8,1,2,3);E(x,'#2f3a34',16,11,3,2)},
kiste:x=>{Rr(x,'#a8793a',2,4,13,9);Rr(x,'#8a5a2a',2,4,13,2);Rr(x,'#8a5a2a',7,4,1,9);Pg(x,'#8a5a2a',[12,4,17,0,18,2,14,6])},
unkraut:x=>{for(let i=0;i<6;i++){Rr(x,i%2?'#4f8a3a':'#3a6e2c',3+i*2,4+(i%3),1,9-(i%3))}E(x,'#5f9a3a',9,12,7,2)},
staub:x=>{E(x,'#8a8478',9,10,8,3);E(x,'#a8a296',7,9,4,2);x.strokeStyle='#d8d4cc';x.beginPath();x.moveTo(1,1);x.lineTo(8,6);x.moveTo(1,6);x.lineTo(8,1);x.stroke()}}[k];
return CSPR[k]=bake(20,16,f,['#a8551e','#c8743c','#d9a040','#7a4a26','#2f3a34','#3e4a43','#c9a578','#a8793a','#8a5a2a','#4f8a3a','#3a6e2c','#5f9a3a','#8a8478','#a8a296','#d8d4cc'])}
const _moreList3=moreList;moreList=function(list){_moreList3(list);if(G.intro!==1||!G.clean)return;const now=performance.now();G.clean.filter(c=>c.s===scene).forEach(c=>list.push({y:c.y,f:()=>{const s=cSpr(c.k);X.drawImage(s,Math.round(c.x-s.width/2),Math.round(c.y-s.height+2));const b=Math.round(Math.sin(now/220+c.id)*2);Rr(X,'#fff6c2',c.x-1,c.y-20+b,2,2);Rr(X,'#fff6c2',c.x-3,c.y-18+b,6,1)}}))};
window.moreList=moreList;
const _objs3=objs;objs=function(s){const O=_objs3(s);if(G.intro===1&&G.clean)G.clean.filter(c=>c.s===s).forEach(c=>O.push({rc:[c.x-12,c.y-16,c.x+12,c.y+4],ap:[c.x,c.y+8],lab:'',lp:[c.x,c.y],a:'clean',v:c.id}));
if(s==='hof'){const n=G.mail.filter(m=>!m.read||(!m.done&&(m.k==='bill'||m.k==='income'||(m.k==='quest'&&m.p>=m.n)))).length;O.forEach(o=>{if(o.lab==='Post'&&n)o.lab=`Post (${n})`})}return O};
DLG.clean=id=>{const i=G.clean.findIndex(c=>c.id===Number(id));if(i<0)return'';const c=G.clean[i];G.clean.splice(i,1);const o=lv(G.ans);G.ans+=10;let m='';const r=Math.random();if(c.k==='kiste'&&r<.6){G.futter+=8;m=' In der Kiste war noch Futter: +8.'}else if(r<.35){G.taler+=8;m=' Darunter lagen 8 Taler.'}
for(let k=0;k<8;k++)FX.push({k:'h',x:c.x+rnd(-8,8),y:c.y-6,vy:-rnd(10,18),t:0,d:.7,sc:c.s});save();hud();lvlCheck(o);goalPill();const left=G.clean.length;toast(left?`Aufgeräumt.${m} Noch ${left}.`:`Alles sauber!${m}`);if(!left){G.intro=2;save();setTimeout(()=>openD('aunt2'),900)}return''};
/* Bauen und Deko erst ab Stufe 2 */
const _shop3=H.shop;H.shop=()=>{if(lv(G.ans)<2){closeD();toast('Bauen und Deko gibt es ab Stufe 2. Räum auf und vermittle Tiere.');return}_shop3()};

/* ---------- Post: Briefe, Rechnungen, Aufträge, Spenden ---------- */
function letter(m){m.id=Date.now()+Math.random();m.t=Date.now();m.loc=m.loc||G.loc;G.mail.push(m);if(G.mail.length>40){const old=G.mail.findIndex(q=>q.done||(q.k==='letter'&&q.read));if(old>=0)G.mail.splice(old,1)}save();if(scene==='hof')labels();toast('Neue Post im Briefkasten.')}
const BILLS=[['Stadtwerke','Strom und Wasser',20,4],['Futterlieferant','Futterlieferung',15,5],['Versicherung','Tierhaftpflicht',35,1],['Müllabfuhr','Müllabfuhr',12,1]];
const QP=[{k:'ad',n:2,from:'Lokalzeitung',sub:'Bericht über dein Tierheim',t:'Wir möchten über dein Tierheim berichten! Vermittle in den nächsten zwei Tagen 2 Tiere, dann schreiben wir einen Artikel.',rew:{taler:60,ans:30}},
{k:'care',n:8,from:'Grundschule',sub:'Besuch der Klasse 3b',t:'Unsere Klasse möchte sehen, wie man Tiere versorgt. Versorge 8 Mal deine Tiere (füttern, streicheln, spielen).',rew:{box:1}},
{k:'wv',n:3,from:'Nachbarschaft',sub:'Waschbär-Alarm',t:'Die Waschbärenbande plündert wieder Mülltonnen. Schaffe 3 Wellen in der Nachtwache.',rew:{futter:30,taler:25}},
{k:'heal',n:1,from:'Tierärztin Dr. Ahrens',sub:'Gesundheitscheck',t:'Lass ein krankes Tier behandeln. Für gesunde Tiere finden sich schneller Familien.',rew:{herz:15,taler:20},need:()=>G.an.some(a=>a.kr&&!KR[a.kr].ch)},
{k:'take',n:1,from:'Ordnungsamt',sub:'Fundtier',t:'Ein Fundtier wurde gemeldet. Nimm das nächste zugelaufene Tier bei dir auf.',rew:{taler:35}},
{k:'ad',n:1,from:'Familie Berger',sub:'Dankeskarte',t:'Unser Hund aus deinem Tierheim ist so glücklich! Wir möchten spenden, wenn du noch ein Tier vermittelst.',rew:{taler:45}}];
function rewTxt(r){return[r.taler&&r.taler+' Taler',r.futter&&r.futter+' Futter',r.herz&&r.herz+' Herzen',r.ans&&r.ans+' Ansehen',r.box&&'eine Lumi-Box'].filter(Boolean).join(', ')}
function postTick(){if(!G.pl||(G.intro!=null&&G.intro<3))return;const now=Date.now();
if(!G.bt)G.bt=now+2*864e5;if(now>=G.bt){const b=pick(BILLS),amt=Math.round((b[2]+b[3]*G.an.length)*(G.loc==='stadt'?1.5:1)*(G.loc==='strand'?1.2:1));letter({k:'bill',from:b[0],sub:'Rechnung: '+b[1],txt:`Bitte überweise ${amt} Taler für ${b[1]}. Zahlbar innerhalb von drei Tagen.`,amt,due:now+3*864e5});G.bt=now+rnd(2.5,3.5)*864e5}
G.mail.forEach(m=>{if(m.k==='bill'&&!m.done&&!m.warn&&now>m.due&&m.loc===G.loc){m.warn=1;m.amt+=15;const o=lv(G.ans);G.ans=Math.max(lvB(o),G.ans-30);m.read=0;m.sub='Mahnung: '+m.sub.replace('Rechnung: ','');m.txt=`Leider ist deine Rechnung noch offen. Mit Mahngebühr jetzt ${m.amt} Taler. Das hat deinem Ruf geschadet (-30 Ansehen).`;save();toast('Mahnung im Briefkasten: eine Rechnung ist überfällig.')}
if(m.k==='quest'&&!m.done&&now>m.due&&m.p<m.n){m.done=1;m.exp=1}});
if(!G.qt)G.qt=now+30*60000;if(now>=G.qt&&!G.mail.some(m=>m.k==='quest'&&!m.done&&m.loc===G.loc)){const L=QP.filter(q=>!q.need||q.need());const q=pick(L);letter({k:'quest',from:q.from,sub:q.sub,txt:q.t,qk:q.k,n:q.n,p:0,rew:q.rew,due:now+2*864e5});G.qt=now+rnd(4,10)*3600000}
LORD.forEach(k=>{const o=locM(k);if(k===G.loc||!o.done)return;if(!o.it)o.it=now;const h=(now-o.it)/36e5;if(h>=6){const amt=Math.round(Math.min(48,h)*8*mult());o.it=now;letter({k:'income',from:o.thn||LOCD[k].t,sub:'Spenden',txt:`Dein Team im ${o.thn||LOCD[k].t} hat Spenden gesammelt: ${amt} Taler.`,amt,loc:k})}})}
setInterval(postTick,30000);setTimeout(postTick,5000);
function qProg(k,n){const L=G.mail.filter(m=>m.k==='quest'&&!m.done&&m.qk===k&&m.loc===G.loc&&m.p<m.n);L.forEach(m=>{m.p=Math.min(m.n,m.p+(n||1));if(m.p>=m.n){m.read=0;toast(`Auftrag geschafft: ${m.sub}. Belohnung in der Post.`);if(scene==='hof')labels()}});G.gs=G.gs||{};G.gs[k]=(G.gs[k]||0)+(n||1);save();goalPill()}
window.onWave=()=>qProg('wv');
const _mail3=DLG.mail;DLG.mail=()=>{const L=G.mail.slice().reverse().filter(m=>!m.done||!m.read||m.k==='letter');return`<h2>Post</h2><div class="alist">${L.length?L.slice(0,14).map(m=>`<button class="arow" data-a="lread" data-v="${m.id}"><span><b>${m.read?'':'Neu: '}${esc(m.sub)}</b><br><span class="mut">${esc(m.from)}${m.loc!==G.loc?' · '+esc(LOCD[m.loc].n):''}${m.k==='bill'&&!m.done?` · ${m.amt} Taler offen`:''}${m.k==='quest'&&!m.done?` · ${m.p} von ${m.n}`:''}${m.k==='income'&&!m.done?` · ${m.amt} Taler`:''}</span></span></button>`).join(''):'<p class="mut">Keine Briefe.</p>'}</div>`+_mail3().replace('<h2>Post aus Lumi</h2>','<h2 style="margin-top:12px">Post aus Lumi</h2>')};
DLG.letter=id=>{const m=G.mail.find(q=>String(q.id)===String(id));if(!m)return'';m.read=1;save();const due=m.due?new Date(m.due).toLocaleDateString('de-DE',{weekday:'long'}):'';
return`<p class="mut">Von: ${esc(m.from)}</p><h2>${esc(m.sub)}</h2><div class="letter"><p>${esc(m.txt)}</p></div>${m.k==='bill'?(m.done?'<p class="mut">Bezahlt.</p>':`<p class="mut">Fällig bis ${esc(due)}.</p><div class="btns"><button class="px grn" data-a="lpay" data-v="${m.id}"${G.taler<m.amt?' disabled':''}>Bezahlen <small>${m.amt} Taler</small></button></div>${G.taler<m.amt?'<p class="msg">Dir fehlen noch Taler. Vermittle Tiere oder spiel die Nachtwache.</p>':''}`):''}
${m.k==='quest'?(m.exp?'<p class="mut">Leider abgelaufen.</p>':m.done?'<p class="mut">Erledigt.</p>':`<p class="mut">Fortschritt: ${m.p} von ${m.n}, bis ${esc(due)}. Belohnung: ${rewTxt(m.rew)}.</p>${m.p>=m.n?`<div class="btns"><button class="px grn" data-a="lrew" data-v="${m.id}">Belohnung abholen</button></div>`:''}`):''}
${m.k==='income'?(m.done?'<p class="mut">Eingenommen.</p>':`<div class="btns"><button class="px grn" data-a="lrew" data-v="${m.id}">${m.amt} Taler einnehmen</button></div>`):''}<div class="btns"><button class="px alt" data-a="mail">Zurück zur Post</button></div>`};
H.lread=v=>openD('letter',v);
H.lpay=v=>{const m=G.mail.find(q=>String(q.id)===String(v));if(!m||m.done||G.taler<m.amt)return;G.taler-=m.amt;m.done=1;save();hud();toast(`${m.amt} Taler bezahlt.`);goalPill();renderD();if(scene==='hof')labels()};
H.lrew=v=>{const m=G.mail.find(q=>String(q.id)===String(v));if(!m||m.done)return;if(m.k==='quest'&&m.p<m.n)return;const r=m.k==='income'?{taler:m.amt}:m.rew;const mu=m.k==='income'?1:mult();if(r.taler)G.taler+=Math.round(r.taler*mu);if(r.futter)G.futter+=r.futter;if(r.herz)G.herz+=r.herz;if(r.ans){const o=lv(G.ans);G.ans+=r.ans;lvlCheck(o)}if(r.box)G.box=(G.box||0)+r.box;m.done=1;save();hud();toast('Eingenommen: '+rewTxt(m.k==='income'?r:{...r,taler:r.taler&&Math.round(r.taler*mu)})+'.');renderD();if(scene==='hof')labels()};
/* Hooks für Aufträge und Ziele */
const _adopt3=H.adopt;H.adopt=v=>{const n=G.an.length;_adopt3(v);if(G.an.length<n)qProg('ad')};
const _care5=H.care;H.care=v=>{const a=A(D&&D.v),c0=a&&a.cw?a.cw[v]:0;_care5(v);if(a&&a.cw&&a.cw[v]&&a.cw[v]!==c0)qProg('care')};
const _vtreat3=H.vtreat;H.vtreat=v=>{const a=A(Number(v)),had=a&&a.kr;_vtreat3(v);if(a&&had&&!a.kr)qProg('heal')};
const _take3=H.take;H.take=()=>{const n=G.an.length;_take3();if(G.an.length>n)qProg('take')};

/* ---------- Hundeklappe ---------- */
const _room3=DLG.room;DLG.room=sp=>{const h=_room3(sp);if(sp!=='dog'||!h)return h;return h+(G.flap?'<p class="mut">Hundeklappe eingebaut: Deine Hunde gehen tagsüber von allein in den Garten und wieder rein.</p>':`<div class="btns"><button class="px" data-a="flap"${G.taler<80?' disabled':''}>Hundeklappe einbauen <small>80 Taler, Hunde gehen von allein raus und rein</small></button></div>`)};
H.flap=()=>{if(G.flap||G.taler<80)return;G.taler-=80;G.flap=1;save();hud();toast('Die Hundeklappe ist drin. Jetzt können deine Hunde selbst in den Garten.');renderD()};
setInterval(()=>{if(!G.flap||isNight())return;G.an.filter(a=>a.sp==='dog').forEach(a=>{if(D&&D.k==='animal'&&D.v===a.id)return;const e=ent(a);if(e.st!=='door'&&Math.random()<.3)doorGo(a,e)})},40000);

/* ---------- Stil, Start ---------- */
(()=>{const st=document.createElement('style');st.textContent='#gp{display:block;margin-top:4px;font:inherit;font-size:13px;background:rgba(42,29,21,.82);color:#fbefd2;border:2px solid var(--gold);padding:2px 8px;cursor:pointer;max-width:60vw;text-align:left}#gp[hidden]{display:none}.letter{background:#fffaf0;border:2px solid var(--wood);padding:8px 12px;margin:6px 0;font-size:15px;line-height:1.4}.letter p{margin:6px 0}.gk{width:16px;height:16px;flex:none;border:3px solid var(--wood);background:#fff;margin-right:8px}.gk.ok{background:#6fbf5a}';document.head.appendChild(st)})();
if(G.loc!=='dorf'||LMAPS[G.loc]!==undefined){MAPS.length=0;MAPS.push(...LMAPS[G.loc]);MAPS2.hof.n=thName()}
setTimeout(()=>{goalPill();if(G.loc!=='dorf'){HB=null;hofBg()}},50);
if(G.pl&&G.intro===0)setTimeout(()=>{if(!D)openD('aunt')},600);

/* ---------- Möbel umstellen ----------
Möbel sind ins Raumbild gemalt. Beim Malen wird jedes prop() erfasst (FL[scene]), eigene Plätze kommen aus G.fur[scene][name#n]. Verschieben malt den Raum neu; Hindernisse und Tipp-Flächen, die zu einem Möbelstück gehören, wandern mit. */
const FURH=['bench','sand','bowlW','mailbox','nwb'],FURX=['board'],FL={};let FREC=null;
const FURN={rug:'Teppich',wardrobe:'Kleiderschrank',mirror:'Spiegel',coat:'Garderobe',plant:'Pflanze',pic:'Bild',ktree:'Kratzbaum',cbed:'Katzenbett',dbed:'Hundekorb',dbed2:'Hundekorb',bowl:'Napf',bowlW:'Wassernapf',bone:'Knochen',desk:'Schreibtisch',sack:'Futtersack',barrel:'Fass',hay:'Heu',bench:'Bank',sand:'Sandkasten',mailbox:'Briefkasten',nwb:'Nachtwache-Tafel'};
const _prop4=prop;prop=function(n){const c=_prop4(n);if(c)c.__pn=n;return c};
const _di4=CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage=function(img,a,b){
if(FREC&&arguments.length===3&&img&&img.__pn&&this.canvas===FREC.c&&!FURX.includes(img.__pn)&&(FREC.s!=='hof'||FURH.includes(img.__pn))){
const n=img.__pn,i=FREC.n[n]||0;FREC.n[n]=i+1;const k=n+'#'+i,o=furPos(FREC.s)[k],x=o?o.x:a,y=o?o.y:b;
FREC.list.push({k,n,x,y,dx:a,dy:b,w:img.width,h:img.height});
if(BM&&BM.fk===k&&BM.fs===FREC.s)return;return _di4.call(this,img,x,y)}
return _di4.apply(this,arguments)};
const _rug4=rug;rug=function(x,cx,cy,rx,ry,c1,c2){if(!FREC||x.canvas!==FREC.c)return (window.RUGP||_rug4)(x,cx,cy,rx,ry,c1,c2);
const i=FREC.n.rug||0;FREC.n.rug=i+1;const k='rug#'+i,o=furPos(FREC.s)[k],dx=cx-rx,dy=cy-ry,X0=o?o.x:dx,Y0=o?o.y:dy;
FREC.list.push({k,n:'rug',x:X0,y:Y0,dx,dy,w:2*rx,h:2*ry+1,ra:[rx,ry,c1,c2]});if(BM&&BM.fk===k&&BM.fs===FREC.s)return;(window.RUGP||_rug4)(x,X0+rx,Y0+ry,rx,ry,c1,c2)};
function furPos(s){G.fur=G.fur||{};return G.fur[s]||(G.fur[s]={})}
function furRec(s,fn,c){const old=FREC;FREC={s,n:{},list:[],c};try{return fn()}finally{FL[s]=FREC.list;FREC=old}}
const _roomBg4=roomBg;roomBg=function(s){if(s==='werk')return _roomBg4(s);const m=MAPS2[s];if(!RB[s])RB[s]=cv(m.w,m.h);return furRec(s,()=>_roomBg4(s),RB[s])};
const _hofBg4=hofBg;hofBg=function(){if(!HB)HB=cv(480,320);return furRec('hof',()=>_hofBg4(),HB)};
function furEnsure(s){if(FL[s]||!DSC.includes(s))return;if(s==='hof')hofBg();else roomBg(s)}
function furRedraw(s){if(s==='hof')hofBg();else roomBg(s);delete GR[s];if(s===scene)labels()}
/* Hindernisse und Tipp-Flächen mitnehmen */
function furShift(s){furEnsure(s);return(FL[s]||[]).filter(f=>f.x!==f.dx||f.y!==f.dy).map(f=>({x1:f.dx-6,y1:f.dy-6,x2:f.dx+f.w+6,y2:f.dy+f.h+6,ox:f.x-f.dx,oy:f.y-f.dy}))}
const inB=(r,b)=>r[0]>=b.x1&&r[1]>=b.y1&&r[2]<=b.x2&&r[3]<=b.y2;
const _solids4=solids;solids=function(s){const R=_solids4(s);if(!DSC.includes(s))return R;const sh=furShift(s);return R.map(r=>{const b=sh.find(b=>inB(r,b));return b?[r[0]+b.ox,r[1]+b.oy,r[2]+b.ox,r[3]+b.oy]:r})};
const _objs4=objs;objs=function(s){const O=_objs4(s);if(!DSC.includes(s))return O;const sh=furShift(s);O.forEach(o=>{const b=sh.find(b=>inB(o.rc,b));if(!b)return;o.rc=[o.rc[0]+b.ox,o.rc[1]+b.oy,o.rc[2]+b.ox,o.rc[3]+b.oy];if(o.ap)o.ap=[o.ap[0]+b.ox,o.ap[1]+b.oy];if(o.lp)o.lp=[o.lp[0]+b.ox,o.lp[1]+b.oy]});return O};
function furHit(x,y){furEnsure(scene);const L=FL[scene]||[];for(let i=L.length-1;i>=0;i--){const f=L[i];if(x>=f.x&&x<f.x+f.w&&y>=f.y&&y<f.y+f.h)return f}return null}
function furOk(f,x,y){const m=MAPS2[scene];if(x<4||y<0||x+f.w>m.w-4||y+f.h>m.h-4)return false;
/* nicht vor Türen und Durchgänge */
return f.n==='rug'||!_objs4(scene).some(o=>o.a==='enter'&&x<o.rc[2]+6&&x+f.w>o.rc[0]-6&&y<o.rc[3]+6&&y+f.h>o.rc[1]-6)}
const _tw4=tapWorld;tapWorld=function(x,y){
if(BM&&BM.fk){const f=BM.ff;BM.x=Math.round(x-f.w/2);BM.y=Math.round(y-f.h+4);BM.ok=furOk(f,BM.x,BM.y);bmBar();return}
if(BM&&!BM.k&&DSC.includes(scene)){_tw4(x,y);if(!BM)return;if(BM.sel==null){const f=furHit(x,y);BM.fsel=f?f.k:null}else BM.fsel=null;bmBar();return}
return _tw4(x,y)};
const _bmBar4=bmBar;bmBar=function(){_bmBar4();const b=$('#bm');if(!b||!BM)return;
const f=k=>(FL[scene]||[]).find(q=>q.k===k),nm=k=>FURN[k.split('#')[0]]||'Möbelstück';
if(BM.fk){b.innerHTML=`<span>${esc(nm(BM.fk))}: ${BM.x==null?'Tippe, wo es stehen soll.':BM.ok?'Passt hier.':'Hier geht es nicht (Rand oder Tür).'}</span><button class="px grn" data-a="fok"${BM.ok?'':' disabled'}>Hinstellen</button><button class="px alt" data-a="fx">Abbrechen</button>`;return}
if(BM.fsel){const q=f(BM.fsel);b.innerHTML=`<span>${esc(nm(BM.fsel))} ausgewählt.</span><button class="px" data-a="fmv">Verschieben</button>${q&&(q.x!==q.dx||q.y!==q.dy)?'<button class="px alt" data-a="frs">Alter Platz</button>':''}<button class="px alt" data-a="bmx">Fertig</button>`;return}
if(!BM.k&&BM.sel==null){const sp=b.querySelector('span');if(sp)sp.textContent=`Umstellen (${MAPS2[scene].n}): Tippe auf ein Möbelstück oder eine Deko.`}};
Object.assign(H,{
fmv(){const q=(FL[scene]||[]).find(f=>f.k===BM.fsel);if(!q)return;BM={k:null,sel:null,fk:q.k,fs:scene,ff:q,x:null,y:null,ok:false};furRedraw(scene);bmBar()},
fok(){if(!BM||!BM.fk||!BM.ok)return;furPos(BM.fs)[BM.fk]={x:BM.x,y:BM.y};const s=BM.fs,k=BM.fk;BM={k:null,sel:null,fsel:k};furRedraw(s);save();bmBar();toast('Steht.')},
fx(){const s=BM&&BM.fs;BM={k:null,sel:null};if(s)furRedraw(s);bmBar()},
frs(){const k=BM&&BM.fsel;if(!k)return;delete furPos(scene)[k];furRedraw(scene);save();bmBar();toast('Wieder am alten Platz.')}});
/* Vorschau beim Verschieben und Rahmen um die Auswahl */
const _moreList4=moreList;moreList=function(list){_moreList4(list);if(!BM||!DSC.includes(scene))return;
if(BM.fk&&BM.fs===scene&&BM.x!=null){const f=BM.ff;list.push({y:9999,f:()=>{X.globalAlpha=.75;if(f.ra)(window.RUGP||_rug4)(X,BM.x+f.ra[0],BM.y+f.ra[1],...f.ra);else X.drawImage(prop(f.n),BM.x,BM.y);X.globalAlpha=1;X.strokeStyle=BM.ok?'#8fc25a':'#e07a5f';X.lineWidth=1;X.strokeRect(BM.x-.5,BM.y-.5,f.w+1,f.h+1)}})}
if(BM.fsel){const f=(FL[scene]||[]).find(q=>q.k===BM.fsel);if(f)list.push({y:9999,f:()=>{X.strokeStyle='#f6d27a';X.lineWidth=1;X.strokeRect(f.x-.5,f.y-.5,f.w+1,f.h+1)}})}};
window.moreList=moreList;
/* Beim Standortwechsel neu erfassen */
const _applyLoc4=applyLoc;applyLoc=function(){for(const k in FL)delete FL[k];for(const k in GR)delete GR[k];_applyLoc4()};
const _enter4=enter;enter=function(to,pos){if(BM&&BM.fk){const s=BM.fs;BM={k:null,sel:null};furRedraw(s)}_enter4(to,pos)};
const _menu4=DLG.menu;DLG.menu=v=>_menu4(v).replace('<button class="px" data-a="env">','<button class="px" data-a="furgo">Möbel umstellen</button><button class="px" data-a="env">');
H.furgo=()=>{closeD();if(scene==='td'||scene==='werk'){enter('flur');setTimeout(()=>bmStart({k:null,sel:null}),300)}else bmStart({k:null,sel:null})};
