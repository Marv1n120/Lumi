'use strict';
/* Grafik: Formen zeichnen, dann auf Pixel einrasten (feste Farben, Umriss) */
const OL='#2a1d15',DK='#1b1611',PINK='#e8939e';
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function hx(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function bake(w,h,fn,pal,det,ol){if(ol===undefined)ol=OL;const c=cv(w,h),x=c.getContext('2d');fn(x);const im=x.getImageData(0,0,w,h),d=im.data,P=pal.map(hx);
for(let i=0;i<d.length;i+=4){if(d[i+3]<120){d[i+3]=0;continue}let b=0,bd=1e9;for(let j=0;j<P.length;j++){const q=P[j],e=(d[i]-q[0])**2+(d[i+1]-q[1])**2+(d[i+2]-q[2])**2;if(e<bd){bd=e;b=j}}d[i]=P[b][0];d[i+1]=P[b][1];d[i+2]=P[b][2];d[i+3]=255}
if(ol){const o=hx(ol),s=new Uint8ClampedArray(d);for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=(y*w+X)*4;if(s[i+3])continue;if((X>0&&s[i-1])||(X<w-1&&s[i+7])||(y>0&&s[i-w*4+3])||(y<h-1&&s[i+w*4+3])){d[i]=o[0];d[i+1]=o[1];d[i+2]=o[2];d[i+3]=255}}}
x.setTransform(1,0,0,1,0,0);x.putImageData(im,0,0);if(det)det(x);return c}
function E(x,c,cx,cy,rx,ry,r){x.fillStyle=c;x.beginPath();x.ellipse(cx,cy,rx,ry,r||0,0,Math.PI*2);x.fill()}
function Rr(x,c,X,Y,w,h){x.fillStyle=c;x.fillRect(X,Y,w,h)}
function Pg(x,c,p){x.fillStyle=c;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill()}
function St(x,c,w,p){x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(p[0],p[1]);if(p.length===6)x.quadraticCurveTo(p[2],p[3],p[4],p[5]);else if(p.length===8)x.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7]);else x.lineTo(p[2],p[3]);x.stroke()}
function dot(x,c,X,Y,w,h){x.fillStyle=c;x.fillRect(X,Y,w||1,h||1)}
function flipC(c){const o=cv(c.width,c.height),x=o.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return o}

