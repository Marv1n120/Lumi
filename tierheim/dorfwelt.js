/* ===================================================================================
   DORF GROSS (1600 x 1100). Das alte Dorf (0..960 x 0..480) läuft nach rechts weiter:
   gleiche Hauptstraße, gleicher Gehweg, gleiche Hecke, neue eigenständige Häuser.
   Unter der Hecke: drei gerade Pflastergassen zur Bachstraße (Uferpromenade) am Bach.
   Hinter den Brücken Feldwege: Felder, Hof Sommerfeld, Kalles Haus am Steg, Obstwiese,
   Weide auf der Anhöhe, Kleinbahn, Waldrand. Oben rechts der Lindenhügel mit Kapelle und Mühle.
   =================================================================================== */
const rvY=x=>728+7*Math.sin(x/150)+3*Math.sin(x/47);
const DRV=[];for(let x=-20;x<=1620;x+=10)DRV.push([x,rvY(x)]);
const BR1=[164,672,196,766],BR2=[1122,670,1160,768],STEG=[446,740,466,776];
const LANES=[168,628,1128];
const BACH=[646,674];
const DW=wExt('ort',{w:1600,h:1100,
 cut:r=>(r[0]===0&&r[1]===462&&r[2]===820)||(r[0]===956&&r[1]===0),
 spawn:from=>from==='wiese'?[1462,1080]:null});
const HILL=[990,0,610,190];
const WEIDE=[1200,812,400,150];
const RAIL=1006;
/* ---------- Kollision Grundgerüst ---------- */
DW.sol.push([0,480,4,1100],[1596,0,1600,1100],[0,1096,1440,1100],[1484,1096,1600,1100]);
(()=>{let a=0;LANES.forEach(l=>{DW.sol.push([a,464,l+3,478]);a=l+23});DW.sol.push([a,464,1600,478])})();
(()=>{let a=0;[BR1,BR2].forEach(b=>{DW.sol.push([a,BACH[1]+2,b[0],706]);a=b[2]});DW.sol.push([a,BACH[1]+2,1600,706])})();
wRiverSol(DW,DRV,40,[BR1,BR2]);
/* ---------- Hilfen ---------- */
function bau(k,cx,B,o={}){const h=HBAU[k],ax=h.anx?h.anx.w:0,left=h.anx&&h.anx.side<0;const L=cx-h.w/2-(left?ax:0),R=cx+h.w/2+(!left?ax:0);
 return wlSpr(DW,{t:'bau',k,x:cx,y:B,ax:14+(left?ax:0)+h.w/2,key:k,sol:o.sol||[L-1,B-(o.d||22),R+1,B+1],...o})}
function dPicket(x,X1,X2,Y,sol=true,gate){const S=season();for(let i=X1;i<=X2;i+=5){if(gate&&i>gate[0]&&i<gate[1])continue;Rr(x,'rgba(0,0,0,.18)',i+1,Y+1,3,2);Rr(x,'#5a5a5a',i-1,Y-11,5,12);Rr(x,S==='wi'?'#fafcff':'#ffffff',i,Y-10,3,11);dot(x,'#d8d4cc',i+2,Y-8,1,9);dot(x,'#ffffff',i+1,Y-12,1,1)}
 const seg=gate?[[X1,gate[0]],[gate[1],X2]]:[[X1,X2]];seg.forEach(([a,b])=>{if(b<=a)return;Rr(x,'#e8e4dc',a,Y-7,b-a+3,2);Rr(x,'#e8e4dc',a,Y-3,b-a+3,2);if(sol)DW.sol.push([a-1,Y-4,b+4,Y+1])})}
