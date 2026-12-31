/* ===================================================================================
   STADT: detaillierte Gestaltung der neuen Bereiche (ersetzt den groben Boden aus stadtwelt.js).
   Gleicher Zeichenstil wie die alte Innenstadt (gfx.js: gGrass, gGravel, gPav, gCob, gBed, gBush, gTree ...).
   =================================================================================== */
/* ---------- Bausteine ---------- */
function sdHedge(x,X0,Y0,w,h,se,r){const sn=se==='wi',au=se==='he';const base=sn?'#5a6a5a':au?'#4a5a24':'#2e6034';
 gE(x,'rgba(0,0,0,.18)',X0+w/2+2,Y0+h+1,w/2+2,3);Rr(x,'#14301c',X0,Y0,w,h);gN(x,X0+1,Y0+1,w-2,h-2,base,.35,r,.7);Rr(x,gS(base,.25),X0+1,Y0+1,w-2,2);for(let a=X0+1;a<X0+w-1;a+=2)dot(x,gS(base,.4),a,Y0+1+(a%3===0?0:1));Rr(x,gS(base,-.35),X0+1,Y0+h-2,w-2,1);
 if(au)for(let i=0;i<w*h/12;i++)dot(x,pick(['#c8742c','#a8502a','#d8a040']),X0+1+Math.floor(r()*(w-2)),Y0+1+Math.floor(r()*(h-2)));if(sn){Rr(x,'#f4f8fc',X0,Y0,w,3);for(let a=X0;a<X0+w;a+=3)dot(x,'#e4ecf4',a,Y0+3,2,1)}}
function sdRim(x,cx,cy,rx,ry){/* Steineinfassung wie am Brunnen */gE(x,'rgba(0,0,0,.2)',cx+3,cy+5,rx+6,ry+6);gE(x,'#4a4640',cx,cy+2,rx+5,ry+5);gE(x,'#9a958c',cx,cy+1,rx+4,ry+4);gE(x,'#b8b2a8',cx,cy,rx+3,ry+3);
 for(let a=0;a<6.283;a+=8/(rx+ry)){const px=cx+Math.cos(a)*(rx+3),py=cy+Math.sin(a)*(ry+3);Rr(x,'#7a766e',Math.round(px),Math.round(py)-1,1,3)}}
function sdWater(x,cx,cy,rx,ry,se,r){const wi=se==='wi';gE(x,'#5a5a52',cx,cy+1,rx,ry);const wc=wi?['#b8c8d8','#d8e4ee','#eef4fa']:['#24608a','#2f73a4','#4a90c0'];gE(x,wc[0],cx,cy+1,rx-1,ry-1);gE(x,wc[1],cx-2,cy,rx-6,ry-5);gE(x,wc[2],cx-rx*.25,cy-ry*.3,rx*.45,ry*.25);
 if(wi){for(let i=0;i<40;i++){const a=cx-rx+10+r()*(rx*2-20),b=cy-ry*.6+r()*ry*1.2;Rr(x,'rgba(255,255,255,.7)',Math.round(a),Math.round(b),4+Math.floor(r()*10),1)}return}
 for(let i=0;i<60;i++){const t=r()*6.283,q=Math.sqrt(r())*.85,a=cx+Math.cos(t)*rx*q,b=cy+Math.sin(t)*ry*q;Rr(x,'rgba(255,255,255,.35)',Math.round(a),Math.round(b),2+Math.floor(r()*4),1)}}
function sdLily(x,a,b,fl){gE(x,'#1e5a2a',a,b,5,3);gE(x,'#3d8a3a',a,b-.5,4.5,2.5);Pg(x,'#24608a',[a,b,a+5,b-1,a+5,b+1]);dot(x,'#6ab04a',a-2,b-2,2,1);if(fl){gE(x,'#f4f0f4',a-1,b-2,2,1.5);dot(x,'#f4a8c8',a-1,b-3,1,1);dot(x,'#f2c94c',a-1,b-2,1,1)}}
function sdReeds(x,a,b,n,se,r){const sn=se==='wi',au=se==='he';for(let k=0;k<n;k++){const xx=a+Math.floor(r()*14)-7,h=8+Math.floor(r()*9),c=sn?'#9a8a6a':au?'#a8904a':pick(['#3d7a3a','#4f8a36','#5a9a3e']);St(x,c,1,[xx,b,xx+(r()-.5)*3,b-h]);if(k%3===0){Rr(x,au||sn?'#6a4a2a':'#5a3a20',xx-1,b-h-4,2,5);dot(x,'#3a2414',xx-1,b-h-4)}}}
function sdBoatHut(x,a,b,se){const sn=se==='wi',w=34;gE(x,'rgba(0,0,0,.22)',a+w/2+2,b+1,w/2+3,3);Rr(x,'#2a1a0e',a,b-22,w,22);gPlank(x,a+1,b-21,w-2,20,'#3f7a8a',rng(41));Rr(x,'#2a1a0e',a+4,b-15,12,15);Rr(x,'#6b4428',a+5,b-14,10,14);dot(x,'#f2c94c',a+13,b-7);
 Rr(x,'#2a1a0e',a+20,b-17,11,8);Rr(x,'#bfe0f0',a+21,b-16,9,6);Rr(x,'#f4f0e6',a+21,b-13,9,1);Pg(x,'#2a1a0e',[a-3,b-21,a+w+3,b-21,a+w/2,b-34]);Pg(x,'#c8462c',[a-1,b-22,a+w+1,b-22,a+w/2,b-32]);for(let i=0;i<5;i++)St(x,'#a8382a',1,[a+3+i*6,b-23,a+w/2,b-31]);if(sn)Pg(x,'#f4f8fc',[a,b-23,a+w,b-23,a+w/2,b-32]);
 Rr(x,'#f4f0e6',a+6,b-30,22,6);Rr(x,'#2a1a0e',a+6,b-30,22,1);x.fillStyle='#2a4a70';x.font='5px monospace';x.fillText('BOOTE',a+8,b-25.5);
 gRing(x,'#e8462c',a+w+4,b-14,4);gRing(x,'#f4f0e6',a+w+4,b-14,3);for(const ox of[a-4,a-7]){St(x,'#8a5a34',1,[ox,b,ox+2,b-20]);gE(x,'#8a5a34',ox,b-1,1.5,3)}}
