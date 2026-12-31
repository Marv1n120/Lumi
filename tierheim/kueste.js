/* ===== Küste und Stadt: gemeinsame Bausteine (Figuren, Aufgaben, Pflegestation, Pfeil, Ziffern) ===== */
const KSC=['kueste','city','mstat'];
function hum(lk,fr,dir){const HD=typeof HDON==='function'&&HDON();return HD?human(lk,fr,dir):human(lk,fr?1:0)}
const DIG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
function digit(x,n,X0,Y0,c){const s=DIG[n];for(let i=0;i<15;i++)if(s[i]==='1')dot(x,c,X0+i%3,Y0+(i/3|0))}
function kArrow(x,y,now){const b=Math.round(Math.sin(now/260)*2);Pg(X,'#2a1d15',[x-6,y-35+b,x+6,y-35+b,x,y-27+b]);Pg(X,'#f2c94c',[x-5,y-34+b,x+5,y-34+b,x,y-28+b]);Rr(X,'#2a1d15',x-3,y-42+b,6,8);Rr(X,'#f2c94c',x-2,y-41+b,4,7)}
function sparkle(x,y,now){const t=(now/180)%6|0;if(t<3){dot(X,'#fff8d0',x,y-3-t);dot(X,'#fff8d0',x-1-t,y-3);dot(X,'#fff8d0',x+1+t,y-3)}}
/* ---------- Figuren ---------- */
const KNPC={};
function knAdd(p,o){KNPC[p]=o;VN[p]={n:o.n,d:o.d||o.n,lk:o.lk};if(o.frl)FRL[p]=o.frl;if(o.like)LIKE[p]=o.like}
const knHere=p=>{const o=KNPC[p];if(!o||o.sc!==scene)return false;return o.when?o.when():!isNight()};
function knPos(p){const o=KNPC[p];return typeof o.pos==='function'?o.pos():o.pos}
const KNO={};
function knDraw(list,p,now){const o=KNPC[p],[x,y]=knPos(p),n=KNO[p]||(KNO[p]={});const near=Math.abs(P.x-x)<80&&Math.abs(P.y-y)<60;
 const dir=near?(Math.abs(P.x-x)>Math.abs(P.y-y)*1.2?(P.x<x?'l':'r'):(P.y<y?'u':'d')):(o.dir||'d');const m=launeOf(p);const hop=m==='strahlend'?Math.abs(Math.round(Math.sin(now/260)*2)):0;
 const qb=kqBub(p);list.push({y,f:()=>{X.fillStyle='rgba(0,0,0,.22)';X.fillRect(x-5,y-1,10,2);if(o.under)o.under(x,y,now);const h=hum(o.lk,o.anim?o.anim(now):0,dir);X.drawImage(h,Math.round(x-9),Math.round(y-27-hop));if(o.over)o.over(x,y-hop,now);
  if(qb)bub(x,y-31-hop,qb,Math.round(Math.sin(now/220)*1.5));else if(m!=='gut'&&m!=='normal')lauIcon(m,x+8,y-34-hop,now)}})}
/* ---------- Aufgaben ---------- */
const KQD={};
const kqS=p=>{G.kq=G.kq||{};return G.kq[p]||(G.kq[p]={i:0,a:0,f:0})};
const kqCur=p=>{const L=KQD[p],s=kqS(p);return L&&L[s.i]||null};
const kqAvail=p=>{const q=kqCur(p);return!!q&&(!q.req||q.req())};
function kqInv(){G.kinv=G.kinv||{};return G.kinv}
function kqReady(p){const q=kqCur(p),s=kqS(p);if(!q||!s.a)return false;if(q.typ==='talk')return true;if(q.typ==='col')return q.its.every(([k,n])=>(kqInv()[k]||0)>=n);if(q.typ==='find')return!!s.f;if(q.typ==='pay')return G.taler>=q.pay;if(q.typ==='cond')return!!q.ok();return false}
const kqBub=p=>kqAvail(p)?(kqS(p).a?(kqReady(p)?'?':''):'!'):'';
const KIT={muell:'Müll',herz:'Herzmuschel',mies:'Miesmuschel',well:'Wellhornschnecke',auster:'Austernschale',bern:'Bernstein',flasche:'Pfandflasche'};
function kqProg(p){const q=kqCur(p),s=kqS(p);if(q.typ==='col')return q.its.map(([k,n])=>`${KIT[k]}: ${Math.min(n,kqInv()[k]||0)} von ${n}`).join(', ');if(q.typ==='find')return s.f?'Gefunden. Bring die Nachricht zurück.':'Noch nicht gefunden.';if(q.typ==='pay')return`Kostet ${q.pay} Taler, du hast ${G.taler}.`;if(q.typ==='cond')return q.pg?q.pg():'';return''}
function kqHtml(p){const q=kqCur(p),s=kqS(p);if(!q)return`<p class="mut">${esc(KNPC[p].fin||'Für den Moment ist alles erledigt. Danke dir!')}</p>`;
 if(q.req&&!q.req())return`<p class="mut">${esc(q.wait||'Komm später noch mal vorbei.')}</p>`;
 let h=`<div class="kq"><b>${esc(q.t)}</b>`;if(!s.a)h+=`<p>„${esc(q.ask)}“</p><div class="btns"><button class="px grn" data-a="kqa" data-v="${p}">${q.typ==='talk'?esc(q.btn||'Weiter'):'Mach ich'}</button></div>`;
 else{h+=`<p class="mut">${esc(q.hint)}</p><p>${esc(kqProg(p))}</p>`;const r=kqReady(p);h+=`<div class="btns"><button class="px grn" data-a="kqd" data-v="${p}"${r?'':' disabled'}>${q.typ==='pay'?'Bezahlen':'Erledigt'}</button>${q.extra?q.extra():''}</div>`}
 return h+'</div>'}
H.kqa=p=>{const q=kqCur(p),s=kqS(p);if(!q||s.a||(q.req&&!q.req()))return;s.a=1;s.f=0;if(q.on)q.on();save();if(q.typ==='talk')return H.kqd(p);labels();renderD()};
H.kqd=p=>{const q=kqCur(p),s=kqS(p);if(!q||!kqReady(p))return;const I=kqInv();if(q.typ==='col')q.its.forEach(([k,n])=>I[k]-=n);if(q.typ==='pay')G.taler-=q.pay;
 const lv0=lv(G.ans),r=vqRew(q.rew);lvlCheck(lv0);s.i++;s.a=0;s.f=0;frAdd(p,8,1);frSeen(p);if(q.fin)q.fin();save();hud();labels();if(D){D.qmsg=q.done+(r?` (${r})`:'');renderD()}};
DLG.kn=p=>{const o=KNPC[p];if(!o)return'';return`<div class="dh"><img class="por" src="${vqPor(p)}" alt=""><div><h2>${esc(o.n)}</h2><div class="mut">${esc(o.role)}</div></div></div>${D.qmsg?`<p class="msg">${esc(D.qmsg)}</p>`:''}${kqHtml(p)}${o.extra?o.extra():''}${D.kmsg?`<p class="msg">${esc(D.kmsg)}</p>`:''}${frPart(p)}`};
{const _cl=closeD;closeD=function(){if(D){D.qmsg=null;D.kmsg=null}return _cl.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='.kq{background:rgba(242,201,76,.14);border:2px solid rgba(184,134,44,.35);padding:6px 8px;margin:8px 0}.kq p{margin:4px 0}.ktk{display:flex;gap:8px;align-items:center;margin:6px 0;padding:4px;background:rgba(0,0,0,.05)}.ktk img{width:40px;height:30px;image-rendering:pixelated;flex:none}.ktk .px{margin-left:auto}';document.head.appendChild(st)}
/* Fundstellen für Aufgaben */
function kqFinds(sc){const r=[];Object.keys(KQD).forEach(p=>{const q=kqCur(p),s=kqS(p);if(q&&s.a&&q.typ==='find'&&!s.f&&q.sc===sc&&(!q.when||q.when()))r.push([p,q])});return r}
H.kqf=p=>{const q=kqCur(p),s=kqS(p);if(!q||s.f)return;s.f=1;if(q.got)q.got();save();labels();openD('kmsg',q.ff)};
DLG.kmsg=t=>`<p>${esc(t)}</p><div class="btns"><button class="px alt" data-a="dclose">Weiter</button></div>`;
/* in der Zielliste */
{const _wh=wkHtml;wkHtml=function(){let h=_wh();const L=Object.keys(KQD).filter(p=>KNPC[p]&&KNPC[p].loc===G.loc&&kqAvail(p)&&kqS(p).a);if(L.length)h+=`<h2 style="margin-top:12px">Aufgaben ${G.loc==='strand'?'am Strand':'in der Stadt'}</h2>`+L.map(p=>{const q=kqCur(p);return`<p><b>${esc(q.t)}</b> <span class="mut">(${esc(KNPC[p].n)})</span><br>${esc(q.hint)} ${esc(kqProg(p))}</p>`}).join('');return h}}
/* ---------- Pflegestation (Meer und Stadt) ---------- */
function stnPat(S,id){return S.pat.find(q=>q.id===id)}
const wqV=(S,t)=>{const w=S.wq[t]||(S.wq[t]={v:100,t:Date.now()});return Math.max(0,Math.round(w.v-(Date.now()-w.t)/90000))};
function patReady(q,SP){return q.fed>=SP[q.k].need&&Date.now()>=q.til}
function patHtml(S,SP,q,tank,ql){const s=SP[q.k],rd=patReady(q,SP),wait=Math.max(0,q.lf+6*60000-Date.now()),low=wqV(S,tank)<35;
 const st=rd?'Wieder gesund!':q.fed<s.need?`Gefüttert ${q.fed} von ${s.need}`+(wait>0?`, nächstes Mal in ${Math.ceil(wait/60000)} Min.`:''):`Erholt sich noch ${Math.ceil((q.til-Date.now())/60000)} Min.`;
 return`<div class="ktk"><img src="${up4(s.spr(0),'ks'+q.k)}" alt=""><div><b>${esc(s.n)}</b><br><small>${esc(st)}</small></div>${rd?`<button class="px grn" data-a="${s.relA}" data-v="${q.id}">${esc(s.relT)}</button>`:q.fed<s.need?`<button class="px" data-a="kfeed" data-v="${ql}|${q.id}"${wait>0||low||G.futter<s.fc?' disabled':''}>${esc(s.feedT)} <small>${s.fc} Futter</small></button>`:''}</div>`}
H.kfeed=v=>{const[ql,id]=v.split('|'),C=STC[ql],S=C.S(),q=stnPat(S,id);if(!q)return;const s=C.sp[q.k];if(q.fed>=s.need||Date.now()<q.lf+6*60000||G.futter<s.fc||wqV(S,s.tk)<35)return;G.futter-=s.fc;q.fed++;q.lf=Date.now();save();hud();D.kmsg=pick(s.fedT);renderD()};
H.kwq=v=>{const[ql,t]=v.split('|'),S=STC[ql].S();S.wq[t]={v:100,t:Date.now()};save();D.kmsg=STC[ql].wqDone;renderD()};
const STC={};
/* ---------- Abzeichen: Meeres- und Stadtbuch ---------- */
function bookHtml(S,SP,title){const ks=Object.keys(SP);return`<h2>${esc(title)}</h2><p class="mut">${ks.filter(k=>S.book[k]).length} von ${ks.length} Arten zurück in die Freiheit gebracht.</p><div style="display:flex;flex-wrap:wrap;gap:6px">${ks.map(k=>`<div style="text-align:center;width:72px;opacity:${S.book[k]?1:.35}"><img src="${up4(SP[k].spr(0),'ks'+k)}" style="width:48px;height:36px;image-rendering:pixelated" alt=""><br><small>${S.book[k]?esc(SP[k].n)+' ×'+S.book[k]:'???'}</small></div>`).join('')}</div>`}

/* ===================================================================================
   STRAND: Promenade, Gezeiten, Seebrücke, Leuchtturm, Wrack, Meeresstation
   =================================================================================== */
MAPS2.kueste={w:960,h:440,n:'Strandpromenade'};
MAPS2.mstat={w:340,h:200,n:'Meeresstation'};
const KS=()=>{const k=G.kst||(G.kst={});k.pat=k.pat||[];k.wq=k.wq||{};k.book=k.book||{};k.tk=k.tk||{krebs:0,fisch:0,robbe:0};k.fd=k.fd||{d:'',l:[]};k.rz=k.rz||{s:0,h:0,ht:0};
 if(!k.code)k.code=[3+Math.floor(Math.random()*6),2+Math.floor(Math.random()*6),3+Math.floor(Math.random()*5)];return k};
/* ---------- Gezeiten: ein Zyklus dauert 12,4 Spielstunden (gut 12 echte Minuten) ---------- */
const TIDE=744;
function tideLv(){const m=clk().m||0,c=Math.cos(2*Math.PI*(m%TIDE)/TIDE);return Math.sign(c)*Math.sqrt(Math.abs(c))}
const tideY=()=>Math.round(342-tideLv()*50);
let KTS=0,KTW=0;
function tideMin(){const m=clk().m||0;let t=0;const eb=KTS;for(;t<TIDE;t+=2){const c=Math.cos(2*Math.PI*((m+t)%TIDE)/TIDE),l=Math.sign(c)*Math.sqrt(Math.abs(c));if((342-l*50>=376?1:0)!==eb)break}return t}
function tideUpd(){const want=tideY()>=376?1:0;if(want===KTS){KTW=0;return}
 if(want===0&&scene==='kueste'&&P.y>364&&P.y<440&&P.x<1240){if(!KTW){KTW=1;toast('Die Flut kommt! Schnell zurück an den Strand.');walkTo(P.x>566&&P.x<680?620:P.x,330)}return}
 KTS=want;KTW=0;delete GR.kueste;if(scene==='kueste'){labels();if(KTS)toast('Ebbe! Das Watt und die Sandbank sind jetzt begehbar.')}}
setInterval(()=>{try{if(G&&G.pl)tideUpd()}catch(e){}},1000);
/* ---------- Meerestiere ---------- */
const SSC={};
function seaSpr(k,f){const id=k+f;if(SSC[id])return SSC[id];const c=cv(20,14),x=c.getContext('2d');const l=f?1:0;
 if(k==='krabbe'||k==='hummer'){const b=k==='hummer'?'#2c3e66':'#5e6a2e',d=k==='hummer'?'#1c2848':'#3e4a1a',h=k==='hummer'?'#4a6aa0':'#8a9440';
  for(let i=0;i<3;i++){Rr(x,d,3-((i+l)%2),6+i*2,3,1);Rr(x,d,14+((i+l)%2),6+i*2,3,1)}
  if(k==='hummer'){Rr(x,b,8,3,4,10);Rr(x,d,9,12,2,2);E(x,b,4,3,3,2);E(x,b,16,3,3,2);Rr(x,d,6,4,2,2);Rr(x,d,12,4,2,2);dot(x,'#c8462c',9,4);dot(x,'#c8462c',11,4);dot(x,h,9,6,2,4)}
  else{E(x,b,10,8,6,4);E(x,h,10,7,4,2);E(x,b,4,4+l,2,2);E(x,b,16,4+l,2,2);Rr(x,d,5,5,2,2);Rr(x,d,13,5,2,2);dot(x,'#1a1a1a',8,4);dot(x,'#1a1a1a',12,4)}}
 else if(k==='einsied'){for(let i=0;i<3;i++)E(x,['#e8d6a8','#d8be88','#c8a070'][i],9-i,8-i,6-i*1.6,5-i*1.3);dot(x,'#8a6a40',7,6,2,1);dot(x,'#8a6a40',9,8,2,1);E(x,'#c8462c',15,10,2,2);E(x,'#c8462c',17-l,8,2,1.5);dot(x,'#1a1a1a',15,8);Rr(x,'#a83a2a',13,12,2,1);Rr(x,'#a83a2a',16,12,2,1)}
 else if(k==='seestern'){const cx=10,cy=7;for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5+(l?.08:0);for(let r=0;r<6;r++)E(x,r<4?'#e8833a':'#f2a05a',cx+Math.cos(a)*r,cy+Math.sin(a)*r,1.6-r*.15,1.6-r*.15)}E(x,'#f2a05a',cx,cy,2,2);dot(x,'#fbd8a8',cx,cy)}
 else if(k==='scholle'){E(x,'#8a7a5a',10,7,7,4);E(x,'#a8946a',10,6,5,2);Pg(x,'#7a6a4a',[2,7,0,4,0,10]);for(const[a,b]of[[7,6],[11,8],[13,5],[9,9]])dot(x,'#e8833a',a,b,2,1);dot(x,'#1a1a1a',15,5);dot(x,'#1a1a1a',15,7);Rr(x,'#6a5a3a',4+l,3,10,1);Rr(x,'#6a5a3a',4-l,11,10,1)}
 else if(k==='seepf'){const y0=l;E(x,'#f2c94c',10,3+y0,3,2);Rr(x,'#f2c94c',12,3+y0,3,1);E(x,'#e8b13a',9,7+y0,3,3);E(x,'#e8b13a',9,10+y0,2,2);Pg(x,'#e8b13a',[9,11+y0,11,13,8,13]);dot(x,'#1a1a1a',10,2+y0);Rr(x,'#d89a2a',7,5+y0,1,5)}
 else if(k==='heuler'){E(x,'#d8d4cc',10,8,8,5);E(x,'#ecead4',10,7,6,3);E(x,'#d8d4cc',16,6+l,4,3.4);dot(x,'#1a1a1a',15,5+l,2,2);dot(x,'#1a1a1a',18,5+l,2,2);dot(x,'#fff',15,5+l);dot(x,'#2a1d15',19,7+l);Pg(x,'#b8b4ac',[2,7,0,5,0,11]);E(x,'#c8c4bc',7,12,2,1)}
 else if(k==='taube'){E(x,'#8a8a96',9,8,5,4);E(x,'#6a7a8a',13,5,3,3);dot(x,'#5a9a7a',12,7,3,1);dot(x,'#8a5a9a',12,8,3,1);dot(x,'#e8833a',13,4);dot(x,'#1a1a1a',14,4);Rr(x,'#d8a07a',16,5,2,1);Pg(x,'#5a5a66',[4,8,0,7,1,10]);Rr(x,'#c8462c',8,12,1,2);Rr(x,'#c8462c',10,12,1,2);E(x,'#a8a8b4',8,8,3,2+l)}
 else if(k==='segler'){Pg(x,'#2a2a30',[10,6,1,2+l*3,6,8,10,8,14,8,19,2+l*3]);E(x,'#3a3a40',10,7,3,2);dot(x,'#e8e8e8',11,8);dot(x,'#1a1a1a',12,6)}
 else if(k==='spatz'){E(x,'#8a6a4a',9,8,4,3);E(x,'#6a4a2a',12,5,2.5,2.5);dot(x,'#1a1a1a',12,4,2,1);dot(x,'#e8d6b8',10,9,3,1);Rr(x,'#5a3a1a',13,5,2,1);dot(x,'#3a2a1a',14,4);Pg(x,'#5a4a3a',[5,8,1,7+l,2,10]);Rr(x,'#c89a6a',8,11,1,2);Rr(x,'#c89a6a',10,11,1,2)}
 else if(k==='eichh'){const s=wSpr('eichh',f,0);x.drawImage(s,Math.round(10-s.width/2),Math.max(0,14-s.height))}
 return SSC[id]=c}
