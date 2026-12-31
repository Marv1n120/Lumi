/* ===================================================================================
   DORF DETAILS: Windmühle, Hühnerhof mit Stall und lebendigen Hühnern, Kita-Spielplatz,
   Kita-Vorplatz, Bahnhofsvorplatz, Sonnenblumen am Feldrand, Kürbisse beim Hof.
   Alles im detaillierten gfx-Stil (Licht von links oben, Schattierung, Muster).
   =================================================================================== */
/* ---------- kleine Helfer ---------- */
function ddPost(x,X0,by,h,c){Rr(x,'rgba(0,0,0,.2)',X0,by,4,2);Rr(x,c||'#6b4428',X0,by-h,3,h);Rr(x,gS(c||'#6b4428',1.25),X0,by-h,1,h);Rr(x,gS(c||'#6b4428',.7),X0+2,by-h,1,h);Rr(x,gS(c||'#6b4428',1.35),X0,by-h,3,1)}
function ddMesh(x,X0,Y0,w,h){for(let i=0;i<w;i+=3)for(let j=0;j<h;j+=3){dot(x,'rgba(200,205,210,.55)',X0+i+((j/3)%2?1:0),Y0+j)}Rr(x,'rgba(160,165,170,.7)',X0,Y0,w,1)}
function ddWire(x,X0,by,w,posts){Rr(x,'rgba(0,0,0,.12)',X0,by,w,2);ddMesh(x,X0,by-12,w,12);for(let i=X0;i<=X0+w;i+=posts)ddPost(x,i-1,by,14,'#7a5232');Rr(x,'#8a6440',X0,by-13,w+2,1)}
function ddFlower(x,a,b,c){dot(x,c,a,b-1);dot(x,c,a-1,b);dot(x,c,a+1,b);dot(x,c,a,b+1);dot(x,'#f2c94c',a,b)}
function ddTub(x,a,b,se,r){Rr(x,'rgba(0,0,0,.22)',a-7,b,15,2);Pg(x,'#a8582c',[a-7,b-9,a+7,b-9,a+5,b,a-5,b]);Rr(x,'#c8743c',a-7,b-9,14,2);Rr(x,'#8a4420',a-6,b-5,12,1);gBush(x,a,b-13,7,5,se,r,se==='so'||se==='fr'?'#e8556a':null)}
function ddKid(x,a,b,c,hair){E(x,'rgba(0,0,0,.22)',a,b,3,1);Rr(x,'#3a3a50',a-2,b-5,2,5);Rr(x,'#3a3a50',a+1,b-5,2,5);Rr(x,c,a-3,b-10,7,6);Rr(x,gS(c,.8),a+2,b-10,2,6);E(x,'#f0c8a0',a+.5,b-13,2.6,2.6);Rr(x,hair,a-2,b-16,5,2)}
/* ---------- Windmühle (Holländer) ---------- */
function ddMill(x,W,H,S){const b=H-2,cx=W/2,wi=S==='wi',r=rng(4711);
 // Sockel aus Feldsteinen
 gAshlar(x,cx-27,b-17,54,17,'#a49a88',r);Rr(x,'rgba(0,0,0,.22)',cx+8,b-17,19,17);Rr(x,'#7a7264',cx-27,b-17,54,1);
 // Turm: achteckig, Holzschindeln, verjüngt
 x.save();x.beginPath();x.moveTo(cx-24,b-17);x.lineTo(cx+24,b-17);x.lineTo(cx+14,b-78);x.lineTo(cx-14,b-78);x.closePath();x.clip();
 for(let j=b-78,row=0;j<b-17;j+=3,row++)for(let i=cx-26+(row%2)*3;i<cx+26;i+=6){const v=hdH(i,j,31);Rr(x,v<.3?'#a8916c':v>.7?'#c9b38c':'#b9a27c',i,j,6,3);Rr(x,'#8a7458',i,j+2,6,1);dot(x,'#7a654a',i,j+1)}
 Pg(x,'rgba(255,240,210,.18)',[cx-24,b-17,cx-10,b-17,cx-6,b-78,cx-14,b-78]);Pg(x,'rgba(30,20,10,.28)',[cx+8,b-17,cx+24,b-17,cx+14,b-78,cx+5,b-78]);
 [[-12,-6],[0,0],[12,6]].forEach(([a,c])=>St(x,'rgba(70,52,34,.55)',1,[cx+a*1.9,b-17,cx+c*1.6,b-78]));x.restore();
 // Galerie (Umgang) mit Geländer und Streben
 const gy=b-38;Rr(x,'rgba(0,0,0,.25)',cx-36,gy+3,72,2);Rr(x,'#6b4428',cx-36,gy,72,4);Rr(x,'#8a5a34',cx-36,gy,72,1);for(let i=cx-34;i<cx+36;i+=5)Rr(x,'#4a2c18',i,gy+1,1,3);
 [-30,-18,18,30].forEach(a=>St(x,'#5a3820',2,[cx+a,gy+4,cx+a*.55,gy+16]));
 for(let i=cx-35;i<=cx+35;i+=5){Rr(x,'#5a3820',i,gy-8,2,8);Rr(x,'#7a4a2a',i,gy-8,1,8)}Rr(x,'#5a3820',cx-36,gy-9,73,2);Rr(x,'#8a5a34',cx-36,gy-9,73,1);Rr(x,'#5a3820',cx-36,gy-4,73,1);
 // Fenster mit Läden und Blumenkasten
 const win=(a,y0)=>{Rr(x,'#3a2418',a-4,y0-1,9,10);gWin(x,a-3,y0,7,8,{});Rr(x,'#3d6a4a',a-7,y0,3,8);Rr(x,'#3d6a4a',a+5,y0,3,8);Rr(x,'#2a4a34',a-7,y0+4,3,1);Rr(x,'#2a4a34',a+5,y0+4,3,1)};
 win(cx-1,b-66);win(cx-9,b-32+3);
 if(!wi){Rr(x,'#7a4a2a',cx-13,b-20,12,3);for(let i=0;i<5;i++)ddFlower(x,cx-12+i*2.6,b-22,['#e8556a','#f4f0e6','#e8939e'][i%3])}
 // Tür mit Bogen, Bohlen, Beschlägen
 Rr(x,'#5a4a3a',cx+3,b-22,14,22);E(x,'#5a4a3a',cx+10,b-22,7,4);gDoor(x,cx+4,b-21,12,21,'#7a4a2a',{});Rr(x,'#2a2a2a',cx+5,b-16,5,1);Rr(x,'#2a2a2a',cx+5,b-7,5,1);dot(x,'#c8a040',cx+13,b-11,1,1);
 Rr(x,'#e8dcc0',cx+1,b-29,18,5);Rr(x,'#8a5a34',cx+1,b-29,18,1);ptxt(x,'MÜHLE',cx+2,b-28,'#4a2c18');
 // Kappe (bootsförmig, Schindeln)
 const ky=b-78;Pg(x,'#5a3a2a',[cx-19,ky+2,cx+19,ky+2,cx+14,ky-9,cx-14,ky-9]);E(x,'#5a3a2a',cx,ky-9,14,6);
 x.save();x.beginPath();x.moveTo(cx-19,ky+2);x.lineTo(cx+19,ky+2);x.lineTo(cx+14,ky-9);x.ellipse(cx,ky-9,14,6,0,0,Math.PI,true);x.closePath();x.clip();
 for(let j=ky-15,row=0;j<ky+3;j+=2,row++)for(let i=cx-20+(row%2)*2;i<cx+20;i+=4){const v=hdH(i,j,57);Rr(x,v<.4?'#6a3a2a':'#7e4634',i,j,4,2);dot(x,'#4a2418',i,j+1)}
 Pg(x,'rgba(255,220,190,.15)',[cx-19,ky+2,cx-6,ky+2,cx-4,ky-15,cx-14,ky-9]);Pg(x,'rgba(0,0,0,.25)',[cx+6,ky+2,cx+19,ky+2,cx+14,ky-9,cx+4,ky-15]);x.restore();
 Rr(x,'#3a2418',cx-19,ky+1,38,2);if(wi){E(x,'#f4f8fc',cx,ky-12,12,3.5);Rr(x,'#f4f8fc',cx-16,ky-6,32,2)}
 // Wellenkopf (Achse nach vorn)
 Rr(x,'#3a2418',cx-3,ky-9,6,6);Rr(x,'#5a3820',cx-2,ky-8,4,4);
 // Steert (Balken zum Drehen in den Wind) mit Kröte (Winde)
 St(x,'#4a2c18',3,[cx+12,ky-2,cx+40,b-4]);St(x,'#6b4428',1,[cx+12,ky-3,cx+40,b-5]);St(x,'#4a2c18',2,[cx+18,ky+12,cx+30,b-30]);
 E(x,'rgba(0,0,0,.25)',cx+41,b,6,2);E(x,'#5a3820',cx+41,b-6,5,5);E(x,'#8a5a34',cx+41,b-6,3,3);for(let k=0;k<6;k++){const t=k/6*Math.PI*2;St(x,'#4a2c18',1,[cx+41,b-6,cx+41+Math.cos(t)*6,b-6+Math.sin(t)*6])}
 // Mehlsäcke, Mühlstein, Karren
 [[cx-32,b-1],[cx-24,b],[cx-28,b-7]].forEach(([a,c])=>{E(x,'rgba(0,0,0,.2)',a,c+1,5,1.5);Rr(x,'#e8dcc0',a-4,c-8,8,8);E(x,'#e8dcc0',a,c-8,4,2);Rr(x,'#c8b898',a+2,c-8,2,8);Rr(x,'#a89878',a-2,c-9,4,1);dot(x,'#8a7a5a',a-1,c-5,2,1)});
 E(x,'rgba(0,0,0,.2)',cx-40,b+1,4,2);E(x,'#8a867e',cx-40,b-7,3,7);E(x,'#a8a49c',cx-41,b-7,2,6);dot(x,'#5a5650',cx-40,b-7,1,1);
 if(wi){Rr(x,'#f4f8fc',cx-36,gy-10,72,1);Rr(x,'#f4f8fc',cx-27,b-18,54,1)}}
