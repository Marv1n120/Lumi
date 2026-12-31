/* ===================================================================================
   STRAND GROSS (1800 x 760). Die Promenade läuft nach rechts weiter, Dünen mit Aussicht,
   Strand mit Kiosk und Surfschule, dann der Hafen: Kai, Fischmarkt, Hafenmeisterei, Räucherei,
   Stege mit Booten, Mole mit Molenfeuer. Rechts oben die Steilküste mit Vogelwarte.
   Die Seebrücke läuft weiter aufs Meer hinaus bis zur Sandbank mit den Seehunden.
   =================================================================================== */
Object.assign(HBAU,{
 fischmarkt:{id:'fischmarkt',seed:211,w:128,h:50,rh:30,roof:'sattel',rc:'#3a4a5a',rm:'schiefer',wm:'ziegel',wc:'#9a4a3a',
  win:[{x:8,y:10,w:20,h:16,nx:2},{x:100,y:10,w:20,h:16,nx:2}],door:{x:46,w:36,h:30,t:'doppel',c:'#2a4a70'},sign:'FISCHMARKT',signy:-14,signc:'#2a4a70',
  extra:(x,L,T,w,h,B,S)=>{for(let i=0;i<w-60;i+=6)Pg(x,(i/6)%2?'#f4f0e6':'#2a6a9a',[L+30+i,T+6,L+36+i,T+6,L+36+i,T+12,L+33+i,T+14,L+30+i,T+12]);for(let k=0;k<4;k++){Rr(x,'#c8c8d0',L+8+k*30,B-8,16,6);Rr(x,'#e8e8ee',L+8+k*30,B-8,16,1);for(let q=0;q<3;q++)E(x,['#9ab0c0','#c8b090','#e8a080'][q],L+11+k*30+q*5,B-6,2,1.2)}}},
 hafenmeister:{id:'hafenmeister',seed:223,w:74,h:58,rh:30,roof:'walm',rc:'#2a3a4a',rm:'schiefer',wm:'putz',wc:'#f4f0e6',
  win:[{x:8,y:8,w:12,h:12,t:'rund',fc:'#2a4a70'},{x:54,y:8,w:12,h:12,t:'rund',fc:'#2a4a70'},{x:8,y:34,w:12,h:12,fc:'#2a4a70'},{x:54,y:34,w:12,h:12,fc:'#2a4a70'}],door:{x:30,w:14,h:20,c:'#2a4a70',lamp:1},sign:'HAFENMEISTER',signy:22,signc:'#2a4a70',chim:[[54,4]],
  extra:(x,L,T,w,h,B,S)=>{const cx=L+w/2;Rr(x,'#5a5a64',cx-1,T-48,2,20);Rr(x,'#c8462c',cx+1,T-48,10,6);Rr(x,'#f4f0e6',cx+1,T-45,10,1);Pg(x,'#f2c94c',[cx+1,T-42,cx+9,T-42,cx+1,T-38])}},
 raeucherei:{id:'raeucherei',seed:239,w:60,h:40,rh:22,roof:'pult',rc:'#3a3a3a',rm:'blech',wm:'brett',wc:'#3a3430',win:[{x:6,y:8,w:12,h:10,fc:'#c8a040'}],door:{x:32,w:14,h:20,c:'#6b4428'},sign:'RÄUCHEREI',signy:-12,signc:'#3a2418',chim:[[48,-4]],gut:0},
 kiosk:{id:'kiosk',seed:251,w:52,h:30,rh:16,roof:'pult',rc:'#e8556a',rm:'blech',wm:'brett',wc:'#f4f0e6',win:[{x:6,y:6,w:40,h:12,nx:3,fc:'#e8556a'}],gut:0,top:6,
  extra:(x,L,T,w,h,B,S)=>{for(let i=0;i<w;i+=6)Pg(x,(i/6)%2?'#f4f0e6':'#e8556a',[L+i,T+1,L+i+6,T+1,L+i+6,T+5,L+i+3,T+7,L+i,T+5]);Rr(x,'#c8a070',L-2,T+20,w+4,3);Rr(x,'#e8c86a',L+6,T+16,4,4);Rr(x,'#e8556a',L+14,T+16,3,4);Rr(x,'#5fa444',L+20,T+15,3,5);const tc=wTxtC('KIOSK');Rr(x,'#f4f0e6',L+w/2-tc.width/2-1,T-16,tc.width+2,9);x.drawImage(tc,L+w/2-tc.width/2,T-16)}},
 surf:{id:'surf',seed:263,w:58,h:30,rh:18,roof:'giebel',rc:'#2a7a8a',rm:'blech',wm:'brett',wc:'#4fb0c0',gm:'brett',gc:'#f4f0e6',door:{x:23,w:12,h:18,c:'#f2c94c'},win:[{x:6,y:8,w:10,h:9,fc:'#f4f0e6'},{x:42,y:8,w:10,h:9,fc:'#f4f0e6'}],gut:0,top:6,
  extra:(x,L,T,w,h,B,S)=>{[['#e8556a',-10],['#f2c94c',-5],['#4f7fc0',w+3],['#5fa444',w+8]].forEach(([c,dx])=>{E(x,'rgba(0,0,0,.2)',L+dx+2,B,3,1);E(x,c,L+dx+2,B-14,3,14);Rr(x,'#f4f0e6',L+dx+2,B-26,1,24)});const tc=wTxtC('SURFSCHULE');Rr(x,'#f4f0e6',L+w/2-tc.width/2-1,T-30,tc.width+2,9);x.drawImage(tc,L+w/2-tc.width/2,T-30)}}});
