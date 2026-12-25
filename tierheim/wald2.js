/* ===== Großer, offener Wald: viele Baumarten, Bach mit Brücke, Waldteich, Lichtungen, Felswand mit Höhle, Hochsitz ===== */
MAPS2.wald.w=1280;MAPS2.wald.h=880;
LIGHTS.wald=[[280,190,70],[560,470,50],[1080,250,40],[190,650,40]];
const WD={P1:[[640,880],[636,820],[600,750],[520,690],[430,630],[350,540],[300,430],[285,330],[280,250]],
 P2:[[600,750],[700,720],[800,690],[900,640],[980,560],[1040,460],[1070,380],[1080,300]],
 BR:[[760,0],[740,90],[780,180],[750,300],[790,420],[770,540],[808,650],[798,760],[830,880]],
 BRG:[802,690],PO:[190,650,78,44],C1:[280,185,118,66],C2:[560,470,84,52],HS:[1150,610],ENT:[640,880]};
function cliffB(x){return 262+Math.round(16*Math.sin(x/41)+7*Math.sin(x/13+1))}           // Fuß der Felswand
function cliffH(x){return Math.round(86*Math.min(1,Math.max(0,(x-930)/70)))}               // Höhe der Wand
const WCAVE=(()=>{const b=cliffB(1080);return{x:1080,y:b}})();
function dSeg(px,py,a,b,c,d){const vx=c-a,vy=d-b,t=Math.max(0,Math.min(1,((px-a)*vx+(py-b)*vy)/(vx*vx+vy*vy||1)));return Math.hypot(px-a-vx*t,py-b-vy*t)}
function dPoly(px,py,L){let m=1e9;for(let i=0;i<L.length-1;i++)m=Math.min(m,dSeg(px,py,L[i][0],L[i][1],L[i+1][0],L[i+1][1]));return m}
const inEl=(x,y,c,k=1)=>((x-c[0])/(c[2]*k))**2+((y-c[1])/(c[3]*k))**2<1;
/* ---------- Bäume verteilen: WT (alte Zeichnung: Laubbaum/Tanne) plus eigene Arten ---------- */
const WX=[];
(()=>{const r=rng(9177),L=[];
 const bad=(x,y)=>{if(dPoly(x,y,WD.P1)<26||dPoly(x,y,WD.P2)<26||dPoly(x,y,WD.BR)<22)return 1;if(inEl(x,y,WD.PO,1.3)||inEl(x,y,WD.C1)||inEl(x,y,WD.C2))return 1;
  if(Math.hypot(x-280,y-102)<40||Math.hypot(x-WD.ENT[0],y-WD.ENT[1])<60||Math.hypot(x-WD.HS[0],y-WD.HS[1])<34)return 1;
  if(x>=915){const b=cliffB(x),h=cliffH(x);if(y>b-h-8&&y<b+22)return 1}
  if(Math.hypot(x-WCAVE.x,y-WCAVE.y)<60)return 1;return 0};
 // Rand: Bäume bis an und über die Kante, damit es aussieht, als ginge der Wald weiter
 for(let x=10;x<1280;x+=44){for(const y of[36+(x*7)%20,872-(x*5)%14])if(!bad(x,y))L.push([x+(r()*14-7)|0,y])}
 for(let y=70;y<870;y+=46){for(const x of[8+(y*3)%14,1272-(y*7)%14])if(!bad(x,y))L.push([x,y+(r()*12-6)|0])}
 let n=0;while(L.length<190&&n++<9000){const x=14+r()*1252|0,y=40+r()*830|0;if(bad(x,y))continue;if(L.some(q=>(q[0]-x)**2+(q[1]-y)**2<40*40))continue;L.push([x,y])}
 WT.length=0;L.forEach(([x,y])=>{const q=r();if(q<.5)WT.push([x,y,r()<.5?0:1]);else{const z=r();WX.push({x,y,k:z<.32?'birke':z<.58?'fichte':z<.8?'kiefer':z<.88?'tot':'busch'})}});
 // Sträucher und Beerensträucher auf freien Flächen
 n=0;let b=0;while(b<46&&n++<4000){const x=20+r()*1240|0,y=60+r()*800|0;if(bad(x,y)||WT.some(q=>(q[0]-x)**2+(q[1]-y)**2<26*26)||WX.some(q=>(q.x-x)**2+(q.y-y)**2<26*26))continue;WX.push({x,y,k:r()<.35?'beere':'busch'});b++}})();
