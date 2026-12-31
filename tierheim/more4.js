/* ===== Erweiterung 4: Terrarium mit Reptilien, seltene Felle, Tagesgeschenk, Wochenziele, Feste ===== */

/* ---------- Neue Tierart: Reptil (wohnt im Terrarium im Flur) ---------- */
COATS.rep={
natter:{n:'Kornnatter',r:'g',f:'snake',b:'#d8703a',s:'#a8402a',l:'#f2d6a8'},
gecko:{n:'Leopardgecko',r:'g',f:'liz',b:'#e8c25a',s:'#3a2a1c',l:'#f6ead2'},
python:{n:'Königspython',r:'s',f:'snake',b:'#5a4028',s:'#c8a050',l:'#efe2c8'},
agame:{n:'Bartagame',r:'s',f:'liz',b:'#c8a06a',s:'#9a7040',l:'#e8d2a8',big:1},
chamae:{n:'Chamäleon',r:'e',f:'liz',b:'#5aa84a',s:'#2f7a5a',l:'#c8e88a',cham:1},
albino:{n:'Albino-Natter',r:'l',f:'snake',b:'#f4e8e0',s:'#f2b8a8',l:'#ffffff',eye:'#d0384a'}};
SPN.rep='Reptil';HOME.rep='Terrarium';HOMED.rep='Im Flur, warm, mit Wärmelampe und Steinen zum Sonnen.';
BCOST.rep=260;BLV.rep=3;SPD.rep=5;AGE.rep={j:1,s:10,max:20};
NAMES.rep=['Kaa','Nagini','Rex','Gonzo','Pascal','Sly','Zorro','Medusa','Kiwi','Drago'];
SPECN.rep=['Opal'];
const TERR=[100,52,160,88];AREA.rep=[108,68,152,82];
function repFix(){if(!G.cap)return;if(G.cap.rep==null)G.cap.rep=2;if(G.built&&G.built.rep==null)G.built.rep=0}
repFix();

/* Sprites: Schlange und Echse */
const RPC={};
function repS(c,pose){const k=c.n+pose;if(RPC[k])return RPC[k];let s;
if(c.f==='snake'){s=cv(22,9);const x=s.getContext('2d'),eye=c.eye||'#1b1611';
 if(pose==='sleep'){E(x,c.b,10,5,8,3.5);E(x,c.s,10,5,5,2.2);E(x,c.b,10,5,2.5,1.2);Rr(x,c.b,15,2,4,3);dot(x,eye,17,3);[[4,5],[8,3],[13,7]].forEach(([a,b])=>dot(x,c.s,a,b,2,1))}
 else{const ph=pose==='walk1'?1:0;for(let i=0;i<17;i++){const y=4+Math.round(Math.sin((i+ph*2)/2.6)*2);Rr(x,c.b,i,y,1,3);if((i+ph)%4===0)dot(x,c.s,i,y,1,2);dot(x,c.l,i,y+2,1,1)}
  const hy=4+Math.round(Math.sin((17+ph*2)/2.6)*2);Rr(x,c.b,17,hy-1,4,3);dot(x,eye,19,hy-1);dot(x,'#c8462c',21,hy+1,1,1)}}
else{const big=c.big?1:0;s=cv(22,10);const x=s.getContext('2d'),eye=c.eye||'#1b1611',ph=pose==='walk1'?1:0,sl=pose==='sleep';
 const by=sl?6:5;
 Rr(x,c.b,1,by+1,6,1);Rr(x,c.b,4,by,4,2);
 Rr(x,c.b,7,by-1-big,9,4+big);dot(x,c.l,8,by+2,7,1);
 for(let i=0;i<4;i++)dot(x,c.s,8+i*2,by-1-big+((i+ph)%2),1,1);
 Rr(x,c.b,16,by-2-big,4,4);dot(x,c.b,20,by-1-big,1,2);dot(x,eye,18,by-1-big);
 if(c.cham){Rr(x,c.s,7,by-2,9,1);dot(x,c.l,18,by-3-big,1,1)}
 if(big){dot(x,c.s,16,by+2,4,1);dot(x,c.s,15,by+1,1,1)}
 if(!sl){const L=ph?[[8,1],[14,0]]:[[9,0],[13,1]];L.forEach(([a,o])=>{dot(x,c.s,a,by+3,1,2-o);dot(x,c.s,a+1+o,by+4,1,1)})}
 else{dot(x,c.s,9,by+3,2,1);dot(x,c.s,14,by+3,2,1)}}
return RPC[k]=s}
const _aSpr4=aSpr;aSpr=function(sp,coat,pose,flip,collar){if(sp!=='rep')return _aSpr4(sp,coat,pose,flip,collar);const k='rep'+coat+pose+(flip?1:0);if(RPC[k])return RPC[k];const b=repS(COATS.rep[coat]||COATS.rep.natter,pose);return RPC[k]=flip?flipC(b):b};

