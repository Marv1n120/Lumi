/* ===== Mehr Abwechslung bei neuen Tieren, und Leute geben Tiere ab (mit Grund) ===== */
const ABG={
 all:[['Frau Kessler','Ich ziehe ins Pflegeheim, dort darf ich keine Tiere halten.'],['Herr Yilmaz','Meine Frau ist allergisch geworden. Es bricht mir das Herz.'],['Familie Brehm','Wir ziehen in eine Mietwohnung, Haustiere sind dort verboten.'],
  ['Herr Lorenz','Ich gehe für ein Jahr ins Ausland und habe niemanden, der aufpasst.'],['Frau Albers','Die Tierarztrechnungen kann ich mir einfach nicht mehr leisten.'],['Familie Schuster','Wir haben ein Baby bekommen und schaffen es zeitlich nicht mehr.'],
  ['Herr Brockmann','Ich arbeite jetzt Schicht und bin kaum noch zu Hause.'],['Frau Wendt','Meine Mutter ist gestorben. Das Tier war ihres, ich kann es nicht behalten.']],
 cat:[['Frau Ostermann','Sie verträgt sich nicht mit unserer neuen Katze. Die beiden streiten nur.'],['Herr Pohl','Sie markiert überall in der Wohnung. Wir wissen nicht weiter.']],
 dog:[['Herr Dreyer','Er ist viel größer geworden als gedacht. Er braucht einen Garten.'],['Frau Rademacher','Er ist zu wild für meine Kinder. Er braucht jemanden mit Erfahrung.'],['Herr Kamp','Ich kann wegen meiner Hüfte nicht mehr lange Gassi gehen.']],
 rab:[['Familie Thiel','Die Kinder wollten unbedingt einen Hasen. Jetzt kümmert sich keiner mehr.'],['Herr Wolters','Ein Geschenk zu Ostern. Wir hatten keine Ahnung, wie viel Arbeit das ist.']],
 gp:[['Familie Krüger','Die Kinder haben die Lust verloren. Ein Meerschweinchen allein ist auch traurig.']],
 tur:[['Herr Bruns','Die gehörte schon meinem Opa. Sie wird älter als ich, ich schaffe es nicht mehr.']],
 rep:[['Herr Janssen','Das Terrarium ist zu klein geworden und ein großes kann ich nicht bezahlen.']]};
const FUNDV={hed:[['Herr Brandt','Ich hab ihn im Laubhaufen gefunden. Viel zu klein für den Winter.'],['Emma','Der lag mitten auf der Straße! Kannst du ihm helfen?']],
 owl:[['Herr Petersen','Sie saß auf meinem Dachboden und kann kaum fliegen.'],['Gärtner Jonas','Die hat sich im Netz über meinen Beeten verheddert.']]};
{const _spV=spawnStray;spawnStray=function(){if(G.stray)return;const H0=G.sth||(G.sth=[]),_t=toast;let msg='';toast=m=>{msg=m};
 try{for(let k=0;k<7;k++){G.stray=null;_spV();const s=G.stray;if(!s)break;const sps=['cat','dog','rab','hed','owl','gp','tur','rep'].filter(q=>G.built[q]&&resid(q).length<(G.cap[q]||0));
  const last2=H0.slice(-2).map(h=>h[0]),sameSp=sps.length>1&&last2.length===2&&last2.every(q=>q===s.sp),sameC=H0.slice(-4).some(h=>h[0]===s.sp&&h[1]===s.c)&&Object.keys(COATS[s.sp]).length>2;
  if(k<6&&(sameSp||sameC))continue;break}}finally{toast=_t}
 const s=G.stray;if(!s){if(msg)toast(msg);return}H0.push([s.sp,s.c]);if(H0.length>8)H0.shift();
 if(!(COATS[s.sp]?.[s.c]||{}).x&&Math.random()<.4){const F=FUNDV[s.sp],L=F||[...(ABG[s.sp]||[]),...(['cat','dog','rab'].includes(s.sp)?ABG.all:[])];if(L.length){const [w,why]=pick(L);s.ab={w,why,f:F?1:0};
  if(!F){s.col=1;if(!s.name)s.name=pick(NAMES[s.sp]||['Bobby']);s.trust=Math.max(s.trust||0,25)}save();toast(F?`${w} bringt ${s.name?s.name:'ein'+(s.sp==='owl'?'e Eule':'en Igel')} ans Tor.`:`${w} möchte ${s.name} bei dir abgeben.`);return}}
 save();if(msg)toast(msg)}}
{const _dsV=DLG.stray;DLG.stray=()=>{let h=_dsV();const s=G.stray;if(!h||!s||!s.ab)return h;const a=s.ab;
 h=h.replace(/<h2>[^<]*<\/h2>/,`<h2>${a.f?(s.name?esc(s.name):'Ein '+SPN[s.sp])+' wurde gefunden':esc(s.name)+' wird abgegeben'}</h2><div class="mut" style="margin:2px 0 4px"><b>${esc(a.w)}:</b> „${esc(a.why)}“</div>`);
 return a.f?h:h+`<p class="mut">${esc(s.name)} kennt schon Menschen und vertraut dir schneller. ${esc(a.w)} gibt eine kleine Spende dazu, wenn du aufnimmst.</p>`}}
{const _tkV=H.take;H.take=v=>{const s=G.stray;_tkV(v);if(s&&s.ab&&!s.ab.f&&G.stray!==s){G.taler+=20;save();hud();setTimeout(()=>toast(`${s.ab.w} bedankt sich und spendet 20 Taler.`),900)}}}
/* Schritte der Dorfleute passend zum Tempo (nicht trippeln) */
{const _hwfV=hwf;hwf=function(n,mv){if(!mv||n===P)return _hwfV(n,mv);if(n._ho==null)n._ho=Math.random()*4;return 1+Math.floor(performance.now()/210+n._ho)%4}}
/* ===== Nachtwache: Tippen zuverlässig =====
   Die Leiste unten wird während einer Welle ständig neu gebaut. Ein Tipp (Finger runter, Finger hoch) ging verloren,
   wenn der Knopf dazwischen ersetzt wurde. Jetzt wird nicht neu gebaut, solange der Finger liegt. */