const STW=wExt('kueste',{w:1800,h:760,spawn:null});
const SBK={cx:552,cy:668,rx:150,ry:46};/* Sandbank */
const QYA=128,QYB=300,MOLE=[1250,1290],HBK=[1290,300];/* Kai, Mole, Hafenbecken */
const JETK=[[1380,1396,300,470],[1520,1536,300,520],[1660,1676,300,440]];
const CLFK=[1640,0,160,250];/* Steilküste */
const sbHalf=y=>{const t=(y-SBK.cy)/SBK.ry;return t*t>=1?0:SBK.rx*Math.sqrt(1-t*t)};
STW.solF=()=>{const R=[];R.push(KTS?[960,388,1250,440]:[960,304,1250,440]);
 // offenes Meer unter der alten Karte, Seebrücke frei, Sandbank frei
 for(let y=440;y<760;y+=6){const w=sbHalf(y+3);const pier=y<SBK.cy-SBK.ry+10;if(w>0){R.push([0,y,SBK.cx-w+4,y+6],[SBK.cx+w-4,y,MOLE[0],y+6])}else if(pier){R.push([0,y,538,y+6],[566,y,MOLE[0],y+6])}else R.push([0,y,MOLE[0],y+6])}
 // Mole endet
 R.push([MOLE[0],712,MOLE[1],760]);
 // Hafenbecken, Stege frei
 for(let y=HBK[1];y<760;y+=6){let a=HBK[0];JETK.forEach(j=>{if(y>=j[2]&&y<j[3]){R.push([a,y,j[0],y+6]);a=j[1]}});R.push([a,y,1800,y+6])}
 return R};
