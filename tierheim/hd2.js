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
/* ===== Fahrrad: drehende Räder, kreisende Pedale, tretende Beine, Hände am Lenker ===== */
function rideHD(X,x0,y0,d,spr,pc,col,ph,mv,bl,tc){tc=tc||pc;bl=bl||25;const side=d==='l'||d==='r',k=d==='l'?-1:1,L=(c,a,b,e,f,w)=>{X.strokeStyle=c;X.lineWidth=w||1;X.lineCap='round';X.beginPath();X.moveTo(a+.5,b+.5);X.lineTo(e+.5,f+.5);X.stroke()};
 const pcD=shade(pc,-.25),sh='#3a2a22',colD=shade(col,-.3),colL=shade(col,.3);
 X.fillStyle='rgba(0,0,0,.22)';X.beginPath();X.ellipse(x0,y0,side?14:6,2,0,0,7);X.fill();
 if(side){const wy=y0-5,wb=x0-9*k,wf=x0+9*k,cr=[x0,y0-5],seat=[x0-4*k,y0-14],bar=[x0+7*k,y0-16];
  const wheel=(cx)=>{X.strokeStyle='#2a2a30';X.lineWidth=1.6;X.beginPath();X.arc(cx,wy,5,0,7);X.stroke();X.strokeStyle='#6a6a72';X.lineWidth=.6;X.beginPath();X.arc(cx,wy,4,0,7);X.stroke();
   for(let s=0;s<4;s++){const a=ph*k+s*Math.PI/4;L('#b8bec8',cx-Math.cos(a)*4,wy-Math.sin(a)*4,cx+Math.cos(a)*4,wy+Math.sin(a)*4,.6)}X.fillStyle='#8a8f9a';X.fillRect(cx-1,wy-1,2,2)};
  // hinteres Pedal und Bein (dunkler, hinter dem Rahmen)
  const ped=a=>[cr[0]+Math.cos(a)*3*k,cr[1]+Math.sin(a)*3],hip=[seat[0]+k,seat[1]-1];
  const legTo=(p,c,cs)=>{const dx=p[0]-hip[0],dy=p[1]-hip[1],n=Math.hypot(dx,dy)||1,D=Math.min(11.6,n),l=6,h=Math.sqrt(Math.max(0,l*l-D*D/4)),mx=hip[0]+dx/2,my=hip[1]+dy/2;let ux=-dy/n,uy=dx/n;if(ux*k<0){ux=-ux;uy=-uy}const kn=[mx+ux*h,my+uy*h];
   L(c,hip[0],hip[1],kn[0],kn[1],2.4);L(c,kn[0],kn[1],p[0],p[1],2);X.fillStyle=cs;X.fillRect(Math.round(p[0]-1+k),Math.round(p[1]-1),3,2)};
  const a=mv?ph:0.6;wheel(wb);wheel(wf);
  const pb=ped(a+Math.PI);legTo(pb,pcD,'#2a1d15');L('#2a2a30',cr[0],cr[1],pb[0],pb[1],1);
  // Rahmen
  L(colD,wb,wy,cr[0],cr[1],1.6);L(col,cr[0],cr[1],seat[0],seat[1]+1,1.8);L(col,seat[0],seat[1]+2,wf-2*k,wy-8,1.8);L(col,cr[0],cr[1],wf-2*k,wy-8,1.8);L(colD,wb,wy,seat[0],seat[1]+1,1.2);L('#8a8f9a',wf-2*k,wy-8,wf,wy,1.2);L('#8a8f9a',wf-2*k,wy-8,bar[0],bar[1],1.2);L(colL,cr[0]+1,cr[1]-1,seat[0]+k,seat[1]+3,.6);
  X.fillStyle='#2a1d15';X.fillRect(Math.round(seat[0]-3),Math.round(seat[1]),6,2);L('#2a2a30',bar[0]-2*k,bar[1],bar[0]+1*k,bar[1]-1,1.6);
  X.fillStyle='#e8c84a';X.fillRect(Math.round(wf+3*k-(k<0?1:0)),Math.round(wy-9),2,2);X.fillStyle='#c8462c';X.fillRect(Math.round(wb-5*k-(k<0?1:0)),Math.round(wy-8),2,2);
  // Oberkörper aus der Figur, leicht nach vorne geneigt
  const T=bl-15,sx=Math.round(hip[0]-spr.width/2+k),sy=Math.round(hip[1]-T-6);X.drawImage(spr,0,0,spr.width,T+6,sx,sy,spr.width,T+6);
  // Arm zum Lenker
  const sho=[hip[0]+2*k,sy+T+2];L(tc,sho[0],sho[1],bar[0]-k,bar[1]+1,1.8);
  const pp=ped(a);legTo(pp,pc,sh);L('#2a2a30',cr[0],cr[1],pp[0],pp[1],1.2);X.fillStyle='#6a6a72';X.fillRect(Math.round(cr[0]-1),Math.round(cr[1]-1),3,3);
 }else{
  const back=d==='u',pa=mv?Math.sin(ph):0,T=bl-15;
  // Hinterrad / Vorderrad als schmale Reifen
  X.fillStyle='#2a2a30';X.fillRect(x0-1,y0-10,3,10);X.fillStyle='#6a6a72';X.fillRect(x0,y0-9,1,8);
  // Beine treten abwechselnd
  const leg=(sx,up,c)=>{X.fillStyle=c;X.fillRect(x0+sx,y0-14,3,7-up);X.fillStyle=sh;X.fillRect(x0+sx,y0-7-up,3,2)};
  if(back){X.drawImage(spr,0,0,spr.width,T+6,x0-spr.width/2,y0-14-T-4,spr.width,T+6)}
  leg(-4,Math.round(1.5+1.5*pa),pc);leg(2,Math.round(1.5-1.5*pa),pc);
  X.fillStyle=colD;X.fillRect(x0-1,y0-15,3,6);X.fillStyle='#2a2a30';X.fillRect(x0-8,y0-17,16,2);X.fillStyle='#8a8f9a';X.fillRect(x0-6,y0-17,12,1);
  if(!back){X.drawImage(spr,0,0,spr.width,T+6,x0-spr.width/2,y0-14-T-4,spr.width,T+6);X.fillStyle='#e8c84a';X.fillRect(x0,y0-13,2,2)}
 }}
