/* ===== Tagesabläufe der Dorfbewohner: jeder hat seinen eigenen Tag, je nach Uhrzeit und Wochentag ===== */
/* Orte im Dorf (Ortsmitte 960x480): Wege y 186 (links oben), 272 (Mitte), Türen der Läden oben bei y 128 */
const NPL={
 baeck:[362,140,'holt frische Brötchen'],markt:[612,264,'kauft auf dem Wochenmarkt ein'],bank1:[240,256,'sitzt auf der Bank am Brunnen'],bank2:[318,256,'sitzt auf der Bank am Brunnen'],
 brunnen:[300,212,'spielt am Brunnen'],teich:[470,420,'füttert die Enten am Teich'],kgbank:[858,428,'sitzt im Kirchgarten'],beet:[380,242,'gießt die Blumenkästen'],
 pinn:[110,196,'liest die Aushänge an der Pinnwand'],kirchtor:[890,140,'plaudert vor der Kirche'],gaert:[480,140,'schaut sich Pflanzen an'],teich2:[420,432,'sitzt am Teich']};
/* Wege: J = Joggen (Runde), B = Ball spielen, W = Hund ausführen */
const NROUTE={J:[[60,272],[640,272],[640,448],[180,448],[180,272]],W:[[200,186],[560,186],[640,272],[890,272],[890,186],[640,186]],B:[[296,214],[336,222],[312,236],[284,226]]};
/* Pläne: [Startstunde, Ort, Text]. H = zu Hause, G = im Garten vor dem Haus, S = Schule, A = Arbeit, K = Kirche, T = Tierheim, L = im eigenen Laden */
const NSCH={
 brandt:d=>d===0?[[0,'H','schläft noch'],[8,'H','frühstückt'],[9.5,'K','ist im Gottesdienst'],[11,'kirchtor'],[11.5,'teich'],[12.5,'H','hält Mittagsschlaf'],[15,'G','sitzt im Garten'],[18,'H','ist zu Hause']]
  :[[0,'H','schläft noch'],[7.5,'baeck'],[8.25,'H','frühstückt'],[9,'G','arbeitet im Garten'],[11,'bank1'],[12,'H','hält Mittagsschlaf'],[14,'teich'],[15.5,'pinn'],[16,'G','arbeitet im Garten'],[18,'H','ist zu Hause']],
 mia:d=>d>=1&&d<=5?[[0,'H','schläft'],[7.75,'S','ist in der Schule'],[13,'H','macht Hausaufgaben'],[14.5,[1,3,5].includes(d)?'T':'brunnen',[1,3,5].includes(d)?'besucht die Tiere im Tierheim':'spielt am Brunnen'],[16.5,'G','spielt im Garten'],[18.5,'H','ist zu Hause']]
  :[[0,'H','schläft'],[9,'brunnen'],[11,d===6?'markt':'teich2',d===6?'hilft der Mutter beim Einkaufen':'sitzt am Teich'],[12,'H','isst zu Mittag'],[13.5,d===6?'T':'G',d===6?'besucht die Tiere im Tierheim':'spielt im Garten'],[16,'brunnen'],[18,'H','ist zu Hause']],
 petersen:d=>d===0?[[0,'H','schläft noch'],[9,'K','ist im Gottesdienst'],[11,'kirchtor'],[12,'H','kocht'],[15,'kgbank'],[17,'H','ist zu Hause']]
  :[[0,'H','schläft noch'],[8,'H','trinkt Tee'],[9,[2,4,6].includes(d)?'markt':'baeck'],[10.25,'G','pflegt ihre Rosen'],[12,'H','kocht'],[15,'K','zündet eine Kerze an'],[16,'kgbank'],[17.5,'G','sitzt im Garten'],[19,'H','ist zu Hause']],
 okafor:d=>d>=1&&d<=5?[[0,'H','schläft'],[6.5,'J','joggt eine Runde'],[7.25,'H','macht sich fertig'],[7.75,'A','ist bei der Arbeit'],[17,'G','sitzt im Garten'],[18,'gaert'],[18.75,'G','grillt im Garten'],[20,'H','ist zu Hause']]
  :[[0,'H','schläft'],[8,'J','joggt eine Runde'],[9,'H','frühstückt'],[10,'markt'],[11,'G','repariert den Zaun'],[14,'bank2'],[16,'G','sitzt im Garten'],[19,'H','ist zu Hause']],
 tobi:d=>d>=1&&d<=5?[[0,'H','schläft'],[7.75,'S','ist in der Schule'],[13,'H','isst zu Mittag'],[14.5,'B','spielt Fußball am Brunnen'],[17,'G','kickt vor dem Haus'],[18.5,'H','ist zu Hause']]
  :[[0,'H','schläft'],[9.5,'B','spielt Fußball am Brunnen'],[12,'H','isst zu Mittag'],[13,'teich2'],[14.5,'B','spielt Fußball am Brunnen'],[17.5,'G','kickt vor dem Haus'],[18.5,'H','ist zu Hause']],
 emma:d=>[[0,'H'],[5.5,'L'],[18,'bank2','macht Feierabend am Brunnen'],[19.25,'H']],
 jonas:d=>[[0,'H'],[6,'beet'],[7,'L'],[20,'H']],
 nolte:d=>[[0,'H'],[6.25,'W','führt seinen Hund aus'],[7,'L'],[20,'H']],
 ahrens:d=>d===0?[[0,'H'],[14,'teich'],[16,'H']]:[[0,'H'],[7,'L'],[12.5,'teich','macht Mittagspause am Teich'],[13.25,'L'],[20,'H']]};
