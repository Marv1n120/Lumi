/* ===== Wochenziele: mehr Abwechslung (zwei Wochen keine Wiederholung, keine doppelten),
   dazu Ziele aus Lumi: Trinken, Eiweiß, Training, Hautpflege, Kalorien, Eintragen ===== */
const WKL=[{k:'lwa',n:4,t:'Schaffe in Lumi an 4 Tagen dein Trinkziel',f:'wa'},{k:'lpr',n:3,t:'Schaffe in Lumi an 3 Tagen dein Eiweißziel',f:'pr'},{k:'ltr',n:3,t:'Trainiere an 3 Tagen und trag es in Lumi ein',f:'tr'},
 {k:'lsk',n:4,t:'Trag an 4 Tagen deine Hautpflege in Lumi ein',f:'sk'},{k:'lkc',n:4,t:'Bleib in Lumi an 4 Tagen im Kalorienbereich',f:'kc'},{k:'llg',n:5,t:'Trag an 5 Tagen dein Essen in Lumi ein',f:'lg'}];
WKP.push(...WKL.map(({k,n,t})=>({k,n,t})));
const wkIsL=k=>WKL.some(q=>q.k===k);
/* Hautpflege nur, wenn sie in Lumi schon mal eingetragen wurde (sonst wäre das Ziel nicht zu schaffen) */
{const _wpL=wkPool;wkPool=function(){const P=_wpL();if(!INLUMI)return P.filter(q=>!wkIsL(q.k));const L=lumiDay()||{};G.lsk=G.lsk||!!L.sk;return P.filter(q=>q.k!=='lsk'||G.lsk)}}
wkNow=function(){if(!G.wk||G.wk.id!==wkKey()||new Set(G.wk.g.map(q=>q.k)).size<G.wk.g.length){
  const old=G.wk&&G.wk.id!==wkKey()?G.wk:null,hist=(G.wkh||[]).slice(-1).concat(old?[old.g.map(q=>q.k)]:[]).flat();
  if(old){G.wkh=(G.wkh||[]).concat([old.g.map(q=>q.k)]).slice(-3)}
  const all=wkPool(),sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  let P=all.filter(q=>!hist.includes(q.k));if(P.length<4)P=all.filter(q=>!(old?old.g.map(z=>z.k):[]).includes(q.k));if(P.length<3)P=all;
  const out=[],lum=sh(P.filter(q=>wkIsL(q.k))),game=sh(P.filter(q=>!wkIsL(q.k)));
  if(lum.length)out.push(lum[0]);   // eins aus Lumi, wenn das Spiel in Lumi läuft
  for(const q of game){if(out.length>=3)break;out.push(q)}
  for(const q of lum.slice(1)){if(out.length>=3)break;out.push(q)}
  sh(out);G.wk={id:wkKey(),g:out.map(q=>({k:q.k,n:q.n,t:q.t,p:0,got:0})),all:0,lc:{}};
  if(G.pl&&(G.intro==null||G.intro>=3)&&typeof letter==='function'&&G.mail)letter({k:'letter',from:'Tierschutzverein',sub:'Neue Wochenziele',txt:`Diese Woche schaffst du es bestimmt: ${G.wk.g.map(q=>q.t).join(', ')}. Für jedes Ziel gibt es ${WKR.t} Taler und ${WKR.box} Lumi-Boxen, für alle drei zusammen noch eine Krone für ein Tier deiner Wahl.`});save()}
 return G.wk};
/* Lumi-Tage zählen: jeder geschaffte Wert einmal pro Tag */
function wkLumi(){try{if(!INLUMI||!G.pl||(G.intro!=null&&G.intro<3))return;const L=lumiDay();if(!L)return;const w=wkNow();w.lc=w.lc||{};let ch=0;
 WKL.forEach(q=>{if(!L[q.f])return;const id=q.k+':'+L.d;if(w.lc[id])return;if(!w.g.some(z=>z.k===q.k))return;w.lc[id]=1;wkProg(q.k,1);ch=1});if(L.sk&&!G.lsk){G.lsk=true;ch=1}if(ch)save()}catch(e){}}
{const _psL=postSync;postSync=function(){_psL();wkLumi()}}
setTimeout(wkLumi,2500);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(wkLumi,800)});
/* Hinweis in der Zielliste: woher die Lumi-Ziele kommen */
{const _whL=wkHtml;wkHtml=function(){const h=_whL();return G.wk&&G.wk.g.some(q=>wkIsL(q.k))?h.replace('</p><div class="alist">',' Ziele mit „Lumi“ zählen deinen echten Tag in der Lumi-App, jeder Tag einmal.</p><div class="alist">'):h}}