function mailbox(x,a,b,c){Rr(x,'rgba(0,0,0,.2)',a-1,b,6,2);Rr(x,'#3a3a40',a+1,b-12,2,12);Rr(x,c,a-3,b-17,10,6);Rr(x,hxm(c,1.25),a-3,b-17,10,1);Rr(x,'#c8462c',a+6,b-19,1,5);Rr(x,'#c8462c',a+6,b-19,3,2)}
function dTuft(x,a,b,S){if(S==='wi')return;const c=S==='he'?['#8a8a34','#a4a44a']:['#3d8445','#5aa04a'];for(let k=0;k<4;k++)Rr(x,c[k%2],a+k*2-3,b-3-(k%2)*2,1,3+(k%2)*2)}
function hay(x,a,b,S){E(x,'rgba(0,0,0,.2)',a,b+1,10,3);E(x,'#c8a040',a,b-6,10,8);E(x,'#e0c060',a-2,b-8,7,5);for(let k=-8;k<8;k+=3)Rr(x,'#a8862a',a+k,b-12+Math.abs(k)/3,1,10-Math.abs(k)/2);E(x,'#b89030',a+6,b-6,3,7);if(S==='wi')E(x,'#f4f8fc',a,b-12,8,3)}
function barrel(x,a,b){E(x,'rgba(0,0,0,.2)',a,b+1,5,2);Rr(x,'#7a4a2a',a-5,b-12,10,12);Rr(x,'#8a5a34',a-5,b-12,3,12);Rr(x,'#4a4a50',a-5,b-10,10,1);Rr(x,'#4a4a50',a-5,b-3,10,1);E(x,'#5a3820',a,b-12,5,1.5)}
function dCrate(x,a,b,c){Rr(x,'rgba(0,0,0,.2)',a-6,b,13,2);Rr(x,'#a8693a',a-6,b-9,12,9);Rr(x,'#8a5a34',a-6,b-9,12,1);Rr(x,'#8a5a34',a-6,b-5,12,1);if(c)for(let k=0;k<5;k++)E(x,c,a-4+k*2,b-10,1.6,1.6)}
function logs(x,a,b){Rr(x,'rgba(0,0,0,.2)',a-14,b,28,3);for(let r=0;r<3;r++)for(let k=0;k<5-r;k++){const cx=a-10+k*5+r*2.5,cy=b-3-r*5;E(x,'#8a5a34',cx,cy,3,3);E(x,'#d8b080',cx,cy,2,2);dot(x,'#a8693a',cx,cy)}}
function bench2(x,a,b){Rr(x,'rgba(0,0,0,.18)',a-12,b+1,24,2);Rr(x,'#6b4428',a-10,b-4,2,5);Rr(x,'#6b4428',a+8,b-4,2,5);Rr(x,'#a8693a',a-12,b-6,24,3);Rr(x,'#8a5a34',a-12,b-1,24,2);Rr(x,'#c98a52',a-12,b-6,24,1)}
function well(x,a,b,S){E(x,'rgba(0,0,0,.22)',a,b+1,12,3);E(x,'#8a8680',a,b-4,11,5);Rr(x,'#9a968e',a-11,b-10,22,7);for(let i=a-10;i<a+10;i+=5)Rr(x,'#7a766e',i,b-10,1,7);E(x,'#2a4a6a',a,b-10,9,3);Rr(x,'#5a3820',a-10,b-30,2,22);Rr(x,'#5a3820',a+8,b-30,2,22);Pg(x,'#8a3a2a',[a-14,b-28,a+14,b-28,a,b-38]);Rr(x,'#6a6a6a',a-1,b-28,2,10);Rr(x,'#7a4a2a',a-2,b-19,5,5);if(S==='wi')Pg(x,'#f4f8fc',[a-12,b-29,a+12,b-29,a,b-37])}
function sunflowerBig(x,a,b){Rr(x,'#4f8a36',a,b-22,1,22);E(x,'#3d7a34',a-2,b-10,3,1.5);E(x,'#f2c94c',a,b-23,4,4);E(x,'#6b4428',a,b-23,1.8,1.8)}
function lily(x,a,b){E(x,'#4f8a36',a,b,4,2);Rr(x,'#3d7a34',a,b-1,2,1);if(((a*7)|0)%3===0)E(x,'#f4c8d8',a+1,b-1,1.5,1.2)}
function scarecrow(x,a,b){Rr(x,'rgba(0,0,0,.2)',a-4,b,9,2);Rr(x,'#6b4428',a,b-26,2,26);Rr(x,'#6b4428',a-10,b-20,22,2);Rr(x,'#4f7fc0',a-6,b-21,14,10);Rr(x,'#c8462c',a-6,b-17,14,1);E(x,'#e0c060',a+1,b-26,4,4);Rr(x,'#5a3820',a-5,b-30,12,2);Rr(x,'#5a3820',a-2,b-34,6,4);for(let k=-10;k<12;k+=4)Rr(x,'#e0c060',a+k,b-19,1,4)}
/* ---------- Hintergrund ---------- */
DW.under=(x,r,S)=>{const m=MAPS2.ort;grassFill(x,0,0,m.w,m.h,r,GSA())};
DW.post=(x,inn,r,S)=>{const wi=S==='wi';
 const cp=(sx,sy,w,h,dx,dy)=>x.drawImage(inn,sx,sy,w,h,dx,dy,w,h);
 const tileH=(sx,sw,sy,h,d0,d1,dy)=>{for(let d=d0;d<d1;d+=sw)cp(sx,sy,Math.min(sw,d1-d),h,d,dy)};
 const tileV=(sx,w,sy,sh,dx,d0,d1)=>{for(let d=d0;d<d1;d+=sh)cp(sx,sy,w,Math.min(sh,d1-d),dx,d)};
 grassFill(x,952,0,14,480,r,GSA());
 tileH(700,100,256,30,944,1600,256);
 tileH(400,60,296,6,944,1600,296);
 tileH(690,100,436,44,944,1600,436);
 cp(628,284,26,156,1128,284);
 LANES.forEach(l=>{tileV(628,26,312,120,l,458,BACH[0]+2)});
 tileH(700,100,258,30,0,1600,BACH[0]-2);
 hdPut(x,0,BACH[1]+2,1600,16,(i,j)=>{if((i>BR1[0]&&i<BR1[2])||(i>BR2[0]&&i<BR2[2]))return null;const v=ROCKF(i,j),t=(j-BACH[1]-2)/16,row=((j-BACH[1])%6<1)?.8:1,col=((i+((j-BACH[1])/6|0)*5)%11<1)?.84:1,f=(1-t*.35)*row*col;return[v[0]*f,v[1]*f,v[2]*f]});
 hdPut(x,0,BACH[1]+18,1600,60,(i,j,d,k)=>{const y=rvY(i)-20;if(j>y)return null;const f=.9+(y-j)/60*.1;return[d[k]*f,d[k+1]*f,d[k+2]*f]});
 wPaint(x,c=>{c.lineCap='butt';wLine(c,DRV,40)},(i,j,ed)=>waterPx(i,j,ed,wi));
 hdPut(x,0,690,1600,90,(i,j,d,k)=>{const y=rvY(i),dd=j-y;if(dd<19||dd>26)return null;const f=.82+(dd-19)/7*.18;return[d[k]*f,d[k+1]*f,d[k+2]*f]});
 for(let i=0;i<90;i++){const a=r()*1600,top=r()<.5,y=rvY(a)+(top?-20:21);if((a>BR1[0]-8&&a<BR1[2]+8)||(a>BR2[0]-8&&a<BR2[2]+8))continue;wRock(x,a,y,.45+r()*.35)}
 if(!wi){for(let i=0;i<34;i++){const a=r()*1600;if((a>BR1[0]-14&&a<BR1[2]+14)||(a>BR2[0]-14&&a<BR2[2]+14)||(a>STEG[0]-14&&a<STEG[2]+14))continue;wReeds(x,a,rvY(a)+(r()<.6?22:-17))}
  for(let i=0;i<20;i++){const a=r()*1600;if(Math.abs(a-1141)<30||Math.abs(a-180)<30)continue;lily(x,a,rvY(a)+(r()*16-8))}}
 for(let i=2;i<1600;i+=12){if((i>BR1[0]-4&&i<BR1[2]+4)||(i>BR2[0]-4&&i<BR2[2]+4))continue;Rr(x,'#3a3a40',i,BACH[1]-8,2,10);Rr(x,'#5a5a64',i,BACH[1]-8,1,10)}
 for(const [a,b] of [[0,BR1[0]-4],[BR1[2]+4,BR2[0]-4],[BR2[2]+4,1600]]){Rr(x,'#3a3a40',a,BACH[1]-9,b-a,2);Rr(x,'#6a6a74',a,BACH[1]-9,b-a,1);Rr(x,'#3a3a40',a,BACH[1]-4,b-a,1)}
 wBridge(x,BR1[0],BR1[1]+2,BR1[2]-BR1[0],BR1[3]-BR1[1]-2,0);
 (()=>{const[a,b,c,d]=BR2;Rr(x,'rgba(0,0,0,.25)',a+2,d,c-a,5);hdPut(x,a,b,c-a,d-b,(i,j)=>{const n=hdH(i>>2,j>>2,91);const v=n<.3?168:n>.7?196:182;const m=((j-b)%6<1||((i-a+((j-b)/6|0)*4)%9<1))?.82:1;return[v*m,(v-6)*m,(v-18)*m]});Rr(x,'#8a8478',a-3,b,4,d-b);Rr(x,'#8a8478',c-1,b,4,d-b);Rr(x,'#a8a296',a-3,b,4,1);Rr(x,'#a8a296',c-1,b,4,1);for(let j=b+4;j<d;j+=10){Rr(x,'#9a9488',a-4,j,6,4);Rr(x,'#9a9488',c-2,j,6,4)}})();
 const FW=[[[180,766],[180,820],[186,880],[230,900],[340,902],[470,908],[560,912]],[[186,880],[200,930],[226,970]],[[1141,768],[1150,812],[1200,830]],[[560,912],[740,930],[900,932],[1040,926],[1140,900],[1210,880]],
  [[1274,992],[1300,1030],[1420,1050],[1462,1100]],[[470,908],[452,850],[456,800],[456,776]],[[1141,768],[1100,820],[1060,870],[1040,926]]];
 wPaint(x,c=>FW.forEach(p=>wLine(c,p,20)),DIRTW);
 for(const p of FW)for(let k=0;k<p.length-1;k++){const[a,b]=p[k],[c,d]=p[k+1],L=Math.hypot(c-a,d-b),n=L/9;for(let t=0;t<n;t++){const px=a+(c-a)*t/n,py=b+(d-b)*t/n,nx=-(d-b)/L,ny=(c-a)/L,s=r()<.5?1:-1;if(r()<.55)dTuft(x,px+nx*s*11,py+ny*s*11+3,S);else if(r()<.25)wRock(x,px+nx*s*9,py+ny*s*9,.35)}}
 wCliff(DW,x,HILL[0],HILL[1],HILL[2],HILL[3],{stairs:[[1196,30],[1520,28]],fh:40,noR:1});
 tileV(628,26,320,40,1198,230,258);
 wPaint(x,c=>{wLine(c,[[1211,190],[1200,160],[1150,150],[1100,128]],16);wLine(c,[[1211,190],[1260,170],[1380,160],[1470,166],[1534,190]],16)},DIRTW);
 const FX0=1020,FX1=1180,FY0=40,FY1=176;
 (()=>{const st=(a,b,c)=>{for(let i=a;i<=c;i+=6){Rr(x,'#5a5a5a',i,b-9,2,10);Rr(x,'#7a7a7a',i,b-9,1,10);Pg(x,'#5a5a5a',[i-1,b-9,i+3,b-9,i+1,b-12])}Rr(x,'#5a5a5a',a,b-6,c-a+2,1);Rr(x,'#5a5a5a',a,b-2,c-a+2,1)};st(FX0,FY0+4,FX1);st(FX0,FY1,1090);st(1112,FY1,FX1);for(let j=FY0+4;j<FY1;j+=6){Rr(x,'#5a5a5a',FX0-1,j,2,6);Rr(x,'#5a5a5a',FX1+1,j,2,6)}
  DW.sol.push([FX0-2,FY0,FX1+4,FY0+6],[FX0-2,FY0,FX0+2,FY1+1],[FX1-1,FY0,FX1+4,FY1+1],[FX0-2,FY1-3,1092,FY1+1],[1112,FY1-3,FX1+4,FY1+1]);
  wPaint(x,c=>wLine(c,[[1100,FY1],[1100,100]],12),(i,j,ed)=>{const n=hdH(i,j,5);return ed?[150,140,120]:n<.3?[176,168,150]:[190,182,164]});
  for(let a=1032;a<1172;a+=22)for(let b=124;b<172;b+=24){if(a>1086&&a<1118)continue;Rr(x,'rgba(0,0,0,.2)',a-5,b+1,12,3);Rr(x,'#6e7480',a-5,b-13,11,14);E(x,'#6e7480',a+.5,b-13,5.5,3.5);Rr(x,'#8a8f98',a-4,b-12,9,12);E(x,'#8a8f98',a+.5,b-13,4.5,3);Rr(x,'#a8adb6',a-3,b-12,2,10);Rr(x,'#6e7480',a-2,b-8,6,1);Rr(x,'#6e7480',a-2,b-5,6,1);Rr(x,wi?'#f4f8fc':'#4f8a36',a-6,b,13,4);if(!wi)dot(x,['#e8556a','#f2c94c','#f4f0e9','#c9a6d8'][(a+b)%4],a-3,b,2,2);else Rr(x,'#f4f8fc',a-4,b-16,9,2);DW.sol.push([a-5,b-4,a+6,b+2])}})();
 wBench(x,1300,176);wFlowerBed(x,r,1262,180,24,6);wFlowerBed(x,r,1316,180,24,6);
 wCliff(DW,x,WEIDE[0],WEIDE[1],WEIDE[2],WEIDE[3],{stairs:[[1262,26]],fh:28,noR:1});
 (()=>{const pm=wMask(1600,1100,c=>{c.beginPath();c.ellipse(1340,872,58,26,0,0,7);c.fill()});paintMask(x,1600,1100,pm,(i,j,ed)=>waterPx(i,j,ed,wi));DW.sol.push([1286,852,1394,892]);for(let k=0;k<22;k++){const t=k/22*Math.PI*2;wRock(x,1340+Math.cos(t)*60,872+Math.sin(t)*28,.45)}if(!wi){[[1300,866],[1326,880],[1366,862],[1356,884]].forEach(([a,b])=>lily(x,a,b));wReeds(x,1288,872);wReeds(x,1394,880)}})();
 [[1490,860],[1520,850],[1552,862],[1504,890],[1540,894]].forEach(([a,b],i)=>{Rr(x,'rgba(0,0,0,.25)',a-8,b+1,17,3);Rr(x,'#6e7480',a-7,b-20-(i%2)*5,14,21+(i%2)*5);Rr(x,'#8a8f98',a-6,b-19-(i%2)*5,12,19+(i%2)*5);Rr(x,'#a8adb6',a-5,b-18-(i%2)*5,3,16);if(i===1)St(x,'#6e7480',1,[a-2,b-12,a+2,b-14,a+3,b-10,a,b-8,a-2,b-11]);dTuft(x,a-6,b+2,S);DW.sol.push([a-7,b-5,a+7,b+1])});
 Rr(x,'#6e7480',1496,866,48,6);Rr(x,'#8a8f98',1496,866,48,2);
 wField(x,20,796,132,150,'korn');wField(x,214,918,190,48,'sonne');wField(x,590,996,170,50,'kuerbis');
 dPicket(x,20,150,952,true);
 Rr(x,wi?'#e8eef4':'#b8a070',560,936,150,46);for(let i=0;i<80;i++)dot(x,wi?'#dde6ef':'#d4bc8a',560+r()*150,936+r()*46,2,1);
 wFence(DW,x,560,986,710);wFenceV(DW,x,558,940,986);wFenceV(DW,x,710,940,986);
 Rr(x,'#8a5a34',684,950,20,14);Pg(x,'#7a3a2a',[682,951,706,951,694,942]);Rr(x,'#3a2418',690,956,6,8);DW.sol.push([682,950,706,964]);
 wFence(DW,x,870,820,1010);wFence(DW,x,870,900,1010);wFenceV(DW,x,868,822,900);wFenceV(DW,x,1010,822,900);
 Rr(x,'#7a7f88',940,884,26,8);Rr(x,'#5a8ab0',942,885,22,5);DW.sol.push([940,884,966,892]);
 if(!wi)flowersRnd(x,r,1060,780,140,140,40);
 hdPut(x,0,RAIL-12,1600,24,(i,j)=>{const n=hdH(i,j,73);return n<.3?[128,120,110]:n>.7?[160,152,140]:[144,136,124]});
 for(let i=0;i<1600;i+=7){Rr(x,'#5a3820',i,RAIL-8,4,16);Rr(x,'#6b4428',i,RAIL-8,4,1)}
 Rr(x,'#6a6a72',0,RAIL-5,1600,2);Rr(x,'#a8a8b0',0,RAIL-5,1600,1);Rr(x,'#6a6a72',0,RAIL+4,1600,2);Rr(x,'#a8a8b0',0,RAIL+4,1600,1);
 Rr(x,'#9a968e',230,RAIL-30,160,16);for(let i=230;i<390;i+=8)Rr(x,'#8a867e',i,RAIL-30,1,16);Rr(x,'#f4f0e6',230,RAIL-15,160,2);Rr(x,'#7a766e',230,RAIL-14,160,2);
 [[1446,1480]].forEach(([a,b])=>{Rr(x,'#5a5048',a,RAIL-10,b-a,20);for(let i=a;i<b;i+=4)Rr(x,'#6b6258',i,RAIL-10,3,20);Rr(x,'#6a6a72',a,RAIL-5,b-a,2);Rr(x,'#6a6a72',a,RAIL+4,b-a,2)});
 hdPut(x,0,1030,1600,70,(i,j,d,k)=>{const t=(j-1030)/70,f=1-t*.25;return[d[k]*f,d[k+1]*f,d[k+2]*(f+.02)]});
 if(S==='fr'||S==='so'){flowersRnd(x,r,10,490,150,140,26);flowersRnd(x,r,1180,190,400,40,20);flowersRnd(x,r,1210,820,260,120,40)}
 for(let i=0;i<260;i++)dTuft(x,10+r()*1580,490+r()*600,S);
 for(let i=0;i<40;i++)wRock(x,10+r()*1580,780+r()*300,.4+r()*.3);
 DW.deco(x,rng(911),S)};