const MSP={
 krabbe:{n:'Strandkrabbe',tk:'krebs',need:2,min:35,fc:1,f:['hat sich in einer Plastiktüte verfangen','liegt auf dem Rücken im Spülsaum und kommt nicht mehr hoch','hat eine Schere verloren und ist ganz schwach']},
 einsied:{n:'Einsiedlerkrebs',tk:'krebs',need:2,min:40,fc:1,f:['hat kein Schneckenhaus mehr und ist ganz ungeschützt','steckt in einem Flaschendeckel statt in einem Haus']},
 hummer:{n:'Hummer',tk:'krebs',need:3,min:60,fc:2,rare:1,f:['hängt in einer alten Reuse fest']},
 seestern:{n:'Seestern',tk:'fisch',need:2,min:40,fc:1,f:['ist bei Ebbe liegen geblieben und trocknet in der Sonne aus']},
 scholle:{n:'Scholle',tk:'fisch',need:2,min:45,fc:1,f:['ist in einem Gezeitentümpel gefangen, das Wasser wird immer wärmer']},
 seepf:{n:'Seepferdchen',tk:'fisch',need:3,min:55,fc:1,rare:1,f:['hängt mit dem Schwanz an einem Stück Netz und ist völlig erschöpft']},
 heuler:{n:'Heuler',tk:'robbe',need:5,min:100,fc:2,f:['liegt allein am Strand und ruft nach seiner Mutter','ist von seiner Mutter getrennt worden und hat großen Hunger']}};
Object.values(MSP).forEach(s=>{s.relA='kcar';s.relT='Zum Meer bringen';s.feedT=s.tk==='robbe'?'Fläschchen geben':s.tk==='krebs'?'Muschelfleisch geben':'Plankton geben';s.fedT=s.tk==='robbe'?['Der Heuler nuckelt gierig am Fläschchen und schläft danach sofort ein.','Schmatz. Der Heuler schaut dich mit großen Augen an.']:['Es frisst! Ein gutes Zeichen.','Vorsichtig nimmt es das Futter.']});
Object.keys(MSP).forEach(k=>MSP[k].spr=f=>seaSpr(k,f));
const MTK={krebs:{n:'Krebsbecken',cap:3},fisch:{n:'Aquarium',cap:3},robbe:{n:'Seehundbecken',cap:1}};
STC.sea={S:KS,sp:MSP,wqDone:'Frisches Meerwasser. Gleich sind alle munterer.'};
function seaAdd(k){const S=KS(),t=MSP[k].tk;if(!S.tk[t])return'nobuilt';if(S.pat.filter(q=>MSP[q.k].tk===t).length>=MTK[t].cap)return'full';S.pat.push({id:'p'+Date.now()+Math.floor(Math.random()*999),k,at:Date.now(),fed:0,lf:0,til:Date.now()+MSP[k].min*60000});return'ok'}
/* ---------- Tägliche Funde am Strand ---------- */
function kFinds(){const S=KS(),d=dayK();if(S.fd.d===d)return S.fd.l;S.fd={d,l:[]};const r=rng(hsh('kfd'+d)),L=S.fd.l;let n=0;
 const add=(k,kind,x,y)=>L.push({id:'f'+(n++),k,kind,x:Math.round(x),y:Math.round(y)});
 for(let i=0;i<5;i++)add('muell','it',120+r()*720,150+r()*130);
 [['herz',3],['mies',2],['well',2],['auster',1]].forEach(([k,c])=>{for(let i=0;i<c;i++)add(k,'it',110+r()*760,160+r()*120)});
 const fq=kqCur('finn');if(r()<.35||(fq&&fq.id==='f2'&&kqS('finn').a))add('bern','it',140+r()*500,318+r()*44);
 if(S.st){const ok=Object.keys(MSP).filter(k=>S.tk[MSP[k].tk]&&(!MSP[k].rare||r()<.25)&&(k!=='heuler'||r()<.5));const m=1+(r()<.5?1:0);for(let i=0;i<m&&ok.length;i++){const k=ok[Math.floor(r()*ok.length)];const spot=pick([[60+r()*20,304],[200+r()*300,284+r()*8],[640+r()*120,288]]);add(k,'pat',spot[0],spot[1]);ok.splice(ok.indexOf(k),1)}
  if(S.tk.robbe&&!S.hs){S.hs=1;add('heuler','pat',420,290)}}
 save();return L}
H.kfd=id=>{const S=KS(),L=kFinds(),f=L.find(q=>q.id===id);if(!f)return;if(f.kind==='it'){L.splice(L.indexOf(f),1);const I=kqInv();I[f.k]=(I[f.k]||0)+1;if(f.k==='muell'){G.ans+=0;G.kmu=(G.kmu||0)+1}save();labels();
  toast(f.k==='muell'?'Müll aufgesammelt. Der Strand dankt es dir.':f.k==='bern'?'Bernstein! Goldgelb und warm in der Hand.':`${KIT[f.k]} eingesammelt (${I[f.k]}).`);if(typeof sfxCoin==='function'&&f.k==='bern')sfxCoin();return}
 openD('kpat',id)};
DLG.kpat=id=>{const S=KS(),f=kFinds().find(q=>q.id===id);if(!f)return'';const s=MSP[f.k],why=s.f[hsh(f.k+id+dayK())%s.f.length];return`<div class="dh"><img class="por" src="${up4(s.spr(0),'ks'+f.k)}" alt=""><div><h2>${esc(s.n)}</h2><div class="mut">braucht Hilfe</div></div></div><p>Ein${f.k==='seestern'||f.k==='scholle'?'e':''} ${esc(s.n)} ${esc(why)}.</p><p class="mut">In der Meeresstation kannst du es aufpäppeln: ${esc(MTK[s.tk].n)}, ${s.need} Mal füttern, dann zurück ins Meer.</p><div class="btns"><button class="px grn" data-a="kpok" data-v="${id}">In die Meeresstation bringen</button><button class="px alt" data-a="dclose">Später</button></div>${D.kmsg?`<p class="msg">${esc(D.kmsg)}</p>`:''}`};
H.kpok=id=>{const L=kFinds(),f=L.find(q=>q.id===id);if(!f)return;const r=seaAdd(f.k);if(r!=='ok'){D.kmsg=r==='full'?`Das ${MTK[MSP[f.k].tk].n} ist voll. Bring erst ein Tier zurück ins Meer.`:`Dafür fehlt noch das ${MTK[MSP[f.k].tk].n}. Frag Fischer Hinnerk.`;renderD();return}
 L.splice(L.indexOf(f),1);save();labels();closeD();toast(`Du bringst das Tier vorsichtig in die Meeresstation. Dort wartet es im ${MTK[MSP[f.k].tk].n}.`)};
/* ---------- Zum Meer bringen und freilassen ---------- */
H.kcar=id=>{const S=KS(),q=stnPat(S,id);if(!q||!patReady(q,MSP))return;S.carry=id;save();closeD();labels();toast(q.k==='heuler'?'Der Heuler robbt dir hinterher. Ab zum Wasser!':`Das Tier ist in deinem Eimer. Bring es ans Wasser.`)};
const KREL=[];const KFOL={x:0,y:0,h:[],sc:''};
function kRelease(){const S=KS(),q=stnPat(S,S.carry);if(!q)return;const s=MSP[q.k];S.pat.splice(S.pat.indexOf(q),1);S.carry=null;S.book[q.k]=(S.book[q.k]||0)+1;S.rel=(S.rel||0)+1;
 const big=q.k==='heuler',r=vqRew({herz:big?15:6,ans:big?10:3,taler:big?40:15});KREL.push({k:q.k,x:big?KFOL.x:P.x,y:big?KFOL.y:P.y+4,t:0});save();hud();labels();
 openD('kmsg',(big?'Der Heuler robbt ins flache Wasser, taucht unter und kommt ein Stück weiter draußen wieder hoch. Er schaut sich noch einmal um. Dann ist er weg.':`Du kippst den Eimer vorsichtig ins Wasser. ${s.n==='Seestern'?'Der Seestern':'Es'} verschwindet zwischen den Wellen.`)+` Ins Meeresbuch eingetragen. (${r})`)}
