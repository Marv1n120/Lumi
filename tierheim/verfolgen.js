/* ===================================================================================
   AUFGABE VERFOLGEN: In den Zielen bei jeder Aufgabe "Zeigen". Dann zeigt ein goldener Pfeil,
   wo die Person gerade ist: über ihr, am Bildschirmrand, oder am Ausgang, der dorthin führt
   (Weg über mehrere Orte per Breitensuche über die Ausgänge). Oben eine Leiste mit Namen und Ort.
   =================================================================================== */
const TRKN={hof:'am Tierheim',ort:'im Dorf',flur:'im Flur',cat:'im Katzenzimmer',dog:'im Hundezimmer',buero:'im Büro',kirche:'in der Kirche',wiese:'auf der Wiese',wald:'im Wald',strand:'am Strand',stadt:'in der Stadt',kueste:'an der Küste'};
function trkName(p){return(WPL[p]&&WPL[p].n)||(typeof VN!=='undefined'&&VN[p]&&VN[p].n)||(typeof KQP!=='undefined'&&KQP[p]&&KQP[p].n)||p}
function trkWhere(p){
 if(WPL[p]){const o=WPL[p];let ok=true;try{ok=!o.when||o.when()}catch(e){}return ok?{sc:o.sc,x:o.x,y:o.y-14}:{txt:'ist gerade nicht da (später wiederkommen)'}}
 try{if(typeof KNPC!=='undefined'&&KNPC[p]){if(!knHere(p))return{txt:'ist gerade nicht da (später wiederkommen)'};const[x,y]=knPos(p);return{sc:KNPC[p].sc,x,y:y-30}}}catch(e){}
 try{if(typeof NSCH!=='undefined'&&NSCH[p]){const s=npcState(p);if(!s)return null;if(!s.sc)return{txt:s.txt?('ist gerade '+s.txt.replace(/^ist /,'')):'ist gerade unterwegs'};const pos=s.pos||(MAPS2[s.sc]?[MAPS2[s.sc].w/2,MAPS2[s.sc].h/2]:[0,0]);return{sc:s.sc,x:pos[0],y:pos[1]-14,txt:s.txt}}}catch(e){}
 try{const o=Object.keys(MAPS2);for(const s of o){const L=objs(s)||[];const q=L.find(z=>z.v===p&&z.lp);if(q)return{sc:s,x:q.lp[0],y:q.lp[1]}}}catch(e){}
 return null}
function trkRoute(from,to){if(from===to)return null;const prev={[from]:null},Q=[from];while(Q.length){const s=Q.shift();let L=[];try{L=objs(s)||[]}catch(e){}for(const o of L){if(o.a!=='enter'||!MAPS2[o.v]||o.v in prev)continue;prev[o.v]={s,o};if(o.v===to){let c=to,first=null;while(prev[c]){first=prev[c];c=prev[c].s}return first&&first.o}Q.push(o.v)}}return null}
function trkQuests(){const L=[];
 try{const S=vqS();S.o.forEach(id=>{const q=VQI[id];if(q)L.push({t:q.t,p:q.w})});Object.keys(S.a).forEach(id=>{const q=VQI[id],st=vqStep(id);if(q)L.push({t:q.t,p:(st&&st.w)||q.w})})}catch(e){}
 try{Object.keys(KC).forEach(c=>{const s=kcCur(c);if(s&&s.p)L.push({t:KC[c].n,p:s.p})})}catch(e){}
 try{const v=VB();if(!vbBusOk())L.push({t:'Linie 7',p:v.bus>=2&&v.bus<4?'finn':'ole'});if(!vbBahnOk())L.push({t:'Die alte Linde',p:'doris'})}catch(e){}
 return L.filter(q=>q.p&&(WPL[q.p]||(typeof VN!=='undefined'&&VN[q.p])||(typeof NSCH!=='undefined'&&NSCH[q.p])||(typeof KNPC!=='undefined'&&KNPC[q.p])))}