DW.deco=(x,r,S)=>{const wi=S==='wi';
 [[1040,'#3d6a4a',1124],[1236,'#2a4a70',1296],[1386,'#9a3a2a',1440]].forEach(([cx,mc,rx],i)=>{const L=i===0?cx-56:cx-52;for(let j=407;j<436;j+=4){Rr(x,'#c8c0a8',cx-5,j,10,3);Rr(x,'#d8d0b8',cx-5,j,10,1)}dPicket(x,L,rx,433,true,[cx-8,cx+8]);mailbox(x,cx+14,430,mc)});
 logs(x,1104,420);dCrate(x,1088,428,null);
 wFlowerBed(x,r,1252,412,22,10);if(!wi){Rr(x,'#c8462c',1206,414,4,4);Pg(x,'#c8462c',[1205,414,1211,414,1208,408]);Rr(x,'#4f7fc0',1206,418,4,4);E(x,'#f0c8a0',1208,412,2,2)}
 const PX=1456,PY=330,PW=96,PH=50;
 for(let i=PX-10;i<PX+PW+10;i+=6)for(let j=PY-8;j<PY+PH+26;j+=6)Rr(x,((i/6|0)+(j/6|0))%2?'#e8e0d0':'#ddd4c2',i,j,6,6);
 Rr(x,'#5a8ab0',PX-2,PY-2,PW+4,PH+4);Rr(x,'#f4f0e6',PX-3,PY-3,PW+6,2);
 if(wi){Rr(x,'#5a6a7a',PX-2,PY-2,PW+4,PH+4);for(let i=PX;i<PX+PW;i+=12)Rr(x,'#4a5a6a',i,PY-2,1,PH+4);for(let j=PY+2;j<PY+PH;j+=3)for(let i=PX;i<PX+PW;i+=2)if(hdH(i,j,7)<.7)dot(x,'#f4f8fc',i,j,2,1)}
 else{hdPut(x,PX,PY,PW,PH,(i,j)=>{const n=hdNoise(i/8,j/4,19),s=hdH(i,j,23);if(s>.985)return[230,250,255];return S==='so'?(n<.35?[64,170,210]:n>.7?[120,210,236]:[88,190,224]):(n<.35?[70,130,160]:[90,150,176])});Rr(x,'rgba(255,255,255,.35)',PX,PY,PW,2);for(let j=PY+8;j<PY+PH;j+=8)Rr(x,'rgba(255,255,255,.12)',PX+2,j,PW-4,1);if(S==='he')for(let k=0;k<8;k++)E(x,['#c8742c','#e0a030','#a8482a'][k%3],PX+8+r()*(PW-16),PY+6+r()*(PH-12),2,1.4)}
 Rr(x,'#c8c8d0',PX+PW-14,PY-6,2,10);Rr(x,'#c8c8d0',PX+PW-8,PY-6,2,10);for(let j=PY-2;j<PY+6;j+=3)Rr(x,'#c8c8d0',PX+PW-14,j,8,1);
 DW.sol.push([PX-2,PY-2,PX+PW+2,PY+PH+2]);
 if(S==='so'||S==='fr'){[[PX+8,PY+PH+20],[PX+48,PY+PH+20]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.2)',a-1,b+1,26,3);Rr(x,'#f4f0e6',a,b-4,24,4);Rr(x,'#4f7fc0',a+1,b-4,22,3);Rr(x,'#f4f0e6',a+18,b-10,6,6);Rr(x,'#4f7fc0',a+19,b-9,4,4)})}
 for(let i=PX-24;i<1594;i+=7){E(x,'rgba(0,0,0,.14)',i+4,PY-13,6,2);E(x,wi?'#dfe8f0':'#2f6a32',i+4,PY-18,6,6);E(x,wi?'#ffffff':S==='he'?'#9a9a3a':'#4a8a40',i+3,PY-20,4,3)}
 for(let j=PY-14;j<PY+PH+30;j+=6){E(x,wi?'#dfe8f0':'#2f6a32',1592,j,5,4);E(x,wi?'#ffffff':'#4a8a40',1591,j-2,3,2)}
 DW.sol.push([PX-24,PY-22,1600,PY-12]);
 [[1462,560],[1484,566],[1572,566],[1588,556]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.2)',a-7,b+1,14,2);Rr(x,'#6b4428',a-6,b-2,2,3);Rr(x,'#6b4428',a+4,b-2,2,3);Rr(x,'#e8c86a',a-6,b-14,12,12);Rr(x,'#c9a040',a-6,b-10,12,1);Rr(x,'#c9a040',a-6,b-6,12,1);Rr(x,'#8a5a34',a-7,b-16,14,3);Rr(x,'#3a2414',a-2,b-4,4,2);if(wi)Rr(x,'#f4f8fc',a-7,b-17,14,2);DW.sol.push([a-7,b-6,a+7,b+1])});
 wFence(DW,x,1444,512,1592);wFenceV(DW,x,1444,516,600);
 Rr(x,wi?'#eef2f6':'#e8d6a8',214,500,190,120);for(let i=0;i<160;i++)dot(x,wi?'#dde6ef':'#d4bc8a',214+r()*190,500+r()*120,2,1);
 dPicket(x,214,404,624,true,[294,316]);
 Rr(x,'#8a5a34',226,580,44,30);Rr(x,'#e8d0a0',229,583,38,24);for(let i=0;i<30;i++)dot(x,'#d8bc88',229+r()*38,583+r()*24);E(x,'#c8462c',240,594,3,2);Rr(x,'#4f7fc0',254,598,5,3);DW.sol.push([226,600,270,610]);
 Rr(x,'#c8462c',290,512,3,42);Rr(x,'#c8462c',336,512,3,42);Rr(x,'#a8382a',288,510,52,4);[300,320].forEach(a=>{Rr(x,'#9a9a9a',a,514,1,26);Rr(x,'#9a9a9a',a+8,514,1,26);Rr(x,'#4f7fc0',a-1,540,10,3)});DW.sol.push([288,548,342,556]);
 Rr(x,'#4f7fc0',356,520,3,36);Rr(x,'#4f7fc0',370,520,3,36);for(let j=524;j<556;j+=6)Rr(x,'#4f7fc0',356,j,17,2);Pg(x,'#f2c94c',[373,522,380,522,398,556,391,556]);Rr(x,'#c8462c',354,518,21,3);DW.sol.push([354,548,400,558]);
 Rr(x,'#6b4428',230,560,40,3);Rr(x,'#c8462c',247,556,6,8);Rr(x,'#f2c94c',228,557,4,3);Rr(x,'#f2c94c',268,557,4,3);
 wBench(x,380,604);
 const BX=666,BY=494,BW=280,BH=126;Rr(x,wi?'#e6edf4':'#5f9e44',BX-4,BY-4,BW+8,BH+8);for(let i=0;i<BW;i+=28)Rr(x,wi?'#dde6ef':'#6aa84a',BX+i,BY,14,BH);
 const L1=(a,b,c,d)=>St(x,wi?'#c8d4e0':'#f4f4f4',1.4,[a,b,c,d]);L1(BX,BY,BX+BW,BY);L1(BX,BY+BH,BX+BW,BY+BH);L1(BX,BY,BX,BY+BH);L1(BX+BW,BY,BX+BW,BY+BH);L1(BX+BW/2,BY,BX+BW/2,BY+BH);x.strokeStyle=wi?'#c8d4e0':'#f4f4f4';x.lineWidth=1.4;x.beginPath();x.arc(BX+BW/2,BY+BH/2,18,0,7);x.stroke();x.strokeRect(BX+.5,BY+BH/2-26,24,52);x.strokeRect(BX+BW-24.5,BY+BH/2-26,24,52);
 [[BX+2,1],[BX+BW-2,-1]].forEach(([a,d])=>{const b=BY+BH/2;Rr(x,'#f4f4f4',a-(d<0?2:0),b-18,2,36);Rr(x,'#f4f4f4',d>0?a:a-10,b-18,10,2);Rr(x,'#f4f4f4',d>0?a:a-10,b+16,10,2);for(let j=-16;j<16;j+=3)Rr(x,'rgba(255,255,255,.45)',d>0?a+2:a-10,b+j,8,1);for(let i=0;i<8;i+=3)Rr(x,'rgba(255,255,255,.45)',d>0?a+2+i:a-10+i,b-16,1,32);DW.sol.push(d>0?[a-1,b-19,a+11,b-15]:[a-11,b-19,a+1,b-15]);DW.sol.push(d>0?[a-1,b+15,a+11,b+19]:[a-11,b+15,a+1,b+19])});
 for(let i=BX-6;i<BX+BW+6;i+=10)Rr(x,'#5a5a64',i,BY-18,2,16);Rr(x,'#5a5a64',BX-6,BY-18,BW+12,1);for(let i=BX-6;i<BX+BW+6;i+=3)for(let j=BY-17;j<BY-3;j+=3)dot(x,'rgba(90,90,100,.35)',i,j);
 DW.sol.push([BX-6,BY-8,BX+BW+6,BY-4]);
 [[1160,500],[1280,500],[1160,580],[1280,580]].forEach(([a,b],i)=>{const w=110,h=72;
  for(let k=0;k<3;k++){Rr(x,'#6e4a2c',a+46,b+8+k*20,58,12);Rr(x,'#8a6440',a+46,b+8+k*20,58,1);if(!wi)for(let q=0;q<7;q++){const px=a+50+q*8,py=b+18+k*20;if((i+k)%3===0){E(x,'#3d7a34',px,py-3,3,3);dot(x,'#c8462c',px-1,py-5,2,2);dot(x,'#c8462c',px+1,py-3,2,2)}else if((i+k)%3===1){Rr(x,'#3d7a34',px-1,py-6,1,5);Rr(x,'#5fa444',px+1,py-7,1,6);Rr(x,'#e07a2e',px-1,py-1,3,2)}else{E(x,'#4f8a36',px,py-3,3.5,2.5);E(x,'#6aa84a',px-1,py-4,2,1.5)}}else Rr(x,'#f4f8fc',a+46,b+8+k*20,58,3)}
  for(let q=a;q<a+w;q+=7){if(q>a+20&&q<a+40)continue;E(x,wi?'#dfe8f0':'#2f6a32',q+3,b+h,4,4);E(x,wi?'#ffffff':'#4a8a40',q+2,b+h-2,3,2)}
  barrel(x,a+12,b+h-10);if(i===1&&!wi){Rr(x,'#c8462c',a+34,b+h-14,4,4);Pg(x,'#c8462c',[a+33,b+h-14,a+39,b+h-14,a+36,b+h-20]);Rr(x,'#4f7fc0',a+34,b+h-10,4,4);E(x,'#f0c8a0',a+36,b+h-16,2,2)}
  DW.sol.push([a,b+h-3,a+20,b+h+3],[a+40,b+h-3,a+w,b+h+3])});
 (()=>{const a=508,b=914;Rr(x,'rgba(0,0,0,.2)',a-18,b,36,3);Rr(x,'#8a5a34',a-16,b-12,32,12);Rr(x,'#a8693a',a-16,b-12,32,2);Rr(x,'#6b4428',a-16,b-30,2,18);Rr(x,'#6b4428',a+14,b-30,2,18);for(let i=0;i<36;i+=6)Pg(x,(i/6)%2?'#f4f0e6':'#3d6a4a',[a-18+i,b-32,a-12+i,b-32,a-12+i,b-26,a-18+i,b-26]);if(!wi){dCrate(x,a-8,b-12,'#c8462c');dCrate(x,a+6,b-12,'#e07a2e')}DW.sol.push([a-17,b-10,a+17,b+1])})();
 hay(x,860,946,S);hay(x,882,956,S);hay(x,846,962,S);barrel(x,724,916);barrel(x,736,920);
 (()=>{const a=930,b=986;Rr(x,'rgba(0,0,0,.25)',a-20,b,42,4);E(x,'#2a2a2a',a-12,b-7,9,9);E(x,'#5a5a5a',a-12,b-7,4,4);E(x,'#2a2a2a',a+14,b-4,6,6);E(x,'#5a5a5a',a+14,b-4,2.5,2.5);Rr(x,'#3d7a34',a-6,b-18,26,12);Rr(x,'#4f8a44',a-6,b-18,26,2);Rr(x,'#3d7a34',a-10,b-30,14,14);Rr(x,'#bfe0f0',a-8,b-28,10,8);Rr(x,'#2a2a2a',a+14,b-24,2,8);Rr(x,'#f2c94c',a+18,b-14,3,3);DW.sol.push([a-20,b-10,a+22,b+1])})();
 well(x,970,BACH[0]-10,S);DW.sol.push([958,BACH[0]-18,982,BACH[0]-8]);
 [300,560,820,1300,1480].forEach(a=>bench2(x,a,BACH[1]-2));
 (()=>{const a=310,b=RAIL-30;Rr(x,'rgba(0,0,0,.2)',a-22,b,44,3);Rr(x,'#3d6a4a',a-20,b-22,2,22);Rr(x,'#3d6a4a',a+18,b-22,2,22);Rr(x,'rgba(191,224,240,.6)',a-18,b-20,36,16);Rr(x,'#3d6a4a',a-22,b-26,44,5);Rr(x,'#5a8a5a',a-22,b-26,44,1);Rr(x,'#6b4428',a-14,b-8,28,3);if(wi)Rr(x,'#f4f8fc',a-22,b-28,44,2);DW.sol.push([a-21,b-6,a+21,b])})();
 Rr(x,'rgba(0,0,0,.25)',STEG[0]+2,STEG[1],STEG[2]-STEG[0],STEG[3]-STEG[1]+2);for(let j=STEG[1];j<STEG[3];j+=4){Rr(x,'#8a5a34',STEG[0],j,STEG[2]-STEG[0],3);Rr(x,'#a8693a',STEG[0],j,STEG[2]-STEG[0],1)}Rr(x,'#4a2c18',STEG[0]-1,STEG[1]-2,3,7);Rr(x,'#4a2c18',STEG[2]-2,STEG[1]-2,3,7);
 (()=>{const a=346,b=806;E(x,'rgba(0,0,0,.2)',a,b+2,16,3);Pg(x,'#4f7fc0',[a-16,b-6,a+16,b-6,a+12,b,a-12,b]);Rr(x,'#f4f0e6',a-16,b-7,32,2);Rr(x,'#8a5a34',a-4,b-6,8,2);if(wi)Rr(x,'#f4f8fc',a-14,b-9,28,2);DW.sol.push([a-16,b-6,a+16,b+1])})();
 if(!wi)scarecrow(x,86,880);
 wSign(x,206,878,'FELDER',1);wSign(x,1170,806,'WEIDE',1);wSign(x,1490,1078,'WIESE',1);wSign(x,1186,244,'HÜGEL',-1);wSign(x,1114,806,'HOF',-1);
};
/* Bäume, Büsche, Laternen */
[[1004,40],[1000,170],[1200,60],[1262,120],[1340,60],[1420,90],[1580,40],[1590,160],[1380,184]].forEach(([a,b],i)=>wTree(DW,a,b,i%2));
[[1560,100],[1460,40]].forEach(([a,b])=>wFir(DW,a,b,1));
wBush(DW,972,240);
[[40,560],[150,520],[440,520],[600,520],[960,540],[1590,500],[1424,520]].forEach(([a,b],i)=>wTree(DW,a,b,i%2===0));
wlSpr(DW,{x:90,y:612,t:'bh',key:'baumhaus',cw:100,ch:130,sol:[80,602,100,613],fade:1,draw:(x,W,H,S)=>{const b=H-2,cx=W/2;E(x,'rgba(0,0,0,.2)',cx,b-1,26,4);Rr(x,'#5a3820',cx-9,b-62,18,62);Rr(x,'#7a4a2a',cx-9,b-62,5,62);Rr(x,'#4a2c18',cx+5,b-62,3,62);for(let j=b-60;j<b;j+=7)Rr(x,'#4a2c18',cx-6,j,4,1);Pg(x,'#5a3820',[cx-9,b-4,cx-18,b,cx+18,b,cx+9,b-4]);const t=treeN(1);x.drawImage(t,cx-t.width*1.05,b-128,t.width*2.1,t.height*1.7);
 Rr(x,'#5a3820',cx-32,b-68,64,5);Rr(x,'#7a4a2a',cx-32,b-68,64,1);for(let i=cx-30;i<cx+32;i+=6)Rr(x,'#5a3820',i,b-74,2,6);Rr(x,'#5a3820',cx-32,b-75,64,2);Rr(x,'#a8693a',cx-24,b-98,44,26);for(let j=b-96;j<b-72;j+=4)Rr(x,'#8a5a34',cx-24,j,44,1);Pg(x,'#7a3a2a',[cx-30,b-98,cx+26,b-98,cx-2,b-116]);Rr(x,'#3a2418',cx-8,b-92,11,20);Rr(x,'#bfe0f0',cx+8,b-92,8,7);Rr(x,'#3a2418',cx+11,b-92,1,7);
 for(let j=b-66;j<b;j+=6)Rr(x,'#8a5a34',cx+20,j,10,2);Rr(x,'#6b4428',cx+20,b-68,2,68);Rr(x,'#6b4428',cx+28,b-68,2,68);Rr(x,'#c8462c',cx-22,b-110,1,14);Pg(x,'#c8462c',[cx-21,b-110,cx-12,b-107,cx-21,b-104]);if(S==='wi')Pg(x,'#f4f8fc',[cx-28,b-99,cx+24,b-99,cx-2,b-114])}});
for(let i=0;i<3;i++)for(let j=0;j<3;j++){const a=1066+i*46+(j%2)*20,b=806+j*50;wlSpr(DW,{x:a,y:b,t:'apfel',key:'apfel',cw:44,ch:52,sol:[a-4,b-4,a+4,b+1],fade:1,draw:(x,W,H,S)=>{const t=treeN(0);x.drawImage(t,(W-t.width)/2,H-t.height);if(S==='so'||S==='he'){const r=rng(5);for(let k=0;k<10;k++)E(x,S==='he'?'#c8462c':'#e05a3a',W/2-12+r()*24,H-t.height+6+r()*20,1.8,1.8)}else if(S==='fr'){const r=rng(9);for(let k=0;k<16;k++)dot(x,'#f8e0ea',W/2-14+r()*28,H-t.height+4+r()*22,2,2)}}})}
(()=>{const r=rng(1234);for(let row=0;row<3;row++){for(let a=6+row*11;a<1600;a+=24+r()*10){if(a>1428&&a<1498)continue;if(a>955&&a<1015&&row===0)continue;const b=1046+row*22+r()*6;if(r()<.55)wFir(DW,a,b,r()<.5);else wTree(DW,a,b,r()<.5)}}})();
[[60,780],[520,780],[1000,780],[740,800],[1590,800]].forEach(([a,b])=>wTree(DW,a,b,1));
[[350,520],[1446,640],[30,640],[230,800],[1580,960],[1222,980]].forEach(([a,b])=>wBush(DW,a,b));
[[1000,262],[1160,262],[1320,262],[1480,262],[1580,262],[1126,600],[166,600],[626,600],[100,BACH[0]-2],[400,BACH[0]-2],[760,BACH[0]-2],[1000,BACH[0]-2],[1260,BACH[0]-2],[1560,BACH[0]-2],[1200,150],[1440,150],[244,RAIL-30],[380,RAIL-30]].forEach(([a,b])=>wLamp(DW,a,b));
wlSpr(DW,{x:1480,y:168,t:'mill',key:'mill2',cw:86,ch:118,sol:[1456,146,1504,168],fade:1,draw:(x,W,H,S)=>{const b=H-2,cx=W/2;E(x,'rgba(0,0,0,.22)',cx,b-1,30,4);Pg(x,'#bfb3a0',[cx-24,b,cx+24,b,cx+15,b-74,cx-15,b-74]);Pg(x,'#d4c8b4',[cx-24,b,cx-8,b,cx-6,b-74,cx-15,b-74]);for(let j=b-70;j<b;j+=5)Rr(x,'rgba(0,0,0,.07)',cx-22,j,44,1);
 Pg(x,'#6a3a2a',[cx-18,b-73,cx+18,b-73,cx+12,b-88,cx-12,b-88]);Pg(x,'#8a4a3a',[cx-12,b-88,cx+12,b-88,cx,b-98]);for(let j=b-86;j<b-74;j+=3)Rr(x,'rgba(0,0,0,.12)',cx-16,j,32,1);if(S==='wi')Pg(x,'#f4f8fc',[cx-12,b-89,cx+12,b-89,cx,b-97]);
 Rr(x,'#5a3820',cx-24,b-30,48,3);Rr(x,'#7a4a2a',cx-24,b-30,48,1);for(let i=cx-24;i<=cx+24;i+=6)Rr(x,'#5a3820',i,b-36,1,6);Rr(x,'#5a3820',cx-24,b-37,48,1);
 Rr(x,'#3a2418',cx-6,b-20,12,19);Rr(x,'#7a4a2a',cx-5,b-19,10,18);E(x,'#3a2418',cx,b-20,6,3);Rr(x,'#3a2418',cx-5,b-52,10,10);Rr(x,'#bfe0f0',cx-4,b-51,8,8);Rr(x,'#3a2418',cx-.5,b-51,1,8);Rr(x,'#3a2418',cx+10,b-62,6,7);Rr(x,'#bfe0f0',cx+11,b-61,4,5);Rr(x,'#3a2418',cx-16,b-62,6,7);Rr(x,'#bfe0f0',cx-15,b-61,4,5)}});
/* Gebäude */
bau('wagner',1040,405);bau('reuter',1236,405);bau('behrendt',1386,405);
bau('kita',520,612);bau('verein',1040,612);
bau('hof',640,912,{d:24});bau('scheune',800,912,{d:24});bau('kapelle',1100,98,{d:20});bau('imkerei',1520,628);bau('kalle',400,826);
[['laube1',1180,548],['laube2',1300,548],['laube3',1180,628],['laube4',1300,628]].forEach(([k,a,b])=>bau(k,a,b,{d:14}));
/* ---------- Orte und Leute ---------- */
const DOB=(rc,lab,a,v,o={})=>DW.ob.push({rc,lab,a,v,...o});
DOB([1456,100,1504,168],'Windmühle','wsp','muehle',{ap:[1480,180],lp:[1480,40]});
DOB([1078,40,1122,98],'Kapelle','wsp','kapelle',{ap:[1100,108],lp:[1100,24]});
DOB([1020,110,1180,176],'Alter Friedhof','wsp','friedhof',{ap:[1100,186],lp:[1050,104]});
DOB([1288,160,1312,180],'Aussicht','wsp','aussicht',{ap:[1300,186]});
DOB([60,500,120,612],'Baumhaus','wsp','baumhaus',{ap:[120,624],lp:[90,480]});
DOB([780,540,840,580],'Bolzplatz','wsp','bolz',{ap:[806,600]});
DOB([1480,840,1560,896],'Hünengrab','wsp','huenen',{ap:[1520,906]});
DOB([1286,852,1394,892],'Ententeich','wsp','ente',{ap:[1340,904]});
DOB([970,1050,1000,1070],'Fuchsbau','wsp','fuchsbau',{ap:[985,1036]});
DOB([STEG[0],STEG[1],STEG[2],STEG[1]+10],'Angeln','angeln','',{ap:[456,772],lp:[456,734]});
DOB([1442,1084,1482,1100],'Zur Wiese','enter','wiese',{ap:[1462,1080],lp:[1462,1060]});
DOB([1456,330,1552,380],'Pool','wsp','pool',{ap:[1504,398],lp:[1504,322]});
DOB([1020,350,1060,405],'Schreinerei Wagner','wsp','wagner',{ap:[1040,416],lp:[1040,330]});
DOB([1216,350,1256,405],'Haus Reuter','wsp','reuter',{ap:[1236,416],lp:[1236,336]});
DOB([1366,350,1406,405],'Haus Behrendt','wsp','behrendt',{ap:[1386,416],lp:[1386,330]});
DOB([500,560,540,612],'Kita Pusteblume','wsp','kita',{ap:[520,628],lp:[520,546]});
DOB([1020,570,1060,612],'Vereinsheim','wsp','verein',{ap:[1040,628],lp:[1040,556]});
DOB([380,790,420,826],'Kalles Haus','wsp','kallehaus',{ap:[400,838],lp:[400,770]});
DOB([780,860,820,912],'Scheune','wsp','scheune',{ap:[800,924],lp:[800,846]});
DOB([1500,580,1540,628],'Imkerei','wsp','imkerei',{ap:[1520,640],lp:[1520,560]});
DOB([280,RAIL-34,340,RAIL-14],'Haltepunkt','wsp','bahn',{ap:[310,RAIL-20],lp:[310,RAIL-62]});
DOB([958,BACH[0]-30,982,BACH[0]-8],'Brunnen','wsp','brunnen',{ap:[970,BACH[0]+4]});
wPerson(DW,'frieda',{n:'Imkerin Frieda',sub:'Imkerei an der Bachstraße',x:1488,y:590,lk:{hair:'#c8a06a',skin:'#f0c8a0',shirt:'#e8c86a',pants:'#5a4030',fem:1,dress:'#e8c86a'},when:()=>!isNight()&&season()!=='wi',
 lines:['Meine Bienen fliegen bis zum Lindenhügel und zurück. Jeden Tag.','Wer Honig will, muss Geduld haben. Und Mut.','Die Obstbäume hinterm Bach tragen nur so viel, weil meine Bienen fleißig sind.','Im Winter schlafen die Bienen eng aneinander. Wie deine Katzen, oder?'],
 b:()=>[['Honig kaufen (4 Taler)',()=>{if(G.taler<4)return'Dafür reicht dein Geld nicht.';G.taler-=4;KOS().z.honig=(KOS().z.honig||0)+1;save();hud();return'Ein Glas Honig liegt jetzt in deinem Vorrat.'},G.taler>=4],['Bei den Bienen helfen',()=>{if(!wOnce('frieda'))return'Für heute ist alles erledigt.';G.herz+=3;KOS().z.honig=(KOS().z.honig||0)+1;save();hud();return'Du hilfst beim Rahmen-Ziehen. Frieda schenkt dir ein Glas Honig. +3 Herzen.'},!wDone('frieda')]]});
wPerson(DW,'henrik',{n:'Müller Henrik',sub:'Windmühle auf dem Lindenhügel',x:1446,y:184,lk:{hair:'#f4f4f4',skin:'#f0c8a0',shirt:'#f4f0e6',pants:'#7a6a5a',old:1},when:()=>!isNight(),
 lines:['Die Mühle läuft seit 1820. Nur der Wind entscheidet, wann.','Mehl aus dem Supermarkt? Pff. Probier meins.','Von hier oben siehst du, wie der Bach sich durchs Dorf schlängelt.','Früher hat Hilde hier Futter für ihre Tiere mahlen lassen. Umsonst.'],
 b:()=>[['Mehl kaufen (2 Säcke, 3 Taler)',()=>{if(G.taler<3)return'Dafür reicht dein Geld nicht.';G.taler-=3;KOS().z.mehl=(KOS().z.mehl||0)+2;save();hud();return'Zwei Säcke frisches Mehl liegen jetzt in deinem Vorrat.'},G.taler>=3],['Säcke tragen helfen',()=>{if(!wOnce('henrik'))return'Für heute ist alles getragen.';G.taler+=12;save();hud();return'Du schleppst zehn Säcke die Treppe runter. Henrik gibt dir 12 Taler.'},!wDone('henrik')]]});
wPerson(DW,'kalle',{n:'Opa Kalle',sub:'Angler am Steg',x:472,y:752,dir:'u',lk:{hair:'#d9d9d9',skin:'#e8b890',shirt:'#3d6a4a',pants:'#3a3a40',old:1},when:()=>!isNight()&&season()!=='wi',
 lines:['Psst. Die Forellen hören jedes Wort.','Morgens beißen sie am besten. Abends auch. Mittags lügen sie.','Unter der Steinbrücke wohnt ein Hecht, so groß wie ein Fahrrad. Ehrlich.','Ich angle seit sechzig Jahren hier. Gefangen hab ich fast nie was. Ist auch nicht der Punkt.','Früher bin ich die Kleinbahn gefahren. Lokführer, dreißig Jahre lang.'],
 b:()=>[['Eine Geschichte hören',()=>{if(!wOnce('kalle'))return'„Morgen erzähl ich dir die mit dem Hecht. Die ist wahr.“';G.herz+=2;save();hud();return'Kalle erzählt vom großen Hochwasser 1962, als die Enten durch die Bachstraße geschwommen sind. +2 Herzen.'},!wDone('kalle')],['Selbst angeln',()=>{closeD();act({a:'angeln'});return''}]]});
wPerson(DW,'anke',{n:'Bäuerin Anke',sub:'Hof Sommerfeld',x:540,y:924,lk:{hair:'#7a3a1a',skin:'#f0c8a0',shirt:'#4f7fc0',pants:'#3a3a50',fem:1},when:()=>!isNight(),
 lines:['Die Hühner legen besser, seit Hilde wieder im Dorf ist. Zufall? Glaub ich nicht.','Im Hofladen ist alles frisch. Heute früh noch im Stall gewesen.','Die Sonnenblumen sind für die Vögel. Und für mich.','Kürbisse wachsen im Herbst, wenn du geduldig bist.'],
 b:()=>[['Hofladen',()=>{closeD();openD('hofladen','');return''}],['Im Stall helfen',()=>{if(!wOnce('anke'))return'Für heute ist der Stall sauber.';G.taler+=15;KOS().z.eier=(KOS().z.eier||0)+2;save();hud();return'Du mistest aus und sammelst Eier. Anke gibt dir 15 Taler und 2 Eier.'},!wDone('anke')]]});
wPerson(DW,'yilmaz',{n:'Frau Yilmaz',sub:'Schrebergarten',x:1246,y:560,lk:{hair:'#2a1d15',skin:'#d8a47a',shirt:'#5f8a3a',pants:'#3a3a50',fem:1,dress:'#5f8a3a'},when:()=>!isNight()&&season()!=='wi',
 lines:['Tomaten brauchen Sonne und Geduld. Wie Menschen.','Mein Nachbar im Garten hat Zucchini so groß wie Hunde.','Jeden Morgen um sechs bin ich hier. Die Schnecken auch.'],
 b:()=>[['Unkraut jäten',()=>{if(!wOnce('yilmaz'))return'Für heute ist alles gejätet.';const z=KOS().z;z.tomaten=(z.tomaten||0)+2;z.moehren=(z.moehren||0)+2;save();hud();return'Du jätest ein Beet. Frau Yilmaz gibt dir 2 Tomaten und 2 Möhren für deinen Vorrat.'},!wDone('yilmaz')]]});
wPerson(DW,'paul',{n:'Schreiner Paul Wagner',sub:'Fachwerkhaus an der Hauptstraße',x:1112,y:430,lk:{hair:'#6b4428',skin:'#f0c8a0',shirt:'#8a5a34',pants:'#3a3a50'},when:()=>!isNight(),
 lines:['Holz riecht nach Wald, auch wenn es schon lange ein Tisch ist.','Das Fachwerk hier ist von 1786. Kein Nagel drin, nur Holzdübel.','Wenn dein Tierheim mal ein neues Regal braucht: du weißt, wo ich wohne.'],
 b:()=>[['Bretter schleifen helfen',()=>{if(!wOnce('paul'))return'Für heute ist alles glatt.';G.taler+=10;save();hud();return'Ihr schleift zwei Stunden lang. Paul gibt dir 10 Taler und Sägemehl in den Haaren gratis.'},!wDone('paul')]]});
wPerson(DW,'lotte',{n:'Lotte Behrendt',sub:'wohnt im roten Holzhaus',x:1430,y:404,lk:{hair:'#e8c86a',skin:'#f0c8a0',shirt:'#e8556a',pants:'#4f7fc0',fem:1,kid:1},when:()=>!isNight()&&season()!=='so',
 lines:['Im Sommer bin ich jeden Tag im Pool!','Ich kann schon zehn Sekunden tauchen!','Im Winter hat der Pool eine Decke an. Wie ich im Bett.','Papa sagt, im Mai machen wir den Pool wieder auf.'],b:()=>[]});
const HOFL=['eier','milch','kartoffeln','moehren','aepfel','kuerbis','zwiebel','quark'];
DLG.hofladen=()=>`<h2>Hofladen Sommerfeld</h2><p class="mut">Frisch vom Hof, je 1 Taler günstiger als im Supermarkt. Du hast ${G.taler} Taler.</p><div class="alist">${HOFL.filter(q=>ZUT[q]).map(q=>{const p=Math.max(1,ZUT[q][1]-1),n=(KOS().z[q]||0);return`<div class="arow"><span class="zic" style="background:${ZUT[q][3]}"></span><b>${esc(ZUT[q][0])}</b> <span class="mut">im Vorrat: ${n}</span><button class="px grn" data-a="kobuy" data-v="${q}|${p}|1"${G.taler<p?' disabled':''}>${p} Taler</button></div>`}).join('')}</div>`;
Object.assign(WPLC,{
 muehle:{n:'Windmühle',sub:'Lindenhügel',t:'Die Flügel knarren im Wind. Über der Tür steht in alter Schrift: „Gott gebe Wind und Korn, 1820“. Drinnen riecht es nach Mehl und Holz.'},
 kapelle:{n:'Friedhofskapelle',sub:'Lindenhügel',t:'Eine kleine Kapelle aus Feldsteinen. Durch die bunten Fenster fällt farbiges Licht auf eine Holzbank. Auf einem Tisch stehen Kerzen.',
  b:()=>[['Eine Kerze anzünden',()=>{if(!wOnce('kerze'))return'Deine Kerze von heute brennt noch.';G.herz+=2;save();hud();return'Du zündest eine Kerze an. Für alle Tiere, die kein Zuhause gefunden haben. +2 Herzen.'},!wDone('kerze')]]},
 friedhof:{n:'Alter Friedhof',sub:'Lindenhügel',t:()=>'Ruhig ist es hier oben. Zwischen den alten Steinen wächst Moos. Ein Stein ist neuer als die anderen: „Anton Behrens, Förster. Er kannte jeden Baum.“ Daneben: „Konrad Petersen, Briefträger, 1940 bis 2016.“'+(G.hg&&G.hg.fin?' Auf beiden Gräbern liegt eine frische Rosa Hilde.':''),
  b:()=>[['Eine Blume hinlegen',()=>{if(!(G.gift&&G.gift.blume>0))return'Du hast keine Blume dabei.';if(!wOnce('grab'))return'Heute liegt schon eine Blume von dir hier.';G.gift.blume--;G.herz+=4;save();hud();return'Du legst eine Blume auf Antons Grab. Irgendwo im Wald bellt ein Fuchs. +4 Herzen.'},!!(G.gift&&G.gift.blume>0)&&!wDone('grab')]]},
 aussicht:{n:'Aussichtsbank',sub:'Lindenhügel',t:'Von hier oben siehst du alles: die Dächer, die Hauptstraße, den Bach, der sich silbern durch die Wiesen schlängelt, die Felder, die Kleinbahn, den Waldrand. Und ganz weit hinten, wenn die Luft klar ist, ein Glitzern. Das Meer.',
  b:()=>[['Kurz ausruhen',()=>{if(!wOnce('bank'))return'Du hast heute schon hier gesessen.';G.herz+=2;save();hud();return'Du sitzt eine Weile und schaust. Die Gedanken werden ruhig. +2 Herzen.'},!wDone('bank')]]},
 baumhaus:{n:'Baumhaus',sub:'Die alte Eiche an der Hecke',t:()=>(typeof kcS==='function'&&kcS('detektiv')>=6)?'An der Tür hängt eine Urkunde: „Detektivclub Pfote, Hauptquartier. Fall Nr. 1 gelöst.“ Drinnen liegen Lupen, Kekse und ein Heft mit Pfotenabdrücken. Mia und Tobi haben dich als Ehrenmitglied eingetragen.':'Ein wackeliges Schild: „Nur für Mitglieder! (und Tiere)“. Durch die Ritzen siehst du Kissen, eine Taschenlampe und eine Kekskiste. Hier treffen sich die Dorfkinder.',
  b:()=>[['Hochklettern',()=>{if(!wOnce('baum'))return'Du warst heute schon oben.';G.taler+=6;save();hud();return'Oben findest du unter einem Kissen 6 Taler und einen Zettel: „Für Notfälle. Detektivclub Pfote.“ Du lässt einen Keks als Dank da.'},!wDone('baum')]]},
 bolz:{n:'Bolzplatz',sub:'Neben dem Vereinsheim',t:'Ein Tor hat ein Loch im Netz. Auf dem Rasen liegt ein Ball, der schon bessere Tage gesehen hat.',
  b:()=>[['Aufs Tor schießen',()=>{const h=Math.random()<.55;if(wOnce('bolz')){G.herz+=1;save();hud()}return h?'TOOOR! Irgendwo jubelt ein Kind. Du verbeugst dich vor den Spatzen.':'Knapp vorbei. Der Ball rollt in die Brennnesseln. Ein Klassiker.'}]]},
 huenen:{n:'Hünengrab',sub:'Auf der Weide',t:'Fünf riesige Steine, so alt, dass keiner weiß, wer sie aufgestellt hat. In einen ist eine Spirale geritzt. Kinder erzählen, dass man hier um Mitternacht Füchse tanzen sieht.',
  b:()=>[['Den Stein mit der Spirale berühren',()=>{if(!wOnce('huenen'))return'Der Stein ist kühl und still.';if(Math.random()<.25){G.taler+=25;save();hud();return'Unter dem Stein glitzert etwas: eine alte Münze! 25 Taler.'}G.herz+=1;save();hud();return'Der Stein ist warm von der Sonne. Ein gutes Gefühl. +1 Herz.'},!wDone('huenen')]]},
 ente:{n:'Ententeich',sub:'Auf der Weide',t:'Ein kleiner Teich voller Seerosen. Eine Entenfamilie zieht ihre Runden. Die Kleinen schwimmen in einer perfekten Reihe hinterher.',
  b:()=>[['Enten füttern (1 Futter)',()=>{if(G.futter<1)return'Du hast kein Futter dabei.';if(!wOnce('ente'))return'Die Enten sind schon satt und dösen.';G.futter-=1;G.herz+=3;save();hud();return'Die Enten kommen quakend angeschwommen. Eine kleine traut sich sogar an deine Hand. +3 Herzen.'},G.futter>=1&&!wDone('ente')]]},
 fuchsbau:{n:'Fuchsbau',sub:'Am Waldrand',t:()=>isNight()?'Im Mondlicht siehst du zwei leuchtende Augen am Eingang. Eine Füchsin. Sie schaut dich an, dann verschwindet sie lautlos.':'Ein Loch unter einer Wurzel, daneben Federn und ein abgenagter Knochen. Hier wohnt eine Fuchsfamilie. Abends kommen sie raus.'},
 pool:{n:'Pool der Behrendts',sub:'Im Garten hinter der Hecke',t:()=>{const S=season();return S==='so'?'Das Wasser glitzert türkis. Lotte winkt: „Komm rein!“ Auf der Liege liegt ein Handtuch mit Dinos.':S==='wi'?'Der Pool ist mit einer dicken Plane abgedeckt, darauf liegt Schnee. Im Winter ist hier zu. Erst im Sommer wieder.':S==='fr'?'Die Abdeckung ist schon runter, aber das Wasser ist noch eiskalt. Lotte hält mutig einen Zeh rein und quietscht.':'Die ersten Blätter schwimmen im Wasser. Herr Behrendt fischt sie mit einem Kescher raus. Bald wird abgedeckt.'},
  b:()=>{const S=season();if(S==='so')return[['Reinspringen',()=>{if(!wOnce('pool'))return'Du warst heute schon schwimmen. Deine Haut ist noch ganz schrumpelig.';G.herz+=4;save();hud();return'PLATSCH! Du springst rein, Lotte jubelt. Herrlich kühl. +4 Herzen.'},!wDone('pool')]];if(S==='wi')return[];return[['Füße reinhalten',()=>'Brrr! Viel zu kalt. Im Sommer geht es wieder richtig rein.']]}},
 wagner:{n:'Schreinerei Wagner',sub:'Fachwerkhaus von 1786',t:'Aus der Werkstatt hört man eine Säge. Vor der Tür stehen ein halb fertiger Schaukelstuhl und ein Vogelhaus.',
  b:()=>[['Ein Vogelhaus kaufen (12 Taler)',()=>{if(G.taler<12)return'Dafür reicht dein Geld nicht.';if(wS().m.vh)return'Du hast schon ein Vogelhaus von Paul.';G.taler-=12;wS().m.vh=1;G.herz+=3;save();hud();return'Paul packt dir ein Vogelhaus ein. „Für den Hof, die Meisen werden es lieben.“ +3 Herzen.'},G.taler>=12&&!wS().m.vh]]},
 reuter:{n:'Haus Reuter',sub:'Backsteinhaus mit Erker',t:'Frau Reuter war vierzig Jahre Lehrerin im Dorf. Im Erker stapeln sich Bücher, auf der Fensterbank schläft ein dicker roter Kater.',
  b:()=>[['Ein Buch ausleihen',()=>{if(!wOnce('buch'))return'„Lies erst mal das von heute, Kind.“';G.herz+=2;save();hud();return'Frau Reuter gibt dir „Die Kunst, Katzen zu verstehen“. +2 Herzen.'},!wDone('buch')]]},
 behrendt:{n:'Haus Behrendt',sub:'Rotes Holzhaus mit Veranda',t:'Die Behrendts sind aus Schweden zurückgezogen und haben das Haus rot gestrichen, „damit es nach Zuhause aussieht“. Auf der Veranda hängt eine Hängematte.'},
 kita:{n:'Kita Pusteblume',sub:'An der Hecke',t:()=>isNight()?'Alles dunkel. An den Fenstern kleben Papiersterne.':'Drinnen wird gesungen. An den Fenstern kleben Bilder von Hunden, Katzen und einem sehr grünen Pferd.',
  b:()=>[['Vorlesen',()=>{if(isNight())return'Die Kita ist geschlossen.';if(!wOnce('kita'))return'Die Kinder schlafen gerade Mittagsschlaf.';G.herz+=3;save();hud();return'Du liest „Der kleine Hund, der Angst vor Pfützen hatte“ vor. Zwanzig Kinder hören gebannt zu. +3 Herzen.'},!wDone('kita')&&!isNight()]]},
 verein:{n:'Vereinsheim',sub:'Sportverein, gegründet 1921',t:'An der Wand hängen alte Mannschaftsfotos und ein Pokal von 1987. Es riecht nach Bratwurst und Rasen.',
  b:()=>[['Beim Training helfen',()=>{if(!wOnce('verein'))return'Das Training ist für heute vorbei.';G.taler+=8;G.herz+=1;save();hud();return'Du stellst Hütchen auf und sammelst Bälle ein. Der Trainer gibt dir 8 Taler. +1 Herz.'},!wDone('verein')]]},
 kallehaus:{n:'Kalles Haus',sub:'Am Bach',t:'Ein kleines Steinhaus mit blauen Fensterläden. Neben der Tür hängt ein altes Schild: „Lindenbahn, Lok 3“. Im Garten liegt ein Ruderboot.'},
 scheune:{n:'Scheune',sub:'Hof Sommerfeld',t:'Drinnen ist es warm und riecht nach Heu. Zwei Katzen schlafen auf einem Strohballen. Oben auf dem Heuboden gurrt eine Taube.',
  b:()=>[['Heu holen (3 Taler)',()=>{if(G.taler<3)return'Dafür reicht dein Geld nicht.';G.taler-=3;G.futter=(G.futter||0)+2;save();hud();return'Anke packt dir Heu ein. +2 Futter.'},G.taler>=3]]},
 imkerei:{n:'Imkerei',sub:'An der Bachstraße',t:'Regale voller Honiggläser, hell und dunkel. Ein Schild: „Lindenhonig, Rapshonig, Waldhonig. Bitte Geld in die Dose.“'},
 brunnen:{n:'Dorfbrunnen',sub:'Bachstraße',t:'Ein alter Ziehbrunnen. Das Wasser ist klar und kalt. Wer eine Münze reinwirft, darf sich etwas wünschen.',
  b:()=>[['Eine Münze reinwerfen (1 Taler)',()=>{if(G.taler<1)return'Du hast keinen Taler.';if(!wOnce('brunnen'))return'Ein Wunsch am Tag reicht.';G.taler-=1;G.herz+=2;save();hud();return'Plopp. Du wünschst dir was. Es bleibt geheim. +2 Herzen.'},G.taler>=1&&!wDone('brunnen')]]},
 bahn:{n:'Haltepunkt Kleinbahn',sub:'Lindenbahn',t:'Ein kleines grünes Wartehäuschen, ein Fahrplan von 1998 und Moos zwischen den Schienen. Hier fährt schon lange kein Zug mehr.'}});
/* Weg zur Wiese */
{const _so=solids;solids=function(s){let R=_so(s);if(s==='wiese'){R=R.filter(r=>!(r[0]===0&&r[1]===300&&r[2]===520));R.push([0,300,380,320],[420,300,520,320])}return R}}
{const _o=objs;objs=function(s){const O=_o(s);if(s==='wiese')O.push({rc:[380,304,420,320],ap:[400,296],lab:'Ins Dorf',lp:[400,286],a:'enter',v:'ort'});return O}}
{const _sp=spawnFor;spawnFor=function(to,from){if(to==='wiese'&&from==='ort')return[400,292];return _sp(to,from)}}
/* Entdeckungen */
[['d_huegel',1300,190,'Lindenhügel','Der höchste Punkt im Dorf.'],['d_muehle',1480,190,'Windmühle','Seit 1820 dreht sie sich.'],['d_friedhof',1100,192,'Kapelle und Friedhof','Ruhe zwischen alten Steinen.'],['d_obst',1110,880,'Obstwiese','Äpfel im Sommer und Herbst.'],['d_bienen',1500,610,'Imkerei','Hier summt es den ganzen Tag.'],
 ['d_baumhaus',120,630,'Baumhaus','Hauptquartier der Dorfkinder.'],['d_bolz',806,610,'Bolzplatz','Tore mit Löchern im Netz.'],['d_garten',1260,660,'Schrebergärten','Tomaten, Möhren und Gartenzwerge.'],['d_steg',456,786,'Kalles Steg','Opa Kalles Lieblingsplatz.'],['d_bachstr',700,660,'Bachstraße','Bänke, Laternen und der Brunnen.'],
 ['d_steinbr',1141,786,'Steinbrücke','Gebaut 1871. Unten wohnt ein Hecht.'],['d_hof',640,930,'Hof Sommerfeld','Hühner, Kühe und ein Hofladen.'],['d_teich',1340,910,'Ententeich','Oben auf der Weide.'],['d_huenen',1520,912,'Hünengrab','Fünf Steine, älter als das Dorf.'],['d_fuchs',985,1036,'Fuchsbau','Abends kommen die Füchse raus.'],['d_bahn',310,RAIL-16,'Alter Haltepunkt','Hier hielt früher die Lindenbahn.'],['d_pool',1504,400,'Pool der Behrendts','Im Sommer das beste Plätzchen im Dorf.'],['d_kita',520,630,'Kita Pusteblume','Bunte Hände an der Wand.']].forEach(a=>wSpot(DW,...a));
/* Sammelstellen */
[[1060,830,'apfel',['so','he']],[1120,872,'apfel',['so','he']],[1170,830,'apfel',['so','he']],[1100,930,'apfel',['so','he']],
 [40,1036,'beere',['so']],[300,1040,'beere',['so']],[700,1040,'beere',['so','he']],[1100,1036,'pilz',['he']],[880,1040,'pilz',['he','fr']],[1320,1040,'pilz',['he']],
 [20,620,'kraut',['fr','so']],[1250,1000,'kraut',['fr','so']],[540,780,'blume',['fr','so']],[1450,820,'blume',['fr','so']],[1230,900,'blume',['fr','so']],[1400,176,'blume',['fr','so']],
 [640,960,'ei'],[80,880,'kart',['he']],[120,920,'kart',['he']],[640,1024,'kuerb',['he']],[720,1024,'kuerb',['he']],[1520,920,'muenze'],
 [200,1040,'zapfen',['wi','he']],[1000,1040,'zapfen',['wi']],[1580,1030,'zapfen',['wi']],[1240,190,'kraut',['fr','so']]].forEach(([x,y,k,s])=>DW.fo.push({x,y,k,s}));
/* Bewegung */
const DCH=[0,1,2,3,4].map(i=>({x:580+i*26,y:960,tx:0,ty:0,w:0}));
const DCOW=[0,1,2].map(i=>({x:900+i*36,y:850+i*14,tx:0,ty:0,w:0,f:i%2}));
function cowDraw(x0,y0,fl,k,now){const d=fl?-1:1,eat=Math.floor(now/900+k)%3===0;E(X,'rgba(0,0,0,.22)',x0,y0+1,10,2);Rr(X,'#f4f0e6',x0-8,y0-11,16,8);Rr(X,'#2a2a2a',x0-4,y0-11,5,4);Rr(X,'#2a2a2a',x0+3,y0-8,3,3);[-7,-3,4,7].forEach(a=>Rr(X,'#e8e0d0',x0+a,y0-3,2,4));Rr(X,'#f4f0e6',x0+d*8-(d<0?5:0),y0-(eat?8:13),6,6);Rr(X,'#e8a0a0',x0+d*12-(d<0?1:0),y0-(eat?5:10),2,3);dot(X,'#2a2a2a',x0+d*10,y0-(eat?7:12),1,1);Rr(X,'#c8c0b0',x0+d*9,y0-(eat?9:14),1,2)}
DW.anim=(list,now)=>{const S=season(),wi=S==='wi',n=isNight();
 list.push({y:169,f:()=>{const a=now/1500,cx=1480,cy=168-80;for(let k=0;k<4;k++){const t=a+k*Math.PI/2,ex=cx+Math.cos(t)*40,ey=cy+Math.sin(t)*40;St(X,'#4a2c18',2,[cx,cy,ex,ey]);const px=-Math.sin(t)*7,py=Math.cos(t)*7;const p0x=cx+Math.cos(t)*10,p0y=cy+Math.sin(t)*10;Pg(X,'rgba(244,240,230,.95)',[p0x,p0y,ex,ey,ex+px,ey+py,p0x+px,p0y+py]);for(let q=1;q<4;q++){const qx=p0x+(ex-p0x)*q/4,qy=p0y+(ey-p0y)*q/4;St(X,'#8a7a64',1,[qx,qy,qx+px,qy+py])}}E(X,'#3a2418',cx,cy,4,4);E(X,'#6b4428',cx,cy,2,2)}});
 if(!wi){for(let k=0;k<4;k++){const t=((now/42000+k*.25)%1),x0=40+t*1520,y0=rvY(x0)+Math.sin(now/1500+k)*4;list.push({y:y0,f:()=>wDuck(x0,y0,now,k)})}
  for(let k=0;k<3;k++){const a=now/3000+k*2,x0=1340+Math.cos(a)*36,y0=872+Math.sin(a)*14;list.push({y:y0,f:()=>wDuck(x0,y0,now,k)})}}
 if(!n&&(S==='fr'||S==='so')){[[300,560],[1230,560],[1350,860],[300,900],[1100,860]].forEach(([a,b],k)=>{const x0=a+Math.sin(now/900+k)*30,y0=b+Math.cos(now/700+k*2)*14-10;list.push({y:y0+30,f:()=>wButterfly(x0,y0,now,k,['#f2c94c','#f4f0e9','#c9a6d8','#e8939e','#7ab0e0'][k])})})}
 if(!n)DCH.forEach((h,k)=>{if(h.w>0)h.w-=.016;else{if(!h.tx){h.tx=566+Math.random()*110;h.ty=944+Math.random()*34}const dx=h.tx-h.x,dy=h.ty-h.y,d=Math.hypot(dx,dy);if(d<1.5){h.tx=0;h.w=1+Math.random()*3}else{h.x+=dx/d*.35;h.y+=dy/d*.35}}
  list.push({y:h.y,f:()=>{const p=Math.floor(now/250+k)%2,r=h.tx>h.x;E(X,'rgba(0,0,0,.2)',h.x,h.y+1,4,1.4);E(X,k%2?'#f4f0e6':'#c8742c',h.x,h.y-3,4,3);E(X,k%2?'#f4f0e6':'#c8742c',h.x+(r?3:-3),h.y-6-p,2.2,2.2);dot(X,'#c8462c',h.x+(r?3:-4),h.y-9-p,2,1);dot(X,'#e8a33a',h.x+(r?5:-6),h.y-6-p,1,1)}})});
 if(!n&&!wi)DCOW.forEach((h,k)=>{if(h.w>0)h.w-=.008;else{if(!h.tx){h.tx=884+Math.random()*110;h.ty=834+Math.random()*58}const dx=h.tx-h.x,dy=h.ty-h.y,d=Math.hypot(dx,dy);if(d<1){h.tx=0;h.w=2+Math.random()*4}else{h.x+=dx/d*.18;h.y+=dy/d*.18;h.f=dx<0}}list.push({y:h.y,f:()=>cowDraw(h.x,h.y,h.f,k,now)})});
 for(let k=0;k<10;k++){const x0=(k*163+now/30)%1600,y0=rvY(x0)+((k*7)%24-12);list.push({y:y0-30,f:()=>{if(Math.floor(now/200+k)%3)dot(X,wi?'#ffffff':'#d8f0ff',x0,y0,2,1)}})}
 const fj=Math.floor(now/3500),fx=(fj*397)%1500+50,ft=(now%3500)/3500;if(!wi&&ft<.25){const y0=rvY(fx);list.push({y:y0,f:()=>{const h=Math.sin(ft*4*Math.PI)*8;E(X,'#8ab0c8',fx+ft*24,y0-h,3,1.6);if(ft>.2)E(X,'rgba(255,255,255,.5)',fx+ft*24,y0,5,1.5)}})}
 if(S==='so'&&!n){const x0=1490+Math.sin(now/2200)*30,y0=356+Math.cos(now/1800)*8;list.push({y:y0,f:()=>{E(X,'rgba(255,255,255,.5)',x0,y0+2,8,2);E(X,'#f0c8a0',x0,y0-2,3,3);Rr(X,'#e8c86a',x0-3,y0-6,6,3);Rr(X,'#e8556a',x0-6,y0,12,2);dot(X,'#fff',x0+6+Math.sin(now/200)*2,y0+1,2,1)}})}};
