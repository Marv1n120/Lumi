/* ===== Erweiterung 8: schnellerer Anfang, Pause-Fehler, Saison-Sammelsachen im Hof, Besuch von Organisationen =====
Pause-Fehler: a.cd speicherte performance.now(), das nach einem Neustart wieder bei 0 beginnt. Dadurch hieß es nach dem
Neuladen "braucht eine kleine Pause", bis die alte Zeit wieder erreicht war (also oft stunden- oder tagelang). */
G.an.forEach(a=>{delete a.cd});
const _care8=H.care;H.care=v=>{const a=A(D&&D.v);if(a&&a.cd){const n=performance.now();for(const k in a.cd)if(!(a.cd[k]<=n))delete a.cd[k]}_care8(v)};
// Kürzere Pausen zwischen den Pflege-Arten (vorher 120 / 45 / 90 Minuten)
CDM.feed=30;CDM.pet=10;CDM.play=20;
// Frühe Familien: weniger Vertrauen nötig und öfter ein passendes Tier
const W8={ruhig:'ein ruhiges Tier für unsere kleine Wohnung',verspielt:'jemanden zum Toben',mutig:'einen mutigen Begleiter für den Garten',verfressen:'ein Tier, das gerne isst, wir kochen viel',verschmust:'jemanden zum Kuscheln',neugierig:'ein neugieriges Tier, das alles erkundet'};
function earlyMin(q){const L=lv(G.ans);if(L<3){q.min=Math.min(q.min,15+5*Math.floor(Math.random()*4))}else if(L<5)q.min=Math.min(q.min,40)}
const _newReq8=newReq;newReq=function(){const q=_newReq8();if(lv(G.ans)<5&&q.sp!=='rep'&&Math.random()<.7){const c=G.an.filter(a=>G.built[a.sp]&&!a.kr&&a.tr.some(t=>t!=='ängstlich'));if(c.length){const a=pick(c);const tr=pick(a.tr.filter(t=>t!=='ängstlich'));q.sp=a.sp;q.tr=tr;q.txt=`Wir suchen ${W8[tr]}.`;delete q.age}}earlyMin(q);return q};
if(lv(G.ans)<3)G.req.forEach(q=>{if(q.min>30)q.min=30});
// Vertrauen sinkt, wenn man sich lange nicht um ein Tier kümmert: 12 Std. Schonfrist, danach alle 6 Std. -1 (nicht unter 5)
const TDG=12*36e5,TDS=6*36e5;
const lastC=a=>Math.max(a.lc||0,...Object.values(a.cw||{}).map(Number).filter(n=>n>0));
function trDecay(quiet){if(!G.pl)return;const now=Date.now(),L=[];G.an.forEach(a=>{if(!a.lc&&!lastC(a))a.lc=now;const st=Math.max(lastC(a)+TDG,a.dc||0);if(now<st+TDS)return;const n=Math.floor((now-st)/TDS);a.dc=st+n*TDS;const o=a.trust;a.trust=Math.max(Math.min(o,5),o-n);if(a.trust<o)L.push(`${a.name} -${o-a.trust}`)});save();if(L.length&&!quiet)setTimeout(()=>toast(`Deine Tiere haben dich vermisst. Vertrauen: ${L.join(', ')}. Kümmer dich wieder um sie.`),2500)}
setTimeout(()=>trDecay(),1500);setInterval(()=>trDecay(),10*60000);
const _dA8=DLG.animal;DLG.animal=id=>{const h=_dA8(id),a=A(id);if(!a||!h)return h;const since=Date.now()-lastC(a);return since>TDG?h.replace(/(<div class="mut">Vertrauen [^<]*<\/div>)/,`$1<p class="msg">${esc(a.name)} vermisst dich. Ohne Pflege sinkt das Vertrauen langsam.</p>`):h};