/* ---------- Figuren am Strand ---------- */
const nightOnly=()=>isNight();
knAdd('okko',{loc:'strand',sc:'kueste',n:'Okko',role:'Kiosk „Fischbude“ an der Promenade',pos:[176,110],lk:{hair:'#c88a3a',skin:'#f0c8a0',shirt:'#f4f0e9',pants:'#4a5a7a'},
 over:(x,y)=>{Rr(X,'#4f7fc0',x-5,y-17,10,9);Rr(X,'#f4f0e9',x-5,y-15,10,1);Rr(X,'#f4f0e9',x-5,y-12,10,1)},
 frl:[['Die Möwen hier sind schlauer als die Touristen. Glaub mir.','Mein Opa hatte schon diese Bude. Und sein Opa ein Fass mit Heringen.'],['Lotte und Hinnerk streiten seit dreißig Jahren, wer den Sturm von 92 überlebt hat. Beide, glaub ich.','Wenn du mal ein Fischbrötchen brauchst: geht aufs Haus. Fast.'],['Du gehörst jetzt zum Strand, weißt du das?','Ohne dich wär hier echt weniger los.']],like:{kuchen:1,blume:-1},
 extra:()=>kqS('okko').i>=3?`<div class="btns"><button class="px" data-a="kfb"${G.kfb===dayK()||G.taler<4?' disabled':''}>${G.kfb===dayK()?'Heute schon gegessen':'Fischbrötchen'} <small>4 Taler</small></button></div>`:''});
H.kfb=()=>{if(G.kfb===dayK()||G.taler<4)return;G.taler-=4;G.kfb=dayK();G.herz+=3;save();hud();D.kmsg='Knusprig, mit extra Zwiebeln. Eine Möwe beobachtet dich sehr genau. +3 Herzen.';renderD()};
knAdd('finn',{loc:'strand',sc:'kueste',n:'Finn',role:'Muschelforscher, acht Jahre',pos:()=>KS().burg&&KS().burg.d===dayK()?[284,214]:[262,204],dir:'l',lk:{hair:'#e8c26a',skin:'#f0c8a0',shirt:'#3f8fd0',pants:'#e8833a',kid:1},
 when:()=>!isNight()&&phase()!=='abend',anim:now=>Math.floor(now/700)%3===0?2:0,
 frl:[['Wusstest du, dass Krabben seitwärts laufen, weil ihre Beine so gebaut sind?','Ich hab 214 Muscheln. Ich hab sie gezählt.'],['Wenn ich groß bin, werd ich Meeresbiologe. Oder Pirat.','Mama sagt, ich darf nur bis zum Knie ins Wasser. Ich hab lange Knie.'],['Du bist mein bester Muschelfreund.','Wenn ich Meeresbiologe bin, darfst du mein Assistent sein.']],like:{kuchen:1,lk:1}});
knAdd('lotte',{loc:'strand',sc:'kueste',n:'Lotte',role:'Rettungsschwimmerin',pos:[744,238],lk:{hair:'#2a1d15',skin:'#c8865a',shirt:'#c8462c',pants:'#f2c94c',fem:1},
 frl:[['Erste Regel am Meer: Respekt. Zweite Regel: Sonnencreme.','Ich schwimm jeden Morgen zur Boje. Auch im Januar.'],['Hinnerk tut grummelig, aber er hat mich mal aus der Strömung gezogen. Erzähl’s ihm nicht.','Die Möwen hier haben Namen. Die dicke heißt Kalle.'],['Wenn du je Hilfe brauchst: ich bin da. Pfeife genügt.','Du würdest eine gute Rettungsschwimmerin abgeben.']],like:{blume:1,kuchen:-1}});
knAdd('janssen',{loc:'strand',sc:'kueste',n:'Frau Janssen',role:'Leuchtturmwärterin',pos:[874,132],lk:{hair:'#e8e8e8',skin:'#f0c8a0',shirt:'#3a4a6a',pants:'#3a3a50',fem:1,old:1,dress:'#3a4a6a'},when:()=>true,
 frl:[['Der Turm und ich, wir sind beide alt und knarzen. Aber wir stehen.','Bei Nebel singt das Horn. Ich sing manchmal mit.'],['Kapitän Brodersen war ein Sturkopf. Aber ein guter.','Weißt du, wie viele Schiffe dieses Licht nach Hause gebracht hat? Ich auch nicht. Viele.'],['Du hast ein gutes Herz, Kindchen. Das sieht man.','Wenn ich mal nicht mehr kann, sollst du auf den Turm aufpassen.']],like:{blume:1,kuchen:1}});
knAdd('hinnerk',{loc:'strand',sc:'kueste',n:'Fischer Hinnerk',role:'Fischer, Kutter „Möwe II“',pos:[552,404],dir:'r',lk:{hair:'#9a9a9a',skin:'#d8a47a',shirt:'#f2c94c',pants:'#3a4a5a',old:1},when:()=>!isNight(),
 frl:[['Moin.','Hm. Wind dreht.'],['Mein Vater hat gesagt: Das Meer gibt, das Meer nimmt. Heute nimmt es vor allem Plastik.','Die Möwe da heißt Kalle. Der klaut.'],['Bist ’ne Gute. Sag ich nicht oft.','Wenn du willst, nehm ich dich mal mit raus. Bei ruhiger See.']],like:{kuchen:1,blume:-1}});
/* ---------- Aufgaben am Strand ---------- */
const kq=(p,L)=>KQD[p]=L;
kq('okko',[
 {id:'o1',typ:'talk',t:'Moin moin!',btn:'Moin zurück!',ask:'Moin! Du bist die Neue vom Strandhaus? Willkommen! Hier ist Okko, Fischbude, Klatsch und Wetter. Hinnerk am Steg brummt, beißt aber nicht. Frau Janssen im Leuchtturm weiß alles über früher. Und wenn du Finn siehst: Der fragt dir ein Loch in den Bauch.',done:'Okko drückt dir ein Fischbrötchen in die Hand. „Aufs Haus. Nur heute!“',rew:{herz:3,taler:10}},
 {id:'o2',typ:'col',t:'Strand sauber',its:[['muell',5]],ask:'Siehst du das? Flaschen, Tüten, Netzreste. Jeden Morgen spült das Meer neuen Kram an. Sammelst du fünf Teile ein? Ich zahl dir was dafür.',hint:'Sammle Müll am Strand ein. Jeden Tag spült das Meer Neues an.',done:'„Herrlich! Der Strand sieht gleich ganz anders aus.“',rew:{taler:40,ans:3}},
 {id:'o3',typ:'find',t:'Möwe Kalle',sc:'kueste',p:[56,56],ff:'In den Dünen, zwischen dem Strandhafer, liegt Okkos Brötchentüte. Leer. Daneben sitzt eine sehr dicke, sehr zufriedene Möwe.',ask:'Kalle! Die dicke Möwe hat mir die ganze Brötchentüte geklaut! Aus der Hand! Sie fliegt immer in die Dünen oben links. Schaust du mal nach?',hint:'Such in den Dünen oben links nach Okkos Brötchentüte.',done:'„Leer?! Na warte, Kalle.“ Okko lacht trotzdem. „Ab jetzt gibt’s für dich jeden Tag ein Fischbrötchen.“',rew:{herz:6}},
 {id:'o4',typ:'pay',t:'Lampions für die Promenade',pay:80,ask:'Ich hab eine Idee: Lampions an der Promenade! Bunte Lichter, abends, über dem Wasser. Die Leute würden länger bleiben, auch für die Tiere. Ich leg was dazu. Machst du mit?',hint:'Bezahl 80 Taler für die Lampions.',done:'Am Abend leuchten bunte Lampions über der Promenade. Die Leute bleiben stehen. Einige fragen nach dem Strandhaus.',rew:{ans:10},fin:()=>{KS().fest=1;RB.kueste=null}}]);
kq('finn',[
 {id:'f1',typ:'col',t:'Muschelsammler',its:[['herz',3],['well',2]],ask:'Ich mach eine Ausstellung! Mir fehlen noch drei Herzmuscheln und zwei Wellhornschnecken. Die liegen überall im Sand. Hilfst du mir?',hint:'Sammle Herzmuscheln und Wellhornschnecken im Sand.',done:'Finn legt die Muscheln in eine perfekte Reihe. „Die schönste kriegst du.“ Er schenkt dir einen Muschelkranz.',rew:{taler:20,herz:4},fin:()=>{G.dinv.muschkr=(G.dinv.muschkr||0)+1}},
 {id:'f2',typ:'col',t:'Der Bernstein-Traum',its:[['bern',1]],ask:'Opa sagt, nach Sturm und bei Ebbe findet man im Watt manchmal Bernstein. Echten! Das ist Harz von Bäumen, vierzig Millionen Jahre alt! Ich hab noch nie einen gefunden. Du vielleicht?',hint:'Bernstein liegt draußen im Watt. Das ist nur bei Ebbe begehbar. Die Gezeitentafel an der Promenade sagt dir, wann.',done:'Finn hält den Bernstein gegen die Sonne. Seine Augen werden ganz groß. „Da ist eine Mücke drin! Eine echte Urzeit-Mücke!“',rew:{taler:60,herz:6}},
 {id:'f3',typ:'cond',t:'Die größte Sandburg',ask:'Bauen wir die größte Sandburg vom ganzen Strand? Mit vier Türmen! Du machst die Türme, ich den Graben.',hint:'Tipp die Sandburg neben Finn so lange an, bis sie vier Türme hat.',ok:()=>KS().burg&&KS().burg.d===dayK()&&KS().burg.s>=4,pg:()=>`Türme: ${KS().burg&&KS().burg.d===dayK()?KS().burg.s:0} von 4`,done:'Finn steckt eine Möwenfeder auf den höchsten Turm. „Das ist unsere Flagge!“ Ein paar Leute bleiben stehen und machen Fotos.',rew:{herz:8,ans:3}}]);
kq('lotte',[
 {id:'l1',typ:'find',t:'Ein Hund allein am Strand',sc:'kueste',p:[640,262],ff:'Ein nasser, zitternder Hund drückt sich an den Rettungsturm. Kein Halsband, kein Mensch weit und breit. Er wedelt vorsichtig, als du dich hinkniest.',ask:'Da läuft seit heute Morgen ein Hund allein rum, ohne Halsband. Ich darf den Turm nicht verlassen. Kannst du nach ihm schauen? Er war zuletzt drüben beim Turm.',hint:'Such den Hund in der Nähe des Rettungsturms.',done:'„Du nimmst ihn mit ins Strandhaus? Du bist die Beste!“ Der Hund bekommt einen Platz bei dir.',rew:{ans:5,herz:5},fin:()=>{const a=mkAnimal('dog');a.name=pick(['Flocke','Seebär','Krabbe','Nemo','Wattwurm']);G.an.push(a);try{ent(a)}catch(e){}}},
 {id:'l2',typ:'pay',t:'Ein neuer Rettungsring',pay:30,ask:'Der Rettungsring am Turm ist geplatzt. Ein neuer kostet dreißig Taler, und die Gemeinde zahlt erst im Frühling. Hilfst du aus?',hint:'Bezahl 30 Taler für den Rettungsring.',done:'Der neue Rettungsring hängt rot und weiß am Turm. Lotte salutiert.',rew:{herz:4,ans:3}},
 {id:'l3',typ:'cond',t:'Der Strandlauf',ask:'Wettrennen! Einmal bis zum Leuchtturm, die Tür anschlagen und zurück zu mir. Schaffst du es in neunzig Sekunden? Los geht’s, wenn du Ja sagst!',hint:'Lauf zum Leuchtturm, dann zurück zu Lotte. Du hast 90 Sekunden.',on:()=>{G.krace={t:Date.now(),s:0}},
  ok:()=>G.krace&&G.krace.s===2,pg:()=>{const r=G.krace;if(!r)return'';if(r.s===2)return'Geschafft!';const l=Math.ceil(90-(Date.now()-r.t)/1000);return l>0?(r.s?'Leuchtturm erreicht! Zurück zu Lotte!':'Zum Leuchtturm!')+` Noch ${l} Sekunden.`:'Zu langsam. Sag Lotte, dass du es noch mal versuchst.'},
  extra:()=>G.krace&&G.krace.s!==2&&Date.now()-G.krace.t>90000?`<button class="px" data-a="krace">Noch mal</button>`:'',
  done:'„Respekt! Du bist ja schneller als die Möwen!“ Lotte klatscht dich ab.',rew:{herz:6,taler:30}}]);
