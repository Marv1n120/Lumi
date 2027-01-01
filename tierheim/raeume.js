/* ===================================================================================
   RÄUME SCHÖNER: Fachwerkwände, Holzvertäfelung, Dielen mit Maserung, Bogenfenster mit
   Vorhängen und Lichteinfall, gemusterte Teppiche, Schatten an den Wänden, Kleinkram.
   Gilt für Flur, Katzenzimmer, Hundezimmer, Büro (roomBg in scenes.js).
   =================================================================================== */
const RMB={l:'#a8764a',m:'#7e5232',d:'#5a3820',k:'#3a2414'};/* Balkenholz */
function rmMix(c,f){return shade(c,f)}
function rmThick(x,x0,y0,x1,y1,w,col){const n=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let t=0;t<=n;t++){const a=x0+(x1-x0)*t/n,b=y0+(y1-y0)*t/n;Rr(x,col,Math.round(a),Math.round(b),w,1)}}
/* Wand: Putz mit Struktur, Fachwerk, Vertäfelung, Sockelleiste */
wallP=function(x,X,Y,W,H,base,str,dots){const B=hx(base),sd=(X*7+W)|0;
 hdPut(x,X,Y,W,H,(i,j)=>{const n=hdNoise(i/5,j/4,sd),h=hdH(i,j,sd+3),f=(n-.5)*10+(h>.97?-8:0);return[B[0]+f,B[1]+f,B[2]+f]});
 // Muster (Streifen oder Tupfen aus der alten Wand, zarter)
 if(str){x.save();x.globalAlpha=.35;for(let i=X+6;i<X+W;i+=12)Rr(x,str,i,Y+6,4,H-30);x.restore()}
 if(dots){for(let j=Y+8;j<Y+H-26;j+=7)for(let i=X+((j-Y)/7%2?6:2);i<X+W;i+=9){dot(x,dots,i,j,2,2);dot(x,rmMix(dots,.2),i,j)}}
 // Decke: Schatten und Deckenbalken
 Rr(x,'rgba(40,24,12,.18)',X,Y+4,W,3);Rr(x,'rgba(40,24,12,.08)',X,Y+7,W,3);
 Rr(x,RMB.k,X,Y,W,5);Rr(x,RMB.m,X,Y,W,4);Rr(x,RMB.l,X,Y,W,1);for(let i=X+3;i<X+W;i+=9)dot(x,RMB.d,i,Y+2,3,1);
 // Fachwerk: Pfosten und Streben
 const wy=Y+H-24;let k=0;for(let a=X+34;a<X+W-20;a+=78,k++){Rr(x,'rgba(40,24,12,.2)',a+5,Y+5,2,wy-Y-5);Rr(x,RMB.k,a-1,Y+4,7,wy-Y-4);Rr(x,RMB.m,a,Y+4,5,wy-Y-4);Rr(x,RMB.l,a,Y+4,1,wy-Y-4);for(let j=Y+8;j<wy;j+=5)dot(x,RMB.d,a+2+(j%3),j,1,2);
  // Holznägel
  dot(x,RMB.k,a+2,Y+7);dot(x,RMB.k,a+2,wy-3);
  }
 // Vertäfelung unten
 const P={l:'#b88858',m:'#946238',d:'#6e4626',k:'#4a2c16'};Rr(x,P.k,X,wy,W,1);Rr(x,P.l,X,wy+1,W,2);Rr(x,P.m,X,wy+3,W,13);
 for(let a=X;a<X+W;a+=11){Rr(x,P.d,a,wy+4,1,12);Rr(x,P.l,a+1,wy+4,1,12);Rr(x,rmMix(P.m,-.06),a+2,wy+5,7,10);Rr(x,P.l,a+2,wy+5,7,1);Rr(x,P.d,a+2,wy+14,7,1)}
 // Sockelleiste
 Rr(x,P.k,X,Y+H-8,W,1);Rr(x,P.d,X,Y+H-7,W,6);Rr(x,P.l,X,Y+H-7,W,1);Rr(x,RMB.k,X,Y+H-1,W,1);
 // Schatten der Wand auf den Boden (wird vom Boden überdeckt, daher später in rmAO)
};
/* Dielenboden mit Maserung, Astlöchern, Nägeln */
{const _fp=floorP;floorP=function(x,r,X,Y,W,H,t){if(t==='tile')return _fp(x,r,X,Y,W,H,t);
 const P=t==='dark'?['#7e5236','#724a30','#885a3c','#623e26','#3e2616']:['#b07a4c','#a27044','#ba8454','#8e6038','#5a3a20'];
 const rh=7;for(let j=Y,row=0;j<Y+H;j+=rh,row++){let i=X-((row*13)%29);while(i<X+W){const w=26+(r()*26|0),a=Math.max(X,i),b=Math.min(X+W,i+w),h=Math.min(rh,Y+H-j),c=P[r()*3|0],cd=rmMix(c,-.08),cl=rmMix(c,.07);
   Rr(x,c,a,j,b-a,h);Rr(x,cl,a,j,b-a,1);
   // Maserung
   const g1=j+2+(r()*3|0);for(let q=a+1;q<b-1;q++){if(r()<.75)dot(x,cd,q,g1+((q>>3)%2?0:0));}if(r()<.5){const g2=j+1+(r()*4|0),s0=a+(r()*(b-a)|0),s1=Math.min(b-1,s0+6+(r()*10|0));for(let q=s0;q<s1;q++)dot(x,cd,q,g2)}
   if(r()<.12&&b-a>10){const kx=a+4+(r()*(b-a-8)|0);E(x,rmMix(c,-.22),kx+.5,j+3.5,1.6,1.2);dot(x,rmMix(c,-.35),kx,j+3)}
   // Fuge und Nägel
   dot(x,P[4],a,j,1,h);if(b-a>6){dot(x,P[3],a+2,j+2);dot(x,P[3],a+2,j+4)}
   i+=w}
  Rr(x,P[4],X,j+rh-1,W,1)}}}