/* ---------- Felle ---------- */
const COATS={
cat:{
rot:{n:'Rot getigert',r:'g',b:'#e3893f',s:'#b8612a',l:'#f6e2c4',d:'#9c4a1c',pt:'tabby'},
grau:{n:'Grau getigert',r:'g',b:'#a2a8b0',s:'#767c86',l:'#ecebe6',d:'#575c66',pt:'tabby'},
schwarz:{n:'Schwarz',r:'g',b:'#3d3743',s:'#2a252f',l:'#5a5262',d:'#2a252f',pt:'solid',eye:'#e8c23a'},
smoking:{n:'Smoking',r:'s',b:'#38323e',s:'#26212b',l:'#f3efe8',d:'#26212b',pt:'tux',eye:'#9fd05a'},
glueck:{n:'Glückskatze',r:'s',b:'#f4f0e9',s:'#d8d2c8',l:'#ffffff',d:'#2f2a33',o:'#e3893f',pt:'calico'},
siam:{n:'Siam',r:'e',b:'#efe2c8',s:'#d6c4a2',l:'#f8f0e0',d:'#5a3e2e',pt:'point',eye:'#5aa8f0'},
gold:{n:'Goldglanz',r:'l',b:'#f2c14e',s:'#c8902a',l:'#fff1c2',d:'#b06e14',pt:'tabby',eye:'#3aa8e0'}},
dog:{
misch:{n:'Mischling',r:'g',b:'#a8703f',s:'#7d4f2a',l:'#ecd2aa',e:'#6b4223'},
labi:{n:'Labrador',r:'g',b:'#e2b97c',s:'#b98d52',l:'#f6e3c0',e:'#c4965a'},
schwarz:{n:'Schwarzer Labrador',r:'g',b:'#3a3438',s:'#262125',l:'#5a4e54',e:'#262125'},
dackel:{n:'Dackel',r:'s',b:'#8e4b25',s:'#66341a',l:'#c88a5a',e:'#5a2c16',br:'long'},
dalmi:{n:'Dalmatiner',r:'s',b:'#f4f0e9',s:'#d4cec4',l:'#ffffff',e:'#2a2528',pt:'spots'},
husky:{n:'Husky',r:'e',b:'#7d8590',s:'#5a616b',l:'#f1eee8',e:'#5a616b',pt:'husky',eye:'#5aa8f0'},
schnee:{n:'Schneewolf',r:'l',b:'#e6ebf2',s:'#b8c2d0',l:'#ffffff',e:'#b8c2d0',pt:'husky',eye:'#5aa8f0'}},
rab:{
weiss:{n:'Weiß',r:'g',b:'#f3efe6',s:'#d7cfc0',l:'#ffffff'},
braun:{n:'Wildfarben',r:'g',b:'#a87b55',s:'#7d5a3c',l:'#e9d6bf'},
schecke:{n:'Schecke',r:'s',b:'#f3efe6',s:'#d7cfc0',l:'#ffffff',o:'#7d5a3c'},
loewe:{n:'Löwenkopf',r:'e',b:'#d9a86a',s:'#b0814a',l:'#f4dfb8',mane:1},
mond:{n:'Mondhase',r:'l',b:'#bcc8e2',s:'#8e9cc0',l:'#eef2fb',eye:'#3a6ad0'}},
hed:{
wald:{n:'Waldigel',r:'g',b:'#5e4128',s:'#a07a52',l:'#e8c9a0'},
hell:{n:'Weißbauch',r:'s',b:'#7a6a5a',s:'#c9b8a2',l:'#f4ead8'},
albino:{n:'Albino',r:'e',b:'#e6d8cc',s:'#fff6ee',l:'#f8e6e0',eye:'#c8465a'}},
owl:{
braun:{n:'Waldkauz',r:'s',b:'#8a6440',s:'#6b4a2c',l:'#ecdcb6',f:'#d9c29a'},
schnee:{n:'Schneeeule',r:'e',b:'#eef0f2',s:'#c9ccd2',l:'#ffffff',f:'#f7f7f7',spots:1},
stern:{n:'Sternenkauz',r:'l',b:'#2f3a6b',s:'#222a52',l:'#8aa0d8',f:'#b8c6ee',stars:1}}};
const SPN={cat:'Katze',dog:'Hund',rab:'Hase',hed:'Igel',owl:'Eule'};
const RN={g:'Gewöhnlich',s:'Selten',e:'Episch',l:'Legendär'};