H.krace=()=>{G.krace={t:Date.now(),s:0};save();closeD();toast('Los! Zum Leuchtturm und zurück!')};
kq('hinnerk',[
 {id:'h1',typ:'talk',t:'Krebs im Netz',btn:'Ich kümmere mich',ask:'Moin. Hab eine Strandkrabbe im Netz. Schere ab, ganz schwach. Früher hätte die alte Meeresstation die aufgepäppelt. Ist zu, seit Jahren. Kannst du dich kümmern?',done:'Hinnerk setzt die Krabbe in einen Eimer mit Meerwasser. „Die Station. Hinter der Promenade. Der Schlüssel liegt bei mir.“',rew:{herz:2}},
 {id:'h2',typ:'pay',t:'Die alte Meeresstation',pay:150,ask:'Die Station braucht neue Pumpen und Filter. Hundertfünfzig Taler, dann läuft das Krebsbecken wieder. Den Rest mach ich. Mit den Händen bin ich gut.',hint:'Bezahl 150 Taler für Pumpen und Filter der Meeresstation.',done:'Hinnerk schließt die Tür der Meeresstation auf. Die Pumpen brummen, das Krebsbecken füllt sich. Die Krabbe aus dem Netz zieht als Erstes ein.',rew:{ans:8},fin:()=>{const S=KS();S.st=1;S.tk.krebs=1;seaAdd('krabbe');S.fd.d='';RB.kueste=null}},
 {id:'h3',typ:'cond',t:'Zurück ins Meer',ask:'Wenn du zwei Tiere wieder ins Meer bringst, bau ich dir das Aquarium. Für Fische und Seesterne. Hab noch Glas vom alten Kutter.',hint:'Bring zwei gesund gepflegte Tiere zurück ins Meer.',ok:()=>(KS().rel||0)>=2,pg:()=>`Freigelassen: ${Math.min(2,KS().rel||0)} von 2`,done:'Zwei Tage später steht ein großes Aquarium in der Station. Hinnerk tut, als wär es nichts. Seine Ohren sind rot.',rew:{taler:40,ans:4},fin:()=>{KS().tk.fisch=1;KS().fd.d=''}},
 {id:'h4',typ:'find',t:'Das Geisternetz',sc:'kueste',p:[380,360],when:()=>KTS===1,ff:'Draußen im Watt liegt ein riesiges, altes Fischernetz, halb im Sand vergraben. Darin zappeln eine Scholle und ein Seestern. Vorsichtig schneidest du die Maschen auf.',ask:'Ein Geisternetz. Altes Netz, das keiner mehr will. Liegt draußen im Watt und fängt weiter. Jahrelang. Bei Ebbe kommst du hin. Schneid’s auf.',hint:'Geh bei Ebbe ins Watt und such das Geisternetz.',got:()=>{seaAdd('scholle');seaAdd('seestern')},done:'Hinnerk nickt lange. „Jedes Netz da draußen ist eins zu viel.“',rew:{ans:10,herz:6}},
 {id:'h5',typ:'pay',t:'Das Seehundbecken',pay:250,req:()=>(KS().rel||0)>=3,wait:'Moin. Bring erst noch ein paar Tiere zurück ins Meer. Dann reden wir über was Großes.',ask:'Jedes Frühjahr liegen hier Heuler. Seehundbabys, die ihre Mutter verloren haben. Ohne Hilfe schaffen die’s nicht. Ein Becken für die kostet zweihundertfünfzig. Ist viel Geld. Aber es lohnt sich.',hint:'Bezahl 250 Taler für das Seehundbecken.',done:'Das Seehundbecken ist fertig. Am nächsten Morgen kommt Lotte angerannt: Am Strand liegt ein Heuler.',rew:{ans:12,herz:5},fin:()=>{KS().tk.robbe=1;KS().fd.d='';KS().hs=0}}]);
kq('janssen',[
 {id:'j1',typ:'pay',t:'Das Licht muss brennen',pay:60,ask:'Kindchen, die große Lampe oben hat einen Sprung. Seit Wochen brennt nur die Notlampe. Sechzig Taler für ein neues Glas. Ich würde es selbst bezahlen, aber die Rente.',hint:'Bezahl 60 Taler für das neue Lampenglas.',done:'In der Nacht dreht sich zum ersten Mal seit Wochen wieder der große Lichtstrahl über das Wasser. Frau Janssen winkt von oben.',rew:{herz:5,ans:4},fin:()=>{KS().light=1}},
 {id:'j2',typ:'cond',t:'Brodersens Kiste',ask:'Ich hab etwas gefunden. Das Logbuch von Kapitän Brodersen. Sein Kutter ist vor dreißig Jahren draußen auf der Sandbank gestrandet. Er hat seine Seekiste nie geholt. Auf der letzten Seite steht ein Rätsel. Lies selbst.',hint:'Brodersens Rätsel: „Wo Holz ins Meer marschiert, zählt der dritte Zug. Was am Ende der Brücke ruft, zählt seine Rufe. Und wer nachts wacht, hat Augen: Zähl sie. Die Kiste liegt, wo das Meer sie nur bei Ebbe hergibt.“',ok:()=>KS().rz.s>=1,pg:()=>KS().rz.s?'Die Kiste ist offen!':kzHint(),extra:()=>KS().rz.s?'':`<button class="px" data-a="kzh">Tipp</button>`,done:'Frau Janssen hält das Buddelschiff in den Händen und weint ein bisschen. „Das hat er für mich gebaut. Ich hab es nie bekommen. Behalt du es. Er hätte gewollt, dass es jemand bekommt, der aufs Meer aufpasst.“',rew:{ans:15,herz:10}}]);
const KZH=['Holz, das ins Meer marschiert: Das sind die Buhnen, die Holzpfähle im Sand links. Zähl bei Ebbe, die dritte von links.','Am Ende der Seebrücke hängt eine Glocke. Läute sie und zähl die Schläge.','Wer nachts wacht, ist der Leuchtturm. Seine Augen sind die Fenster. Zähl die kleinen Fenster am Turm.','Die Kiste liegt im Wrack auf der Sandbank, rechts unten. Nur bei Ebbe kommst du hin. Die Zahlen in der Reihenfolge des Rätsels.'];
function kzHint(){const z=KS().rz;return z.h?KZH.slice(0,z.h).map((t,i)=>`Tipp ${i+1}: ${t}`).join(' '):''}
H.kzh=()=>{const z=KS().rz;if(z.h>=KZH.length)return;if(z.h&&Date.now()-z.ht<60000){D.kmsg='Den nächsten Tipp gibt Frau Janssen gleich. Erst mal nachdenken!';renderD();return}z.h++;z.ht=Date.now();save();renderD()};
/* Glocke und Kiste */
H.kbell=()=>{const n=KS().code[1];for(let i=0;i<n;i++)setTimeout(()=>{try{sndRing()}catch(e){}KBELL.push({t:performance.now()})},i*700);toast('Die alte Schiffsglocke schlägt …')};
const KBELL=[];
DLG.kchest=()=>{const z=KS().rz;if(z.s)return`<h2>Brodersens Seekiste</h2><p>Leer. Das Buddelschiff hast du schon.</p>`;const v=z.v||(z.v=[0,0,0]);return`<h2>Brodersens Seekiste</h2><p>Eine schwere, salzverkrustete Kiste mit einem Zahlenschloss. Drei Rädchen.</p><div class="btns" style="justify-content:center">${v.map((d,i)=>`<button class="px" data-a="kcz" data-v="${i}" style="min-width:52px;font-size:22px">${d}</button>`).join('')}</div><p class="mut">Tipp auf ein Rädchen, um es weiterzudrehen.</p><div class="btns"><button class="px grn" data-a="kco">Öffnen</button></div>${D.kmsg?`<p class="msg">${esc(D.kmsg)}</p>`:''}`};
H.kcz=i=>{const v=KS().rz.v;v[i]=(v[i]+1)%10;D.kmsg=null;renderD()};
H.kco=()=>{const S=KS(),z=S.rz;if(z.v.join()!==S.code.join()){D.kmsg='Das Schloss klemmt. Die Zahlen stimmen nicht.';renderD();return}
 z.s=1;G.dinv.buddel=(G.dinv.buddel||0)+1;G.inv.kapmue=1;G.taler+=200;save();hud();D.kmsg=null;openD('kmsg','Das Schloss springt auf! In der Kiste: ein wunderschönes Buddelschiff, eine Kapitänsmütze in Tiergröße und ein Beutel mit 200 Talern. Bring Frau Janssen die Nachricht.')};
/* Belohnungen, die es nur am Strand gibt */
Object.assign(DEKO,{buddel:{n:'Brodersens Buddelschiff',ev:'kz'},muschkr:{n:'Finns Muschelkranz',ev:'kz'}});
Object.assign(ACC,{kapmue:{n:'Kapitänsmütze',s:'h',r:'l',ev:'kz'}});
{const _ra=rollAcc;rollAcc=function(){for(let i=0;i<20;i++){const k=_ra();if(!ACC[k]||ACC[k].ev!=='kz')return k}return _ra()}}
{const _ad=accDraw;accDraw=function(x,k,p,fr){if(k==='kapmue'){const[a,b]=p;Rr(x,'#1c2848',a-4,b,9,1);Rr(x,'#f4f0e9',a-3,b-3,7,3);Rr(x,'#1c2848',a-3,b-1,7,1);dot(x,'#f2c94c',a,b-2);return}return _ad(x,k,p,fr)}}
{const _dk=dkS;dkS=function(k,f){if(k!=='buddel'&&k!=='muschkr')return _dk(k,f);const id='kz'+k+(f||0);if(DKC[id])return DKC[id];const c=cv(24,30),x=c.getContext('2d'),b=29;
 if(k==='buddel'){Rr(x,'#6b4428',3,b-5,18,4);Rr(x,'#8a5a34',3,b-5,18,1);E(x,'rgba(200,230,240,.55)',12,b-14,9,8);E(x,'rgba(255,255,255,.4)',9,b-18,3,2);Rr(x,'#8a6a4a',19,b-17,4,4);Pg(x,'#a8693a',[6,b-11,18,b-11,16,b-8,8,b-8]);Rr(x,'#3a2a1a',12,b-21,1,10);Pg(x,'#f4f0e9',[12,b-20,17,b-14,12,b-14]);Pg(x,'#f4f0e9',[11,b-19,7,b-13,11,b-13]);dot(x,'#c8462c',12,b-22,2,1)}
 else{E(x,'#8a7a5a',12,b-14,9,9);E(x,'#a8946a',12,b-14,7,7);E(x,'rgba(0,0,0,0)',12,b-14,4,4);x.clearRect(9,b-17,6,6);for(let i=0;i<10;i++){const a=i*Math.PI/5;E(x,pick(['#f4e3c1','#e8b8a8','#f2d6a0','#d8c8e0']),12+Math.cos(a)*7,b-14+Math.sin(a)*7,2,1.6)}Rr(x,'#3f8fd0',10,b-6,4,3)}
 return DKC[id]=c}}
/* ---------- Szene: Hintergrund ---------- */
function kHouse(x,X0,W,yT,wall,roof,trim){const r=rng(X0*13+yT);Rr(x,'rgba(0,0,0,.2)',X0+3,yT+3,W+2,96-yT);Rr(x,'#2a1d15',X0-1,yT-1,W+2,98-yT);gWall(x,X0,yT,W,96-yT,wall,r);gAshlar(x,X0,90,W,6,'#b8b0a0',r);
 x.save();x.beginPath();x.moveTo(X0-8,yT+4);x.lineTo(X0+W+8,yT+4);x.lineTo(X0+W-7,yT-23);x.lineTo(X0+7,yT-23);x.closePath();x.fillStyle='#1e140e';x.fill();x.beginPath();x.moveTo(X0-7,yT+3);x.lineTo(X0+W+7,yT+3);x.lineTo(X0+W-8,yT-22);x.lineTo(X0+8,yT-22);x.closePath();x.clip();gRoof(x,X0-8,yT-23,W+16,27,roof,r,0,1);x.restore();Rr(x,'#1e140e',X0-7,yT,W+14,4);Rr(x,trim,X0-6,yT,W+12,3);Rr(x,gS(trim,.3),X0-6,yT,W+12,1);Rr(x,'rgba(0,0,0,.22)',X0,yT+3,W,2)}
