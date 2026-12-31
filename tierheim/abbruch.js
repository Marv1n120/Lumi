/* ===================================================================================
   AUFGABEN ABBRECHEN und FAMILIEN WEGSCHICKEN
   - In den Zielen hat jede laufende Aufgabe "Abbrechen".
     Große Aufgaben (Questketten, Dorfaufgaben, Linie 7, Alte Linde, Lindenbahn) beginnen später neu.
     Wochenziele sind nach dem Abbrechen für diese Woche weg.
   - An der Pinnwand und im Gespräch mit einer Familie: "Wegschicken", dann kommt bald jemand Neues.
   =================================================================================== */
function abList(){const L=[];
 try{const S=vqS();Object.keys(S.a).forEach(id=>{const q=VQI[id];if(q)L.push({k:'vq|'+id,n:q.t,s:VN[q.w]?VN[q.w].n:'Dorf',neu:1})})}catch(e){}
 try{Object.keys(KC).forEach(c=>{if(kcS(c)>0&&kcCur(c))L.push({k:'kc|'+c,n:KC[c].n,s:'Questkette',neu:1})})}catch(e){}
 try{const v=VB();if(!vbBusOk()&&v.bus>0)L.push({k:'vb|bus',n:'Linie 7',s:'Bus zum Strand',neu:1});if(!vbBahnOk()&&v.bahn>0)L.push({k:'vb|bahn',n:'Die alte Linde',s:'Bahn zur Stadt',neu:1});}catch(e){}
 try{const w=wkNow();w.g.forEach((q,i)=>{if(!q.got&&q.p<q.n&&!q.ab)L.push({k:'wk|'+i,n:q.t,s:'Wochenziel',neu:0})})}catch(e){}
 return L}
function abHtml(){const L=abList();if(!L.length)return'';return`<h2 style="margin-top:12px">Laufende Aufgaben</h2><p class="mut">Abgebrochene Aufgaben kannst du später noch einmal machen. Wochenziele sind dann für diese Woche weg.</p><div class="alist">${L.map(q=>`<div class="arow"><span><b>${esc(q.n)}</b><br><span class="mut">${esc(q.s)}</span></span>${D.abq===q.k?`<button class="px red sm" data-a="abq" data-v="${esc(q.k)}">Wirklich?</button>`:`<button class="px alt sm" data-a="abq" data-v="${esc(q.k)}">Abbrechen</button>`}</div>`).join('')}</div>`}
{const _g=DLG.goals;DLG.goals=()=>_g()+abHtml()}
H.abq=k=>{const[t,id]=String(k).split('|');const q=abList().find(x=>x.k===k);if(!q)return;
 if(D.abq!==k){D.abq=k;renderD();return}D.abq=null;
 if(t==='vq'){const S=vqS();delete S.a[id];delete S.m[id];S.nx=Math.min(S.nx||0,Date.now()+10*60000)}
 else if(t==='kc'){G.kc[id]=0}
 else if(t==='vb'){const v=VB();if(id==='bus'){v.bus=0;delete v.bc;delete v.ch;delete v.fm;delete v.bd;delete v.rs}else if(id==='bahn'){if(v.bahn>=3){toast('Die Bienen sind schon umgezogen. Die Geschichte beginnt bei Doris neu.')}v.bahn=0;delete v.tb}try{vbSet()}catch(e){}}
 else if(t==='wk'){const w=wkNow(),g=w.g[Number(id)];if(g){g.ab=1;w.g.splice(Number(id),1)}}
 save();hud();try{labels()}catch(e){}try{vqPill()}catch(e){}renderD();toast('Aufgabe abgebrochen.')};
/* Familien wegschicken */
function rqSend(i){const q=G.req[i];if(!q)return;G.req.splice(i,1);G.rqt=Math.min(G.rqt||Infinity,Date.now()+45000);try{mkVis()}catch(e){}save();hud();toast(`${q.who} verabschiedet sich freundlich. Bald kommt jemand Neues.`)}
{const _r=DLG.req;DLG.req=i=>{const h=_r(i);if(!h)return h;return h+`<div class="btns" style="margin-top:8px"><button class="px ${D.rqs===i?'red':'alt'}" data-a="rqsend" data-v="${i}">${D.rqs===i?'Wirklich wegschicken?':'Wegschicken'}</button></div><p class="mut">Hast du gerade kein passendes Tier? Dann schick die Familie freundlich weg, damit neue kommen.</p>`}}
H.rqsend=v=>{const i=Number(v);if(!G.req[i])return;if(D.rqs!==i){D.rqs=i;renderD();return}D.rqs=null;rqSend(i);closeD();try{if(G.req.length)openD('board')}catch(e){}};