function sdRowboat(x,a,b,c,v){gE(x,'rgba(0,0,0,.2)',a+1,b+2,13,4);gE(x,'#2a1a0e',a,b,13,5);gE(x,c,a,b-.5,12,4.5);gE(x,'#a8784a',a,b,9,3);Rr(x,'#6b4428',a-1,b-3,2,6);Rr(x,'#6b4428',a-6,b-2,1,4);Rr(x,'#6b4428',a+5,b-2,1,4);if(v)St(x,'#a8784a',1,[a-4,b+2,a-12,b+4])}
function sdDuckHouse(x,a,b){Rr(x,'#3a2414',a-5,b-4,1,8);Rr(x,'#3a2414',a+4,b-4,1,8);Rr(x,'#2a1a0e',a-7,b-14,14,10);gPlank(x,a-6,b-13,12,8,'#c8a070',rng(7));gE(x,'#2a1a0e',a,b-9,2.5,3);Pg(x,'#2a1a0e',[a-9,b-13,a+9,b-13,a,b-21]);Pg(x,'#8a3a2a',[a-8,b-14,a+8,b-14,a,b-20]);Rr(x,'#6b4428',a-8,b-4,16,2);Rr(x,'#8a5a34',a-10,b-2,4,1)}
function sdPergola(x,a,b,se){const sn=se==='wi';for(const ox of[-14,12]){Rr(x,'rgba(0,0,0,.2)',a+ox+1,b,4,2);Rr(x,'#d8d0c0',a+ox,b-30,3,30);Rr(x,'#f4f0e6',a+ox,b-30,1,30)}x.strokeStyle='#f4f0e6';x.lineWidth=2;x.beginPath();x.arc(a,b-30,13.5,Math.PI,0);x.stroke();x.strokeStyle='#c8c0b0';x.lineWidth=1;x.beginPath();x.arc(a,b-30,11.5,Math.PI,0);x.stroke();
 if(sn){for(let t=0;t<3.14;t+=.3)dot(x,'#f4f8fc',a+Math.cos(t+3.14)*13,b-30+Math.sin(t+3.14)*13-1,2,1);return}const fl=se==='he'?['#a8502a','#c8742c']:['#e8556a','#f4c8d8','#c8324a'];for(let t=0;t<3.14;t+=.18){const px=a+Math.cos(t+3.14)*13,py=b-30+Math.sin(t+3.14)*13;gE(x,'#2e6c34',px,py,2.5,2);if(se!=='fr'||t>1)dot(x,pick(fl),px-1,py-1,2,2)}
 for(const ox of[-13,13])for(let j=b-28;j<b-2;j+=4){gE(x,'#2e6c34',a+ox,j,2,2);if((j/4)%2)dot(x,pick(fl),a+ox,j-1,2,2)}}
function sdSundial(x,a,b){gE(x,'rgba(0,0,0,.2)',a+2,b+1,8,3);Rr(x,'#5a5650',a-5,b-12,10,12);gAshlar(x,a-4,b-12,8,12,'#b0aa9c',rng(5));Rr(x,'#8a867e',a-7,b-14,14,3);gE(x,'#c8a04a',a,b-15,6,2.5);gE(x,'#e8c86a',a,b-15.5,5,2);Pg(x,'#5a4a2a',[a-1,b-15,a+1,b-15,a+3,b-21]);for(let k=0;k<8;k++)dot(x,'#8a6a2a',a+Math.cos(k*.785)*4,b-15.5+Math.sin(k*.785)*1.6)}
function sdChess(x,X0,Y0,sn){Rr(x,'rgba(0,0,0,.2)',X0+2,Y0+2,66,50);Rr(x,'#5a5650',X0-2,Y0-2,68,52);Rr(x,'#a8a296',X0-1,Y0-1,66,50);for(let i=0;i<8;i++)for(let j=0;j<8;j++){Rr(x,(i+j)%2?'#4a4844':'#e8e0d0',X0+i*8,Y0+j*6,8,6);Rr(x,(i+j)%2?'#5a5854':'#f4ece0',X0+i*8,Y0+j*6,8,1)}
 if(sn){for(let k=0;k<30;k++)dot(x,'#f4f8fc',X0+Math.floor(Math.random()*64),Y0+Math.floor(Math.random()*48),2,1)}
 const piece=(i,j,w,k)=>{const a=X0+i*8+4,b=Y0+j*6+5,c=w?'#f4f0e6':'#2a2620',o=w?'#8a847a':'#0e0c0a';gE(x,'rgba(0,0,0,.25)',a+1,b,4,1.5);Rr(x,o,a-3,b-2,7,2);Rr(x,c,a-2,b-2,5,1);
  if(k==='p'){Rr(x,o,a-1,b-6,3,4);gE(x,o,a,b-7,2.5,2.5);gE(x,c,a,b-7,1.5,1.5);Rr(x,c,a,b-5,1,3)}else if(k==='t'){Rr(x,o,a-2,b-10,5,8);Rr(x,c,a-1,b-9,3,7);for(let q=-2;q<3;q+=2)Rr(x,o,a+q,b-12,1,2)}else if(k==='k'){Rr(x,o,a-2,b-12,5,10);Rr(x,c,a-1,b-11,3,9);Rr(x,o,a,b-16,1,4);Rr(x,o,a-1,b-15,3,1)}else{Rr(x,o,a-2,b-10,4,8);Rr(x,c,a-1,b-9,2,7);Pg(x,o,[a-2,b-10,a+2,b-14,a+3,b-10])}};
 [[0,7,1,'t'],[4,7,1,'k'],[7,7,1,'t'],[1,6,1,'p'],[2,5,1,'p'],[5,6,1,'p'],[6,6,1,'p'],[3,4,1,'s'],[0,0,0,'t'],[4,0,0,'k'],[6,0,0,'t'],[1,1,0,'p'],[3,3,0,'p'],[5,1,0,'p'],[7,2,0,'p'],[2,2,0,'s']].sort((p,q)=>p[1]-q[1]).forEach(p=>piece(...p))}
function sdBoule(x,X0,Y0,w,h,se,r){Rr(x,'rgba(0,0,0,.2)',X0+2,Y0+2,w,h);Rr(x,'#3a2414',X0-3,Y0-3,w+6,h+6);gPlank(x,X0-2,Y0-2,w+4,3,'#8a5a34',r,1);gPlank(x,X0-2,Y0+h-1,w+4,3,'#8a5a34',r,1);Rr(x,'#6b4428',X0-2,Y0,3,h);Rr(x,'#6b4428',X0+w-1,Y0,3,h);
 gGravel(x,(a,b)=>a>=X0+1&&a<X0+w-1&&b>=Y0+1&&b<Y0+h-1,X0,Y0,w,h,se,r);for(let i=0;i<14;i++)dot(x,'rgba(120,100,70,.5)',X0+20+i*3,Y0+h/2+Math.sin(i)*3,2,1);
 [[X0+40,Y0+18,'#8a8a92'],[X0+52,Y0+24,'#8a8a92'],[X0+90,Y0+20,'#6a6a72'],[X0+98,Y0+28,'#6a6a72'],[X0+70,Y0+22,'#e8556a',1]].forEach(([a,b,c,j])=>{gE(x,'rgba(0,0,0,.25)',a+1,b+2,j?2:4,1.5);gE(x,gS(c,-.4),a,b,j?1.6:3.6,j?1.6:3.6);gE(x,c,a,b,j?1.2:3,j?1.2:3);dot(x,gS(c,.5),a-1,b-1,j?1:2,1)});
 Rr(x,'#2a1a0e',X0+w+8,Y0+2,14,18);Rr(x,'#1e3a2a',X0+w+9,Y0+3,12,12);for(let k=0;k<3;k++)Rr(x,'#e8e0d0',X0+w+11,Y0+5+k*3,4+k*2,1);Rr(x,'#3a2414',X0+w+10,Y0+15,1,8);Rr(x,'#3a2414',X0+w+19,Y0+15,1,8)}
function sdCart(x,a,b,se){/* Eiswagen */if(se==='wi')return;gE(x,'rgba(0,0,0,.22)',a+2,b+1,16,3);Rr(x,'#1e1e24',a-14,b-16,28,13);Rr(x,'#f4f0e6',a-13,b-15,26,11);Rr(x,'#5aa0a0',a-13,b-9,26,3);for(let k=0;k<4;k++){gE(x,['#f4c8d8','#f2e27a','#8a5a34','#a8d8a8'][k],a-9+k*6,b-16,2.5,2)}gRing(x,'#1e1e24',a-9,b-2,3);gRing(x,'#1e1e24',a+9,b-2,3);Rr(x,'#5a5a62',a-1,b-40,1,26);
 Pg(x,'#e8556a',[a-16,b-38,a+16,b-38,a+12,b-44,a-12,b-44]);for(let k=0;k<4;k++)Pg(x,'#f4f0e6',[a-12+k*8,b-44,a-8+k*8,b-44,a-6+k*8,b-38,a-10+k*8,b-38]);Rr(x,'#f4f0e6',a-10,b-22,20,5);x.fillStyle='#2a4a70';x.font='4px monospace';x.fillText('EIS',a-4,b-18)}