/* ---------- Saison-Sammelsachen (Schneeflocken, Kürbisse …) liegen wirklich im Hof ---------- */
evShown=1;let ev8=0;
function evfTick(){const e=evNow();if(!e||!G.pl||(G.intro!=null&&G.intro<3)){return}const now=Date.now();G.evf=G.evf||[];if(!G.evft)G.evft=now;let k=Math.floor((now-G.evft)/12e4);if(!G.evf.length&&k<1)k=3;if(k>0){G.evft=now;const n=Math.min(5-G.evf.length,k);if(n>0)G.evf.push(...revSpots(n).map(p=>({x:p.x,y:p.y})));save()}}
setInterval(evfTick,15000);setTimeout(evfTick,1500);
const _enter8=enter;enter=function(to,pos){_enter8(to,pos);const e=evNow();if(to==='hof'&&e&&!ev8&&G.pl){ev8=1;evfTick();setTimeout(()=>toast(`Event: ${e.n}! Im Hof liegen ${e.t}, tippe sie an. Mehr gibt es beim Versorgen und im Hinterhof.`),700)}};
const _ml8=moreList;moreList=function(list){_ml8(list);if(scene!=='hof'||!G.evf||!G.evf.length||!evNow())return;const now=performance.now();G.evf.forEach((p,i)=>list.push({y:p.y,f:()=>{const b=Math.round(Math.sin(now/260+i)*1.5);X.globalAlpha=.55;E(X,season()==='wi'?'#4a7ab8':'#2a1d15',p.x,p.y-6+b,7,7);X.globalAlpha=1;X.drawImage(TK8.get(),p.x-4,p.y-10+b);if(Math.sin(now/170+p.x)>.7)Rr(X,'#ffffff',p.x+4,p.y-12+b,1,1)}}))};
const TK8={c:{},get(){const s=season();if(this.c[s])return this.c[s];const im=new Image();im.src=tokU(s);this.c[s]=im;return im}};
const _tapW8=tapWorld;tapWorld=function(x,y){if(!BM&&scene==='hof'&&G.evf&&evNow()){const i=G.evf.findIndex(p=>Math.abs(x-p.x)<12&&y>p.y-18&&y<p.y+6);if(i>=0){const p=G.evf.splice(i,1)[0];evSt().n++;for(let j=0;j<4;j++)FX.push({k:'h',x:p.x+rnd(-5,5),y:p.y-8,vy:-18,t:0,d:.8,sc:'hof'});qProg('flake');save();toast(`+1 ${evNow().t} (jetzt ${evSt().n}). Eintauschen im Hinterhof beim ${evNow().n}-Stand.`);return}}_tapW8(x,y)};

