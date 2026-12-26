/* ===== Eigene Spieluhr: 1 echte Sekunde = 1 Spielminute, ein Tag = 24 Minuten.
   Läuft nur, während gespielt wird (nicht bei offenem Fenster, nicht in der Nachtwache, nicht im Hintergrund).
   Um 2 Uhr fällt man müde ins Bett, weiter um 6 Uhr. Echte Zeit bleibt für Wartezeiten (Familien, Streuner, Pflege). ===== */
function clk(){if(!G.clk||typeof G.clk.m!=='number')G.clk={m:8*60,d:1};return G.clk}
const gHour=()=>clk().m/60;
const hhmm=m=>{m=Math.floor(m)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function envT(){const e=G&&G.env||{};return e.t&&e.t!=='auto'?e.t:null}
const PHM={morgen:7,tag:12,abend:18,nacht:23};
phase=function(){const t=envT();if(t)return t;const h=gHour();return h>=6&&h<9?'morgen':h>=9&&h<17?'tag':h>=17&&h<21?'abend':'nacht'};
hourNow=function(){const t=envT();return t?PHM[t]:gHour()};
npcClock=function(){const t=envT();if(t)return{morgen:8,tag:12,abend:18.5,nacht:23}[t]||12;return gHour()};
nextMorning=function(){return Date.now()-1};   // altes Echtzeit-Schlafen aus
/* Uhr weiterlaufen lassen */
let clkT=performance.now(),clkPh=null,clkSave=0;
function clkRun(){const now=performance.now(),dt=Math.min(1000,now-clkT);clkT=now;
 if(!G||!G.pl||(G.intro!=null&&G.intro<3)||document.hidden||D||scene==='td'||envT())return;
 const c=clk(),o=c.m;c.m+=dt/1000;if(c.m>=1440){c.m-=1440;c.d++}
 if(c.m>=120&&c.m<360&&!(o>=120&&o<360))clkFaint();
 if(Math.floor(o/60)!==Math.floor(c.m/60))clkHour(Math.floor(c.m/60)%24);
 if(now-clkSave>20000){clkSave=now;save()}}
setInterval(()=>{clkRun();clkShow();const p=phase();if(clkPh&&p!==clkPh){try{hofBg()}catch(e){}if(typeof SPT!=='undefined')SPT.length=0;RB[scene]=null;try{labels()}catch(e){}}clkPh=p},250);
function clkHour(h){if(h===6)toast('Guten Morgen! Es ist 6 Uhr.');else if(h===22)toast('Es ist 22 Uhr. Langsam wird es Zeit fürs Bett.');else if(h===1)toast('Schon 1 Uhr nachts. Um 2 Uhr fallen dir die Augen zu.')}
function clkFaint(){const c=clk();c.m=6*60;c.d++;G.herz=Math.max(0,(G.herz||0)-2);save();
 const f=$('#fade');if(f){f.classList.add('on');setTimeout(()=>f.classList.remove('on'),1200)}
 setTimeout(()=>{try{if(scene!=='zim'&&scene!=='td')enter('zim')}catch(e){}toast('Du bist um 2 Uhr todmüde eingeschlafen und in deinem Bett aufgewacht. Morgen früher ins Bett! (-2 Herzen)')},700)}
/* Schlafen: sofort 6 Uhr am nächsten Spieltag. Familien und Streuner laufen nach echter Zeit, das Schlafen kürzt ihre Wartezeit nicht mehr. */
{const _slU=H.sleep;H.sleep=()=>{if(!slpOk())return;const R=(G.req||[]).map(q=>q.dl);_slU();setTimeout(()=>{(G.req||[]).forEach((q,i)=>{if(R[i]!=null)q.dl=R[i]});const c=clk();if(c.m>=6*60)c.d++;c.m=6*60;G.slp=null;save();try{kmSync&&kmSync()}catch(e){}},900)}}
DLG.bed=()=>{if(!slpOk())return`<h2>Bett</h2><p>Du bist noch nicht müde. Schlafen kannst du ab 17 Uhr. Jetzt ist es ${hhmm(clk().m)} Uhr.</p>`;
 return`<h2>Bett</h2><p>Es ist ${hhmm(clk().m)} Uhr. ${phase()==='nacht'?'Es ist spät.':'Der Abend ist da.'} Willst du schlafen gehen? Du wachst um 6 Uhr am nächsten Morgen auf. Spätestens um 2 Uhr fallen dir die Augen von allein zu.</p><div class="btns"><button class="px grn" data-a="sleep">Schlafen</button></div>`};
/* Geschlossene Läden: sagen, wann sie öffnen */
{const _zuU=DLG.zu;DLG.zu=k=>{const o=OPH[k];if(o&&!/^hm/.test(k)&&o[2])return`<h2>${o[2]}</h2><p>Geschlossen. Geöffnet von ${o[0]} bis ${o[1]} Uhr, jetzt ist es ${hhmm(clk().m)} Uhr.</p><p class="mut">Nicht warten? In deinem Zimmer im Tierheim kannst du ab 17 Uhr schlafen gehen, dann ist es 6 Uhr morgens.</p>`;return _zuU(k)}}

/* ---------- Uhr oben rechts, Stufe/Ziele/Dorf/Wetter hinter "···" ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#clk{position:absolute;right:calc(env(safe-area-inset-right) + 6px);top:calc(env(safe-area-inset-top) + 36px);z-index:3;pointer-events:none;font:inherit;font-size:13px;color:#fbefd2;background:rgba(42,29,21,.78);border:2px solid rgba(201,138,82,.85);padding:2px 8px;text-shadow:0 1px 0 #000;white-space:nowrap}
#clk b{font-size:15px;letter-spacing:.5px;margin-right:6px}#clk.n{border-color:#7d8ab8}
#hx{pointer-events:auto;align-self:flex-start;font:inherit;font-size:13px;line-height:1;color:#fbefd2;background:rgba(43,29,20,.72);border:2px solid rgba(201,138,82,.85);padding:3px 9px;cursor:pointer;position:relative}
#hx i{position:absolute;right:-4px;top:-4px;width:8px;height:8px;border-radius:50%;background:#d9534f;display:none}#hx.dot i{display:block}
#hud.hcol .lvl,#hud.hcol #gp,#hud.hcol #vqp,#hud #wxp{display:none!important}`;document.head.appendChild(st)})();
function hudCol(){return localStorage.getItem('th-hudx')!=='1'}
function clkShow(){const hb=$('#hb'),hd=$('#hud');if(!hb||!hd)return;let e=$('#clk');if(!e){e=document.createElement('div');e.id='clk';hb.parentNode.appendChild(e)}
 const on=G&&G.pl&&!(G.intro!=null&&G.intro<3)&&!hb.hidden;e.hidden=!on;e.style.display=on?'':'none';
 if(on){const t=envT(),w=typeof wxNow==='function'&&typeof WXN!=='undefined'?WXN[wxNow()]:'';const s=`<b>${t?{morgen:'Morgen',tag:'Mittag',abend:'Abend',nacht:'Nacht'}[t]:hhmm(clk().m)}</b>Tag ${clk().d}${w?' · '+w:''}`;if(e.innerHTML!==s)e.innerHTML=s;e.classList.toggle('n',phase()==='nacht')}
 let x=$('#hx');if(!x){x=document.createElement('button');x.id='hx';x.dataset.a='hudx';x.setAttribute('aria-label','Stufe und Ziele zeigen');x.innerHTML='··· Ziele<i></i>';const r=$('#res');r?r.after(x):hd.prepend(x)}
 const intro=G&&G.intro!=null&&G.intro<3,col=hudCol()&&!intro;hd.classList.toggle('hcol',col);x.hidden=intro;x.style.display=intro?'none':'';x.firstChild.textContent=col?'··· Ziele':'Ziele zu';
 const vq=$('#vqp');x.classList.toggle('dot',col&&!!vq&&!vq.hidden&&/braucht|bittet|!/.test(vq.textContent||''))}
H.hudx=()=>{localStorage.setItem('th-hudx',hudCol()?'1':'0');clkShow()};
clkShow();
/* ---------- Hof-Auftrag: solange er läuft, kommt öfter Dreck, und der Text sagt es ---------- */
function chQ(){return(G.mail||[]).some(m=>m.k==='quest'&&!m.done&&m.qk==='chore'&&m.loc===G.loc&&m.p<m.n)}
setInterval(()=>{try{if(!G.pl||(G.intro!=null&&G.intro<3)||!chQ())return;G.chr=G.chr||[];if(G.chr.length)return;const now=Date.now();if(!G.chq)G.chq=now;if(now-G.chq<100000)return;G.chq=now;G.chr.push(...revSpots(1).map(p=>({x:p.x,y:p.y,t:Math.random()<.3?'muell':season()})));save();if(scene==='hof')toast('Vor dem Tierheim liegt wieder etwas zum Aufräumen.')}catch(e){}},10000);
ORG.forEach(q=>{if(q.k==='chore')q.t='Wir küren den schönsten Hof im Ort. Räum 6 Mal vor deinem Tierheim auf: Tipp Laub, Schnee oder Müll an. Liegt gerade nichts da, kommt in ein, zwei Minuten neuer Dreck.'});
setTimeout(()=>(G.mail||[]).forEach(m=>{if(m.k==='quest'&&m.qk==='chore'&&/schönsten Hof/.test(m.t||m.txt||'')){if(m.t)m.t=ORG.find(q=>q.k==='chore').t;if(m.txt)m.txt=ORG.find(q=>q.k==='chore').t}}),1500);
/* ---------- Sicherung: bleibt der Szenenwechsel hängen (Fehler im Wechsel), nach 2 s wieder freigeben ---------- */
let bzT=0;setInterval(()=>{if(typeof busy!=='undefined'&&busy){bzT+=250;if(bzT>2000){busy=0;bzT=0;const f=$('#fade');if(f)f.classList.remove('on');try{if(MAPS2[scene]&&!RB[scene])roomBg(scene);layout();labels();camSnap()}catch(e){}}}else bzT=0},250);
/* ---------- Meldung verdeckt den Spieler nicht: ist er unten im Bild, kommt sie oben ---------- */
(function(){const st=document.createElement('style');st.textContent='#toast.up{bottom:auto;top:calc(env(safe-area-inset-top) + 64px);transform:translate(-50%,-20px)}#toast.up.on{transform:translate(-50%,0)}';document.head.appendChild(st)})();
{const _toU=toast;toast=function(m){try{const t=$('#toast');if(t&&typeof cam!=='undefined'&&typeof P!=='undefined'){const sy=(P.y-cam.y)/CH;t.classList.toggle('up',sy>.58&&!D)}}catch(e){}return _toU(m)}}
setInterval(()=>{try{const t=$('#toast');if(t&&t.classList.contains('on')){const sy=(P.y-cam.y)/CH;t.classList.toggle('up',sy>.58&&!D)}}catch(e){}},300);