STW.sol.push([960,0,1098,88],[1126,46,1240,88],[1126,0,1240,8],[1056,0,1098,8],[1796,0,1800,760]);
/* ---------- Hintergrund ---------- */
STW.under=(x,r,S)=>{Rr(x,'#e8d8a8',0,0,1800,760)};
STW.post=(x,inn,r,S)=>{const wi=S==='wi';
 const cp=(sx,sy,w,h,dx,dy)=>x.drawImage(inn,sx,sy,w,h,dx,dy,w,h);
 const tileH=(sx,sw,sy,h,d0,d1,dy)=>{for(let d=d0;d<d1;d+=sw)cp(sx,sy,Math.min(sw,d1-d),h,d,dy)};
 // Dünen, Promenade, Strand, Watt nach rechts weiter
 tileH(900,60,0,94,960,1240,0);
 tileH(830,130,94,40,960,1240,94);
 tileH(890,70,134,170,960,1250,134);
 tileH(890,70,296,144,960,1250,296);
 // offenes Meer unten (wird mit Flut überzeichnet, hier Grundfarbe)
 hdPut(x,0,440,1250,320,(i,j)=>{const n=hdNoise(i/16,j/6,21),s=hdH(i,j,31);if(s>.993)return[200,226,240];const t=(j-440)/320;const b=[42-t*8,94-t*14,144-t*14];return n<.3?[b[0]-8,b[1]-10,b[2]-8]:n>.72?[b[0]+14,b[1]+16,b[2]+14]:b});
 // Sandbank
 const sm=wMask(1800,760,c=>{c.beginPath();c.ellipse(SBK.cx,SBK.cy,SBK.rx+8,SBK.ry+6,0,0,7);c.fill()});paintMask(x,1800,760,sm,(i,j,ed)=>ed?[210,230,236]:WETSAND(i,j));
 const sm2=wMask(1800,760,c=>{c.beginPath();c.ellipse(SBK.cx,SBK.cy-4,SBK.rx-6,SBK.ry-8,0,0,7);c.fill()});paintMask(x,1800,760,sm2,(i,j,ed)=>ed?[200,180,138]:SAND(i,j));
 for(let k=0;k<30;k++){const a=SBK.cx-SBK.rx+20+r()*(SBK.rx*2-40),b=SBK.cy-SBK.ry+14+r()*(SBK.ry*2-28);if(sbHalf(b)<Math.abs(a-SBK.cx)+10)continue;if(r()<.5)dot(x,'#f4f0e6',a,b,2,1);else wRock(x,a,b,.3)}
 if(!wi)for(let k=0;k<8;k++){const a=SBK.cx-90+k*24+r()*10,b=SBK.cy-34+r()*8;for(let q=0;q<3;q++)Rr(x,'#8a9a4a',a+q*2,b-4-q%2*2,1,4+q%2*2)}
 // Seebrücke bis zur Sandbank
 Rr(x,'rgba(0,0,0,.25)',542,440,26,SBK.cy-SBK.ry-440+12);for(let y=440;y<SBK.cy-SBK.ry+12;y+=4){Rr(x,'#8a5a34',538,y,28,3);Rr(x,'#b98250',538,y,28,1)}for(let y=446;y<SBK.cy-SBK.ry+8;y+=24){Rr(x,'#5e3a20',536,y,3,8);Rr(x,'#5e3a20',565,y,3,8)}Rr(x,'#6b4428',536,440,2,SBK.cy-SBK.ry-440+12);Rr(x,'#6b4428',566,440,2,SBK.cy-SBK.ry-440+12);
 // Kai (Hafen)
 hdPut(x,1240,QYA-34,560,QYB-QYA+34,(i,j)=>{const a=((i>>3)+(j>>2))%2,n=hdH(i>>3,j>>2,61)*14|0;const m=(j%4===0||((i+((j>>2)%2)*4)%8===0))?.78:1;const v=a?[176-n,170-n,160-n]:[162-n,156-n,146-n];return[v[0]*m,v[1]*m,v[2]*m]});
 if(wi)for(let k=0;k<2000;k++){dot(x,'rgba(255,255,255,.7)',1240+r()*560,QYA-34+r()*200,2,1)}
 // Übergang Strand -> Kai: Kaimauer mit Treppe
 hdPut(x,1236,134,10,170,(i,j)=>{const v=ROCKF(i,j);return[v[0]*.85,v[1]*.85,v[2]*.85]});for(let j=200;j<236;j+=5){Rr(x,'#a8a296',1234,j,14,4);Rr(x,'#c8c2b4',1234,j,14,1)}
 // Kaikante, Poller, Leiter
 Rr(x,'#6a6a72',HBK[0],QYB-4,1800-HBK[0],4);Rr(x,'#9a9aa2',HBK[0],QYB-4,1800-HBK[0],1);hdPut(x,HBK[0],QYB,1800-HBK[0],10,(i,j)=>{const v=ROCKF(i,j),f=.7-(j-QYB)/40;return[v[0]*f,v[1]*f,v[2]*f]});
 // Hafenbecken
 hdPut(x,HBK[0],QYB+10,1800-HBK[0],760-QYB-10,(i,j)=>{const n=hdNoise(i/12,j/5,33),s=hdH(i,j,37);if(s>.992)return[200,226,240];return n<.3?[40,92,120]:n>.7?[70,124,150]:[54,108,136]});
 for(let i=HBK[0]+30;i<1800;i+=70){Rr(x,'#3a3a40',i,QYB-12,8,10);Rr(x,'#5a5a64',i,QYB-12,8,2);Rr(x,'#2a2a30',i-1,QYB-13,10,2)}
 // Mole (Wasser unter dem Molenkopf)
 hdPut(x,MOLE[0]-10,700,MOLE[1]-MOLE[0]+20,60,(i,j)=>{const n=hdNoise(i/16,j/6,21);return n<.3?[30,74,122]:n>.72?[52,100,146]:[38,84,132]});
 hdPut(x,MOLE[0],QYB,MOLE[1]-MOLE[0],712-QYB,(i,j)=>{const n=hdNoise(i/4,j/3,47);const v=n<.35?132:n>.7?168:150;const m=((j%8)<1)?.85:1;return[v*m,(v-4)*m,(v-12)*m]});
 for(let j=QYB;j<712;j+=9){wRock(x,MOLE[0]-3,j,.5);wRock(x,MOLE[1]+3,j+4,.5)}
 // Stege
 JETK.forEach(([a,b,c,d])=>{Rr(x,'rgba(0,0,0,.25)',a+3,c,b-a,d-c+3);for(let y=c;y<d;y+=4){Rr(x,'#8a5a34',a,y,b-a,3);Rr(x,'#b98250',a,y,b-a,1)}for(let y=c+10;y<d;y+=30){Rr(x,'#4a2c18',a-3,y,3,7);Rr(x,'#4a2c18',b,y,3,7)}});
 // Dünenaussicht: Bohlenweg in die Dünen und Plattform
 for(let y=40;y<94;y+=4){Rr(x,'#a8834e',1100,y,24,3);Rr(x,'#c8a06a',1100,y,24,1)}Rr(x,'rgba(0,0,0,.2)',1062,20,112,26);for(let i=1060;i<1170;i+=5){Rr(x,'#a8834e',i,16,4,26);Rr(x,'#c8a06a',i,16,1,26)}Rr(x,'#6b4428',1060,14,110,3);for(let i=1060;i<=1170;i+=12)Rr(x,'#6b4428',i,8,2,8);Rr(x,'#6b4428',1060,8,112,2);
 // Steilküste
 wCliff(STW,x,CLFK[0],CLFK[1],CLFK[2],CLFK[3],{stairs:[[1690,26]],fh:36,noR:1});
 hdPut(x,CLFK[0],0,CLFK[2],CLFK[3],(i,j,d,k)=>{const n=hdNoise(i/9,j/7,71);return wi?[236+n*10,242+n*8,248]:n<.3?[150,170,90]:n>.7?[186,196,120]:[168,184,104]});
 for(let k=0;k<60;k++){const a=CLFK[0]+8+r()*(CLFK[2]-14),b=8+r()*(CLFK[3]-16);if(!wi)for(let q=0;q<3;q++)Rr(x,'#7a8a3a',a+q*2,b-3-q%2*2,1,3+q%2*2)}
 // Strandgut, Muscheln, Spuren auf dem neuen Strand
 for(let k=0;k<70;k++){const a=970+r()*260,b=150+r()*140;if(r()<.4)dot(x,'#9a968e',a,b,2,2);else if(r()<.5)dot(x,'#f4f0e6',a,b,2,1)}
 // Strandkörbe in Reihe
 [[990,180,'#4f7fc0'],[1018,180,'#e8556a'],[1046,180,'#5fa444'],[1074,180,'#f2c94c']].forEach(([a,b,c])=>{Rr(x,'rgba(0,0,0,.2)',a-8,b+1,18,3);Rr(x,'#e8d8b0',a-8,b-18,16,18);Rr(x,'#c8b088',a-8,b-18,16,2);for(let i=a-7;i<a+7;i+=3)Rr(x,c,i,b-16,2,8);Rr(x,'#f4f0e6',a-7,b-8,14,8);Rr(x,'#c8b088',a-8,b-1,16,1);STW.sol.push([a-8,b-6,a+8,b+1])});
 // Volleyballnetz
 Rr(x,'#6b4428',1150,232,2,22);Rr(x,'#6b4428',1214,232,2,22);for(let i=1152;i<1214;i+=3)for(let j=234;j<246;j+=3)dot(x,'rgba(244,240,230,.6)',i,j);Rr(x,'#f4f0e6',1152,233,62,1);STW.sol.push([1148,250,1218,254]);
 // Netze und Kisten am Kai
 for(let k=0;k<5;k++){const a=1300+k*90+r()*20,b=240+r()*40;if(a>1630)continue;Rr(x,'rgba(0,0,0,.2)',a-7,b,14,2);Rr(x,'#a8693a',a-7,b-9,14,9);Rr(x,'#8a5a34',a-7,b-5,14,1);STW.sol.push([a-7,b-4,a+7,b+1])}
 [[1350,196],[1560,214]].forEach(([a,b])=>{E(x,'rgba(0,0,0,.2)',a,b+2,14,3);for(let q=0;q<5;q++)E(x,q%2?'#3a7a8a':'#2a6a7a',a-6+q*3,b-2-q%2,6,3);for(let i=a-12;i<a+12;i+=2)dot(x,'rgba(255,255,255,.3)',i,b-3+((i/2)%2))});
 // Kran am Kai
 (()=>{const a=1610,b=290;Rr(x,'rgba(0,0,0,.25)',a-10,b,22,4);Rr(x,'#c8742c',a-6,b-70,4,70);Rr(x,'#c8742c',a+4,b-70,4,70);for(let j=b-66;j<b;j+=8)St(x,'#a8582a',1,[a-4,j,a+6,j+8]);Rr(x,'#c8742c',a-30,b-74,60,4);Rr(x,'#3a3a40',a+24,b-74,1,40);Rr(x,'#3a3a40',a+21,b-36,7,5);Rr(x,'#5a5a64',a-28,b-80,8,6);STW.sol.push([a-8,b-6,a+10,b+1])})();
 // Plateau: Trampelpfad, Büsche, Steine, Bank
 if(!wi){for(let k=0;k<26;k++){const a=CLFK[0]+10+r()*(CLFK[2]-20),b=12+r()*200;const c=['#f4f0e6','#e8556a','#f2c94c','#b07ac8'][k%4];dot(x,'#3d8445',a,b+1,1,2);dot(x,c,a,b,2,2)}}
 for(let j=60;j<250;j+=3){const a=1690+Math.sin(j/30)*10;hdPut(x,Math.round(a)-6,j,13,3,(i,jj)=>{const v=DIRTW(i,jj);return wi?[226,230,236]:v})}
 [[1662,40],[1770,210],[1666,200]].forEach(([a,b])=>wRock(x,a,b,.8));
 wBench(x,1700,132);
 // Kai: Fischkisten, Bojen, Anker, Reifen an der Kante
 [[1272,QYA+20],[1286,QYA+20],[1279,QYA+11]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.2)',a-7,b+1,14,2);Rr(x,'#d8d0c0',a-7,b-7,14,8);Rr(x,'#a8a090',a-7,b-7,14,1);E(x,'#9ab0c0',a-2,b-4,3,1.5);E(x,'#c8b090',a+3,b-4,3,1.5)});STW.sol.push([1265,QYA+4,1293,QYA+21]);
 [[1420,240,'#e8556a'],[1432,246,'#f4f0e6'],[1426,234,'#f2c94c']].forEach(([a,b,c])=>{E(x,'rgba(0,0,0,.2)',a,b+3,5,2);E(x,c,a,b,5,5);Rr(x,'rgba(255,255,255,.4)',a-2,b-3,2,2)});
 (()=>{const a=1770,b=244;St(x,'#3a3a40',3,[a,b-18,a,b]);St(x,'#3a3a40',3,[a-10,b-4,a,b,a+10,b-4]);Rr(x,'#3a3a40',a-6,b-18,12,3);E(x,'#3a3a40',a,b-21,3,3)})();
 for(let i=HBK[0]+12;i<1800;i+=44){E(x,'#2a2a2a',i,QYB+4,5,4);E(x,'#4a4a4a',i,QYB+3,3,2)}
 for(let j=QYA-30;j<QYB-6;j+=40)Rr(x,'rgba(90,90,96,.5)',HBK[0]+4,j,1800-HBK[0]-8,1);
 // Badezone: Bojenkette, weit draußen ein Segler
 for(let i=80;i<500;i+=26){E(x,'#e8c84a',i,500,3,3);Rr(x,'rgba(255,255,255,.5)',i-1,499,1,1)}
 // Wegweiser
 wSign(x,1226,148,'HAFEN',1);wSign(x,1680,300,'VOGELWARTE',-1);wSign(x,526,452,'SANDBANK',-1)};