/* ---------- Besuch von Organisationen: sie wollen dir etwas spenden, wenn du dafür etwas tust ---------- */
const ORG=[
{k:'care',n:6,from:'Tierschutzverein',who:'Frau Kraus',sub:'Pflege-Patenschaft',t:'Wir vom Tierschutzverein möchten dir Futter spenden. Zeig uns, wie gut du dich kümmerst: Versorge deine Tiere 6 Mal.',rew:{futter:40,herz:15}},
{k:'feed',n:4,from:'Futterbank',who:'Herr Lindner',sub:'Futterspende',t:'Bei uns sind Futtersäcke übrig. Füttere deine Tiere 4 Mal, dann bringen wir dir eine große Spende.',rew:{futter:60}},
{k:'play',n:4,from:'Kinderhort Sonnenschein',who:'Erzieherin Jule',sub:'Spielnachmittag',t:'Die Kinder haben ein Geschenk für deine Tiere gebastelt. Spielt 4 Mal mit den Tieren, dann gehört es euch.',rew:{box:1,ans:15}},
{k:'pet',n:5,from:'Seniorenheim Lindenhof',who:'Herr Albers',sub:'Gestrickt mit Liebe',t:'Unsere Bewohner haben etwas für deine Tiere gestrickt. Streichle deine Tiere 5 Mal, und es gehört dir.',rew:{acc:1,herz:10}},
{k:'tr',n:25,from:'Tierschutzbund',who:'Frau Demir',sub:'Vertrauen aufbauen',t:'Wir unterstützen Tierheime, die ihren Tieren Halt geben. Steigere das Vertrauen deiner Tiere um insgesamt 25 Punkte.',rew:{taler:70,ans:20}},
{k:'ad',n:1,from:'Lokalradio',who:'Moderator Kai',sub:'Glückliches Ende',t:'Wir möchten im Radio von einer Vermittlung erzählen. Vermittle ein Tier, dann spendet unsere Hörerschaft.',rew:{taler:90,ans:30}},
{k:'pk',n:2,from:'Hundeschule Pfotenglück',who:'Trainerin Mona',sub:'Kleines Training',t:'Wir schenken dir Leckerli und Taler, wenn deine Hunde 2 Läufe im Hunde-Parcours machen.',rew:{taler:50,futter:20},need:()=>G.built.dr&&resid('dog').length>0},
{k:'heal',n:1,from:'Tierärztin Dr. Ahrens',sub:'Gesund werden',t:'Bring ein krankes Tier zur Behandlung. Ich spende dir dafür Herzen und Taler.',rew:{herz:20,taler:40},need:()=>G.an.some(a=>a.kr&&!KR[a.kr].ch)},
{k:'flake',n:5,from:'Dorfverein',who:'Frau Petersen',sub:'Fest im Hof',t:'Wir schmücken das Dorf für das Fest. Sammle 5 der Sammelsachen im Hof, dann bekommst du etwas dazu.',rew:{ev:6,taler:30},need:()=>!!evNow()}];
const ORGP=[200,284];
const orgAct=()=>G.mail.filter(m=>m.k==='quest'&&m.org&&!m.done&&m.loc===G.loc);
function orgTick(){if(!G.pl||(G.intro!=null&&G.intro<3)||G.org)return;const now=Date.now();if(!G.ogt)G.ogt=now+3*60000;if(now<G.ogt||orgAct().length>=2)return;const used=orgAct().map(m=>m.from);const L=ORG.filter(o=>(!o.need||o.need())&&!used.includes(o.from));if(!L.length)return;const o=pick(L);G.org={i:ORG.indexOf(o)};G.ogt=now+rnd(40,80)*60000;save();if(scene==='hof'){labels();toast(`Besuch am Tor: ${o.who} vom ${o.from}.`)}}
setInterval(orgTick,20000);setTimeout(orgTick,4000);
const _objs8=objs;objs=function(s){const O=_objs8(s);if(s==='hof'&&G.org){const[x,y]=ORGP;O.push({rc:[x-10,y-30,x+10,y+2],ap:[x+14,y-4],lab:'Besuch',lp:[x,y-44],a:'org',v:''})}return O};
const _ml8b=moreList;moreList=function(list){_ml8b(list);if(scene!=='hof'||!G.org)return;const o=ORG[G.org.i];if(!o)return;const[x,y]=ORGP,b=Math.round(Math.sin(performance.now()/220)*1.5);list.push({y,f:()=>{const h=human(ORGL[G.org.i]||LOOKS[0],0);X.drawImage(h,x-9,y-27);const by=y-38+b;Rr(X,'#2a1d15',x-4,by-1,9,11);Rr(X,'#f2c94c',x-3,by,7,9);Rr(X,'#2a1d15',x-1,by+1,2,5);Rr(X,'#2a1d15',x-1,by+7,2,1)}})};
DLG.org=()=>{const o=G.org&&ORG[G.org.i];if(!o)return'<p>Der Besuch ist schon wieder gegangen.</p>';return`<div class="dh"><img class="por hum" src="${orgU(G.org.i)}" alt=""><div><h2>${esc(o.who)}</h2><p class="mut">${esc(o.from)}</p></div></div><p>„${esc(o.t)}“</p><p class="mut">Aufgabe: ${esc(o.sub)}, Zeit bis morgen um diese Uhrzeit. Spende: ${rewTxt(o.rew)}.</p><div class="btns"><button class="px grn" data-a="orgok">Machen wir</button><button class="px" data-a="orgno">Heute nicht</button></div>`};
H.orgok=()=>{const o=G.org&&ORG[G.org.i];if(!o)return closeD();const now=Date.now();let p=0;G.mail.push({k:'quest',org:1,from:o.from,sub:o.sub,txt:o.t,qk:o.k,n:o.n,p,rew:o.rew,due:now+864e5,id:now+Math.random(),t:now,loc:G.loc,read:1});G.org=null;save();closeD();labels();toast(`Abgemacht! ${o.sub}: 0 von ${o.n}. Fortschritt und Spende findest du in der Post.`)};
H.orgno=()=>{G.org=null;G.ogt=Date.now()+rnd(15,30)*60000;save();closeD();labels();toast('Kein Problem, ein andermal.')};
const _rewTxt8=rewTxt;rewTxt=function(r){const t=_rewTxt8(r);const x=[r.acc&&'ein gestricktes Accessoire für ein Tier',r.ev&&evNow()&&r.ev+' '+evNow().t].filter(Boolean);return[t,...x].filter(Boolean).join(', ')};
const _lrew8=H.lrew;H.lrew=v=>{const m=G.mail.find(q=>String(q.id)===String(v));const was=m&&m.done;_lrew8(v);if(!m||was||!m.done||!m.rew)return;let x='';if(m.rew.acc){const k=rollAcc();if(k){G.inv[k]=(G.inv[k]||0)+1;x=`${ACC[k].n} liegt in deiner Tasche.`}}if(m.rew.ev&&evNow()){evSt().n+=m.rew.ev}save();hud();if(x)toast(x)};
// Fortschritt der neuen Aufgaben
const _care8b=H.care;H.care=v=>{const a=A(D&&D.v),c0=a&&a.cw?a.cw[v]:0,t0=a?a.trust:0;_care8b(v);if(!a)return;if(a.cw&&a.cw[v]&&a.cw[v]!==c0){qProg(v);const L=orgAct().filter(m=>m.qk===v||m.qk==='care');if(L.length&&D&&D.k==='animal'){D.msg=(D.msg||'')+' '+L.map(m=>`${m.sub}: ${m.p} von ${m.n}.`).join(' ');renderD()}}if(a.trust>t0)qProg('tr',a.trust-t0)};
const _pkEnd8=pkEnd;pkEnd=function(){_pkEnd8();qProg('pk')};