let TRD=0;
{const el=document.getElementById('tray');if(el){
 el.addEventListener('pointerdown',()=>{TRD=1;clearTimeout(TRD.t)},true);
 const up=()=>{setTimeout(()=>{if(TRD){TRD=0;try{tray()}catch(e){}}},80)};['pointerup','pointercancel'].forEach(k=>el.addEventListener(k,up,true));
 /* Sicherheit: nie länger als 1,5 s eingefroren */
 setInterval(()=>{if(TRD&&++TRD>6){TRD=0;try{tray()}catch(e){}}},250)}}
{const _trV=tray;tray=function(){if(TRD)return;return _trV()}}
/* Tiere auf dem Feld: Tippen aufs Bild zählt, auch wenn es knapp daneben ist. Platz setzen: nächstes freies Feld in Reichweite. */
{const _tdV=tdTap;tdTap=function(x,y){if(!N||N.aim)return _tdV(x,y);
 let best=null,bd=14;N.tw.forEach(t=>{const d=Math.hypot(x-t.x,y-(t.y-7));if(d<bd){bd=d;best=t}});
 if(best&&(!N.pick||bd<9)){N.pick=null;N.sel=best.id;tray();return}
 if(N.pick){const a=Math.floor(x/T),c=Math.floor(y/T);if(!canPlace(a,c)){let bc=null,b2=11;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const aa=a+i,cc=c+j;if(!canPlace(aa,cc))continue;const d=Math.hypot(x-(aa*T+8),y-(cc*T+8));if(d<b2){b2=d;bc=[aa,cc]}}if(bc)return _tdV(bc[0]*T+8,bc[1]*T+8)}}
 return _tdV(x,y)}}
/* ===== Dorfbewohner laufen in echter Geschwindigkeit =====
   Die Spieluhr läuft 60-mal schneller als die echte Zeit. Wege und Laufrunden wurden aber nach Spielzeit berechnet:
   Leute rasten über den Platz, Jogger drehten ihre Runde in gut einer Sekunde. Jetzt: Weg beginnt beim Abschnittswechsel,
   danach zählt echte Zeit (26 Pixel pro Sekunde, Runden wie früher geplant). */