/* Wasser mit Flut über dem neuen Strand, Wellen im Meer und Hafen */
STW.anim=(list,now)=>{const wy=tideY(),S=season();
 list.push({y:-8999,f:()=>{if(cam.x+CW>960){const g=X.createLinearGradient(0,wy,0,440);g.addColorStop(0,'#5aa8d8');g.addColorStop(.25,'#3f86bc');g.addColorStop(1,'#2a5e90');X.fillStyle=g;X.fillRect(960,wy,MOLE[0]-960,440-wy);
   for(let k=0;k<3;k++){X.fillStyle=`rgba(255,255,255,${.55-k*.15})`;for(let a=960;a<MOLE[0];a+=2){const yy=wy+Math.sin(a/26+now/500+k)*2+k*5;X.fillRect(a,Math.round(yy),2,1+(k===0?1:0))}}
   Rr(X,'rgba(196,167,114,.35)',960,wy-6,MOLE[0]-960,6)}
  if(cam.y+CH>440){for(let i=0;i<60;i++){const a=(i*137.5)%1240,b=448+((i*53)%300),o=Math.sin(now/600+i)*3;if(sbHalf(b)>Math.abs(a-SBK.cx)-6)continue;Rr(X,'rgba(255,255,255,.2)',Math.round(a+o),Math.round(b),5+i%4,1)}
   for(let k=0;k<2;k++){X.fillStyle=`rgba(255,255,255,${.5-k*.2})`;for(let a=SBK.cx-SBK.rx-8;a<SBK.cx+SBK.rx+8;a+=2){const t=(a-SBK.cx)/(SBK.rx+8),yy=SBK.cy+(SBK.ry+6)*Math.sqrt(Math.max(0,1-t*t))+Math.sin(a/14+now/500+k)*1.5+k*3;X.fillRect(a,Math.round(yy),2,1)}}}
  if(cam.x+CW>HBK[0])for(let i=0;i<40;i++){const a=HBK[0]+((i*97.3)%(1800-HBK[0])),b=QYB+16+((i*41)%440),o=Math.sin(now/700+i)*3;Rr(X,'rgba(255,255,255,.18)',Math.round(a+o),Math.round(b),4+i%3,1)}}});
 // Boote im Hafen (schaukeln)
 [[1440,380,'#c8462c','ANNA',1],[1600,420,'#2a4a70','',0],[1460,560,'#f4f0e6','',2],[1730,520,'#3d6a4a','MÖWE',1]].forEach(([a,b,c,n,t],k)=>{const bob=Math.sin(now/900+k)*1.5;list.push({y:b+8,f:()=>boatD(a,b+bob,c,n,t,now,k)})});
 // Möwen
 for(let k=0;k<6;k++){const a=(now/40+k*300)%2000-100,b=60+((k*71)%200)+Math.sin(now/700+k)*10;list.push({y:2000,f:()=>wGull(a,b,now,k)})}
 // Seehunde auf der Sandbank
 [[SBK.cx-60,SBK.cy-6],[SBK.cx+20,SBK.cy+10],[SBK.cx+80,SBK.cy-14],[SBK.cx-10,SBK.cy-22]].forEach(([a,b],k)=>{list.push({y:b,f:()=>sealD(a,b,now,k)})});
 // Rauch aus der Räucherei
 const rx=1590,ry=QYA-72;for(let k=0;k<5;k++){const t=((now/2200)+k/5)%1;list.push({y:-500,f:()=>{E(X,`rgba(200,200,200,${.5*(1-t)})`,rx+t*14+Math.sin(t*6+k)*3,ry-t*40,3+t*6,2+t*4)}})}
 // Leuchtfeuer der Mole nachts
 if(isNight()){const on=Math.floor(now/1200)%2;list.push({y:2000,f:()=>{if(on){X.fillStyle='rgba(255,240,180,.25)';X.beginPath();X.arc(1270,676,26,0,7);X.fill()}}})}};