/* Wohnort, Bewegung, Haltung */
const _sceneOf4=sceneOf;sceneOf=function(a,e){return a.sp==='rep'?'flur':_sceneOf4(a,e)};
const _areaOf4=areaOf;areaOf=function(a,e){return a.sp==='rep'?AREA.rep:_areaOf4(a,e)};
const _poseOf4=poseOf;poseOf=function(a,e){if(a.sp!=='rep')return _poseOf4(a,e);const mv=e.st==='walk'||e.st==='play';return mv?(Math.floor(e.fr*3)%2?'walk1':'walk0'):e.st==='sleep'?'sleep':'walk0'};
const _upd4=updAnimals;updAnimals=function(dt){_upd4(dt);const R=AREA.rep;G.an.forEach(a=>{if(a.sp!=='rep')return;const e=ENT[a.id];if(!e)return;e.out=0;if(e.st==='door')e.st='sit';e.x=Math.max(R[0],Math.min(R[2],e.x));e.y=Math.max(R[1],Math.min(R[3],e.y))})};

/* Terrarium im Flur: zeichnen, Hindernis, antippen */
const _solids5=solids;solids=function(s){const R=_solids5(s);if(s==='flur'&&G.built.rep)R.push([TERR[0],TERR[1]+6,TERR[2],TERR[3]]);return R};
const _objs5=objs;objs=function(s){const O=_objs5(s);if(s==='flur'){const b=G.built.rep;O.push({rc:[TERR[0],TERR[1],TERR[2],TERR[3]],ap:[130,98],lab:b?`Terrarium ${resid('rep').length}/${G.cap.rep}`:'Bauplatz Terrarium',lp:[130,96],a:b?'room':'build',v:'rep'})}return O};
function terrBack(){const[x0,y0,x1,y1]=TERR,w=x1-x0,h=y1-y0;
 Rr(X,'#3a2a1c',x0,y0+h-6,w,8);Rr(X,'#5a3a22',x0+2,y0+h-4,w-4,4);
 Rr(X,'#2a3a2c',x0,y0,w,h-6);Rr(X,'#9ec8b0',x0+2,y0+2,w-4,h-10);
 Rr(X,'#c8a06a',x0+2,y0+h-16,w-4,8);for(let i=0;i<10;i++)dot(X,i%2?'#a8804a':'#e0c088',x0+4+i*5,y0+h-14+(i%3),2,1);
 E(X,'#8a8478',x0+12,y0+h-16,6,3);E(X,'#a8a296',x0+12,y0+h-17,4,2);
 Rr(X,'#7a5a3a',x0+38,y0+8,2,h-24);Rr(X,'#7a5a3a',x0+30,y0+14,12,2);
 Rr(X,'#3d8445',x0+48,y0+h-22,2,8);dot(X,'#5aa84a',x0+46,y0+h-24,6,3);
 Rr(X,'#2a1d15',x0+w-14,y0-6,10,6);const on=!isNight()||Math.floor(performance.now()/900)%2;E(X,on?'#f6d27a':'#c8a050',x0+w-9,y0+1,4,2);if(on){X.globalAlpha=.18;E(X,'#f6d27a',x0+w-12,y0+16,14,12);X.globalAlpha=1}}
function terrFront(){const[x0,y0,x1,y1]=TERR,w=x1-x0,h=y1-y0;X.globalAlpha=.22;Rr(X,'#e8fff4',x0+2,y0+2,w-4,h-10);X.globalAlpha=.55;Rr(X,'#ffffff',x0+5,y0+4,1,h-16);Rr(X,'#ffffff',x0+8,y0+4,1,6);X.globalAlpha=1;
 Rr(X,'#2a3a2c',x0,y0,w,2);Rr(X,'#2a3a2c',x0,y0,2,h-6);Rr(X,'#2a3a2c',x1-2,y0,2,h-6);Rr(X,'#2a3a2c',x0,y0+h-8,w,2)}