const NRT={};
npcState=function(p){const f=NSCH[p];if(!f)return null;const h=npcClock(),d=npcDay(),S=f(d);let i=0;for(let k=0;k<S.length;k++)if(S[k][0]<=h)i=k;
 const cur=S[i],prev=S[i>0?i-1:S.length-1],k=cur[1],el=Math.max(0,h-cur[0]);
 const txt=cur[2]||(NPL[k]?NPL[k][2]:NTXT[k])||'';
 const key=p+'|'+d+'|'+i,now=Date.now();if(NRT[p]&&NRT[p].k===key);else NRT[p]={k:key,t:now-el*60*1000};const elR=(now-NRT[p].t)/1000;
 const a=npcDoor(p,prev[1]),b=npcDoor(p,k),forced=G.env&&G.env.t&&G.env.t!=='auto';
 if(!forced&&a&&b&&prev[1]!==k&&!(prev[1]==='H'&&k==='G'&&NKEEP.indexOf(p)<0&&Math.hypot(a[0]-b[0],a[1]-b[1])<60)){const P=npcPath(a,b);let L=0;for(let q=1;q<P.length;q++)L+=Math.hypot(P[q][0]-P[q-1][0],P[q][1]-P[q-1][1]);const dur=L/26;
  if(elR<dur)return{sc:'ort',pos:along(P,elR/dur),txt:'ist unterwegs',mv:1}}
 if(k==='H'){const v=VN[p];return{sc:v&&v.h!=null&&NKEEP.indexOf(p)<0?'hm'+v.h:null,txt}}
 if(k==='S'||k==='A'||k==='L')return{sc:null,txt};
 if(k==='K')return{sc:'kirche',pos:NKPOS[p]||[120,150],txt};
 if(k==='T')return{sc:ORTO()?'hof':null,pos:NTPOS[p]||[214,196],txt};
 if(k==='G')return{sc:'ort',pos:_resPosN(p),txt};
 if(k==='B'&&p==='tobi')return{sc:'ort',pos:FBA.slice(),txt:'spielt mit Ben Fußball am Brunnen',fb:1};if(NROUTE[k]){const t=elR;return{sc:'ort',pos:k==='B'?loopPos(NROUTE.B,t,6):loopPos(NROUTE[k],t,k==='J'?44:65),txt,mv:1,run:k==='J'||k==='B'}}
 const q=NPL[k];return{sc:'ort',pos:[q[0],q[1]],txt}};
/* ===== Wildtiere auswildern: an der Pflegebox an die Leine nehmen, es läuft mit, im Wald freilassen =====
   Vorher stand der Knopf „Freilassen“ an einer Stelle des alten, kleinen Walds, die es im großen Wald nicht mehr gibt. */
const LEADSC=['hof','wiese','wald','ort'];
const LD={h:[],sc:null,x:0,y:0,fl:0,mv:0};
const leadOn=()=>{const N=G.nat;return!!(N&&N.pfl&&N.pfl.lead)};
const LEADREL=()=>nfree('wald',640,780);
{const _pfR=DLG.pflb;DLG.pflb=()=>{let h=_pfR();const N=natS(),p=N.pfl;if(!p||!h)return h;const rd=Date.now()>=p.until;
 if(p.lead)return h.replace(/<p>[^]*?<\/p>/,`<p>${esc(HURT[p.k][1])} ist an deiner Leine und läuft neben dir. Geh mit ihm in den Wald und lass es dort frei.</p>`)+`<div class="btns"><button class="px alt" data-a="leadoff">Zurück in die Box</button></div>`;
 if(rd)return h.replace('Bring es zurück in den Wald und lass es auf der Lichtung frei.','Nimm es an die Leine, geh mit ihm über die Wiese in den Wald und lass es dort frei.')+`<div class="btns"><button class="px grn" data-a="leadon">An die Leine nehmen</button></div>`;
 return h}}