ZON.wald.length=0;ZON.wald.push([60,320,520,560],[60,240,520,330],[560,560,740,860],[840,340,1240,860],[300,700,760,860],[460,60,720,300]);
/* ---------- Sprites der neuen Arten ---------- */
const WSP={};
const PAL3={birke:{fr:['#1a2c12','#36561e','#4f7a2a','#6c9a38','#8cbc4c','#b4da6e','#dcf09e'],so:['#16280f','#2e4e1a','#46702a','#5e9036','#7eb046','#a6d064','#d0ea92'],he:['#3a240a','#7a4e10','#a8701a','#d09a24','#ecc23a','#f6dc6a','#fff0a8'],wi:['#2a2a2a','#4a4644','#6a6662','#8a8680','#aaa69e','#e4eef6','#ffffff']},
 kiefer:{fr:['#0c1e18','#16342a','#204834','#2c5e40','#3c744c','#58905e','#7aac76'],so:['#0c1e18','#16342a','#204834','#2c5e40','#3c744c','#58905e','#7aac76'],he:['#0e1e16','#1a3426','#264630','#325a3a','#446e46','#5e8856','#7ea270'],wi:['#122420','#203a32','#2e4e42','#406654','#5a806a','#e4eef6','#ffffff']},
 busch:{fr:['#132a14','#22481e','#346a2a','#4a8a36','#66a846','#8cc65e','#b6e084'],so:['#10261a','#1d4426','#2c6230','#3f8238','#5fa444','#8cc85a','#bfe484'],he:['#2a140a','#5a2c14','#8a4418','#b05e1e','#cc7e2c','#e2a242','#f2c872'],wi:['#203024','#3a4a3c','#566656','#728270','#90a08c','#e4eef6','#ffffff']}};
function blobSpr(W,H,pal,seed,cyF=.5,ryF=.42){const c=cv(W,H),x=c.getContext('2d'),P=pal.map(hxa),r=rng(seed),cx=W/2,cy=H*cyF,rx=W*.46,ry=H*ryF;
 const L=[[cx,cy,Math.min(rx,ry)*.7]];for(let i=0;i<9;i++){const a=i/9*Math.PI*2+r()*.5,rr=Math.min(rx,ry)*(.42+r()*.14);L.push([cx+Math.cos(a)*(rx-rr),cy+Math.sin(a)*(ry-rr),rr])}
 const top=new Int16Array(W*H).fill(-1);for(let j=0;j<H;j++)for(let i=0;i<W;i++){let b=-1,bz=1e9;for(let q=0;q<L.length;q++){const[a,bb,rr]=L[q],dd=((i+.5-a)**2+(j+.5-bb)**2)/(rr*rr);if(dd<=1){const z=-bb-Math.sqrt(1-dd)*rr*.7;if(z<bz){bz=z;b=q}}}top[j*W+i]=b}
 const IN=(i,j)=>i>=0&&j>=0&&i<W&&j<H&&top[j*W+i]>=0;
 hdPut(x,0,0,W,H,(i,j)=>{const q=top[j*W+i];if(q<0)return null;if(!IN(i-1,j)||!IN(i+1,j)||!IN(i,j-1)||!IN(i,j+1))return P[0];const[a,bb,rr]=L[q],nx=(i-a)/rr,ny=(j-bb)/rr;let v=.55-nx*.22-ny*.3+(hdNoise(i/2,j/2,seed%7)-.5)*.5;if(!IN(i,j-2))v+=.12;return P[Math.max(1,Math.min(6,Math.round(v*6)))]});return c}
