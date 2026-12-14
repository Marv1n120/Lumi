/* ---------- Laptop im Büro: Futter bestellen (immer), Werbung schalten (ab Stufe 5, teuer) ----------
Bestellung: G.ord=[{n,t}] kommt nach ORDMIN Minuten an. Werbung: G.ad={k,end}, eine Aktion zur Zeit.
Wirkung: sofort Ansehen, eine Familie kommt gleich, solange die Aktion läuft mehr und öfter Familien (maxReq, rqGap). */
const ORD=[['s',30,60,'Großpackung'],['m',80,140,'Vorratskiste'],['l',200,300,'Palette']];const ORDMIN=2;
const ADS={zeit:{n:'Zeitungsanzeige',lv:5,p:250,ans:60,min:20,x:1,g:.5,d:'Eine Anzeige in der Dorfzeitung.'},
plak:{n:'Plakate im Ort',lv:6,p:500,ans:120,min:40,x:1,g:.4,d:'Bunte Plakate an jeder Ecke.'},
radio:{n:'Radiowerbung',lv:7,p:900,ans:220,min:60,x:2,g:.3,d:'Ein Spot im Lokalradio, alle hören zu.'}};
const ADLV=5;
const adNow=()=>G.ad&&G.ad.end>Date.now()?G.ad:null;
function adX(){const a=adNow();return a?ADS[a.k].x:0}
function adG(){const a=adNow();return a?ADS[a.k].g:1}
const minL=ms=>Math.max(1,Math.ceil(ms/60000));
DLG.laptop=()=>{const L=lv(G.ans),ord=G.ord||[],a=adNow(),now=Date.now();
const o=ORD.map(([k,n,p,t])=>`<button class="px" data-a="lord" data-v="${k}"${G.taler<p?' disabled':''}>${t}: ${n} Futter <small>${p} Taler${G.taler<p?' · fehlen '+(p-G.taler):''}</small></button>`).join('');
const pend=ord.length?`<p class="mut">Unterwegs: ${ord.map(q=>`${q.n} Futter, in ${minL(q.t-now)} Min.`).join(' · ')}</p>`:'';
let w;if(L<ADLV)w=`<p class="msg">Werbung schalten kannst du ab Stufe ${ADLV}. Vermittle Tiere und hilf bei der Nachtwache, dann steigt dein Ansehen.</p>`;
else w=(a?`<p class="msg">Läuft gerade: <b>${ADS[a.k].n}</b>, noch ${minL(a.end-now)} Min. Es kommen mehr Familien.</p>`:'')+`<div class="btns col">${Object.entries(ADS).map(([k,d])=>{const lk=L<d.lv,poor=G.taler<d.p;return`<button class="px" data-a="lad" data-v="${k}"${lk||poor||a?' disabled':''}>${d.n} <small>${lk?'ab Stufe '+d.lv:`${d.p} Taler${poor?' · fehlen '+(d.p-G.taler):''}`}</small><br><small>${d.d} +${d.ans} Ansehen, ${d.min} Min. lang ${d.x>1?'viel ':''}mehr Familien</small></button>`}).join('')}</div>`;
return`<h2>Laptop</h2>${D&&D.msg?`<p class="msg">${D.msg}</p>`:''}<h3>Futter bestellen</h3><p class="mut">Im Großen ist Futter günstiger als im Vorrat (dort 10 Futter für 25 Taler). Die Lieferung kommt nach ${ORDMIN} Minuten.</p><div class="btns col">${o}</div>${pend}
<h3>Werbung schalten</h3>${w}<div class="btns"><button class="px alt" data-a="album">Tieralbum</button></div>`};
H.laptop=()=>openD('laptop');
H.lord=k=>{const q=ORD.find(x=>x[0]===k);if(!q||G.taler<q[2])return;G.taler-=q[2];(G.ord=G.ord||[]).push({n:q[1],t:Date.now()+ORDMIN*60000});save();hud();D.msg=`Bestellt: ${q[1]} Futter. Die Lieferung kommt in ${ORDMIN} Minuten.`;renderD()};
H.lad=k=>{const d=ADS[k];if(!d||adNow()||lv(G.ans)<d.lv||G.taler<d.p)return;G.taler-=d.p;G.ad={k,end:Date.now()+d.min*60000};const o=lv(G.ans);G.ans+=d.ans;repAdd(5);
if(G.req.length<maxReq()){G.req.push(newReq());if(typeof mkVis==='function')mkVis()}G.rqt=Date.now()+rqGap();save();hud();lvlCheck(o);D.msg=`${d.n} läuft. Eine Familie ist schon unterwegs.`;renderD()};
function ordTick(){const now=Date.now(),ord=G.ord||[];if(!ord.length)return;const ok=ord.filter(q=>q.t<=now);if(!ok.length)return;const n=ok.reduce((s,q)=>s+q.n,0);G.ord=ord.filter(q=>q.t>now);G.futter+=n;save();hud();toast(`Lieferung ist da: +${n} Futter.`);if(D&&D.k==='laptop')renderD()}
setInterval(ordTick,10000);setTimeout(ordTick,3000);
/* Brief, sobald Werbung möglich ist */
const _lvlCheck7=lvlCheck;lvlCheck=function(o){_lvlCheck7(o);if(o<ADLV&&lv(G.ans)>=ADLV&&!G.adl){G.adl=1;letter({k:'letter',from:'Dorfzeitung',sub:'Werbung für dein Tierheim',txt:`Hallo ${G.pl?G.pl.name:''}, dein Tierheim wird immer bekannter. Auf dem Laptop im Büro kannst du jetzt Werbung schalten. Sie ist nicht billig, bringt dir aber Ansehen und viele neue Familien.`})}};