function boatD(a,b,c,n,t,now,k){E(X,'rgba(0,0,0,.25)',a,b+4,30,5);
 Pg(X,c,[a-30,b-8,a+30,b-8,a+24,b+2,a-24,b+2]);Pg(X,hxm(c,.75),[a-24,b-2,a+24,b-2,a+22,b+2,a-22,b+2]);Rr(X,'#f4f0e6',a-30,b-9,60,2);Rr(X,'#8a5a34',a-26,b-12,52,3);
 if(t===1){Rr(X,'#f4f0e6',a-6,b-26,18,14);Rr(X,'#bfe0f0',a-3,b-23,5,5);Rr(X,'#bfe0f0',a+4,b-23,5,5);Rr(X,'#3a3a40',a-7,b-28,20,3);Rr(X,'#5a3820',a-18,b-40,2,30);St(X,'#5a5a64',1,[a-18,b-40,a+26,b-12]);St(X,'#5a5a64',1,[a-18,b-40,a-28,b-10]);Rr(X,'#c8462c',a+14,b-34,1,8);Pg(X,'#c8462c',[a+15,b-34,a+21,b-32,a+15,b-30])}
 else if(t===2){Rr(X,'#5a3820',a-1,b-58,2,48);Pg(X,'#f4f0e6',[a+1,b-56,a+1,b-14,a+24,b-14]);Pg(X,'#e8e0d0',[a-2,b-50,a-2,b-14,a-20,b-14]);Rr(X,'#c8462c',a,b-62,6,3)}
 else{Rr(X,'#f4f0e6',a-14,b-20,22,10);Rr(X,'#bfe0f0',a-11,b-18,16,4);Rr(X,'#3a3a40',a-16,b-22,26,2)}
 if(n){const tc=wTxtC(n);X.drawImage(tc,a-tc.width/2,b-8)}}