/* ---------- Tiere ---------- */
function catS(c,pose,collar){const B=c.pt==='point'?c.d:c.b,BS=c.pt==='point'?c.d:c.s;const eye=c.eye||'#8cc850';const pal=[c.b,c.s,c.l,c.d,c.o||c.b,PINK];
if(pose==='sleep')return bake(26,22,x=>{St(x,B,2.4,[6,18.5,1.6,19.4,3,14.6]);E(x,c.b,11.5,16,7.6,3.7);E(x,c.l,12,18.2,5,1.2);if(c.pt==='calico'){E(x,c.o,9,15,3,2.2);E(x,c.d,13.6,14.2,2,1.6)}Rr(x,c.pt==='tux'?c.l:B,17.6,17.4,6,2.4);E(x,c.b,19.6,12.4,4.3,3.8);if(c.pt==='calico')E(x,c.o,19,10.6,2.2,1.6);Pg(x,B,[16.4,10.8,16.9,6.2,19.3,9]);Pg(x,B,[20.2,8.8,22.6,6,23.2,10.6]);E(x,c.pt==='point'?c.d:c.l,21.9,14,1.9,1.3);if(c.pt==='point')E(x,c.d,21,12.8,2.6,2.1)},pal,x=>{dot(x,DK,20,12,2,1);dot(x,PINK,23,13);dot(x,PINK,17,8);if(c.pt==='tabby'){[9,12,15].forEach(X=>dot(x,c.d,X,13,1,2));dot(x,c.d,19,9);dot(x,c.d,20,9)}if(collar){dot(x,'#c8462c',16,13,1,3);dot(x,'#f2c94c',16,16)}});
if(pose==='sit'||pose==='swipe')return bake(26,22,x=>{St(x,B,2.5,[9,20,15,22,20,19.5]);E(x,c.b,12,15,5.2,5.3);E(x,c.s,9.6,16.4,2.8,3.8);E(x,c.l,13.4,15.6,2.4,3.8);if(c.pt==='calico'){E(x,c.o,10,13,2.6,2.4);E(x,c.d,15,17,1.6,1.6)}E(x,c.pt==='point'?c.b:c.b,13,8,4.6,4);if(c.pt==='point')E(x,c.d,13,9.4,2.8,2.4);if(c.pt==='calico')E(x,c.o,11,6.5,2.2,1.8);Pg(x,B,[9,6.8,9.4,2,12.2,4.6]);Pg(x,B,[13.8,4.6,16.6,2,17,6.8]);Rr(x,c.pt==='tux'?c.l:B,11,17.2,2,3.3);Rr(x,pose==='swipe'?c.b:(c.pt==='tux'?c.l:B),14,pose==='swipe'?8:17.2,2,pose==='swipe'?4:3.3);if(c.pt==='tux')E(x,c.l,13,10.4,2,1.3)},pal,x=>{dot(x,eye,11,7);dot(x,DK,11,8);dot(x,eye,15,7);dot(x,DK,15,8);dot(x,PINK,13,9);dot(x,PINK,10,4);dot(x,PINK,16,4);if(c.pt==='tabby'){dot(x,c.d,12,5);dot(x,c.d,14,5);dot(x,c.d,13,4);dot(x,c.d,8,14,2,1);dot(x,c.d,8,16,2,1)}if(collar){dot(x,'#c8462c',10,12,6,1);dot(x,'#f2c94c',13,13)}});
const w=pose==='walk1'?1:0,po=pose==='pounce';
return bake(26,22,x=>{if(po){x.translate(13,13);x.rotate(-.25);x.translate(-13,-13)}
St(x,B,2.4,w?[7.5,12,2,10.5,4,4.4]:[7.5,12,2.6,11.6,3.2,4]);
const far=w?[6.6,14.6]:[8.6,16.6],near=w?[8.4,16.4]:[6,14];
far.forEach(X=>Rr(x,BS,X,14.5,2,5.5));near.forEach(X=>Rr(x,c.pt==='tux'?c.l:B,X,14.5,2,5.5));if(c.pt!=='tux')near.forEach(X=>Rr(x,B,X,14.5,2,4));
E(x,c.b,12,13,7.6,4.1);E(x,c.l,12.4,15.3,5,1.4);if(c.pt==='tux')E(x,c.l,17.6,13.2,2.3,2.8);if(c.pt==='calico'){E(x,c.o,9,12,3,2.3);E(x,c.d,14.6,11.4,2.2,1.8)}
E(x,c.b,19.6,9,4.3,3.8);if(c.pt==='calico')E(x,c.o,19,7.2,2.2,1.6);
Pg(x,B,[16.4,7.4,16.9,2.6,19.3,5.6]);Pg(x,B,[20.2,5.4,22.6,2.6,23.2,7.2]);
E(x,c.pt==='point'?c.d:c.l,21.9,10.6,1.9,1.3);if(c.pt==='point')E(x,c.d,21,9.4,2.6,2.1)},pal,x=>{dot(x,eye,20,8);dot(x,DK,21,8);dot(x,PINK,23,10);dot(x,PINK,17,5);if(c.pt==='tabby'){[9,12,15].forEach(X=>dot(x,c.d,X,po?10:9,1,2));dot(x,c.d,19,6);dot(x,c.d,20,5)}if(collar){dot(x,'#c8462c',16,10,1,3);dot(x,'#f2c94c',16,13)}})}