H.leadon=()=>{const N=natS();if(!N.pfl||Date.now()<N.pfl.until)return;N.pfl.lead=1;LD.h=[];LD.sc=null;save();closeD();labels();toast(`${HURT[N.pfl.k][1]} kommt mit. Ab in den Wald!`)};
H.leadoff=()=>{const N=natS();if(!N.pfl)return;N.pfl.lead=0;save();closeD();labels()};
/* Spieler-Spur merken, Tier folgt etwa 20 Pixel dahinter */
{const _mlL=moreList;moreList=function(list){_mlL(list);if(!leadOn()||!LEADSC.includes(scene))return;const N=G.nat;
 if(LD.sc!==scene){LD.sc=scene;LD.h=[];LD.x=P.x-12;LD.y=P.y+4}
 const L=LD.h,l=L[L.length-1];if(!l||Math.hypot(P.x-l[0],P.y-l[1])>1.5)L.push([P.x,P.y]);if(L.length>80)L.shift();
 let tx=LD.x,ty=LD.y,acc=0;for(let i=L.length-1;i>0;i--){acc+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(acc>=20){tx=L[i-1][0];ty=L[i-1][1];break}}
 if(Math.hypot(P.x-LD.x,P.y-LD.y)>20){const dx=tx-LD.x,dy=ty-LD.y,d=Math.hypot(dx,dy);if(d>.3){const st=Math.min(d,Math.max(1.3,d*.18));LD.x+=dx/d*st;LD.y+=dy/d*st;LD.mv=1;if(Math.abs(dx)>.3)LD.fl=dx<0?1:0}else LD.mv=0}else LD.mv=0;
 const k=N.pfl.k,now=performance.now(),small=k==='eichh'||k==='hase';
 list.push({y:LD.y,f:()=>{const s=wSpr(k,LD.mv?(Math.floor(now/160)%2):0,LD.fl);X.fillStyle='rgba(0,0,0,.2)';X.fillRect(Math.round(LD.x-s.width/3),Math.round(LD.y-1),Math.round(s.width*2/3),2);X.drawImage(s,Math.round(LD.x-s.width/2),Math.round(LD.y-s.height+1));
  /* Leine von der Hand zum Halsband */
  const hx=P.x+(P.dir==='l'?-4:4),hy=P.y-12,ax=LD.x+(LD.fl?-s.width*.25:s.width*.25),ay=LD.y-s.height*(small?.55:.7);X.strokeStyle='#c8462c';X.lineWidth=1;X.beginPath();X.moveTo(hx,hy);X.quadraticCurveTo((hx+ax)/2,Math.max(hy,ay)+6,ax,ay);X.stroke();Rr(X,'#c8462c',Math.round(ax)-1,Math.round(ay),3,1)}});
 if(scene==='wald'){const[rx,ry]=LEADREL();list.push({y:ry-30,f:()=>{const b=Math.round(Math.sin(now/260)*2);Pg(X,'#f2c94c',[rx-5,ry-34+b,rx+5,ry-34+b,rx,ry-27+b]);Rr(X,'#f2c94c',rx-2,ry-40+b,4,6)}})}}}
/* Im Wald: Freilassen an der Lichtung oder durch Antippen des Tiers; der alte Knopf fällt weg */
{const _obL=objs;objs=function(s){let O=_obL(s).filter(o=>o.a!=='pflfrei');if(s==='wald'&&leadOn()){const[x,y]=LEADREL();O.push({rc:[x-16,y-30,x+16,y+8],ap:[x,y],lab:'Hier freilassen',lp:[x,y-46],a:'leadrel',v:''});
 O.push({rc:[LD.x-10,LD.y-16,LD.x+10,LD.y+4],ap:nfree('wald',Math.round(LD.x),Math.round(LD.y)+6),lab:'',a:'leadrel',v:''})}return O}}
{const _acL=act;act=function(o){if(o.a==='leadrel'){openD('leadrel');return}return _acL(o)}}
DLG.leadrel=()=>{const N=natS(),p=N.pfl;if(!p)return'';return`<div class="dh"><img class="por" src="${up4(wSpr(p.k,0,0),'w'+p.k)}" alt=""><div><h2>Freilassen</h2><div class="mut">${esc(HURT[p.k][1])}</div></div></div><p>Hier ist es ruhig, unter den Bäumen raschelt das Laub. Ein guter Ort für ${esc(HURT[p.k][0])}.</p><div class="btns"><button class="px grn" data-a="leadgo">Leine lösen</button><button class="px alt" data-a="dclose">Noch nicht</button></div>`};
H.leadgo=()=>{const N=natS(),p=N.pfl;if(!p||!p.lead||scene!=='wald')return;const x=LD.x,y=LD.y;H.pflfrei();const a=NWA[NWA.length-1];if(a){a.x=x;a.y=y;a.tx=x+(x<640?-200:200);a.ty=Math.max(40,y-260);a.fl=a.tx<x?1:0}LD.h=[];labels()};
/* Hinweis in der Tasche und der Meldung anpassen */
{const _bgL=DLG.bag;DLG.bag=()=>{const h=_bgL();return leadOn()?h.replace('(Pflegebox im Hof)','(an deiner Leine, bring es in den Wald)'):h}}

/* ===== Fußball am Brunnen: Tobi und sein Freund Ben spielen sich den Ball zu =====
   Vorher lief Tobi allein im Kreis und schaute dabei immer nach rechts (wirkte wie rückwärts laufen). */