const _drawPHD2=drawP;drawP=function(){if(!HDON()||typeof RIDE!=='function'||!RIDE())return _drawPHD2();const L=G.pl||DEFPL,d=P.dir,s=playerS(L,d,0);
 rideHD(X,Math.round(P.x),Math.round(P.y),d,s,PANTS[L.pc]||PANTS[0],'#3d6a4a',(P.fr||0)*9,P.mv,25,CLOTH[L.tc]||CLOTH[0])};
/* ===== Weihnachtsbaum und Brunnen, detailreich ===== */
function xmasHD(x,a,b){const W=48,Hh=64,X0=a-W/2,Y0=b-Hh,r=rng(77);
 const tiers=[[Y0+8,Y0+22,9],[Y0+16,Y0+34,15],[Y0+26,Y0+46,20],[Y0+36,Y0+56,24]];
 const inT=(i,j)=>{for(const[t0,t1,hw]of tiers){if(j<t0||j>t1)continue;const u=(j-t0)/(t1-t0),w=2+u*hw,droop=Math.sin((i-a)*.7)*1.6;if(Math.abs(i+.5-a)<w&&j<t1-1.5+droop+(u>.85?0:2))return u}return -1};
 Rr(x,'rgba(0,0,0,.2)',a-22,b-3,44,4);E(x,'#eef3f8',a,b-2,24,4);E(x,'#ffffff',a-4,b-3,14,2);
 Rr(x,'#3a2414',a-3,b-10,6,9);Rr(x,'#5a3820',a-2,b-10,3,9);
 hdPut(x,X0,Y0,W,Hh,(i,j)=>{const u=inT(i,j);if(u<0)return null;const rim=inT(i-1,j)<0||inT(i+1,j)<0||inT(i,j+1)<0;let f=(hdNoise(i/2,j/2,5)-.5)*.5+(a-i)/W*.5-u*.35;if((i*3+j*5)%7===0)f-=.3;
  if(inT(i,j-2)<0&&!rim)return[236,242,248];if(rim)return[16,40,28];const P=[[22,58,36],[34,82,48],[48,108,58],[70,136,72]],k=Math.max(0,Math.min(3,Math.floor((f+.6)*2.6)));return P[k]});
 // Lichterkette in Bögen
 tiers.forEach(([t0,t1,hw],q)=>{for(let k=-6;k<=6;k++){const u=k/6,yy=t1-5+Math.round(u*u*-3)+(q%2),xx=a+Math.round(u*(hw-2));if(inT(xx,yy)<0)continue;dot(x,['#ffe08a','#fff2b0'][k&1],xx,yy,1,1);if(k%2===0)dot(x,'rgba(255,230,140,.5)',xx-1,yy,3,1)}});
 // Kugeln
 [[-6,-38,'#c8462c'],[5,-33,'#f2c94c'],[-11,-24,'#4f7fc0'],[10,-22,'#c8462c'],[-2,-27,'#c9a6d8'],[-16,-13,'#f2c94c'],[0,-15,'#c8462c'],[15,-12,'#4f7fc0'],[-8,-46,'#f2c94c'],[7,-45,'#c8462c']].forEach(([p,q,c])=>{const xx=a+p,yy=b+q;Rr(x,shade(c,-.4),xx-1,yy-1,4,4);Rr(x,c,xx,yy-1,2,4);Rr(x,c,xx-1,yy,4,2);dot(x,'#ffffff',xx,yy,1,1)});
 // Stern
 const sy=Y0+5;E(x,'rgba(255,220,120,.35)',a,sy,7,7);Pg(x,'#b8862a',[a,sy-6,a+2,sy-2,a+6,sy-1,a+3,sy+2,a+4,sy+6,a,sy+4,a-4,sy+6,a-3,sy+2,a-6,sy-1,a-2,sy-2]);Pg(x,'#f6d27a',[a,sy-5,a+1.5,sy-1.5,a+4.5,sy-.8,a+2.2,sy+1.6,a+3,sy+4.5,a,sy+3,a-3,sy+4.5,a-2.2,sy+1.6,a-4.5,sy-.8,a-1.5,sy-1.5]);dot(x,'#fff8d0',a-1,sy-2,2,2);
 // Geschenke
 [[-14,'#c8462c','#f2c94c',9,7],[-4,'#4f7fc0','#f4f0e9',8,6],[8,'#5f8a3a','#c8462c',10,8]].forEach(([p,c,rb,w,h])=>{const xx=a+p,yy=b-2-h;Rr(x,'#2a1d15',xx-1,yy-1,w+2,h+2);Rr(x,c,xx,yy,w,h);Rr(x,shade(c,.2),xx,yy,w,1);Rr(x,shade(c,-.25),xx+w-1,yy,1,h);Rr(x,rb,xx+(w>>1),yy,1,h);Rr(x,rb,xx,yy+(h>>1),w,1);dot(x,rb,xx+(w>>1)-2,yy-2,2,2);dot(x,rb,xx+(w>>1)+1,yy-2,2,2)})}