function sdPicnic(x,a,b,se){if(se==='wi'||se==='he')return;Pg(x,'rgba(0,0,0,.12)',[a-14,b-6,a+16,b-8,a+18,b+8,a-12,b+10]);Pg(x,'#e8556a',[a-16,b-8,a+14,b-10,a+16,b+6,a-14,b+8]);for(let k=0;k<5;k++){St(x,'#f4f0e6',1,[a-15+k*6,b-9,a-13+k*6,b+8]);St(x,'#f4f0e6',1,[a-15,b-6+k*3,a+15,b-8+k*3])}
 Rr(x,'#2a1a0e',a+2,b-6,12,8);gPlank(x,a+3,b-5,10,6,'#c8a070',rng(3));St(x,'#8a5a34',1,[a+3,b-6,a+8,b-11,a+13,b-6]);gE(x,'#c8324a',a-6,b-1,2,2);gE(x,'#5fa444',a-2,b+2,2,2);Rr(x,'#f4f0e6',a-10,b+1,3,3)}
function sdStall(x,a,b,k,se,r){const w=46,c=[['#c8462c','#f4f0e6'],['#2a6a9a','#f4f0e6'],['#3d7a4a','#f2e8c8'],['#8a4a8a','#f4f0e6']][k%4];gE(x,'rgba(0,0,0,.2)',a+w/2+2,b+1,w/2+2,3);
 for(const ox of[1,w-3])Rr(x,'#3a2414',a+ox,b-30,2,30);Rr(x,'#2a1a0e',a-1,b-14,w+2,9);gPlank(x,a,b-13,w,7,'#a8784a',r,1);Rr(x,'#6b4428',a,b-6,w,2);
 const goods=[()=>{for(let i=0;i<6;i++){Rr(x,'#1e1e24',a+3+i*7,b-18,6,6);gE(x,pick(['#c8462c','#f2c94c','#4f7fc0','#f4f0e6']),a+6+i*7,b-15,1.5,1.5)}},()=>{for(let i=0;i<9;i++)Rr(x,pick(['#8a3a2a','#2a4a70','#3d6a4a','#c8a040','#6a3a6a']),a+3+i*4,b-19+(i%2),3,6)},()=>{for(let i=0;i<4;i++){gE(x,'#f4f0e6',a+7+i*10,b-16,4,3);gE(x,pick(['#4f7fc0','#c8462c','#5fa444']),a+7+i*10,b-16,4,1);Rr(x,'#f4f0e6',a+11+i*10,b-17,2,2)}},()=>{for(let i=0;i<4;i++){Rr(x,'#5a3a20',a+6+i*10,b-24,1,10);Pg(x,pick(['#f2e27a','#e8a0a0','#a0c8e8']),[a+2+i*10,b-24,a+10+i*10,b-24,a+8+i*10,b-30,a+4+i*10,b-30])}}][k%4];goods();
 for(let i=0;i<w+6;i+=6)Pg(x,(i/6)%2?c[1]:c[0],[a-3+i,b-34,a+3+i,b-34,a+3+i,b-29,a+i,b-27,a-3+i,b-29]);Rr(x,gS(c[0],-.3),a-3,b-35,w+6,1);if(se==='wi')Rr(x,'#f4f8fc',a-3,b-36,w+6,2);
 Rr(x,'#c8a070',a+w+3,b-8,10,8);Rr(x,'#8a5a34',a+w+3,b-8,10,1);for(let i=0;i<4;i++)Rr(x,pick(['#e8d8b0','#c8a070','#a8784a']),a+w+4+i*2,b-11,2,4)}
function sdCrateFruit(x,a,b,c){Rr(x,'rgba(0,0,0,.2)',a+1,b+1,16,2);Rr(x,'#3a2414',a,b-9,16,9);gPlank(x,a+1,b-8,14,7,'#c8a070',rng(a),1);for(let i=0;i<5;i++)for(let j=0;j<2;j++){gE(x,gS(c,-.3),a+2+i*3,b-9-j*2,2,2);gE(x,c,a+2+i*3,b-9.5-j*2,1.6,1.6);dot(x,gS(c,.5),a+1+i*3,b-11-j*2)}}
function sdBucket(x,a,b,se){Rr(x,'rgba(0,0,0,.2)',a-4,b,10,2);Rr(x,'#5a6a7a',a-4,b-7,9,7);Rr(x,'#8a9aaa',a-4,b-7,9,1);if(se==='wi')return;for(let i=0;i<5;i++){St(x,'#3d7a3a',1,[a+i*2-4,b-7,a+i*2-5,b-14]);gE(x,pick(['#e8556a','#f2c94c','#f4f0e6','#b07ac8']),a+i*2-5,b-15,2,2)}}
function sdCafe(x,a,b,se){gE(x,'rgba(0,0,0,.2)',a+2,b+1,10,3);Rr(x,'#1e1e24',a,b-9,1,9);gE(x,'#1e1e24',a,b-9,6,2);gE(x,'#e8e0d0',a,b-9.5,5,1.5);for(const ox of[-9,9]){Rr(x,'#1e1e24',a+ox-2,b-6,4,1);Rr(x,'#1e1e24',a+ox-2,b-6,1,6);Rr(x,'#1e1e24',a+ox+1,b-6,1,6);Rr(x,'#1e1e24',a+ox+(ox<0?-2:1),b-11,1,5)}
 if(se==='wi')return;Rr(x,'#5a5a62',a,b-34,1,25);Pg(x,'#2a4a3a',[a-16,b-30,a+16,b-30,a+10,b-36,a-10,b-36]);for(let k=0;k<4;k++)Rr(x,'#f2c94c',a-14+k*8,b-30,3,1);dot(x,'#f4f0e6',a-1,b-11,2,1);dot(x,'#8a5a34',a+2,b-11)}
