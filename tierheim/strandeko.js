/* ===================================================================================
   STRAND: dichte, erkennbare Details für Hafen, neuen Strand, Meer, Sandbank und Steilküste.
   Wird nach dem Boden aus strandwelt.js gezeichnet.
   =================================================================================== */
function sbStall(x,a,b,se,k){const w=50,aw=k?['#2a6a9a','#f4f0e6']:['#c8462c','#f4f0e6'];gE(x,'rgba(0,0,0,.22)',a+w/2+2,b+1,w/2+3,3);
 for(const ox of[1,w-3])Rr(x,'#3a2414',a+ox,b-32,2,32);Rr(x,'#2a1a0e',a-1,b-14,w+2,10);gPlank(x,a,b-13,w,8,'#a8784a',rng(a),1);Rr(x,'#6b4428',a,b-5,w,2);
 // Eis mit Fisch
 Rr(x,'#dce8f0',a+2,b-18,w-4,5);for(let i=0;i<14;i++)dot(x,'#ffffff',a+3+Math.floor((i*7)%(w-6)),b-18+(i%3),2,1);
 for(let i=0;i<5;i++){const fx=a+5+i*9,c=['#8a9aaa','#c8a8a0','#a8b8c0','#e8a080','#9aa8b0'][i];gE(x,gS(c,-.3),fx+3,b-18,5,1.8);gE(x,c,fx+3,b-18.5,4.5,1.4);Pg(x,gS(c,-.2),[fx-2,b-18,fx-4,b-20,fx-4,b-16]);dot(x,'#1e1e24',fx+6,b-19)}
 // Schild mit Preis
 Rr(x,'#f4f0e6',a+w-14,b-24,10,6);Rr(x,'#1e1e24',a+w-13,b-22,4,1);Rr(x,'#1e1e24',a+w-13,b-20,6,1);
 for(let i=0;i<w+6;i+=6)Pg(x,(i/6)%2?aw[1]:aw[0],[a-3+i,b-38,a+3+i,b-38,a+3+i,b-33,a+i,b-31,a-3+i,b-33]);Rr(x,gS(aw[0],-.3),a-3,b-39,w+6,1);if(se==='wi')Rr(x,'#f4f8fc',a-3,b-40,w+6,2);
 // Waage
 Rr(x,'#5a5a64',a+w-22,b-21,7,3);Rr(x,'#c8c8d0',a+w-23,b-23,9,1)}
function sbNetRack(x,a,b,se){const w=56;gE(x,'rgba(0,0,0,.2)',a+w/2,b+1,w/2+2,3);for(const ox of[0,w])Rr(x,'#5e3a20',a+ox-1,b-34,3,34);Rr(x,'#5e3a20',a-2,b-34,w+4,2);
 x.strokeStyle='rgba(60,100,110,.9)';x.lineWidth=1;for(let i=0;i<=w;i+=4){x.beginPath();x.moveTo(a+i,b-32);x.quadraticCurveTo(a+i+2,b-18,a+i+(i%8?1:-1),b-8+Math.sin(i)*2);x.stroke()}for(let j=b-28;j<b-8;j+=4){x.beginPath();x.moveTo(a,j);x.quadraticCurveTo(a+w/2,j+5,a+w,j);x.stroke()}
 for(let i=6;i<w;i+=10){gE(x,'#e8833a',a+i,b-31,2.5,2);dot(x,'#f4c890',a+i-1,b-32)}for(let i=4;i<w;i+=12)gE(x,'#4a4a52',a+i,b-8+Math.sin(i)*2,1.5,1.5);if(se==='wi')Rr(x,'#f4f8fc',a-2,b-35,w+4,1)}
function sbTraps(x,a,b){const one=(px,py)=>{Rr(x,'#3a2414',px,py-10,16,10);Rr(x,'#6a8a8a',px+1,py-9,14,8);for(let i=px+1;i<px+15;i+=3)Rr(x,'#3a4a4a',i,py-9,1,8);for(let j=py-9;j<py;j+=3)Rr(x,'#3a4a4a',px+1,j,14,1);x.strokeStyle='#5e3a20';x.beginPath();x.arc(px+8,py-10,7,Math.PI,0);x.stroke();gE(x,'#e8c84a',px+3,py-4,1.5,1.5)};
 Rr(x,'rgba(0,0,0,.22)',a,b,36,3);one(a,b);one(a+18,b);one(a+9,b-11)}