/* Bogenfenster mit Sprossen, Vorhängen, Fensterbank, Lichtfleck auf dem Boden */
windowW=function(x,X,Y,W,H){const cx=X+W/2,S=season(),wi=S==='wi';
 // Rahmen (mit Bogen)
 const ar=Math.round(W/2)+3;Rr(x,'rgba(40,24,12,.22)',X-3,Y+4,W+8,H+2);
 E(x,RMB.k,cx,Y+2,ar,6);Rr(x,RMB.k,X-3,Y+2,W+6,H+2);E(x,RMB.m,cx,Y+2,ar-1,5);Rr(x,RMB.m,X-2,Y+2,W+4,H+1);
 // Glas: Himmel mit Verlauf
 const sky=wi?['#c8d8e8','#e4eef6']:['#8ac4ec','#cfe8f6'];x.save();x.beginPath();x.ellipse(cx,Y+2,ar-3,4,0,Math.PI,0);x.rect(X,Y+2,W,H-1);x.clip();
 for(let j=Y-4;j<Y+H+1;j++){const t=(j-Y+4)/(H+5);Rr(x,t<.5?sky[0]:sky[1],X-2,j,W+4,1)}
 // Landschaft im Fenster: Hügel und Baumkronen
 E(x,wi?'#eef4f8':'#7ab458',cx-6,Y+H+2,W*.6,6);E(x,wi?'#e0e8f0':'#5a9a44',cx+8,Y+H+3,W*.5,5);if(!wi){E(x,'#4a8a3a',X+4,Y+H-4,4,4);dot(x,'#f4f0e9',X+W-6,Y+3,3,1)}
 // Spiegelung
 for(let k=0;k<5;k++){dot(x,'rgba(255,255,255,.55)',X+3+k,Y+H-5-k);dot(x,'rgba(255,255,255,.35)',X+6+k,Y+H-4-k)}x.restore();
 // Sprossen
 Rr(x,RMB.m,cx-1,Y-3,2,H+4);Rr(x,RMB.m,X,Y+H/2|0,W,2);Rr(x,RMB.l,cx-1,Y-3,1,H+4);
 // Fensterbank
 Rr(x,RMB.k,X-5,Y+H+1,W+10,4);Rr(x,'#c8965e',X-4,Y+H+1,W+8,2);Rr(x,'#e0b27a',X-4,Y+H+1,W+8,1);
 // Vorhänge
 const vc=['#c8604a','#e8b46a','#8aa86a','#b88ac8'][Math.abs(X*3+Y)%4],v1=rmMix(vc,-.2),v2=rmMix(vc,.18);
 for(const s of[-1,1]){const a=s<0?X-8:X+W+2;Rr(x,RMB.k,X-9,Y-7,W+18,2);Pg(x,vc,[a,Y-5,a+6,Y-5,a+5+(s<0?0:-1),Y+H-6,a+(s<0?3:2),Y+H+4,a-1,Y+H+4]);for(let j=Y-4;j<Y+H+3;j+=1){dot(x,v1,a+2,j);if(j%3)dot(x,v2,a+4,j)}Rr(x,'#e8c860',a,Y+H-8,6,2)}
 Rr(x,'#c8a64a',X-10,Y-8,2,3);Rr(x,'#c8a64a',X+W+8,Y-8,2,3);
 // Lichtfleck auf dem Boden
 x.save();x.globalAlpha=wi?.1:.16;x.fillStyle='#fff4d0';x.beginPath();x.moveTo(X,50);x.lineTo(X+W,50);x.lineTo(X+W+22,78);x.lineTo(X+18,78);x.closePath();x.fill();x.globalAlpha/=2;x.beginPath();x.moveTo(X-2,48);x.lineTo(X+W+2,48);x.lineTo(X+W+28,84);x.lineTo(X+14,84);x.closePath();x.fill();x.restore()};