const NKEEP=['emma','jonas','nolte','ahrens'],NSHOP={emma:'baeck',jonas:'gaert',nolte:'pfote',ahrens:'arzt'};
/* Uhrzeit: echte Uhr, außer die Tageszeit ist in den Einstellungen festgelegt */
function npcClock(){const e=G.env||{};if(e.t&&e.t!=='auto')return{morgen:8,tag:12,abend:18.5,nacht:23}[e.t]||12;const n=new Date();return n.getHours()+n.getMinutes()/60+n.getSeconds()/3600}
function npcDay(){try{return dNow().getDay()}catch(e){return new Date().getDay()}}
const NWALK=150/3600; // 2,5 Minuten unterwegs
function npcDoor(p,k){if(k==='H'){const v=VN[p];if(v&&v.h!=null&&SH[v.h])return[SH[v.h].x,414];const s=NSHOP[p];return s?[OB[s].x+30,132]:[10,186]}
 if(k==='L')return[OB[NSHOP[p]].x,132];if(k==='K')return[CHX,132];if(k==='S'||k==='A'||k==='T')return[10,186];if(k==='G')return _resPosN(p);if(NROUTE[k])return NROUTE[k][0];const q=NPL[k];return q?[q[0],q[1]]:null}
function npcPath(a,b){const y=Math.abs(a[1]-186)<40&&Math.abs(b[1]-186)<40?186:272;return[a,[a[0],y],[b[0],y],b]}
function along(P,k){let L=0;const seg=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);seg.push(d);L+=d}let r=k*L;for(let i=0;i<seg.length;i++){if(r<=seg[i]||i===seg.length-1){const t=seg[i]?Math.min(1,r/seg[i]):1;return[P[i][0]+(P[i+1][0]-P[i][0])*t,P[i][1]+(P[i+1][1]-P[i][1])*t]}r-=seg[i]}return P[P.length-1]}
function loopPos(R,t,per){const P=R.concat([R[0]]);return along(P,(t%per)/per)}
const NTXT={H:'ist zu Hause',G:'ist im Garten',S:'ist in der Schule',A:'ist bei der Arbeit',K:'ist in der Kirche',T:'ist im Tierheim',L:'arbeitet im Laden'};
/* Zustand einer Person jetzt: Szene, Position, was sie tut */
function npcState(p){const f=NSCH[p];if(!f)return null;const h=npcClock(),d=npcDay(),S=f(d);let i=0;for(let k=0;k<S.length;k++)if(S[k][0]<=h)i=k;
 const cur=S[i],prev=S[i>0?i-1:S.length-1],k=cur[1],el=h-cur[0];
 const txt=cur[2]||(NPL[k]?NPL[k][2]:NTXT[k])||'';
 // unterwegs: am Anfang jedes Abschnitts läuft die Person durchs Dorf
 const a=npcDoor(p,prev[1]),b=npcDoor(p,k),forced=G.env&&G.env.t&&G.env.t!=='auto';
 if(!forced&&el<NWALK&&a&&b&&prev[1]!==k&&!(prev[1]==='H'&&k==='G'&&NKEEP.indexOf(p)<0&&Math.hypot(a[0]-b[0],a[1]-b[1])<60)){return{sc:'ort',pos:along(npcPath(a,b),el/NWALK),txt:'ist unterwegs',mv:1}}
 if(k==='H'){const v=VN[p];return{sc:v&&v.h!=null&&NKEEP.indexOf(p)<0?'hm'+v.h:null,txt}}
 if(k==='S'||k==='A'||k==='L')return{sc:null,txt};
 if(k==='K')return{sc:'kirche',pos:NKPOS[p]||[120,150],txt};
 if(k==='T')return{sc:ORTO()?'hof':null,pos:NTPOS[p]||[214,196],txt};
 if(k==='G')return{sc:'ort',pos:_resPosN(p),txt};
 if(NROUTE[k]){const t=el*3600;return{sc:'ort',pos:k==='B'?loopPos(NROUTE.B,t,6):loopPos(NROUTE[k],t,k==='J'?70:120),txt,mv:1,run:k==='J'||k==='B'}}
 const q=NPL[k];return{sc:'ort',pos:[q[0],q[1]],txt}}