function kWin(x,X0,Y0,w,h,fr,gl){gWin(x,X0,Y0,w,h,{fr:'#f6f2ea',ol:'#2a2a30',cur:gl==='#8ac0e0'||gl==='#a8d4ec'?'#f4f0e9':null})}
function kDoor(x,X0,Y0,w,h,c){gDoor(x,X0,Y0,w,h,c,{st:'#e8e2d4'})}
function kBg(){const S=KS(),se=season(),wi=se==='wi',k='k'+se+S.st+(S.fest||0)+S.tk.fisch+S.tk.robbe;if(RB.kueste&&RB.kueste.k===k)return RB.kueste;const c=cv(960,440),x=c.getContext('2d'),r=rng(4242);c.k=k;RB.kueste=c;
 /* Sand mit Rippeln, nach unten feuchter */
 for(let y=0;y<440;y+=2){const t=Math.max(0,(y-260)/180);const col=y<300?(t>.1?'#e2cd98':'#ecd9a6'):t<.6?'#d6bd86':'#c4a772';Rr(x,col,0,y,960,2)}
 for(let i=0;i<2600;i++){const X0=r()*960,Y0=96+r()*344;dot(x,pick(Y0>300?['#b8996a','#cfb07a','#d8c08c']:['#f4e6bc','#dcc488','#e6d29c','#f8ecc8']),X0|0,Y0|0,1+(r()<.3?1:0),1)}
 for(let y=302;y<440;y+=5)for(let X0=-20+Math.floor(r()*10);X0<960;X0+=18+Math.floor(r()*14)){const w=8+Math.floor(r()*10),yy=y+Math.floor(r()*3);Rr(x,'#b8996a',X0,yy,w,1);Rr(x,'#e2cd98',X0+1,yy-1,w-2,1)}
 for(let i=0;i<120;i++){const a=Math.floor(r()*960),b=140+Math.floor(r()*150);const c=pick(['#f4e3c1','#e8d6b8','#c8c4bc','#3a3a5a']);dot(x,c,a,b,2,1);dot(x,gS(c,-.3),a,b+1,2,1)}for(let i=0;i<40;i++){const a=Math.floor(r()*960),b=140+Math.floor(r()*150);gE(x,'#a8a49c',a,b,2,1);dot(x,'#d8d4cc',a-1,b-1)}
 /* Spülsaum: Tang, Muschelbruch, Treibholz */
 for(let X0=0;X0<960;X0+=3){const y=296+Math.sin(X0/37)*3+r()*3;if(r()<.6)dot(x,pick(['#4a5a2a','#3a4a22','#6a6a3a','#5a4a2a']),X0,y|0,2+(r()*2|0),1);if(r()<.08)dot(x,'#f4f0e9',X0,(y+2)|0,1,1)}
 [[90,288,26],[470,292,18],[780,284,30]].forEach(([a,b,w])=>{St(x,'#8a7a62',3,[a,b,a+w/2,b-2,a+w,b+1]);St(x,'#b0a088',1,[a+1,b-1,a+w/2,b-3,a+w-1,b]);St(x,'#7a6a52',2,[a+w*.6,b-1,a+w*.8,b-6])});
 /* Dünen oben, Strandhafer, Zaun */
 gN(x,0,0,960,96,wi?'#ece6d6':'#ead8a4',.06,r,.4);for(let i=0;i<14;i++){const X0=i*72-20+r()*30,Y0=14+r()*40,R=34+r()*20;gE(x,wi?'#d8d0bc':'#d6c08a',X0+4,Y0+6,R,R*.38);gE(x,wi?'#f4f0e8':'#f2e2b4',X0,Y0,R,R*.36);gE(x,wi?'#ffffff':'#f8ecc8',X0-R*.3,Y0-3,R*.5,R*.14)}
 for(let i=0;i<260;i++){const a=Math.floor(r()*960),b=4+Math.floor(r()*80);const P2=wi?['#8a8a6a','#a8a888','#c0bc9a']:['#5f7a3a','#7a9a4a','#9ab25e','#c0cc7a'];const n=4+Math.floor(r()*4);for(let k=0;k<n;k++){const lean=k-n/2,h=5+Math.floor(r()*6);for(let j=0;j<h;j++)dot(x,P2[Math.min(3,Math.floor(j/h*4))%P2.length],Math.round(a+lean*.7+lean*j*.12),b-j)}}
 for(let i=0;i<30;i++){const a=Math.floor(r()*960),b=10+Math.floor(r()*76);if(!wi){dot(x,'#e8b8d8',a,b,2,2);dot(x,'#f4d8ec',a,b)}}
 for(let X0=0;X0<130;X0+=10){Rr(x,'#8a6a44',X0,70,2,14);St(x,'#a8845a',1,[X0,74,X0+10,76])}
 /* Gebäude */
 // Fischbude
 kHouse(x,138,74,52,'#f4f0e9','#3f6fa0','#2a4a70');for(let i=0;i<7;i++)Rr(x,i%2?'#f4f0e9':'#3f8fd0',138+i*10.6,52,10.6,9);Pg(x,'#2a4a70',[138,61,212,61,212,63,138,63]);Rr(x,'#6b4428',146,70,58,22);Rr(x,'#2a1d15',148,72,54,14);Rr(x,'#d8b880',140,86,70,6);Rr(x,'#a8845a',140,86,70,1);
 E(x,'#c0c8d0',156,79,5,3);Pg(x,'#c0c8d0',[150,79,153,76,153,82]);E(x,'#e8c26a',176,80,5,3);Rr(x,'#c8462c',190,77,8,6);Rr(x,'#2a1d15',148,30,22,14);Rr(x,'#f4f0e9',149,31,20,12);for(let i=0;i<4;i++)Rr(x,'#2a1d15',151,33+i*3,12-i%2*4,1);
 x.fillStyle='#f4f0e9';x.font='bold 7px monospace';x.fillText('FISCHBUDE',150,48);
 // Tierarzt
 kHouse(x,236,88,40,'#f2ece0','#a8483a','#7a2a20');kWin(x,244,52,14,12,'#5a4a3a','#8ac0e0');kWin(x,302,52,14,12,'#5a4a3a','#8ac0e0');kDoor(x,268,64,22,32,'#4f7fc0');Rr(x,'#f4f0e9',266,48,26,10);Rr(x,'#3d8445',276,49,6,8);Rr(x,'#3d8445',273,52,12,2);kWin(x,244,72,14,12,'#5a4a3a','#8ac0e0');kWin(x,302,72,14,12,'#5a4a3a','#8ac0e0');
 // Tierbedarf
 kHouse(x,336,76,46,'#f2d478','#5a7a4a','#3a5a2a');for(let y=50;y<96;y+=5)Rr(x,'rgba(120,90,30,.12)',336,y,76,1);kWin(x,344,58,16,14,'#6a5a2a','#a8d4ec');kDoor(x,374,62,20,34,'#8a5a34');Rr(x,'#c8462c',342,48,64,6);x.fillStyle='#fff';x.font='6px monospace';x.fillText('STRANDPFOTE',343,53);E(x,'#8a5a34',400,70,4,4);E(x,'#8a5a34',397,66,1.5,1.5);E(x,'#8a5a34',403,66,1.5,1.5);
 // Meeresstation
 const op=S.st;kHouse(x,440,190,30,op?'#7ab8b0':'#9aa8a4','#3a5a6a','#2a3a4a');for(let i=0;i<5;i++){const a=456+i*36;E(x,'#2a3a4a',a,52,9,9);E(x,op?'#8ad0ec':'#6a7a80',a,52,7,7);E(x,'rgba(255,255,255,.4)',a-2,50,2,2);if(!op){St(x,'#8a6a44',2,[a-8,46,a+8,58]);St(x,'#8a6a44',2,[a-8,58,a+8,46])}}
 kDoor(x,518,62,36,34,op?'#2a5a6a':'#6a6a60');Rr(x,'#2a3a4a',535,62,1,34);if(!op){Rr(x,'#8a6a44',514,70,44,4);Rr(x,'#8a6a44',514,84,44,4)}
 Rr(x,op?'#f4f0e9':'#c8c4bc',470,18,130,12);x.fillStyle=op?'#2a5a6a':'#8a8a80';x.font='bold 8px monospace';x.fillText('MEERESSTATION',480,27);if(op){for(let i=0;i<6;i++)St(x,'#3f8fd0',1,[580+i*3,26,581+i*3,22,583+i*3,26])}
 for(let i=0;i<4;i++){const a=448+i*46;kWin(x,a,72,12,10,'#2a3a4a',op?'#8ad0ec':'#7a8a8a')}
 // Strandhäuser
 [['#e89ab0','#a83a4a'],['#8ac0e0','#2a5a8a'],['#f2c94c','#a86a2a'],['#8fd07a','#3a6a3a']].forEach(([w,t],i)=>{const a=650+i*42,rr=rng(a);Rr(x,'rgba(0,0,0,.2)',a+3,58,36,40);Rr(x,'#2a1d15',a-1,53,36,44);gPlank(x,a,54,34,42,w,rr);Rr(x,'#f4f0e9',a,54,34,2);Rr(x,'#f4f0e9',a,54,2,42);Rr(x,'#f4f0e9',a+32,54,2,42);x.save();x.beginPath();x.moveTo(a-4,57);x.lineTo(a+38,57);x.lineTo(a+17,38);x.closePath();x.fillStyle='#1e140e';x.fill();x.beginPath();x.moveTo(a-3,56);x.lineTo(a+37,56);x.lineTo(a+17,39);x.closePath();x.clip();gRoof(x,a-4,38,42,19,t,rr,0,1);x.restore();Rr(x,'#f4f0e9',a-4,56,42,2);kDoor(x,a+11,72,12,24,'#f4f0e9');gWin(x,a+14,60,6,6,{fr:'#f4f0e9',ol:'#2a2a30'});Rr(x,'#c8a04a',a+6,92,4,4);Rr(x,'#3d7a3d',a+26,90,5,6);gE(x,'#4f9a4a',a+28,88,3,3);dot(x,'#e8506a',a+27,86,2,2)});
 // Leuchtturm mit Fenstern (Rätsel: Anzahl = code[2])
 const LX=876;Rr(x,'rgba(0,0,0,.2)',LX-15,118,36,6);for(let y=10;y<120;y+=2){const w=12+(y-10)*.1;const band=Math.floor((y-10)/16)%2;Rr(x,band?'#c8462c':'#f4f0e9',LX-w,y,w*2,2);Rr(x,'rgba(0,0,0,.12)',LX+w*.4,y,w*.6,2)}
 Rr(x,'#2a2a30',LX-14,6,28,4);Rr(x,'#3a3a40',LX-10,-4,20,10);Rr(x,'#f2e27a',LX-7,-2,14,6);Rr(x,'#2a2a30',LX-1,-2,2,6);Rr(x,'#2a2a30',LX-14,4,28,1);for(let i=-13;i<14;i+=3)Rr(x,'#2a2a30',LX+i,0,1,5);
 const nw=S.code[2];for(let i=0;i<nw;i++){const y=22+i*(84/nw);Rr(x,'#2a2a30',LX-3+(i%2?3:-3),y,4,5);Rr(x,'#8ac0e0',LX-2+(i%2?3:-3),y+1,2,3)}kDoor(x,LX-6,100,12,20,'#3a4a6a');
 /* Promenade (Holz) */
 Rr(x,'#3a2410',0,95,960,34);gPlank(x,0,96,960,32,'#a8774a',r,1);for(let X0=0;X0<960;X0+=48){for(let y=97;y<128;y+=4){dot(x,'#5a5a62',X0+2,y);dot(x,'#5a5a62',X0+45,y)}}
 // Geländer mit Lücken (Treppen)
 const gaps=[[176,200],[436,460],[696,720]];let X0=0;[...gaps,[960,960]].forEach(([a,b])=>{for(let X1=X0;X1<a;X1+=12){Rr(x,'#5e3a20',X1,124,2,8)}Rr(x,'#8a5a34',X0,124,a-X0,2);Rr(x,'#c08c5a',X0,124,a-X0,1);X0=b});
 gaps.forEach(([a,b])=>{for(let i=0;i<3;i++){Rr(x,'#8a5a34',a,128+i*4,b-a,3);Rr(x,'#c08c5a',a,128+i*4,b-a,1)}});
 if(wi)for(let i=0;i<220;i++)dot(x,'#f4f8fc',r()*960|0,(96+r()*32)|0,2,1);
 // Laternen
 [60,300,630,820].forEach(a=>{Rr(x,'#2a2a30',a,82,2,16);Rr(x,'#2a2a30',a-3,78,8,5);Rr(x,'#f2e27a',a-2,79,6,3)});
 // Gezeitentafel
 Rr(x,'#5e3a20',420,86,2,12);Rr(x,'#5e3a20',438,86,2,12);Rr(x,'#2a4a70',416,72,28,16);Rr(x,'#f4f0e9',418,74,24,12);St(x,'#3f8fd0',1,[420,82,425,77,430,82,435,77,440,82]);
 // Lampions (Okko)
 if(S.fest){for(let X1=10;X1<950;X1+=40){St(x,'#2a1d15',1,[X1,90,X1+20,95,X1+40,90]);E(x,pick(['#e8833a','#f2c94c','#c8462c','#3f8fd0','#8fd07a']),X1+20,96,3,4)}}
 /* Gezeitentümpel links: Felsen und kleine Becken */
 for(let i=0;i<14;i++){const a=8+r()*70,b=252+r()*46;E(x,'#6a6a6a',a,b,9+r()*6,6+r()*4);E(x,'#8a8a8a',a-2,b-2,6,3)}[[30,270],[56,288]].forEach(([a,b])=>{E(x,'#3a6a8a',a,b,9,5);E(x,'#5a98c0',a-2,b-1,6,3);dot(x,'#e8833a',a+3,b+1,2,1)});for(let i=0;i<20;i++)dot(x,'#3a5a2a',8+r()*70|0,(252+r()*46)|0,3,2);
 /* Rettungsturm */
 Rr(x,'rgba(0,0,0,.2)',708,226,30,6);[[708,196],[734,196]].forEach(([a,b])=>{Rr(x,'#f4f0e9',a,b,3,32);Rr(x,'#c8462c',a,b+8,3,4)});St(x,'#c8c4bc',1,[709,226,736,200]);St(x,'#c8c4bc',1,[736,226,709,200]);Rr(x,'#c8462c',702,172,40,24);Rr(x,'#f4f0e9',704,174,36,4);Rr(x,'#8ac0e0',708,180,28,10);Pg(x,'#a83a2a',[700,172,744,172,722,160]);Rr(x,'#2a2a30',722,146,1,16);Pg(x,'#f2c94c',[723,146,734,150,723,154]);
 E(x,'#f4f0e9',746,190,6,6);E(x,'#c8462c',746,190,6,6);E(x,'#f4f0e9',746,190,3,3);for(let i=0;i<4;i++)Rr(x,'#f4f0e9',740+(i%2)*10,184+(i>1?10:0),2,2);
 /* Kleinkram im Sand: Fußspuren, Kinderspielzeug, Muschelhaufen, Picknickdecke */
 for(let i=0;i<46;i++){const a=300+i*9,b=150+Math.sin(i/4)*30+i*1.6;E(x,'rgba(150,120,80,.28)',a,b+(i%2?3:0),1.6,1)}for(let i=0;i<30;i++){const a=640+Math.sin(i/3)*20,b=140+i*5;E(x,'rgba(150,120,80,.28)',a+(i%2?3:0),b,1.6,1)}
 Rr(x,'#e8833a',598,236,6,5);Rr(x,'#c8462c',598,236,6,1);St(x,'#2a2a30',1,[598,236,601,232,604,236]);Pg(x,'#3f8fd0',[606,242,612,240,614,244]);E(x,'#f4f0e9',624,226,4,4);Rr(x,'#c8462c',621,224,6,2);Rr(x,'#3f8fd0',621,228,6,1);
 [[150,210],[470,250],[860,260]].forEach(([a,b])=>{for(let j=0;j<7;j++)E(x,pick(['#f4e3c1','#e8d6b8','#d8c8a8','#c8c4bc']),a+(j%3)*3-3,b-Math.floor(j/3)*2,1.8,1.3)});
 if(season()==='so'){Rr(x,'#c8462c',520,160,24,14);for(let j=0;j<4;j++)Rr(x,'#f4f0e9',520,162+j*3,24,1);Rr(x,'#3f8fd0',860,150,22,12);for(let j=0;j<4;j++)Rr(x,'#f2c94c',862+j*5,150,2,12)}
 /* Mehr Strandleben: Dünengras unten, Sandfangzäune, Ruderboot, Volleyballnetz, Feuerstelle, Tang, Steine */
 for(let i=0;i<44;i++){const a=Math.floor(r()*960);if((a>170&&a<206)||(a>430&&a<466)||(a>690&&a<726))continue;const b=134+Math.floor(r()*14),n=5+Math.floor(r()*4);for(let k=0;k<n;k++){const lean=k-n/2,h=4+Math.floor(r()*6);for(let j=0;j<h;j++)dot(x,(wi?['#8a8a6a','#a8a888','#c0bc9a']:['#5f7a3a','#7a9a4a','#9ab25e'])[Math.min(2,Math.floor(j/h*3))],Math.round(a+lean*.8+lean*j*.15),b-j)}}
 [[540,150,7],[760,154,6],[40,160,5]].forEach(([a,b,n])=>{for(let i=0;i<n;i++){const X1=a+i*9,Y1=b+(i%2)*3;Rr(x,'rgba(0,0,0,.15)',X1+1,Y1+1,2,2);Rr(x,'#5e3a20',X1,Y1-6,2,7);Rr(x,'#8a5a34',X1,Y1-6,1,7);if(i)St(x,'#8a6a44',1,[X1-8,Y1-4+((i-1)%2)*3,X1,Y1-4])}});
 gE(x,'rgba(0,0,0,.2)',99,219,22,4);Pg(x,'#1e1e24',[76,214,120,214,114,206,82,206]);Pg(x,'#3f6ad8',[78,213,118,213,113,207,83,207]);Rr(x,'#f4f0e9',80,212,36,1);Rr(x,'#2a4a8a',83,207,30,1);for(let i=0;i<4;i++)Rr(x,'#2a4a8a',86+i*8,208,1,5);St(x,'#8a5a34',2,[118,218,132,226]);
 Rr(x,'rgba(0,0,0,.15)',421,234,62,3);[[420,224],[480,224]].forEach(([a,b])=>{Rr(x,'#1e1e24',a-1,b-16,3,26);Rr(x,'#e8e2d4',a,b-16,1,26)});Rr(x,'#1e1e24',420,206,62,1);for(let i=0;i<6;i++)Rr(x,'#e8e2d4',421,207+i*2,60,1);for(let i=0;i<15;i++)Rr(x,'#e8e2d4',421+i*4,207,1,11);Rr(x,'#f4f0e9',420,206,62,1);gE(x,'#f4f0e9',456,240,3,3);dot(x,'#3f8fd0',455,239,2,1);dot(x,'#f2c94c',457,241,2,1);
 for(let i=0;i<8;i++){const a=640+Math.cos(i/8*6.283)*8,b=252+Math.sin(i/8*6.283)*4;gE(x,'#6a6a6a',a,b,2.5,2);dot(x,'#9a9a9a',Math.round(a)-1,Math.round(b)-1)}gE(x,'#2a2a2a',640,252,5,2.5);St(x,'#5a3a20',2,[635,252,645,250]);St(x,'#3a2410',2,[636,249,644,254]);
 for(let i=0;i<26;i++){const a=Math.floor(r()*940),b=300+Math.floor(r()*130);for(let k=0;k<6;k++)dot(x,pick(['#3a5a2a','#4a6a2a','#2e4a22']),a+k*2+Math.floor(r()*2),b+Math.floor(Math.sin(k)*2),2,1)}
 for(let i=0;i<30;i++){const a=Math.floor(r()*960),b=150+Math.floor(r()*280),R=1+r()*2.5;gE(x,'#7a766e',a,b,R+.5,R*.7);gE(x,'#a8a49c',a-.5,b-.5,R*.6,R*.4)}
 for(let i=0;i<5;i++){const a=120+Math.floor(r()*720),b=310+Math.floor(r()*100);for(let k=0;k<5;k++){const an=-1.57+k*1.2566;St(x,'#e8833a',1,[a,b,a+Math.cos(an)*3,b+Math.sin(an)*3])}dot(x,'#f2a05a',a,b)}
 /* Strandkörbe (nicht im Winter) */
 if(!wi)[[380,166],[414,172],[612,164],[812,178]].forEach(([a,b],i)=>{const c2=['#3f8fd0','#c8462c','#3d8445','#e8833a'][i];Rr(x,'rgba(0,0,0,.2)',a+2,b+16,20,4);Rr(x,'#e8d6a8',a,b,20,18);Pg(x,'#e8d6a8',[a,b,a+20,b,a+18,b-6,a+2,b-6]);for(let j=0;j<5;j++)Rr(x,j%2?'#f4f0e9':c2,a+2+j*3.2,b+2,3.2,9);Rr(x,'#c8b080',a,b+12,20,2)});
 if(se==='so'){[[500,200],[860,230]].forEach(([a,b],i)=>{Rr(x,'#3a2a1a',a,b-20,1,22);E(x,'rgba(0,0,0,.15)',a+6,b+2,14,4);Pg(x,i?'#f2c94c':'#c8462c',[a-14,b-18,a+14,b-18,a,b-28]);Rr(x,'#f4f0e9',a-4,b-22,8,2);Rr(x,i?'#3f8fd0':'#e89ab0',a-12,b-6,24,8)})}
 return c}