function terrSpot(){const[x0,y0,x1,y1]=TERR;X.globalAlpha=.5;X.strokeStyle='#a8804a';X.setLineDash([3,2]);X.strokeRect(x0+.5,y0+20.5,x1-x0-1,y1-y0-21);X.setLineDash([]);X.globalAlpha=1}
const _moreList5=moreList;moreList=function(list){_moreList5(list);if(scene!=='flur')return;if(G.built.rep){list.push({y:TERR[1]+1,f:terrBack});list.push({y:TERR[3]-1,f:terrFront})}else list.push({y:TERR[1],f:terrSpot})};
window.moreList=moreList;
const _build4=DLG.build;DLG.build=sp=>{if(sp!=='rep')return _build4(sp);const lk=lv(G.ans)<BLV.rep;return`<h2>Bauplatz: Terrarium</h2><p>${HOMED.rep}</p><p class="mut">Mit einem Terrarium nimmst du auch Reptilien auf: Kornnattern, Geckos, und ganz selten eine Bartagame oder ein Chamäleon. Manche Familien suchen genau so ein Tier.</p>${lk?`<p class="msg">Ab Stufe ${BLV.rep}. Vermittle Tiere, um aufzusteigen.</p>`:`<div class="btns"><button class="px grn" data-a="build" data-v="rep"${G.taler<BCOST.rep?' disabled':''}>Bauen <small>${BCOST.rep} Taler</small></button></div>`}`};

/* Fundtiere und Familien für Reptilien */
const _spawnStray4=spawnStray;spawnStray=function(){if(G.stray)return;if(G.built.rep&&Math.random()<.15){const cs=Object.keys(COATS.rep).filter(c=>!COATS.rep[c].x),w={g:60,s:26,e:11,l:3};let tot=cs.reduce((s,c)=>s+w[COATS.rep[c].r],0),r=Math.random()*tot,c=cs[0];for(const q of cs){r-=w[COATS.rep[q].r];if(r<0){c=q;break}}const t1=pick(TRAITS.filter(t=>t!=='verspielt')),col=Math.random()<.45;G.stray={sp:'rep',c,name:col?pick(NAMES.rep):'',tr:[t1],trust:t1==='ängstlich'?0:10,col:col?1:0};mkStray();save();toast(col?`${G.stray.name} wurde in einer Kiste am Tor abgegeben.`:`Jemand hat eine Kiste am Tor abgestellt. Darin: ${COATS.rep[c].n}.`);return}_spawnStray4()};
const _newReq4=newReq;newReq=function(){const q=_newReq4();if(G.built.rep&&Math.random()<.15){q.sp='rep';q.tr=pick(['ruhig','neugierig','mutig']);q.txt=pick(['Wir wünschen uns ein Reptil für unser Wohnzimmer.','Unser Sohn träumt von einer Schlange.','Wir suchen einen Gecko oder etwas Ähnliches.'])}return q};
const _applyLoc5=applyLoc;applyLoc=function(){repFix();_applyLoc5()};
const _animal4=DLG.animal;DLG.animal=id=>{const h=_animal4(id),a=A(id);if(!a||a.sp!=='rep'||!h)return h;return h.replace('Kam mit Halsband und Namensmarke','Kam mit Namensschild an der Kiste').replace('Kam ohne Halsband','Kam ohne Namen').replace(/<p[^>]*>In der Nachtwache[^<]*<\/p>/,'').replace(/In der Nachtwache macht Vertrauen[^<.]*\./,'')};
/* Reptil am Tor sitzt in einer Kiste */
const _moreList6=moreList;moreList=function(list){_moreList6(list);if(scene==='hof'&&STRAY&&STRAY.d.sp==='rep'){const s=STRAY;list.push({y:s.y-.5,f:()=>{const c=prop('crate');X.drawImage(c,Math.round(s.x-c.width/2),Math.round(s.y-c.height+3))}})}};
window.moreList=moreList;