function wSprite(k,v){const S=season(),key=k+S+v;if(WSP[key])return WSP[key];let c;
 if(k==='birke'){const W=30,H=62;c=cv(W,H);const x=c.getContext('2d');x.fillStyle='rgba(16,40,16,.28)';x.beginPath();x.ellipse(W/2,H-3,9,3,0,0,7);x.fill();
  hdPut(x,13,24,5,H-28,(i,j)=>{const t=i-13;if(t===0||t===4)return[70,70,66];const m=hdH(Math.floor(j/3),t>2?1:0,4+v)<.22||(j%11===0&&t<3);return m?[40,40,38]:t===1?[246,244,236]:[214,212,204]});
  St(x,'#c8c6be',1,[15,30,8,20]);St(x,'#c8c6be',1,[16,34,23,24]);
  if(S!=='wi'||1){const b=blobSpr(W,40,PAL3.birke[S],31+v*7,.48,.46);x.drawImage(b,0,0)}
 }else if(k==='kiefer'){const W=42,H=78;c=cv(W,H);const x=c.getContext('2d');x.fillStyle='rgba(16,40,16,.28)';x.beginPath();x.ellipse(W/2,H-3,11,3,0,0,7);x.fill();
  hdPut(x,18,28,6,H-32,(i,j)=>{const t=i-18;if(t===0||t===5)return[74,34,20];const n=hdNoise(i/2,j/5,3);return t<3?(n>.6?[196,108,60]:[168,84,46]):(n>.6?[140,66,36]:[116,54,30])});
  St(x,'#7a3c22',1.4,[21,30,10,22]);St(x,'#7a3c22',1.4,[22,26,33,16]);
  const b1=blobSpr(28,20,PAL3.kiefer[S],51+v,.5,.44),b2=blobSpr(40,24,PAL3.kiefer[S],57+v,.5,.44),b3=blobSpr(24,18,PAL3.kiefer[S],63+v,.5,.44);x.drawImage(b2,1,12);x.drawImage(b3,17,3);x.drawImage(b1,2,2)
 }else if(k==='fichte'){c=firHD(S,38,72)}
 else if(k==='tot'){const W=34,H=54;c=cv(W,H);const x=c.getContext('2d');x.fillStyle='rgba(16,40,16,.25)';x.beginPath();x.ellipse(17,H-3,9,3,0,0,7);x.fill();
  const g='#6a6058',l='#8a8076';St(x,g,4,[17,H-3,17,14]);St(x,l,1.4,[16,H-4,16,16]);St(x,g,2,[17,30,6,18,4,10]);St(x,g,2,[17,24,28,12,30,4]);St(x,g,1.4,[17,40,26,34]);St(x,g,1.2,[7,19,10,8]);St(x,g,1.2,[27,14,22,6]);
  Pg(x,'#5a504a',[13,H-3,17,H-12,21,H-3]);if(S==='wi'){St(x,'#ffffff',1,[6,17,4,10]);St(x,'#ffffff',1,[24,13,29,5])}else{E(x,'#c8a04a',22,42,2.5,1.4);E(x,'#a8803a',22,42,1.4,.8)}
 }else if(k==='busch'||k==='beere'){const b=blobSpr(28,20,PAL3.busch[S],71+v*13,.55,.44);c=cv(28,22);const x=c.getContext('2d');x.fillStyle='rgba(16,40,16,.25)';x.beginPath();x.ellipse(14,19,11,2.6,0,0,7);x.fill();x.drawImage(b,0,0);
  if(k==='beere'&&(S==='so'||S==='he')){const r=rng(5+v);for(let i=0;i<9;i++){const a=5+r()*18|0,bb=4+r()*11|0;dot(x,S==='so'?'#2a1a3a':'#a8243a',a,bb,2,2);dot(x,'#f4d0d8',a,bb,1,1)}}
  if(k==='beere'&&S==='fr'){const r=rng(9+v);for(let i=0;i<7;i++)dot(x,'#f8f4ec',5+r()*18|0,4+r()*11|0,1,1)}}
 return WSP[key]=c}
/* ---------- Hintergrund ---------- */
function pmask(x,pts,w,fn){const m=MAPS2.wald,pad=w+2,xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),X0=Math.max(0,Math.min(...xs)-pad|0),Y0=Math.max(0,Math.min(...ys)-pad|0),X1=Math.min(m.w,Math.max(...xs)+pad|0),Y1=Math.min(m.h,Math.max(...ys)+pad|0),W=X1-X0,H=Y1-Y0;
 const mc=cv(W,H),mx=mc.getContext('2d');mx.strokeStyle='#000';mx.lineWidth=w;mx.lineCap='round';mx.lineJoin='round';mx.beginPath();mx.moveTo(pts[0][0]-X0,pts[0][1]-Y0);for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i];mx.quadraticCurveTo(p[0]-X0,p[1]-Y0,(p[0]+q[0])/2-X0,(p[1]+q[1])/2-Y0)}const l=pts[pts.length-1];mx.lineTo(l[0]-X0,l[1]-Y0);mx.stroke();
 const M=mx.getImageData(0,0,W,H).data;hdPut(x,X0,Y0,W,H,(i,j)=>{const a=i-X0,b=j-Y0,k=(b*W+a)*4;if(M[k+3]<100)return null;const ed=(a>0&&M[k-1]<100)||(a<W-1&&M[k+7]<100)||(b>0&&M[k-W*4+3]<100)||(b<H-1&&M[k+W*4+3]<100);return fn(i,j,ed)})}