function sdRail(x,X0,Y,w,sn){Rr(x,'rgba(0,0,0,.15)',X0,Y+2,w,2);Rr(x,'#1e1e24',X0,Y-9,w,2);Rr(x,'#4a4a58',X0,Y-9,w,1);Rr(x,'#1e1e24',X0,Y-4,w,1);for(let a=X0;a<X0+w;a+=12){Rr(x,'#1e1e24',a,Y-10,2,11);gE(x,'#1e1e24',a+1,Y-11,1.6,1.6)}if(sn)Rr(x,'#f4f8fc',X0,Y-10,w,1)}
function sdBollard(x,a,b,rope){gE(x,'rgba(0,0,0,.25)',a+1,b+1,5,2);Rr(x,'#1e1e24',a-4,b-8,8,8);Rr(x,'#3a3a44',a-3,b-8,6,7);Rr(x,'#5a5a68',a-3,b-8,2,7);gE(x,'#1e1e24',a,b-9,5,2);gE(x,'#4a4a58',a,b-9.5,4,1.5);if(rope){St(x,'#c8a870',1.5,[a,b-6,...rope]);St(x,'#e8d0a0',.6,[a,b-7,...rope])}}
function sdGraffiti(x,X0,Y0,w,h){gClip(x,X0,Y0,w,h,()=>{const rr=rng(91);
 // Grundierung in Flächen
 [['#4fb0c0',0,0,60],['#b07ac8',50,4,50],['#f2c94c',96,0,40],['#e8556a',130,2,60]].forEach(([c,dx,dy,ww])=>{x.globalAlpha=.85;Pg(x,c,[X0+dx,Y0+dy+8,X0+dx+ww*.3,Y0+dy,X0+dx+ww,Y0+dy+4,X0+dx+ww-6,Y0+h,X0+dx+4,Y0+h]);x.globalAlpha=1});
 // Blasenbuchstaben LINDE
 const L=[[0,0,0,1,1,1],[0,1,0,1,0,1],[0,1,0,1,1,1]];const word='LINDE';const font={L:['10','10','11'],I:['1','1','1'],N:['111','101','101'],D:['110','101','110'],E:['11','11','11']};
 let px=X0+10;for(const ch of word){const g=font[ch],cw=g[0].length;for(let j=0;j<3;j++)for(let i=0;i<cw;i++){if(g[j][i]!=='1')continue;const a=px+i*7,b=Y0+6+j*8;gE(x,'#1e1e24',a+3,b+4,5,5.5);gE(x,'#f4f0e6',a+3,b+3.5,4,4.5);gE(x,'#e8833a',a+3,b+4.5,3.5,3);dot(x,'#ffffff',a+1,b+1,2,1)}px+=cw*7+6}
 // Tropfen
 for(let k=0;k<10;k++){const a=X0+8+Math.floor(rr()*(w-16));Rr(x,pick(['#e8556a','#4fb0c0','#f2c94c']),a,Y0+h-6-Math.floor(rr()*8),1,4+Math.floor(rr()*5))}
 // Katze
 const cx=X0+w-26,cy=Y0+18;gE(x,'#1e1e24',cx,cy+2,9,8);gE(x,'#f4f0e6',cx,cy+1.5,8,7);Pg(x,'#1e1e24',[cx-8,cy-3,cx-6,cy-11,cx-2,cy-5]);Pg(x,'#1e1e24',[cx+8,cy-3,cx+6,cy-11,cx+2,cy-5]);Pg(x,'#f4f0e6',[cx-7,cy-3,cx-6,cy-9,cx-3,cy-5]);Pg(x,'#f4f0e6',[cx+7,cy-3,cx+6,cy-9,cx+3,cy-5]);gE(x,'#5fa444',cx-3,cy,1.5,2);gE(x,'#5fa444',cx+3,cy,1.5,2);dot(x,'#e8556a',cx,cy+3,1,1);for(const s of[-1,1])St(x,'#1e1e24',.6,[cx+s*3,cy+4,cx+s*9,cy+3])})}
function sdRamp(x,X0,Y0,w,h,dir){/* Quarterpipe, dir 1 = Rampe fällt nach rechts ab */for(let i=0;i<w;i++){const t=dir>0?i/w:1-i/w,f=.55+t*.45;Rr(x,`rgb(${178*f|0},${176*f|0},${170*f|0})`,X0+i,Y0,1,h)}for(let j=Y0+4;j<Y0+h;j+=8)Rr(x,'rgba(0,0,0,.08)',X0,j,w,1);
 const cx=dir>0?X0:X0+w-3;Rr(x,'#5a5a64',cx,Y0,3,h);Rr(x,'#c8c8d0',cx+(dir>0?0:2),Y0,1,h);Rr(x,'#3a3a40',dir>0?X0-6:X0+w,Y0-2,6,h+4);Rr(x,'#5a5a64',dir>0?X0-6:X0+w,Y0-2,6,2);
 for(let k=0;k<4;k++)Rr(x,pick(['#e8556a','#f2c94c','#4fb0c0','#f4f0e6']),dir>0?X0-5:X0+w+1,Y0+4+k*10,4,3)}
function sdFunbox(x,a,b){Rr(x,'rgba(0,0,0,.2)',a-24,b-8,52,20);Pg(x,'#9a988e',[a-26,b+8,a-14,b-8,a+14,b-8,a+26,b+8]);Pg(x,'#b8b6ac',[a-14,b-8,a+14,b-8,a+14,b-4,a-14,b-4]);Rr(x,'#c8c6bc',a-14,b-8,28,1);Rr(x,'#7a786e',a-26,b+8,52,2);
 Rr(x,'#c8c8d0',a-12,b-12,24,1);Rr(x,'#8a8a92',a-12,b-11,24,1);for(const ox of[-11,10])Rr(x,'#5a5a64',a+ox,b-11,1,4)}