function ddSails(now,wi){const cx=1480,cy=88,a=now/1700;
 for(let k=0;k<4;k++){const t=a+k*Math.PI/2,c=Math.cos(t),s=Math.sin(t),L=46,ex=cx+c*L,ey=cy+s*L*.92;
  St(X,'#3a2418',2,[cx,cy,ex,ey]);
  const nx=-s,ny=c,w=8,i0=.22;const P=q=>[cx+c*L*q,cy+s*L*.92*q];const[a0,b0]=P(i0),[a1,b1]=P(.98);
  // Tuch (im Winter eingerollt)
  if(!wi){Pg(X,'rgba(236,226,206,.95)',[a0,b0,a1,b1,a1+nx*w,b1+ny*w,a0+nx*w,b0+ny*w]);Pg(X,'rgba(160,140,110,.35)',[a0+nx*w*.6,b0+ny*w*.6,a1+nx*w*.6,b1+ny*w*.6,a1+nx*w,b1+ny*w,a0+nx*w,b0+ny*w])}
  for(let q=i0;q<=1.001;q+=.13){const[qx,qy]=P(q);St(X,'#5a4028',1,[qx,qy,qx+nx*w,qy+ny*w])}
  St(X,'#5a4028',1,[a0+nx*w,b0+ny*w,a1+nx*w,b1+ny*w]);St(X,'#5a4028',1,[a0+nx*w*.5,b0+ny*w*.5,a1+nx*w*.5,b1+ny*w*.5]);
  if(wi){const[m0,n0]=P(.6);St(X,'#d8ccb4',2,[a0+nx*2,b0+ny*2,a1+nx*2,b1+ny*2]);dot(X,'#f4f8fc',m0,n0,2,1)}}
 E(X,'#2a1810',cx,cy,4.5,4.5);E(X,'#6b4428',cx,cy,2.5,2.5);dot(X,'#c8a040',cx-1,cy-1,1,1)}