/* ---------- Frauen sehen wie Frauen aus: lange Haare und Kleid ---------- */
const _human8=human;const HF8={};
human=function(o,f){if(!o||!o.fem)return _human8(o,f);const k=JSON.stringify(o)+f;if(HF8[k])return HF8[k];const b=_human8({...o,long:1,fem:undefined},f);const c=cv(b.width,b.height),x=c.getContext('2d');x.drawImage(b,0,0);
const sc=o.kid?.78:1;x.save();x.translate(9,27);x.scale(sc,sc);x.translate(-9,-27);const d=o.dress||o.shirt;Pg(x,d,[4.4,15,13.6,15,15,21.5,3,21.5]);Rr(x,d,4.4,10.6,9.2,5);Rr(x,'rgba(0,0,0,.18)',3,21,12,.6);Rr(x,o.skin,5.8,21.5,1.8,2.4);Rr(x,o.skin,10.4,21.5,1.8,2.4);Rr(x,'#3a2a22',5.2,23.6,3,1.6);Rr(x,'#3a2a22',9.6,23.6,3,1.6);Rr(x,o.hair,4.2,4.6,1.6,9.5);Rr(x,o.hair,12.2,4.6,1.6,9.5);x.restore();return HF8[k]=c};
[2,3,5].forEach(i=>{LOOKS[i].fem=1});
const LKF=[2,3,5],LKM=[0,4];
function lkFor(who){if(/^(Frau|Oma|Studentin|Tante|Erzieherin|Trainerin|Dr\.|Tierärztin)|in\b/.test(who)&&!/^Familie/.test(who))return /Oma/.test(who)?'oma':pick(LKF);if(/^(Herr|Opa)/.test(who))return /Opa/.test(who)?1:pick(LKM);return null}
// Oma mit weißen Haaren und Kleid
LOOKS.push({hair:'#e8e8e8',skin:'#f0c8a0',shirt:'#6a8ac0',pants:'#3a3a50',old:1,fem:1});const LK_OMA=LOOKS.length-1;
const _newReq8b=newReq;newReq=function(){const q=_newReq8b();const l=lkFor(q.who);if(l!=null)q.lk=l==='oma'?LK_OMA:l;return q};
G.req.forEach(q=>{const l=lkFor(q.who);if(l==='oma')q.lk=LK_OMA;else if(l!=null&&((LKF.includes(l))!==(LKF.includes(q.lk)||q.lk===LK_OMA)))q.lk=l});
try{mkVis()}catch(e){}
const ORGL=[{hair:'#7a3a1a',skin:'#f0c8a0',shirt:'#5f8a3a',pants:'#3a3a50',fem:1,dress:'#4f7f5a'},{hair:'#3a2a22',skin:'#e0b090',shirt:'#c8462c',pants:'#3a3a50'},{hair:'#e8c26a',skin:'#f4d2b0',shirt:'#e8939e',pants:'#3a3a50',fem:1},{hair:'#d9d9d9',skin:'#e8b890',shirt:'#5a6a8a',pants:'#4a4a4a',old:1},{hair:'#2a1d15',skin:'#a86a48',shirt:'#9a5a8a',pants:'#3a3a50',fem:1},{hair:'#5a3a22',skin:'#f0c8a0',shirt:'#2a2a30',pants:'#3a5a8a'},{hair:'#c8462c',skin:'#f4d2b0',shirt:'#e8b13a',pants:'#3a3a50',fem:1,dress:'#3a6ab0'},{hair:'#2a1d15',skin:'#c88a62',shirt:'#f4f0e9',pants:'#3a3a50',fem:1,dress:'#e8f0f4'},{hair:'#e8e8e8',skin:'#f0c8a0',shirt:'#c8462c',pants:'#3a3a50',old:1,fem:1}];
const ORU={};function orgU(i){if(ORU[i])return ORU[i];const h=human(ORGL[i],0),c=cv(h.width*4,h.height*4),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(h,0,0,c.width,c.height);return ORU[i]=c.toDataURL()}