/* ---------- Seltene Felle bei Fundtieren: etwa 1 zu 150 ---------- */
Object.assign(COATS.cat,{sternen:{n:'Sternenstaub',r:'m',x:1,b:'#2f3a6a',s:'#1f2850',l:'#e8ecff',d:'#c8d0ff',pt:'tabby',eye:'#f6e27a'}});
Object.assign(COATS.dog,{merle:{n:'Blue Merle',r:'m',x:1,b:'#9aa4b4',s:'#3a3e48',l:'#f1eee8',e:'#3a3e48',pt:'spots',eye:'#5aa8f0'}});
Object.assign(COATS.rab,{rosen:{n:'Rosenquarz',r:'m',x:1,b:'#f2c0d0',s:'#d890a8',l:'#fff0f5',eye:'#8a3a5a'}});
Object.assign(COATS.hed,{albino:{n:'Schneeigel',r:'m',x:1,b:'#f4f0e9',s:'#d8d2c8',l:'#ffffff',eye:'#d0384a'}});
Object.assign(COATS.owl,{schnee:{n:'Schneeeule',r:'m',x:1,b:'#f4f4f0',s:'#c8c8c0',l:'#ffffff',f:'#e8e8e0'}});
COATS.rep.regen={n:'Regenbogenboa',r:'m',x:1,f:'snake',b:'#c87a3a',s:'#6a5ac8',l:'#f6e27a'};
Object.assign(XEL,{sternen:'i',merle:'f',rosen:'i',albino:'i',schnee:'i'});
const RARE={cat:'sternen',dog:'merle',rab:'rosen',hed:'albino',owl:'schnee',rep:'regen'};
const RAREN={cat:['Nebula','Stella'],dog:['Saphir','Sturm'],rab:['Rosalie','Quarz'],hed:['Perle','Flocke'],owl:['Hedwig','Silber'],rep:['Iris','Prisma']};
const RARE_P=1/150;
const _spawnStray5=spawnStray;spawnStray=function(){const had=!!G.stray;_spawnStray5();const s=G.stray;if(had||!s||(COATS[s.sp]?.[s.c]||{}).x||Math.random()>=RARE_P)return;
s.c=RARE[s.sp];s.name=pick(RAREN[s.sp]);s.col=1;s.trust=Math.max(s.trust,15);mkStray();save();setTimeout(()=>toast(`Unglaublich: ${s.name} steht am Tor, ein ${(COATS[s.sp]?.[s.c]||{}).n}! So ein Fell sieht man fast nie.`),600)};
(()=>{const st=document.createElement('style');st.textContent='.r-m{color:#1f8a8a}';document.head.appendChild(st)})();

/* ---------- Tagesgeschenk am Tor mit Serie (7 Tage) ---------- */
const dKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const DGR=[{t:30},{t:20,f:10},{t:40,h:5},{t:60},{f:20,h:10},{t:80},{t:120,box:1}];
const dgTxt=r=>[r.t?r.t+' Taler':'',r.f?r.f+' Futter':'',r.h?r.h+' Herzen':'',r.box?'eine Lumi-Box':''].filter(Boolean).join(', ');
function dgReady(){return G.pl&&(G.intro==null||G.intro>=3)&&(!G.dg||G.dg.last!==tKey())}
function dgNext(){const g=G.dg||{last:null,s:0};return g.last===dKey(Date.now()-864e5)?g.s%7+1:1}
DLG.dgift=()=>{if(!dgReady())return'';const n=dgNext();return`<h2>Geschenk am Tor</h2><p>Jemand hat dir etwas vor das Tor gestellt. Komm jeden Tag vorbei, dann wird es jeden Tag größer.</p><div class="dgr">${DGR.map((r,i)=>`<div class="${i+1<n?'got':i+1===n?'now':''}"><b>Tag ${i+1}</b><span>${dgTxt(r)}</span></div>`).join('')}</div><div class="btns"><button class="px grn" data-a="dgok">Öffnen <small>Tag ${n}: ${dgTxt(DGR[n-1])}</small></button></div>`};
H.dgok=()=>{if(!dgReady())return closeD();const n=dgNext(),r=DGR[n-1];G.taler+=r.t||0;G.futter+=r.f||0;G.herz+=r.h||0;if(r.box)G.box=(G.box||0)+1;G.dg={last:tKey(),s:n};wkProg('dg',1);save();hud();closeD();labels();toast(`Tag ${n}: ${dgTxt(r)}.${n===7?' Eine ganze Woche geschafft!':''}`)};
const GIFTP=[236,240];
const _objs6=objs;objs=function(s){const O=_objs6(s);if(s==='hof'&&dgReady())O.push({rc:[GIFTP[0]-8,GIFTP[1]-12,GIFTP[0]+8,GIFTP[1]+2],ap:[GIFTP[0],GIFTP[1]-14],lab:'Geschenk',lp:[GIFTP[0],GIFTP[1]-16],a:'dgift',v:''});return O};
function giftDraw(){const[x,y]=GIFTP,b=Math.round(Math.sin(performance.now()/300));Rr(X,'rgba(0,0,0,.2)',x-7,y,14,2);Rr(X,'#c8462c',x-6,y-10+b,12,10);Rr(X,'#e8604a',x-6,y-10+b,12,2);Rr(X,'#f2c94c',x-1,y-10+b,2,10);Rr(X,'#f2c94c',x-6,y-6+b,12,2);dot(X,'#f2c94c',x-4,y-13+b,3,3);dot(X,'#f2c94c',x+1,y-13+b,3,3)}
const _moreList7=moreList;moreList=function(list){_moreList7(list);if(scene==='hof'&&dgReady())list.push({y:GIFTP[1],f:giftDraw})};window.moreList=moreList;
let dgShown='';setInterval(()=>{if(dgReady()&&dgShown!==tKey()&&!D){dgShown=tKey();if(scene==='hof')labels();toast('Am Tor liegt ein Geschenk für dich.')}},5000);