const kBuhnen=()=>[[120,4],[220,6],[330,KS().code[0]]];
/* Seebrücke, Wrack, Sandbank: werden nach dem Wasser gezeichnet */
function kPier(now){Rr(X,'rgba(0,0,0,.2)',542,276,26,162);for(let y=272;y<440;y+=4){Rr(X,'#8a5a34',538,y,28,3);Rr(X,'#b98250',538,y,28,1)}for(let y=280;y<440;y+=24){Rr(X,'#5e3a20',536,y,3,8);Rr(X,'#5e3a20',565,y,3,8)}Rr(X,'#6b4428',536,272,2,168);Rr(X,'#6b4428',566,272,2,168);
 Rr(X,'#3a2a1a',546,418,2,16);Rr(X,'#3a2a1a',556,418,2,16);Rr(X,'#3a2a1a',544,416,16,2);const sw=KBELL.length&&now-KBELL[KBELL.length-1].t<500?Math.round(Math.sin(now/60)*2):0;E(X,'#b8862c',552+sw,424,4,4);E(X,'#f2c94c',551+sw,423,2,2);Rr(X,'#7a5a1a',548+sw,427,8,1)}
function kBoat(now){const b=Math.round(Math.sin(now/700)*1.5);E(X,'rgba(0,0,0,.18)',612,428+b,40,7);Pg(X,'#2a4a70',[572,412+b,650,412+b,642,428+b,580,428+b]);Rr(X,'#f4f0e9',574,412+b,74,3);Rr(X,'#c8462c',580,420+b,62,2);Rr(X,'#f4f0e9',592,398+b,22,14);Rr(X,'#8ac0e0',596,401+b,6,5);Rr(X,'#3a2a1a',626,382+b,2,30);St(X,'#3a2a1a',1,[627,384+b,646,412+b]);X.fillStyle='#f4f0e9';X.font='5px monospace';X.fillText('MÖWE II',600,425+b)}
function kWreck(now,low){if(low){Pg(X,'rgba(0,0,0,.15)',[796,426,872,426,866,434,802,434]);Pg(X,'#5a3a20',[798,402,870,396,866,428,804,430]);for(let i=0;i<6;i++)Rr(X,'#7a5030',804+i*10,400-i*.8,2,28);Rr(X,'#3a2a1a',800,410,68,2);Rr(X,'#4a2a10',830,374,3,26);St(X,'#4a2a10',1,[831,376,858,398]);Rr(X,'#3a2a1a',820,384,24,2);
  Rr(X,'#6b4428',826,416,16,10);Rr(X,'#8a5a34',826,416,16,2);Rr(X,'#b8862c',832,420,4,3)}
 else{Rr(X,'#4a2a10',830,374,3,14);St(X,'#4a2a10',1,[831,376,846,388]);Rr(X,'#3a2a1a',820,384,24,2)}}
function kSand(){/* Sandbank für Ebbe */if(kSand.c)return kSand.c;const c=cv(260,60),x=c.getContext('2d'),r=rng(77);E(x,'#c4a772',130,30,128,28);E(x,'#d6bd86',130,26,118,20);for(let i=0;i<500;i++)dot(x,pick(['#b8996a','#cfb07a','#e2cd98']),r()*260|0,r()*60|0,1,1);for(let y=12;y<52;y+=5)St(x,'rgba(150,120,80,.35)',1,[20+r()*20,y,130,y-2,240-r()*20,y]);
 return kSand.c=c}
/* ---------- Szene einhängen ---------- */
{const _rb=roomBg;roomBg=function(s){if(s==='kueste')return kBg();if(s==='mstat')return mBg();return _rb(s)}}
LIGHTS.kueste=[[60,96,44],[300,96,44],[630,96,44],[820,96,44],[176,86,40],[876,2,70],[536,80,30]];
LIGHTS.mstat=[[80,60,60],[180,40,60],[270,110,60]];
{const _sol=solids;solids=function(s){if(s==='kueste'){const R=[[0,0,960,94],[846,90,960,124],[0,124,176,130],[200,124,436,130],[460,124,696,130],[720,124,960,130],[0,250,70,300],[704,210,740,232]];
  R.push([76,206,118,222],[418,208,424,234],[478,208,484,234]);if(season()!=='wi')R.push([380,162,400,182],[414,168,434,188],[612,160,632,180],[812,174,832,194]);
  if(KTS)R.push([0,388,538,440],[566,388,680,440],[930,388,960,440],[802,396,868,430]);else R.push([0,304,538,440],[566,304,960,440]);return R}
 if(s==='mstat')return[[0,0,340,54],[0,0,6,200],[334,0,340,200],[0,194,152,200],[188,194,340,200],[134,54,226,84],[14,66,126,124],[214,96,328,168],[296,52,334,70]];return _sol(s)}}
{const _sp=spawnFor;spawnFor=function(to,from){if(to==='kueste'){if(from==='mstat')return[536,112];if(from==='in_arzt')return[280,112];if(from==='in_pfote')return[384,112];return[24,112]}if(to==='mstat')return[170,182];if(to==='hof'&&from==='kueste')return _sp('hof','ort');return _sp(to,from)}}
/* Ins Dorf heißt hier: auf die Promenade */
{const _en=enter;enter=function(to,pos){if(to==='ort'&&G.loc==='strand')to='kueste';const r=_en(to,pos);try{KFOL.sc='';if(to==='kueste'){kFinds();KTS=tideY()>=376?1:0;delete GR.kueste}}catch(e){}return r}}
/* Der Hof am Strand hat keinen Schnee: Sand bleibt Sand */
{const _hb=hofBg;hofBg=function(){if(G.loc!=='strand')return _hb();const _s=season;season=()=>{const v=_s();return v==='wi'?'he':v};try{return _hb()}finally{season=_s}}}
/* Wetter auch hier */
{const _wd=wxDraw;wxDraw=function(dt){if(scene==='kueste'||scene==='city'){const s=scene;scene='ort';try{return _wd(dt)}finally{scene=s}}return _wd(dt)}}
{const _ws=wxSound;wxSound=function(){if(scene==='kueste'||scene==='city'){const s=scene;scene='ort';try{return _ws()}finally{scene=s}}return _ws()}}
/* ---------- Objekte ---------- */
{const _ob=objs;objs=function(s){let O=KSC.includes(s)?[]:_ob(s);if(s==='hof'&&G.loc==='strand')O=O.map(o=>o.a==='enter'&&o.v==='ort'?{...o,lab:'Zur Promenade'}:o);
 if(s==='kueste'){const S=KS();O.push({rc:[0,96,18,128],ap:[12,112],lab:'Zum Tierheim',lp:[40,92],a:'enter',v:'hof'});
  O.push({rc:[138,40,212,96],ap:[176,118],lab:'Fischbude',lp:[176,34],a:'kn',v:'okko'},{rc:[262,60,296,96],ap:[280,108],lab:'Tierarzt',lp:[280,36],a:'enter',v:'in_arzt'},{rc:[370,60,398,96],ap:[384,108],lab:'Strandpfote',lp:[384,40],a:'enter',v:'in_pfote'});
  O.push(S.st?{rc:[516,60,556,96],ap:[536,108],lab:'Meeresstation',lp:[536,12],a:'enter',v:'mstat'}:{rc:[516,60,556,96],ap:[536,108],lab:'Meeresstation · zu',lp:[536,12],a:'kmz',v:''});
  O.push({rc:[414,70,446,96],ap:[430,108],lab:'Gezeiten',lp:[430,64],a:'ktide',v:''},{rc:[540,410,566,436],ap:[552,412],lab:'Glocke',lp:[552,400],a:'kbell',v:''});
  if(KTS)O.push({rc:[822,410,846,430],ap:[834,434],lab:'Seekiste',lp:[834,370],a:'kchest',v:''});
  ['okko','finn','lotte','janssen','hinnerk'].forEach(p=>{if(!knHere(p)||p==='okko')return;const[x,y]=knPos(p);O.push({rc:[x-9,y-28,x+9,y+2],ap:nfree('kueste',x,y+8),lab:VN[p].n,lp:[x,y-36],a:'kn',v:p})});
  const fq=kqCur('finn');if((fq&&fq.id==='f3'&&kqS('finn').a)||(S.burg&&S.burg.d===dayK()))O.push({rc:[236,194,266,214],ap:[250,224],lab:'Sandburg',lp:[250,182],a:'kburg',v:''});
  kFinds().forEach(f=>{if(f.y>300&&!KTS)return;O.push({rc:[f.x-8,f.y-12,f.x+8,f.y+4],ap:nfree('kueste',f.x,f.y+8),lab:'',a:'kfd',v:f.id})});
  kqFinds('kueste').forEach(([p,q])=>O.push({rc:[q.p[0]-12,q.p[1]-16,q.p[0]+12,q.p[1]+6],ap:nfree('kueste',q.p[0],q.p[1]+10),lab:'',a:'kqf',v:p}));
  if(S.carry){const q=stnPat(S,S.carry);if(q){const wy=KTS?388:304;O.push({rc:[0,wy-10,960,wy+10],ap:[P.x,wy-6],lab:'',a:'krel',v:''});O.push({rc:[460,wy-24,500,wy+4],ap:[480,wy-6],lab:'Hier freilassen',lp:[480,wy-44],a:'krel',v:''})}}}
 if(s==='mstat'){const S=KS();O.push({rc:[152,186,188,200],ap:[170,186],lab:'Nach draußen',lp:[170,176],a:'enter',v:'kueste'},{rc:[14,62,126,124],ap:[70,132],lab:MTK.krebs.n,lp:[70,56],a:'ktank',v:'krebs'},{rc:[134,14,226,84],ap:[180,94],lab:MTK.fisch.n,lp:[180,8],a:'ktank',v:'fisch'},{rc:[214,92,328,168],ap:[204,136],lab:MTK.robbe.n,lp:[270,86],a:'ktank',v:'robbe'},{rc:[240,6,296,48],ap:[268,64],lab:'Meeresbuch',lp:[268,4],a:'kbook',v:''})}
 return O}}
{const _ac=act;act=function(o){const a=o.a;
 if(a==='kn'){openD('kn',o.v);return}if(a==='kfd'){H.kfd(o.v);return}if(a==='kqf'){H.kqf(o.v);return}if(a==='kbell'){H.kbell();return}if(a==='kchest'){openD('kchest');return}
 if(a==='ktide'){const m=tideMin();toast(KTS?`Ebbe. Das Wasser kommt in etwa ${Math.max(1,Math.ceil(m/60))} Minuten zurück.`:`Flut. Die nächste Ebbe beginnt in etwa ${Math.max(1,Math.ceil(m/60))} Minuten. Dann sind Watt und Sandbank begehbar.`);return}
 if(a==='kmz'){toast('Die Fenster sind vernagelt. „Meeresstation, vorübergehend geschlossen“, steht auf einem verblichenen Schild. Fischer Hinnerk weiß mehr.');return}
 if(a==='krel'){kRelease();return}if(a==='ktank'){openD('ktank',o.v);return}if(a==='kbook'){openD('kbook');return}
 if(a==='kburg'){const S=KS();if(!S.burg||S.burg.d!==dayK())S.burg={d:dayK(),s:0};if(S.burg.s<4){S.burg.s++;save();toast(S.burg.s<4?`Turm ${S.burg.s} steht! Finn gräbt eifrig am Graben.`:'Vier Türme! Die größte Sandburg am Strand. Erzähl es Finn!')}else toast('Die Sandburg ist fertig. Finn bewacht sie.');return}
 return _ac(o)}}