/* ---------- Immer was zu tun im und ums Tierheim ---------- */
// 1. Hofarbeit: Laub, Schnee, Müll, Pfützen tauchen auf; wegräumen bringt Taler (und ab und zu Ansehen)
const CHN={wi:'Schneehaufen',he:'Laub',fr:'Pfütze',so:'Müll'};
function chTick(){if(!G.pl||(G.intro!=null&&G.intro<3))return;const now=Date.now();G.chr=G.chr||[];if(!G.cht)G.cht=now;const k=Math.floor((now-G.cht)/3e5);if(k>0){G.cht=now;const n=Math.min(4-G.chr.length,k);if(n>0){G.chr.push(...revSpots(n).map(p=>({x:p.x,y:p.y,t:Math.random()<.25?'muell':season()})));save()}}}
setInterval(chTick,15000);setTimeout(chTick,2500);
function chDraw(c){const{x,y}=c;if(c.t==='wi'){E(X,'#ffffff',x,y-2,7,3.5);E(X,'#e4eef6',x+2,y-3,4,2.5);dot(X,'#c8d8e8',x-5,y-1,3,1)}else if(c.t==='he'){[['#c8462c',-4,-2],['#e07a2e',0,-3],['#e8b13a',3,-1],['#a8693a',-1,0],['#d96a1e',5,-3]].forEach(([k,a,b])=>Rr(X,k,x+a,y+b,3,2))}else if(c.t==='fr'){E(X,'#7aa0c8',x,y-1,7,2.5);E(X,'#a8c8e8',x-2,y-2,3,1)}else if(c.t==='so'){Rr(X,'#e8e0d0',x-4,y-4,5,4);Rr(X,'#c8462c',x+2,y-3,3,3)}else{Rr(X,'#5a6a5a',x-3,y-6,6,6);Rr(X,'#7a8a7a',x-3,y-6,6,1);Rr(X,'#f4f0e9',x-1,y-8,3,2)}}
const _ml8c=moreList;moreList=function(list){_ml8c(list);if(scene!=='hof'||!G.chr)return;G.chr.forEach(c=>list.push({y:c.y-.5,f:()=>chDraw(c)}))};
const _tapW8b=tapWorld;tapWorld=function(x,y){if(!BM&&scene==='hof'&&G.chr){const i=G.chr.findIndex(c=>Math.abs(x-c.x)<11&&y>c.y-12&&y<c.y+5);if(i>=0){const c=G.chr.splice(i,1)[0];let m=`${c.t==='muell'?'Müll':CHN[c.t]} weg`;G.chd=(G.chd||0)+1;if(G.chd%3===0){G.taler+=1;const o=lv(G.ans);G.ans+=2;lvlCheck(o);m+=': +1 Taler, +2 Ansehen (ordentlicher Hof)'}else m+=', der Hof sieht gleich besser aus';for(let j=0;j<3;j++)FX.push({k:'h',x:c.x+rnd(-4,4),y:c.y-6,vy:-16,t:0,d:.7,sc:'hof'});qProg('chore');save();hud();toast(m+'.');return}}_tapW8b(x,y)};
// 2. Kuchenstand am Tor: backen, warten, verkaufen; dazu eine Spendendose, die sich langsam füllt
const KST=[178,166];const KREZ=[['apfel','Apfelkuchen',12,10,20],['muffin','Muffins',20,20,32],['torte','Torte',40,40,60]];const KMAX=2;const kDay=()=>{const k=kst();if(k.d!==tKey()){k.d=tKey();k.n=0}return k.n};
const kst=()=>G.kst||(G.kst={b:null,box:0,bt:Date.now()});
function boxAmt(){const k=kst();const add=Math.floor((Date.now()-k.bt)/6e5);if(add>0){k.box=Math.min(15,k.box+add);k.bt+=add*6e5}return k.box}
const _objs8b=objs;objs=function(s){const O=_objs8b(s);if(s==='hof'&&G.pl&&(G.intro==null||G.intro>=3)){const[x,y]=KST;const k=kst(),rd=k.b&&Date.now()>=k.b.end;O.push({rc:[x-14,y-24,x+14,y+2],ap:[x,y+10],lab:rd?'Kuchen fertig':'Kuchenstand',lp:[x,y-30],a:'kst',v:''})}return O};
const _ml8d=moreList;moreList=function(list){_ml8d(list);if(scene!=='hof'||!G.pl||(G.intro!=null&&G.intro<3))return;const[x,y]=KST;list.push({y,f:()=>{Rr(X,'#6b4428',x-13,y-14,2,14);Rr(X,'#6b4428',x+11,y-14,2,14);Rr(X,'#a8693a',x-14,y-8,28,8);Rr(X,'#c98a52',x-14,y-8,28,2);for(let i=0;i<4;i++)Pg(X,i%2?'#f4f0e9':'#c8462c',[x-15+i*7.5,y-22,x-15+(i+1)*7.5,y-22,x-15+(i+1)*7.5,y-17,x-15+i*7.5,y-18]);const k=kst();if(k.b){const rd=Date.now()>=k.b.end;E(X,rd?'#c98a52':'#e8d6a8',x-5,y-10,4,2);E(X,rd?'#c8462c':'#f2b8cc',x-5,y-11,3,1.2)}Rr(X,'#4f7fc0',x+3,y-13,6,5);Rr(X,'#2a1d15',x+5,y-13,2,1);if(boxAmt()>=10)dot(X,'#f2c94c',x+5,y-15,2,2)}})};
DLG.kst=()=>{const k=kst(),now=Date.now(),bx=boxAmt();let h=`<h2>Kuchenstand am Tor</h2><p>Backe etwas und verkaufe es an Leute, die vorbeigehen. Das Geld kommt den Tieren zugute.</p>`;
if(k.b){const r=KREZ.find(q=>q[0]===k.b.k);if(now>=k.b.end)h+=`<p class="msg">${r[1]} sind fertig und duften.</p><div class="btns"><button class="px grn" data-a="ksell">Verkaufen <small>etwa ${Math.round(r[4]*mult())} Taler</small></button></div>`;else h+=`<p class="mut">Im Ofen: ${r[1]}, fertig in ${cdTxt(k.b.end-now)}.</p>`}
else if(kDay()>=KMAX)h+=`<p class="mut">Für heute ist genug gebacken. Morgen wieder (höchstens ${KMAX} Mal am Tag).</p>`;else h+=`<p class="mut">Heute noch ${KMAX-kDay()} Mal. Der Gewinn ist klein, es geht um die gute Sache und Ansehen.</p><div class="btns">${KREZ.map(([id,n,p,m,v])=>`<button class="px" data-a="kbake" data-v="${id}"${G.taler<p?' disabled':''}>${n} backen <small>Zutaten ${p} Taler, ${m} Min., bringt etwa ${Math.round(v*mult())}</small></button>`).join('')}</div>`;
h+=`<h2 style="margin-top:12px">Spendendose</h2><p class="mut">Füllt sich langsam von selbst (1 Taler je 10 Min., höchstens 15). Jetzt drin: ${bx} Taler.</p><div class="btns"><button class="px grn" data-a="kbox"${bx?'':' disabled'}>Leeren</button></div>`;return h};
H.kbake=v=>{const r=KREZ.find(q=>q[0]===v),k=kst();if(!r||k.b||G.taler<r[2]||kDay()>=KMAX)return;G.taler-=r[2];k.n++;k.b={k:v,end:Date.now()+r[3]*60000};save();hud();D.msg=`${r[1]} im Ofen.`;renderD();labels()};
H.ksell=()=>{const k=kst();if(!k.b||Date.now()<k.b.end)return;const r=KREZ.find(q=>q[0]===k.b.k);const t=Math.round(r[4]*mult()*(.9+Math.random()*.2));G.taler+=t;const o=lv(G.ans);G.ans+=Math.round(r[2]/4);lvlCheck(o);k.b=null;qProg('cake');save();hud();D.msg=`Alles verkauft: +${t} Taler, +${Math.round(r[2]/4)} Ansehen.`;renderD();labels()};
H.kbox=()=>{const bx=boxAmt();if(!bx)return;G.taler+=bx;kst().box=0;save();hud();D.msg=`+${bx} Taler aus der Spendendose.`;renderD()};
setInterval(()=>{const k=G.kst;if(k&&k.b&&!k.n&&Date.now()>=k.b.end){k.n=1;if(scene==='hof')labels();toast('Der Kuchen ist fertig. Ab zum Kuchenstand!')}if(k&&!k.b)k.n=0},20000);
// 3. Mehr Deko für draußen
Object.assign(DEKO,{beet:{n:'Blumenbeet',p:55,out:1},wimpel:{n:'Wimpelkette',p:65,out:1},huette:{n:'Hundehütte',p:110,out:1},tisch:{n:'Picknicktisch',p:85,out:1},kranz:{n:'Türkranz',p:45,s:['wi'],out:1},lichter:{n:'Lichterkette',p:95,out:1,gl:1},schild:{n:'Willkommensschild',p:40,out:1},windrad:{n:'Windrad',p:35,s:['fr','so'],out:1}});
const _dkS8=dkS;dkS=function(k,f){if(!['beet','wimpel','huette','tisch','kranz','lichter','schild','windrad'].includes(k))return _dkS8(k,f);const id=k+(f||0);if(DKC[id])return DKC[id];const c=cv(24,30),x=c.getContext('2d'),b=29;
if(k==='beet'){Rr(x,'#8a5a34',1,b-5,22,5);Rr(x,'#6b4428',2,b-6,20,2);[[4,'#e8556a'],[8,'#f2c94c'],[12,'#c9a6d8'],[16,'#e8556a'],[20,'#f4f0e9']].forEach(([a,cc],i)=>{Rr(x,'#3d8445',a,b-11+(i%2),1,5);dot(x,cc,a-1,b-13+(i%2),3,2)})}
if(k==='wimpel'){Rr(x,'#6b4428',1,b-24,2,24);Rr(x,'#6b4428',21,b-24,2,24);x.strokeStyle='#5a3820';x.lineWidth=1;x.beginPath();x.moveTo(2,b-22);x.quadraticCurveTo(12,b-15,22,b-22);x.stroke();['#c8462c','#f2c94c','#4f7fc0','#5f8a3a','#e8939e'].forEach((cc,i)=>{const a=4+i*3.6,y=b-21+Math.sin((i+.5)/5*Math.PI)*3.4;Pg(x,cc,[a,y,a+3,y,a+1.5,y+4])})}
if(k==='huette'){Rr(x,'#a8693a',3,b-12,18,12);Pg(x,'#b5483a',[1,b-12,23,b-12,12,b-21]);Rr(x,'#c98a52',3,b-12,18,2);E(x,'#3a2a1c',12,b-4,4,5);Rr(x,'#3a2a1c',8,b-4,8,4);Rr(x,'#f4f0e9',9,b-15,6,2)}
if(k==='tisch'){Rr(x,'#a8693a',1,b-11,22,3);Rr(x,'#c98a52',1,b-11,22,1);Rr(x,'#6b4428',4,b-8,2,8);Rr(x,'#6b4428',18,b-8,2,8);Rr(x,'#8a5a34',0,b-5,24,2);Rr(x,'#c8462c',8,b-13,8,2);for(let i=0;i<4;i++)Rr(x,'#f4f0e9',8+i*2,b-13,1,2)}
if(k==='kranz'){x.strokeStyle='#2f6b3a';x.lineWidth=3;x.beginPath();x.arc(12,b-14,7,0,7);x.stroke();[[6,b-17],[17,b-12],[12,b-21],[9,b-9]].forEach(([a,y])=>dot(x,'#c8462c',a,y,2,2));Rr(x,'#c8462c',10,b-8,4,3);Rr(x,'#6b4428',11,b-3,2,3)}
if(k==='lichter'){Rr(x,'#6b4428',1,b-20,2,20);Rr(x,'#6b4428',21,b-20,2,20);x.strokeStyle='#2a2a30';x.lineWidth=1;x.beginPath();x.moveTo(2,b-19);x.quadraticCurveTo(12,b-10,22,b-19);x.stroke();for(let i=0;i<6;i++){const a=4+i*3.2,y=b-18+Math.sin((i+.5)/6*Math.PI)*7;dot(x,(i+f)%2?'#ffe08a':['#ff9a5a','#9ad0ff','#f2b8cc'][i%3],Math.round(a),Math.round(y),2,2)}}
if(k==='schild'){Rr(x,'#6b4428',6,b-10,2,10);Rr(x,'#6b4428',16,b-10,2,10);Rr(x,'#c98a52',3,b-20,18,10);Rr(x,'#a8693a',3,b-11,18,1);Rr(x,'#5a3820',6,b-17,12,1);Rr(x,'#5a3820',7,b-14,10,1);dot(x,'#c8462c',11,b-19,2,1)}
if(k==='windrad'){Rr(x,'#f4f0e9',11,b-14,2,14);const r=f%2;[['#c8462c',0],['#f2c94c',1],['#4f7fc0',2],['#5f8a3a',3]].forEach(([cc,i])=>{const a=(i+r*.5)*Math.PI/2;Pg(x,cc,[12,b-17,12+Math.cos(a)*6,b-17+Math.sin(a)*6,12+Math.cos(a+.7)*5,b-17+Math.sin(a+.7)*5])});dot(x,'#2a1d15',11,b-18,2,2)}
return DKC[id]=c};
// Neue Aufträge passend dazu
ORG.push({k:'chore',n:6,from:'Ortsverschönerung',who:'Herr Brandt',sub:'Sauberer Hof',t:'Wir küren den schönsten Hof im Ort. Räum 6 Mal vor deinem Tierheim auf: Tipp Laub, Schnee oder Müll an, sobald welcher daliegt. Dann gibt es einen Zuschuss.',rew:{taler:45,ans:15}},
{k:'cake',n:1,from:'Landfrauen',who:'Frau Hinrichs',sub:'Kuchenbasar',t:'Wir unterstützen deinen Kuchenstand. Verkauf einmal Kuchen am Tor, dann legen wir eine Spende dazu.',rew:{taler:60,futter:20}});
ORGL.push({hair:'#5a3a22',skin:'#e8b890',shirt:'#3a5a8a',pants:'#4a4a4a'},{hair:'#c9c9c9',skin:'#f0c8a0',shirt:'#c8462c',pants:'#3a3a50',old:1,fem:1,dress:'#a8693a'});