function sdRiver(x,X0,Y0,w,h,se,r){const wi=se==='wi';const base=wi?'#9ab0c4':'#2f6a88';gN(x,X0,Y0,w,h,base,.18,r,.35);gN(x,X0,Y0,w,6,gS(base,-.25),.15,r,.3);for(let i=0;i<w*h/220;i++){const a=X0+Math.floor(r()*w),b=Y0+8+Math.floor(r()*(h-8));Rr(x,wi?'rgba(255,255,255,.6)':'rgba(190,220,240,.35)',a,b,3+Math.floor(r()*8),1)}}
/* ---------- Neuer Boden der Stadt ---------- */
STW2.post=(x,inn,r,S)=>{const se=S,wi=S==='wi',he=S==='he';
 const GP=wi?['#b8c8d8','#e2eaf2','#d0dce8','#ffffff']:he?['#6a7a2a','#8a9a3e','#a0ac4a','#c8c46a']:['#3f7a32','#5a9a3e','#6eae48','#9ccc5e'];const FL=wi?null:he?['#e8833a','#c8462c']:['#f4f0e9','#f2c94c','#e89ab0','#8a8ae8'];
 const cp=(sx,sy,w,h,dx,dy)=>x.drawImage(inn,sx,sy,w,h,dx,dy,w,h);
 // Rasen für Park (rechts und unten), Innenstadt darüber
 gGrass(x,0,0,1760,CT.W+CT.FH,GP,r,FL);x.drawImage(inn,0,0);
 // ---- Oben rechts: Gehweg hinter/vor den neuen Häusern, Straße mit Gleisen
 gPav(x,960,0,800,108,wi?'#d8dce2':'#c5bfb5',r,12,8);for(let d=960;d<1760;d+=44)cp(830,108,Math.min(44,1760-d),120,d,108);
 sdCafe(x,1516,132,se);sdCafe(x,1604,132,se);for(let k=0;k<4;k++)gBike(x,1100+k*8,138,['#c8462c','#2a6a9a','#3d7a4a','#1e1e24'][k]);gBin(x,1300,138,'#3a5a3a');gBin(x,1452,138,'#c8462c');
 // ---- Parkzaun mit zwei Toren und Hecke dahinter
 const gates=[[1180,1214],[1560,1594]];let a0=960;gates.forEach(g=>{gFence(x,a0,226,g[0]-a0,wi);STW2.sol.push([a0,224,g[0],234]);a0=g[1]});gFence(x,a0,226,1760-a0,wi);STW2.sol.push([a0,224,1760,234]);
 gates.forEach(g=>{gPillar(x,g[0]-6,236,20,wi);gPillar(x,g[1],236,20,wi);STW2.sol.push([g[0]-6,224,g[0],236],[g[1],224,g[1]+6,236])});
 [[962,1176],[1220,1554],[1600,1758]].forEach(([a,b])=>{for(let i=a;i<b-12;i+=16)gBush(x,i+8,244,9,6,se,r,i%48===0&&se==='fr'?'#e89ab0':null)});STW2.sol.push([960,236,1176,250],[1220,236,1554,250],[1600,236,1760,250]);
 // ---- Wege (Kies wie in der Innenstadt)
 const P=CT.POND;const inP=(a,b,ex)=>((a-P.cx)/(P.rx+ex))**2+((b-P.cy)/(P.ry+ex))**2<1;
 const ins=(a,b)=>{if(a<960&&b<440)return false;
  if(b>=318&&b<342&&a>=950)return true;
  if(b>=234&&b<342&&((a>=1186&&a<1208)||(a>=1566&&a<1588)))return true;
  if(a>=1036&&a<1056&&b>=342&&b<386)return true;/* zum Rosengarten */
  if(a>=1620&&a<1640&&b>=342&&b<420)return true;
  if(((a-1630)/46)**2+((b-450)/30)**2<1)return true;/* Platz am Pavillon */
  if(inP(a,b,30)&&!inP(a,b,10)&&b>P.cy-8)return true;/* Uferweg unten um den Teich */
  if(b>=P.cy-8&&b<P.cy+10&&((a>=1150&&a<P.cx-P.rx-6)||(a>P.cx+P.rx+6&&a<1520)))return true;
  if(a>=1480&&a<1506&&b>=P.cy&&b<CT.W+2)return true;/* zur Treppe rechts */
  if(a>=1150&&a<1170&&b>=342&&b<P.cy+8)return true;
  if(a>=472&&a<492&&b>=430&&b<CT.W+2)return true;/* zur Treppe links */
  if(b>=508&&b<526&&a>=482&&a<906)return true;if(a>=886&&a<906&&b>=508&&b<CT.W+2)return true;/* zur Treppengasse */
  if(b>=508&&b<526&&a>=90&&a<482)return true;
  return false};
 gGravel(x,ins,0,228,1760,CT.W-228+2,se,r);
 // ---- Teich mit Steinrand, Seerosen, Schilf, Entenhaus, Steg
 sdRim(x,P.cx,P.cy,P.rx,P.ry);sdWater(x,P.cx,P.cy,P.rx,P.ry,se,r);
 if(!wi){[[1240,430],[1262,452],[1395,418],[1410,446],[1300,470],[1360,476],[1428,462],[1225,458]].forEach(([a,b],k)=>sdLily(x,a,b,S==='so'&&k%2===0));sdReeds(x,P.cx-P.rx+10,P.cy+10,9,se,r);sdReeds(x,P.cx+P.rx-12,P.cy-14,8,se,r);sdReeds(x,P.cx+40,P.cy+P.ry-4,6,se,r)}
 sdDuckHouse(x,1380,444);
 for(let j=P.cy-P.ry-38;j<P.cy-P.ry+20;j+=4){Rr(x,'#5e3a20',1236,j,16,4);Rr(x,'#8a5a34',1236,j,16,3);Rr(x,'#b98250',1236,j,16,1);if(wi)Rr(x,'#f4f8fc',1237,j,14,1)}for(const ox of[1234,1251])for(let j=P.cy-P.ry-2;j<P.cy-P.ry+22;j+=8)Rr(x,'#3a2414',ox,j,2,5);
 if(!wi){sdRowboat(x,1226,P.cy-P.ry+16,'#e8556a');sdRowboat(x,1262,P.cy-P.ry+20,'#4f7fc0')}else{gE(x,'#2a1a0e',1210,P.cy-P.ry-12,13,4);gE(x,'#8a5a34',1210,P.cy-P.ry-12.5,12,3)}
 sdBoatHut(x,1292,P.cy-P.ry-8,se);STW2.sol.push([1288,P.cy-P.ry-22,1334,P.cy-P.ry-6]);
 // ---- Rosengarten: Hecke, Beete, Sonnenuhr, Rosenbogen
 const RG=[980,380,130,120];gGravel(x,(a,b)=>a>=RG[0]&&a<RG[0]+RG[2]&&b>=RG[1]&&b<RG[1]+RG[3],RG[0],RG[1],RG[2],RG[3],se,r);
 sdHedge(x,RG[0]-6,RG[1]-6,52,6,se,r);sdHedge(x,RG[0]+84,RG[1]-6,52,6,se,r);sdHedge(x,RG[0]-6,RG[1],6,RG[3],se,r);sdHedge(x,RG[0]+RG[2],RG[1],6,RG[3],se,r);sdHedge(x,RG[0]-6,RG[1]+RG[3],RG[2]+12,6,se,r);
 STW2.sol.push([RG[0]-6,RG[1]-6,RG[0]+46,RG[1]],[RG[0]+84,RG[1]-6,RG[0]+136,RG[1]],[RG[0]-6,RG[1],RG[0],RG[1]+RG[3]+6],[RG[0]+RG[2],RG[1],RG[0]+RG[2]+6,RG[1]+RG[3]+6],[RG[0]-6,RG[1]+RG[3],RG[0]+RG[2]+6,RG[1]+RG[3]+6]);
 [[RG[0]+8,RG[1]+12],[RG[0]+80,RG[1]+12],[RG[0]+8,RG[1]+80],[RG[0]+80,RG[1]+80]].forEach(([a,b])=>{gBed(x,a,b,42,24,se,r);if(!wi&&se!=='he')for(let i=a+4;i<a+40;i+=7)for(let j=b+5;j<b+22;j+=7){gE(x,'#1e5a2a',i,j,3,2.5);gE(x,'#c8324a',i-1,j-1,2,2);dot(x,'#f4a0b0',i-2,j-2)}STW2.sol.push([a,b,a+42,b+24])});
 sdSundial(x,RG[0]+65,RG[1]+64);STW2.sol.push([RG[0]+58,RG[1]+52,RG[0]+72,RG[1]+64]);gBench(x,RG[0]+4,RG[1]+62,24,wi);gBench(x,RG[0]+RG[2]-28,RG[1]+62,24,wi);
 sdPergola(x,RG[0]+65,RG[1]+2,se);STW2.sol.push([RG[0]+50,RG[1]-4,RG[0]+56,RG[1]+2],[RG[0]+76,RG[1]-4,RG[0]+82,RG[1]+2]);
 // ---- Pavillon-Platz: Beete im Kreis
 for(let k=0;k<6;k++){const t=k*1.047+.5,a=1630+Math.cos(t)*60,b=452+Math.sin(t)*40;gBush(x,a,b,8,5,se,r,se==='fr'?'#f4c8d8':se==='so'?'#f2c94c':null)}
 // ---- Unten links: Boule, Schach, Picknick, Eiswagen
 sdBoule(x,110,450,150,40,se,r);gBench(x,150,506,26,wi);
 sdChess(x,640,446,wi);gBench(x,600,500,24,wi);gBench(x,724,500,24,wi);
 sdPicnic(x,330,470,se);sdCart(x,800,500,se);if(!wi)STW2.sol.push([786,486,814,500]);
 [[60,470],[260,540],[560,470],[760,450],[940,470]].forEach(([a,b])=>gBush(x,a,b,12,7,se,r,se==='fr'?'#e89ab0':null));STW2.sol.push([48,464,72,477],[248,534,272,547],[548,464,572,477],[748,444,772,457],[928,464,952,477]);
 gBed(x,1200,536,60,12,se,r);gBed(x,1330,536,60,12,se,r);STW2.sol.push([1200,536,1260,548],[1330,536,1390,548]);
 [[1120,350],[1420,350],[1700,330],[1560,500]].forEach(([a,b])=>gBench(x,a-12,b,26,wi));[[1210,352],[1490,352],[1680,352]].forEach(([a,b])=>gBin(x,a,b,'#3a5a3a'));
 // ---- Terrassenmauer mit Treppen, Efeu, Graffiti
 wCliff(STW2,x,0,CT.W-20,1760,20,{fh:CT.FH,stairs:CT.ST,noL:1,noR:1});
 if(!wi)[[120,40],[320,30],[640,46],[1260,36],[1560,40],[1700,30]].forEach(([a,w])=>{for(let k=0;k<w*2;k++){const xx=a+Math.floor(r()*w),yy=CT.W+Math.floor(r()*CT.FH*(.4+r()*.6));gE(x,pick(he?['#a8502a','#c8742c','#6a4a2a']:['#1e5a2a','#2e6c34','#4b8c3c']),xx,yy,2,1.5)}});
 sdGraffiti(x,1000,CT.W+2,180,CT.FH-4);[[1010,CT.W+CT.FH+6],[1016,CT.W+CT.FH+8],[1150,CT.W+CT.FH+7]].forEach(([a,b],k)=>{Rr(x,'#1e1e24',a,b-6,3,6);Rr(x,['#e8556a','#4fb0c0','#f2c94c'][k],a,b-5,3,4);Rr(x,'#c8c8d0',a+1,b-7,1,1)});
 // ---- Unterstadt: Gehweg, Gasse, Platz, Promenade
 const Y1=CT.W+CT.FH;gPav(x,0,Y1,1760,CT.STR[0]+12-Y1,wi?'#d8dce2':'#c5bfb5',r,12,8);gCob(x,0,CT.STR[0]+12,1760,CT.STR[1]-CT.STR[0]-12,wi?'#a8b0b8':'#8a847a',r,5);gCurb(x,0,CT.STR[0]+12,1760,'#9a968e');gCurb(x,0,CT.STR[1],1760,'#9a968e');
 gPav(x,0,CT.STR[1]+3,1760,CT.PROM[0]-CT.STR[1]-3,wi?'#dce0e6':'#d2c8b4',r,16,12);
 gPav(x,0,CT.PROM[0],1760,CT.PROM[1]-CT.PROM[0],wi?'#c8ccd2':'#a89e8c',r,10,6);
 if(wi)for(let k=0;k<4000;k++)dot(x,'rgba(255,255,255,.8)',r()*1760,Y1+r()*(CT.PROM[1]-Y1),2,1);
 // Kaimauer, Fluss
 gAshlar(x,0,CT.PROM[1],1760,6,'#8a8478',r);sdRiver(x,0,CT.RIV+2,1760,900-CT.RIV-2,se,r);Rr(x,'rgba(0,0,0,.25)',0,CT.RIV+2,1760,3);
 const[R0,R1]=CT.RX;
 sdRail(x,0,CT.PROM[1]-2,R0-6,wi);sdRail(x,R1+6,CT.PROM[1]-2,1760-R1-6,wi);STW2.sol.push([0,CT.PROM[1]-4,R0-4,CT.RIV],[R1+4,CT.PROM[1]-4,1760,CT.RIV]);
 // Anleger mit Treppe zum Wasser, Fähr-Schild, festgemachte Boote
 for(let k=0;k<5;k++){Rr(x,'#6a645a',1380,CT.PROM[1]-2+k*4,30,4);Rr(x,'#a8a296',1380,CT.PROM[1]-2+k*4,30,1)}Rr(x,'#5e3a20',1370,CT.RIV+12,50,14);gPlank(x,1371,CT.RIV+13,48,12,'#8a5a34',r,1);
 Rr(x,'#1e1e24',1424,CT.PROM[0]-6,2,22);Rr(x,'#2a4a70',1416,CT.PROM[0]-14,18,10);Rr(x,'#f4f0e6',1417,CT.PROM[0]-13,16,8);x.fillStyle='#2a4a70';x.font='4px monospace';x.fillText('FÄHRE',1418,CT.PROM[0]-7.5);
 [[180,CT.RIV+30,'#c8462c'],[560,CT.RIV+26,'#3d6a4a'],[1180,CT.RIV+32,'#2a4a70']].forEach(([a,b,c])=>{if(wi)return;sdRowboat(x,a,b,c);St(x,'#c8a870',1,[a,b-4,a,CT.RIV-2])});
 [[160,CT.PROM[1]-1],[540,CT.PROM[1]-1],[1160,CT.PROM[1]-1]].forEach(([a,b])=>sdBollard(x,a,b));
 [[90,CT.PROM[0]+12],[690,CT.PROM[0]+12],[980,CT.PROM[0]+12],[1700,CT.PROM[0]+12]].forEach(([a,b])=>gBench(x,a,b,26,wi));
 // ---- Gleise mit Schotter, Schwellen, Übergang, Brücke
 hdPut(x,R0-6,Y1,R1-R0+12,CT.RIV-Y1,(i,j)=>{const n=hdH(i,j,141);return n<.3?[106,100,92]:n>.7?[150,144,132]:[128,122,114]});
 for(let j=Y1;j<900;j+=6){if(j>=CT.STR[0]+12&&j<CT.STR[1])continue;Rr(x,'#3a2414',R0-3,j,R1-R0+6,3);Rr(x,'#6b4428',R0-3,j,R1-R0+6,1)}
 gCob(x,R0-6,CT.STR[0]+12,R1-R0+12,CT.STR[1]-CT.STR[0]-12,'#8a847a',r,5);
 for(const rx of[R0+4,R1-6]){Rr(x,'#5a5a62',rx,Y1,2,900-Y1);Rr(x,'#c8c8d0',rx,Y1,1,900-Y1)}
 // Tunnel
 Rr(x,'#5a524a',R0-12,CT.W-8,R1-R0+24,CT.FH+8);gAshlar(x,R0-11,CT.W-7,R1-R0+22,CT.FH+6,'#9a9080',r);x.fillStyle='#0e0c0a';x.beginPath();x.moveTo(R0-4,Y1);x.lineTo(R0-4,CT.W+8);x.quadraticCurveTo((R0+R1)/2,CT.W-6,R1+4,CT.W+8);x.lineTo(R1+4,Y1);x.fill();Rr(x,'#2a2620',R0-4,Y1-6,R1-R0+8,6);
 // Stahlbrücke
 Rr(x,'rgba(0,0,0,.3)',R0-6,CT.RIV,R1-R0+16,900-CT.RIV);for(const sx of[R0-9,R1+5]){Rr(x,'#2a3a44',sx,CT.RIV-6,5,900-CT.RIV+6);Rr(x,'#4a6a7a',sx+1,CT.RIV-6,2,900-CT.RIV+6);for(let j=CT.RIV;j<900;j+=12){St(x,'#2a3a44',1.5,[sx+2,j,sx+2,j+12]);dot(x,'#8aa0b0',sx+2,j)}}
 // Zäune entlang der Gleise
 for(const[y0,y1]of[[Y1,CT.STR[0]+12],[CT.STR[1],CT.PROM[0]]]){for(let j=y0;j<y1;j+=6){Rr(x,'#1e1e24',R0-10,j,1,6);Rr(x,'#1e1e24',R1+9,j,1,6)}Rr(x,'#1e1e24',R0-10,y0,1,y1-y0);Rr(x,'#1e1e24',R1+9,y0,1,y1-y0);STW2.sol.push([R0-11,y0,R0-8,y1],[R1+8,y0,R1+11,y1])}
 for(const[a,b]of[[R0-16,CT.STR[0]+10],[R1+16,CT.STR[1]+14]]){Rr(x,'rgba(0,0,0,.2)',a-1,b,4,2);Rr(x,'#e8e0d0',a,b-24,2,24);for(let j=b-22;j<b;j+=6)Rr(x,'#c8462c',a,j,2,3);St(x,'#c8462c',2.5,[a-6,b-30,a+8,b-20]);St(x,'#f4f0e6',1,[a-6,b-30,a+8,b-20]);St(x,'#c8462c',2.5,[a-6,b-20,a+8,b-30]);St(x,'#f4f0e6',1,[a-6,b-20,a+8,b-30])}
 // ---- Skatepark
 const SK=[700,728,200,56];Rr(x,'rgba(0,0,0,.2)',SK[0]+2,SK[1]+2,SK[2],SK[3]);gN(x,SK[0],SK[1],SK[2],SK[3],'#b8b6ae',.08,r,.3);for(let j=SK[1];j<SK[1]+SK[3];j+=14)Rr(x,'rgba(0,0,0,.08)',SK[0],j,SK[2],1);for(let i=SK[0];i<SK[0]+SK[2];i+=20)Rr(x,'rgba(0,0,0,.08)',i,SK[1],1,SK[3]);
 sdRamp(x,SK[0]+6,SK[1]+2,30,SK[3]-4,1);sdRamp(x,SK[0]+SK[2]-36,SK[1]+2,30,SK[3]-4,-1);sdFunbox(x,SK[0]+100,SK[1]+30);
 Rr(x,'#e8556a',SK[0]+60,SK[1]+12,26,2);Rr(x,'#a8384a',SK[0]+60,SK[1]+14,26,1);Rr(x,'#1e1e24',SK[0]+62,SK[1]+14,2,5);Rr(x,'#1e1e24',SK[0]+82,SK[1]+14,2,5);
 Rr(x,'#8a8478',SK[0]+138,SK[1]+40,22,8);Rr(x,'#a8a296',SK[0]+138,SK[1]+40,22,2);Rr(x,'#5a5a64',SK[0]+138,SK[1]+40,22,1);
 gFence(x,SK[0],SK[1]-2,SK[2],wi);STW2.sol.push([SK[0],SK[1]-4,SK[0]+70,SK[1]],[SK[0]+130,SK[1]-4,SK[0]+SK[2],SK[1]],[SK[0]-6,SK[1]+2,SK[0]+36,SK[1]+SK[3]],[SK[0]+SK[2]-36,SK[1]+2,SK[0]+SK[2]+6,SK[1]+SK[3]],[SK[0]+76,SK[1]+22,SK[0]+124,SK[1]+38]);
 // ---- Flohmarkt
 [1000,1056,1112,1168].forEach((a,k)=>{sdStall(x,a,766,k,se,r);STW2.sol.push([a,752,a+46,766],[a+46,758,a+60,766])});
 // ---- Markthalle: Obstkisten und Blumen
 [[262,'#c8462c'],[280,'#f2c94c'],[436,'#5fa444'],[454,'#e8833a']].forEach(([a,c])=>sdCrateFruit(x,a,CT.PROM[0]+4,c));STW2.sol.push([262,CT.PROM[0]-6,298,CT.PROM[0]+4],[436,CT.PROM[0]-6,472,CT.PROM[0]+4]);
 [[244,CT.PROM[0]+2],[480,CT.PROM[0]+2]].forEach(([a,b])=>sdBucket(x,a,b,se));
 // Bäume in Kübeln auf dem Platz, Fahrräder, Mülleimer
 [[560,742],[960,742],[1250,742],[1560,742],[640,742],[1700,742]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.2)',a-9,b+1,18,3);Rr(x,'#1e1e24',a-9,b-10,18,10);gN(x,a-8,b-9,16,8,'#8a847a',.15,r,.4);Rr(x,'#a8a296',a-9,b-10,18,1);gBush(x,a,b-14,9,7,se,r,se==='so'?'#f4f0e9':se==='fr'?'#e89ab0':null);STW2.sol.push([a-9,b-8,a+9,b+1])});
 // Blumenkästen unter den Fenstern der Unterstadt, Straßencafé vor dem Eiscafé, Litfaßsäule, Trinkbrunnen
 if(!wi)[[40,672],[140,672],[270,672],[580,672],[740,672],[1270,672],[1440,672]].forEach(([a,b])=>{Rr(x,'#6b4428',a,b,40,4);for(let i=a+2;i<a+38;i+=3){dot(x,'#3d7a3a',i,b-2,2,2);dot(x,pick(['#e8556a','#f2c94c','#f4f0e6','#b07ac8']),i,b-3)}});
 sdCafe(x,520,780,se);sdCafe(x,1370,780,se);
 (()=>{const a=880,b=770;gE(x,'rgba(0,0,0,.22)',a+2,b+1,10,3);Rr(x,'#1e1e24',a-8,b-34,16,34);Rr(x,'#3a5a4a',a-7,b-33,14,33);const pc=['#f2c94c','#e8556a','#f4f0e6','#4fb0c0'];for(let k=0;k<4;k++){Rr(x,pc[k],a-6+(k%2)*7,b-30+(k>>1)*13,6,11);Rr(x,'#1e1e24',a-5+(k%2)*7,b-27+(k>>1)*13,4,1);Rr(x,'#1e1e24',a-5+(k%2)*7,b-24+(k>>1)*13,3,1)}Rr(x,'#2a4a3a',a-9,b-38,18,4);Pg(x,'#2a4a3a',[a-7,b-38,a+7,b-38,a,b-45]);dot(x,'#f2c94c',a-1,b-47,2,2);STW2.sol.push([a-8,b-10,a+8,b+1])})();
 (()=>{const a=1530,b=770;gE(x,'rgba(0,0,0,.2)',a+1,b+1,8,3);Rr(x,'#2a5a4a',a-4,b-18,8,18);Rr(x,'#3d7a6a',a-3,b-18,3,18);gE(x,'#2a5a4a',a,b-19,6,3);Rr(x,'#c8c8d0',a+3,b-16,4,1);if(!wi)dot(x,'#6ab0dc',a+6,b-15,1,2);STW2.sol.push([a-5,b-8,a+5,b+1])})();
 // Park: mehr Beete und Büsche
 [[1240,292,50,10],[1380,292,50,10],[1620,292,50,10],[540,536,60,10],[690,536,60,10]].forEach(([a,b,w,h])=>{gBed(x,a,b,w,h,se,r);STW2.sol.push([a,b,a+w,b+h])});
 [[1130,364],[1560,380],[1700,372],[1460,548],[1290,556],[120,548],[300,546],[820,546],[1650,300],[990,300]].forEach(([a,b],k)=>{gBush(x,a,b,11+(k%3)*2,7,se,r,se==='fr'&&k%2?'#f4c8d8':se==='so'&&k%3===0?'#f2c94c':null);gBush(x,a+12,b+3,8,5,se,r);STW2.sol.push([a-10,b-5,a+20,b+7])});
 for(let k=0;k<3;k++)gBike(x,120+k*9,CT.STR[0]+10,['#2a6a9a','#c8462c','#5fa444'][k]);gBin(x,520,CT.STR[0]+10,'#3a5a3a');gBin(x,1340,CT.STR[0]+10,'#3a5a3a');
 if(he)for(let k=0;k<500;k++)dot(x,pick(['#c8742c','#e8a040','#a8502a']),r()*1760,236+r()*(CT.W-236),2,1);
 // Wegweiser
 wSign(x,500,CT.W-6,'UNTERSTADT',1);wSign(x,1512,CT.W-6,'FLUSS',1);wSign(x,1740,140,'KANAL',1)};
