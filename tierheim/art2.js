'use strict';
/* Spielfigur und Anziehsachen für Tiere */
const SKIN=['#f4d2b0','#e8b890','#c88a62','#8a5a3a'];
const HAIRC=['#2a1d15','#5a3a22','#8a5a2a','#d9a441','#c8582c','#e8e2d6'];
const CLOTH=['#4f7fc0','#c8462c','#5f8a3a','#e8b13a','#e8939e','#7a5aa8','#f4f0e9','#3a3a50'];
const PANTS=['#3a4a7a','#3a3a50','#6b4428','#8a8f99','#2f5a3a','#d8c8a8'];
const HSTY={kurz:'Kurz',wuschel:'Wuschelig',lang:'Lang',zopf:'Zöpfe',dutt:'Dutt'};
const TOPS={shirt:'T-Shirt',hoodie:'Hoodie',latz:'Latzhose',kleid:'Kleid'};
const PLC={};
function playerS(L,dir,f){const k=JSON.stringify(L)+dir+f;if(PLC[k])return PLC[k];
if(dir==='l')return PLC[k]=flipC(playerS(L,'r',f));
const sk=SKIN[L.skin]||SKIN[0],hc=HAIRC[L.hc]||HAIRC[0],tc=CLOTH[L.tc]||CLOTH[0],pc=PANTS[L.pc]||PANTS[0],SH='#3a2a22';
const kl=L.top==='kleid',hd=L.top==='hoodie',lz=L.top==='latz';
const pal=[sk,hc,tc,pc,SH,'#f4f0e9'];
const s=bake(16,26,x=>{
const a=f===1?1:0,b=f===2?1:0;
if(dir==='d'||dir==='u'){
 // Haare hinten (lang, Zöpfe)
 if(L.hs==='lang')Rr(x,hc,3.4,4,9.2,dir==='u'?11:9.6);
 if(L.hs==='zopf'&&dir==='d'){Rr(x,hc,2,6,2,8);Rr(x,hc,12,6,2,8)}
 if(L.hs==='zopf'&&dir==='u'){Rr(x,hc,2.6,4,10.8,6);Rr(x,hc,2,6,2,8);Rr(x,hc,12,6,2,8)}
 // Beine
 if(kl){Rr(x,sk,5,18,2.2,5-b);Rr(x,sk,8.8,18,2.2,5-a)}else{Rr(x,lz?tc:pc,5,16,2.6,7-b);Rr(x,lz?tc:pc,8.4,16,2.6,7-a);if(lz){Rr(x,pc,5,16,2.6,7-b);Rr(x,pc,8.4,16,2.6,7-a)}}
 Rr(x,SH,4.6,23-b,3.2,2);Rr(x,SH,8.4,23-a,3.2,2);
 // Körper
 const top=lz?'#f4f0e9':tc;Rr(x,top,3.6,10,8.8,7);E(x,top,8,10.6,4.6,1.8);
 if(lz){Rr(x,pc,4.4,13,7.2,4);Rr(x,pc,5,10,1.4,3);Rr(x,pc,9.6,10,1.4,3)}
 if(kl)Pg(x,tc,[3.6,14,12.4,14,13.6,19.6,2.4,19.6]);
 if(hd&&dir==='d')E(x,tc,8,10.4,4.4,1.6);
 Rr(x,top,2.2,10.6+(dir==='d'?a:b)*0,1.8,5.4);Rr(x,top,12,10.6,1.8,5.4);E(x,sk,3.1,16.6,1,1);E(x,sk,12.9,16.6,1,1);
 // Kopf
 E(x,sk,8,6.2,4,4.1);
 if(dir==='u'){E(x,hc,8,5.6,4.3,4.4);if(hd)E(x,tc,8,9.4,4.2,1.6)}
 else{E(x,hc,8,3.6,4.3,2.5);Rr(x,hc,3.8,3.6,1.3,L.hs==='kurz'?2.6:4);Rr(x,hc,10.9,3.6,1.3,L.hs==='kurz'?2.6:4);
  if(L.hs==='wuschel'){E(x,hc,4.8,2.6,1.8,1.6);E(x,hc,8,1.8,2,1.6);E(x,hc,11.2,2.6,1.8,1.6)}
  if(L.hs==='lang'){Rr(x,hc,3.4,4,1.6,7);Rr(x,hc,11,4,1.6,7)}}
 if(L.hs==='dutt')E(x,hc,8,0.9,2.2,1.6);
}else{
 // Seite (nach rechts)
 if(L.hs==='lang')Rr(x,hc,4,4,4.6,9.6);if(L.hs==='zopf')Rr(x,hc,3.4,6,2,7);
 const lf=f===1?[5.4,8.6]:f===2?[8.6,5.4]:[7,7];
 if(kl){Rr(x,sk,lf[0],18,2.2,5);Rr(x,sk,lf[1],18,2.2,5)}else{Rr(x,pc,lf[0],16,2.6,7);Rr(x,pc,lf[1],16,2.6,7)}
 Rr(x,SH,lf[0]-.2,23,3.6,2);Rr(x,SH,lf[1]-.2,23,3.6,2);
 const top=lz?'#f4f0e9':tc;Rr(x,top,5,10,6.4,7);E(x,top,8.2,10.6,3.4,1.8);if(lz)Rr(x,pc,5,13,6.4,4);
 if(kl)Pg(x,tc,[5,14,11.4,14,12.4,19.6,4,19.6]);
 const ar=f===1?1.4:f===2?-1.4:0;Rr(x,lz?sk:top,7.2+ar,11,2,5.2);E(x,sk,8.2+ar,16.6,1,1);
 E(x,sk,8.6,6.2,3.8,4.1);E(x,sk,12.2,7,.9,.9);
 E(x,hc,7.8,3.8,4,2.6);Rr(x,hc,4.6,3.6,3.4,L.hs==='kurz'?4:6);if(L.hs==='wuschel'){E(x,hc,6,2.4,2,1.6);E(x,hc,9.4,2,2,1.5)}if(L.hs==='dutt')E(x,hc,5.4,2,2,1.8);
 if(hd)Pg(x,tc,[4.6,4,6.4,3,6.4,10.6,4.6,10.6]);
}},pal,x=>{if(dir==='d'){dot(x,DK,6,6,1,2);dot(x,DK,9,6,1,2);dot(x,'#e8939e',5,8);dot(x,'#e8939e',10,8);if(L.g==='w'){dot(x,DK,5,5);dot(x,DK,10,5)}dot(x,'#b5645a',7,9,2,1);if(hd){dot(x,'#f4f0e9',7,11,1,3);dot(x,'#f4f0e9',8,11,1,3)}if(lz){dot(x,'#f2c94c',5,10);dot(x,'#f2c94c',10,10)}if(L.hs==='zopf'){dot(x,'#e8939e',2,13,2,1);dot(x,'#e8939e',12,13,2,1)}}
if(dir==='r'){dot(x,DK,10,6,1,2);dot(x,'#e8939e',10,8);if(L.g==='w')dot(x,DK,11,5);if(L.hs==='zopf')dot(x,'#e8939e',3,13,2,1)}});
return PLC[k]=s}
function playerU(L,n){const s=playerS(L,'d',0),c=cv(s.width*(n||5),s.height*(n||5)),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(s,0,0,c.width,c.height);return c.toDataURL()}