function sealD(a,b,now,k){const up=Math.floor(now/2400+k*1.7)%4===0;E(X,'rgba(0,0,0,.2)',a,b+2,12,3);E(X,'#8a8478',a,b-3,12,5);E(X,'#a8a296',a-2,b-5,8,3);E(X,'#8a8478',a+10,b-(up?9:5),5,4);dot(X,'#2a2a2a',a+12,b-(up?10:6),1,1);dot(X,'#2a2a2a',a+14,b-(up?8:4),1,1);Pg(X,'#7a7468',[a-12,b-3,a-18,b-6,a-17,b]);for(let q=0;q<4;q++)dot(X,'#6a6458',a-6+q*4,b-5+q%2,1,1)}
/* Gebäude und Sprites */
function sbau(k,cx,B,o={}){const h=HBAU[k];return wlSpr(STW,{t:'bau',k,x:cx,y:B,ax:14+h.w/2,key:k,sol:o.sol||[cx-h.w/2-1,B-(o.d||20),cx+h.w/2+1,B+1],...o})}
sbau('fischmarkt',1330,QYA+2,{sol:[1266,40,1394,QYA+2]});sbau('hafenmeister',1470,QYA+2,{sol:[1433,40,1507,QYA+2]});sbau('raeucherei',1570,QYA+2,{sol:[1540,40,1600,QYA+2]});
sbau('kiosk',1110,214,{d:14});sbau('surf',1180,290-6,{d:14});
STW.sol.push([1240,0,1640,60]);
// Vogelwarte auf der Steilküste
wlSpr(STW,{x:1730,y:150,t:'vw',key:'vogelwarte',cw:60,ch:110,sol:[1714,138,1746,150],fade:1,draw:(x,W,H,S)=>{const b=H-2,cx=W/2;E(x,'rgba(0,0,0,.2)',cx,b,22,4);[[-14,-1],[14,1]].forEach(([d])=>{St(x,'#6b4428',3,[cx+d,b,cx+d*.6,b-60])});for(let j=b-8;j>b-60;j-=12)St(x,'#8a5a34',1.5,[cx-14+(b-j)/60*5.6,j,cx+14-(b-j)/60*5.6,j-10]);
 Rr(x,'#6b4428',cx-16,b-64,32,4);Rr(x,'#a8693a',cx-14,b-86,28,22);for(let j=b-84;j<b-64;j+=4)Rr(x,'#8a5a34',cx-14,j,28,1);Rr(x,'#2a2418',cx-10,b-80,20,6);Pg(x,'#3a4a3a',[cx-18,b-86,cx+18,b-86,cx,b-102]);if(S==='wi')Pg(x,'#f4f8fc',[cx-16,b-87,cx+16,b-87,cx,b-100]);for(let j=b-62;j<b;j+=6)Rr(x,'#8a5a34',cx+12,j,8,2)}});