/* ---------- Wochenziele: drei große Ziele pro Woche ---------- */
const WKP=[
{k:'ad',n:20,t:'Vermittle 20 Tiere'},
{k:'care',n:200,t:'Versorge deine Tiere 200 Mal'},
{k:'wv',n:60,t:'Schaffe 60 Wellen in der Nachtwache'},
{k:'tdh',n:3,t:'Gewinne 3 Nachtwachen auf Schwer'},
{k:'tdw',n:8,t:'Gewinne 8 Nachtwachen'},
{k:'heal',n:8,t:'Mach 8 kranke Tiere gesund'},
{k:'take',n:12,t:'Nimm 12 Fundtiere auf'},
{k:'dg',n:7,t:'Hol dir an 7 Tagen das Geschenk am Tor'},
{k:'tal',n:3000,t:'Verdiene 3000 Taler'}];
const WKR={t:400,box:2};
function wkKey(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return dKey(d.getTime())}
function wkEnd(){const d=new Date(wkKey()+'T00:00:00');d.setDate(d.getDate()+7);return d.getTime()}
function wkNow(){if(!G.wk||G.wk.id!==wkKey()){const p=WKP.slice().sort(()=>Math.random()-.5).slice(0,3);G.wk={id:wkKey(),g:p.map(q=>({k:q.k,n:q.n,t:q.t,p:0,got:0})),all:0};if(G.pl&&(G.intro==null||G.intro>=3)&&typeof letter==='function'&&G.mail)letter({k:'letter',from:'Tierschutzverein',sub:'Neue Wochenziele',txt:`Diese Woche schaffst du es bestimmt: ${G.wk.g.map(q=>q.t).join(', ')}. Für jedes Ziel gibt es ${WKR.t} Taler und ${WKR.box} Lumi-Boxen, für alle drei zusammen noch eine Krone für ein Tier deiner Wahl.`});save()}return G.wk}
function wkProg(k,n){if(!G.pl||(G.intro!=null&&G.intro<3))return;const w=wkNow();w.g.forEach(q=>{if(q.k!==k||q.p>=q.n)return;q.p=Math.min(q.n,q.p+(n||1));if(q.p>=q.n)toast(`Wochenziel geschafft: ${q.t}. Belohnung unter Ziele.`)})}
const _qProg4=qProg;qProg=function(k,n){_qProg4(k,n);wkProg(k,n)};
const _tdEnd4=tdEnd;tdEnd=function(){const won=N&&N.st==='won',hard=N&&N.dif==='s';_tdEnd4();if(won){wkProg('tdw',1);if(hard)wkProg('tdh',1)}};
let talLast=null;setInterval(()=>{if(talLast!=null&&G.taler>talLast)wkProg('tal',G.taler-talLast);talLast=G.taler},2000);
function wkHtml(){const w=wkNow(),left=Math.max(0,Math.ceil((wkEnd()-Date.now())/864e5));return`<h2 style="margin-top:12px">Wochenziele</h2><p class="mut">Noch ${left} ${left===1?'Tag':'Tage'}. Je Ziel ${WKR.t} Taler und ${WKR.box} Lumi-Boxen.</p><div class="alist">${w.g.map((q,i)=>`<div class="arow"><span class="gk${q.p>=q.n?' ok':''}"></span><span><b>${esc(q.t)}</b><br><span class="mut">${Math.min(q.p,q.n)} von ${q.n}</span><span class="wbar"><i style="width:${Math.round(Math.min(1,q.p/q.n)*100)}%"></i></span></span>${q.p>=q.n&&!q.got?`<button class="px grn sm" data-a="wkget" data-v="${i}">Abholen</button>`:q.got?'<span class="mut">Abgeholt</span>':''}</div>`).join('')}</div>${w.g.every(q=>q.got)?w.all?'<p class="mut">Alle drei geschafft. Stark!</p>':'<div class="btns"><button class="px grn" data-a="wkall">Alle drei geschafft: Krone abholen</button></div>':''}`}
H.wkget=v=>{const q=wkNow().g[Number(v)];if(!q||q.p<q.n||q.got)return;q.got=1;G.taler+=WKR.t;G.box=(G.box||0)+WKR.box;save();hud();renderD();toast(`+${WKR.t} Taler und ${WKR.box} Lumi-Boxen.`)};
H.wkall=()=>{const w=wkNow();if(!w.g.every(q=>q.got)||w.all)return;w.all=1;G.inv.wkrone=(G.inv.wkrone||0)+1;save();renderD();toast('Die Wochenkrone liegt in deiner Tasche.')};
const _goals4=DLG.goals;DLG.goals=()=>_goals4()+wkHtml();
Object.assign(ACC,{wkrone:{n:'Wochenkrone',s:'h',r:'l',ev:'wk'}});
setInterval(()=>{if(G.pl)wkNow()},60000);
const _accDraw4=accDraw;accDraw=function(x,k,p,fr){return _accDraw4(x,k==='wkrone'?'krone':k,p,fr)};
(()=>{const st=document.createElement('style');st.textContent='.dgr{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:8px 0}.dgr div{border:2px solid #c9b48a;padding:4px 2px;text-align:center;font-size:11px;display:flex;flex-direction:column;gap:2px}.dgr div.got{opacity:.45}.dgr div.now{border-color:#5f8a3a;background:#e4f0d0}.wbar{display:block;height:5px;background:#e0d2b4;margin-top:3px;width:160px}.wbar i{display:block;height:100%;background:#8fc25a}';document.head.appendChild(st)})();