function dogS(c,pose,collar){const L=c.br==='long',hk=c.pt==='husky',pal=[c.b,c.s,c.l,c.e,PINK,'#7a2a2a'],eye=c.eye||DK;
if(pose==='sleep')return bake(30,24,x=>{St(x,c.b,2.4,[6,19.4,2.4,20.6,2.6,16.6]);E(x,c.b,13,18,9,4);E(x,c.l,13,20.6,6,1.1);if(hk)E(x,c.s,13,15.6,7,1.4);Rr(x,c.b,18.5,19.6,9,2.4);E(x,c.b,22,15.2,4,3.6);E(x,hk?c.l:c.b,25.6,16.6,2.6,1.7);if(hk){E(x,c.l,23.4,16.2,2.4,1.7);Pg(x,c.b,[19.4,13.4,20.4,9,22.4,12.4]);Pg(x,c.b,[22.6,12.2,24.4,9.2,25,13.4])}else E(x,c.e,20.2,15.8,1.6,3.1,.25)},pal,x=>{dot(x,DK,22,14,2,1);dot(x,DK,28,16);dot(x,c.l,26,20,2,1);if(c.pt==='spots'){[[9,16],[13,15],[16,18],[11,19],[7,18]].forEach(([a,b])=>dot(x,c.e,a,b,2,1))}if(collar){dot(x,'#c8462c',18,15,1,3);dot(x,'#f2c94c',18,18)}});
if(pose==='sit'||pose==='bark')return bake(30,24,x=>{St(x,c.b,2.6,[8.5,21.5,5,22,3.6,18.5]);E(x,c.b,14,16.5,6.2,5.6);E(x,c.l,14,16.8,3,4.2);E(x,c.b,14,8.4,4.7,4.2);E(x,c.l,14,10.6,2.7,2);if(hk){E(x,c.l,14,9.6,3.4,2.4);Pg(x,c.b,[9.6,6,10.4,1.6,12.6,4.8]);Pg(x,c.b,[15.4,4.8,17.6,1.6,18.4,6])}else{E(x,c.e,9.6,9,1.7,3.3,.3);E(x,c.e,18.4,9,1.7,3.3,-.3)}Rr(x,c.b,11,18,2.4,5);Rr(x,c.b,14.6,18,2.4,5)},pal,x=>{dot(x,eye,12,7);dot(x,eye,16,7);dot(x,DK,13,9,2,1);if(pose==='bark'){dot(x,'#7a2a2a',13,11,2,1);dot(x,PINK,13,12,2,1)}else dot(x,c.s,14,11);if(c.pt==='spots'){[[11,15],[16,17],[13,19],[17,14]].forEach(([a,b])=>dot(x,c.e,a,b))}if(hk&&c.eye)dot(x,DK,13,9,2,1);if(collar){dot(x,'#c8462c',11,12,7,1);dot(x,'#f2c94c',14,13)}});
const w=pose==='walk1'?1:0,cy=L?15:12.5,lh=L?4:6.5,rx=L?10:8.5,ox=L?-1:0;
return bake(30,24,x=>{St(x,c.b,2.4,w?[6+ox,cy-1,2,cy-3,3,cy-8]:[6+ox,cy-1,1.6,cy-4,4,cy-8]);
const far=w?[7.6+ox,17.6+(L?3:0)]:[9.6+ox,19.6+(L?3:0)],near=w?[9.4+ox,19.4+(L?3:0)]:[7+ox,17+(L?3:0)];
far.forEach(X=>Rr(x,c.s,X,22-lh,2.4,lh));near.forEach(X=>Rr(x,c.b,X,22-lh,2.4,lh));
E(x,c.b,13+ox+(L?1:0),cy,rx,4.4);E(x,c.l,13+(L?1:0),cy+2.6,rx*.6,1.3);if(hk)E(x,c.s,13,cy-2.4,rx*.8,1.6);
const hxp=L?23.5:21.5;E(x,c.b,hxp,cy-4.6,4,3.6);E(x,hk?c.l:c.b,hxp+3.5,cy-3.4,2.5,1.7);if(hk){E(x,c.l,hxp+1.4,cy-3.6,2.4,1.8);Pg(x,c.b,[hxp-2.6,cy-6.6,hxp-1.6,cy-11,hxp+.4,cy-7.6])}else E(x,c.e,hxp-1.6,cy-3.6,1.6,3.1,.25)},pal,x=>{const hxp=L?23.5:21.5;dot(x,eye,Math.round(hxp+.5),Math.round(cy-6));dot(x,DK,Math.round(hxp+5.4),Math.round(cy-4.4));if(c.pt==='spots'){[[9,10],[13,9],[16,12],[11,13],[18,10],[7,12]].forEach(([a,b])=>dot(x,c.e,a,b,b%2?2:1,1))}if(collar){dot(x,'#c8462c',Math.round(hxp-3),Math.round(cy-4),1,3);dot(x,'#f2c94c',Math.round(hxp-3),Math.round(cy-1))}})}