/* ---------- Oberer Rand: Geld groß, Stufe gut sichtbar, Knöpfe rechts kleiner ---------- */
(()=>{const st=document.createElement('style');st.textContent=`
.chip{font-size:17px!important;padding:2px 8px 2px 4px!important;gap:5px!important;background:rgba(251,241,217,.97)!important}
.chip img{width:20px!important;height:20px!important}
#res{gap:5px!important}
.lvl{width:auto!important;min-width:170px;flex-direction:column;align-items:stretch!important;gap:2px!important;background:rgba(42,29,21,.86);border:2px solid var(--gold);padding:3px 8px 4px;text-shadow:none!important;color:#fbefd2!important;pointer-events:auto}
#lvt{font-size:13px;line-height:1.2}#lvt b{font-size:17px;color:#f6d27a;margin-right:4px}
.lvl .bar{height:7px!important;flex:none!important}
#lvn{font-size:11px;color:#e8d6b0}
#hb{gap:4px!important}
#hb button{font-size:11px!important;min-height:26px!important;padding:2px 6px!important;font-weight:600}
@media (max-width:700px){#hb button{font-size:10px!important;padding:2px 5px!important}.chip{font-size:15px!important}.chip img{width:17px!important;height:17px!important}}`;document.head.appendChild(st)})();
const _hud8=hud;hud=function(){_hud8();const e=$('#lvt');if(!e)return;const L=lv(G.ans),b=lvB(L+1);e.innerHTML=`<b>Stufe ${L}</b>${esc(thName())}${G.pr?` · ${G.pr} ${G.pr===1?'Stern':'Sterne'}`:''}`;let n=$('#lvn');if(!n){n=document.createElement('span');n.id='lvn';e.parentNode.appendChild(n)}n.textContent=`noch ${Math.max(0,b-G.ans)} Ansehen bis Stufe ${L+1}`};
try{hud()}catch(e){}