/* Objekte an die neue Lage anpassen */
STW2.ob.forEach(o=>{if(o.v==='boule'){o.rc=[110,450,260,490];o.ap=[185,500];o.lp=[185,442]}if(o.v==='schach'){o.rc=[640,446,704,494];o.ap=[672,504];o.lp=[672,436]}
 if(o.v==='boot'){const y=CT.POND.cy-CT.POND.ry;o.rc=[1236,y-30,1252,y+20];o.ap=[1244,y-38];o.lp=[1244,y-46]}if(o.v==='rosen'){o.ap=[1045,456]}if(o.v==='skate'){o.ap=[800,720]}});
WPLC.graffiti.t='Die Terrassenmauer ist hier ganz bunt. Die Kinder aus der Unterstadt haben sie zusammen bemalt: große Blasenbuchstaben LINDE und daneben eine weiße Katze mit grünen Augen.';
WPLC.skate.t='Zwei Rampen, eine Funbox mit Geländer und eine Kante zum Grinden. Es klackert und rollt den ganzen Tag.';
WPLC.rosen.t=()=>season()==='wi'?'Die Rosen sind eingepackt und schlafen bis zum Frühling.':'Eine Buchsbaumhecke, ein Rosenbogen am Eingang, vier Beete voller roter Rosen und in der Mitte eine alte Sonnenuhr.';
wPerson(STW2,'rentner',{n:'Herr Kowalski',sub:'Boulespieler',x:244,y:502,lk:{hair:'#e8e8e8',skin:'#e8b890',shirt:'#c8a070',pants:'#4a4a50',old:1},when:()=>!isNight()&&season()!=='wi',
 lines:['Die kleine rote Kugel heißt Schweinchen. Wer am nächsten dran ist, gewinnt.','Seit 1987 spiele ich hier jeden Nachmittag.','Mein Rücken sagt nein. Mein Herz sagt Boule.']});