function rabS(c,pose,collar){const pal=[c.b,c.s,c.l,c.o||c.b,PINK],eye=c.eye||DK;
if(pose==='sleep')return bake(24,22,x=>{E(x,c.l,4,14.6,2.2,2.1);E(x,c.b,10,15.6,6.6,4.6);E(x,c.s,8,18,3.6,2.4);if(c.o){E(x,c.o,8,13.6,3,2.4)}if(c.mane)E(x,c.l,13.6,12.6,4.6,4.2);E(x,c.b,15.6,11.4,3.9,3.4);E(x,c.b,11.6,9,1.5,4.3,-1.05);E(x,c.b,12.6,7.8,1.5,4.3,-.8);E(x,c.l,14.6,19.4,2,1.1)},pal,x=>{dot(x,DK,16,11,2,1);dot(x,PINK,19,12);dot(x,PINK,10,8,3,1)});
const hop=pose==='hop'||pose==='walk1';
return bake(24,22,x=>{if(hop){x.translate(12,13);x.rotate(-.2);x.translate(-12,-13)}E(x,c.l,4,14,2.2,2.1);E(x,c.b,10,15,6.6,5);E(x,c.s,8,17.4,3.6,2.8);if(c.o){E(x,c.o,8,13,3,2.4);E(x,c.o,16,8,1.8,1.6)}if(c.mane)E(x,c.l,13.6,11.6,4.6,4.2);E(x,c.b,15.6,10,3.9,3.4);E(x,c.b,14,4.6,1.5,4.3,-.15);E(x,c.b,16.8,4.9,1.5,4.3,.22);E(x,c.l,14.6,19.2,2,1.1);E(x,c.l,6,19.6,3,1.1)},pal,x=>{dot(x,eye,17,9);dot(x,PINK,19,10);dot(x,PINK,14,2,1,4);dot(x,PINK,17,3,1,3);if(collar){dot(x,'#c8462c',13,13,1,2)}})}

function hedS(c,pose){const pal=[c.b,c.s,c.l,DK];
return bake(24,18,x=>{const pts=[];const N=15;for(let i=0;i<=N;i++){const a=Math.PI+i/N*Math.PI,r=i%2?1:1.28;pts.push(10+Math.cos(a)*8*r,11.4+Math.sin(a)*6*r)}pts.push(17,12.5,3,13.6);Pg(x,c.b,pts);E(x,c.b,10,11.6,8,4.4);{E(x,c.l,16.6,12,3.8,2.7);Pg(x,c.l,[18,10.2,21.6,12.6,18,13.8]);E(x,c.l,10,15,6,1.5);Rr(x,c.b,7,15,2,1.6);Rr(x,c.b,13,15,2,1.6)}},pal,x=>{[[5,7],[8,5],[11,5],[14,7],[4,10],[7,8],[10,8],[13,10],[6,12],[9,11],[12,12]].forEach(([a,b])=>dot(x,c.s,a,b));if(pose==='ball')dot(x,DK,16,11,2,1);else dot(x,c.eye||DK,17,11);dot(x,DK,21,12)})}