/* ---------- Hühnerstall ---------- */
function ddCoop(x,W,H,S){const b=H-2,wi=S==='wi',r=rng(616),L=4,w=W-8;
 // Stelzen und Rampe
 [L+3,L+w-6].forEach(a=>ddPost(x,a,b,12,'#5a3820'));
 E(x,'rgba(0,0,0,.25)',L+w/2,b+1,w/2,3);
 // Stallkörper (Bretter)
 gPlank(x,L,b-38,w,26,'#b0663a',r,false);Rr(x,'rgba(0,0,0,.18)',L+w-10,b-38,10,26);Rr(x,'#7a4026',L,b-13,w,2);
 // Nestkasten seitlich mit Klappe
 gPlank(x,L-3,b-30,10,14,'#9a5632',r,true);Rr(x,'#6a3420',L-4,b-32,12,3);Rr(x,'#8a4a2a',L-4,b-32,12,1);dot(x,'#c8c8c8',L+1,b-28,2,1);
 // Fenster mit Gitter
 Rr(x,'#3a2418',L+w-17,b-33,10,9);Rr(x,'#2a3a4a',L+w-16,b-32,8,7);for(let i=0;i<8;i+=2)Rr(x,'#8a8a8a',L+w-16+i,b-32,1,7);Rr(x,'#8a8a8a',L+w-16,b-29,8,1);
 // Schlupfloch mit Schiebetür und Rampe
 Rr(x,'#2a1810',L+w/2-5,b-23,9,10);E(x,'#2a1810',L+w/2-.5,b-23,4.5,3);Rr(x,'#c8743c',L+w/2-6,b-31,11,6);Rr(x,'#e09050',L+w/2-6,b-31,11,1);
 Pg(x,'#8a5a34',[L+w/2-5,b-13,L+w/2+4,b-13,L+w/2+10,b+1,L+w/2,b+1]);for(let k=0;k<5;k++){const t=k/5;Rr(x,'#5a3820',L+w/2-4+t*9,b-12+t*13,7,1)}
 // Dach (Ziegel rot) mit Überstand
 const ry=b-38;Pg(x,'#8a2a1e',[L-6,ry+2,L+w+6,ry+2,L+w/2,ry-16]);
 x.save();x.beginPath();x.moveTo(L-6,ry+2);x.lineTo(L+w+6,ry+2);x.lineTo(L+w/2,ry-16);x.closePath();x.clip();for(let j=ry-16,row=0;j<ry+3;j+=3,row++)for(let i=L-8+(row%2)*3;i<L+w+8;i+=6){Rr(x,hdH(i,j,88)<.5?'#b8402c':'#a83a28',i,j,6,3);Rr(x,'#7a2418',i,j+2,6,1)}
 Pg(x,'rgba(0,0,0,.22)',[L+w/2,ry-16,L+w+6,ry+2,L+w/2,ry+2]);x.restore();Rr(x,'#5a1a10',L-6,ry+1,w+12,2);
 if(wi){Pg(x,'#f4f8fc',[L-5,ry,L+w/2,ry-16,L+w/2,ry-12,L-2,ry+1]);Pg(x,'#e4ecf4',[L+w/2,ry-16,L+w+5,ry,L+w+2,ry+1,L+w/2,ry-12])}
 // Firsthahn (Wetterfahne)
 Rr(x,'#3a3a40',L+w/2,ry-24,1,8);Pg(x,'#3a3a40',[L+w/2-3,ry-24,L+w/2+4,ry-26,L+w/2+3,ry-22]);
 // Schild
 Rr(x,'#f4e3c1',L+4,b-37,14,5);Rr(x,'#8a5a34',L+4,b-37,14,1);dot(x,'#c8462c',L+8,b-35,1,1);dot(x,'#c8462c',L+12,b-35,1,1)}
/* ---------- Hühner ---------- */
const HCOL=[['#b8642a','#8a4a1e','#d88a4a'],['#f4f0e6','#d8d0c0','#ffffff'],['#2a2a2e','#3a3a44','#4a6a5a'],['#c8a070','#a07a4a','#e0c090'],['#b8642a','#8a4a1e','#d88a4a'],['#e8e0d0','#a8a098','#fffaf0']];
const HENS=[];(()=>{for(let i=0;i<6;i++)HENS.push({x:574+i*15,y:956+(i%3)*8,tx:0,ty:0,w:Math.random()*2,st:'idle',t:0,c:i,d:1});HENS.push({x:640,y:968,tx:0,ty:0,w:1,st:'idle',t:0,c:9,d:-1,roo:1});
 for(let i=0;i<3;i++)HENS.push({x:580+i*6,y:966,ch:1,m:0,o:[[-6,3],[-9,-2],[-4,6]][i],d:1})})();