/* ---------- Feste nach Datum: Einladung per Post, Schmuck im Hof, Fest-Aufgabe mit Anziehsache, die es nur dann gibt ---------- */
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da)}
const FESTS=[
{k:'weih',n:'Weihnachten',from:[12,18],to:[12,26],qk:'ad',qn:3,q:'Vermittle 3 Tiere, damit sie Weihnachten in einem Zuhause feiern',acc:'rentier',von:'Weihnachtsmarkt im Dorf',txt:'Der Weihnachtsmarkt hat begonnen! Wir würden uns freuen, wenn bis Heiligabend noch ein paar Tiere ein Zuhause finden.'},
{k:'silv',n:'Silvester',from:[12,31],to:[1,1],qk:'care',qn:15,q:'Versorge deine Tiere 15 Mal, damit sie bei dem Knallen ruhig bleiben',acc:'partyhut',von:'Nachbarschaft',txt:'Heute Nacht gibt es Feuerwerk. Viele Tiere haben Angst vor dem Knallen. Kümmere dich gut um sie!'},
{k:'valen',n:'Valentinstag',from:[2,12],to:[2,15],qk:'ad',qn:2,q:'Vermittle 2 Tiere: Liebe auf den ersten Blick',acc:'herzchen',von:'Partnerbörse Pfotenglück',txt:'Zum Valentinstag suchen viele Paare ein gemeinsames Haustier.'},
{k:'ostern',n:'Ostern',e:[-2,1],qk:'care',qn:12,q:'Versorge deine Tiere 12 Mal über Ostern',acc:'blumenkranz',von:'Kindergarten Sonnenschein',txt:'Frohe Ostern! Die Kinder haben bunte Eier im Hof versteckt.'},
{k:'mitts',n:'Sommerfest',from:[6,20],to:[6,24],qk:'take',qn:2,q:'Nimm 2 Fundtiere auf',acc:'sonnenblume',von:'Dorfverein',txt:'Es ist Sommerfest! Laternen hängen am Zaun, und überall wird gefeiert.'},
{k:'hallo',n:'Halloween',from:[10,28],to:[11,1],qk:'wv',qn:15,q:'Schaffe 15 Wellen in der Nachtwache, die Waschbären sind besonders frech',acc:'fledermaus',von:'Gespensterclub',txt:'Huuh! Zu Halloween ist die Waschbärenbande nachts unterwegs. Halte gut Wache!'}];
function festNow(){const d=window.__festDate?new Date(window.__festDate):new Date(),y=d.getFullYear(),md=(d.getMonth()+1)*100+d.getDate();
for(const f of FESTS){if(f.e){const E0=easter(y),a=new Date(E0),b=new Date(E0);a.setDate(a.getDate()+f.e[0]);b.setDate(b.getDate()+f.e[1]);b.setHours(23,59);if(d>=a&&d<=b)return{...f,id:f.k+'-'+y}}
 else{const A0=f.from[0]*100+f.from[1],B0=f.to[0]*100+f.to[1];if(A0<=B0?(md>=A0&&md<=B0):(md>=A0||md<=B0))return{...f,id:f.k+'-'+(A0>B0&&md<=B0?y-1:y)}}}return null}