function owlS(c,pose){const pal=[c.b,c.s,c.l,c.f,'#e8b13a','#f2c23a','#e08a2a'];
if(pose==='fly')return bake(32,22,x=>{E(x,c.s,7,9,7,2.6,-.35);E(x,c.s,25,9,7,2.6,.35);E(x,c.b,16,12,5.6,6.4);E(x,c.l,16,14,3.4,4);E(x,c.f,13.6,8.4,2.6,2.4);E(x,c.f,18.4,8.4,2.6,2.4)},pal,x=>{dot(x,'#f2c23a',12,7,2,2);dot(x,DK,13,8);dot(x,'#f2c23a',18,7,2,2);dot(x,DK,18,8);dot(x,'#e08a2a',15,10,2,1)});
return bake(20,24,x=>{E(x,c.s,4.6,14,2.6,6);E(x,c.s,15.4,14,2.6,6);E(x,c.b,10,13.6,6.5,7.6);E(x,c.l,10,16.4,4,4.4);E(x,c.f,7.4,9,2.8,2.6);E(x,c.f,12.6,9,2.8,2.6);Pg(x,c.b,[4.4,6.4,4.6,1.8,7.6,4.6]);Pg(x,c.b,[12.4,4.6,15.4,1.8,15.6,6.4]);Rr(x,'#e8b13a',7,20.6,2,1.6);Rr(x,'#e8b13a',11,20.6,2,1.6)},pal,x=>{if(pose==='sleep'){dot(x,DK,6,9,3,1);dot(x,DK,11,9,3,1)}else{dot(x,'#f2c23a',6,8,2,2);dot(x,DK,7,9);dot(x,'#f2c23a',12,8,2,2);dot(x,DK,12,9)}dot(x,'#e08a2a',9,10,2,1);dot(x,'#e08a2a',10,11);[[8,15],[11,15],[9,17],[12,17],[8,19]].forEach(([a,b])=>dot(x,c.spots?'#3a3a40':c.s,a,b));if(c.stars)[[5,12],[14,13],[6,17],[15,18],[10,5]].forEach(([a,b])=>dot(x,'#fff6c2',a,b))})}

const AC={};
function aSpr(sp,coat,pose,flip,collar){const k=[sp,coat,pose,flip?1:0,collar?1:0].join();if(AC[k])return AC[k];let s;const c=COATS[sp][coat];
if(flip){s=flipC(aSpr(sp,coat,pose,0,collar))}
else if(sp==='cat')s=catS(c,pose,collar);else if(sp==='dog')s=dogS(c,pose,collar);else if(sp==='rab')s=rabS(c,pose,collar);else if(sp==='hed')s=hedS(c,pose);else s=owlS(c,pose);
return AC[k]=s}
const PC={};
function portrait(sp,coat,collar,pose){const k=sp+coat+(collar?1:0)+(pose||'');if(PC[k])return PC[k];const s=aSpr(sp,coat,pose||(sp==='rab'||sp==='hed'?'walk0':'sit'),0,collar);const c=cv(s.width*4,s.height*4),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(s,0,0,c.width,c.height);return PC[k]=c.toDataURL()}