function ddHen(h,now,k){const x0=Math.round(h.x),y0=Math.round(h.y),d=h.d,roo=h.roo,C=roo?['#c8462c','#8a2a1e','#e8a33a']:HCOL[h.c%HCOL.length];
 const walk=h.st==='walk',peck=h.st==='peck'&&Math.floor(now/170+k)%3!==0,scr=h.st==='scr',flap=h.st==='flap',crow=h.st==='crow';
 const st=walk?Math.floor(now/110+k)%2:0;
 E(X,'rgba(0,0,0,.22)',x0,y0+1,5,1.5);
 // Beine
 const lg='#e8a33a';Rr(X,lg,x0-1-(st?1:0)+(scr&&Math.floor(now/120)%2?-d:0),y0-3,1,3);Rr(X,lg,x0+1+(st?1:0),y0-3,1,3);dot(X,lg,x0-2,y0,2,1);dot(X,lg,x0+1,y0,2,1);
 const by=y0-6-(walk&&st?1:0);
 // Schwanz
 if(roo){Pg(X,'#1a2a24',[x0-d*4,by-1,x0-d*9,by-9,x0-d*7,by-3]);Pg(X,'#2a4a3a',[x0-d*3,by,x0-d*10,by-5,x0-d*8,by]);St(X,'#3a6a4a',1,[x0-d*5,by-2,x0-d*9,by-8])}
 else{Pg(X,C[1],[x0-d*4,by-1,x0-d*7,by-6,x0-d*6,by+1]);dot(X,C[0],x0-d*6,by-4,1,2)}
 // Körper
 E(X,C[0],x0,by,5,3.6);E(X,C[2],x0+d,by-1.5,2.5,1.4);E(X,gS(C[0],.85),x0,by+2,4,1.4);
 // Flügel
 if(flap){Pg(X,C[1],[x0-d*1,by-2,x0-d*6,by-8+Math.sin(now/40)*3,x0+d*2,by-3])}else{E(X,C[1],x0-d*.5,by,3,2);dot(X,gS(C[1],.75),x0-d*2,by+1,3,1)}
 // Hals und Kopf
 const hx=peck?x0+d*6:x0+d*4,hy=peck?y0-3:crow?by-8:by-5;
 if(roo&&!peck)Pg(X,C[2],[x0+d*2,by-2,hx-d*1,hy+1,hx+d*1,hy+2,x0+d*4,by]);else St(X,C[0],2,[x0+d*3,by-2,hx,hy+1]);
 E(X,roo?C[2]:C[0],hx,hy,2.2,2);dot(X,'#1a1a1a',hx+d*1,hy-1,1,1);
 // Kamm, Kehllappen, Schnabel
 const cm='#d8342a';dot(X,cm,hx-1,hy-3,1,1);dot(X,cm,hx,hy-3-(roo?1:0),1,1+(roo?1:0));dot(X,cm,hx+1,hy-3,1,1);if(roo){dot(X,cm,hx-2,hy-3,1,1);dot(X,cm,hx-1,hy-4,1,1)}
 dot(X,cm,hx+d*1,hy+2,1,1+(roo?1:0));Pg(X,'#e8b13a',[hx+d*2,hy-1,hx+d*4,hy,hx+d*2,hy+1]);if(crow)Pg(X,'#e8b13a',[hx+d*2,hy,hx+d*4,hy+2,hx+d*2,hy+1]);
 if(crow){St(X,'rgba(255,255,255,.8)',1,[hx+d*6,hy-2,hx+d*9,hy-4]);St(X,'rgba(255,255,255,.8)',1,[hx+d*6,hy,hx+d*10,hy]);St(X,'rgba(255,255,255,.8)',1,[hx+d*6,hy+2,hx+d*9,hy+4])}
 // aufgepickte Körner
 if(peck&&Math.floor(now/170+k)%3===1)dot(X,'#e8c86a',hx+d*3,y0,1,1)}
function ddChick(c,now,k){const x0=Math.round(c.x),y0=Math.round(c.y),d=c.d,st=Math.floor(now/90+k)%2;E(X,'rgba(0,0,0,.2)',x0,y0+1,2.5,1);dot(X,'#e8a33a',x0-1,y0-1+st,1,1);dot(X,'#e8a33a',x0+1,y0-1+(1-st),1,1);E(X,'#f6d84a',x0,y0-3,2.6,2);E(X,'#fff08a',x0+d,y0-5,1.8,1.7);dot(X,'#1a1a1a',x0+d*2,y0-6,1,1);dot(X,'#e88a2a',x0+d*3,y0-5,1,1)}
function ddHens(list,now,wi){const RX0=570,RX1=662,RY0=950,RY1=982,dt=.016;
 HENS.forEach((h,k)=>{
  if(h.ch){const m=HENS[h.m],gx=m.x+h.o[0]*(m.d||1),gy=m.y+h.o[1],dx=gx-h.x,dy=gy-h.y,dd=Math.hypot(dx,dy);if(dd>1.5){h.x+=dx/dd*Math.min(dd,.6);h.y+=dy/dd*Math.min(dd,.6);if(Math.abs(dx)>.3)h.d=dx<0?-1:1}list.push({y:h.y,f:()=>ddChick(h,now,k)});return}
  if(h.w>0){h.w-=dt;if(h.w<=0)h.st='idle'}
  else if(h.st==='walk'){const dx=h.tx-h.x,dy=h.ty-h.y,dd=Math.hypot(dx,dy);if(dd<1){const r=Math.random();h.st=r<.5?'peck':r<.75?'scr':h.roo&&r<.9?'crow':r<.95?'flap':'idle';h.w=h.st==='flap'?.6:h.st==='crow'?1.2:1.5+Math.random()*2.5}else{const sp=h.roo?.32:.4;h.x+=dx/dd*sp;h.y+=dy/dd*sp;h.d=dx<0?-1:1}}
  else{h.tx=RX0+Math.random()*(RX1-RX0);h.ty=RY0+Math.random()*(RY1-RY0);if(Math.random()<.25){h.tx=h.x+(Math.random()*24-12);h.ty=h.y+(Math.random()*10-5)}h.tx=Math.max(RX0,Math.min(RX1,h.tx));h.ty=Math.max(RY0,Math.min(RY1,h.ty));h.st='walk'}
  list.push({y:h.y,f:()=>ddHen(h,now,k)})});
 // Eier im Nest ab und zu, Federchen
 const f=(now/2600)%1;if(f<.5&&!wi){const fx=600+Math.sin(now/3000)*30,fy=956+f*20;list.push({y:fy,f:()=>{dot(X,'rgba(255,255,255,.8)',fx+Math.sin(now/200)*2,fy,2,1)}})}}
