'use strict';
/* Umgebung: Gras, Wege, Haus, Möbel, Requisiten */
const VW=256;let VH=448;
const PR={};
function prop(n){if(PR[n])return PR[n];const f=PROPS[n];return PR[n]=f()}
const PROPS={
tree:()=>bake(40,46,x=>{Rr(x,'#6b4428',17,28,6,16);Rr(x,'#5a3820',17,38,3,6);E(x,'#2f6b3a',20,18,16,14);E(x,'#3d8445',17,15,12,10);E(x,'#58a352',14,11,7,5.5);E(x,'#2f6b3a',30,24,7,6)},['#6b4428','#5a3820','#2f6b3a','#3d8445','#58a352'],x=>{[[10,10],[13,8],[24,12],[8,16],[18,7]].forEach(([a,b])=>dot(x,'#7cc26a',a,b));[[26,20],[12,24],[30,16]].forEach(([a,b])=>dot(x,'#e8556a',a,b))}),
treeN:()=>bake(40,46,x=>{Rr(x,'#3f2a1c',17,28,6,16);E(x,'#1d3a2a',20,18,16,14);E(x,'#284c36',17,15,12,10);E(x,'#36624a',14,11,7,5.5)},['#3f2a1c','#1d3a2a','#284c36','#36624a']),
treeA:()=>bake(40,46,x=>{Rr(x,'#5a3820',17,28,6,16);E(x,'#b4532a',20,18,16,14);E(x,'#d27a32',17,15,12,10);E(x,'#e8a648',14,11,7,5.5)},['#5a3820','#b4532a','#d27a32','#e8a648']),
pine:()=>bake(30,44,x=>{Rr(x,'#5a3820',13,36,4,7);Pg(x,'#2c5a48',[15,2,27,22,3,22]);Pg(x,'#2c5a48',[15,12,29,36,1,36]);Pg(x,'#f4f8fc',[15,2,21,12,9,12]);Pg(x,'#f4f8fc',[15,14,23,24,7,24]);Pg(x,'#dfe9f3',[3,22,10,22,7,19]);Pg(x,'#dfe9f3',[1,36,8,36,5,31])},['#5a3820','#2c5a48','#f4f8fc','#dfe9f3']),
bush:()=>bake(24,16,x=>{E(x,'#3d8445',8,9,7,6);E(x,'#3d8445',16,9,7,6);E(x,'#58a352',10,7,4,3)},['#3d8445','#58a352'],x=>{dot(x,'#f2c94c',6,6);dot(x,'#e8556a',16,8);dot(x,'#f6ead2',12,11)}),
sand:()=>bake(36,22,x=>{Rr(x,'#a8693a',1,4,34,16);Rr(x,'#e8d29a',3,6,30,12);E(x,'#d9bf80',12,12,6,3);Rr(x,'#c8462c',24,8,5,4);Pg(x,'#4f7fc0',[8,9,11,9,10,13,9,13])},['#a8693a','#e8d29a','#d9bf80','#c8462c','#4f7fc0']),
hurdle:()=>bake(30,18,x=>{Rr(x,'#f4f0e9',3,3,3,14);Rr(x,'#f4f0e9',24,3,3,14);Rr(x,'#c8462c',3,7,24,3);Rr(x,'#f4f0e9',9,7,4,3);Rr(x,'#f4f0e9',17,7,4,3)},['#f4f0e9','#c8462c']),
ktree:()=>bake(30,52,x=>{Rr(x,'#d9b27a',6,10,5,38);Rr(x,'#d9b27a',19,24,5,24);E(x,'#b08860',15,48,13,3);Rr(x,'#c9a6d8',1,8,16,5);Rr(x,'#c9a6d8',13,21,16,5);Rr(x,'#c9a6d8',2,36,26,5);E(x,'#c9a6d8',8,6,6,3)},['#d9b27a','#b08860','#c9a6d8'],x=>{for(let y=14;y<46;y+=3){dot(x,'#b08860',6,y,5,1)}for(let y=27;y<46;y+=3)dot(x,'#b08860',19,y,5,1);dot(x,'#8a6aa0',1,12,16,1);dot(x,'#8a6aa0',13,25,16,1);dot(x,'#8a6aa0',2,40,26,1);dot(x,'#e8b13a',25,27,2,3)}),
cbed:()=>bake(26,14,x=>{E(x,'#b5483a',13,8,12,5.5);E(x,'#f2c9a0',13,8,8.5,3.5)},['#b5483a','#f2c9a0'],x=>{dot(x,'#d26a5a',4,6,1,3)}),
dbed:()=>bake(36,20,x=>{Rr(x,'#3f6fa8',2,4,32,14);Rr(x,'#e8d29a',6,6,24,10);Rr(x,'#2d5788',2,15,32,3)},['#3f6fa8','#e8d29a','#2d5788'],x=>{for(let i=8;i<30;i+=6)dot(x,'#d4bc82',i,8,3,1)}),
dbed2:()=>bake(36,20,x=>{Rr(x,'#5f8a3a',2,4,32,14);Rr(x,'#f2e4c4',6,6,24,10);Rr(x,'#4a6e2c',2,15,32,3)},['#5f8a3a','#f2e4c4','#4a6e2c']),
bowl:()=>bake(14,8,x=>{E(x,'#4f7fc0',7,4.5,6,3);E(x,'#a07a52',7,3.4,4.2,1.4)},['#4f7fc0','#a07a52']),
bowlW:()=>bake(14,8,x=>{E(x,'#c8462c',7,4.5,6,3);E(x,'#8fd0f0',7,3.4,4.2,1.4)},['#c8462c','#8fd0f0']),
ball:()=>bake(8,8,x=>{E(x,'#e8556a',4,4,3.2,3.2)},['#e8556a'],x=>{dot(x,'#f6ead2',2,2);dot(x,'#f2c94c',3,5,3,1)}),
bone:()=>bake(14,8,x=>{Rr(x,'#f4f0e9',3,3,8,2);E(x,'#f4f0e9',2.5,2.6,1.8,1.8);E(x,'#f4f0e9',2.5,5.4,1.8,1.8);E(x,'#f4f0e9',11.5,2.6,1.8,1.8);E(x,'#f4f0e9',11.5,5.4,1.8,1.8)},['#f4f0e9']),
mouse:()=>bake(12,7,x=>{E(x,'#9aa0a8',5,4,3.5,2.2);St(x,'#e8939e',1,[8,4,10,2,11,5]);E(x,'#e8939e',3,2,1,1)},['#9aa0a8','#e8939e']),
plant:()=>bake(18,26,x=>{Rr(x,'#b5483a',4,17,10,8);Rr(x,'#8f3528',4,17,10,2);E(x,'#3d8445',9,10,6,7);E(x,'#58a352',6,8,3,4);E(x,'#58a352',12,12,3,4)},['#b5483a','#8f3528','#3d8445','#58a352']),
sack:()=>bake(18,22,x=>{E(x,'#d9b27a',9,13,7,8);Rr(x,'#a88550',6,3,6,4);E(x,'#c8a06a',7,13,3,6)},['#d9b27a','#a88550','#c8a06a'],x=>{dot(x,'#c8462c',6,12,6,3);dot(x,'#f6ead2',8,13,2,1)}),
hay:()=>bake(24,18,x=>{Rr(x,'#e8c45a',2,3,20,13);Rr(x,'#c99f2e',2,13,20,3)},['#e8c45a','#c99f2e'],x=>{for(let i=4;i<22;i+=3)dot(x,'#c99f2e',i,4,1,8);dot(x,'#8a5a34',2,8,20,1)}),
pumpkin:()=>bake(14,12,x=>{E(x,'#e07a2e',7,7,6,4.5);E(x,'#f0954a',5,6,2,3);Rr(x,'#4a6e2c',6,1,2,3)},['#e07a2e','#f0954a','#4a6e2c'],x=>{dot(x,'#b8561a',7,4,1,6)}),
corn:()=>bake(10,30,x=>{Rr(x,'#6e8a2c',4,4,2,25);Pg(x,'#8fae3a',[5,10,0,6,5,13]);Pg(x,'#8fae3a',[5,16,10,11,5,19]);Pg(x,'#8fae3a',[5,22,0,18,5,25]);E(x,'#e8c45a',7,13,1.6,3)},['#6e8a2c','#8fae3a','#e8c45a']),
scare:()=>bake(26,40,x=>{Rr(x,'#6b4428',12,10,3,30);Rr(x,'#6b4428',2,14,22,2);Rr(x,'#4f7fc0',7,13,12,12);Rr(x,'#4f7fc0',3,13,4,3);Rr(x,'#4f7fc0',19,13,4,3);E(x,'#e8d29a',13,8,4.5,4.5);Pg(x,'#8a5a34',[5,5,21,5,13,0]);Rr(x,'#8a5a34',4,4,18,2)},['#6b4428','#4f7fc0','#e8d29a','#8a5a34'],x=>{dot(x,DK,11,8);dot(x,DK,15,8);dot(x,'#c8462c',12,10,3,1);dot(x,'#e8c45a',5,16,2,1);dot(x,'#e8c45a',21,16,2,1)}),
lamp:()=>bake(10,34,x=>{Rr(x,'#3a3c44',4,8,2,25);Rr(x,'#3a3c44',2,31,6,2);Rr(x,'#3a3c44',1,1,8,8);Rr(x,'#f6d27a',2,2,6,6)},['#3a3c44','#f6d27a'],x=>{dot(x,'#fff6c2',3,3,2,2)}),
fire:()=>bake(18,16,x=>{Rr(x,'#6b4428',2,11,14,3);Rr(x,'#5a3820',4,9,10,3);E(x,'#e8732e',9,7,4,5);E(x,'#f6c84a',9,8,2.4,3)},['#6b4428','#5a3820','#e8732e','#f6c84a'],x=>{[[3,14],[13,14]].forEach(([a,b])=>dot(x,'#8b8f99',a,b,2,1))}),
rock:()=>bake(16,12,x=>{E(x,'#8b8f99',8,7,6.5,4.5);E(x,'#a9adb6',6,5.6,3.4,2)},['#8b8f99','#a9adb6']),
rockS:()=>bake(16,12,x=>{E(x,'#8b8f99',8,7,6.5,4.5);E(x,'#f4f8fc',7,4.6,5,2)},['#8b8f99','#f4f8fc']),
barrel:()=>bake(14,18,x=>{E(x,'#8a5a34',7,9,6,8);Rr(x,'#3a3c44',1,5,12,1.4);Rr(x,'#3a3c44',1,12,12,1.4);E(x,'#a8693a',7,3,5,1.6)},['#8a5a34','#3a3c44','#a8693a']),
mailbox:()=>bake(14,26,x=>{Rr(x,'#6b4428',6,12,3,14);Rr(x,'#e8b13a',2,4,11,9);E(x,'#e8b13a',7.5,4,5.5,2.4)},['#6b4428','#e8b13a'],x=>{dot(x,DK,4,7,7,1)}),
bench:()=>bake(34,18,x=>{Rr(x,'#8a5a34',2,2,30,4);Rr(x,'#a8693a',2,8,30,4);Rr(x,'#5a3820',4,12,3,6);Rr(x,'#5a3820',27,12,3,6)},['#8a5a34','#a8693a','#5a3820']),
flowers:()=>bake(30,10,x=>{Rr(x,'#6b4428',1,4,28,5);E(x,'#3d8445',8,4,7,3);E(x,'#3d8445',21,4,7,3)},['#6b4428','#3d8445'],x=>{[[4,2,'#e8556a'],[8,1,'#f2c94c'],[12,3,'#f6ead2'],[17,2,'#c9a6d8'],[21,1,'#e8556a'],[25,3,'#f2c94c']].forEach(([a,b,c])=>{dot(x,c,a,b,2,2)})})};