function festTick(){if(!G.pl||(G.intro!=null&&G.intro<3))return;const f=festNow();if(!f)return;if(!G.fest||G.fest.id!==f.id){G.fest={id:f.id,p:0,got:0};if(G.mail)letter({k:'letter',from:f.von,sub:`Einladung: ${f.n}`,txt:`${f.txt} Fest-Aufgabe: ${f.q}. Als Dank gibt es etwas zum Anziehen, das es nur jetzt gibt.`});save()}}
setInterval(festTick,10000);setTimeout(festTick,1500);
const _qProg5=qProg;qProg=function(k,n){_qProg5(k,n);const f=festNow();if(f&&G.fest&&G.fest.id===f.id&&k===f.qk&&G.fest.p<f.qn){G.fest.p=Math.min(f.qn,G.fest.p+(n||1));if(G.fest.p>=f.qn)toast(`Fest-Aufgabe geschafft! Abholen unter Ziele.`);save()}};
function festHtml(){const f=festNow();if(!f||!G.fest||G.fest.id!==f.id)return'';const ok=G.fest.p>=f.qn;return`<h2 style="margin-top:12px">${f.n}</h2><div class="alist"><div class="arow"><img src="${accU(f.acc)}" alt="" style="width:40px;height:40px"><span><b>${esc(f.q)}</b><br><span class="mut">${Math.min(G.fest.p,f.qn)} von ${f.qn} · Belohnung: ${ACC[f.acc].n} (nur zu ${f.n})</span></span>${ok&&!G.fest.got?'<button class="px grn sm" data-a="fsget">Abholen</button>':G.fest.got?'<span class="mut">Abgeholt</span>':''}</div></div>`}
H.fsget=()=>{const f=festNow();if(!f||!G.fest||G.fest.got||G.fest.p<f.qn)return;G.fest.got=1;G.inv[f.acc]=(G.inv[f.acc]||0)+1;G.taler+=100;save();hud();renderD();toast(`${ACC[f.acc].n} und 100 Taler. Du findest es in der Tasche.`)};
const _goals5=DLG.goals;DLG.goals=()=>{const h=_goals5();const fh=festHtml();return fh?h.replace('<h2 style="margin-top:12px">Wochenziele</h2>',fh+'<h2 style="margin-top:12px">Wochenziele</h2>'):h};
/* Anziehsachen der Feste */
Object.assign(ACC,{rentier:{n:'Rentiergeweih',s:'h',r:'l',ev:'fest'},partyhut:{n:'Partyhut',s:'h',r:'l',ev:'fest'},herzchen:{n:'Herzanhänger',s:'n',r:'l',ev:'fest'},blumenkranz:{n:'Blumenkranz',s:'h',r:'l',ev:'fest'},sonnenblume:{n:'Sonnenblume',s:'h',r:'l',ev:'fest'},fledermaus:{n:'Fledermausflügel',s:'h',r:'l',ev:'fest'}});
const _accDraw5=accDraw;accDraw=function(x,k,p,fr){const[a,b]=p;
if(k==='rentier'){Rr(x,'#8a5a34',a-3,b-4,1,4);Rr(x,'#8a5a34',a+3,b-4,1,4);dot(x,'#8a5a34',a-4,b-5,1,2);dot(x,'#8a5a34',a-2,b-6,1,2);dot(x,'#8a5a34',a+2,b-6,1,2);dot(x,'#8a5a34',a+4,b-5,1,2);return}
if(k==='partyhut'){Pg(x,'#4f7fc0',[a-3,b,a+3,b,a,b-7]);dot(x,'#f2c94c',a-1,b-3,1,1);dot(x,'#e8556a',a+1,b-2,1,1);dot(x,'#e8556a',a,b-8,1,1);dot(x,'#f2c94c',a-1,b-9,1,1);return}
if(k==='herzchen'){dot(x,'#c8462c',a-1,b+1,1,1);dot(x,'#c8462c',a+1,b+1,1,1);Rr(x,'#e8556a',a-1,b+2,3,1);dot(x,'#e8556a',a,b+3,1,1);return}
if(k==='blumenkranz'){[['#e8556a',-4],['#f2c94c',-2],['#f4f0e9',0],['#c9a6d8',2],['#e8556a',4]].forEach(([c,o])=>dot(x,c,a+o,b-1,1,1));Rr(x,'#5aa84a',a-4,b,9,1);return}
if(k==='sonnenblume'){Rr(x,'#f2c94c',a-2,b-3,5,3);dot(x,'#f2c94c',a-1,b-4,3,1);dot(x,'#f2c94c',a-1,b,3,1);dot(x,'#f2c94c',a-3,b-2,1,1);dot(x,'#f2c94c',a+3,b-2,1,1);Rr(x,'#7a4a26',a-1,b-3,3,2);dot(x,'#5aa84a',a+2,b,2,1);return}
if(k==='fledermaus'){Pg(x,'#2a2230',[a-1,b,a-6,b-3,a-5,b-1,a-4,b-2,a-3,b]);Pg(x,'#2a2230',[a+1,b,a+6,b-3,a+5,b-1,a+4,b-2,a+3,b]);return}
return _accDraw5(x,k,p,fr)};
/* Festschmuck im Hof */
function festDeco(f){const now=performance.now(),nt=isNight();
if(f.k==='weih'||f.k==='mitts'){const C=f.k==='weih'?['#e8556a','#f2c94c','#5aa84a','#4f7fc0']:['#f2a03a','#e8556a','#f6d27a'];for(let x=16,i=0;x<466;x+=8,i++){if(x>218&&x<262)continue;const y=247+Math.round(Math.sin(x/16*Math.PI)*2);const on=f.k==='mitts'||(Math.floor(now/500)+i)%3;if(f.k==='mitts'){Rr(X,C[i%3],x-1,y,3,4);dot(X,'#7a4a26',x,y-1)}else if(on){if(nt){X.globalAlpha=.35;E(X,C[i%4],x,y+1,3,3);X.globalAlpha=1}dot(X,C[i%4],x,y,2,2)}}}
if(f.k==='hallo'){[[150,236],[300,238],[60,200],[420,206]].forEach(([x,y])=>{E(X,'#e07a2e',x,y-3,5,4);Rr(X,'#3d8445',x-1,y-9,2,2);const g=nt?'#f6d27a':'#2a1d15';dot(X,g,x-3,y-4,2,1);dot(X,g,x+1,y-4,2,1);Rr(X,g,x-2,y-1,4,1);if(nt){X.globalAlpha=.25;E(X,'#f6d27a',x,y-3,9,7);X.globalAlpha=1}})}
if(f.k==='ostern'){[[90,232],[170,242],[296,236],[380,240],[436,226],[50,236]].forEach(([x,y],i)=>{E(X,['#e8939e','#8fc2e8','#f2e27a','#b8e0a0','#c9a6d8','#f2b87a'][i],x,y-3,2.5,3.5);dot(X,'#ffffff',x-1,y-4,2,1)})}
if(f.k==='valen'){for(let i=0;i<6;i++){const t=(now/4000+i/6)%1,x=60+i*70+Math.sin(now/700+i)*6,y=230-t*160;X.globalAlpha=1-t;Rr(X,'#e8556a',x,y,2,2);Rr(X,'#e8556a',x+3,y,2,2);Rr(X,'#e8556a',x,y+1,5,2);Rr(X,'#e8556a',x+1,y+3,3,1);dot(X,'#e8556a',x+2,y+4);X.globalAlpha=1}}
if(f.k==='silv'&&nt){for(let i=0;i<3;i++){const per=2600,t=((now+i*900)%per)/per,cx=110+i*130,cy=40+i%2*16,c=['#f2c94c','#e8556a','#8fc2e8'][i];if(t<.25){dot(X,'#f6ead2',cx,Math.round(cy+60*(1-t*4)),1,3)}else{const r=(t-.25)*36;X.globalAlpha=Math.max(0,1-(t-.25)*1.4);for(let a=0;a<12;a++)dot(X,c,Math.round(cx+Math.cos(a/12*6.283)*r),Math.round(cy+Math.sin(a/12*6.283)*r),2,2);X.globalAlpha=1}}}}
const _moreList8=moreList;moreList=function(list){_moreList8(list);if(scene!=='hof')return;const f=festNow();if(f)list.push({y:f.k==='silv'||f.k==='valen'?9000:255,f:()=>festDeco(f)})};window.moreList=moreList;

/* ---------- Schilder: klein, rund, nur in der Nähe der Figur ---------- */
const LBL_NEAR=30;
const _labels4=labels;labels=function(){_labels4();if(scene==='td')return;const O=objs(scene).filter(o=>o.lab);LBL.forEach((l,i)=>{if(O[i])l.rc=O[i].rc})};
const rDist=(x,y,r)=>Math.hypot(Math.max(r[0]-x,0,x-r[2]),Math.max(r[1]-y,0,y-r[3]));
const _lblPos4=lblPos;lblPos=function(){_lblPos4();const all=!!BM;for(const l of LBL){const on=all||(l.rc?rDist(P.x,P.y,l.rc):Math.hypot(P.x-l.x,P.y-l.y))<LBL_NEAR;if(l.on!==on){l.on=on;l.el.classList.toggle('near',on)}}};
(()=>{const st=document.createElement('style');st.textContent='.lbl{font-size:10px;padding:2px 7px 3px;border:1px solid rgba(232,196,130,.7);border-radius:10px;background:rgba(43,29,20,.68);opacity:0;pointer-events:none;transition:opacity .25s}.lbl.near{opacity:1;pointer-events:auto}.lbl.door{border-color:rgba(242,201,76,.8)}';document.head.appendChild(st)})();