waldBg=function(){const m=MAPS2.wald,c=RB.wald||(RB.wald=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(313),S=season(),wi=S==='wi';
 if(c.width!==m.w||c.height!==m.h){c.width=m.w;c.height=m.h}x.clearRect(0,0,m.w,m.h);
 const P0={fr:['#5f9a40','#4f8a36','#3f7a2e','#7ab456'],so:['#4f8a36','#437a30','#366a28','#66a048'],he:['#7a7a3a','#6a6a30','#5a5a28','#8f8a44'],wi:['#e6ecf2','#d4dde8','#c4cfdc','#f6f9fc']}[S];grassFill(x,0,0,m.w,m.h,r,P0);
 // Waldboden: dunklere Flecken, Laub, Moos
 hdPut(x,0,0,m.w,m.h,(i,j,d,k)=>{const n=hdNoise(i/38,j/38,4);if(n>.42)return null;const f=wi?.97:.84+n*.3;return[d[k]*f,d[k+1]*f,d[k+2]*f]});
 // Lichtungen heller
 if(!wi)for(const C of[WD.C1,WD.C2])hdPut(x,C[0]-C[2]-10,C[1]-C[3]-10,C[2]*2+20,C[3]*2+20,(i,j,d,k)=>{const q=((i-C[0])/C[2])**2+((j-C[1])/C[3])**2,e=1-q+(hdNoise(i/6,j/6,9)-.5)*.5;if(e<=0)return null;const f=1+Math.min(1,e*2.2)*.13;return[d[k]*f*.97,d[k+1]*f,d[k+2]*f*.9].map(v=>Math.min(255,v))});
 if(!wi)for(let i=0;i<1900;i++){const a=r()*m.w|0,b=r()*m.h|0;dot(x,S==='he'?pick(['#c8743c','#a8551e','#d9a040','#8a4420']):pick(['#2f5a26','#6a8a3a','#3a6a2a','#5a4a2a']),a,b,2,1)}
 if(S==='fr'){flowersRnd(x,r,170,130,220,110,50);flowersRnd(x,r,490,430,140,80,30);flowersRnd(x,r,80,560,200,50,20)}
 if(S==='so'){flowersRnd(x,r,190,140,180,90,22);flowersRnd(x,r,500,440,120,60,16)}
 // Felswand mit Hochebene
 const F0=900;hdPut(x,F0,0,m.w-F0,330,(i,j,d,k)=>{const b=cliffB(i),h=cliffH(i);if(j>=b)return null;if(j<b-h){if(j>b-h-3&&h>8)return wi?[232,238,244]:[60,92,44];return null}
  const t=(j-(b-h))/Math.max(1,h),band=Math.floor((j+hdNoise(i/30,0,2)*14)/7),sh=hdNoise(i/9,j/5,3);let v=.62-t*.22+(hdH(band,Math.floor(i/22),5)-.5)*.16+(sh-.5)*.3;
  if((j+Math.floor(hdNoise(i/30,0,2)*14))%7===0)v-=.18;if(hdNoise(i/7,j/7,8)>.78&&!wi)return[78,110,58];const g=[118,114,108];return g.map(q=>Math.max(0,Math.min(255,q*(.55+v*.8))))});
 for(let i=F0;i<m.w;i+=2){const b=cliffB(i),h=cliffH(i);if(h<6)continue;Rr(x,'rgba(0,0,0,.22)',i,b,2,4);if(wi)Rr(x,'#f2f6fa',i,b-h-1,2,2)}
 // Höhle
 {const{x:cx,y:cy}=WCAVE;hdPut(x,cx-30,cy-44,60,46,(i,j)=>{const q=((i-cx)/25)**2+((j-cy+2)/34)**2;if(q>=1||j>=cy)return null;const e=q>.82;const dk=Math.max(0,1-Math.sqrt(q));return e?[58,52,48]:[Math.round(22-dk*14),Math.round(18-dk*12),Math.round(16-dk*10)]});
  for(const[a,b,w]of[[cx-30,cy-2,9],[cx+29,cy-1,8],[cx-22,cy+4,5],[cx+18,cy+5,6],[cx-36,cy+6,4]]){E(x,'#5a5650',a,b+1,w,w*.6);E(x,'#8a8680',a,b,w,w*.6);E(x,'#a8a49c',a-w*.3,b-w*.2,w*.5,w*.3);if(wi)E(x,'#f4f8fc',a,b-w*.4,w*.7,w*.25)}
  if(!wi){St(x,'#3d7a34',1,[cx-20,cy-36,cx-22,cy-26]);St(x,'#3d7a34',1,[cx-16,cy-37,cx-15,cy-28]);St(x,'#4f8a3a',1,[cx+14,cy-35,cx+17,cy-24])}}
 // Wege
 pmask(x,WD.P1,13,wi?SNOWD:DIRT);pmask(x,WD.P2,11,wi?SNOWD:DIRT);
 // Bach, Brücke
 pmask(x,WD.BR,13,(i,j,ed)=>waterPx(i,j,ed,wi));for(let i=0;i<WD.BR.length-1;i++){const[a,b]=WD.BR[i];E(x,'#8a8a8a',a-9,b+6,2.4,1.6);E(x,'#a8a8a8',a+9,b+2,2,1.4)}
 {const[bx,by]=WD.BRG;Rr(x,'rgba(0,0,0,.25)',bx-20,by+8,42,3);for(let k=-20;k<20;k+=4){Rr(x,'#7a4a26',bx+k,by-7,4,15);Rr(x,'#a8693a',bx+k,by-7,3,2);Rr(x,'#5a3820',bx+k+3,by-7,1,15)}Rr(x,'#5a3820',bx-21,by-9,42,2);Rr(x,'#5a3820',bx-21,by+7,42,2);Rr(x,'#5a3820',bx-21,by-14,2,8);Rr(x,'#5a3820',bx+19,by-14,2,8);Rr(x,'#8a5a34',bx-21,by-15,42,2);if(wi)Rr(x,'#f4f8fc',bx-20,by-6,40,3)}
 // Waldteich
 {const[cx,cy,rx,ry]=WD.PO;x.fillStyle=wi?'#c8d0d8':'#6e6248';x.beginPath();x.ellipse(cx,cy+2,rx+5,ry+5,0,0,7);x.fill();x.fillStyle=wi?'#dde4ea':'#a8946a';x.beginPath();x.ellipse(cx,cy,rx+3,ry+3,0,0,7);x.fill();
  hdPut(x,cx-rx,cy-ry,rx*2,ry*2,(i,j)=>{const q=((i-cx)/rx)**2+((j-cy)/ry)**2;if(q>=1)return null;const p=waterPx(i,j,q>.9,wi);return wi?p:[p[0]*.8,p[1]*.9,p[2]*.85]});
  if(!wi){for(const[a,b]of[[cx-40,cy-8],[cx+22,cy+12],[cx-10,cy+20],[cx+40,cy-14]]){E(x,'#3f7a2e',a,b,5,2.6);E(x,'#5f9a40',a-1,b-1,3,1.4);Pg(x,'#2a5a26',[a,b,a+5,b-1,a+5,b+1])}E(x,'#f4f0e9',cx+22,cy+11,1.6,1.2);E(x,'#f2c94c',cx+22,cy+11,.6,.6)}
  const rd=(a,b)=>{for(let k=0;k<5;k++){const h=8+(k*7)%6;St(x,wi?'#b8a888':S==='he'?'#a88a4a':'#4f7a2e',1,[a+k*2,b,a+k*2+(k%2?1:-1),b-h]);if(!wi&&k%2===0)Rr(x,'#6a4428',a+k*2,b-h-3,2,4)}};rd(cx-rx-2,cy+4);rd(cx+rx-8,cy-6);rd(cx-20,cy-ry-2);rd(cx+30,cy+ry+4)}
 // Farne, Moos, Pilze, Steine
 const fern=(a,b)=>{if(wi)return;for(let k=-3;k<=3;k++)St(x,S==='he'?'#a8862c':'#3d7a34',1.2,[a,b,a+k*2,b-6+Math.abs(k),a+k*3.4,b-3+Math.abs(k)*.4])};
 const free=(a,b)=>dPoly(a,b,WD.P1)>16&&dPoly(a,b,WD.P2)>14&&dPoly(a,b,WD.BR)>14&&!inEl(a,b,WD.PO,1.15)&&!(a>=915&&b<cliffB(a)+6&&b>cliffB(a)-cliffH(a)-6);
 for(let i=0;i<180;i++){const a=20+r()*1240|0,b=40+r()*830|0;if(free(a,b)&&!inEl(a,b,WD.C1,.8))fern(a,b)}
 if(!wi)for(let i=0;i<40;i++){const a=20+r()*1240|0,b=40+r()*830|0;if(!free(a,b))continue;const red=r()<.3;Rr(x,'#efe4c8',a,b-2,1,3);E(x,red?'#c8462c':'#a8753a',a,b-3,2.4,1.4);if(red)dot(x,'#f4f0e9',a-1,b-4)}
 for(let i=0;i<26;i++){const a=20+r()*1240|0,b=40+r()*830|0;if(!free(a,b))continue;const w=2+r()*4;E(x,'rgba(0,0,0,.2)',a,b+1,w+1,w*.4);E(x,'#7a7670',a,b,w,w*.6);E(x,'#9a968e',a-w*.3,b-w*.2,w*.5,w*.3);if(!wi&&r()<.5)E(x,'#5f8a3a',a+w*.3,b-w*.4,w*.4,w*.2)}
 // Pilzkreis auf der kleinen Lichtung, Baumstümpfe, Bank
 if(!wi)for(let k=0;k<11;k++){const a=Math.cos(k/11*Math.PI*2),b=Math.sin(k/11*Math.PI*2);const px=WD.C2[0]+20+a*16,py=WD.C2[1]+8+b*8;Rr(x,'#efe4c8',px-1,py-2,2,3);E(x,'#c8462c',px,py-2,2.6,1.6);dot(x,'#f4f0e9',px-1,py-3)}
 const stump=(a,b)=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(a,b+1,8,3,0,0,7);x.fill();Rr(x,'#6e4022',a-6,b-6,12,7);E(x,'#c98a52',a,b-6,6,2.4);E(x,'#a8693a',a,b-6,3,1.2);if(wi)E(x,'#f4f8fc',a,b-7,6,2)};
 [[120,240],[430,370],[200,90],[700,560],[1000,820],[880,420],[330,780]].forEach(([a,b])=>stump(a,b));
 {const[a,b]=[WD.C2[0]-26,WD.C2[1]-22];Rr(x,'rgba(0,0,0,.2)',a-2,b+6,30,3);Rr(x,'#5a3820',a,b,2,8);Rr(x,'#5a3820',a+24,b,2,8);Rr(x,'#8a5a34',a-2,b-2,30,4);Rr(x,'#a8693a',a-2,b-2,30,1);Rr(x,'#8a5a34',a-2,b-8,30,3);Rr(x,'#5a3820',a,b-8,2,8);Rr(x,'#5a3820',a+24,b-8,2,8);if(wi)Rr(x,'#f4f8fc',a-2,b-3,30,2)}
 // umgestürzte Bäume mit Moos
 const log=(a,b,w)=>{Rr(x,'rgba(0,0,0,.2)',a+2,b+10,w,4);Rr(x,'#6e4022',a,b,w,10);Rr(x,'#8a5a34',a,b,w,3);for(let k=6;k<w-4;k+=9)Rr(x,'#5a3418',a+k,b+4,4,1);E(x,'#c98a52',a+w,b+5,3,5);E(x,'#8a5a34',a+w,b+5,1.6,3);if(!wi){dot(x,'#5f9a3a',a+8,b-1,8,2);dot(x,'#5f9a3a',a+w*.6,b-1,5,2);E(x,'#e8b13a',a+w*.4,b-1,1.6,1)}else Rr(x,'#f4f8fc',a,b-2,w,3)};
 log(170,202,46);log(400,290,52);log(950,780,58);log(520,820,40);
 // Hochsitz
 {const[a,b]=WD.HS;Rr(x,'rgba(0,0,0,.22)',a-14,b-2,30,5);for(const dx of[-12,10]){Rr(x,'#5a3820',a+dx,b-40,3,40);Rr(x,'#7a4a26',a+dx,b-40,1,40)}for(let k=b-36;k<b;k+=7)Rr(x,'#6e4022',a-12,k,25,2);
  Rr(x,'#5a3820',a-16,b-60,32,20);Rr(x,'#7a4a26',a-15,b-59,30,18);Rr(x,'#2a1d15',a-10,b-56,20,6);Pg(x,'#4a2e18',[a-19,b-60,a,b-72,a+19,b-60]);Pg(x,'#6e4022',[a-17,b-61,a,b-70,a+17,b-61]);if(wi)Pg(x,'#f4f8fc',[a-15,b-62,a,b-71,a+15,b-62])}
 signW(x,612,862,'WIESE',-1);signW(x,1040,330,'HÖHLE',1);
 return c};