DLG.kbook=()=>bookHtml(KS(),MSP,'Meeresbuch');
DLG.ktank=t=>{const S=KS(),T=MTK[t];if(!S.tk[t])return`<h2>${esc(T.n)}</h2><p>${t==='fisch'?'Ein leeres Gestell. Hier fehlt noch das Glas.':'Eine leere Grube mit einer Plane darüber. Ein Schild: „Seehundbecken, demnächst“.'}</p><p class="mut">Fischer Hinnerk kann helfen.</p>`;
 const L=S.pat.filter(q=>MSP[q.k].tk===t),w=wqV(S,t);return`<h2>${esc(T.n)}</h2><p class="mut">${L.length} von ${T.cap} Plätzen belegt. Wasserqualität: <b style="color:${w<35?'#c8462c':w<65?'#b8862c':'#3d8445'}">${w} %</b>${w<35?' (zu schlecht, die Tiere fressen nicht)':''}</p>
  ${L.length?L.map(q=>patHtml(S,MSP,q,t,'sea')).join(''):'<p>Gerade leer. Am Strand findest du Tiere, die Hilfe brauchen.</p>'}<div class="btns"><button class="px" data-a="kwq" data-v="sea|${t}"${w>=95?' disabled':''}>Wasser wechseln</button></div>${D.kmsg?`<p class="msg">${esc(D.kmsg)}</p>`:''}`};
/* ---------- Dynamische Ebene am Strand ---------- */
const KGUL=[...Array(6)].map((_,i)=>({x:Math.random()*960,y:150+Math.random()*120,vx:(Math.random()<.5?-1:1)*(18+Math.random()*12),fl:1,t:Math.random()*10,id:i}));
const KCRB=[...Array(4)].map(()=>({x:100+Math.random()*760,y:0,dx:0,t:0}));
const KWALK=[{lk:{hair:'#5a3a2a',skin:'#e8b890',shirt:'#e89ab0',pants:'#3a3a50',fem:1},p:[[40,108],[920,112]],sp:20,t:0},{lk:{hair:'#2a1d15',skin:'#8a5a3a',shirt:'#3d8445',pants:'#c8b898'},p:[[900,116],[30,104]],sp:16,t:30},{lk:{hair:'#d9d9d9',skin:'#f0c8a0',shirt:'#8a7aa0',pants:'#4a4a4a',old:1},p:[[200,180],[640,220],[460,260],[160,240]],sp:12,t:0,dog:1}];
function walkPos(w,now){const P2=w.p,segs=[];let L=0;for(let i=0;i<P2.length;i++){const a=P2[i],b=P2[(i+1)%P2.length],d=Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push([a,b,d]);L+=d}let s=((now/1000+w.t*7)*w.sp)%L;for(const[a,b,d]of segs){if(s<=d){const f=s/d;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,b[0]-a[0],b[1]-a[1]]}s-=d}return[P2[0][0],P2[0][1],1,0]}
function dirOf(dx,dy){return Math.abs(dx)>=Math.abs(dy)*.8?(dx>0?'r':'l'):(dy>0?'d':'u')}
{const _ml=moreList;moreList=function(list){_ml(list);
 if(scene==='kueste'){const now=performance.now(),S=KS(),wy=tideY(),se=season(),HD=typeof HDON==='function'&&HDON();
  /* Wasser mit Wellen, Schaum und Glitzern */
  list.push({y:-9000,f:()=>{const g=X.createLinearGradient(0,wy,0,440);g.addColorStop(0,'#5aa8d8');g.addColorStop(.25,'#3f86bc');g.addColorStop(1,'#2a5e90');X.fillStyle=g;X.fillRect(0,wy,960,440-wy);
   for(let i=0;i<70;i++){const a=(i*137.5)%960,b=wy+8+((i*53)%(440-wy-6)),o=Math.sin(now/600+i)*3;Rr(X,'rgba(255,255,255,.22)',Math.round(a+o),Math.round(b),5+i%4,1)}
   for(let k=0;k<3;k++){const off=((now/40)+k*90)%180;X.fillStyle=`rgba(255,255,255,${.55-k*.15})`;for(let a=0;a<960;a+=2){const yy=wy+Math.sin(a/26+now/500+k)*2+k*5;X.fillRect(a,Math.round(yy),2,1+(k===0?1:0))}}
   Rr(X,'rgba(196,167,114,.35)',0,wy-6,960,6);for(let a=0;a<960;a+=3){if((a+Math.floor(now/90))%7<3)dot(X,'#f4f8fc',a,Math.round(wy-1+Math.sin(a/19+now/400)*2),2,1)}
   if(KTS){X.drawImage(kSand(),676,384)}
   const hi=se==='so'?1:0;if(hi)for(let i=0;i<4;i++){const a=(i*230+now/80*(i%2?1:-1))%960,b=wy+30+i*18;E(X,'#e8b890',(a+960)%960,b+Math.sin(now/300+i)*1.5,3,3);Rr(X,'rgba(255,255,255,.6)',((a+960)%960)-5,b+3,10,1)}
   const sb=((now/120)%1200)-120;Pg(X,'#f4f0e9',[sb,428,sb+26,428,sb+22,434,sb+4,434]);Rr(X,'#3a2a1a',sb+12,404,1,24);Pg(X,'#f4f0e9',[sb+13,406,sb+24,426,sb+13,426]);Pg(X,'#c8462c',[sb+11,408,sb+3,426,sb+11,426])}});
  /* Buhnenpfähle: nur, was über Wasser ist */
  list.push({y:-8000,f:()=>{kBuhnen().forEach(([a,n])=>{for(let i=0;i<n;i++){const y=250+i*12;if(y>wy+1)continue;E(X,'rgba(0,0,0,.22)',a+5,y+2,5,2);Rr(X,'#4e2e18',a,y-5,8,7);Rr(X,'#6b4428',a+1,y-5,6,6);E(X,'#8a5a34',a+4,y-5,4,2.2);E(X,'#a8774a',a+3,y-6,2,1);if(wy-y<10)Rr(X,'rgba(255,255,255,.5)',a-1,y+1,10,1)}})}});
  list.push({y:-7900,f:()=>{kPier(now);kBoat(now);kWreck(now,KTS)}});
  /* Lichtstrahl des Leuchtturms */
  if(S.light&&(isNight()||phase()==='abend'))list.push({y:9000,f:()=>{const a=now/1600;X.save();X.globalAlpha=.16;X.fillStyle='#fff6c0';X.beginPath();X.moveTo(876,2);X.lineTo(876+Math.cos(a-.12)*700,2+Math.sin(a-.12)*700);X.lineTo(876+Math.cos(a+.12)*700,2+Math.sin(a+.12)*700);X.closePath();X.fill();X.restore()}});
  /* Möwen: fliegen mit Schatten, landen manchmal */
  KGUL.forEach(g=>{g.t+=1/60;if(g.fl){g.x+=g.vx/60;if(g.x<-30)g.x=990;if(g.x>990)g.x=-30;if(Math.random()<.002){g.fl=0;g.t=0}}else if(g.t>6+g.id||Math.hypot(P.x-g.x,P.y-g.y)<30){g.fl=1;g.vx=(P.x<g.x?1:-1)*(22+Math.random()*10)}
   const fy=g.fl?g.y-26+Math.sin(now/300+g.id)*3:g.y;list.push({y:g.fl?9500:g.y,f:()=>{if(g.fl){E(X,'rgba(0,0,0,.12)',g.x,g.y,4,1.5);const w=Math.floor(now/180+g.id)%2;Pg(X,'#f4f0e9',[g.x-6,fy-(w?3:0),g.x,fy,g.x+6,fy-(w?3:0),g.x,fy+1.5]);dot(X,'#8a8a96',g.x-6,fy-(w?3:0),2,1);dot(X,'#8a8a96',g.x+5,fy-(w?3:0),2,1);dot(X,'#f2c94c',g.x+(g.vx>0?1:-2),fy,2,1)}
    else{E(X,'rgba(0,0,0,.15)',g.x,g.y,3,1);E(X,'#f4f0e9',g.x,g.y-4,3,2.5);Rr(X,'#8a8a96',g.x-3,g.y-5,4,2);E(X,'#f4f0e9',g.x+2,g.y-7,1.6,1.6);dot(X,'#f2c94c',g.x+3,g.y-7,2,1);dot(X,'#1a1a1a',g.x+2,g.y-8);Rr(X,'#e8a03a',g.x-1,g.y-2,1,2);Rr(X,'#e8a03a',g.x+1,g.y-2,1,2)}}})});
  /* Krabben am Wassersaum laufen seitwärts */
  KCRB.forEach((c,i)=>{c.y=wy-8-i*5;c.t-=1/60;if(c.t<=0){c.dx=(Math.random()-.5)*50;c.t=1+Math.random()*2}c.x=Math.max(80,Math.min(900,c.x+c.dx/60));if(c.x>530&&c.x<570)c.x+=c.dx>0?40:-40;const s=seaSpr('krabbe',Math.abs(c.dx)>3?Math.floor(now/120)%2:0);list.push({y:c.y,f:()=>X.drawImage(s,Math.round(c.x-10),Math.round(c.y-10),14,10)})});
  /* Spaziergänger */
  KWALK.forEach((w,i)=>{if(isNight()||(se==='wi'&&i===2&&wxNow()!=='sonne'))return;const[x,y,dx,dy]=walkPos(w,now),o=w;list.push({y,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(x-5,y-1,10,2);const h=HD?human(w.lk,1+Math.floor(now/170+i)%4,dirOf(dx,dy)):human(w.lk,Math.floor(now/200)%2);X.drawImage(h,Math.round(x-9),Math.round(y-27));
    if(w.dog){const dx2=x-Math.sign(dx)*16,dy2=y+4;E(X,'rgba(0,0,0,.2)',dx2,dy2,5,1.5);E(X,'#a8693a',dx2,dy2-4,6,3);E(X,'#8a5a34',dx2+(dx>0?5:-5),dy2-6,3,2.6);Rr(X,'#8a5a34',dx2-4,dy2-2,2,3);Rr(X,'#8a5a34',dx2+3,dy2-2,2,3);St(X,'#c8462c',1,[x+(dx>0?-3:3),y-12,dx2+(dx>0?5:-5),dy2-6])}}})});
  /* Figuren */
  ['okko','finn','lotte','janssen','hinnerk'].forEach(p=>{if(knHere(p))knDraw(list,p,now)});
  /* Sandburg */
  const bg=S.burg&&S.burg.d===dayK()?S.burg.s:0;const fq=kqCur('finn');if(bg||(fq&&fq.id==='f3'&&kqS('finn').a))list.push({y:212,f:()=>{E(X,'rgba(0,0,0,.15)',250,212,18,4);E(X,'#c4a772',250,208,16,6);E(X,'#3f86bc',250,210,20,6);E(X,'#c4a772',250,206,14,5);E(X,'#d6bd86',250,204,12,4);
   for(let i=0;i<bg;i++){const a=240+(i%2)*20,b=198-(i>1?8:0);Rr(X,'#c4a772',a-3,b-8,7,10);Rr(X,'#d6bd86',a-3,b-8,7,2);for(let j=0;j<3;j++)dot(X,'#c4a772',a-3+j*3,b-10,2,2)}if(bg>=4){Rr(X,'#f4f0e9',260,176,1,10);Pg(X,'#8a8a96',[261,176,266,178,261,181])}}});
  /* Funde */
  kFinds().forEach(f=>{if(f.y>300&&!KTS)return;list.push({y:f.y,f:()=>{if(f.kind==='pat'){const s=seaSpr(f.k,Math.floor(now/400)%2);E(X,'rgba(0,0,0,.18)',f.x,f.y,8,2);X.drawImage(s,f.x-10,f.y-12);bub(f.x,f.y-14,'!',Math.round(Math.sin(now/220)*1.5))}
   else if(f.k==='muell'){const t=hsh(f.id)%3;if(t===0){Rr(X,'#8ac0a0',f.x-4,f.y-3,8,3);Rr(X,'#5a9a7a',f.x+4,f.y-3,2,2)}else if(t===1){Pg(X,'rgba(240,240,250,.85)',[f.x-5,f.y,f.x+4,f.y-1,f.x+5,f.y-5,f.x-3,f.y-6]);dot(X,'#c8c8d8',f.x-1,f.y-4,3,1)}else{St(X,'#3a8a5a',1,[f.x-6,f.y-2,f.x,f.y-4,f.x+6,f.y-1]);St(X,'#3a8a5a',1,[f.x-4,f.y,f.x+2,f.y-5])}}
   else if(f.k==='bern'){E(X,'#e8a030',f.x,f.y-2,3,2);E(X,'#f8d070',f.x-1,f.y-3,1.4,1);sparkle(f.x,f.y-3,now)}
   else{const c={herz:'#f4e3c1',mies:'#3a3a5a',well:'#e8d6b8',auster:'#c8c4bc'}[f.k];if(f.k==='well'){E(X,c,f.x,f.y-2,2.5,3);dot(X,'#a8946a',f.x,f.y-4);dot(X,'#a8946a',f.x-1,f.y-2)}else if(f.k==='mies'){E(X,c,f.x,f.y-2,3.5,1.8);dot(X,'#5a5a8a',f.x-1,f.y-3,2,1)}else{E(X,c,f.x,f.y-2,3,2.5);for(let j=-2;j<3;j+=2)dot(X,'#c8a888',f.x+j,f.y-3)}sparkle(f.x,f.y-2,now)}}})});
  /* Aufgabenziele mit Pfeil */
  kqFinds('kueste').forEach(([p,q])=>list.push({y:9800,f:()=>{kArrow(q.p[0],q.p[1],now);sparkle(q.p[0],q.p[1]-4,now);if(q.id==='h4'){St(X,'#3a5a4a',1,[q.p[0]-10,q.p[1]-2,q.p[0]+10,q.p[1]-4]);St(X,'#3a5a4a',1,[q.p[0]-8,q.p[1]-6,q.p[0]+8,q.p[1]+1]);St(X,'#3a5a4a',1,[q.p[0]-2,q.p[1]-8,q.p[0]+3,q.p[1]+2])}if(q.id==='l1'){const h=Math.floor(now/300)%2;E(X,'rgba(0,0,0,.2)',q.p[0],q.p[1],7,2);E(X,'#d8d0c0',q.p[0],q.p[1]-5,7,4);E(X,'#c8c0b0',q.p[0]+6,q.p[1]-8-h,3.5,3);dot(X,'#1a1a1a',q.p[0]+7,q.p[1]-9-h);Rr(X,'#c8c0b0',q.p[0]-6,q.p[1]-8+h,2,4)}if(q.id==='o3'){Rr(X,'#e8d6a8',q.p[0]-4,q.p[1]-6,8,6);E(X,'#f4f0e9',q.p[0]+8,q.p[1]-5,4,3);dot(X,'#f2c94c',q.p[0]+11,q.p[1]-6,2,1)}}}));
  if(S.carry){const q=stnPat(S,S.carry);if(q){const wy2=KTS?388:304;list.push({y:9800,f:()=>kArrow(480,wy2-4,now)});
   if(q.k==='heuler'){if(KFOL.sc!=='kueste'){KFOL.sc='kueste';KFOL.x=P.x-12;KFOL.y=P.y;KFOL.h=[]}const L=KFOL.h,l=L[L.length-1];if(!l||Math.hypot(P.x-l[0],P.y-l[1])>1.5)L.push([P.x,P.y]);if(L.length>60)L.shift();let tx=KFOL.x,ty=KFOL.y,acc=0;for(let i=L.length-1;i>0;i--){acc+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(acc>=18){tx=L[i-1][0];ty=L[i-1][1];break}}
    const dd=Math.hypot(tx-KFOL.x,ty-KFOL.y),mv=dd>.5&&Math.hypot(P.x-KFOL.x,P.y-KFOL.y)>18;if(mv){const st=Math.min(dd,1.1);KFOL.x+=(tx-KFOL.x)/dd*st;KFOL.y+=(ty-KFOL.y)/dd*st}const s=seaSpr('heuler',mv?Math.floor(now/250)%2:0);list.push({y:KFOL.y,f:()=>{E(X,'rgba(0,0,0,.2)',KFOL.x,KFOL.y,9,2);X.drawImage(s,Math.round(KFOL.x-10),Math.round(KFOL.y-12))}})}
   else list.push({y:P.y+.5,f:()=>{const hx=P.x+(P.dir==='l'?-7:7),hy=P.y-10;Rr(X,'#2a5a8a',hx-3,hy,7,6);Rr(X,'#3f86bc',hx-3,hy,7,2);Rr(X,'#8ac0e0',hx-2,hy,5,1);St(X,'#2a2a30',1,[hx-3,hy,hx,hy-4,hx+3,hy])}})}}
  /* Glockenschläge */
  for(let i=KBELL.length-1;i>=0;i--){const b=KBELL[i],t=(now-b.t)/1000;if(t>1.6){KBELL.splice(i,1);continue}list.push({y:9900,f:()=>{X.globalAlpha=Math.max(0,1-t/1.6);X.fillStyle='#2a1d15';X.font='bold 8px monospace';X.fillText('DONG',560,412-t*14);X.globalAlpha=1}})}
  /* Tiere schwimmen davon */
  for(let i=KREL.length-1;i>=0;i--){const r=KREL[i];r.t+=1/60;if(r.t>3){KREL.splice(i,1);continue}r.y+=.5;list.push({y:r.y,f:()=>{X.globalAlpha=Math.max(0,1-r.t/3);X.drawImage(seaSpr(r.k,Math.floor(now/200)%2),Math.round(r.x-10),Math.round(r.y-10));X.globalAlpha=1}})}
  /* Strandlauf */
  const rc=G.krace;if(rc&&rc.s<2&&Date.now()-rc.t<90000){if(rc.s===0&&Math.hypot(P.x-876,P.y-132)<30){rc.s=1;toast('Leuchtturm! Jetzt zurück zu Lotte!')}if(rc.s===1&&Math.hypot(P.x-744,P.y-238)<30){rc.s=2;save();toast(`Geschafft in ${Math.round((Date.now()-rc.t)/1000)} Sekunden! Sag es Lotte.`)}
   list.push({y:9900,f:()=>kArrow(rc.s?744:876,rc.s?238:132,now)})}}
 if(scene==='mstat')mLayer(list);}}