function trkHtml(){const L=trkQuests();if(!L.length)return'';const cur=G.trk&&G.trk.p;return`<h2 style="margin-top:12px">Wo finde ich wen?</h2><p class="mut">Tippe auf „Zeigen“, dann führt dich ein goldener Pfeil hin.</p><div class="alist">${L.map(q=>`<div class="arow"><span><b>${esc(q.t)}</b><br><span class="mut">${esc(trkName(q.p))}</span></span>${cur===q.p?`<button class="px alt sm" data-a="trk" data-v="">Aus</button>`:`<button class="px grn sm" data-a="trk" data-v="${esc(q.p)}|${esc(q.t)}">Zeigen</button>`}</div>`).join('')}</div>`}
{const _g=DLG.goals;DLG.goals=()=>{const h=_g();const i=h.indexOf('<h2 style="margin-top:12px">');return i<0?h+trkHtml():h.slice(0,i)+trkHtml()+h.slice(i)}}
if(DLG.vql){const _v=DLG.vql;DLG.vql=()=>_v()+trkHtml()}
H.trk=v=>{if(!v){G.trk=null;save();renderD();trkBar();return}const[p,t]=String(v).split('|');G.trk={p,t};save();closeD();trkBar();toast(`Der goldene Pfeil zeigt dir, wo ${trkName(p)} ist.`)};
H.trkx=()=>{G.trk=null;save();trkBar()};
function trkBar(){let e=document.getElementById('trkb');if(!G||!G.trk){if(e)e.remove();return}if(!e){e=document.createElement('button');e.id='trkb';e.dataset.a='trkx';const st=document.getElementById('stage')||document.body;st.appendChild(e)}
 const w=trkWhere(G.trk.p);const nm=trkName(G.trk.p);e.innerHTML=`<b>${esc(nm)}</b> ${esc(w?(w.sc?(w.sc===scene?'ist hier':(TRKN[w.sc]||(w.sc.startsWith('hm')?'zu Hause':w.sc.startsWith('in_')?'im Laden':'woanders'))):w.txt||''):'')}<i>×</i>`}
{const st=document.createElement('style');st.textContent='#trkb{position:absolute;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 44px);z-index:30;background:rgba(42,29,21,.88);color:#f4e3c1;border:2px solid #e8c86a;border-radius:6px;font:12px/1.3 monospace;padding:4px 8px;max-width:70vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#trkb b{color:#f2c94c}#trkb i{font-style:normal;margin-left:8px;opacity:.7}';document.head.appendChild(st)}
setInterval(()=>{try{if(typeof G!=='undefined'&&G)trkBar()}catch(e){}},1000);
function trkArrow(x,y,dn,now){const b=Math.sin(now/180)*2;X.save();X.translate(Math.round(x),Math.round(y+b));X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.moveTo(-5,-8);X.lineTo(5,-8);X.lineTo(0,1);X.fill();X.fillStyle='#f2c94c';X.beginPath();X.moveTo(-5,-9);X.lineTo(5,-9);X.lineTo(0,0);X.closePath();X.fill();X.fillStyle='#fff3c0';X.fillRect(-3,-8,2,2);X.strokeStyle='#8a5a14';X.lineWidth=1;X.stroke();X.restore()}
function trkEdge(tx,ty,now){const cx=cam.x+CW/2,cy=cam.y+CH/2,dx=tx-cx,dy=ty-cy,m=12,hw=CW/2-m,hh=CH/2-m,k=Math.min(hw/Math.abs(dx||1e-6),hh/Math.abs(dy||1e-6));const ex=cx+dx*k,ey=cy+dy*k,a=Math.atan2(dy,dx),p=1+Math.sin(now/200)*.15;
 X.save();X.translate(Math.round(ex),Math.round(ey));X.rotate(a);X.scale(p,p);X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.moveTo(8,1);X.lineTo(-5,-6);X.lineTo(-5,8);X.fill();X.fillStyle='#f2c94c';X.beginPath();X.moveTo(8,0);X.lineTo(-5,-7);X.lineTo(-5,7);X.closePath();X.fill();X.strokeStyle='#8a5a14';X.stroke();X.restore()}
{const _ml=moreList;moreList=function(list){_ml(list);if(typeof G==='undefined'||!G||!G.trk||scene==='td')return;const w=trkWhere(G.trk.p);if(!w||!w.sc)return;let tx,ty;
 if(w.sc===scene){tx=w.x;ty=w.y}else{const o=trkRoute(scene,w.sc);if(!o)return;const p=o.lp||o.ap||(o.rc?[(o.rc[0]+o.rc[2])/2,o.rc[1]]:null);if(!p)return;tx=p[0];ty=p[1]-4}
 const now=performance.now();list.push({y:1e6,f:()=>{const on=tx>cam.x+6&&tx<cam.x+CW-6&&ty>cam.y+10&&ty<cam.y+CH-6;if(on)trkArrow(tx,ty-6,1,now);else trkEdge(tx,ty,now)}})}}
{const _e=enter;enter=function(...a){const r=_e.apply(this,a);try{trkBar()}catch(e){}return r}}