/* ---------- Spielplatz-Geräte (Animation) ---------- */
function ddPlayAnim(list,now,wi,n){if(n)return;
 // Schaukeln
 [[306,1],[330,0]].forEach(([a,busy],i)=>{const sw=Math.sin(now/(busy?520:1400)+i)*(busy?.55:.12),L=24,top=518,sx=a+Math.sin(sw)*L,sy=top+Math.cos(sw)*L;
  list.push({y:548,f:()=>{St(X,'#8a8a90',1,[a-3,top,sx-3,sy]);St(X,'#8a8a90',1,[a+3,top,sx+3,sy]);Rr(X,'#c8462c',Math.round(sx-4),Math.round(sy),9,2);Rr(X,'#8a2a1e',Math.round(sx-4),Math.round(sy)+2,9,1);
   if(busy&&!wi){const kx=Math.round(sx),ky=Math.round(sy);Rr(X,'#4f7fc0',kx-2,ky-6,5,6);E(X,'#f0c8a0',kx,ky-8,2.4,2.4);Rr(X,'#7a3a1a',kx-2,ky-11,5,2);Rr(X,'#3a3a50',kx-2+(Math.sin(sw)>0?1:-1),ky+1,4,3)}}})});
 // Wippe
 const t=Math.sin(now/700)*3.5;list.push({y:546,f:()=>{const cx=250,cy=538;Rr(X,'#5a3820',cx-3,cy-1,6,8);Pg(X,'#3d7ab8',[cx-20,cy-2+t,cx+20,cy-2-t,cx+20,cy+1-t,cx-20,cy+1+t]);Rr(X,'#f2c94c',cx-19,cy-5+t,2,4);Rr(X,'#f2c94c',cx+17,cy-5-t,2,4);
  if(!wi){ddKid(X,cx-15,cy-1+t,'#e8556a','#e8c86a');ddKid(X,cx+15,cy-1-t,'#5fa444','#3a2418')}}});
 // Federwippe-Pferd
 const s=Math.sin(now/300)*1.5;list.push({y:600,f:()=>{const a=392,b=600;Rr(X,'#9a9aa0',a-1,b-6,2,6);E(X,'rgba(0,0,0,.2)',a,b,5,1.5);X.save();X.translate(a,b-6);X.rotate(s*.08);Rr(X,'#f2c94c',-7,-7,13,5);E(X,'#f2c94c',6,-10,3,3);Rr(X,'#c8462c',-2,-10,3,3);dot(X,'#1a1a1a',7,-11,1,1);Rr(X,'#e8a33a',-8,-6,2,3);X.restore()}})}