const NKPOS={brandt:[112,150],petersen:[240,150],mia:[132,178]},NTPOS={mia:[206,198]};
/* Feste: alle auf dem Platz wie bisher */
const nFest=()=>typeof festToday==='function'&&festToday()&&!isNight()&&ORTO();
const _npcHereTA=npcHere;npcHere=function(p,s){if(!NSCH[p]||nFest())return _npcHereTA(p,s);const st=npcState(p);return!!st&&st.sc===s};
const _resPosN=resPos;resPos=function(p){if(!NSCH[p]||nFest())return _resPosN(p);const st=npcState(p);return st&&st.sc==='ort'&&st.pos?st.pos.map(Math.round):_resPosN(p)};
/* Ladenbesitzer: innen nur, wenn sie im Laden sind */
const nLook=p=>VN[p].lk||(typeof INK!=='undefined'&&INK[VN[p].s]?INK[VN[p].s].lk:null);
/* Zeichnen: Ladenbesitzer im Dorf, Bewohner in Kirche und Tierheim */
const NOBJ={};
function npcObj(p){const o=NOBJ[p]||(NOBJ[p]={x:0,y:0});return o}
const _mlTA=moreList;moreList=function(list){_mlTA(list);if(nFest())return;const now=performance.now(),HD=typeof HDON==='function'&&HDON();
 Object.keys(NSCH).forEach(p=>{const st=npcState(p);if(!st||st.sc!==scene||!st.pos)return;
  const isKeeper=NKEEP.indexOf(p)>=0;if(scene==='ort'&&!isKeeper)return; // Bewohner zeichnet das Dorf selbst
  const lk=nLook(p);if(!lk)return;const o=npcObj(p);o.x=st.pos[0];o.y=st.pos[1];
  list.push({y:o.y,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(o.x-5,o.y-1,10,2);const h=HD?human(lk,st.mv?hwf(o,1):0,st.mv?hdir(o):'d'):human(lk,st.mv&&Math.floor(now/200)%2);X.drawImage(h,Math.round(o.x-9),Math.round(o.y-27));const n=vqNeed(p);if(n)bub(o.x,o.y-31,n,Math.round(Math.sin(now/220)*1.5))}})})};
window.moreList=moreList;
const _objsTA=objs;objs=function(s){const O=_objsTA(s);if(nFest())return O;
 Object.keys(NSCH).forEach(p=>{const st=npcState(p);if(!st||st.sc!==s||!st.pos)return;if(s==='ort'&&NKEEP.indexOf(p)<0)return;const[x,y]=st.pos.map(Math.round),n=vqNeed(p);
  O.push({rc:[x-9,y-28,x+9,y+2],ap:[x,y+(s==='kirche'?14:4)],lab:(n?n+' ':'')+VN[p].n,lp:[x,y-36],a:'vq',v:p})});
 // Laden: Inhaber nicht da? Dann Hinweis am Laden
 return O};
/* Im Gespräch: was die Person gerade macht */
const _vqTA=DLG.vq;DLG.vq=p=>{const h=_vqTA(p);if(!h||!NSCH[p]||nFest())return h;const st=npcState(p);if(!st||!st.txt)return h;const nm=VN[p].n;return h.replace('</div></div>',`<div class="mut">Gerade: ${esc(nm)} ${esc(st.txt)}.</div></div></div>`)};
/* Tagesablauf ansehen: im Album bzw. bei Freundschaften */
function npcPlan(p){const S=NSCH[p](npcDay()),fm=h=>`${Math.floor(h)}:${String(Math.round((h%1)*60)).padStart(2,'0')}`;return S.filter(r=>r[0]>0||r[1]!=='H').map(r=>`<li>${fm(r[0])} Uhr: ${esc(r[2]||(NPL[r[1]]?NPL[r[1]][2]:NTXT[r[1]]))}</li>`).join('')}
DLG.npcplan=p=>VN[p]&&NSCH[p]?`<h2>Tagesablauf: ${esc(VN[p].n)}</h2><p class="mut">So sieht ${esc(VN[p].d)}s Tag heute aus. Wochentags und am Wochenende ist es anders.</p><ul>${npcPlan(p)}</ul><div class="btns"><button class="px alt" data-a="vqback" data-v="${p}">Zurück</button></div>`:'';
H.npcplan=p=>openD('npcplan',p);H.vqback=p=>openD('vq',p);
const _vqTA2=DLG.vq;DLG.vq=p=>{const h=_vqTA2(p);if(!h||!NSCH[p])return h;return h+`<div class="btns"><button class="px alt" data-a="npcplan" data-v="${p}">Tagesablauf</button></div>`};