/* Teppich: Bordüre, Muster, Fransen */
window.RUGP=function(x,cx,cy,rx,ry,c1,c2){cx=Math.round(cx);cy=Math.round(cy);const c3=rmMix(c1,.28),c4=rmMix(c2,-.22);
 for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/ry)**2));Rr(x,'rgba(30,20,10,.18)',cx-w+2,cy+j+2,2*w,1)}
 for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/ry)**2));if(w<=0)continue;Rr(x,c4,cx-w,cy+j,2*w,1);if(w>2)Rr(x,c2,cx-w+1,cy+j,2*w-2,1);
  const wi=Math.round((rx-4)*Math.sqrt(Math.max(0,1-(j/(ry-2))**2)));if(Math.abs(j)<ry-2&&wi>0){Rr(x,c1,cx-wi,cy+j,2*wi,1)}
  const w2=Math.round((rx-9)*Math.sqrt(Math.max(0,1-(j/(ry-5))**2)));if(Math.abs(j)<ry-5&&w2>0){for(let i=-w2;i<w2;i++){const p=(Math.abs(i)+Math.abs(j)*2)%8;if(p<2)dot(x,c3,cx+i,cy+j);else if(p===4)dot(x,c2,cx+i,cy+j)}}}
 // Punktband
 for(let a=0;a<6.283;a+=.35){dot(x,c3,Math.round(cx+Math.cos(a)*(rx-6)),Math.round(cy+Math.sin(a)*(ry-3)))}
 // Mitte
 Pg(x,c2,[cx-6,cy,cx,cy-3,cx+6,cy,cx,cy+3]);Pg(x,c3,[cx-3,cy,cx,cy-1.5,cx+3,cy,cx,cy+1.5]);
 // Fransen
 for(let j=-2;j<=2;j++){dot(x,'#f4ecd8',cx-rx-2,cy+j*2,2,1);dot(x,'#f4ecd8',cx+rx,cy+j*2,2,1)}};
/* Schatten an Wänden und Ecken, Seitenwände mit Kante */
function rmAO(s,x){const m=MAPS2[s];if(!m)return;
 for(let k=0;k<8;k++){x.fillStyle=`rgba(40,24,12,${.2-k*.024})`;x.fillRect(4,46+k,m.w-8,1)}
 for(let k=0;k<6;k++){x.fillStyle=`rgba(40,24,12,${.16-k*.025})`;x.fillRect(4+k,46,1,m.h-50);x.fillRect(m.w-5-k,46,1,m.h-50)}
 Rr(x,RMB.k,0,0,6,m.h);Rr(x,RMB.m,1,0,4,m.h);Rr(x,RMB.l,4,0,1,m.h);Rr(x,RMB.k,m.w-6,0,6,m.h);Rr(x,RMB.m,m.w-5,0,4,m.h);Rr(x,RMB.d,m.w-6,0,1,m.h);
 Rr(x,RMB.k,0,m.h-5,m.w,5);Rr(x,RMB.m,0,m.h-5,m.w,3);Rr(x,RMB.l,0,m.h-5,m.w,1)}