function fountainHD(x,fx,fy){const S=season(),fr=S==='wi';
 E(x,'rgba(0,0,0,.22)',fx+2,fy+20,40,8);
 // Becken: Steinrand aus Blöcken
 hdPut(x,fx-40,fy-8,80,32,(i,j)=>{const dx=(i+.5-fx)/38,dy=(j+.5-fy-8)/14,d=dx*dx+dy*dy;if(d>1)return null;const ix=(i+.5-fx)/31,iy=(j+.5-fy-7)/9.5,di=ix*ix+iy*iy;
  if(di<1){if(fr)return di>.8?[200,214,226]:[214,228,238];const sh=Math.sin(i*.6+j*1.3)*.5+.5,dep=1-di;let c=[60+dep*-20+sh*12,120+sh*18,180+sh*20];if(di>.82)c=[40,80,120];return c.map(v=>Math.max(0,Math.min(255,v|0)))}
  const ang=Math.atan2(dy,dx),seg=Math.floor((ang+Math.PI)/(Math.PI*2)*16),edge=Math.abs(((ang+Math.PI)/(Math.PI*2)*16)%1-.5)>.44;
  let f=(hdH(seg,3,9)-.5)*.14+(dy<0?.12:-.1)+(d>.9?-.25:0);if(edge)f-=.28;if(dy>0&&d>.6&&d<.9&&di>1.2)f-=.12;const C=[178,176,168];return C.map(v=>Math.max(0,Math.min(255,v*(1+f)|0)))});
 if(!fr){E(x,'rgba(255,255,255,.35)',fx-12,fy+4,7,1.2);E(x,'rgba(255,255,255,.25)',fx+10,fy+10,9,1.2);[[-20,8],[18,5],[-6,12]].forEach(([p,q])=>{x.strokeStyle='rgba(220,240,255,.5)';x.lineWidth=.8;x.beginPath();x.ellipse(fx+p,fy+q,3,1,0,0,7);x.stroke()})}
 // Säule und obere Schale
 Rr(x,'#5a5850',fx-6,fy-12,12,20);Rr(x,'#b8b6ae',fx-5,fy-12,10,20);Rr(x,'#d0cec6',fx-5,fy-12,3,20);Rr(x,'#8e8c84',fx+3,fy-12,2,20);for(let k=fy-9;k<fy+8;k+=5)Rr(x,'#9e9c94',fx-5,k,10,1);
 E(x,'#5a5850',fx,fy-13,15,5);E(x,'#c4c2ba',fx,fy-13.5,14,4);E(x,fr?'#dfeaf2':'#4f8ac0',fx,fy-14,11,2.4);if(!fr)E(x,'#8ac0ea',fx-3,fy-14.5,4,.8);
 Rr(x,'#5a5850',fx-3,fy-24,6,10);Rr(x,'#c4c2ba',fx-2,fy-24,4,10);E(x,'#5a5850',fx,fy-25,4,2);E(x,'#d0cec6',fx,fy-25.5,3,1.4);
 if(!fr){// Wasserstrahlen
  x.strokeStyle='rgba(170,215,245,.85)';x.lineWidth=1.2;x.beginPath();x.moveTo(fx,fy-27);x.quadraticCurveTo(fx-7,fy-34,fx-12,fy-16);x.moveTo(fx,fy-27);x.quadraticCurveTo(fx+7,fy-34,fx+12,fy-16);x.stroke();
  x.strokeStyle='rgba(200,230,250,.6)';[[-13,-12],[13,-12]].forEach(([p,q])=>{x.beginPath();x.moveTo(fx+p,fy+q);x.quadraticCurveTo(fx+p*1.4,fy+q+4,fx+p*1.6,fy+4);x.stroke()})}
 else{Rr(x,'#ffffff',fx-12,fy-17,24,2);E(x,'#ffffff',fx,fy-26,3,1.5)}}
const _ortBgX=ortBg;ortBg=function(){const c=_ortBgX();if(HDON()){const x=c.getContext('2d');fountainHD(x,FTN[0],FTN[1]);if(season()==='wi')xmasHD(x,836,238)}return c};
if(HDON()&&season()==='wi')LIGHTS.ort.push([836,206,30]);
RB.ort=null;
