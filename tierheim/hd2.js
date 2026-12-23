/* ===== Grafik-Stufe 3: Figuren mit vier Richtungen, Laufzyklus, Kontur (nur mit "Neuer Grafik") ===== */
const CHC={};
function chrSprite(sp,dir,f){
 const W=sp.W,Hh=sp.H,cx=sp.cx,oy=sp.bl-25,kid=!!sp.kid,c=cv(W,Hh),x=c.getContext('2d');
 const R=(col,a,b,w,h)=>{if(w<=0||h<=0)return;x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
 const sk=sp.sk,hc=sp.hc,tc=sp.tc,pc=sp.pc,sh=sp.shoe||'#4a3428',top=sp.top||'shirt',hs=sp.hs||'kurz';
 const skD=shade(sk,-.16),hcL=shade(hc,.28),hcD=shade(hc,-.22),tcL=shade(tc,.16),tcD=shade(tc,-.2),pcD=shade(pc,-.22),pcL=shade(pc,.12);
 const step=f===1||f===3,bob=(f===2||f===4)?1:0;
 // senkrechte Maße
 const HT=oy+(kid?5:1)-bob,T=oy+(kid?14:10)-bob,LT=oy+(kid?18:17)-bob,LB=oy+22;
 const dress=top==='kleid',latz=top==='latz',hood=top==='hoodie';
 const legC=dress?sk:pc,legD=dress?skD:pcD;
 const shoe=(a,b,w,side)=>{R(sh,a,b,w,2);R(shade(sh,.25),a,b,side?2:1,1)};
 if(dir==='d'||dir==='u'){
  const up=dir==='u';
  // Haare hinten (lang, Zöpfe von hinten)
  if(hs==='lang')R(hcD,cx-5,HT+3,10,up?10:9);
  // Beine
  const lL=f===1?1:0,lR=f===3?1:0;
  R(legC,cx-3,LT,3,LB-LT+1-lL);R(legD,cx-1,LT,1,LB-LT+1-lL);
  R(legC,cx,LT,3,LB-LT+1-lR);R(legD,cx,LT,1,LB-LT+1-lR);
  shoe(cx-3,LB+1-lL,3);shoe(cx,LB+1-lR,3);
  // Arme hinten
  const aL=f===1?1:f===3?-1:0;
  R(tcD,cx-6,T+1,2,5+aL);R(sk,cx-6,T+6+aL,2,1);R(tcD,cx+4,T+1,2,5-aL);R(sk,cx+4,T+6-aL,2,1);
  // Körper
  const tH=LT-T+(dress?3:0);
  if(dress){x.fillStyle=tc;x.beginPath();x.moveTo(cx-4,T+4);x.lineTo(cx+4,T+4);x.lineTo(cx+5,LT+3);x.lineTo(cx-5,LT+3);x.closePath();x.fill();R(tcD,cx-5,LT+2,10,1);R(tcL,cx-3,T+5,1,LT-T-2)}
  R(latz?'#f4f0e9':tc,cx-4,T,8,LT-T);R(latz?'#d8d2c8':tcL,cx-4,T,1,LT-T);R(latz?'#c8c2b8':tcD,cx+3,T,1,LT-T);
  if(!dress&&!latz)R(tcD,cx-4,LT-1,8,1);
  if(latz){R(pc,cx-3,T+2,6,LT-T-2);R(pcL,cx-3,T+2,6,1);R(pc,cx-3,T,1,2);R(pc,cx+2,T,1,2);if(!up){R('#f2c94c',cx-3,T+2,1,1);R('#f2c94c',cx+2,T+2,1,1)}}
  if(hood){if(up)R(tcD,cx-3,T,6,3);else{R(tcD,cx-3,T,6,1);R('#f4f0e9',cx-2,T+1,1,2);R('#f4f0e9',cx+1,T+1,1,2);R(tcD,cx-2,T+4,4,2)}}
  else if(!up&&!latz){R(tcL,cx-2,T,4,1);R(sk,cx-1,T,2,1)}
  if(sp.old&&!up){R(shade(tc,-.3),cx-1,T+2,1,1);R(shade(tc,-.3),cx-1,T+4,1,1)}
  // Kopf
  R(sk,cx-3,HT,6,1);R(sk,cx-4,HT+1,8,7);R(sk,cx-3,HT+8,6,1);R(skD,cx+3,HT+2,1,6);R(skD,cx-2,HT+8,5,1);
  R(sk,cx-5,HT+4,1,2);R(sk,cx+4,HT+4,1,2);R(skD,cx+4,HT+5,1,1);
  if(up){
   R(hc,cx-4,HT-1,8,9);R(hc,cx-5,HT+1,10,6);R(hcD,cx-4,HT+6,8,2);R(hcL,cx-2,HT,3,1);R(hcL,cx-3,HT+1,1,2);
   if(hs==='lang'){R(hc,cx-5,HT+6,10,6);R(hcD,cx-5,HT+11,10,1);R(hcL,cx-1,HT+3,1,6)}
   if(hs==='zopf'){R(hc,cx-6,HT+4,2,7);R(hc,cx+4,HT+4,2,7);R('#e8939e',cx-6,HT+5,2,1);R('#e8939e',cx+4,HT+5,2,1)}
  }else{
   // Gesicht
   R('#2a1d15',cx-2,HT+4,1,2);R('#2a1d15',cx+1,HT+4,1,2);R('#ffffff',cx-2,HT+4,1,1);R('#ffffff',cx+1,HT+4,1,1);R('#2a1d15',cx-2,HT+5,1,1);R('#2a1d15',cx+1,HT+5,1,1);
   R('#e8939e',cx-3,HT+6,1,1);R('#e8939e',cx+2,HT+6,1,1);R('#b5645a',cx-1,HT+7,2,1);
   if(sp.g==='w'){R('#2a1d15',cx-3,HT+4,1,1);R('#2a1d15',cx+2,HT+4,1,1)}
   R(sp.old?'#c9c9c9':hcD,cx-2,HT+3,1,1);R(sp.old?'#c9c9c9':hcD,cx+1,HT+3,1,1);
   if(sp.old){R('#8a8f9a',cx-3,HT+4,3,1);R('#8a8f9a',cx,HT+4,3,1)}
   // Haare vorne
   R(hc,cx-3,HT-1,6,1);R(hc,cx-4,HT,8,3);R(hc,cx-5,HT+1,1,3);R(hc,cx+4,HT+1,1,3);
   R(hc,cx-4,HT+3,1,hs==='kurz'||hs==='wuschel'?1:2);R(hc,cx+3,HT+3,1,hs==='kurz'||hs==='wuschel'?1:2);
   R(hc,cx-3,HT+3,1,1);R(hc,cx,HT+3,1,1);R(hcD,cx-4,HT+2,8,1);R(hc,cx-3,HT+2,2,1);R(hc,cx+1,HT+2,2,1);
   R(hcL,cx-2,HT,3,1);R(hcL,cx-3,HT+1,1,1);
   if(hs==='lang'){R(hc,cx-5,HT+3,1,9);R(hc,cx+4,HT+3,1,9);R(hcD,cx-5,HT+10,1,2);R(hcD,cx+4,HT+10,1,2)}
   if(hs==='zopf'){R(hc,cx-7,HT+4,2,7);R(hc,cx+5,HT+4,2,7);R(hcD,cx-7,HT+9,2,2);R(hcD,cx+5,HT+9,2,2);R('#e8939e',cx-7,HT+5,2,1);R('#e8939e',cx+5,HT+5,2,1)}
  }
  if(hs==='wuschel'){R(hc,cx-4,HT-2,2,1);R(hc,cx-1,HT-2,2,1);R(hc,cx+2,HT-2,2,1);R(hcL,cx-1,HT-2,1,1)}
  if(hs==='dutt'){R(hc,cx-2,HT-4,4,3);R(hc,cx-1,HT-5,2,1);R(hcL,cx-1,HT-4,1,1)}
  // Hände vorne
  R(tc,cx-6,T+1,1,5+aL);R(tc,cx+5,T+1,1,5-aL);
 }else{
  // Seitenansicht nach rechts
  const sw=f===1?2:f===3?-2:0,lift=(f===2||f===4)?1:0;
  const leg=(o,col,colD,li)=>{for(let j=LT;j<=LB;j++){const t=(j-LT)/(LB-LT),ox=Math.round(o*t);R(col,cx-1+ox,j,3,1);R(colD,cx+1+ox,j,1,1)}shoe(cx-1+o,LB+1-li,4,1)};
  if(hs==='lang')R(hcD,cx-4,HT+3,4,9);
  if(hs==='zopf'){R(hc,cx-6,HT+3,2,7);R(hcD,cx-6,HT+8,2,2);R('#e8939e',cx-6,HT+4,2,1)}
  // hinteres Bein und Arm (dunkler)
  leg(-sw,legD,shade(legC,-.35),0);
  for(let j=0;j<5;j++){const ox=Math.round(sw*j/5);R(tcD,cx+ox,T+1+j,2,1)}R(skD,cx+sw,T+6,2,1);
  if(dress){x.fillStyle=tc;x.beginPath();x.moveTo(cx-2,T+4);x.lineTo(cx+3,T+4);x.lineTo(cx+4,LT+3);x.lineTo(cx-3,LT+3);x.closePath();x.fill();R(tcD,cx-3,LT+2,7,1)}
  leg(sw,legC,legD,lift);
  R(latz?'#f4f0e9':tc,cx-2,T,5,LT-T);R(latz?'#c8c2b8':tcD,cx-2,T,1,LT-T);R(latz?'#ffffff':tcL,cx+2,T,1,LT-T);if(!dress&&!latz)R(tcD,cx-2,LT-1,5,1);
  if(latz){R(pc,cx-1,T+2,4,LT-T-2);R(pc,cx,T,1,2)}
  if(hood)R(tcD,cx-3,T-1,3,3);
  // Kopf
  R(sk,cx-2,HT,5,1);R(sk,cx-3,HT+1,7,7);R(sk,cx-2,HT+8,5,1);R(sk,cx+4,HT+4,1,2);R(skD,cx-3,HT+6,1,2);R(skD,cx-1,HT+8,4,1);
  R('#2a1d15',cx+1,HT+4,1,2);R('#ffffff',cx+1,HT+4,1,1);R('#e8939e',cx+1,HT+6,1,1);R('#b5645a',cx+3,HT+7,1,1);
  if(sp.g==='w')R('#2a1d15',cx+2,HT+4,1,1);
  if(sp.old)R('#8a8f9a',cx,HT+4,3,1);
  R(hc,cx-2,HT-1,5,1);R(hc,cx-3,HT,7,3);R(hc,cx-4,HT+1,1,5);R(hc,cx-3,HT+3,3,hs==='kurz'||hs==='wuschel'?3:4);R(hc,cx+3,HT+2,1,1);
  R(hcD,cx-4,HT+5,4,1);R(hcL,cx-1,HT,3,1);R(hcL,cx-2,HT+1,1,1);
  R(sk,cx-1,HT+4,1,2);R(skD,cx-1,HT+5,1,1);
  if(hs==='lang'){R(hc,cx-4,HT+6,3,6);R(hcD,cx-4,HT+11,3,1)}
  if(hs==='wuschel'){R(hc,cx-3,HT-2,2,1);R(hc,cx,HT-2,2,1)}
  if(hs==='dutt'){R(hc,cx-5,HT-2,3,3);R(hcL,cx-4,HT-2,1,1)}
  // vorderer Arm
  for(let j=0;j<5;j++){const ox=Math.round(-sw*j/5);R(tc,cx+ox,T+1+j,2,1)}R(tcL,cx,T+1,1,1);R(sk,cx-sw,T+6,2,1);
 }
 // Kontur
 const im=x.getImageData(0,0,W,Hh),d=im.data,o=new Uint8ClampedArray(d);
 for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){const p=(j*W+i)*4;if(o[p+3])continue;let best=-1;
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const I=i+a,J=j+b;if(I<0||J<0||I>=W||J>=Hh)continue;const q=(J*W+I)*4;if(o[q+3]>200){best=q;break}}
  if(best>=0){d[p]=o[best]*.32+12;d[p+1]=o[best+1]*.28+8;d[p+2]=o[best+2]*.3+10;d[p+3]=255}}
 x.putImageData(im,0,0);return c}