/* ---------- Hindernisse, Ankunft, Objekte ---------- */
const _solW2=solids;solids=function(s){if(s!=='wald')return _solW2(s);const m=MAPS2.wald,R=[[0,0,m.w,10],[0,0,8,m.h],[m.w-8,0,m.w,m.h],[0,m.h-8,612,m.h],[668,m.h-8,m.w,m.h]];
 WT.forEach(([x,y])=>R.push([x-5,y-6,x+5,y]));WX.forEach(q=>{const w=q.k==='busch'||q.k==='beere'?9:q.k==='kiefer'?4:5;R.push([q.x-w,q.y-5,q.x+w,q.y])});
 R.push([262,92,298,104],[170,202,216,214],[400,290,454,302],[950,780,1010,792],[520,820,562,832]);
 for(const[a,b]of[[120,240],[430,370],[200,90],[700,560],[1000,820],[880,420],[330,780]])R.push([a-7,b-6,a+7,b+1]);
 R.push([WD.C2[0]-28,WD.C2[1]-30,WD.C2[0]+2,WD.C2[1]-14]);R.push([WD.HS[0]-14,WD.HS[1]-8,WD.HS[0]+15,WD.HS[1]]);
 // Bach (außer an der Brücke)
 const B=WD.BR;for(let i=0;i<B.length-1;i++){const[a,b]=B[i],[c,d]=B[i+1];for(let t=0;t<1;t+=.08){const x=a+(c-a)*t,y=b+(d-b)*t;if(Math.hypot(x-WD.BRG[0],y-WD.BRG[1])<16)continue;R.push([x-8,y-3,x+8,y+5])}}
 // Brückengeländer
 R.push([WD.BRG[0]-22,WD.BRG[1]-14,WD.BRG[0]+22,WD.BRG[1]-9],[WD.BRG[0]-22,WD.BRG[1]+7,WD.BRG[0]+22,WD.BRG[1]+12]);
 // Teich
 {const[cx,cy,rx,ry]=WD.PO;for(let y=cy-ry;y<cy+ry;y+=4){const t=(y+2-cy)/ry,hw=rx*Math.sqrt(Math.max(0,1-t*t))-3;if(hw>0)R.push([cx-hw,y,cx+hw,y+4])}}
 // Felswand und Hochebene
 for(let x=915;x<m.w;x+=6){const b=cliffB(x);if(cliffH(x)<4&&x<930)continue;R.push([x,0,x+6,b-1])}
 return R};
