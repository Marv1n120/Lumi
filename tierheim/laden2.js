/* ===== Läden schöner: Dächer mit Tiefe, mehr Einzelheiten außen und innen ===== */
/* Dächer der Läden: aus flachen Trapezen werden Walmdächer, aus Giebeln Satteldächer, die nach hinten laufen */
function roofDeep(x,P,col,o){o=o||{};
 if(P.length===8&&P[1]===P[3]&&P[5]===P[7]&&P[1]-P[5]>=12&&!o.side){const[a,yb,b,,c,yt,d]=P;
  roof3(x,[a,yt,d,yt,a,yb],[a,yt],[a,yb],col,.1,{});roof3(x,[b,yb,c,yt,b,yt],[b,yb],[b,yt],col,-.2,{});
  roof3(x,[a,yb,b,yb,c,yt,d,yt],[a,yb],[b,yb],col,-.02,{});Rr(x,shade(col,-.45),d,yt-1,c-d,2);Rr(x,shade(col,.22),d,yt-1,c-d,1);return}
 if(P.length===12&&o.split!=null&&P[1]-P[3]>=18){const l=P[0],yb=P[1],c=P[2],top=P[3],r=P[4];const Dd=Math.max(16,Math.min(44,(top+14)/KY3));gable3(x,l+4,r-l-8,yb-3,yb-3-top,Dd,col,null,null,{});return}
 return RPD0(x,P,col,o)}
const RPD0=roofPoly;
{const _sf=shopFront;shopFront=function(x,k,B){if(!HDON())return _sf(x,k,B);roofPoly=roofDeep;try{_sf(x,k,B)}finally{roofPoly=RPD0}
 const c=B.x,X0=c-52,S=season();
 // Blumenkästen unter den oberen Fenstern, Bank und Waren vor dem Laden
 const box=(a,b,w)=>{Rr(x,'#2e1c10',a-1,b-1,w+2,5);Rr(x,'#8a5a30',a,b,w,3);Rr(x,'#a8703e',a,b,w,1);if(S==='wi'){Rr(x,'#ffffff',a,b-2,w,2);return}for(let q=a+1;q<a+w-1;q+=3){Rr(x,'#2f6a32',q,b-3,2,3);dot(x,['#e8556a','#f2c94c','#f4f0e9','#c9a6d8'][(q+k.length)%4],q,b-4,2,2)}};
 const W=typeof SHW==='function'&&SHW(k)||[[c-44,52,12,14],[c+32,52,12,14]];W.forEach(([a,b,w,h])=>{if(b<80)box(a-2,b+h+1,w+4)});
 const crate=(a,b,f)=>{Rr(x,'rgba(0,0,0,.2)',a+1,b+10,16,2);Rr(x,'#2e1c10',a-1,b-1,18,12);Rr(x,'#a8703e',a,b,16,10);Rr(x,'#7a4a26',a,b+4,16,1);Rr(x,'#c98a52',a,b,16,1);f(a,b)};
 const lantern=(a)=>{Rr(x,'#2a2a30',a,44,1,6);Rr(x,'#2e1c10',a-3,50,7,9);Rr(x,'#ffe08a',a-2,52,5,5);Rr(x,'#fff6c8',a-1,53,2,2);Rr(x,'#2a2a30',a-4,49,9,2)};
 if(k==='baeck'){crate(X0-14,104,(a,b)=>{E(x,'#c98a52',a+4,b+1,4,2.5);E(x,'#d9a05a',a+11,b+1,4,2.5);E(x,'#a8693a',a+8,b-1,3,2)});lantern(X0+104)}
 if(k==='gaert'){crate(X0+104,104,(a,b)=>{for(let q=0;q<4;q++){E(x,'#2f6a32',a+2+q*4,b-1,2.5,2.5);dot(x,['#e8556a','#f2c94c','#c9a6d8','#f4f0e9'][q],a+1+q*4,b-3,2,2)}})}
 if(k==='pfote'){crate(X0-14,104,(a,b)=>{Rr(x,'#c8462c',a+2,b-4,5,6);Rr(x,'#4f7fc0',a+9,b-3,5,5);dot(x,'#f4f0e9',a+3,b-2,3,1)});Rr(x,'#5a6a8a',X0+106,110,12,4);E(x,'#8ab8d6',X0+112,110,5,1.5)}
 if(k==='arzt'){lantern(X0-4);Rr(x,'#2e1c10',X0+102,96,16,20);Rr(x,'#f4f0e9',X0+103,97,14,18);Rr(x,'#3a9a5a',X0+108,100,4,10);Rr(x,'#3a9a5a',X0+105,103,10,4)}
 // Schatten unter dem Dachüberstand und am Boden
 Rr(x,'rgba(30,20,10,.18)',X0-4,117,W.length?112:104,3)}}