function grassFill(x,X,Y,W,H,r,P){Rr(x,P[0],X,Y,W,H);for(let i=0;i<W*H/14;i++){const a=X+r()*W|0,b=Y+r()*H|0;dot(x,P[1],a,b,1,2)}for(let i=0;i<W*H/60;i++){const a=X+r()*W|0,b=Y+r()*H|0;dot(x,P[2],a,b);dot(x,P[1],a-1,b+1);dot(x,P[1],a+1,b+1)}for(let i=0;i<W*H/40;i++){const a=X+r()*W|0,b=Y+r()*H|0;dot(x,P[3],a,b)}}
const GDAY=['#78b450','#64a044','#5a9440','#93c968'];
function flowersRnd(x,r,X,Y,W,H,n){for(let i=0;i<n;i++){const a=X+r()*W|0,b=Y+r()*H|0,c=['#f6ead2','#f2c94c','#e8939e','#c9a6d8'][i%4];dot(x,c,a,b-1);dot(x,c,a-1,b);dot(x,c,a+1,b);dot(x,c,a,b+1);dot(x,'#e8b13a',a,b)}}
function cobble(x,r,X,Y,W,H){Rr(x,'#a8977c',X,Y,W,H);for(let j=Y;j<Y+H;j+=5){const off=((j-Y)/5)%2?3:0;for(let i=X-off;i<X+W;i+=7){const w=6,a=Math.max(X,i),b=Math.min(X+W,i+w);if(b-a<2)continue;Rr(x,r()<.5?'#cdbd9e':'#c2b190',a,j,b-a,4);dot(x,'#ddd0b4',a,j,b-a,1)}}}
function picket(x,X0,X1,Y){for(let X=X0;X<X1;X++){dot(x,'#d8d2c8',X,Y+3);dot(x,'#d8d2c8',X,Y+8)}for(let X=X0;X<X1;X+=5){Rr(x,'#f4f0e9',X,Y,3,11);dot(x,'#d8d2c8',X+2,Y+1,1,10);dot(x,'#f4f0e9',X+1,Y-1)}}
function woodFence(x,X0,Y0,X1,Y1,gap){const c='#8a5a34',h='#b98250';for(const Y of[Y0,Y1]){for(let X=X0;X<X1;X++){if(gap&&Y===Y1&&X>gap[0]&&X<gap[1])continue;dot(x,h,X,Y+2);dot(x,c,X,Y+3);dot(x,h,X,Y+5);dot(x,c,X,Y+6)}}for(const X of[X0,X1-2]){Rr(x,h,X,Y0+2,1,Y1-Y0+2);Rr(x,c,X+1,Y0+2,1,Y1-Y0+2)}for(let X=X0;X<=X1-3;X+=8)for(const Y of[Y0,Y1]){if(gap&&Y===Y1&&X>gap[0]-3&&X<gap[1])continue;Rr(x,'#5e3a20',X,Y,3,8);dot(x,h,X,Y,3,1)}}
function dashed(x,X,Y,W,H){for(let i=X;i<X+W;i+=4){dot(x,'#f6ead2',i,Y,2,1);dot(x,'#f6ead2',i,Y+H-1,2,1)}for(let j=Y;j<Y+H;j+=4){dot(x,'#f6ead2',X,j,1,2);dot(x,'#f6ead2',X+W-1,j,1,2)}}
function signPost(x,X,Y,locked){Rr(x,'#5e3a20',X+7,Y+9,3,9);Rr(x,'#a8693a',X,Y,17,10);Rr(x,'#7a4a26',X,Y+9,17,1);dot(x,'#c98a52',X,Y,17,1);if(locked){Rr(x,'#8b8f99',X+6,Y+4,5,4);dot(x,'#3a3c44',X+8,Y+5,1,2);dot(x,'#8b8f99',X+7,Y+2,1,2);dot(x,'#8b8f99',X+9,Y+2,1,2)}else{Rr(x,'#f6ead2',X+7,Y+2,3,6);Rr(x,'#f6ead2',X+5,Y+4,7,2)}}
function pawSign(x,X,Y){dot(x,'#6e4022',X,Y,1,1)}