const _spW2=spawnFor;spawnFor=function(to,from){if(to==='wald')return[640,850];return _spW2(to,from)};
const _objW2=objs;objs=function(s){let O=_objW2(s);if(s!=='wald'||!NOPEN())return O;O=O.filter(o=>!(o.a==='enter'&&o.v==='wiese'));
 O.push({rc:[612,866,668,880],ap:[640,872],lab:'Zur Wiese',lp:[640,850],a:'enter',v:'wiese'});
 const{x:cx,y:cy}=WCAVE;O.push({rc:[cx-26,cy-40,cx+26,cy],ap:[cx,cy+12],lab:'Höhle',lp:[cx,cy-50],a:'hoehle',v:''});
 O.push({rc:[WD.HS[0]-16,WD.HS[1]-72,WD.HS[0]+16,WD.HS[1]],ap:[WD.HS[0],WD.HS[1]+10],lab:'Hochsitz',lp:[WD.HS[0],WD.HS[1]-80],a:'hsitz',v:''});
 return O};
/* ---------- Zeichnen: eigene Baumarten, Glühwürmchen, Fledermäuse ---------- */
const _mlW2=moreList;moreList=function(list){_mlW2(list);if(scene!=='wald')return;const now=performance.now();
 WX.forEach((q,i)=>{list.push({y:q.y,f:()=>{const s=wSprite(q.k,i%3);X.drawImage(s,Math.round(q.x-s.width/2),Math.round(q.y-s.height+3))}})});
 const ph=phase();if((ph==='abend'||ph==='nacht')&&season()!=='wi'){for(let i=0;i<34;i++){const a=520+((i*197)%720)+Math.sin(now/1300+i)*20,b=330+((i*113)%520)+Math.cos(now/1100+i*2)*14,on=(Math.sin(now/400+i*1.7)+1)/2;list.push({y:999,f:()=>{X.globalAlpha=on;dot(X,'#f6f29a',Math.round(a),Math.round(b),1,1);X.globalAlpha=on*.3;E(X,'#f6f29a',a,b,3,3);X.globalAlpha=1}})}
  for(let i=0;i<5;i++){const t=now/1000*(.7+i*.13)+i*2,a=WCAVE.x+Math.cos(t)*(40+i*14),b=WCAVE.y-60+Math.sin(t*1.7)*18-i*6,w=(Math.floor(now/90+i)%2)?3:1;list.push({y:999,f:()=>{dot(X,'#1a1420',Math.round(a)-1,Math.round(b),3,2);dot(X,'#1a1420',Math.round(a)-3,Math.round(b)-w+1,2,1);dot(X,'#1a1420',Math.round(a)+2,Math.round(b)-w+1,2,1)}})}}};