/* Kleinkram je Raum (fest, nicht verschiebbar) */
function rmPlantHang(x,a,b,S){Rr(x,'#5a5a62',a,0,1,b);Pg(x,'#b8643a',[a-5,b,a+6,b,a+4,b+6,a-3,b+6]);Rr(x,'#d8845a',a-5,b,11,1);Rr(x,'#8a4a2a',a-3,b+5,7,1);if(S==='wi')return;for(let k=0;k<7;k++){const q=a-6+k*2,l=4+((k*5)%6);for(let j=0;j<l;j++)dot(x,j%2?'#3d8445':'#5aa84a',q+((j>>1)%2),b+2+j)}E(x,'#3d8445',a,b-1,5,2.4);E(x,'#6ab84a',a-1,b-2,3,1.2)}
function rmClock(x,a,b){E(x,RMB.k,a,b,6,6);E(x,'#c8a064',a,b,5,5);E(x,'#f8f0dc',a,b,4,4);for(let k=0;k<12;k+=3)dot(x,'#5a3820',Math.round(a+Math.cos(k/12*6.283)*3),Math.round(b+Math.sin(k/12*6.283)*3));Rr(x,'#2a1a14',a,b-3,1,3);Rr(x,'#2a1a14',a,b,2,1);dot(x,'#c8462c',a,b)}
function rmJarShelf(x,a,b,w){Rr(x,'rgba(40,24,12,.2)',a+1,b+4,w,2);Rr(x,RMB.k,a-1,b,w+2,4);Rr(x,'#b07a48',a,b,w,3);Rr(x,'#d09a62',a,b,w,1);Rr(x,RMB.d,a+2,b+4,2,3);Rr(x,RMB.d,a+w-4,b+4,2,3);
 const C=[['#e8b13a','#c8462c'],['#8ac0e8','#e8eef4'],['#c86a4a','#f4e3c1'],['#6ab84a','#3d8445'],['#b88ac8','#f4f0e9']];let i=a+2,k=0;while(i<a+w-5){const[c1,c2]=C[k%5],h=5+(k*3)%4,w2=4+(k%2);Rr(x,'#2a1a14',i-1,b-h-1,w2+2,h+1);Rr(x,c1,i,b-h,w2,h);Rr(x,c2,i,b-h,w2,2);dot(x,'rgba(255,255,255,.6)',i,b-h+2,1,h-3);i+=w2+2;k++}}