/* ---------- Haupthaus von außen ---------- */
function houseExt(x,X,Y){const W=144,RH=50,WH=54,TOP=Y+RH;
// Dach
for(let i=0;i<RH;i++){const ins=Math.round((RH-i)/RH*24),a=X-6+ins,b=X+W+6-ins;const row=Math.floor(i/6);Rr(x,row%2?'#b5483a':'#c2513f',a,Y+i,b-a,1);if(i%6===5)Rr(x,'#8f3528',a,Y+i,b-a,1);if(i%6===0)Rr(x,'#d46a52',a,Y+i,b-a,1);if(i%6>0&&i%6<5)for(let k=a+((row%2)?4:0);k<b;k+=8)dot(x,'#9a3c2e',k,Y+i)}
Rr(x,'#7a2c22',X+18,Y,W-36,2);Rr(x,'#5a2018',X-6,TOP-2,W+12,2);
// Gauben
for(const gx of[X+28,X+W-48]){Rr(x,'#f2e4c4',gx,Y+16,20,16);Rr(x,'#6e4022',gx,Y+16,20,2);Rr(x,'#6e4022',gx,Y+16,2,16);Rr(x,'#6e4022',gx+18,Y+16,2,16);for(let i=0;i<7;i++)Rr(x,'#8f3528',gx-2+i,Y+15-i,24-2*i,1);Rr(x,'#8fc8e8',gx+5,Y+20,10,9);Rr(x,'#f4f0e9',gx+4,Y+19,12,1);Rr(x,'#f4f0e9',gx+9,Y+20,1,9);dot(x,'#d4eef8',gx+6,Y+21,2,2)}
// Schornstein
Rr(x,'#9c4a3a',X+W-34,Y-10,14,22);for(let j=0;j<22;j+=4)for(let i=(j/4)%2?0:3;i<14;i+=6)dot(x,'#7a3428',X+W-34+i,Y-10+j,1,3);Rr(x,'#6e6b68',X+W-36,Y-12,18,3);
// Wand mit Fachwerk
Rr(x,'#f2e4c4',X,TOP,W,WH);for(let i=0;i<180;i++)dot(x,'#e6d4ae',X+(i*37%W),TOP+(i*13%WH));
const B='#6e4022',BH='#8a5a34';const vb=[0,24,48,92,116,W-4];Rr(x,B,X,TOP,W,4);Rr(x,BH,X,TOP,W,1);Rr(x,B,X,TOP+25,48,3);Rr(x,B,X+96,TOP+25,48,3);vb.forEach(v=>{Rr(x,B,X+v,TOP,4,WH);Rr(x,BH,X+v,TOP,1,WH)});
const diag=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const a=Math.round(x0+(x1-x0)*i/n),b=Math.round(y0+(y1-y0)*i/n);Rr(x,B,a,b,3,1)}};diag(X+4,TOP+4,X+23,TOP+25);diag(X+W-23,TOP+4,X+W-4,TOP+25);diag(X+120,TOP+28,X+W-6,TOP+WH-6);diag(X+4,TOP+WH-6,X+22,TOP+28);
// Fenster
for(const wx of[X+28,X+66,X+W-80+14,X+W-44]){if(wx>X+56&&wx<X+88)continue;Rr(x,'#f4f0e9',wx-2,TOP+6,18,18);Rr(x,'#8fc8e8',wx,TOP+8,14,14);Rr(x,'#f4f0e9',wx+6,TOP+8,2,14);Rr(x,'#f4f0e9',wx,TOP+14,14,2);dot(x,'#d4eef8',wx+1,TOP+9,3,2);Rr(x,'#e8c26a',wx,TOP+8,3,14);Rr(x,'#e8c26a',wx+11,TOP+8,3,14);Rr(x,'#8a5a34',wx-3,TOP+24,20,4);[[0,'#e8556a'],[4,'#f2c94c'],[8,'#e8556a'],[12,'#c9a6d8']].forEach(([o,c])=>{dot(x,'#3d8445',wx-1+o,TOP+23,3,1);dot(x,c,wx+o,TOP+22,2,1)})}
// Tür
const dx=X+W/2-15,dy=TOP+16;Rr(x,'#5a3820',dx-3,dy-3,36,WH-13);for(let i=0;i<5;i++)Rr(x,'#5a3820',dx+i*2-3,dy-4-Math.round(Math.sqrt(25-(i-5)**2)),36-i*4,1);Rr(x,'#8a5a34',dx,dy,30,WH-16);Rr(x,'#5a3820',dx+14,dy,2,WH-16);for(let i=0;i<30;i+=5)dot(x,'#7a4a26',dx+i,dy,1,WH-16);dot(x,'#f2c94c',dx+11,dy+18,2,2);dot(x,'#f2c94c',dx+17,dy+18,2,2);Rr(x,'#a8693a',dx+3,dy+4,8,8);Rr(x,'#a8693a',dx+19,dy+4,8,8);dot(x,'#8fc8e8',dx+5,dy+6,4,4);dot(x,'#8fc8e8',dx+21,dy+6,4,4);
// Laternen
for(const lx of[dx-10,dx+36]){Rr(x,'#3a3c44',lx,dy+4,6,9);Rr(x,'#f6d27a',lx+1,dy+5,4,6);dot(x,'#3a3c44',lx+2,dy+2,2,2)}
// Schild
Rr(x,'#6e4022',X+W/2-24,TOP+3,48,11);Rr(x,'#c98a52',X+W/2-23,TOP+4,46,9);ptxt(x,'TIERHEIM',X+W/2-16,TOP+6,'#4a2a14');
// Sockel, Stufen
Rr(x,'#8b8f99',X,TOP+WH-5,W,5);for(let i=0;i<W;i+=8)dot(x,'#6d727b',X+i,TOP+WH-5,1,5);dot(x,'#b8bcc4',X,TOP+WH-5,W,1);Rr(x,'#a9adb6',dx-6,TOP+WH,42,4);Rr(x,'#8b8f99',dx-6,TOP+WH+3,42,1);Rr(x,'#a9adb6',dx-10,TOP+WH+4,50,4);Rr(x,'#8b8f99',dx-10,TOP+WH+7,50,1)}

