/* ===================================================================================
   NAPF: Futter im Napf wird sichtbar weniger. Katzen und Hunde gehen ab und zu zum Napf
   und fressen (Krümel, Kopf nickt). Ist der Napf leer, füllst du ihn automatisch aus dem
   Vorrat nach (-1 Futter). Füttern im Tier-Dialog macht den Napf ebenfalls voll.
   =================================================================================== */
const NPS=()=>G.np||(G.np={});
const npLv=s=>{const v=NPS()[s];return v==null?.7:v};
function npBowl(s){const L=(typeof FL!=='undefined'&&FL[s])||[];const b=L.find(o=>o.n==='bowl');return b?[b.x,b.y]:(s==='cat'||s==='dog')?[290,153]:null}
function npFill(s,quiet){if(G.futter<1)return false;G.futter-=1;NPS()[s]=1;save();hud();if(!quiet)toast(`Napf aufgefüllt (−1 Futter, noch ${G.futter}).`);return true}
{const _t=think;think=function(a,e){
 if(e.eat===1){e.eat=2;e.st='sit';e.t=3.5+Math.random()*3;const b=npBowl(sceneOf(a,e));if(b)e.flip=e.x>b[0]+7;return}
 if(e.eat===2)e.eat=0;
 if(!isNight()&&(a.sp==='cat'||a.sp==='dog')&&!e.out&&Math.random()<.16){const s=a.sp,b=npBowl(s);if(b&&(npLv(s)>.04||G.futter>0)){e.st='walk';e.eat=1;e.tx=b[0]+7+(Math.random()<.5?-11:11);e.ty=b[1]+7;return}}
 return _t(a,e)}}
{const _u=updAnimals;updAnimals=function(dt){_u(dt);try{G.an.forEach(a=>{const e=ENT[a.id];if(!e||e.eat!==2||e.st!=='sit')return;const s=a.sp;let l=npLv(s);
 if(l<=.02){if(!npFill(s,scene!==s)){e.eat=0;e.t=0;return}l=1}
 NPS()[s]=Math.max(0,l-dt*(a.tr&&a.tr.includes('verfressen')?.05:.035));e.np=(e.np||0)+dt;if(e.np>1.2){e.np=0;save()}})}catch(err){}}}
{const _c=H.care;H.care=v=>{const a=A(D.v),f0=G.futter;const r=_c(v);if(v==='feed'&&a&&G.futter<f0){const s=a.sp;if(s==='cat'||s==='dog')NPS()[s]=1;save()}return r}}
{const _ml=moreList;moreList=function(list){_ml(list);if(scene!=='cat'&&scene!=='dog')return;const b=npBowl(scene);if(!b)return;const l=npLv(scene),[bx,by]=b,now=performance.now();
 list.push({y:by+3,f:()=>{const cx=bx+7,cy=by+3.4;E(X,'#2c4f78',cx,cy,4.6,1.7);
  if(l>.02){const k=.35+.65*l;E(X,'#7a5634',cx,cy-l*.6,4.3*k,1.3+l*.6);E(X,'#a07a52',cx,cy-l*1.1,3.8*k,1+l*.6);
   const n=Math.round(2+l*7);for(let i=0;i<n;i++){const ax=cx-3.2*k+((i*37)%7)/7*6.4*k,ay=cy-l*1.2+((i*13)%5)/5*1.6-.4;dot(X,i%3?'#c89a64':'#6a4a2c',Math.round(ax),Math.round(ay),1,1)}}}});
 // Fressende Tiere: Krümel und kleines Kopfnicken
 G.an.forEach(a=>{const e=ENT[a.id];if(!e||e.eat!==2||e.st!=='sit'||sceneOf(a,e)!==scene)return;list.push({y:e.y+1,f:()=>{const t=now/180+a.id;if(Math.sin(t)>.3){const d=e.flip?-1:1;dot(X,'#a07a52',Math.round(e.x+d*7+Math.sin(t*3)*2),Math.round(e.y-2-Math.abs(Math.sin(t))*3),1,1)}}})})}}
// Im Tier-Dialog zeigen, wie voll der Napf ist
{const _d=DLG.animal;if(_d)DLG.animal=id=>{const h=_d(id),a=A(id);if(!h||!a||(a.sp!=='cat'&&a.sp!=='dog'))return h;const l=npLv(a.sp),t=l>.66?'voll':l>.33?'halb voll':l>.04?'fast leer':'leer';return h+`<p class="mut">Napf im ${a.sp==='cat'?'Katzen':'Hunde'}zimmer: ${t}. Die Tiere fressen selbst daraus, leere Näpfe füllst du automatisch aus dem Vorrat nach.</p>`}}