const FBA=[266,222],FBB=[336,222],BEN={hair:'#b8863a',skin:'#e8b890',shirt:'#3d7a9a',pants:'#3a3a50',kid:1};
function tobiFB(){const st=npcState('tobi');return!!(st&&st.fb&&st.sc==='ort')}
/* Ballweg: Takt 2,6 s je Pass, jeder dritte Pass als hoher Bogen, Annahme mit kleinem Schritt */
function fbBall(now){const T=2600,c=Math.floor(now/T),ph=(now%T)/T,ab=c%2===0,hi=c%3===2;
 const from=ab?FBA:FBB,to=ab?FBB:FBA;const fx=from[0]+(ab?8:-8),tx=to[0]+(ab?-8:8);const f=Math.min(1,ph/.78),e=hi?f:1-Math.pow(1-f,1.6);
 const x=fx+(tx-fx)*e,y=from[1]+1-(hi?Math.sin(f*Math.PI)*16:Math.abs(Math.sin(f*Math.PI*3))*(1-f)*3);return{x,y,ab,ph,hi,gy:from[1]+1}}
{const _mlF=moreList;moreList=function(list){_mlF(list);if(scene!=='ort'||!tobiFB()||(typeof nFest==='function'&&nFest()))return;
 const now=performance.now(),HD=typeof HDON==='function'&&HDON(),b=fbBall(now);
 const kid=(lk,pos,dir,kick,recv)=>{const fr=kick?2:recv?1:0;list.push({y:pos[1],f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(pos[0]-5,pos[1]-1,10,2);const h=HD?human(lk,fr,dir):human(lk,fr?1:0);X.drawImage(h,Math.round(pos[0]-9+(recv?(dir==='r'?1:-1):0)),Math.round(pos[1]-27))}})};
 /* Schuss: kurz nach dem Abspiel; Annahme: kurz vor der Ankunft */
 const kickA=b.ab&&b.ph<.16,kickB=!b.ab&&b.ph<.16,recA=!b.ab&&b.ph>.62&&b.ph<.86,recB=b.ab&&b.ph>.62&&b.ph<.86;
 kid(VN.tobi.lk,FBA,'r',kickA,recA);kid(BEN,FBB,'l',kickB,recB);
 const n=vqNeed('tobi');if(n)list.push({y:999,f:()=>bub(FBA[0],FBA[1]-31,n,Math.round(Math.sin(now/220)*1.5))});
 list.push({y:b.gy+.5,f:()=>{const bx=Math.round(b.x),by=Math.round(b.y);E(X,'rgba(0,0,0,.2)',bx,b.gy,3,1);E(X,'#f4f0e9',bx,by-3,3,3);const r=Math.floor(now/90)%2;dot(X,'#2a1d15',bx-1+r,by-4,2,2)}})}}
/* Ben antippen */
{const _obF=objs;objs=function(s){const O=_obF(s);if(s==='ort'&&tobiFB())O.push({rc:[FBB[0]-8,FBB[1]-24,FBB[0]+8,FBB[1]+2],ap:[FBB[0],FBB[1]+8],lab:'Ben',lp:[FBB[0],FBB[1]-32],a:'benfb',v:''});return O}}
{const _acF=act;act=function(o){if(o.a==='benfb'){toast(['„Tobi schießt immer zu doll!“','„Wir trainieren für das Spiel am Samstag.“','„Willst du mitspielen? Du bist im Tor!“'][Math.floor(Math.random()*3)]);return}return _acF(o)}}
{const _ndF=npcDoor;npcDoor=function(p,k){return p==='tobi'&&k==='B'?FBA.slice():_ndF(p,k)}}
/* ===== Figur nie unter Bedienelementen: Knöpfe/Leisten über der Figur werden durchsichtig =====
   Am unteren Kartenrand kann die Kamera nicht weiter mit, die Figur stand dann unter den Zoom-Knöpfen oder dem Drehen-Hinweis. */
{const st=document.createElement('style');st.textContent='.seeP{opacity:.22!important;transition:opacity .2s}';document.head.appendChild(st);
 const SKIP={cv:1,view:1,fade:1,dlg:1,toast:1,stage:1,tray:1};
 setInterval(()=>{try{const cv=document.getElementById('cv');if(!cv||typeof P==='undefined'||scene==='td'){document.querySelectorAll('.seeP').forEach(e=>e.classList.remove('seeP'));return}
  const R=cv.getBoundingClientRect(),k=R.width/CW,px=R.left+(P.x-cam.x)*k,py=R.top+(P.y-cam.y)*k;const pb={l:px-8*k,r:px+8*k,t:py-26*k,b:py+2*k};
  const st=document.getElementById('stage');if(!st)return;
  st.querySelectorAll(':scope > *, :scope > * > *').forEach(e=>{if(SKIP[e.id]||e.contains(cv))return;const cs=getComputedStyle(e);if(cs.position!=='absolute'&&cs.position!=='fixed'){e.classList.remove('seeP');return}
   const b=e.getBoundingClientRect();const hit=!D&&b.width>0&&b.height>0&&b.left<pb.r&&b.right>pb.l&&b.top<pb.b&&b.bottom>pb.t;e.classList.toggle('seeP',hit)})}catch(x){}},200)}
