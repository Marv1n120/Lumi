/* ===== Erweiterung 10: Dorf schöner, Läden zum Reingehen, Wohnhäuser für Nachbarschafts-Jobs, Möbel in der Tasche, Leiste oben frei ===== */
MAPS2.ort.w=820;RB.ort=null;
const WHS=[{x:600,w:'#f2dc94',r:'#9a4a3a',sh:'#5a7aa8',n:'gelbes Haus'},{x:690,w:'#bcd6ea',r:'#5a5a6a',sh:'#c8462c',n:'blaues Haus'},{x:776,w:'#f2c8c0',r:'#6a4a3a',sh:'#5f8a3a',n:'rosa Haus'}];
const TREES=[[135,112],[272,112],[412,112],[548,112],[20,292],[802,292]];
function roofT(x,X0,Y0,W,Hh,c,ov){const d=shade(c,-.18),l=shade(c,.14);Pg(x,c,[X0-ov,Y0+Hh,X0+W+ov,Y0+Hh,X0+W-14,Y0,X0+14,Y0]);for(let j=Y0+4;j<Y0+Hh;j+=4){const t=(j-Y0)/Hh,a=X0+14-(14+ov)*t,b=X0+W-14+(14+ov)*t;Rr(x,d,a,j,b-a,1);for(let i=a+((j/4)%2?3:0);i<b;i+=6)dot(x,d,i|0,j-3,1,3)}Rr(x,l,X0+14,Y0,W-28,1);if(season()==='wi'){Pg(x,'#ffffff',[X0+14,Y0,X0+W-14,Y0,X0+W-12,Y0+3,X0+12,Y0+3]);for(let i=X0-ov;i<X0+W+ov;i+=5)dot(x,'#ffffff',i,Y0+Hh-1,4,2)}}
function shade(c,f){const n=parseInt(c.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=f<0?0:255,p=Math.abs(f);r=Math.round(r+(t-r)*p);g=Math.round(g+(t-g)*p);b=Math.round(b+(t-b)*p);return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function win(x,a,b,w,h,sh,box){Rr(x,'#4a3020',a-1,b-1,w+2,h+2);Rr(x,'#9fcfe6',a,b,w,h);Rr(x,'#cfeaf6',a,b,w,2);Rr(x,'#4a3020',a+w/2-.5,b,1,h);Rr(x,'#4a3020',a,b+h/2-.5,w,1);if(sh){Rr(x,sh,a-5,b-1,4,h+2);Rr(x,sh,a+w+1,b-1,4,h+2);for(let j=b+1;j<b+h;j+=2){dot(x,shade(sh,-.25),a-4,j,2,1);dot(x,shade(sh,-.25),a+w+2,j,2,1)}}if(box){Rr(x,'#8a5a34',a-2,b+h+1,w+4,3);for(let i=0;i<w+2;i+=3)dot(x,['#e8556a','#f2c94c','#f4f0e9','#c9a6d8'][(i/3|0)%4],a-1+i,b+h-1,2,2);if(season()==='wi')Rr(x,'#ffffff',a-2,b+h,w+4,1)}}
function tree(x,a,b){const S=season();Rr(x,'#6b4428',a-2,b-14,4,14);E(x,'rgba(0,0,0,.18)',a,b,10,3);if(S==='wi'){E(x,'#2f5a3a',a,b-22,11,10);E(x,'#ffffff',a-2,b-27,8,4);E(x,'#eef3f8',a+4,b-20,4,2)}else{const g=S==='he'?['#c8702e','#e09a3a','#a8562a']:['#3d7a3a','#5a9a4a','#2f6a32'];E(x,g[0],a,b-22,12,11);E(x,g[1],a-3,b-26,6,5);E(x,g[2],a+5,b-18,5,4);if(S==='fr')[[-5,-24],[4,-28],[6,-18],[-7,-17]].forEach(([p,q])=>dot(x,'#f2b8cc',a+p,b+q,2,2))}}
function shopFront(x,k,B){const X0=B.x-52,W=104,Y0=8,S=season();Rr(x,'rgba(0,0,0,.16)',X0+4,116,W,5);
 // Wand mit Fachwerk
 Rr(x,B.w,X0,44,W,72);if(k!=='arzt'){const t='#5a3820';Rr(x,t,X0,44,W,3);Rr(x,t,X0,78,W,3);[0,24,52,78,101].forEach(o=>Rr(x,t,X0+o,44,3,36));[[3,47,24,78],[55,47,76,78]].forEach(([a,b,c,d])=>{x.strokeStyle=t;x.lineWidth=2;x.beginPath();x.moveTo(X0+a,b);x.lineTo(X0+c,d);x.stroke()})}else{for(let j=48;j<116;j+=6)Rr(x,'rgba(0,0,0,.04)',X0,j,W,1)}
 roofT(x,X0,Y0,W,38,B.r,6);Rr(x,'#8a4a3a',X0+W-30,Y0-6,8,14);Rr(x,'#6a3a2a',X0+W-31,Y0-7,10,2);if(S==='wi')Rr(x,'#ffffff',X0+W-31,Y0-9,10,2);
 // Gaube
 Pg(x,shade(B.r,-.1),[B.x-11,Y0+16,B.x+11,Y0+16,B.x,Y0+6]);Rr(x,B.w,B.x-8,Y0+16,16,12);win(x,B.x-5,Y0+18,10,8);
 // Obergeschoss
 win(x,X0+8,52,12,14,B.sh,1);win(x,X0+W-20,52,12,14,B.sh,1);
 // Schaufenster und Tür
 Rr(x,'#3a2a1c',X0+6,86,34,26);Rr(x,'#bfe0f0',X0+8,88,30,22);Rr(x,'#e4f4fb',X0+8,88,30,3);Rr(x,'#3a2a1c',X0+W-40,86,34,26);Rr(x,'#bfe0f0',X0+W-38,88,30,22);Rr(x,'#e4f4fb',X0+W-38,88,30,3);
 const disp=(a)=>{if(k==='arzt'){Rr(x,'#3a9a5a',a+11,96,8,3);Rr(x,'#3a9a5a',a+13.5,93.5,3,8);E(x,'#5a9a4a',a+4,106,3,3);E(x,'#5a9a4a',a+25,106,3,3)}if(k==='pfote'){Rr(x,'#c8462c',a+3,100,7,9);Rr(x,'#4f7fc0',a+12,98,7,11);E(x,'#f2c94c',a+24,106,3,3);Rr(x,'#f4f0e9',a+20,95,8,2);E(x,'#f4f0e9',a+20,96,1.5,1.5);E(x,'#f4f0e9',a+28,96,1.5,1.5)}if(k==='baeck'){E(x,'#c98a52',a+8,104,6,3);E(x,'#a8693a',a+8,103,6,1);E(x,'#d9a05a',a+22,104,6,4);E(x,'#f4e3c1',a+15,96,5,3);dot(x,'#c8462c',a+14,94,2,1)}if(k==='gaert'){[[6,'#e8556a'],[15,'#f2c94c'],[24,'#c9a6d8']].forEach(([o,c])=>{Pg(x,'#b5603a',[a+o-3,103,a+o+3,103,a+o+2,109,a+o-2,109]);E(x,'#3d8445',a+o,100,4,3);dot(x,c,a+o-1,97,3,2)})}};disp(X0+8);disp(X0+W-38);
 Rr(x,'#5a3820',B.x-10,82,20,34);Rr(x,'#8a5a34',B.x-8,84,16,32);Rr(x,'#6b4428',B.x-6,87,12,10);Rr(x,'#6b4428',B.x-6,100,12,12);dot(x,'#f2c94c',B.x+5,100,2,2);Rr(x,'#9a9488',B.x-14,114,28,3);
 if(S==='wi'){x.strokeStyle='#2f6b3a';x.lineWidth=2;x.beginPath();x.arc(B.x,91,4,0,7);x.stroke();dot(x,'#c8462c',B.x-1,95,3,2)}
 // Markise und Schild
 for(let i=0;i<13;i++)Pg(x,i%2?'#f4f0e9':B.r,[X0+2+i*7.7,80,X0+2+(i+1)*7.7,80,X0+2+(i+1)*7.7,86,X0+2+i*7.7,84]);Rr(x,shade(B.r,-.2),X0+2,79,W-4,1);
 Rr(x,'#2a2a30',X0+W+2,58,9,1);Rr(x,'#2a2a30',X0+W+9,58,1,4);Rr(x,'#5a3820',X0+W+3,62,13,12);Rr(x,'#f4e3c1',X0+W+4,63,11,10);
 const ix=X0+W+9.5,iy=68;if(k==='arzt'){Rr(x,'#3a9a5a',ix-3,iy-1,6,2);Rr(x,'#3a9a5a',ix-1,iy-3,2,6)}if(k==='pfote'){E(x,'#b5483a',ix,iy+1,2,1.6);[-2,0,2].forEach(o=>dot(x,'#b5483a',ix+o-.5,iy-2,1,1))}if(k==='baeck'){E(x,'#c98a52',ix,iy,4,2)}if(k==='gaert'){Rr(x,'#3d8445',ix-.5,iy-1,1,4);dot(x,'#e8556a',ix-1.5,iy-3,3,2)}
 // Laterne an der Tür
 Rr(x,'#2a2a30',B.x+13,88,4,6);Rr(x,'#ffe08a',B.x+14,89,2,4);
 if(S==='wi')for(let i=0;i<14;i++)dot(x,['#ffe08a','#ff9a5a','#9ad0ff','#f2b8cc'][i%4],X0+i*7.6,46+Math.sin(i/13*Math.PI)*5,2,2);
 if(S==='so')for(let i=0;i<12;i++)Pg(x,['#c8462c','#f2c94c','#4f7fc0','#5f8a3a'][i%4],[X0+i*8.6,45,X0+i*8.6+7,45,X0+i*8.6+3.5,51]);
 if(S==='he')[X0+2,X0+W-2].forEach(a=>{E(x,'#d96a1e',a,112,5,4);Rr(x,'#3d6a2a',a-1,106,2,2);dot(x,'#ffe08a',a-2,111,4,1)});
 if(S==='fr')[X0+2,X0+W-2].forEach(a=>{Pg(x,'#b5603a',[a-5,106,a+5,106,a+4,116,a-4,116]);E(x,'#3d8445',a,104,5,3);dot(x,'#f2b8cc',a-3,101,2,2);dot(x,'#f2e27a',a+1,100,2,2)})}
function resHouse(x,R,i){const X0=R.x-38,W=76,Y0=30,S=season();Rr(x,'rgba(0,0,0,.16)',X0+3,116,W,5);Rr(x,R.w,X0,60,W,56);for(let j=64;j<116;j+=5)Rr(x,'rgba(0,0,0,.04)',X0,j,W,1);roofT(x,X0,Y0,W,32,R.r,5);win(x,X0+8,68,12,12,R.sh,1);win(x,X0+W-20,68,12,12,R.sh,1);win(x,X0+8,94,12,12,R.sh);win(x,X0+W-20,94,12,12,R.sh);Rr(x,'#5a3820',R.x-8,88,16,28);Rr(x,shade(R.sh,-.1),R.x-6,90,12,26);dot(x,'#f2c94c',R.x+3,103,2,2);Rr(x,'#9a9488',R.x-11,114,22,3);Rr(x,'#3a3a40',X0+W+3,100,2,14);Rr(x,R.sh,X0+W,95,8,6);ptxt(x,String(i+1),R.x-1,83,'#2a1d15');if(S==='wi'){x.strokeStyle='#2f6b3a';x.lineWidth=2;x.beginPath();x.arc(R.x,98,3.5,0,7);x.stroke()}}
ortBg=function(){const m=MAPS2.ort,c=RB.ort||(RB.ort=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(91),S=season();x.clearRect(0,0,m.w,m.h);
grassFill(x,0,0,m.w,m.h,r,GSA());cobble(x,r,0,118,m.w,182);
// Gehweg vor den Häusern
Rr(x,'#cfc6b4',0,116,m.w,12);for(let i=0;i<m.w;i+=12)Rr(x,'#b8ae9a',i,116,1,12);Rr(x,'#b8ae9a',0,121,m.w,1);Rr(x,'#8f8676',0,128,m.w,2);if(S==='wi')for(let i=0;i<m.w;i+=9)dot(x,'#ffffff',i+(r()*5|0),116+(r()*10|0),3,1);
// Platz um den Brunnen
const[fx,fy]=FTN;for(let k=0;k<3;k++){x.strokeStyle=['#d8cbac','#c4b392','#d8cbac'][k];x.lineWidth=3;x.beginPath();x.ellipse(fx,fy+8,64-k*9,36-k*5,0,0,7);x.stroke()}
// Häuser
for(const k in OB)shopFront(x,k,OB[k]);WHS.forEach((R,i)=>resHouse(x,R,i));
// Brunnen
E(x,'rgba(0,0,0,.18)',fx,fy+20,36,8);Pg(x,'#9aa0aa',[fx-34,fy+6,fx-24,fy-2,fx+24,fy-2,fx+34,fy+6,fx+34,fy+14,fx+24,fy+22,fx-24,fy+22,fx-34,fy+14]);Pg(x,'#b8bec8',[fx-34,fy+6,fx-24,fy-2,fx+24,fy-2,fx+34,fy+6,fx+24,fy+12,fx-24,fy+12]);E(x,'#4f8ac0',fx,fy+5,26,6);E(x,'#7ab0e0',fx-8,fy+3,9,2);Rr(x,'#9aa0aa',fx-4,fy-14,8,20);E(x,'#b8bec8',fx,fy-14,11,3);E(x,'#4f8ac0',fx,fy-15,8,2);Rr(x,'#b8bec8',fx-2,fy-24,4,10);E(x,'#c8ced8',fx,fy-25,4,2);
if(S==='wi'){const a=fx+48,b=fy+12;Rr(x,'#6b4428',a-2,b-6,4,8);Pg(x,'#2f6b3a',[a-17,b-4,a+17,b-4,a,b-24]);Pg(x,'#3a7f45',[a-14,b-16,a+14,b-16,a,b-36]);Pg(x,'#469052',[a-10,b-28,a+10,b-28,a,b-48]);[[-10,-8,'#c8462c'],[8,-10,'#f2c94c'],[-4,-20,'#4f7fc0'],[6,-24,'#c8462c'],[-3,-34,'#f2c94c'],[10,-18,'#9ad0ff']].forEach(([p,q,cc])=>dot(x,cc,a+p,b+q,3,3));Pg(x,'#f6d27a',[a,b-54,a+3,b-47,a-3,b-47]);[[-9,0],[6,1]].forEach(([p,q])=>{Rr(x,['#c8462c','#4f7fc0'][p<0?0:1],a+p,b+q-4,6,5);Rr(x,'#f2c94c',a+p+2,b+q-4,1,5)})}
if(S==='he')[[-44,16],[44,18],[-36,26],[38,28]].forEach(([a,b])=>{E(x,'#d96a1e',fx+a,fy+b,6,5);E(x,'#e8822e',fx+a-2,fy+b,2,4.5);Rr(x,'#3d6a2a',fx+a-1,fy+b-7,2,3)});
if(S==='fr'||S==='so')[[-48,16],[48,16]].forEach(([a,b])=>{E(x,'#3d8445',fx+a,fy+b,10,5);[[-5,-2,'#e8556a'],[2,-3,'#f2c94c'],[6,1,'#f2b8cc'],[-2,2,'#c9a6d8'],[-7,1,'#f4f0e9']].forEach(([p,q,cc])=>dot(x,cc,fx+a+p,fy+b+q,2,2))});
// Marktstände
MST.forEach(([a,b],i)=>{E(x,'rgba(0,0,0,.15)',a,b+2,34,4);Rr(x,'#6b4428',a-30,b-34,3,34);Rr(x,'#6b4428',a+27,b-34,3,34);Rr(x,'#a8693a',a-32,b-12,64,12);Rr(x,'#c98a52',a-32,b-12,64,2);Rr(x,'#8a5a34',a-32,b-3,64,1);for(let j=0;j<8;j++){Pg(x,j%2?'#f4f0e9':(i?'#4f7fc0':'#c8462c'),[a-34+j*8.5,b-44,a-34+(j+1)*8.5,b-44,a-34+(j+1)*8.5,b-34,a-34+j*8.5,b-36]);E(x,j%2?'#f4f0e9':(i?'#4f7fc0':'#c8462c'),a-29.75+j*8.5,b-35,4.2,2)}
 if(i===0){[-24,-11,2,15].forEach((o,j)=>{Rr(x,'#8a5a34',a+o,b-17,11,6);Rr(x,'#a8693a',a+o,b-17,11,1);for(let q=0;q<4;q++)E(x,['#e8556a','#f2c94c','#5f8a3a','#e07a2e'][j],a+o+2+q*2.4,b-18,1.6,1.6)})}else{[-24,-8,8].forEach((o,j)=>{Rr(x,['#c8a06a','#e8d6a8','#a8693a'][j],a+o,b-21,13,9);Rr(x,'#f4f0e9',a+o+2,b-19,9,2);Rr(x,'#5a3820',a+o+5,b-24,3,3)})}
 if(S==='wi')Rr(x,'#ffffff',a-34,b-46,68,2)});
// Brett
const[bx,by]=BRD;Rr(x,'#6b4428',bx-14,by-6,3,20);Rr(x,'#6b4428',bx+11,by-6,3,20);Pg(x,'#8a4a3a',[bx-20,by-28,bx+20,by-28,bx+16,by-34,bx-16,by-34]);Rr(x,'#5a3820',bx-17,by-28,34,24);Rr(x,'#c98a52',bx-15,by-26,30,20);[[-12,-24,'#f4f0e9'],[-2,-23,'#f2e27a'],[7,-25,'#f4f0e9'],[-10,-15,'#f2b8cc'],[3,-14,'#f4f0e9']].forEach(([a,b,cc])=>{Rr(x,cc,bx+a,by+b,7,7);dot(x,'#c8462c',bx+a+3,by+b,1,1);Rr(x,'#9a9488',bx+a+1,by+b+3,5,1)});
// Bäume, Beete, Bänke, Laternen
TREES.forEach(([a,b])=>tree(x,a,b));
[[150,150],[410,150],[640,170],[740,170]].forEach(([a,b])=>{E(x,'rgba(0,0,0,.15)',a,b+1,13,2);Rr(x,'#6b4428',a-10,b-6,2,6);Rr(x,'#6b4428',a+8,b-6,2,6);Rr(x,'#a8693a',a-12,b-8,24,3);Rr(x,'#c98a52',a-12,b-8,24,1);Rr(x,'#8a5a34',a-12,b-15,24,2);Rr(x,'#8a5a34',a-12,b-12,24,2)});
[[30,130],[530,130],[30,280],[530,280],[800,130],[660,280]].forEach(([a,b])=>{Rr(x,'#2a2a30',a-1,b-26,3,26);Rr(x,'#2a2a30',a-4,b-1,9,2);Rr(x,'#ffe08a',a-3,b-32,7,6);Rr(x,'#2a2a30',a-.5,b-32,1,6);Pg(x,'#2a2a30',[a-4,b-32,a+5,b-32,a+.5,b-36]);if(S==='wi')Rr(x,'#c8462c',a-3,b-22,7,3)});
// Blumenbeete am Rand
[[700,262],[90,180]].forEach(([a,b])=>{Rr(x,'#8a8f9a',a-22,b-2,44,8);Rr(x,'#6b4428',a-20,b,40,4);if(S==='wi')Rr(x,'#ffffff',a-20,b-1,40,3);else for(let i=0;i<9;i++)dot(x,['#e8556a','#f2c94c','#c9a6d8'][i%3],a-18+i*4.5,b-2+(i%2),2,2)});
Rr(x,'#5a3820',0,0,4,150);Rr(x,'#5a3820',0,210,4,90);Rr(x,'#5a3820',m.w-4,0,4,m.h);
return c};
const _solids10=solids;solids=function(s){if(s==='ort'){const R=_solids10(s).filter(r=>!(r[0]===556&&r[2]===560));R.push([816,0,820,300],[0,0,820,128],[0,296,820,300]);TREES.slice(4).forEach(([a,b])=>R.push([a-8,b-8,a+8,b+2]));R.push([FTN[0]+30,FTN[1]-6,FTN[0]+66,FTN[1]+14],[678,256,722,266],[68,174,112,184]);return R}if(s&&s.startsWith('in_'))return inSol(s);return _solids10(s)};
OWP.push([620,200],[720,230],[780,280],[600,150]);
LIGHTS.ort=LIGHTS.ort.filter(l=>l[0]!==530||true).concat([[800,98,34],[660,248,34]]);WHS.forEach(R=>LIGHTS.ort.push([R.x,100,26]));

/* ---------- Läden von innen ---------- */
const INK={arzt:{wall:'#e8f0f0',w2:'#d0e0e0',floor:'#c8d4d8',fl2:'#b4c2c8',who:'Dr. Ahrens',lk:{hair:'#2a1d15',skin:'#c88a62',shirt:'#f4f4f4',pants:'#3a3a50',fem:1,dress:'#f4f4f4'}},
pfote:{wall:'#f2e2c0',w2:'#e4d0a8',floor:'#b88a5a',fl2:'#a47848',who:'Herr Nolte',lk:{hair:'#7a3a1a',skin:'#f0c8a0',shirt:'#b5483a',pants:'#3a3a50'}},
baeck:{wall:'#f4e6cc',w2:'#e8d4b0',floor:'#c8b08a',fl2:'#b49c76',who:'Bäckerin Emma',lk:{hair:'#e8c26a',skin:'#f4d2b0',shirt:'#f4f0e9',pants:'#3a3a50',fem:1,dress:'#f4f0e9'}},
gaert:{wall:'#e0ecd0',w2:'#cddcb8',floor:'#a8946c',fl2:'#94805a',who:'Gärtner Jonas',lk:{hair:'#3a2a22',skin:'#e0b090',shirt:'#4f7f3a',pants:'#5a4a3a'}}};
for(const k in INK)MAPS2['in_'+k]={w:352,h:176,n:OB[k].n};
function inSol(s){return[[0,0,352,70],[0,0,6,176],[346,0,352,176],[0,170,156,176],[196,170,352,176],[100,70,252,94],[0,70,40,130],[312,70,352,130]]}
function inBg(s){const k=s.slice(3),T=INK[k],c=RB[s]||(RB[s]=cv(352,176)),x=c.getContext('2d'),r=rng(hsh(s));x.clearRect(0,0,352,176);
Rr(x,T.wall,0,0,352,70);for(let i=0;i<352;i+=16)Rr(x,T.w2,i,0,8,70);Rr(x,shade(T.wall,-.3),0,62,352,8);Rr(x,shade(T.wall,-.45),0,68,352,2);
for(let j=70;j<176;j+=8)for(let i=((j/8)%2)*12-12;i<352;i+=24){Rr(x,r()<.5?T.floor:T.fl2,i,j,24,8);Rr(x,shade(T.floor,-.15),i,j,24,1);Rr(x,shade(T.floor,-.15),i,j,1,8)}
// Fenster und Bilder
win(x,150,14,22,20);win(x,180,14,22,20);Rr(x,'#5a3820',60,18,24,18);Rr(x,'#bfe0f0',62,20,20,14);E(x,'#5a9a4a',72,30,6,3);Rr(x,'#5a3820',268,18,24,18);Rr(x,'#f4e3c1',270,20,20,14);
// Tür unten
Rr(x,'#6b4428',156,170,40,6);Rr(x,'#8a5a34',158,166,36,4);Rr(x,'#c8462c',160,160,32,6);Rr(x,'#e8604a',160,160,32,1);
// Regale links und rechts
const shelf=(a)=>{Rr(x,'#6b4428',a,20,34,110);Rr(x,'#8a5a34',a+2,22,30,106);for(let j=0;j<4;j++){Rr(x,'#5a3820',a+2,44+j*24,30,3);for(let i=0;i<5;i++){const cc=k==='arzt'?['#f4f4f4','#a8d0f0','#e8556a','#f4f0e9','#5aa0d8'][(i+j)%5]:k==='pfote'?['#c8462c','#4f7fc0','#f2c94c','#5f8a3a','#e8939e'][(i+j)%5]:k==='baeck'?['#c98a52','#a8693a','#d9a05a','#e8c890','#8a5a34'][(i+j)%5]:['#3d8445','#5a9a4a','#e8556a','#f2c94c','#2f6b3a'][(i+j)%5];if(k==='gaert'){Pg(x,'#b5603a',[a+3+i*6,44+j*24,a+8+i*6,44+j*24,a+7+i*6,38+j*24,a+4+i*6,38+j*24]);E(x,cc,a+5.5+i*6,35+j*24,3,3)}else if(k==='baeck'){E(x,cc,a+5.5+i*6,41+j*24,2.8,2.2)}else Rr(x,cc,a+3+i*6,35+j*24,5,9)}}};shelf(4);shelf(314);
// Theke
Rr(x,'rgba(0,0,0,.15)',102,92,152,4);Rr(x,shade(T.floor,-.35),100,72,152,20);Rr(x,shade(T.floor,-.15),100,72,152,4);Rr(x,'#f4e3c1',100,70,152,3);
if(k==='baeck'){Rr(x,'#bfe0f0',112,74,60,14);Rr(x,'#e4f4fb',112,74,60,2);[[120,'#c8462c'],[134,'#f2b8cc'],[148,'#c98a52'],[162,'#f4f0e9']].forEach(([a,cc])=>{E(x,'#f4e3c1',a,84,5,2);E(x,cc,a,82,4,2.5)});Rr(x,'#8a8f9a',270,72,36,30);Rr(x,'#2a2a30',276,80,24,14);Rr(x,'#ff9a5a',278,88,20,4)}
if(k==='arzt'){Rr(x,'#c8d0d8',262,80,44,10);Rr(x,'#9aa4ae',264,90,4,20);Rr(x,'#9aa4ae',300,90,4,20);Rr(x,'#f4f4f4',262,78,44,3);E(x,'#3a9a5a',126,80,4,1.5);E(x,'#3a9a5a',126,80,1.5,4);Rr(x,'#f4f4f4',200,76,20,10)}
if(k==='pfote'){Rr(x,'#c98a52',260,120,40,16);E(x,'#e8b890',280,126,16,6);E(x,'#c8462c',62,140,9,4);Rr(x,'#a8693a',268,96,8,24);Rr(x,'#e8d6a8',262,92,20,6);E(x,'#4f7fc0',130,80,3,3);E(x,'#f2c94c',140,80,3,3)}
if(k==='gaert'){[[66,140],[286,140],[90,110],[262,110]].forEach(([a,b])=>{Pg(x,'#b5603a',[a-7,b,a+7,b,a+5,b+10,a-5,b+10]);E(x,'#3d8445',a,b-6,10,9);E(x,'#5a9a4a',a-3,b-10,5,4)});[['bank',120,74],['laterne',150,66],['zwerg',190,74]].forEach(([d,a,b])=>x.drawImage(dkS(d,0),a,b-10))}
Rr(x,'#c98a52',226,76,14,8);Rr(x,'#f2c94c',230,74,6,2);
return c}
const _roomBg10=roomBg;roomBg=function(s){return s&&s.startsWith('in_')?inBg(s):_roomBg10(s)};
const _ml10=moreList;moreList=function(list){_ml10(list);if(!scene.startsWith('in_'))return;const T=INK[scene.slice(3)];list.push({y:71,f:()=>{const h=human(T.lk,0);X.drawImage(h,167,40)}})};
const _objs10=objs;objs=function(s){if(s&&s.startsWith('in_')){const k=s.slice(3),T=INK[k];return[{rc:[100,40,252,94],ap:[176,104],lab:T.who,lp:[176,34],a:'o9',v:k},{rc:[150,160,202,176],ap:[176,166],lab:'Raus',lp:[176,156],a:'enter',v:'ort'}]}
let O=_objs10(s);if(s==='ort'){O=O.filter(o=>!(o.a==='enter'&&o.v==='flur')).map(o=>o.a==='o9'&&OB[o.v]?{...o,a:'enter',v:'in_'+o.v,ap:[OB[o.v].x,124]}:o);const j=G.nj9a;WHS.forEach((R,i)=>{const mine=j&&j.h===i;O.push({rc:[R.x-38,30,R.x+38,118],ap:[R.x,124],lab:mine?`Job: ${j.who}`:'',lp:[R.x,98],a:'njh',v:String(i)})})}
if(s==='hof'&&G.nj9a&&!G.nj9a.st)O.forEach(o=>{if(o.v==='ort')o.lab+=' · Job'});return O};
const _spawnFor10=spawnFor;spawnFor=function(to,from){if(to&&to.startsWith('in_'))return[176,150];if(to==='ort'&&from&&from.startsWith('in_'))return[OB[from.slice(3)].x,134];return _spawnFor10(to,from)};
for(const k in INK)LIGHTS['in_'+k]=[[176,90,120]];

/* ---------- Nachbarschafts-Jobs: erst zum Haus gehen ---------- */
const njHouse=who=>hsh(who)%3;
H.njgo=v=>{const j=njDay().l[Number(v)];if(!j||j.done||G.nj9a)return;let aid=null;if(j.sp){const c=resid(j.sp);if(!c.length)return;aid=pick(c).id}const h=njHouse(j.who);G.nj9a={i:Number(v),t:j.t,who:j.who,h,min:j.min,st:0,aid,d:tKey()};save();D.msg=`Geh zu ${j.who}: ${WHS[h].n} Nummer ${h+1}, rechts im ${ortN()}. Ein Pfeil zeigt dir das Haus. Tippe dort darauf.`;renderD();labels()};
H.njh=v=>{const j=G.nj9a,i=Number(v);if(!j||j.h!==i){toast(`Hier wohnt jemand aus dem ${ortN()}. Jobs gibt es am Brett „Nachbarschaft“.`);return}if(!j.st){j.st=1;j.end=Date.now()+j.min*60000;save();labels();const an=j.aid!=null&&A(j.aid);toast(`${j.who} freut sich! ${j.t}${an?' mit '+an.name:''}: fertig in ${j.min} Min. Du kannst so lange weiterspielen.`);return}if(Date.now()<j.end){toast(`Noch ${cdTxt(j.end-Date.now())}, dann ist der Job fertig.`);return}openD('o9','brd');H.njget()};
const _o9b=DLG.o9;DLG.o9=k=>{let h=_o9b(k);const j=G.nj9a;if(k==='brd'&&j&&!j.st)h=h.replace(/<p class="msg">[^<]*<\/p>/,`<p class="msg">Angenommen: ${esc(j.t)}. Geh zu ${esc(j.who)}: ${WHS[j.h].n} Nummer ${j.h+1}, rechts im ${ortN()}. Ein Pfeil zeigt dir das Haus.</p>`);return h};
const _ml10b=moreList;moreList=function(list){_ml10b(list);const j=G.nj9a;if(scene!=='ort'||!j)return;const R=WHS[j.h],b=Math.round(Math.sin(performance.now()/200)*2);list.push({y:400,f:()=>{const y=60+b;Pg(X,'#2a1d15',[R.x-7,y-1,R.x+7,y-1,R.x,y+9]);Pg(X,j.st&&Date.now()>=j.end?'#5fbf5a':'#f2c94c',[R.x-5,y,R.x+5,y,R.x,y+7]);Rr(X,'#2a1d15',R.x-3,y-9,6,9);Rr(X,j.st&&Date.now()>=j.end?'#5fbf5a':'#f2c94c',R.x-2,y-8,4,8)}})};
setInterval(()=>{if(scene==='ort'||scene==='hof')labels()},15000);

/* ---------- Tasche: Möbel und Deko ---------- */
const _bag10=DLG.bag;DLG.bag=()=>{const h=_bag10();const inv=Object.keys(G.dinv||{}).filter(k=>G.dinv[k]>0&&DEKO[k]);return h+`<h2 style="margin-top:12px">Möbel und Deko</h2>${inv.length?`<p class="mut">Tippe auf „Aufstellen“ und dann auf einen freien Platz. Schon Aufgestelltes kannst du unter Bauen und Deko verschieben oder wieder einpacken.</p><div class="alb">${inv.map(k=>`<div><img src="${dkU(k)}" alt="">${esc(DEKO[k].n)}<br><span class="mut">${G.dinv[k]}x · ${DEKO[k].in?'drinnen':DEKO[k].out?'im Hof':'drinnen oder Hof'}</span><br><button class="px grn" data-a="dkput" data-v="${k}">Aufstellen</button></div>`).join('')}</div>`:'<p class="mut">Noch keine Möbel oder Deko. Kaufen kannst du sie in der Gärtnerei im Dorf oder unter Bauen und Deko.</p>'}`};
const _dkbuy10=H.dkbuy;H.dkbuy=k=>{_dkbuy10(k);if(D&&D.msg&&/Lager/.test(D.msg)){D.msg=D.msg.replace('Du findest es im Lager.','Es liegt jetzt in deiner Tasche (und im Lager).');renderD()}};

/* ---------- Leiste oben: nichts verdecken ---------- */
(()=>{const st=document.createElement('style');st.textContent=`@media (max-width:520px){.chip{font-size:14px!important;padding:1px 5px 1px 3px!important;gap:3px!important}.chip img{width:15px!important;height:15px!important}#res{gap:3px!important}#hb{gap:3px!important}#hb button{font-size:10px!important;padding:2px 4px!important;min-height:24px!important}.lvl{min-width:0}#lvn{font-size:11px}}`;document.head.appendChild(st)})();
function hudBottom(){const h=$('#hud'),s=$('#stage');if(!h||!s)return 58;return Math.round(h.getBoundingClientRect().bottom-s.getBoundingClientRect().top+6)}
const _tutBox10=tutBox;tutBox=function(){_tutBox10();const b=$('#tut');if(b&&!b.hidden)b.style.top=hudBottom()+'px'};
addEventListener('resize',()=>{const b=$('#tut');if(b&&!b.hidden)b.style.top=hudBottom()+'px'});