function sbBarrel(x,a,b,c){gE(x,'rgba(0,0,0,.22)',a+1,b+1,7,2);Rr(x,'#2a1a0e',a-6,b-14,12,14);Rr(x,c||'#8a5a34',a-5,b-13,10,13);Rr(x,gS(c||'#8a5a34',.2),a-5,b-13,3,13);for(const y of[b-11,b-4])Rr(x,'#4a4a52',a-6,y,12,1);gE(x,'#2a1a0e',a,b-14,6,2);gE(x,gS(c||'#8a5a34',-.2),a,b-14.5,5,1.5)}
function sbRope(x,a,b){gE(x,'rgba(0,0,0,.2)',a+1,b+1,7,2.5);for(let k=0;k<4;k++){gE(x,'#8a6a3a',a,b-2-k,7-k*1.2,3-k*.4);gE(x,'#c8a870',a,b-2.5-k,6-k*1.2,2.4-k*.4)}gE(x,'#6a4a2a',a,b-6,1.5,1)}
function sbFlag(x,a,b,se,now){Rr(x,'rgba(0,0,0,.2)',a,b,6,2);Rr(x,'#e8e0d0',a,b-48,2,48);gE(x,'#c8a04a',a+1,b-49,2,2);Pg(x,'#2a4a70',[a+2,b-46,a+20,b-44,a+18,b-40,a+20,b-36,a+2,b-36]);Rr(x,'#f4f0e6',a+2,b-42,17,2);Rr(x,'#c8462c',a+2,b-39,17,1)}
function sbBuoyPost(x,a,b){Rr(x,'rgba(0,0,0,.2)',a-1,b,6,2);Rr(x,'#c8c8d0',a,b-26,3,26);Rr(x,'#e8e8ee',a,b-26,1,26);gRing(x,'#e8462c',a+1,b-18,6);gRing(x,'#c8341e',a+1,b-18,5);for(const t of[0,1.57,3.14,4.71])dot(x,'#f4f0e6',a+1+Math.cos(t)*5.5,b-18+Math.sin(t)*5.5,2,2)}
function sbWood(x,a,b,se){Rr(x,'rgba(0,0,0,.2)',a,b,30,3);for(let j=0;j<3;j++)for(let i=0;i<5-j;i++){const px=a+3+i*6+j*3,py=b-3-j*5;gE(x,'#5e3a20',px,py,3,2.6);gE(x,'#c8a070',px,py,2,1.8);dot(x,'#8a6a3a',px,py)}if(se==='wi')Rr(x,'#f4f8fc',a+8,b-15,14,2)}
function sbBench(x,a,b,sn){gBench(x,a,b,26,sn)}
function sbUmb(x,a,b,c,c2){gE(x,'rgba(0,0,0,.16)',a+6,b+2,14,4);Rr(x,'#f4f0e6',a,b-24,1,24);Pg(x,c,[a-14,b-22,a+14,b-22,a+10,b-27,a,b-29,a-10,b-27]);for(let k=0;k<4;k++)Pg(x,c2,[a-14+k*7,b-22,a-10+k*7,b-22,a-4+k*7,b-27,a-7+k*7,b-27]);Rr(x,gS(c,-.3),a-14,b-22,28,1)}
function sbTowel(x,a,b,c,c2){Rr(x,'rgba(0,0,0,.08)',a+1,b+1,12,20);Rr(x,c,a,b,12,20);for(let j=b+2;j<b+20;j+=4)Rr(x,c2,a,j,12,2);Rr(x,'#f4f0e6',a,b,12,1);Rr(x,'#f4f0e6',a,b+19,12,1)}
function sbCastle(x,a,b){const s='#c8a868',d='#a8884a';gE(x,'rgba(0,0,0,.14)',a+2,b+1,14,3);Rr(x,d,a-12,b-6,24,6);Rr(x,s,a-12,b-7,24,5);for(const ox of[-12,6]){Rr(x,d,ox+a,b-14,6,8);Rr(x,s,ox+a,b-15,6,7);for(let i=0;i<3;i++)Rr(x,s,ox+a+i*2,b-17,1,2)}Rr(x,d,a-4,b-18,8,12);Rr(x,s,a-4,b-19,8,11);Rr(x,'#7a6234',a-1,b-11,3,5);Rr(x,'#5a3820',a,b-27,1,8);Pg(x,'#e8556a',[a+1,b-27,a+6,b-25,a+1,b-23]);
 Rr(x,'#e8462c',a+16,b-6,6,6);Rr(x,'#c8341e',a+16,b-6,6,1);St(x,'#1e1e24',.6,[a+16,b-6,a+19,b-10,a+22,b-6]);Rr(x,'#4f7fc0',a+20,b-2,7,2)}
