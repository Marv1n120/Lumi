/* ===== Spielstände: mehrere Spiele nebeneinander, neues Spiel anfangen ===== */
/* Das laufende Spiel liegt wie bisher unter SAVE, die anderen unter lumi-th-slot-<id>. Übersicht in lumi-th-slots. */
const SLK='lumi-th-slots',SLMAX=5;
function slIdx(){let o=null;try{o=JSON.parse(localStorage.getItem(SLK)||'null')}catch(e){}if(!o||!o.list||!o.list.length){o={cur:'s1',list:[{id:'s1',t:Date.now()}]};try{localStorage.setItem(SLK,JSON.stringify(o))}catch(e){}}return o}
function slPut(o){try{localStorage.setItem(SLK,JSON.stringify(o))}catch(e){}}
function slInfo(g){g=g||{};return{n:g.thn||'Tierheim ohne Namen',p:g.pl&&g.pl.name||'',tl:g.taler||0,an:(g.an||[]).length,lv:typeof lv==="function"?lv(g.ans||0):1}}
function slRead(id){try{return JSON.parse(localStorage.getItem('lumi-th-slot-'+id)||'null')}catch(e){return null}}
/* Beim Wechseln darf das alte Spiel beim Neuladen nicht mehr gespeichert werden */
const _saveSL=save;save=function(){if(window.__slSw)return;const o=slIdx(),s=o.list.find(q=>q.id===o.cur);if(s){s.t=Date.now();slPut(o)}return _saveSL()};
function slSwitch(fn){save();const o=slIdx();try{localStorage.setItem('lumi-th-slot-'+o.cur,JSON.stringify(G))}catch(e){toast('Kein Platz mehr für einen weiteren Spielstand.');return}
 window.__slSw=1;try{fn(o)}catch(e){window.__slSw=0;toast('Das ging nicht: '+(e.message||e));return}slPut(o);location.reload()}
const fmD=t=>{if(!t)return'';const d=new Date(t),h=new Date();return d.toDateString()===h.toDateString()?'heute '+d.toTimeString().slice(0,5):d.toLocaleDateString('de-DE',{day:'numeric',month:'numeric',year:'2-digit'})};
DLG.slots=()=>{const o=slIdx(),ask=D&&D.slDel;
 const rows=o.list.map((s,i)=>{const cur=s.id===o.cur,g=cur?G:slRead(s.id),f=slInfo(g);
  return`<div class="arow"><span><b>${esc(f.n)}</b>${cur?' <span style="color:#3d7a3a;font-size:12px">(läuft gerade)</span>':''}<br><span class="mut">${f.p?esc(f.p)+', ':''}Stufe ${f.lv}, ${f.an} ${f.an===1?'Tier':'Tiere'}, ${f.tl} Taler${s.t?', zuletzt '+fmD(s.t):''}</span></span>
   ${cur?'':ask===s.id?`<span class="btns"><button class="px red sm" data-a="sldel2" data-v="${s.id}">Wirklich löschen</button><button class="px alt sm" data-a="sldel0">Nein</button></span>`:`<span class="btns"><button class="px grn sm" data-a="slload" data-v="${s.id}">Spielen</button><button class="px alt sm" data-a="sldel" data-v="${s.id}">Löschen</button></span>`}</div>`}).join('');
 return`<h2>Spielstände</h2><p class="mut">Jedes Spiel hat sein eigenes Tierheim, eigene Tiere und eigenes Geld. Beim Wechseln wird das laufende Spiel gespeichert.</p><div class="alist">${rows}</div>
 <div class="btns col">${o.list.length<SLMAX?'<button class="px" data-a="slnew">Neues Spiel anfangen</button>':`<p class="mut">Höchstens ${SLMAX} Spielstände. Lösche einen, um ein neues Spiel anzufangen.</p>`}<button class="px alt" data-a="reset0">Dieses Spiel von vorn beginnen</button><button class="px alt" data-a="dclose">Zurück</button></div>`};
H.slots=()=>openD('slots',0);
H.slload=id=>slSwitch(o=>{const g=localStorage.getItem('lumi-th-slot-'+id);if(!g)throw new Error('Spielstand nicht gefunden');localStorage.setItem(SAVE,g);localStorage.removeItem('lumi-th-slot-'+id);o.cur=id});
H.slnew=()=>{if(slIdx().list.length>=SLMAX)return;openD('slnew',0)};
DLG.slnew=()=>`<h2>Neues Spiel anfangen?</h2><p>Du fängst mit einem leeren Tierheim und dem Brief deiner Tante neu an.</p><p class="mut">Dein jetziges Spiel bleibt gespeichert. Du findest es unter Menü › Spielstände und kannst jederzeit zurückwechseln.</p><div class="btns"><button class="px grn" data-a="slnew2">Ja, neues Spiel</button><button class="px alt" data-a="slots">Abbrechen</button></div>`;
H.slnew2=()=>slSwitch(o=>{let n=1;while(o.list.some(s=>s.id==='s'+n))n++;const id='s'+n;o.list.push({id,t:Date.now()});o.cur=id;localStorage.setItem(SAVE,JSON.stringify(fresh()))});
H.sldel=id=>{D.slDel=id;renderD()};H.sldel0=()=>{D.slDel=null;renderD()};
H.sldel2=id=>{const o=slIdx();if(id===o.cur)return;o.list=o.list.filter(s=>s.id!==id);try{localStorage.removeItem('lumi-th-slot-'+id)}catch(e){}slPut(o);D.slDel=null;toast('Spielstand gelöscht.');renderD()};
/* Im Menü ganz oben */
{const _mSL=DLG.menu;DLG.menu=v=>{const h=_mSL(v);const b='<button class="px" data-a="slots">Spielstände</button>';return h.includes('data-a="char">')?h.replace('<button class="px" data-a="char">',b+'<button class="px" data-a="char">'):h.replace('<div class="btns col">','<div class="btns col">'+b)}}
/* "Dieses Spiel von vorn beginnen": deutlicher Text */
{const _rSL=DLG.reset;DLG.reset=v=>_rSL(v).replace('Alle Tiere, Taler und Gebäude dieser Vorschau werden gelöscht.','Alle Tiere, Taler und Gebäude dieses Spielstands werden gelöscht. Deine anderen Spielstände bleiben. Willst du lieber zusätzlich neu anfangen, nimm „Neues Spiel anfangen“ unter Spielstände.')}
slIdx();