/* ---------- Meeresstation innen ---------- */
function mBg(){const S=KS(),k='m'+S.tk.fisch+S.tk.robbe;if(RB.mstat&&RB.mstat.k===k)return RB.mstat;const c=cv(340,200),x=c.getContext('2d'),r=rng(33);c.k=k;RB.mstat=c;
 for(let y=54;y<200;y+=10)for(let X0=0;X0<340;X0+=10){Rr(x,((X0+y)/10)%2?'#c8dce4':'#d8e8ee',X0,y,10,10);Rr(x,'rgba(0,0,0,.05)',X0,y,10,1)}
 Rr(x,'#3a6a7a',0,0,340,54);Rr(x,'#4a8a9a',0,0,340,44);for(let X0=0;X0<340;X0+=4){const y=36+Math.sin(X0/10)*2;Rr(x,'#5aa0b0',X0,y,4,8)}Rr(x,'#2a4a5a',0,52,340,2);
 [[30,20],[110,20],[310,20]].forEach(([a,b])=>{E(x,'#2a3a4a',a,b,10,10);E(x,'#8ad0ec',a,b,8,8);E(x,'#3f86bc',a,b+3,8,4);E(x,'rgba(255,255,255,.5)',a-3,b-3,2,2)});
 Rr(x,'#f4f0e9',240,6,56,42);Rr(x,'#d8c8a8',242,8,52,38);for(let i=0;i<6;i++){Rr(x,'#f4f0e9',245+(i%3)*16,11+Math.floor(i/3)*17,13,13);Rr(x,'#c8462c',250+(i%3)*16,10+Math.floor(i/3)*17,3,2)}
 /* Krebsbecken */Rr(x,'rgba(0,0,0,.2)',18,118,110,8);Rr(x,'#5a7a8a',14,62,112,60);Rr(x,'#6ab0d0',18,66,104,52);Rr(x,'#e2cd98',18,104,104,14);for(let i=0;i<40;i++)dot(x,'#c4a772',18+r()*104|0,(104+r()*14)|0,2,1);E(x,'#7a7a7a',36,106,10,6);E(x,'#8a8a8a',100,108,8,5);St(x,'#3d8445',1,[60,116,58,92]);St(x,'#3d8445',1,[62,116,66,96]);Rr(x,'rgba(255,255,255,.3)',20,68,2,48);
 /* Aquarium */Rr(x,'#5a4a3a',134,70,92,14);Rr(x,'#7a6a5a',134,70,92,2);if(S.tk.fisch){Rr(x,'#2a3a4a',134,12,92,60);Rr(x,'#3f86bc',137,15,86,54);Rr(x,'#5aa8d8',137,15,86,12);Rr(x,'#e2cd98',137,62,86,7);for(let i=0;i<5;i++)St(x,'#3d8445',2,[145+i*18,68,142+i*18+r()*6,40+r()*14]);E(x,'#8a8a8a',200,64,8,5);Rr(x,'rgba(255,255,255,.3)',139,17,2,50)}
 else{Rr(x,'#8a7a6a',136,30,88,40);for(let i=0;i<4;i++)Rr(x,'#6a5a4a',136+i*29,30,2,40);x.fillStyle='#3a2a1a';x.font='6px monospace';x.fillText('GLAS FEHLT',156,52)}
 /* Seehundbecken */if(S.tk.robbe){E(x,'rgba(0,0,0,.2)',272,136,58,36);E(x,'#c8c4bc',270,132,58,36);E(x,'#a8a49c',270,132,54,33);E(x,'#5aa8d8',270,132,50,30);E(x,'#3f86bc',270,136,44,24);E(x,'#e2cd98',306,118,12,7)}
 else{E(x,'#8a7a6a',270,132,56,34);E(x,'#6a5a4a',270,134,50,30);Rr(x,'#3f86bc',232,116,76,30);for(let i=0;i<6;i++)Rr(x,'#2a5a8a',232+i*13,116,1,30);x.fillStyle='#f4f0e9';x.font='6px monospace';x.fillText('BAUSTELLE',248,134)}
 Rr(x,'#e8eef0',298,30,34,40);Rr(x,'#c8d0d4',298,30,34,2);Rr(x,'#a8b0b4',316,40,1,24);Rr(x,'#5a6a7a',302,42,2,8);
 Rr(x,'#5a4a3a',152,194,36,6);return c}
const MBUB=[...Array(10)].map(()=>({x:0,y:0,t:Math.random()*3}));
function mLayer(list){const S=KS(),now=performance.now();const tankArea={krebs:[22,90,118,112],fisch:[142,20,220,60],robbe:[236,118,304,146]};
 S.pat.forEach((q,i)=>{const t=MSP[q.k].tk,A=tankArea[t];const ph=now/1000+i*2.3,w=A[2]-A[0],h=A[3]-A[1];let x=A[0]+w/2+Math.sin(ph*(t==='krebs'?.4:.7))*w*.4,y=A[1]+h/2+Math.cos(ph*.5)*h*.35;if(t==='krebs')y=A[3]-4;if(q.k==='seestern'){x=A[0]+10+i*14;y=A[3]-2}
  const s=seaSpr(q.k,Math.floor(now/(t==='krebs'?150:300))%2),fl=Math.cos(ph*(t==='krebs'?.4:.7))<0;list.push({y:-5000+i,f:()=>{X.save();if(fl){X.translate(Math.round(x),0);X.scale(-1,1);X.drawImage(s,-10,Math.round(y-8))}else X.drawImage(s,Math.round(x-10),Math.round(y-8));X.restore();if(patReady(q,MSP))bub(x,y-10,'?',Math.round(Math.sin(now/220)*1.5))}})});
 if(S.tk.fisch)MBUB.forEach((b,i)=>{b.t+=1/60;if(b.t>3){b.t=0;b.x=150+Math.random()*70}list.push({y:-4000,f:()=>{const y=64-b.t*16;if(y>17)E(X,'rgba(255,255,255,.6)',b.x+Math.sin(b.t*3)*2,y,1.2,1.2)}})});
 if(S.tk.robbe)list.push({y:-4100,f:()=>{for(let k=0;k<3;k++){const a=now/900+k*2;St(X,'rgba(255,255,255,.35)',1,[270+Math.cos(a)*30,132+Math.sin(a)*16,272+Math.cos(a)*34,134+Math.sin(a)*18])}}})}
/* ---------- Tasche: Strandfunde ---------- */
{const _bg=DLG.bag;DLG.bag=()=>{let h=_bg();const I=kqInv(),ks=Object.keys(KIT).filter(k=>I[k]>0);if(ks.length)h+=`<p><b>Gesammelt:</b> ${ks.map(k=>esc(KIT[k])+' ×'+I[k]).join(', ')}</p>`;const S=KS();if(S.carry)h+='<p><b>Dabei:</b> ein gesundes Meerestier. Bring es ans Wasser.</p>';return h}}