/* ---------- Gegner ---------- */
const EC={};
function racFn(x,w){const g='#8a8790',s='#64626a',l='#dcd8d0',k='#1f1b1d';const n=12;for(let i=n;i>=0;i--){const t=i/n,X=(1-t)**2*8+2*(1-t)*t*2.6+t*t*2.4,Y=(1-t)**2*11.5+2*(1-t)*t*12.5+t*t*(w?5.6:6.4);E(x,(i>>1)%2?k:g,X,Y,2.3,2.3)}
const far=w?[7,15]:[9,17],near=w?[9,17]:[7,15];far.forEach(X=>Rr(x,k,X,14,2,4.4));near.forEach(X=>Rr(x,s,X,14,2,4.4));near.forEach(X=>Rr(x,k,X,16.6,2,1.8));
E(x,g,13,12,7.6,4.3);E(x,s,13,9.9,6,1.6);E(x,l,13.4,14.4,4.6,1.2);E(x,g,21,9.6,4.2,3.6);Pg(x,g,[18,7.6,18.5,3.4,20.7,6]);Pg(x,g,[21.4,6,23.5,3.6,24,7.4]);E(x,l,22.9,10.6,2.6,1.9);E(x,k,21.8,8.9,3.1,1.25);E(x,l,25,11,1.4,1)}
const RACP=['#8a8790','#64626a','#dcd8d0','#1f1b1d','#c8462c','#d9b27a','#a88550','#f6ead2'];
function eSpr(t,f){const k=t+f;if(EC[k])return EC[k];let s;
if(t==='rac')s=bake(28,20,x=>racFn(x,f),RACP,x=>{dot(x,'#f6ead2',22,9);dot(x,'#1f1b1d',26,10);dot(x,'#dcd8d0',18,5);dot(x,'#dcd8d0',22,5)});
else if(t==='boss')s=bake(40,30,x=>{x.translate(0,2);x.scale(1.4,1.4);E(x,'#d9b27a',10,5.4,4.4,3.8);E(x,'#a88550',10,2,1.4,1);racFn(x,f);Pg(x,'#c8462c',[16.6,9,19.4,12.2,17.4,13.6,15.6,11])},RACP,x=>{dot(x,'#f6ead2',31,15);dot(x,'#1f1b1d',36,17);dot(x,'#a88550',12,8,4,1);dot(x,'#c8462c',25,19,2,2)});
else if(t==='rat')s=bake(22,13,x=>{St(x,'#e3a0a8',1.5,[7,8.4,2,11,1.4,5]);E(x,'#8a7b6e',10,7.4,5,3);E(x,'#b8a898',10,9,3.4,1.2);E(x,'#8a7b6e',14.6,6.8,2.8,2.2);Pg(x,'#8a7b6e',[15.4,5.4,19.4,7.4,15.4,8.4]);E(x,'#e3a0a8',13.4,4.2,1.5,1.5);Rr(x,'#5e5248',f?6:7,9.6,2,2);Rr(x,'#5e5248',f?13:12,9.6,2,2)},['#8a7b6e','#b8a898','#e3a0a8','#5e5248'],x=>{dot(x,DK,15,6);dot(x,'#e3a0a8',19,7)});
else if(t==='mag')s=bake(24,16,x=>{Pg(x,'#1d1d26',[8,8,1,6.4,1,9.2,8,10]);E(x,'#1d1d26',11.6,9,5,2.6);E(x,'#f4f4f4',11,10.2,3,1.4);E(x,'#1d1d26',16.6,7.8,2.6,2.3);Pg(x,'#3a3a44',[18.6,7.2,21.6,8.2,18.6,9]);if(f)Pg(x,'#1d1d26',[9,8.4,14,8.4,12,1.6]);else Pg(x,'#1d1d26',[9,9.4,14,9.4,12.6,15])},['#1d1d26','#f4f4f4','#3a3a44','#3a5aa0'],x=>{dot(x,'#f4f4f4',17,7);dot(x,DK,17,7);dot(x,'#3a5aa0',4,7,2,1);if(f)dot(x,'#f4f4f4',11,5,2,2);else dot(x,'#f4f4f4',11,11,2,2)});
else if(t==='bad')s=bake(30,19,x=>{const far=f?[7,17]:[9,19],near=f?[9,19]:[7,17];far.forEach(X=>Rr(x,'#1f1b1d',X,13,2.6,4.4));E(x,'#8d8a86',14,10.5,8.6,4.8);E(x,'#6e6b68',14,8,7,1.8);near.forEach(X=>Rr(x,'#2a2526',X,13,2.6,4.4));E(x,'#f3efe8',22.4,10,4.3,3.2);Pg(x,'#f3efe8',[24,8.6,28.4,10.6,24,12.2]);E(x,'#e3e0da',20,7.4,1.5,1.4)},['#8d8a86','#6e6b68','#1f1b1d','#2a2526','#f3efe8','#e3e0da'],x=>{dot(x,'#1f1b1d',19,8,7,1);dot(x,'#1f1b1d',20,9,6,1);dot(x,'#f3efe8',22,9);dot(x,'#1f1b1d',28,10)});
return EC[k]=s}