/* ---------- Spielplatz im Park neu (ersetzt den alten Sandkasten und die Schaukel) ---------- */
{const _p=STW2.post;STW2.post=(x,inn,r,S)=>{_p(x,inn,r,S);const wi=S==='wi',R=rng(7070),se=S;
 {const C=x.canvas;x.drawImage(C,880,341,75,78,697,341,75,78);x.drawImage(C,880,341,75,78,772,341,75,78);x.drawImage(C,650,331,40,10,774,331,40,10)}
 // Fallschutz und Einfassung
 x.save();x.beginPath();x.ellipse(812,386,30,22,0,0,7);x.clip();gN(x,780,362,64,48,wi?'#e4e8ee':'#9a6a44',.12,R,2);for(let i=0;i<180;i++)dot(x,wi?'#f4f8fc':(R()<.5?'#7a4a2a':'#b8865a'),782+R()*60,364+R()*44,2,1);x.restore();
 // Sandkasten mit Holzbalken, Sonnensegel, Spielzeug
 const SX=700,SY=350,SW=70,SH=38;Rr(x,'rgba(0,0,0,.2)',SX+2,SY+SH,SW,3);gPlank(x,SX,SY,SW,4,'#a8693a',R,true);gPlank(x,SX,SY+SH-4,SW,4,'#8a5a34',R,true);gPlank(x,SX,SY,4,SH,'#9a6236',R,false);gPlank(x,SX+SW-4,SY,4,SH,'#9a6236',R,false);
 gN(x,SX+4,SY+4,SW-8,SH-8,wi?'#eef3f8':'#e8d09a',.1,R,1);
 if(!wi){for(let i=0;i<50;i++)dot(x,R()<.5?'#d4b880':'#f4e0b0',SX+5+R()*(SW-10),SY+5+R()*(SH-10));E(x,'#d4b880',SX+20,SY+18,10,5);Rr(x,'#c8a868',SX+14,SY+11,4,7);Rr(x,'#c8a868',SX+22,SY+10,4,8);Pg(x,'#3f8fd0',[SX+16,SY+6,SX+20,SY+8,SX+16,SY+10]);
  Pg(x,'#3f8fd0',[SX+44,SY+20,SX+52,SY+20,SX+51,SY+27,SX+45,SY+27]);St(x,'#2a5a8a',1,[SX+44,SY+20,SX+48,SY+16,SX+52,SY+20]);Rr(x,'#f2c94c',SX+56,SY+14,1,8);Rr(x,'#f2c94c',SX+55,SY+21,3,2);
  Rr(x,'#c8462c',SX+30,SY+26,10,5);Rr(x,'#8a2a1e',SX+36,SY+23,4,4);E(x,'#2a2a2a',SX+32,SY+31,1.6,1.6);E(x,'#2a2a2a',SX+38,SY+31,1.6,1.6)}
 Pg(x,'rgba(244,240,230,.5)',[SX-2,SY-10,SX+SW+2,SY-6,SX+SW-8,SY+10,SX+8,SY+6]);ddPost(x,SX-3,SY+30,40,'#8a8a90');ddPost(x,SX+SW,SY+34,40,'#8a8a90');
 // Schaukelgestell (Metall, blau)
 [[786,1],[838,-1]].forEach(([a,s])=>{St(x,'#2a5a8a',3,[a,362,a-s*6,396]);St(x,'#2a5a8a',3,[a,362,a+s*6,396]);St(x,'#6ab0dc',1,[a-1,362,a-s*6-1,396])});Rr(x,'#1e3a5a',782,359,60,4);Rr(x,'#6ab0dc',782,359,60,1);
 // Kletternetz-Pyramide
 const px=770,py=408;Pg(x,'rgba(0,0,0,.15)',[px-14,py,px+14,py,px,py+3]);for(let k=-12;k<=12;k+=4){St(x,'#c8462c',1,[px,py-24,px+k,py])}for(let j=4;j<24;j+=5){const w=j*.55;St(x,'#c8462c',1,[px-w,py-24+j,px+w,py-24+j])}Rr(x,'#8a8a90',px-1,py-26,2,26);
 // Federwippe, Bank, Mülleimer, Hinweisschild
 gBench(x,700,412,20,wi);gBin(x,728,412,'#3d6a4a');
 Rr(x,'#5a5a64',846,380,2,22);Rr(x,'#f4f4f4',838,370,18,12);Rr(x,'#3d7a34',839,371,16,3);for(let j=376;j<381;j+=2)Rr(x,'#8a8478',841,j,12,1);
 // niedriger Zaun mit Pforte
 for(let i=694;i<=850;i+=6){if(i>742&&i<760)continue;Rr(x,'#2a5a8a',i,404+12,2,6)}Rr(x,'#2a5a8a',694,418,48,1);Rr(x,'#2a5a8a',760,418,92,1);
 STW2.sol.push([SX,SY+SH-4,SX+SW,SY+SH],[SX,SY,SX+4,SY+SH],[SX+SW-4,SY,SX+SW,SY+SH],[778,392,794,398],[830,392,846,398],[756,404,784,410],[694,414,742,420],[760,414,852,420])}}
{const _a=STW2.anim;STW2.anim=(list,now)=>{if(_a)_a(list,now);if(isNight())return;const wi=season()==='wi';
 [[798,1],[826,0]].forEach(([a,busy],i)=>{const sw=Math.sin(now/(busy?560:1500)+i)*(busy?.5:.12),L=26,top=362,sx=a+Math.sin(sw)*L,sy=top+Math.cos(sw)*L;
  list.push({y:392,f:()=>{St(X,'#8a8a90',1,[a-3,top,sx-3,sy]);St(X,'#8a8a90',1,[a+3,top,sx+3,sy]);Rr(X,'#2a2a2a',Math.round(sx-4),Math.round(sy),9,2);
   if(busy&&!wi){const kx=Math.round(sx),ky=Math.round(sy);Rr(X,'#e8556a',kx-2,ky-6,5,6);E(X,'#d8a47a',kx,ky-8,2.4,2.4);Rr(X,'#2a1d15',kx-2,ky-11,5,2);Rr(X,'#3a3a50',kx-2+(Math.sin(sw)>0?1:-1),ky+1,4,3)}}})})}}