function sbWind(x,a,b,c){/* Windschutz */Rr(x,'rgba(0,0,0,.16)',a,b+1,40,3);for(let i=0;i<5;i++)Rr(x,'#6b4428',a+i*10,b-16,1,17);for(let i=0;i<4;i++){Rr(x,i%2?'#f4f0e6':c,a+i*10+1,b-15,9,13);Rr(x,'rgba(0,0,0,.08)',a+i*10+1,b-3,9,1)}}
function sbShower(x,a,b){Rr(x,'rgba(0,0,0,.2)',a-6,b,14,2);Rr(x,'#a8a296',a-6,b-2,12,3);Rr(x,'#8a8a92',a,b-34,2,32);Rr(x,'#8a8a92',a,b-34,9,2);gE(x,'#c8c8d0',a+9,b-32,3,1.5);for(let k=0;k<4;k++)dot(x,'rgba(160,210,240,.8)',a+7+k,b-28+k*4,1,2)}
function sbDinghy(x,a,b,c){gE(x,'rgba(0,0,0,.2)',a+2,b+2,15,4);gE(x,'#2a1a0e',a,b,15,5);gE(x,c,a,b-.5,14,4.5);Rr(x,gS(c,-.3),a-14,b-2,28,1);St(x,'#6b4428',1,[a-6,b-2,a+6,b+1]);St(x,'#6b4428',1,[a-6,b+1,a+6,b-2])}
function sbWreck(x,a,b){gE(x,'rgba(0,0,0,.2)',a+4,b+3,30,6);gE(x,'#5a7a6a',a,b,28,6);for(let i=-24;i<=24;i+=6){const h=10+Math.round(Math.cos(i/18)*8);St(x,'#3a2414',3,[a+i,b,a+i*.8,b-h]);St(x,'#6b4428',1,[a+i+1,b,a+i*.8+1,b-h])}Rr(x,'#3a2414',a-26,b-2,52,3);Rr(x,'#6b4428',a-26,b-2,52,1);St(x,'#3a2414',3,[a+8,b-2,a+14,b-34]);Rr(x,'#3a2414',a+6,b-28,14,2);for(let i=0;i<8;i++)dot(x,'#3d7a4a',a-20+i*6,b-1,3,2)}
function sbBeacon(x,a,b){Rr(x,'rgba(255,255,255,.3)',a-6,b,12,2);Rr(x,'#2a2a30',a-1,b-38,3,38);for(let j=0;j<3;j++)Rr(x,j%2?'#f4f0e6':'#c8341e',a-4,b-38+j*6,9,6);Pg(x,'#1e1e24',[a-4,b-38,a+5,b-38,a+.5,b-46]);Pg(x,'#1e1e24',[a-4,b-48,a+5,b-48,a+.5,b-40])}
function sbRockIsle(x,a,b,se){gE(x,'rgba(255,255,255,.35)',a,b+4,34,8);[[0,0,22,12],[-16,4,12,7],[18,5,12,6]].forEach(([dx,dy,rx,ry])=>{gE(x,'#4a4844',a+dx,b+dy,rx,ry);gE(x,'#6a665e',a+dx-2,b+dy-2,rx-3,ry-3);gE(x,'#8a857a',a+dx-5,b+dy-5,rx*.4,ry*.4)});for(let k=0;k<10;k++)dot(x,'#f4f0e6',a-14+k*3,b-6+(k%3),1,1);
 // Kormorane
 for(const[dx,dy]of[[-6,-8],[8,-10]]){Rr(x,'#1e1e24',a+dx,b+dy-8,4,8);gE(x,'#1e1e24',a+dx+2,b+dy-10,2,2);Rr(x,'#e8c84a',a+dx+3,b+dy-10,3,1)}}