/* Anziehsachen aus den Lumi-Boxen */
const ACC={
muetze:{n:'Pudelmütze',s:'h',r:'g'},schleife:{n:'Schleife',s:'h',r:'g'},halstuch:{n:'Halstuch',s:'n',r:'g'},
fliege:{n:'Fliege',s:'n',r:'s'},blume:{n:'Blumenkranz',s:'h',r:'s'},schal:{n:'Schal',s:'n',r:'s'},
brille:{n:'Sonnenbrille',s:'e',r:'e'},hut:{n:'Zauberhut',s:'h',r:'e'},krone:{n:'Krönchen',s:'h',r:'l'}};
const SLOTN={h:'Kopf',n:'Hals',e:'Augen'};
function anc(sp,coat,pose){const P=pose==='sleep'||pose==='ball'?'z':pose==='sit'||pose==='swipe'||pose==='bark'?'s':pose==='fly'?'f':'w';
const c=COATS[sp][coat];
if(sp==='cat')return P==='s'?{h:[13,4],n:[13,12],e:[[11,7],[15,7]],fr:1}:P==='z'?{h:[20,9],n:[16,14],e:[[20,12]]}:{h:[20,5],n:[16,11],e:[[20,8]]};
if(sp==='dog'){if(P==='s')return{h:[14,4],n:[14,12],e:[[12,7],[16,7]],fr:1};if(P==='z')return{h:[22,12],n:[18,16],e:[[22,14]]};return c.br==='long'?{h:[23,7],n:[20,11],e:[[24,9]]}:{h:[21,5],n:[18,9],e:[[22,6]]}}
if(sp==='rab')return P==='z'?{h:[16,8],n:[13,14],e:[[16,11]]}:{h:[16,7],n:[13,13],e:[[17,9]]};
if(sp==='hed')return{h:[13,5],n:[15,13],e:[[17,11]]};
return P==='f'?{h:[16,5],n:[16,12],e:[[13,8],[18,8]],fr:1}:{h:[10,4],n:[10,13],e:[[7,9],[12,9]],fr:1}}
function accDraw(x,k,p,fr){const[a,b]=p;
if(k==='muetze'){Rr(x,'#c8462c',a-3,b-2,7,3);Rr(x,'#e8604a',a-2,b-3,5,1);Rr(x,'#f4f0e9',a-3,b+1,7,1);dot(x,'#f4f0e9',a,b-4,1,1);dot(x,'#8f3528',a-3,b,1,1)}
if(k==='schleife'){dot(x,'#e8939e',a-3,b-1,2,3);dot(x,'#e8939e',a+1,b-1,2,3);dot(x,'#c85a72',a-1,b,2,1);dot(x,'#c85a72',a-3,b+1,1,1);dot(x,'#c85a72',a+2,b+1,1,1)}
if(k==='blume'){[['#e8556a',-3],['#f2c94c',-1],['#c9a6d8',1],['#f4f0e9',3]].forEach(([c,o])=>{dot(x,c,a+o,b,1,1);dot(x,c,a+o,b-1,1,1)});dot(x,'#3d8445',a-2,b,1,1);dot(x,'#3d8445',a,b,1,1);dot(x,'#3d8445',a+2,b,1,1)}
if(k==='krone'){Rr(x,'#f2c94c',a-2,b-1,5,2);dot(x,'#f2c94c',a-2,b-2);dot(x,'#f2c94c',a,b-3,1,2);dot(x,'#f2c94c',a+2,b-2);dot(x,'#c8462c',a,b-1);dot(x,'#b08a1a',a-2,b,5,1)}
if(k==='hut'){Rr(x,'#5a3a9a',a-3,b,7,1);Pg(x,'#5a3a9a',[a-2,b,a+3,b,a+1,b-6]);Rr(x,'#5a3a9a',a-2,b-2,4,2);dot(x,'#5a3a9a',a,b-5,1,3);dot(x,'#f2c94c',a,b-2,1,1);dot(x,'#f2c94c',a+1,b-4,1,1);dot(x,'#3a2668',a-3,b+1,7,1)}
if(k==='halstuch'){if(fr){Rr(x,'#c8462c',a-3,b,7,1);Rr(x,'#c8462c',a-2,b+1,5,1);Rr(x,'#c8462c',a-1,b+2,3,1);dot(x,'#c8462c',a,b+3);dot(x,'#f4f0e9',a-2,b);dot(x,'#f4f0e9',a+1,b+1)}else{Rr(x,'#c8462c',a-1,b-1,2,4);dot(x,'#c8462c',a-2,b+2,1,2);dot(x,'#f4f0e9',a-1,b)}}
if(k==='fliege'){if(fr){dot(x,'#2f4a8a',a-3,b,2,2);dot(x,'#2f4a8a',a+1,b,2,2);dot(x,'#5a7ac0',a-1,b,2,2)}else{dot(x,'#2f4a8a',a-1,b,2,3);dot(x,'#5a7ac0',a-1,b+1,1,1)}}
if(k==='schal'){if(fr){Rr(x,'#3a8a8a',a-3,b,7,2);dot(x,'#f4f0e9',a-2,b,1,2);dot(x,'#f4f0e9',a+1,b,1,2);Rr(x,'#3a8a8a',a+1,b+2,2,3)}else{Rr(x,'#3a8a8a',a-1,b-1,3,3);dot(x,'#f4f0e9',a,b-1,1,3);Rr(x,'#3a8a8a',a-2,b+1,1,3)}}
}
function accGlasses(x,es,fr){es.forEach(([a,b])=>{Rr(x,'#1b1611',a-1,b,3,2);dot(x,'#6a8ae0',a-1,b)});if(fr&&es.length===2){const[p,q]=es;Rr(x,'#1b1611',p[0]+2,p[1],q[0]-p[0]-3,1)}}
const AAC={};
function aSprA(a,pose,flip){const acc=a.acc||{};const ks=Object.values(acc).filter(Boolean);if(!ks.length)return aSpr(a.sp,a.c,pose,flip,a.col);
const k=[a.sp,a.c,pose,flip?1:0,a.col?1:0,acc.h,acc.n,acc.e].join();if(AAC[k])return AAC[k];
if(flip)return AAC[k]=flipC(aSprA(a,pose,0));
const b=aSpr(a.sp,a.c,pose,0,a.col),c=cv(b.width,b.height+4),x=c.getContext('2d');x.drawImage(b,0,4);x.translate(0,4);const A=anc(a.sp,a.c,pose);
if(acc.n)accDraw(x,acc.n,A.n,A.fr);if(acc.e)accGlasses(x,A.e,A.fr);if(acc.h)accDraw(x,acc.h,A.h,A.fr);return AAC[k]=c}
const APC={};function portraitA(a){const acc=a.acc||{};if(!Object.values(acc).some(Boolean))return portrait(a.sp,a.c,a.col);const pose=a.sp==='rab'||a.sp==='hed'?'walk0':'sit';const k=a.id+pose+JSON.stringify(acc)+a.c;if(APC[k])return APC[k];const s=aSprA(a,pose,0),c=cv(s.width*4,s.height*4),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(s,0,0,c.width,c.height);return APC[k]=c.toDataURL()}
const ACU={};function accU(k){if(ACU[k])return ACU[k];const c=cv(12,12),x=c.getContext('2d');if(ACC[k].s==='e')accGlasses(x,[[4,5],[8,5]],1);else accDraw(x,k,[6,ACC[k].s==='h'?8:4],1);const o=cv(48,48),y=o.getContext('2d');y.imageSmoothingEnabled=false;y.drawImage(c,0,0,48,48);return ACU[k]=o.toDataURL()}