// Molenfeuer
wlSpr(STW,{x:1270,y:700,t:'mf',key:'molenfeuer',cw:24,ch:60,sol:[1262,692,1278,700],draw:(x,W,H,S)=>{const b=H-2,cx=W/2;E(x,'rgba(0,0,0,.25)',cx,b,9,3);Pg(x,'#c8462c',[cx-7,b,cx+7,b,cx+5,b-40,cx-5,b-40]);Rr(x,'#f4f0e6',cx-6,b-30,12,7);Rr(x,'#f4f0e6',cx-5,b-14,10,6);Rr(x,'#3a3a40',cx-6,b-44,12,4);Rr(x,'#ffe08a',cx-4,b-50,8,6);Pg(x,'#3a3a40',[cx-6,b-50,cx+6,b-50,cx,b-56])}});
// Laternen am Kai und an der Promenade
[[1000,94],[1120,94],[1220,94],[1300,QYB-14],[1450,QYB-14],[1600,QYB-14],[1270,400],[1270,560]].forEach(([a,b])=>wLamp(STW,a,b));
/* Orte und Leute */
const SOB=(rc,lab,a,v,o={})=>STW.ob.push({rc,lab,a,v,...o});
SOB([1060,10,1170,46],'Dünenaussicht','wsp','duene',{ap:[1112,52],lp:[1112,4]});
SOB([1266,80,1394,QYA],'Fischmarkt','wsp','fischmarkt',{ap:[1330,QYA+12],lp:[1330,60]});
SOB([1440,80,1500,QYA],'Hafenmeisterei','wsp','hafenm',{ap:[1470,QYA+12],lp:[1470,56]});
SOB([1545,80,1595,QYA],'Räucherei','wsp','raeuch',{ap:[1570,QYA+12],lp:[1570,70]});
SOB([1090,186,1130,214],'Kiosk','wsp','kiosk',{ap:[1110,226]});
SOB([1160,256,1200,284],'Surfschule','wsp','surfsch',{ap:[1180,292]});
SOB([1714,80,1746,150],'Vogelwarte','wsp','vogelw',{ap:[1730,160],lp:[1730,40]});
SOB([1262,660,1278,700],'Molenfeuer','wsp','molenf',{ap:[1270,704]});
SOB([SBK.cx-60,SBK.cy-30,SBK.cx+60,SBK.cy+20],'Seehunde','wsp','seehunde',{ap:[SBK.cx-30,SBK.cy-34],lp:[SBK.cx,SBK.cy-54]});
SOB([1404,360,1476,400],'Kutter Anna','wsp','anna',{ap:[1388,380],lp:[1440,340]});
SOB([1380,452,1396,470],'Angeln','angeln','',{ap:[1388,462],lp:[1388,444]});
wPerson(STW,'greta',{n:'Fischhändlerin Greta',sub:'Fischmarkt am Hafen',x:1306,y:QYA+16,lk:{hair:'#c8a06a',skin:'#f0c8a0',shirt:'#2a6a9a',pants:'#3a3a50',fem:1},when:()=>!isNight(),
 lines:['Frischer geht es nicht. Heute Nacht noch geschwommen.','Die Möwen klauen mir jeden Tag einen Hering. Ich hab aufgegeben.','Mein Vater hatte den Stand schon. Und sein Vater auch.'],
 b:()=>[['Lachs kaufen (6 Taler)',()=>{if(G.taler<6)return'Dafür reicht dein Geld nicht.';G.taler-=6;KOS().z.lachs=(KOS().z.lachs||0)+1;save();hud();return'Greta wickelt dir ein schönes Stück Lachs ein. Liegt jetzt in deinem Vorrat.'},G.taler>=6],['Kisten schleppen helfen',()=>{if(!wOnce('greta'))return'Für heute ist alles verladen.';G.taler+=12;save();hud();return'Du schleppst Kisten vom Kutter zum Stand. Greta gibt dir 12 Taler. Du riechst nach Meer.'},!wDone('greta')]]});
wPerson(STW,'jansen',{n:'Hafenmeister Jansen',sub:'Hafenmeisterei',x:1500,y:QYA+16,lk:{hair:'#d9d9d9',skin:'#e8b890',shirt:'#2a3a5a',pants:'#2a2a30',old:1},when:()=>!isNight(),
 lines:['Ohne mich läuft hier kein Boot aus. Und keins ein.','Die Mole ist von 1903. Hält jeden Sturm.','Siehst du die Anna? Älter als ich. Und fährt immer noch jeden Morgen raus.'],
 b:()=>[['Logbuch abschreiben helfen',()=>{if(!wOnce('jansen'))return'Das Logbuch ist für heute fertig.';G.taler+=10;save();hud();return'Du schreibst die Ankünfte ins Logbuch. Jansen nickt zufrieden und gibt dir 10 Taler.'},!wDone('jansen')]]});
wPerson(STW,'ilse',{n:'Vogelwartin Ilse',sub:'Vogelwarte auf der Steilküste',x:1700,y:160,lk:{hair:'#7a4a2a',skin:'#f0c8a0',shirt:'#5f7a4a',pants:'#5a4a3a',fem:1},when:()=>!isNight(),
 lines:['Heute schon 214 Austernfischer gezählt. Und einen Seeadler!','Mit dem Fernglas siehst du bis zur Sandbank. Die Seehunde winken manchmal.','Vögel sind die besten Wetterfrösche.'],
 b:()=>[['Vögel zählen helfen',()=>{if(!wOnce('ilse'))return'Gezählt ist für heute.';G.herz+=3;save();hud();return'Ihr zählt Möwen, Seeschwalben und einen sehr dicken Kormoran. +3 Herzen.'},!wDone('ilse')]]});
wPerson(STW,'jule',{n:'Surflehrerin Jule',sub:'Surfschule',x:1210,y:292,lk:{hair:'#f2c94c',skin:'#d8a47a',shirt:'#4fb0c0',pants:'#2a4a70',fem:1},when:()=>!isNight()&&season()!=='wi',
 lines:['Die Welle heute? Ein Traum!','Erst lernst du fallen. Dann stehen. Dann fliegen.','Im Winter surfen nur die Verrückten. Also ich.'],
 b:()=>[['Eine Surfstunde (8 Taler)',()=>{if(G.taler<8)return'Dafür reicht dein Geld nicht.';if(!wOnce('surf'))return'Deine Arme sind noch müde von heute.';G.taler-=8;G.herz+=5;save();hud();return'Du fällst neunmal ins Wasser. Beim zehnten Mal stehst du drei Sekunden. Jule jubelt. +5 Herzen.'},G.taler>=8&&!wDone('surf')]]});