/* ---------- Post: Dankeskarte nennt das Tier, das wirklich vermittelt wurde ---------- */
const _adopt8=H.adopt;H.adopt=v=>{const[i,id]=String(v).split(':').map(Number);const a=A(id);const n=G.an.length;_adopt8(v);if(a&&G.an.length<n){G.lad={sp:a.sp,name:a.name};save()}};
const SPA={cat:'Unsere Katze',dog:'Unser Hund',rab:'Unser Hase',hed:'Unser Igel',owl:'Unsere Eule',rep:'Unser Reptil'};
const _letter8=letter;letter=function(m){if(m&&m.from==='Familie Berger'&&m.qk==='ad'){const l=G.lad;m.txt=l?`${SPA[l.sp]||'Unser Tier'} ${l.name} aus deinem Tierheim ist so glücklich! Wir möchten spenden, wenn du noch ein Tier vermittelst.`:'Unsere Nachbarn haben ein Tier aus deinem Tierheim und sind so glücklich! Wir möchten spenden, wenn du ein Tier vermittelst.'}return _letter8(m)};
G.mail.forEach(m=>{if(m.from==='Familie Berger'&&m.qk==='ad'&&!m.done)m.txt=G.lad?`${SPA[G.lad.sp]} ${G.lad.name} aus deinem Tierheim ist so glücklich! Wir möchten spenden, wenn du noch ein Tier vermittelst.`:'Ein Tier aus deinem Tierheim ist so glücklich bei uns! Wir möchten spenden, wenn du noch ein Tier vermittelst.'});