/* ---------- Hintergrund-Ergänzungen ---------- */
{const _p=DW.post;DW.post=(x,inn,r,S)=>{_p(x,inn,r,S);const wi=S==='wi',R=rng(5150),se=S;
 /* === Kita-Garten mit Spielplatz (214..404 x 494..624) === */
 gGrass(x,214,494,190,130,GSA(),R,!wi);
 // Fallschutz-Rindenmulch unter den Geräten
 const mulch=(X0,Y0,w,h)=>{x.save();x.beginPath();x.ellipse(X0+w/2,Y0+h/2,w/2,h/2,0,0,7);x.clip();gN(x,X0,Y0,w,h,wi?'#e4e8ee':'#9a6a44',.12,R,2);for(let i=0;i<w*h/14;i++)dot(x,wi?'#f4f8fc':(R()<.5?'#7a4a2a':'#b8865a'),X0+R()*w,Y0+R()*h,2,1);x.restore()};
 mulch(286,522,76,40);mulch(346,512,64,56);mulch(224,524,56,28);
 // Pflasterweg vom Tor zur Kita-Tür und Kreide-Hüpfkästchen
 gPav(x,298,560,16,66,wi?'#d8dce2':'#c8bca8',R,8,6);gPav(x,314,600,150,14,wi?'#d8dce2':'#c8bca8',R,8,6);
 if(!wi){const hk=(a,b,c,t)=>{St(x,c,1,[a,b,a+6,b,a+6,b+6,a,b+6,a,b]);dot(x,c,a+2,b+2,2,2)};[[302,562],[302,569],[302,576],[302,583]].forEach(([a,b],i)=>hk(a,b,['#f4f4f4','#f2c94c','#e8939e','#7ab0e0'][i]));
  St(x,'#f2c94c',1,[350,606,354,604]);E(x,'rgba(242,201,76,.9)',380,607,3,2);for(let k=0;k<8;k++){const t=k/8*Math.PI*2;St(x,'#f2c94c',1,[380+Math.cos(t)*4,607+Math.sin(t)*2.5,380+Math.cos(t)*6,607+Math.sin(t)*3.5])}St(x,'#7ab0e0',1,[420,606,428,606,432,603]);St(x,'#e8939e',1,[440,605,444,603,448,605,444,608,440,605])}
 // Sandkasten mit Holzrand
 const SX=226,SY=572,SW=60,SH=34;Rr(x,'rgba(0,0,0,.2)',SX+2,SY+SH,SW,3);gPlank(x,SX,SY,SW,4,'#a8693a',R,true);gPlank(x,SX,SY+SH-4,SW,4,'#8a5a34',R,true);gPlank(x,SX,SY,4,SH,'#9a6236',R,false);gPlank(x,SX+SW-4,SY,4,SH,'#9a6236',R,false);
 gN(x,SX+4,SY+4,SW-8,SH-8,wi?'#eef3f8':'#e8d09a',.1,R,1);if(!wi){for(let i=0;i<40;i++)dot(x,R()<.5?'#d4b880':'#f4e0b0',SX+5+R()*(SW-10),SY+5+R()*(SH-10));
  E(x,'#d4b880',SX+40,SY+16,9,5);Rr(x,'#c8a868',SX+34,SY+10,4,6);Rr(x,'#c8a868',SX+42,SY+9,4,7);Pg(x,'#c8462c',[SX+36,SY+6,SX+40,SY+8,SX+36,SY+10]);
  Pg(x,'#e8556a',[SX+10,SY+20,SX+18,SY+20,SX+17,SY+27,SX+11,SY+27]);St(x,'#c8462c',1,[SX+10,SY+20,SX+14,SY+16,SX+18,SY+20]);Rr(x,'#f2c94c',SX+20,SY+24,1,7);Rr(x,'#f2c94c',SX+19,SY+30,3,2);
  Rr(x,'#4f7fc0',SX+24,SY+9,10,5);Rr(x,'#3a5a8a',SX+30,SY+6,4,4);E(x,'#2a2a2a',SX+26,SY+14,1.6,1.6);E(x,'#2a2a2a',SX+32,SY+14,1.6,1.6)}
 // Sonnensegel über dem Sandkasten
 Pg(x,'rgba(244,240,230,.55)',[SX-2,SY-8,SX+SW+2,SY-4,SX+SW-6,SY+12,SX+6,SY+8]);[[SX-2,SY-8],[SX+SW+2,SY-4]].forEach(([a,b])=>ddPost(x,a,b+40,40,'#8a8a90'));
 DW.sol.push([SX,SY+SH-4,SX+SW,SY+SH],[SX,SY,SX+4,SY+SH],[SX+SW-4,SY,SX+SW,SY+SH]);
 // Schaukelgestell (A-Rahmen)
 [[292,1],[344,-1]].forEach(([a,s])=>{St(x,'#6b4428',3,[a,518,a-s*6,552]);St(x,'#6b4428',3,[a,518,a+s*6,552]);St(x,'#8a5a34',1,[a-1,518,a-s*6-1,552]);Rr(x,'#5a3820',a-s*6-2,551,5,2);Rr(x,'#5a3820',a+s*6-2,551,5,2)});
 Rr(x,'#5a3820',288,515,60,4);Rr(x,'#8a5a34',288,515,60,1);[300,312,324,336].forEach(a=>Rr(x,'#c8c8c8',a-1,518,3,2));
 DW.sol.push([284,548,300,553],[336,548,352,553]);
 // Kletterturm mit Dach, Leiter und Rutsche
 const TX=356,TY=556;E(x,'rgba(0,0,0,.2)',TX+16,TY+1,20,3);[TX,TX+26].forEach(a=>{Rr(x,'#5a3820',a,TY-40,4,40);Rr(x,'#7a4a2a',a,TY-40,1,40)});
 gPlank(x,TX,TY-26,30,4,'#a8693a',R,true);Rr(x,'#6b4428',TX,TY-22,30,1);
 for(let i=TX+2;i<TX+28;i+=4)Rr(x,'#c8462c',i,TY-36,2,10);Rr(x,'#a8382a',TX,TY-37,30,2);
 Pg(x,'#c8462c',[TX-4,TY-40,TX+34,TY-40,TX+15,TY-56]);Pg(x,'#a8382a',[TX+15,TY-56,TX+34,TY-40,TX+15,TY-40]);for(let j=TY-52;j<TY-40;j+=3)Rr(x,'rgba(0,0,0,.12)',TX+15-(j-TY+56)*1.1,j,(j-TY+56)*2.2,1);Rr(x,'#f2c94c',TX+14,TY-60,1,5);Pg(x,'#f2c94c',[TX+15,TY-60,TX+20,TY-58,TX+15,TY-56]);
 for(let j=TY-24;j<TY;j+=5)Rr(x,'#8a5a34',TX+4,j,8,2);Rr(x,'#5a3820',TX+3,TY-24,2,24);Rr(x,'#5a3820',TX+12,TY-24,2,24);
 Pg(x,'#f2c94c',[TX+28,TY-26,TX+36,TY-26,TX+50,TY-2,TX+42,TY-2]);Pg(x,'#e8b13a',[TX+31,TY-26,TX+36,TY-26,TX+50,TY-2,TX+45,TY-2]);St(x,'#c89a2a',1,[TX+28,TY-27,TX+42,TY-3]);St(x,'#c89a2a',1,[TX+36,TY-27,TX+50,TY-3]);Rr(x,'#e8b13a',TX+40,TY-2,12,2);
 if(wi){Pg(x,'#f4f8fc',[TX-3,TY-41,TX+15,TY-56,TX+15,TY-52,TX,TY-40])}
 // Kletterwand mit bunten Griffen
 Rr(x,'#6b4428',TX+1,TY-20,1,1);[[TX+20,TY-18,'#e8556a'],[TX+23,TY-12,'#4f7fc0'],[TX+19,TY-7,'#5fa444'],[TX+24,TY-3,'#f2c94c']].forEach(([a,b,c])=>{Rr(x,'#c9a06a',TX+17,TY-24,10,24);dot(x,c,a,b,2,2)});
 DW.sol.push([TX-1,TY-4,TX+30,TY+1],[TX+40,TY-4,TX+52,TY]);
 // Hochbeete der Kita-Gruppen mit Schildchen
 [[226,506,'#e8556a'],[256,506,'#4f7fc0']].forEach(([a,b,c],i)=>{Rr(x,'rgba(0,0,0,.2)',a+1,b+10,26,2);gPlank(x,a,b,26,10,'#9a6236',R,true);Rr(x,'#5a3a20',a+2,b+1,22,3);if(!wi)for(let k=0;k<6;k++){const px=a+4+k*4;if(i===0){Rr(x,'#3d7a34',px,b-3,1,4);ddFlower(x,px,b-4,['#e8556a','#f2c94c','#c9a6d8'][k%3])}else{E(x,'#4f8a36',px,b-1,2,2);if(k%2)dot(x,'#c8462c',px,b-2,1,1)}}else Rr(x,'#f4f8fc',a+2,b,22,2);Rr(x,'#f4e3c1',a+9,b+3,8,4);dot(x,c,a+12,b+5,2,1)});
 DW.sol.push([226,508,282,517]);
 // Bank und Kindertisch
 gBench(x,384,580,18,wi);Rr(x,'rgba(0,0,0,.2)',236,620,22,2);Rr(x,'#5fa444',237,612,20,3);Rr(x,'#3d7a34',237,615,20,1);[239,253].forEach(a=>Rr(x,'#5a3820',a,615,2,5));[[232,618],[262,618]].forEach(([a,b])=>{Rr(x,'#f2c94c',a-2,b-3,5,3);Rr(x,'#c89a2a',a-2,b,1,2);Rr(x,'#c89a2a',a+2,b,1,2)});
 // Bobbycar und Dreirad
 if(!wi){Rr(x,'#c8462c',268,590,10,4);E(x,'#1a1a1a',269,595,1.6,1.6);E(x,'#1a1a1a',276,595,1.6,1.6);Rr(x,'#2a2a2a',275,587,1,3);gBike&&0;
  E(x,'#1a1a1a',332,594,3,3);E(x,'#4a4a4a',332,594,1.6,1.6);E(x,'#1a1a1a',342,596,2,2);E(x,'#1a1a1a',338,596,2,2);St(x,'#4f7fc0',2,[332,594,338,588,342,594]);Rr(x,'#2a2a2a',336,586,4,1)}
 // Zaun: weißer Lattenzaun mit Tor, dahinter Hecke
 gBush(x,309,496,98,6,se,R,se==='fr'?'#f4f0e6':null);for(let i=214;i<=404;i+=5){if(i>296&&i<316)continue;Rr(x,'rgba(0,0,0,.18)',i+1,625,3,2);Rr(x,'#5a5a5a',i-1,613,5,12);Rr(x,wi?'#fafcff':'#ffffff',i,614,3,11);Pg(x,wi?'#fafcff':'#ffffff',[i,614,i+3,614,i+1.5,612])}
 [[214,296],[316,404]].forEach(([a,b])=>{Rr(x,'#e8e4dc',a,617,b-a+3,2);Rr(x,'#e8e4dc',a,621,b-a+3,2);DW.sol.push([a-1,620,b+4,625])});
 Rr(x,'#3d7ab8',295,608,3,18);Rr(x,'#3d7ab8',314,608,3,18);Pg(x,'#f2c94c',[295,608,316,608,306,602]);Rr(x,'#f4e3c1',299,604,14,4);
 [[214,500,214,624],[404,500,404,624]].forEach(([a,b,c,d])=>{for(let j=b;j<d;j+=6){Rr(x,'#5a5a5a',a-1,j,4,6);Rr(x,wi?'#fafcff':'#ffffff',a,j,2,5)}DW.sol.push([a-2,b,a+3,d])});
 /* === Kita-Vorplatz (vor dem Gebäude 458..582) === */
 gPav(x,470,614,100,14,wi?'#d8dce2':'#d8ccb4',R,10,7);
 ddTub(x,474,622,se,R);ddTub(x,566,622,se,R);
 // Kinderwagen-Parkplatz und Laufrad-Ständer
 if(!wi){[[584,620,'#4f7fc0'],[596,621,'#e8939e']].forEach(([a,b,c])=>{E(x,'rgba(0,0,0,.2)',a,b+1,6,1.5);E(x,'#2a2a2a',a-3,b-1,2,2);E(x,'#2a2a2a',a+4,b-1,2,2);Rr(x,c,a-4,b-8,9,5);E(x,c,a-3,b-8,3,4);Rr(x,'#3a3a3a',a+4,b-11,1,6);Rr(x,'#3a3a3a',a+4,b-11,3,1)})}
 for(let i=0;i<4;i++){const a=440+i*7;Rr(x,'#8a8a90',a,614,1,8)}Rr(x,'#8a8a90',440,614,22,1);if(!wi){gBike(x,441,622,'#e8556a')}
 /* === Bahnhof: Vorplatz am Haltepunkt (214..404 x 916..974) === */
 gCob(x,214,918,190,30,wi?'#d0d6de':'#b8ae9e',R,5);gCurb(x,214,918,190,'#8a8478');gCurb(x,214,947,190,'#8a8478');
 gCob(x,196,928,24,22,wi?'#d0d6de':'#b8ae9e',R,5);
 // Fahrradständer mit Rädern
 for(let i=0;i<5;i++){const a=232+i*9;Rr(x,'#7a7f88',a,936,1,8);Rr(x,'#7a7f88',a,936,6,1)}Rr(x,'#5a5f68',230,944,46,1);if(!wi){gBike(x,234,946,'#4f7fc0');gBike(x,252,947,'#c8462c')}
 // Fahrkartenautomat
 Rr(x,'rgba(0,0,0,.25)',362,946,12,2);Rr(x,'#3d6a4a',362,924,12,22);Rr(x,'#5a8a5a',362,924,12,1);Rr(x,'#1a2a3a',364,927,8,6);Rr(x,'#8ad0f0',365,928,6,4);Rr(x,'#f2c94c',364,936,8,2);Rr(x,'#2a2a2a',366,940,4,1);
 // Fahrplan-Vitrine
 Rr(x,'#5a5a64',384,926,2,20);Rr(x,'#5a5a64',398,926,2,20);Rr(x,'#e8e4dc',383,920,18,13);Rr(x,'#3d6a4a',383,920,18,2);for(let j=924;j<932;j+=2)Rr(x,'#8a8478',386,j,12,1);
 // Blumenkübel, Mülleimer
 ddTub(x,222,944,se,R);ddTub(x,346,946,se,R);gBin(x,296,946,'#3d6a4a');
 // Bahnsteigkante und Schild mit Ortsnamen
 for(let i=232;i<388;i+=6)dot(x,'#e8c86a',i,RAIL-17,3,1);
 Rr(x,'#5a5a64',204,RAIL-44,2,30);Rr(x,'#5a5a64',236,RAIL-44,2,30);Rr(x,'#f4f4f4',200,RAIL-50,42,10);Rr(x,'#2a4a8a',201,RAIL-49,40,8);ptxt(x,'LINDENAU',205,RAIL-47,'#ffffff');
 DW.sol.push([360,942,376,947],[382,942,402,946],[200,RAIL-17,242,RAIL-12]);
 /* === Sonnenblumen am Feldrand (Feld liegt jetzt am Feldweg) === */
 if(S==='so'||S==='he'){for(let i=0;i<14;i++)sunflowerBig(x,218+i*7,792+(i%2)*2)}
 dPicket(x,212,312,854,true);
 /* === Kürbisfeld am Hof: Kürbisse groß, Handkarren === */
 if(S==='he'){for(let i=0;i<9;i++){const a=906+(i%5)*20+(i>4?10:0),b=956+(i>4?18:0);E(x,'rgba(0,0,0,.2)',a,b+3,6,2);E(x,'#d8741c',a,b,6,4.5);E(x,'#e88a2a',a-1,b-1,3,2.5);for(let k=-4;k<=4;k+=3)Rr(x,'#b85c14',a+k,b-3,1,6);Rr(x,'#4a6a2a',a,b-6,2,3)}}
 (()=>{const a=1020,b=944;E(x,'rgba(0,0,0,.2)',a+4,b+1,12,2);Rr(x,'#8a5a34',a-6,b-8,20,7);Rr(x,'#a8693a',a-6,b-8,20,1);E(x,'#2a2a2a',a+4,b-1,4,4);E(x,'#6b4428',a+4,b-1,2,2);St(x,'#5a3820',2,[a+14,b-6,a+24,b-2]);if(S==='he'){E(x,'#d8741c',a,b-10,4,3);E(x,'#e88a2a',a+7,b-10,4,3)}})();
 /* === Hühnerhof (560..712 x 938..988): Scharrboden, Futtertrog, Tränke, Strohballen === */
 gN(x,560,938,152,50,wi?'#e8eef4':'#b89a6a',.12,R,2);for(let i=0;i<220;i++){const a=562+R()*148,b=940+R()*46;dot(x,wi?'#f4f8fc':R()<.35?'#e8c86a':R()<.6?'#a07a4a':'#c8a878',a,b,R()<.3?2:1,1)}
 if(!wi)for(let i=0;i<14;i++){const a=566+R()*100,b=944+R()*38;St(x,'#d8b860',1,[a,b,a+3,b-1])}
 // Futtertrog und Tränke
 Rr(x,'rgba(0,0,0,.2)',596,974,24,2);Pg(x,'#8a5a34',[594,966,622,966,618,974,598,974]);Rr(x,'#e8c86a',597,967,22,2);for(let i=0;i<8;i++)dot(x,'#c8a040',598+i*3,967,1,1);Rr(x,'#5a3820',594,966,28,1);
 Rr(x,'rgba(0,0,0,.2)',644,980,10,2);E(x,'#9aa4ae',649,978,6,2);Rr(x,'#b8c2cc',645,968,8,10);E(x,'#d8e0e8',649,968,4,1.5);Rr(x,'#8a949e',651,968,2,10);E(x,'#6ab0e0',649,978,4,1.2);
 // Strohballen und Eierkorb
 Rr(x,'rgba(0,0,0,.2)',566,986,20,2);Rr(x,'#d8b860',566,976,20,10);Rr(x,'#c8a040',566,976,20,1);for(let i=568;i<586;i+=3)Rr(x,'#b8902a',i,977,1,9);Rr(x,'#8a6a2a',566,980,20,1);if(wi)Rr(x,'#f4f8fc',566,975,20,2);
 if(!wi){E(x,'#8a5a34',590,986,5,2.5);St(x,'#6b4428',1,[586,986,590,981,594,986]);[[588,985],[591,984],[592,986]].forEach(([a,b])=>E(x,'#f4ead8',a,b,1.4,1.1))}
 // Maschendrahtzaun mit Holzpfosten, Tor oben
 ddWire(x,560,940,44,11);ddWire(x,622,940,90,11);ddWire(x,560,988,152,11);
 for(let j=942;j<=988;j+=10){ddPost(x,558,j,12,'#7a5232');ddPost(x,710,j,12,'#7a5232')}for(let j=940;j<988;j+=2)dot(x,'rgba(200,205,210,.55)',559+((j/2)%2),j);for(let j=940;j<988;j+=2)dot(x,'rgba(200,205,210,.55)',711-((j/2)%2),j);
 Rr(x,'#8a5a34',604,930,2,12);Rr(x,'#8a5a34',620,930,2,12);Rr(x,'#a8693a',606,932,14,2);Rr(x,'#a8693a',606,937,14,2);St(x,'#a8693a',1,[606,939,620,932]);
 DW.sol.push([558,936,606,942],[620,936,714,942],[558,984,714,990],[556,936,562,990],[708,936,714,990],[594,966,622,974],[644,968,654,980],[566,976,586,986]);
 // Hinweisschild am Hof
 wSign(x,724,946,'FRISCHE EIER',1)}}
/* ---------- Sprites: Mühle neu, Hühnerstall ---------- */
(()=>{const m=DW.spr.find(p=>p.key==='mill2');if(m){m.key='mill3';m.cw=110;m.ch=126;m.draw=ddMill;m.sol=[1452,150,1508,170]}})();
wlSpr(DW,{x:690,y:984,t:'coop',key:'coop2',cw:56,ch:62,sol:[666,962,714,985],fade:1,shadow:1,draw:ddCoop});
{const _a=DW.anim;DW.anim=(list,now)=>{_a(list,now);try{ddPlayAnim(list,now,season()==='wi',isNight())}catch(e){console.error(e)}}}