Object.assign(WPLC,{
 duene:{n:'Dünenaussicht',sub:'Strand',t:'Von hier oben siehst du die ganze Bucht: die Promenade, die Strandkörbe, die lange Seebrücke bis zur Sandbank und rechts den Hafen mit den bunten Booten.',b:()=>[['Den Wind spüren',()=>{if(!wOnce('duene'))return'Der Wind hat dich heute schon durchgepustet.';G.herz+=2;save();hud();return'Der Wind zerzaust dir die Haare. Es riecht nach Salz. +2 Herzen.'},!wDone('duene')]]},
 fischmarkt:{n:'Fischmarkt',sub:'Hafen',t:'Eis, Fisch, Krabben und lautes Rufen. Greta schwingt ein Messer, Möwen kreisen über dem Dach.'},
 hafenm:{n:'Hafenmeisterei',sub:'Hafen',t:'Seekarten an den Wänden, ein Funkgerät knistert. Auf dem Tisch liegt ein Logbuch, dick wie ein Ziegelstein.'},
 raeuch:{n:'Räucherei',sub:'Hafen',t:'Aus dem Schornstein steigt würziger Rauch. Drinnen hängen goldene Makrelen und Aale in langen Reihen.',b:()=>[['Räucherfisch probieren (2 Taler)',()=>{if(G.taler<2)return'Dafür reicht dein Geld nicht.';G.taler-=2;G.herz+=1;save();hud();return'Warm, salzig, himmlisch. +1 Herz.'},G.taler>=2]]},
 kiosk:{n:'Strandkiosk',sub:'Strand',t:()=>season()==='wi'?'Der Kiosk hat Winterpause. An der Klappe hängt ein Zettel: „Bis zum Frühling!“':'Eis, Pommes, Sonnencreme und Postkarten. Die Kioskfrau summt ein Seemannslied.',b:()=>season()==='wi'?[]:[['Ein Eis kaufen (2 Taler)',()=>{if(G.taler<2)return'Dafür reicht dein Geld nicht.';G.taler-=2;G.herz+=1;save();hud();return'Erdbeere und Vanille. Es tropft schneller, als du schlecken kannst. +1 Herz.'},G.taler>=2]]},
 surfsch:{n:'Surfschule',sub:'Strand',t:'Bretter in allen Farben lehnen an der Wand. Neoprenanzüge trocknen an einer Leine.'},
 vogelw:{n:'Vogelwarte',sub:'Steilküste',t:'Ein hölzerner Turm mit einem großen Fernglas. An der Wand eine Tafel: „Heute gesehen“ mit vielen Strichen.'},
 molenf:{n:'Molenfeuer',sub:'Am Ende der Mole',t:'Ein kleiner rot-weißer Leuchtturm. Nachts blinkt er alle zwei Sekunden, damit die Kutter heimfinden.'},
 seehunde:{n:'Seehundbank',sub:'Sandbank',t:'Vier Seehunde liegen faul in der Sonne. Einer hebt den Kopf, schaut dich an und gähnt. Dann schläft er weiter.',b:()=>[['Leise zuschauen',()=>{if(!wOnce('seeh'))return'Die Seehunde schlafen. Lass sie.';G.herz+=4;save();hud();return'Du sitzt ganz still. Ein junger Seehund robbt neugierig näher. +4 Herzen.'},!wDone('seeh')]]},
 anna:{n:'Kutter Anna',sub:'Hafen',t:'Ein alter roter Fischkutter, gebaut 1958. Am Bug steht in weißer Schrift „ANNA“. Ein Netz hängt zum Trocknen über der Reling.'}});
[['s_duene',1112,54,'Dünenaussicht','Die ganze Bucht auf einen Blick.'],['s_bruecke',552,560,'Seebrücke','Weit hinaus aufs Meer.'],['s_sandbank',SBK.cx,SBK.cy-30,'Sandbank','Bei jeder Flut eine Insel.'],['s_hafen',1330,200,'Hafen','Kutter, Kisten und Möwen.'],['s_mole',1270,600,'Mole','Von 1903. Hält jeden Sturm.'],['s_feuer',1270,704,'Molenfeuer','Blinkt nachts alle zwei Sekunden.'],['s_steil',1700,200,'Steilküste','Hoch über dem Hafen.'],['s_vogel',1730,160,'Vogelwarte','214 Austernfischer und ein Seeadler.'],['s_surf',1180,300,'Surfschule','Erst fallen, dann stehen.'],['s_kutter',1388,388,'Kutter Anna','Gebaut 1958.']].forEach(a=>wSpot(STW,...a));
[[1000,240,'muschel'],[1080,270,'muschel'],[SBK.cx-100,SBK.cy,'bern'],[SBK.cx+110,SBK.cy-6,'muschel'],[1250,520,'glas'],[1290,640,'glas'],[1220,290,'holz'],[SBK.cx+40,SBK.cy+20,'holz'],[1760,60,'blume',['fr','so']],[1680,120,'kraut',['fr','so']]].forEach(([x,y,k,s])=>STW.fo.push({x,y,k,s}));
/* Ankunft am Strand bleibt gleich, nur der Rückweg bei Flut kennt die Sandbank */
{const _sp=spawnFor;spawnFor=function(to,from){return _sp(to,from)}}