function rmBooks(x,a,b,n){const C=['#c8462c','#2f6ab8','#3e8a4e','#e8b13a','#7a4a8a','#c86a4a'];for(let k=0;k<n;k++){const h=7+(k*5)%3;Rr(x,'#2a1a14',a+k*3,b-h,3,h);Rr(x,C[k%6],a+k*3,b-h+1,2,h-1);dot(x,'#f4e3c1',a+k*3,b-h+2,2,1)}}
function rmSconce(x,a,b){Rr(x,RMB.k,a-1,b,3,5);Rr(x,'#c8a64a',a-3,b+4,7,2);Pg(x,'#f8e0a0',[a-3,b,a+4,b,a+2,b-5,a-1,b-5]);Rr(x,'#fff4c8',a-1,b-3,2,2);x.save();x.globalAlpha=.12;E(x,'#fff0b0',a,b-2,12,9);x.restore()}
function rmBasket(x,a,b,c){Pg(x,'#b07a40',[a,b,a+16,b,a+14,b+10,a+2,b+10]);for(let k=0;k<4;k++)Rr(x,'#8a5a2a',a+1,b+2+k*2,14,1);Rr(x,'#d0a060',a,b,16,1);Rr(x,'#5a3a1a',a+2,b+10,12,1);if(c){E(x,c,a+5,b-1,3,2);E(x,'#f4f0e9',a+11,b-1,3,2)}}
function rmCrate(x,a,b){Rr(x,RMB.k,a-1,b-1,18,14);Rr(x,'#b88858',a,b,16,12);Rr(x,'#946238',a,b+5,16,1);Rr(x,'#946238',a,b+11,16,1);Rr(x,'#d0a070',a,b,16,1);dot(x,'#5a3820',a+2,b+2);dot(x,'#5a3820',a+13,b+2);dot(x,'#5a3820',a+2,b+8);dot(x,'#5a3820',a+13,b+8)}
function rmDecor(s,x){const S=season();
 if(s==='cat'){rmPlantHang(x,94,20,S);rmClock(x,246,18);rmJarShelf(x,296,34,26);rmSconce(x,132,22);rmSconce(x,232,34);rmBasket(x,326,140,'#e8939e')}
 if(s==='dog'){rmPlantHang(x,86,18,S);rmClock(x,206,16);rmJarShelf(x,62,36,22);rmSconce(x,120,24);rmSconce(x,238,24);rmCrate(x,14,146)}
 if(s==='buero'){rmPlantHang(x,60,16,S);rmClock(x,186,16);rmBooks(x,246,38,10);rmJarShelf(x,246,38,32);rmSconce(x,92,14);rmCrate(x,318,146);rmBasket(x,14,148,'#e8b13a')}
 if(s==='flur'){rmPlantHang(x,82,18,S);rmPlantHang(x,326,18,S);rmClock(x,200,14)}}
/* In das Zeichnen der Räume einhängen: nach dem alten Raum, vor den Möbel-Extras */
{const _re=roomExtra;roomExtra=function(s,x){rmAO(s,x);rmDecor(s,x);return _re(s,x)}}
for(const k of['flur','cat','dog','buero'])RB[k]=null;

/* Möbel-Sprites neu (gleiche Größe wie vorher, mit Umriss und Licht) */
function rmSpr(n,w,h,fn){return gjS('rm_'+n,w-2,h-2,fn)}
const RMPROPS={
 cbed:()=>rmSpr('cbed',26,14,x=>{E(x,'#8a3a2a',12,7,12,5.5);E(x,'#c8563e',12,6,11,4.6);E(x,'#e07a5a',11,5,9,3);E(x,'#f4e3c8',12,7,8,3);E(x,'#fff4e0',11,6,5,1.6);for(let a=3;a<22;a+=3)dot(x,'#a8442e',a,9+(a%2));Rr(x,'#f4e3c8',19,3,3,2)}),
 dbed:()=>rmSpr('dbed',36,20,x=>{Rr(x,'#6a4a2a',1,4,32,13);for(let a=1;a<33;a+=3){Rr(x,'#b88450',a,4,2,13);Rr(x,'#8a5a30',a+2,4,1,13)}for(let j=6;j<17;j+=3)Rr(x,'#a07040',1,j,32,1);Rr(x,'#d0a068',1,4,32,1);E(x,'#4a78b0',17,11,12,4.5);E(x,'#6a98d0',16,10,10,3.2);for(let a=8;a<26;a+=4)dot(x,'#f4f0e9',a,10,2,1);E(x,'#8ab8e8',13,9,4,1)}),
 dbed2:()=>rmSpr('dbed2',36,20,x=>{E(x,'#5a6a3a',17,10,16,8);E(x,'#7a8a4a',17,9,15,7);E(x,'#5a6a3a',17,11,11,5);E(x,'#c8b890',17,11,10,4.4);E(x,'#e0d4b0',15,10,6,2);for(let a=4;a<31;a+=4)dot(x,'#9aaa5a',a,5+((a>>2)%2))}),
 bowl:()=>rmSpr('bowl',14,8,x=>{E(x,'#2a5a98',6,3.5,6,3);Rr(x,'#2a5a98',1,3,11,3);E(x,'#4a7ac0',6,3,5.4,2.4);E(x,'#8a5a30',6,3,4,1.6);dot(x,'#b07a40',4,2,2,1);dot(x,'#6a4020',7,3);Rr(x,'#6a98d8',1,5,3,1)}),
 bowlW:()=>rmSpr('bowlW',14,8,x=>{E(x,'#a83a2a',6,3.5,6,3);Rr(x,'#a83a2a',1,3,11,3);E(x,'#d85a44',6,3,5.4,2.4);E(x,'#5ab0e0',6,3,4,1.6);dot(x,'#c8ecf8',4,2,3,1);Rr(x,'#f08a6a',1,5,3,1)}),
 plant:()=>rmSpr('plant',18,26,x=>{Pg(x,'#a85a34',[3,16,13,16,12,23,4,23]);Rr(x,'#c8744a',3,16,10,2);Rr(x,'#7a3e22',4,22,8,1);Rr(x,'#5a3a20',4,17,8,1);
  [[8,10,6,5,'#2e6c34'],[4,8,4,4,'#3d8445'],[12,7,4,5,'#3d8445'],[8,4,4,4,'#4a9a44'],[5,12,3,3,'#4a9a44'],[12,12,3,3,'#2e6c34']].forEach(([a,b,rx,ry,c])=>E(x,c,a,b,rx,ry));[[6,5],[10,3],[3,8],[13,6],[9,9]].forEach(([a,b])=>{dot(x,'#8ad062',a,b,2,1)});St(x,'#2e5a28',1,[8,15,8,9]);St(x,'#2e5a28',1,[8,13,5,9]);St(x,'#2e5a28',1,[8,13,12,8])}),
 pic:()=>rmSpr('pic',20,16,x=>{Rr(x,'#c8a04a',0,0,18,14);Rr(x,'#e8c870',0,0,18,1);Rr(x,'#8a6a2a',0,13,18,1);Rr(x,'#8ac0e0',2,2,14,10);Rr(x,'#b8dcf0',2,2,14,4);E(x,'#5a9a44',6,12,7,4);E(x,'#7ab458',13,12,6,3);E(x,'#f2d048',13,4,2,2);dot(x,'#f4f0e9',5,4,3,1);Rr(x,'#5a3a20',8,-1,2,1)})};