/* ---------- Höhle und Hochsitz ---------- */
DLG.hoehle=()=>{const N=natS(),d=dayK(),ph=phase(),done=N.cave===d;
 return`<h2>Höhle</h2><p>${ph==='nacht'||ph==='abend'?'Aus der Höhle kommt kühle Luft. Fledermäuse flattern am Eingang hin und her.':'Ein dunkler Spalt in der Felswand. Drinnen tropft es leise, und es riecht nach nassem Stein.'}</p>
 <p class="mut">${done?'Heute hast du schon hineingeleuchtet. Morgen gibt es vielleicht wieder etwas zu entdecken.':'Mit der Taschenlampe kannst du einmal am Tag hineinleuchten.'}</p>${D&&D.msg?`<p class="msg">${D.msg}</p>`:''}
 <div class="btns"><button class="px grn" data-a="hoehle2"${done?' disabled':''}>Hineinleuchten</button></div>`};
H.hoehle2=()=>{const N=natS(),d=dayK();if(N.cave===d)return;N.cave=d;const r=Math.random();let msg;
 if(r<.45){const k=artPick('w'),neu=artGet(k);save();hud();D=null;openD('fund',k);if(D)D.neu=neu;renderD();return}
 else if(r<.7){const t=rint(8,20);G.taler+=t;msg=`Hinter einem Stein glitzert etwas: ein alter Lederbeutel mit ${t} Talern. Wer den wohl versteckt hat?`}
 else if(r<.88){const k=pick(['pilz','zapfen','nuss'].filter(k=>NATI[k]));N.inv[k]=(N.inv[k]||0)+2;msg=`Am Eingang findest du 2 ${NATI[k].n}.`}
 else{const o=lv(G.ans);G.ans+=2;lvlCheck(o);msg='An der Wand sind uralte Zeichnungen von Tieren: Hirsche, Pferde, ein Hund. Du machst ein Foto für das Museum. +2 Ansehen.'}
 save();hud();D.msg=msg;renderD()};
DLG.hsitz=()=>`<h2>Hochsitz</h2><p>Du kletterst die Leiter hoch und setzt dich ganz still hin. Von hier oben siehst du weit über den Wald${phase()==='morgen'||phase()==='abend'?', und in der Dämmerung kommen die Tiere heraus':''}.</p><p class="mut">Tipp: Rehe, Füchse und Dachse zeigen sich am liebsten morgens und abends. Tippe sie an, dann kommen sie ins Wildtier-Buch.</p>`;
{const _actW2=act;act=function(o){if(o&&o.a==='hoehle'){openD('hoehle');return}if(o&&o.a==='hsitz'){openD('hsitz');return}return _actW2(o)}}
RB.wald=null;