/* ---------- Läden innen: mehr Einrichtung ---------- */
function inDeco(s,c){const k=s.slice(3),x=c.getContext('2d'),S=season(),r=rng(hsh(s)+5);
 // weiche Schatten an den Wänden, Lichtflecken der Fenster
 for(let j=0;j<8;j++)Rr(x,`rgba(40,24,10,${(.16*(1-j/8)).toFixed(3)})`,6,70+j,340,1);
 for(let j=0;j<6;j++){Rr(x,`rgba(40,24,10,${(.12*(1-j/6)).toFixed(3)})`,6+j,70,1,100);Rr(x,`rgba(40,24,10,${(.12*(1-j/6)).toFixed(3)})`,345-j,70,1,100)}
 const sun=(a)=>{x.fillStyle='rgba(255,236,170,.13)';x.beginPath();x.moveTo(a,96);x.lineTo(a+34,96);x.lineTo(a+54,150);x.lineTo(a+20,150);x.fill()};
 if(phase()!=='nacht'){sun(64);sun(262)}
 // Hängelampen über der Theke
 const pend=(a,col)=>{Rr(x,'#2a2a30',a,0,1,16);Pg(x,'#2e1c10',[a-7,23,a+8,23,a+5,15,a-4,15]);Pg(x,col,[a-6,22,a+7,22,a+4,16,a-3,16]);Rr(x,shade(col,.25),a-3,16,7,1);E(x,'#fff2b0',a+.5,24,3,1.5);x.fillStyle='rgba(255,240,180,.08)';x.beginPath();x.moveTo(a-6,24);x.lineTo(a+7,24);x.lineTo(a+22,70);x.lineTo(a-21,70);x.fill()};
 // Fußmatte am Eingang
 Rr(x,'#2e1c10',151,155,50,14);Rr(x,'#8a6a3a',152,156,48,12);for(let q=154;q<198;q+=3)Rr(x,'#6e5028',q,157,1,10);
 const rug=(a,b,w,h,c1,c2,pat)=>{Rr(x,'rgba(0,0,0,.15)',a+2,b+2,w,h);Rr(x,shade(c1,-.35),a,b,w,h);Rr(x,c1,a+1,b+1,w-2,h-2);Rr(x,c2,a+3,b+3,w-6,1);Rr(x,c2,a+3,b+h-4,w-6,1);Rr(x,c2,a+3,b+3,1,h-6);Rr(x,c2,a+w-4,b+3,1,h-6);if(pat)pat(a,b,w,h);for(let q=a+2;q<a+w-2;q+=3){dot(x,c2,q,b-1,1,1);dot(x,c2,q,b+h,1,1)}};
 const fern=(a,b,big)=>{const z=big?1.3:1;Pg(x,'#2e1c10',[a-7*z,b-10*z,a+7*z,b-10*z,a+5*z,b,a-5*z,b]);Pg(x,'#b5603a',[a-6*z,b-9*z,a+6*z,b-9*z,a+4*z,b-1,a-4*z,b-1]);Rr(x,'#d0805a',a-6*z,b-9*z,12*z,1);for(let q=0;q<9;q++){const an=-Math.PI*.95+q*Math.PI*.95/8;x.strokeStyle=q%2?'#3f8238':'#2f6a32';x.lineWidth=2;x.beginPath();x.moveTo(a,b-10*z);x.quadraticCurveTo(a+Math.cos(an)*6*z,b-16*z,a+Math.cos(an)*11*z,b-10*z+Math.sin(an)*12*z);x.stroke()}};
 const sack=(a,b,t,col)=>{Pg(x,'#2e1c10',[a-1,b,a+15,b,a+14,b-16,a+11,b-19,a+3,b-19,a,b-16]);Pg(x,col||'#e8dcc0',[a,b-1,a+14,b-1,a+13,b-15,a+10,b-18,a+4,b-18,a+1,b-15]);Rr(x,shade(col||'#e8dcc0',-.15),a+10,b-15,3,13);Rr(x,'#8a6a3a',a+3,b-16,8,1);if(t)ptxt(x,t,a+2,b-11,'#5a3820')};
 const shelf=(a,b,w,items)=>{Rr(x,'#2e1c10',a-1,b,w+2,3);Rr(x,'#8a5a30',a,b,w,2);Rr(x,'#a8703e',a,b,w,1);Rr(x,'#5a3820',a+2,b+2,2,4);Rr(x,'#5a3820',a+w-4,b+2,2,4);items(a,b)};
 if(k==='baeck'){pend(130,'#c9a040');pend(222,'#c9a040');
  rug(112,116,128,30,'#a8382a','#e8c45a',(a,b,w,h)=>{for(let q=a+8;q<a+w-8;q+=12)for(let p=b+8;p<b+h-6;p+=10){dot(x,'#e8c45a',q,p,2,2);dot(x,'#6e2418',q+6,p+5,2,2)}});
  sack(316,168,null);sack(330,170,null,'#f4ecd8');Rr(x,'#2e1c10',290,150,22,20);Rr(x,'#a8703e',291,151,20,18);for(let q=0;q<3;q++){E(x,'#c98a52',296+q*5,150,3,2);E(x,'#a8693a',296+q*5,149,2,1)}
  // Brezel-Girlande und Kuchenständer auf der Theke
  x.strokeStyle='#5a3820';x.lineWidth=1;x.beginPath();x.moveTo(60,8);x.quadraticCurveTo(80,20,100,8);x.stroke();[[68,13],[80,16],[92,13]].forEach(([a,b])=>{x.strokeStyle='#b5703a';x.lineWidth=2;x.beginPath();x.arc(a-2,b,2.5,0,7);x.arc(a+2,b,2.5,0,7);x.stroke()});
  Rr(x,'#f4f0e9',224,80,14,1);Rr(x,'#d8d0c0',230,81,2,6);E(x,'#f2b8cc',231,77,6,3);E(x,'#fff6f8',231,75,6,1.5);dot(x,'#c8462c',230,73,2,2);fern(30,168,1)}
 if(k==='pfote'){pend(130,'#4f7fc0');pend(222,'#4f7fc0');
  rug(116,116,120,30,'#e8c45a','#b5483a',(a,b,w,h)=>{for(let q=a+12;q<a+w-8;q+=22)for(let p=b+9;p<b+h-6;p+=12){E(x,'#b5483a',q,p,2.5,2);[-3,0,3].forEach(o=>dot(x,'#b5483a',q+o-.5,p-4,2,2))}});
  // Futtertonnen und Hundebett
  [[44,150,'#c8462c'],[62,150,'#4f7fc0'],[80,150,'#3d8445']].forEach(([a,b,col])=>{Rr(x,'rgba(0,0,0,.2)',a,b+18,16,2);Rr(x,'#2e1c10',a-1,b-1,18,20);Rr(x,'#d8d0c0',a,b,16,18);Rr(x,col,a,b,16,4);Rr(x,'#c8bca4',a+3,b+8,10,5);dot(x,'#8a5a30',a+5,b+9,6,1);E(x,'#a8693a',a+8,b-1,6,2)});
  E(x,'#2e1c10',314,160,20,9);E(x,'#8a5a8a',314,159,19,8);E(x,'#c8a8d8',314,158,14,5);Rr(x,'#f4f0e9',300,146,26,8);ptxt(x,'NEU',304,148,'#b5483a');
  Rr(x,'#2e1c10',84,18,26,30);Rr(x,'#f4ecd8',85,19,24,28);ptxt(x,'ADOPT',86,22,'#b5483a');E(x,'#a8693a',97,36,6,5);dot(x,'#a8693a',92,30,3,3);dot(x,'#a8693a',100,30,3,3);
  Rr(x,'#bfe0f0',212,82,14,10);Rr(x,'#2e1c10',211,92,16,2);E(x,'#f2a03a',218,87,3,2)}
 if(k==='arzt'){pend(130,'#e8eef0');pend(222,'#e8eef0');
  rug(124,118,104,26,'#6a9ac8','#e8eef0',(a,b,w,h)=>{Rr(x,'#e8eef0',a+w/2-6,b+h/2-1,12,3);Rr(x,'#e8eef0',a+w/2-1.5,b+h/2-6,3,12)});
  // Wartestühle und Zeitschriften
  [[48,140],[66,140],[84,140]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.2)',a,b+16,14,2);Rr(x,'#2e1c10',a-1,b-1,16,9);Rr(x,'#3a9a5a',a,b,14,7);Rr(x,'#2e1c10',a-1,b+7,16,5);Rr(x,'#4fb06a',a,b+8,14,3);Rr(x,'#5a5a64',a+1,b+11,2,6);Rr(x,'#5a5a64',a+11,b+11,2,6)});
  Rr(x,'#2e1c10',104,150,14,16);Rr(x,'#c8bca4',105,151,12,14);[['#c8462c',0],['#4f7fc0',4],['#f2c94c',8]].forEach(([col,o])=>Rr(x,col,106+o,152,3,6));
  Rr(x,'#2e1c10',306,150,30,16);Rr(x,'#c8ccd0',307,151,28,14);Rr(x,'#8a9096',309,153,24,4);Rr(x,'#2a2a30',318,159,6,4);ptxt(x,'KG',318,159,'#bfe0f0');fern(290,170)}
 if(k==='gaert'){pend(130,'#3d8445');pend(222,'#3d8445');
  // Blumeneimer
  [[52,162],[70,164],[88,162],[106,164]].forEach(([a,b],q)=>{Rr(x,'rgba(0,0,0,.2)',a-6,b,12,2);Pg(x,'#2e1c10',[a-6,b-10,a+6,b-10,a+5,b,a-5,b]);Pg(x,'#8a9aa8',[a-5,b-9,a+5,b-9,a+4,b-1,a-4,b-1]);Rr(x,'#c8d4dc',a-5,b-9,10,1);
   const col=['#e8556a','#f2c94c','#c9a6d8','#f4f0e9'][q];for(let p=0;p<6;p++){x.strokeStyle='#3d7a3a';x.lineWidth=1;x.beginPath();x.moveTo(a,b-10);x.lineTo(a-5+p*2,b-19-(p%2)*3);x.stroke();dot(x,col,a-6+p*2,b-21-(p%2)*3,3,3);dot(x,shade(col,-.2),a-5+p*2,b-20-(p%2)*3,1,1)}});
  // Schubkarre
  Rr(x,'rgba(0,0,0,.2)',290,166,40,3);Pg(x,'#2e1c10',[292,148,326,148,322,160,296,160]);Pg(x,'#5a8a7a',[293,149,325,149,321,159,297,159]);E(x,'#5a3a22',301,149,5,2);E(x,'#5a3a22',312,149,6,2);E(x,'#2e1c10',300,164,4,4);E(x,'#5a5a64',300,164,2.5,2.5);St(x,'#8a5a34',2,[322,156,338,166]);
  rug(124,118,104,26,'#8a6a3a','#c8a868',(a,b,w,h)=>{for(let q=a+6;q<a+w-6;q+=4)Rr(x,'#7a5a2e',q,b+4,1,h-8)});
  Rr(x,'#2e1c10',84,18,22,26);Rr(x,'#f4ecd8',85,19,20,24);for(let q=0;q<4;q++){Rr(x,'#3d8445',88+q*4,30,1,8);dot(x,['#e8556a','#f2c94c','#c9a6d8','#f2b8cc'][q],87+q*4,27,3,3)}ptxt(x,'SAAT',87,21,'#3d6a2a')}
 c.__d3=1}
{const _inB3=inBg;inBg=function(s){const c=_inB3(s);if(HDON()&&c&&c.getContext)try{inDeco(s,c)}catch(e){c.__d3=1;console.error("inDeco",e)}return c}}
{const _sol3=solids;solids=function(s){const r=_sol3(s);if(s&&s.startsWith('in_')&&HDON()){const k=s.slice(3);
 if(k==='baeck')r.push([288,146,346,172],[16,150,44,172]);if(k==='pfote')r.push([42,148,98,170],[294,144,340,170]);if(k==='arzt')r.push([46,138,120,168],[280,148,340,170]);if(k==='gaert')r.push([44,146,114,166],[288,146,340,168])}return r}}
for(const k in RB)if(k==='ort'||k.startsWith('in_'))delete RB[k];
