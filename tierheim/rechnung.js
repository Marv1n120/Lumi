/* ===== Rechnungen deutlich sichtbar: Frist 2 Tage, Briefkasten und Leiste rot, jeder Tag Verzug kostet mehr ===== */
const BDAY_MS=864e5,BFRIST=2;
{const _lt=letter;letter=function(m){if(m&&m.k==='bill'){m.due=Date.now()+BFRIST*BDAY_MS;m.base=m.amt;m.txt=String(m.txt).replace('Zahlbar innerhalb von drei Tagen.','Zahlbar innerhalb von zwei Tagen. Danach kommen Mahngebühren dazu, jeden Tag ein bisschen mehr.')}return _lt(m)}}
const billsOpen=()=>(G.mail||[]).filter(m=>m.k==='bill'&&!m.done&&m.loc===G.loc).sort((a,b)=>a.due-b.due);
function billLeft(m){const d=m.due-Date.now();if(d<=0){const n=Math.floor(-d/BDAY_MS);return{late:1,t:n<1?'überfällig':`seit ${n} Tag${n===1?'':'en'} überfällig`}}
 const h=Math.ceil(d/36e5);if(h<=24)return{soon:1,t:`noch ${h} Std.`};const dd=Math.floor(h/24),r=h%24;return{t:`noch ${dd} Tag${dd===1?'':'e'}${r?` ${r} Std.`:''}`}}
const billFee=m=>Math.max(5,Math.round((m.base||m.amt)*.15));
/* jeder volle Tag nach der ersten Mahnung: weitere Gebühr, höchstens 4-mal */
function billTick(){if(!G||!G.pl||(G.intro!=null&&G.intro<3))return;const now=Date.now();let ch=0;
 (G.mail||[]).forEach(m=>{if(m.k!=='bill'||m.done||m.loc!==G.loc||!m.warn)return;if(!m.base)m.base=Math.max(1,m.amt-15);const st=Math.min(4,Math.floor((now-m.due)/BDAY_MS));m.st=m.st||0;
  while(m.st<st){m.st++;const f=billFee(m);m.amt+=f;m.read=0;m.sub=(m.st>=4?'Letzte Mahnung: ':(m.st+1)+'. Mahnung: ')+m.sub.replace(/^(Rechnung|Mahnung|\d\. Mahnung|Letzte Mahnung): /,'');
   m.txt=`Deine Rechnung ist seit ${m.st} Tag${m.st===1?'':'en'} überfällig. Es sind ${f} Taler Mahngebühr dazugekommen, jetzt ${m.amt} Taler. ${m.st>=4?'Mehr wird es nicht, aber bitte bezahl bald.':'Jeden weiteren Tag wird es teurer.'}`;
   if(m.st>=2){const o=lv(G.ans);G.ans=Math.max(lvB(o),G.ans-10)}ch=1;toast(`Mahnung: ${m.from} will jetzt ${m.amt} Taler.`)}});
 if(ch)save();billUI()}
{const _pt=postTick;postTick=function(){const r=_pt.apply(this,arguments);billTick();return r}}
/* Post-Liste: offene Rechnungen rot, mit Frist */
{const _m=DLG.mail;DLG.mail=()=>{let h=_m();billsOpen().forEach(m=>{const L=billLeft(m);h=h.replace(`<button class="arow" data-a="lread" data-v="${m.id}">`,`<button class="arow bill${L.late?' late':''}" data-a="lread" data-v="${m.id}"><span class="bdg">${esc(L.t)}</span>`)});
 const B=billsOpen();if(B.length){const s=B.reduce((a,m)=>a+m.amt,0);h=h.replace('<h2>Post</h2>',`<h2>Post</h2><p class="billsum">${B.length===1?'Eine Rechnung ist':B.length+' Rechnungen sind'} offen: ${s} Taler. Bezahl rechtzeitig, sonst wird es teurer.</p>`)}return h}}
{const _l=DLG.letter;DLG.letter=id=>{let h=_l(id);const m=G.mail.find(q=>String(q.id)===String(id));if(!m||m.k!=='bill'||m.done)return h;const L=billLeft(m);
 return h.replace(/<p class="mut">Fällig bis [^<]*<\/p>/,`<p class="billsum">${L.late?(m.st>=4?'Überfällig. Die Gebühr steigt nicht weiter, aber bitte bezahl bald.':`Überfällig. Jeden Tag kommen ${billFee(m)} Taler Mahngebühr dazu.`):`Zahlbar ${esc(L.t)}. Danach kommen jeden Tag ${billFee(m)} Taler Mahngebühr dazu.`}</p>`)}}
/* rote Anzeige oben und am Briefkasten */
function billUI(){try{const hd=$('#hud');if(!hd)return;let e=$('#billp');const B=G&&G.pl?billsOpen():[];if(!B.length){if(e)e.hidden=true;return}
 if(!e){e=document.createElement('button');e.id='billp';e.dataset.a='billgo';const r=$('#res');(r&&r.parentNode===hd?r:hd.firstChild).after(e)}e.hidden=false;
 const m=B[0],L=billLeft(m);e.className=L.late||L.soon?'late':'';e.textContent=`${B.length>1?B.length+' Rechnungen':'Rechnung'}: ${B.reduce((a,q)=>a+q.amt,0)} Taler · ${L.late?'überfällig':L.t}`}catch(x){}}
H.billgo=()=>{if(D)closeD();openD('mail','')};
{const _lb=labels;labels=function(){_lb();try{if(scene!=='hof'||!billsOpen().length)return;$('#ui').querySelectorAll('.lbl').forEach(b=>{if(/^Post/.test(b.textContent))b.classList.add('billlbl')})}catch(x){}}}
{const _pay=H.lpay;H.lpay=v=>{_pay(v);billUI();try{labels()}catch(x){}}}
/* roter Wimpel am Briefkasten */
{const _ml=moreList;moreList=function(list){_ml(list);if(scene!=='hof'||!G||!G.pl||!billsOpen().length)return;const o=objs('hof').find(q=>q.lab&&/^Post/.test(q.lab));if(!o)return;const[x,y]=[o.lp[0],o.lp[1]+8],b=Math.sin(performance.now()/180)*1.5;
 list.push({y:9997,f:()=>{Rr(X,'#3a2414',x+6,y-4+b,1,12);Pg(X,'#d8402c',[x+7,y-4+b,x+15,y-1+b,x+7,y+2+b]);Rr(X,'#ff7a5a',x+7,y-3+b,3,1)}})}}
{const st=document.createElement('style');st.textContent=`#billp{max-width:58vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:#c8402c;color:#fff7ec;border:2px solid #6b1e14;font:inherit;font-size:12px;padding:2px 8px;margin-left:6px;cursor:pointer}#billp.late{animation:bpu 1s infinite}@keyframes bpu{50%{background:#e8604a}}
.arow.bill{background:rgba(200,64,44,.12);border-color:#c8402c}.arow.bill.late{background:rgba(200,64,44,.25)}.arow .bdg{order:5;margin-left:auto;white-space:nowrap;font-size:12px;color:#fff;background:#c8402c;padding:1px 6px;border:1px solid #6b1e14}
.billsum{background:rgba(200,64,44,.14);border:1px solid #c8402c;color:#7a2416;padding:6px 8px;margin:6px 0}.lbl.billlbl{background:#c8402c!important;color:#fff!important;border-color:#6b1e14!important;animation:bpu 1s infinite}`;document.head.appendChild(st)}
setInterval(()=>{try{billTick()}catch(x){}},30000);setTimeout(billUI,1500);