for(const n in RMPROPS){PROPS[n]=RMPROPS[n];delete PR[n]}
for(const k of['flur','cat','dog','buero'])RB[k]=null;
/* Sitzecken und Eingangsbereich */
function rmChair(c){return gjS('ch'+c,26,26,x=>{const c1=shade(c,-.22),c2=shade(c,.18);Rr(x,c1,1,4,22,16);Rr(x,c,2,2,20,10);Rr(x,c2,2,2,20,2);Rr(x,c1,0,8,5,13);Rr(x,c,1,8,3,12);Rr(x,c1,19,8,5,13);Rr(x,c,20,8,3,12);Rr(x,c2,5,12,14,7);Rr(x,c,5,17,14,2);for(let a=6;a<18;a+=4)dot(x,c1,a,6);Rr(x,'#5a3820',2,21,2,3);Rr(x,'#5a3820',20,21,2,3);Rr(x,'#f4e3c8',13,9,6,4);Rr(x,'#e8c8a0',13,12,6,1)})}
function rmTable(){return gjS('tbl',16,22,x=>{Rr(x,'#5a3820',3,10,2,11);Rr(x,'#5a3820',10,10,2,11);Rr(x,'#8a5a34',0,8,15,3);Rr(x,'#b07a48',0,8,15,1);Rr(x,'#c8a64a',6,4,3,4);Pg(x,'#f8e0a0',[3,4,12,4,10,-1,5,-1]);Rr(x,'#fff4c8',6,0,3,2);Rr(x,'#f4f0e9',1,6,4,2);Rr(x,'#c8462c',1,6,4,1)})}
function rmTunnel(){return gjS('ctun',30,12,x=>{Rr(x,'#7a5aa0',2,1,26,9);for(let a=4;a<28;a+=4){Rr(x,'#5a3a80',a,1,1,9);Rr(x,'#a888c8',a+1,1,1,9)}Rr(x,'#c8b0e0',3,2,24,1);E(x,'#2a1a3a',2,5.5,2,4);E(x,'#9a7ac0',28,5.5,2,4.4)})}
function rmCush(){return gjS('cush',24,12,x=>{E(x,'#c8604a',7,7,7,4);E(x,'#e8806a',6,6,5,2.6);E(x,'#e8b46a',16,6,7,4);E(x,'#f8d48a',15,5,5,2.4);E(x,'#6a9ac8',11,3,6,3);E(x,'#8ab8e8',10,2,4,1.6);dot(x,'#f4f0e9',11,3)})}
function rmYarn(){return gjS('yarn',16,10,x=>{Pg(x,'#b07a40',[0,3,15,3,13,9,2,9]);for(let k=0;k<3;k++)Rr(x,'#8a5a2a',1,4+k*2,13,1);E(x,'#e8556a',4,2,3,2.4);E(x,'#4f7fc0',9,1.6,3,2.4);E(x,'#f2c94c',12,3,2.4,2);St(x,'#e8556a',1,[4,4,2,9])})}
function rmLampF(){return gjS('lampf',12,34,x=>{Rr(x,'#3a3a40',5,8,1,24);E(x,'#3a3a40',5,32,4,1.4);Pg(x,'#f4e0b0',[1,9,10,9,8,1,3,1]);Rr(x,'#e8c880',1,8,10,1);Rr(x,'#fff4d0',4,2,3,6)})}
function rmEntry(s,x){const m=MAPS2[s];const cx=Math.round(m.w/2),y0=m.h-30,w=30;for(let j=y0;j<m.h-5;j+=6)for(let i=cx-w;i<cx+w;i+=8){const o=((j-y0)/6%2)?4:0,a=i+o;if(a+7>cx+w+4)continue;const c=(a*7+j)%3?'#d8cfbd':'#c8bea8';Rr(x,'#9a8e78',a,j,8,6);Rr(x,c,a,j,7,5);Rr(x,'#ece4d4',a,j,7,1)}
 for(let k=0;k<4;k++){x.fillStyle=`rgba(40,24,12,${.12-k*.03})`;x.fillRect(cx-w,y0+k,w*2+4,1)}
 Rr(x,'#2a1d15',cx-19,m.h-13,38,9);Rr(x,'#8a3a2a',cx-18,m.h-12,36,7);Rr(x,'#b5483a',cx-17,m.h-11,34,5);for(let i=cx-15;i<cx+15;i+=4)dot(x,'#e8b13a',i,m.h-9,2,1);for(let i=cx-17;i<cx+17;i+=2)dot(x,'#d8c8a8',i,m.h-14)}