function chrGet(sp,dir,f){const k=JSON.stringify(sp)+dir+f;if(CHC[k])return CHC[k];if(dir==='l')return CHC[k]=flipC(chrGet(sp,'r',f));return CHC[k]=chrSprite(sp,dir,f)}
// Dorfbewohner
const _humanHD=human;
human=function(o,f,dir){if(!HDON()||!o)return _humanHD(o,f);const fr=f===true?1:f===false?0:(f|0);
 const sp={W:18,H:28,cx:9,bl:27,sk:o.skin,hc:o.hair,tc:o.dress||o.shirt,pc:o.pants,hs:o.long||o.fem?'lang':'kurz',top:o.fem?'kleid':'shirt',kid:o.kid?1:0,old:o.old?1:0,g:o.fem?'w':''};
 return chrGet(sp,dir||'d',fr)};
// Spielerfigur
const _playerSHD=playerS;
playerS=function(L,dir,f){if(!HDON())return _playerSHD(L,dir,f);
 const sp={W:16,H:26,cx:8,bl:25,sk:SKIN[L.skin]||SKIN[0],hc:HAIRC[L.hc]||HAIRC[0],tc:CLOTH[L.tc]||CLOTH[0],pc:PANTS[L.pc]||PANTS[0],hs:L.hs||'kurz',top:L.top||'shirt',g:L.g||''};
 return chrGet(sp,dir||'d',f|0)};
// Laufrichtung und Schritt aus der Bewegung
function hdir(n){const px=n._hx,py=n._hy;n._hx=n.x;n._hy=n.y;if(px!=null){const dx=n.x-px,dy=n.y-py;if(Math.abs(dx)+Math.abs(dy)>.02)n._hd=Math.abs(dx)>=Math.abs(dy)*.8?(dx>0?'r':'l'):(dy>0?'d':'u')}return n._hd||'d'}
function hwf(n,mv){if(!mv)return 0;if(n._ho==null)n._ho=Math.random()*4;return 1+Math.floor(performance.now()/150+n._ho)%4}
const _drawPHD=drawP;
drawP=function(){if(!HDON()||(typeof RIDE==='function'&&RIDE()))return _drawPHD();const f=P.mv?1+Math.floor(P.fr*7)%4:0,s=playerS(G.pl||DEFPL,P.dir,f);
 X.fillStyle='rgba(0,0,0,.22)';X.beginPath();X.ellipse(Math.round(P.x),Math.round(P.y),6,2,0,0,7);X.fill();X.drawImage(s,Math.round(P.x-8),Math.round(P.y-25))};