function sbPlatform(x,a,b){gE(x,'rgba(0,0,0,.2)',a+2,b+10,22,4);for(const ox of[-16,14])gE(x,'#e8e0d0',a+ox,b+7,4,3);Rr(x,'#5e3a20',a-20,b-6,40,14);gPlank(x,a-19,b-5,38,12,'#a8784a',rng(5),1);Rr(x,'#c8c8d0',a+16,b-14,1,10);Rr(x,'#c8c8d0',a+19,b-14,1,10);for(let j=b-12;j<b-4;j+=3)Rr(x,'#c8c8d0',a+16,j,4,1);Rr(x,'#e8462c',a-20,b-6,40,1)}
function sbGroyne(x,a,b0,b1){for(let j=b0;j<b1;j+=7){const h=6+((j*7)%3);gE(x,'rgba(255,255,255,.4)',a+1,j+2,4,1.5);Rr(x,'#2a1a0e',a-2,j-h,5,h+1);Rr(x,'#5e3a20',a-1,j-h,2,h);gE(x,'#3a2414',a+.5,j-h,2.5,1)}}
function sbPool(x,a,b,rx,ry){gE(x,'#a88a58',a,b+1,rx+2,ry+1.5);gE(x,'#5aa0c0',a,b,rx,ry);gE(x,'#8ac8e0',a-rx*.3,b-ry*.3,rx*.4,ry*.3)}
function sbStar(x,a,b,c){for(let k=0;k<5;k++){const t=k*1.2566-1.57;St(x,c,1.5,[a,b,a+Math.cos(t)*4,b+Math.sin(t)*3])}dot(x,gS(c,.3),a,b)}
function sbBush(x,a,b,se,r,fl){gBush(x,a,b,12,7,se,r,fl);gBush(x,a+12,b+2,8,5,se,r,fl)}
function sbScope(x,a,b){gE(x,'rgba(0,0,0,.2)',a+1,b+1,6,2);Rr(x,'#3a3a44',a-1,b-14,3,14);St(x,'#3a3a44',1,[a,b-4,a-5,b]);St(x,'#3a3a44',1,[a,b-4,a+5,b]);Pg(x,'#2a4a70',[a-6,b-18,a+6,b-22,a+7,b-19,a-5,b-15]);Rr(x,'#c8a04a',a+5,b-22,2,4)}
function sbFence(x,a0,a1,y,se){for(let a=a0;a<a1;a+=10){Rr(x,'#5e3a20',a,y-10,2,11);dot(x,'#8a5a34',a,y-10)}St(x,'#c8a870',1,[a0,y-7,a1,y-7]);St(x,'#c8a870',1,[a0,y-3,a1,y-3])}
function sbBirdhouse(x,a,b){Rr(x,'#5e3a20',a,b-26,2,26);Rr(x,'#2a1a0e',a-5,b-36,12,10);Rr(x,'#c8a070',a-4,b-35,10,8);gE(x,'#2a1a0e',a+1,b-32,1.5,1.5);Pg(x,'#8a3a2a',[a-7,b-35,a+9,b-35,a+1,b-42])}
/* ---------- Zeichnen ---------- */
{const _p=STW.post;STW.post=(x,inn,r,S)=>{_p(x,inn,r,S);const se=S,wi=S==='wi',so=S==='so';
 // ===== Hafen / Kai =====
 sbStall(x,1278,QYA+56,se,0);sbStall(x,1340,QYA+56,se,1);STW.sol.push([1278,QYA+42,1328,QYA+56],[1340,QYA+42,1390,QYA+56]);
 sbFlag(x,1422,QYA+26,se);STW.sol.push([1420,QYA+20,1424,QYA+26]);sbBuoyPost(x,1514,QYA+30);STW.sol.push([1512,QYA+24,1518,QYA+30]);
 sbWood(x,1604,QYA+30,se);STW.sol.push([1604,QYA+18,1634,QYA+30]);sbBarrel(x,1536,QYA+40,'#5e3a20');sbBarrel(x,1548,QYA+44,'#8a5a34');STW.sol.push([1530,QYA+30,1554,QYA+44]);
 sbNetRack(x,1460,QYA+120,se);STW.sol.push([1458,QYA+112,1462,QYA+120],[1514,QYA+112,1518,QYA+120]);
 sbTraps(x,1312,QYB-40);STW.sol.push([1312,QYB-56,1348,QYB-40]);sbTraps(x,1560,QYB-30);STW.sol.push([1560,QYB-46,1596,QYB-30]);
 [[1360,QYB-34],[1530,QYB-44],[1640,QYB-14]].forEach(([a,b])=>sbRope(x,a,b));
 [[1400,QYB-24,'#2a6a8a'],[1412,QYB-20,'#8a5a34']].forEach(([a,b,c])=>sbBarrel(x,a,b,c));STW.sol.push([1394,QYB-36,1418,QYB-20]);
 sbBench(x,1380,QYA+44,wi);sbBench(x,1600,QYA+90,wi);
 // Taue von den Pollern zu den Booten
 if(!wi){St(x,'#c8a870',1.2,[1424,QYB-6,1430,340,1426,372]);St(x,'#c8a870',1.2,[1600,QYB-6,1604,380,1604,412]);St(x,'#c8a870',1.2,[1736,QYB-6,1736,470,1732,512])}
 // Ponton mit Beibooten im Hafenbecken
 Rr(x,'rgba(0,0,0,.2)',1556,614,80,14);Rr(x,'#5e3a20',1552,604,80,12);gPlank(x,1553,605,78,10,'#8a5a34',r,0);for(const ox of[1556,1626])gE(x,'#e8e0d0',ox,618,4,2.5);
 if(!wi){sbDinghy(x,1572,630,'#e8556a');sbDinghy(x,1612,632,'#f2c94c')}
 for(const[a,b]of[[1350,480],[1470,640],[1740,640],[1640,700]]){gE(x,'rgba(255,255,255,.35)',a,b+3,6,2);gE(x,'#c8462c',a,b,4,4);Rr(x,'#f4f0e6',a-4,b-1,8,2)}
 // ===== Neuer Strand =====
 if(!wi){sbUmb(x,1000,272,'#e8556a','#f4f0e6');sbTowel(x,1004,276,'#4f7fc0','#f4f0e6');sbUmb(x,1060,300,'#2a8a8a','#f2c94c');sbTowel(x,1066,304,'#e8833a','#f4e0a0');sbTowel(x,1082,304,'#b07ac8','#f4f0e6')}
 sbCastle(x,1140,330);sbWind(x,990,236,'#2a6a9a');STW.sol.push([990,224,1030,237]);sbShower(x,1230,180);STW.sol.push([1224,172,1238,182]);
 (()=>{const a=1200,b=346;gE(x,'rgba(0,0,0,.2)',a+1,b+2,18,4);Pg(x,'#2a6a8a',[a-18,b,a+18,b,a+14,b-7,a-14,b-7]);Pg(x,'#f4f0e6',[a-18,b-1,a+18,b-1,a+17,b-3,a-17,b-3]);St(x,'#c8a870',1,[a+18,b-2,a+30,b+2])})();STW.sol.push([1182,338,1218,347]);
 for(let k=0;k<26;k++){const a=1010+(k*37)%200,b=246+(k*23)%80;dot(x,'rgba(150,120,70,.45)',a,b,2,1);dot(x,'rgba(150,120,70,.45)',a+3,b+3,2,1)}
 for(let k=0;k<14;k++){const a=970+(k*61)%260,b=360+(k*17)%40;if(r()<.5)gE(x,'#f4e8d8',a,b,2,1.2);else sbStar(x,a,b,'#e8833a')}
 // Treibholz und Tang an der Flutlinie
 [[980,372],[1110,380],[1196,368]].forEach(([a,b])=>{St(x,'#8a7a64',2,[a,b,a+16,b-2]);St(x,'#a8987e',1,[a+2,b-1,a+14,b-3]);for(let i=0;i<6;i++)dot(x,'#3d6a3a',a+i*3,b+1,2,1)});
 // ===== Meer =====
 sbGroyne(x,140,448,520);sbGroyne(x,880,448,540);
 sbPlatform(x,330,540);sbRockIsle(x,1020,600,se);sbBeacon(x,SBK.cx-176,SBK.cy+8);sbBeacon(x,SBK.cx+178,SBK.cy-2);
 if(!wi)for(let k=0;k<24;k++){const a=40+(k*173)%1180,b=470+(k*59)%270;if(sbHalf(b)>Math.abs(a-SBK.cx)-20||(a>520&&a<590))continue;for(let i=0;i<3;i++)St(x,'rgba(40,110,80,.5)',1,[a+i*2,b,a+i*2+Math.sin(i+k)*2,b-4])}
 hdPut(x,0,440,960,10,(i,j)=>{const v=hdH(i,j,5);return v>.7?[120,184,212]:null});
 // ===== Sandbank =====
 sbWreck(x,SBK.cx+96,SBK.cy+12);STW.sol.push([SBK.cx+70,SBK.cy,SBK.cx+124,SBK.cy+14]);
 [[SBK.cx-100,SBK.cy+8,10,4],[SBK.cx-50,SBK.cy+22,7,3],[SBK.cx+40,SBK.cy+26,8,3],[SBK.cx-120,SBK.cy-6,6,2]].forEach(([a,b,rx,ry])=>sbPool(x,a,b,rx,ry));
 [[SBK.cx-96,SBK.cy+6,'#e8833a'],[SBK.cx-48,SBK.cy+20,'#c8462c'],[SBK.cx+60,SBK.cy-20,'#e8833a'],[SBK.cx-20,SBK.cy+30,'#b07ac8']].forEach(([a,b,c])=>sbStar(x,a,b,c));
 if(!wi)for(let k=0;k<20;k++){const a=SBK.cx-110+(k*37)%220,b=SBK.cy-20+(k*13)%44;if(sbHalf(b)<Math.abs(a-SBK.cx)+12)continue;gE(x,pick(['#f4e8d8','#e8d0c0','#c8b8a8']),a,b,1.6,1)}
 sbFlag(x,SBK.cx+12,SBK.cy-26,se);STW.sol.push([SBK.cx+10,SBK.cy-32,SBK.cx+14,SBK.cy-26]);
 // ===== Steilküste: Hecke, Heide, Zaun an der Kante, Fernrohr, Vogelhäuschen
 if(!wi)for(let k=0;k<120;k++){const a=CLFK[0]+8+(k*41)%(CLFK[2]-16),b=10+(k*29)%(CLFK[3]-30);if(Math.abs(a-1690-Math.sin(b/30)*10)<10)continue;dot(x,pick(se==='he'?['#a8502a','#c8742c']:['#a868b8','#c890d0','#8a4a9a']),a,b,2,1)}
 [[1664,80],[1770,60],[1774,140],[1660,170]].forEach(([a,b],k)=>{sbBush(x,a,b,se,r,se==='so'&&k%2?'#f4c8d8':null);STW.sol.push([a-10,b-5,a+22,b+7])});
 sbFence(x,CLFK[0]+4,1684,CLFK[3]-2,se);sbFence(x,1720,CLFK[0]+CLFK[2]-4,CLFK[3]-2,se);
 sbScope(x,1660,236);sbBirdhouse(x,1784,104);STW.sol.push([1658,228,1664,236],[1783,96,1787,104])}}