/* ---------- Innenräume ---------- */
function wallP(x,X,Y,W,H,base,str,dots){Rr(x,base,X,Y,W,H);if(str)for(let i=X+2;i<X+W;i+=8)Rr(x,str,i,Y,3,H-10);if(dots)for(let j=Y+3;j<Y+H-12;j+=6)for(let i=X+((j-Y)/6%2?5:2);i<X+W;i+=8)dot(x,dots,i,j,2,2);Rr(x,'#a8693a',X,Y+H-10,W,8);Rr(x,'#c98a52',X,Y+H-10,W,1);for(let i=X+4;i<X+W;i+=10)dot(x,'#8a5a34',i,Y+H-9,1,7);Rr(x,'#5a3820',X,Y+H-2,W,2)}
function floorP(x,r,X,Y,W,H,t){if(t==='tile'){for(let j=Y;j<Y+H;j+=10)for(let i=X;i<X+W;i+=10){Rr(x,((i-X)/10+(j-Y)/10)%2?'#e9e2d4':'#d8cfbd',i,j,Math.min(10,X+W-i),Math.min(10,Y+H-j))}return}const P=t==='dark'?['#9a6a42','#8a5e3a','#a8774c','#7a5232']:['#c99a62','#b98a54','#d6a870','#a87a48'];for(let j=Y;j<Y+H;j+=6){let i=X-((j/6)%3)*9;while(i<X+W){const w=18+(r()*14|0),a=Math.max(X,i),b=Math.min(X+W,i+w);Rr(x,P[r()*3|0],a,j,b-a,Math.min(6,Y+H-j));dot(x,P[3],a,j,1,Math.min(6,Y+H-j));i+=w}Rr(x,P[3],X,j+5,W,1)}}
function rug(x,cx,cy,rx,ry,c1,c2){for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/ry)**2));Rr(x,Math.abs(j)>ry-3||Math.abs(j)<2?c2:c1,cx-w,cy+j,2*w,1)}}
function windowW(x,X,Y,W,H){Rr(x,'#f4f0e9',X-2,Y-2,W+4,H+4);Rr(x,'#9fd0ea',X,Y,W,H);Rr(x,'#c8e6f4',X,Y,W,H/2|0);Rr(x,'#f4f0e9',X+W/2-1,Y,2,H);dot(x,'#78b450',X,Y+H-4,W,4);dot(x,'#e9f6fc',X+2,Y+2,3,2);Rr(x,'#d9b27a',X-4,Y+H+2,W+8,3)}
function shelf(x,X,Y,W){Rr(x,'#8a5a34',X,Y,W,3);Rr(x,'#6e4022',X,Y+3,W,1)}
function doorW(x,X,Y){Rr(x,'#5a3820',X-2,Y-2,24,28);Rr(x,'#8a5a34',X,Y,20,26);dot(x,'#7a4a26',X+6,Y,1,26);dot(x,'#7a4a26',X+13,Y,1,26);dot(x,'#f2c94c',X+16,Y+13,2,2)}