const RMF={cat:[['ch',44,76,'#8a6ab0'],['tb',74,80],['tun',236,118],['cush',286,106],['yarn',132,134],['lamp',24,62]],
 dog:[['ch',44,80,'#4a78a8'],['tb',74,84],['cush',288,104],['lamp',96,62]],
 buero:[['ch',22,90,'#6a8a4a'],['tb',50,94],['lamp',8,76]],
 flur:[['ch',96,96,'#b8604a'],['tb',124,100]]};
function rmFloorStuff(s,x){const L=RMF[s];if(!L)return;for(const[t,a,b,c]of L){const sp=t==='ch'?rmChair(c):t==='tb'?rmTable():t==='tun'?rmTunnel():t==='cush'?rmCush():t==='yarn'?rmYarn():rmLampF();gjSh(x,a+sp.width/2,b+sp.height-2,sp.width*.45,3,.28);x.drawImage(sp,a,b)}}
{const _re=roomExtra;roomExtra=function(s,x){const r=_re(s,x);if(['flur','cat','dog','buero'].includes(s)){rmEntry(s,x);rmFloorStuff(s,x)}return r}}
{const _so=solids;solids=function(s){const R=_so(s);const L=RMF[s];if(L)for(const[t,a,b]of L){if(t==='ch')R.push([a+1,b+12,a+25,b+26]);if(t==='tb')R.push([a+1,b+14,a+15,b+22]);if(t==='lamp')R.push([a+2,b+28,a+10,b+34])}return R}}
for(const k of['flur','cat','dog','buero'])RB[k]=null;
