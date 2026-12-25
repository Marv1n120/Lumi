/* ===== Familien gehen nach einem halben bis ganzen Tag (echte Zeit, auch wenn das Spiel zu ist, Schlafen zählt als halber Tag);
   neue Fundtiere kommen regelmäßig, nicht nur nach einer Aufnahme ===== */
const KH=3600000;
function kmDl(q,lo,hi){if(!q.at)q.at=Date.now();if(!q.dl)q.dl=q.at+(lo+Math.random()*(hi-lo))*KH}
const _newReqKM=newReq;newReq=function(){const q=_newReqKM();kmDl(q,12,24);return q};
/* Restzeit an die echte Zeit koppeln: wx so setzen, dass die bisherige Anzeige und das Gehen darüber laufen */
function kmSync(){if(!G||!G.req)return;const now=Date.now();G.req.forEach(q=>{kmDl(q,1,3);q.w=q.w||0;q.wx=q.w+Math.max(0,(q.dl-now)/1000)})}
const _repTickKM=repTick;repTick=function(dt){kmSync();const r0=typeof repV==='function'?repV():0,n0=G.req.length;_repTickKM(dt);
 /* wer wegen der Zeit gegangen ist, kostet kein Ansehen: du warst ja vielleicht gar nicht da */
 const n=n0-G.req.length;if(n>0&&typeof repAdd==='function')repAdd(Math.max(0,r0-repV()));kmSync()};
/* Schlafen: ein halber Tag vergeht */
{const _slKM=H.sleep;H.sleep=()=>{const ok=slpOk();_slKM();if(!ok)return;(G.req||[]).forEach(q=>{kmDl(q,1,3);q.dl-=12*KH});setTimeout(()=>{repTick(0);save()},1800)}}
/* Anzeige: lange Restzeiten in Stunden */
const kmH=h=>h&&h.replace(/Wartet noch etwa (\d+) Min\./g,(m,x)=>{x=+x;if(x<90)return m;const s=Math.round(x/60);return`Wartet noch etwa ${s} Stunde${s>1?'n':''}.`});
{const _bKM=DLG.board;DLG.board=()=>kmH(_bKM())}
{const _rKM=DLG.req;DLG.req=i=>kmH(_rKM(i))}
/* Fundtiere: alle 5 bis 10 Minuten eins, solange irgendwo Platz ist (nur eins wartet gleichzeitig am Tor) */
const kmGap=()=>(5+Math.random()*5)*60000;
function kmFree(){return['cat','dog','rab','hed','owl','gp','tur','rep'].some(s=>G.built[s]&&resid(s).length<(G.cap[s]||0))}
function kmStray(){try{if(!G||!G.pl||(G.intro!=null&&G.intro<3)||D&&D.k==='aunt')return;const now=Date.now();
 if(G.stray){G.stt=Math.max(G.stt||0,now+kmGap()*.5);return}
 if(!G.stt){G.stt=now+(1+Math.random())*60000;save();return}
 if(now<G.stt||!kmFree())return;G.stt=now+kmGap();spawnStray();save()}catch(e){}}
setInterval(()=>{if(!document.hidden)kmStray()},20000);setTimeout(()=>{repTick(0);kmStray()},4000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{repTick(0);kmStray()},1500)});
/* Fundtiere warten nicht ewig: nach 30 bis 60 Minuten (echte Zeit) laufen sie wieder weg */
function kmStrayGo(){try{const s=G&&G.stray;if(!s||!G.pl||(G.intro!=null&&G.intro<3))return;const now=Date.now();
 if(!s.at){s.at=now;s.gx=now+(30+Math.random()*30)*60000;save();return}
 if(now<s.gx||D&&D.k==='stray')return;const nm=s.name||'Das Tier ohne Halsband';G.stray=null;STRAY=null;G.stt=now+kmGap();save();
 toast(`${nm} hat zu lange gewartet und ist weggelaufen. Vielleicht kommt bald ein anderes Tier.`)}catch(e){}}
{const _kmS=kmStray;kmStray=function(){kmStrayGo();_kmS();const s=G&&G.stray;if(s&&!s.at){s.at=Date.now();s.gx=s.at+(30+Math.random()*30)*60000}}}
{const _dsKM=DLG.stray;DLG.stray=()=>{const h=_dsKM(),s=G.stray;if(!h||!s||!s.gx)return h;const m=Math.max(1,Math.round((s.gx-Date.now())/60000));
 return h+`<p class="mut" style="${m<=10?'color:#c8462c':''}">${m<=10?'Wird unruhig: läuft in '+m+' Min. weg.':'Wartet noch etwa '+m+' Min., dann läuft es weg.'}</p>`}}