/* ---------- Menschen ---------- */
const HC={};
function human(o,f){const k=JSON.stringify(o)+f;if(HC[k])return HC[k];const{hair,skin,shirt,pants,long,kid,old}=o;const sc=kid?.78:1;
const s=bake(18,28,x=>{x.translate(9,27);x.scale(sc,sc);x.translate(-9,-27);if(long)Rr(x,hair,4.6,4,8.8,9);Rr(x,pants,5.6,17,2.4,f?7:8);Rr(x,pants,9.4,17,2.4,f?8:7);Rr(x,'#3a2a22',5.2,f?23.4:24.4,3,1.8);Rr(x,'#3a2a22',9.2,f?24.4:23.4,3,1.8);Rr(x,shirt,4.4,10.6,9.2,7.4);E(x,shirt,9,11,4.6,2);Rr(x,shirt,3,11,1.8,6);Rr(x,shirt,13.2,11,1.8,6);E(x,skin,3.9,17.6,1.1,1.1);E(x,skin,14.1,17.6,1.1,1.1);E(x,skin,9,6.6,3.7,3.9);E(x,hair,9,4.4,4,2.6);Rr(x,hair,5.2,4.4,1.2,2.6);Rr(x,hair,11.6,4.4,1.2,2.6)},[hair,skin,shirt,pants,'#3a2a22'],x=>{const y=kid?Math.round(27-(27-7)*sc):7,cx=9;dot(x,DK,cx-2,y);dot(x,DK,cx+1,y);dot(x,'#e8939e',cx-3,y+1);dot(x,'#e8939e',cx+2,y+1);if(old)dot(x,'#c9c9c9',cx-2,y-1,4,1)});
return HC[k]=s}

/* ---------- kleine Pixelschrift fürs Spielfeld ---------- */
const FONT={'0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001','5':'111100111001111','6':'111100111101111','7':'111001010010010','8':'111101111101111','9':'111101111001111','/':'001001010100100','+':'000010111010000','-':'000000111000000','x':'000101010101000',T:'111010010010010',I:'111010010010111',E:'111100111100111',R:'110101110101101',H:'101101111101101',M:'101111111101101',L:'100100100100111',A:'010101111101101',G:'111100101101111',U:'101101101101111'};
function ptxt(x,s,X,Y,c,sh){s=String(s);for(let i=0;i<s.length;i++){const g=FONT[s[i]];if(!g)continue;for(let j=0;j<15;j++)if(g[j]==='1'){if(sh){x.fillStyle=sh;x.fillRect(X+i*4+j%3+1,Y+(j/3|0)+1,1,1)}x.fillStyle=c;x.fillRect(X+i*4+j%3,Y+(j/3|0),1,1)}}}

/* ---------- Kleinteile ---------- */
const ICONS={
coin:[["..kkkk..",".kyyyyk.","kyYyyyyk","kyYyyyyk","kyyyyyyk","kyyyyYyk",".kyyyyk.","..kkkk.."]],
food:[["........","..sYsY..",".YsYsYs.","kkkkkkkk","kbbbbbbk",".kbbbbk.","..kkkk..","........"]],
heart:[["........",".kk.kk..","kppkppk.","kpppppk.",".kpppk..","..kpk...","...k....","........"]],
star:[["...k....","..kyk...","kkyyykk.",".kyyyk..",".kykyk..","kk...kk.","........","........"]],
bone:[["........",".kk..kk.","kwwkkwwk",".kwwwwk.","kwwkkwwk",".kk..kk.","........","........"]],
sack:[["..kkk...","...k....",".kssk...","kssssk..","ksYssk..","kssssk..",".kkkk...","........"]]};
const IPAL={k:'#2b1d14',w:'#f6ead2',p:'#e8939e',y:'#e8b13a',Y:'#f6d27a',s:'#a07a52',b:'#4f7fc0'};
const ICC={};
function icoC(n){if(ICC[n])return ICC[n];const c=cv(8,8),x=c.getContext('2d');ICONS[n][0].forEach((r,j)=>{for(let i=0;i<8;i++){const ch=r[i];if(ch!=='.'){x.fillStyle=IPAL[ch];x.fillRect(i,j,1,1)}}});return ICC[n]=c}
function icoU(n){return icoC(n).toDataURL()}
function rng(seed){let s=seed>>>0||1;return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