/* ---------- Stufen: Balken mit Zahlen, antippen zeigt alle Stufen und wie man Ansehen bekommt ---------- */
(()=>{const st=document.createElement('style');st.textContent=`.lvl{cursor:pointer}.lvl .bar{height:11px!important}#lvn{font-size:12px}
.lvt{width:100%;border-collapse:collapse;font-size:14px;margin:4px 0}.lvt td{padding:4px 6px;border-bottom:1px solid var(--par2);vertical-align:top}.lvt tr.on td{background:rgba(232,194,106,.35)}.lvt tr.ok td{color:var(--mut)}.lvt td:first-child{white-space:nowrap;font-weight:600}`;document.head.appendChild(st)})();
const LVU={2:[HOME.rab,'Katzen-Freigehege','Hundeauslauf','Futterküche (Hinterhof)'],3:[HOME.hed,'Terrarium','Tierarztpraxis (Hinterhof)'],4:[HOME.owl],5:['Katzencafé (Hinterhof)','Werbung: Zeitungsanzeige'],6:['Werbung: Plakate'],7:['Werbung: Radio']};
const _hud8b=hud;hud=function(){_hud8b();const l=$('.lvl');if(l){l.dataset.a='lvinfo';l.title='Stufen ansehen'}const n=$('#lvn');if(n){const L=lv(G.ans),a=lvB(L),b=lvB(L+1);n.textContent=`${G.ans-a} von ${b-a} Ansehen bis Stufe ${L+1} · antippen`}};
try{hud()}catch(e){}
H.lvinfo=()=>openD('lvinfo');
DLG.lvinfo=()=>{const L=lv(G.ans),a=lvB(L),b=lvB(L+1),p=Math.round((G.ans-a)/(b-a)*100);let rows='';for(let n=2;n<=Math.max(8,L+2);n++){const need=lvB(n),u=LVU[n]||['mehr und anspruchsvollere Familien'];rows+=`<tr class="${n<=L?'ok':n===L+1?'on':''}"><td>Stufe ${n}</td><td>${need} Ansehen${n<=L?' · geschafft':n===L+1?` · noch ${need-G.ans}`:''}</td><td>${u.map(esc).join(', ')}</td></tr>`}
return`<h2>Stufe ${L}</h2><p>Du hast <b>${G.ans} Ansehen</b>. Bis Stufe ${L+1} fehlen noch <b>${b-G.ans}</b>.</p><div class="bar" style="height:14px;margin:4px 0 2px"><i style="width:${p}%"></i></div><p class="mut">${p} % von Stufe ${L} zu Stufe ${L+1}</p>
<h2 style="margin-top:10px">So bekommst du Ansehen</h2><ul class="mut" style="margin:2px 0 6px 18px;padding:0;line-height:1.45"><li><b>Tiere vermitteln</b>: am meisten, je Familie 40 und mehr</li><li>Aufträge in der Post und vom Besuch am Tor</li><li>Nachtwache schaffen: +30</li><li>Hundeschau mit gutem Platz</li><li>Nachbarschafts-Jobs im ${esc(ortN?ortN():'Dorf')}: +5</li><li>Kuchenstand und Hof aufräumen: ein bisschen</li><li>Werbung am Laptop (ab Stufe 5)</li></ul><p class="mut">Vorsicht: Unbezahlte Rechnungen kosten Ansehen.</p>
<h2 style="margin-top:10px">Was jede Stufe freischaltet</h2><table class="lvt">${rows}</table>`};
