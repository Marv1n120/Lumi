/* ===== Försterhütte und Höhleneingang draußen: neu und detailliert ===== */
const clamp255=v=>v<0?0:v>255?255:v;
/* Rundstamm-Reihe: Licht oben, Schatten unten, Rinde */
function logRow(x,X0,Y0,W,H,sd,base){hdPut(x,X0,Y0,W,H,(i,j)=>{const t=(j-Y0+.5)/H,sh=Math.sin(t*Math.PI),n=hdNoise(i/4,j/1.6,sd),n2=hdNoise(i/1.3,j/1.3,sd+3);let v=.45+sh*.55+(n-.5)*.28+(n2>.8?.1:0)-(n2<.1?.12:0);if(t>.86)v*=.55;return[clamp255(base[0]*v),clamp255(base[1]*v),clamp255(base[2]*v)]})}
function logEnd(x,cx,cy,r){E(x,'#3a2414',cx,cy,r+1,r*.82+1);E(x,'#c89a62',cx,cy,r,r*.82);E(x,'#a87a4a',cx,cy,r*.66,r*.54);E(x,'#c89a62',cx,cy,r*.4,r*.32);dot(x,'#6a4428',cx-1|0,cy|0,2,1)}
function stoneWall(x,X0,Y0,W,H,sd,wi){hdPut(x,X0,Y0,W,H,(i,j)=>{const row=Math.floor((j-Y0)/4),off=(row%2)*3,col=Math.floor((i-X0+off)/7),e=(j-Y0)%4===0||(i-X0+off)%7===0;const h=hdH(col,row,sd),v=.55+(h-.5)*.35+(hdNoise(i/3,j/3,sd)-.5)*.2;if(e)return[52,50,46];if(wi&&(j-Y0)%4===1&&h>.5)return[230,236,242];return[118*v+30,114*v+30,104*v+28]})}
function shingles(x,pts,sd,wi,S){const[x0,y0,x1,y1]=[Math.min(pts[0],pts[6]),pts[5],Math.max(pts[2],pts[4]),pts[1]];
 const inside=(px,py)=>{let c=false;for(let i=0,j=pts.length-2;i<pts.length;j=i,i+=2){const xi=pts[i],yi=pts[i+1],xj=pts[j],yj=pts[j+1];if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))c=!c}return c};
 hdPut(x,x0,y0,x1-x0,y1-y0+1,(i,j)=>{if(!inside(i+.5,j+.5))return null;const row=Math.floor((j-y0)/4),off=(row%2)*3,col=Math.floor((i-x0+off)/6),ty=(j-y0)%4,tx=(i-x0+off)%6;
  const h=hdH(col,row,sd),mo=hdNoise(i/7,j/5,sd+4),sn=wi&&(j-y0)/(y1-y0)<.9;
  if(sn){if(ty===3)return[200,212,224];return[236+h*10,242+h*6,250]}
  let v=.62+(h-.5)*.4-(ty===3?.32:0)+(ty===0?.12:0)-(tx===0?.18:0);const moss=!wi&&mo>.6;
  if(moss)return[clamp255(64*v+10),clamp255(96*v+16),clamp255(48*v+8)];const R=S==='he'?[112,78,56]:[96,70,56];return[clamp255(R[0]*v),clamp255(R[1]*v),clamp255(R[2]*v)]})}
function hutExt(x){const[a,b]=W3.HUT,S=season(),wi=S==='wi',W=typeof wlS==='function'?wlS():{},fixd=W.st>=6||W.fen;
 // Boden um die Hütte: festgetretene Erde und Trittsteine
 hdPut(x,a-64,b-10,128,28,(i,j,d,k)=>{const q=((i-a)/62)**2+((j-b-2)/14)**2;if(q>1)return null;const f=.9+(hdNoise(i/4,j/4,3)-.5)*.08;return wi?[d[k]*f,d[k+1]*f,d[k+2]*f]:[d[k]*.88*f+10,d[k+1]*.84*f+6,d[k+2]*.78*f+2]});
 [[a-2,b+8,6],[a+6,b+15,5],[a-5,b+22,5]].forEach(([p,q,w])=>{E(x,'#3a3836',p,q+1,w,w*.5);E(x,'#8a8680',p,q,w,w*.5);E(x,'#a8a49c',p-1,q-1,w*.6,w*.25);if(wi)E(x,'#f0f4f8',p,q-1,w*.8,w*.3)});
 // Schatten
 x.fillStyle='rgba(0,0,0,.32)';x.fillRect(a-46,b-2,94,6);
 // Holzunterstand links
 Rr(x,'#3a2414',a-66,b-30,3,30);Rr(x,'#3a2414',a-46,b-30,3,30);Pg(x,'#4a3020',[a-70,b-30,a-42,b-34,a-42,b-30,a-70,b-26]);if(wi)Pg(x,'#eef3f8',[a-70,b-31,a-42,b-35,a-42,b-33,a-70,b-29]);
 for(let k=0;k<4;k++)for(let q=0;q<3;q++)logEnd(x,a-60+q*7+(k%2)*3,b-4-k*6,3);
 // Hackklotz mit Axt
 E(x,'#2a1a10',a-76,b+4,7,2.6);Rr(x,'#5a3820',a-82,b-6,12,10);E(x,'#c89a62',a-76,b-6,6,2.2);E(x,'#a87a4a',a-76,b-6,3,1.1);St(x,'#6a4428',1.6,[a-76,b-7,a-71,b-17]);Pg(x,'#9aa0a8',[a-73,b-17,a-67,b-19,a-68,b-14]);dot(x,'#d8dce0',a-71,b-19,3,1);
 // Fundament
 stoneWall(x,a-42,b-9,84,9,5,wi);
 // Wand aus Rundstämmen
 const base=S==='he'?[122,82,52]:[108,74,48];for(let k=0;k<6;k++)logRow(x,a-40,b-15-k*6,80,6,11+k,base);
 for(let k=0;k<6;k++){logEnd(x,a-42,b-12-k*6,3.2);logEnd(x,a+42,b-12-k*6,3.2)}
 // Giebel über der Wand
 hdPut(x,a-36,b-60,72,15,(i,j)=>{const t=(b-45-j)/15;if(Math.abs(i-a)>36-t*36)return null;const pl=Math.floor((i-a+36)/5),e=(i-a+36)%5===0;const v=.55+(hdH(pl,1,3)-.5)*.3+(hdNoise(i/2,j/6,4)-.5)*.2;return e?[50,32,20]:[base[0]*v+12,base[1]*v+8,base[2]*v+4]});
 Rr(x,'#2a1a10',a-3,b-58,6,6);Rr(x,'#e8c070',a-2,b-57,4,4);if(!fixd)Rr(x,'#1a1420',a-2,b-57,4,4);
 // Tür
 Rr(x,'#2a1a10',a-9,b-38,18,30);for(let k=0;k<4;k++){const v=k%2?'#6a4428':'#7a5030';Rr(x,v,a-8+k*4,b-37,4,29);dot(x,'#4a2e18',a-8+k*4,b-37,1,29)}
 Rr(x,'#3a3a40',a-8,b-32,16,2);Rr(x,'#3a3a40',a-8,b-16,16,2);dot(x,'#8a8a92',a-7,b-32,1,1);dot(x,'#8a8a92',a+6,b-16,1,1);E(x,'#c8a050',a+5,b-24,1.4,1.4);
 St(x,'#9a9aa0',1.4,[a-4,b-42,a,b-46,a+4,b-42]);  // Hufeisen
 Rr(x,'#6a6560',a-12,b-9,24,3);Rr(x,'#8a8680',a-12,b-9,24,1);
 // Geweih über der Tür
 St(x,'#e8dcc0',1.2,[a-2,b-48,a-8,b-53,a-12,b-52]);St(x,'#e8dcc0',1.2,[a+2,b-48,a+8,b-53,a+12,b-52]);St(x,'#e8dcc0',1,[a-7,b-52,a-7,b-56]);St(x,'#e8dcc0',1,[a+7,b-52,a+7,b-56]);
 // Fenster links mit Laden und Blumenkasten
 const win=(wx,wy)=>{Rr(x,'#2a1a10',wx-1,wy-1,16,14);Rr(x,fixd?'#8ab0c8':'#3a4650',wx,wy,14,12);if(fixd){Rr(x,'#c8e0ec',wx+1,wy+1,5,3);Rr(x,'#2a1a10',wx+6,wy,2,12);Rr(x,'#2a1a10',wx,wy+5,14,2)}else{St(x,'#b8c8d0',.8,[wx+1,wy+1,wx+8,wy+7]);St(x,'#b8c8d0',.8,[wx+8,wy+7,wx+12,wy+2])}
  Rr(x,'#5a3c24',wx-6,wy,5,12);for(let k=0;k<3;k++)Rr(x,'#4a2e18',wx-6,wy+1+k*4,5,1);
  if(fixd){Rr(x,'#5a3c24',wx+15,wy,5,12);for(let k=0;k<3;k++)Rr(x,'#4a2e18',wx+15,wy+1+k*4,5,1)}else{Pg(x,'#5a3c24',[wx+16,wy+3,wx+21,wy+5,wx+20,wy+16,wx+15,wy+14])}
  Rr(x,'#4a2e18',wx-2,wy+12,18,3);if(!wi&&fixd){[2,6,10,13].forEach((o,i)=>{E(x,'#2e5a26',wx+o,wy+11,2,1.4);dot(x,['#e8556a','#f2c94c','#e8e4f0','#c86ad8'][i],wx+o,wy+9,2,2)})}if(wi)Rr(x,'#eef3f8',wx-2,wy+11,18,1)};
 win(a-32,b-38);win(a+18,b-38);
 // Laterne am Haken
 St(x,'#2a2a2e',1,[a+11,b-38,a+14,b-38,a+14,b-34]);Rr(x,'#2a2a2e',a+12,b-34,5,7);Rr(x,fixd?'#ffd86a':'#6a6a5a',a+13,b-33,3,5);
 // Regentonne rechts
 E(x,'#2a1a10',a+50,b+2,7,2.4);Rr(x,'#6a4428',a+44,b-12,12,14);for(let k=0;k<4;k++)Rr(x,k%2?'#7a5030':'#5e3c22',a+44+k*3,b-12,3,14);Rr(x,'#3a3a40',a+44,b-9,12,1);Rr(x,'#3a3a40',a+44,b-2,12,1);E(x,wi?'#dfe8f0':'#2a4a5a',a+50,b-12,6,1.6);
 // Dach
 const rp=[a-52,b-44,a+52,b-44,a+38,b-80,a-38,b-80];shingles(x,rp,21,wi,S);
 St(x,'#2a1a10',1.4,[a-52,b-44,a-38,b-80]);St(x,'#2a1a10',1.4,[a+52,b-44,a+38,b-80]); Rr(x,'#2a1a10',a-52,b-45,104,2);for(let i=a-50;i<a+50;i+=3)dot(x,'#1a120c',i,b-43,1,1);
 if(wi)for(let i=a-50;i<a+50;i+=7){const L=2+((i*7)%5);Pg(x,'#dfeaf2',[i,b-43,i+2,b-43,i+1,b-43+L])}
 Rr(x,'#3a2a20',a-40,b-82,80,3);Rr(x,'#5a4030',a-40,b-82,80,1);if(wi)Rr(x,'#f4f8fb',a-40,b-84,80,3);
 // Schornstein aus Stein
 stoneWall(x,a+18,b-98,12,20,9,wi);Rr(x,'#2a2826',a+17,b-100,14,3);Rr(x,'#5a5652',a+17,b-100,14,1);if(wi)Rr(x,'#f4f8fb',a+17,b-102,14,2)}
function caveExt(x){const{x:cx,y:cy}=WCAVE,S=season(),wi=S==='wi';
 // Felsbrocken rund um den Eingang
 const rock=(p,q,rx,ry,sd)=>hdPut(x,p-rx,q-ry,rx*2,ry*2,(i,j)=>{const u=(i-p)/rx,v=(j-q)/ry,d=(u*u+v*v)*(1+(hdNoise(i/5,j/5,sd+2)-.5)*.7)*(v>0?1+v*.6:1);if(d>1)return null;const n=hdNoise(i/4,j/4,sd),l=.55-u*.18-v*.3+(n-.5)*.3,crk=hdNoise(i/2,j/2,sd+5)>.83;if(d>.82)return[44,42,40];if(wi&&v<-.45&&n>.35)return[236,242,248];if(!wi&&v<-.3&&hdNoise(i/5,j/3,sd+9)>.62)return[70,104,54];let k=crk?.65:1;return[clamp255((118*l+40)*k),clamp255((114*l+38)*k),clamp255((106*l+34)*k)]});
 rock(cx-34,cy-34,16,20,3);rock(cx+34,cy-32,15,22,4);rock(cx-30,cy-6,12,8,5);rock(cx+30,cy-6,13,8,6);rock(cx,cy-52,30,9,7);rock(cx-46,cy-2,8,5,8);rock(cx+48,cy-1,7,5,9);
 // dunkler Eingang mit Tiefe
 hdPut(x,cx-24,cy-46,48,46,(i,j)=>{const q=((i-cx)/22)**2+((j-cy+2)/34)**2;if(q>=1||j>=cy)return null;const dk=Math.sqrt(q);return[Math.round(8+dk*26),Math.round(6+dk*22),Math.round(8+dk*20)]});
 // Stützbalken von Anton
 Rr(x,'#3a2414',cx-22,cy-40,5,40);Rr(x,'#5a3820',cx-21,cy-40,2,40);Rr(x,'#3a2414',cx+17,cy-40,5,40);Rr(x,'#5a3820',cx+18,cy-40,2,40);
 Rr(x,'#3a2414',cx-26,cy-45,52,6);Rr(x,'#6a4428',cx-26,cy-45,52,2);dot(x,'#8a8a92',cx-20,cy-43,2,2);dot(x,'#8a8a92',cx+18,cy-43,2,2);if(wi)Rr(x,'#f4f8fb',cx-27,cy-47,54,2);
 // Wurzeln oder Eiszapfen über dem Eingang
 for(let k=0;k<9;k++){const p=cx-18+k*4.5,L=3+(k*5)%7;if(wi)Pg(x,'#dfeaf2',[p-1,cy-39,p+1,cy-39,p,cy-39+L]);else St(x,'#3a2a1c',1,[p,cy-39,p+((k%3)-1),cy-39+L])}
 // Laterne am Pfosten und Wegweiser
 St(x,'#2a2a2e',1,[cx+22,cy-30,cx+27,cy-30,cx+27,cy-26]);Rr(x,'#2a2a2e',cx+25,cy-26,5,7);Rr(x,'#e8c070',cx+26,cy-25,3,5);
 // Steinmännchen
 [[cx-44,cy+8,5,3],[cx-44,cy+4,4,2.4],[cx-44,cy+1,3,1.8]].forEach(([p,q,rx,ry])=>{E(x,'#4a4846',p,q+1,rx,ry);E(x,'#9a968e',p,q,rx,ry)});
 // Geröll vorm Eingang
 for(let k=0;k<14;k++){const p=cx-20+((k*37)%40),q=cy+2+((k*13)%8);E(x,'#5a5652',p,q+1,1.8,1);E(x,'#8a8680',p,q,1.6,1)}}
{const _wbS=waldBg;waldBg=function(){const c=_wbS(),x=c.getContext('2d');try{caveExt(x);hutExt(x)}catch(e){}return c}}
/* Rauch aus dem Schornstein, Fensterlicht am Abend */
{const _mlS=moreList;moreList=function(list){_mlS(list);if(scene!=='wald')return;const W=typeof wlS==='function'?wlS():{},[a,b]=W3.HUT,now=performance.now()/1000;
 if(W.ofen)list.push({y:b-1,f:()=>{for(let k=0;k<6;k++){const t=(now*.35+k/6)%1,sx=a+24+Math.sin(t*6+k)*3+t*10,sy=b-100-t*40;X.fillStyle=`rgba(220,222,226,${(1-t)*.45})`;X.beginPath();X.arc(sx,sy,2+t*5,0,7);X.fill()}}});
 const ph=phase();if((W.st>=6||W.ofen)&&(ph==='abend'||ph==='nacht'))list.push({y:b,f:()=>{X.fillStyle='rgba(255,200,110,.55)';X.fillRect(a-32,b-38,14,12);X.fillRect(a+18,b-38,14,12)}})}}
{const _lw=LIGHTS.wald||[];const[a,b]=W3.HUT;_lw.push([a+14,b-30,26],[WCAVE.x+27,WCAVE.y-22,22]);LIGHTS.wald=_lw}
{const _solS=solids;solids=function(s){const R=_solS(s);if(s!=='wald')return R;const[a,b]=W3.HUT;return R.concat([[a-72,b-8,a-40,b+1],[a-84,b-6,a-68,b+4],[a+42,b-10,a+58,b+2]])}}
{const _wgS=H.wlgo;H.wlgo=v=>{const W=wlS(),k=[W.st,W.ofen,W.fen].join();_wgS(v);if([W.st,W.ofen,W.fen].join()!==k)RB.wald=null}}

/* ===== Innenraum Försterhütte: neu, detailliert ===== */
hutBg=function(){const W=wlS(),S=season(),wi=S==='wi',c=RB.huette||(RB.huette=cv(300,190)),x=c.getContext('2d'),r=rng(77),fin=W.st>=6;x.clearRect(0,0,300,190);
 // Dielenboden mit Maserung
 hdPut(x,0,56,300,134,(i,j)=>{const row=Math.floor((j-56)/9),off=(row*37)%50,pl=Math.floor((i+off)/50),ty=(j-56)%9,tx=(i+off)%50;const h=hdH(pl,row,4),g=hdNoise(i/14,j/1.2+row*3,row+2),g2=hdNoise(i/3,j/.8,row+7);
  let v=.62+(h-.5)*.22+(g-.5)*.2+(g2>.82?-.08:0);if(ty===8)return[52,34,22];if(ty===0)v+=.08;if(tx===0)return[60,40,26];if((tx===3||tx===46)&&ty===4)return[40,36,34];
  const wear=Math.exp(-(((i-150)/44)**2))*Math.max(0,(j-90)/100)*.12;v+=wear;return[clamp255(170*v),clamp255(118*v),clamp255(78*v)]});
 // Licht vom Fenster auf dem Boden
 if(W.fen){x.fillStyle='rgba(255,236,190,.16)';Pg(x,x.fillStyle,[196,56,236,56,206,150,150,150]);x.fillStyle='rgba(255,236,190,.1)';Pg(x,x.fillStyle,[204,56,228,56,196,130,166,130])}
 // Wand: Rundstämme mit Lehmfugen
 for(let k=0;k<7;k++){logRow(x,0,k*8,300,7,40+k,[128,86,54]);Rr(x,'#b8a080',0,k*8+7,300,1);for(let a=10+k*13%30;a<300;a+=37+(k*11)%17)dot(x,'#a89070',a,k*8+7,4,1)}
 for(let k=0;k<7;k++){logEnd(x,2,k*8+3.5,3.4);logEnd(x,298,k*8+3.5,3.4)}
 Rr(x,'#2a1a10',0,55,300,2);Rr(x,'#4a3020',0,57,300,1);
 // Deckenbalken mit Kräuterbündeln
 Rr(x,'#3a2414',0,0,300,4);Rr(x,'#5a3820',0,3,300,1);
 [[60,'#6a8a4a'],[72,'#8a7a4a'],[84,'#7a9a5a'],[230,'#a86a8a'],[242,'#6a8a4a']].forEach(([a,k],i)=>{St(x,'#8a7a5a',.6,[a,4,a,8]);Pg(x,k,[a-3,8,a+3,8,a+1,18,a-1,18]);dot(x,'#c8b080',a-2,8,4,1);if(i%2)dot(x,'#d8a0c0',a,16,1,1)});
 // Fenster mit Laibung und Blick nach draußen
 Rr(x,'#2a1a10',190,10,50,36);Rr(x,'#5a3820',192,12,46,32);
 hdPut(x,196,15,38,26,(i,j)=>{const t=(j-15)/26;let R=wi?200+t*20:150+t*40,G=wi?214+t*16:190+t*30,B=wi?230:220-t*20;const tr=Math.abs(((i-196)%13)-6)<(j-15)*.35&&j>22;if(tr){R=wi?(hdNoise(i,j,2)>.5?236:60):40;G=wi?(hdNoise(i,j,2)>.5?242:90):80;B=wi?(hdNoise(i,j,2)>.5?248:70):50}if(j>36){R=wi?240:90;G=wi?244:130;B=wi?248:70}return[R,G,B]});
 if(W.fen){Rr(x,'#3a2414',214,15,2,26);Rr(x,'#3a2414',196,27,38,2);Rr(x,'#e8f4fa',198,17,6,3);dot(x,'#ffffff',218,18,3,1)}else{x.fillStyle='rgba(30,40,46,.55)';x.fillRect(196,15,38,26);St(x,'#d8e4ea',1,[198,16,214,30]);St(x,'#d8e4ea',1,[214,30,207,41]);St(x,'#d8e4ea',1,[214,30,233,21]);Rr(x,'#7a5030',194,25,42,4);Rr(x,'#5a3820',194,28,42,1);dot(x,'#9a9aa0',196,26,1,1);dot(x,'#9a9aa0',233,26,1,1)}
 Rr(x,'#6a4428',188,44,54,4);Rr(x,'#8a5a36',188,44,54,1);
 // Fensterbank: Topfpflanze und Kerze
 Rr(x,'#a8583a',196,38,8,6);Rr(x,'#c8704a',196,38,8,1);E(x,'#3e7030',200,35,5,3);E(x,'#5a9a40',199,34,3,2);Rr(x,'#e8dcc0',226,37,3,7);dot(x,fin?'#ffd86a':'#6a5a4a',227,35,1,2);
 // Aufgabenbrett: Kork mit Zetteln und Nadeln
 Rr(x,'#4a2e18',72,10,48,36);hdPut(x,74,12,44,32,(i,j)=>{const n=hdNoise(i/1.5,j/1.5,6);return[176+n*30,130+n*24,84+n*18]});
 [[77,14,12,13,'#f4ecd8',1],[91,16,11,10,'#fbf3c8',0],[104,13,11,14,'#f4ecd8',1],[79,29,13,12,'#e8f0f4',0],[95,28,12,13,'#f4ecd8',1],[108,30,8,10,'#f8d8d0',0]].forEach(([a,b,w,h,k,t])=>{Rr(x,'#00000030',a+1,b+1,w,h);Rr(x,k,a,b,w,h);for(let q=0;q<(h/3|0)-1;q++)Rr(x,'#9a8a7a',a+2,b+4+q*3,w-4-(q%2)*2,1);if(t){E(x,'#c86a3a',a+w/2,b+h-4,2,1.4)}dot(x,['#c8462c','#3a7ad8','#2a9a4a'][(a+b)%3],a+w/2|0,b+1,2,2)});
 // Karte vom Wald
 Rr(x,'#5a3820',146,12,38,28);hdPut(x,148,14,34,24,(i,j)=>{const n=hdNoise(i/4,j/4,8);if(n>.62)return[110,140,90];if(Math.abs(j-26-Math.sin(i/4)*3)<1)return[90,130,180];return[232,220,190]});St(x,'#a0522d',.8,[150,34,160,28,170,30,180,18]);dot(x,'#c8462c',178,18,2,2);Rr(x,'#6a5a4a',150,15,1,1);
 // Geweih, Hut und Mantel am Haken
 Rr(x,'#5a3820',256,14,14,8);E(x,'#7a5030',263,18,5,3);St(x,'#efe4c8',1.4,[259,15,253,8,250,4]);St(x,'#efe4c8',1.4,[267,15,273,8,276,4]);St(x,'#efe4c8',1,[255,10,251,10]);St(x,'#efe4c8',1,[271,10,275,10]);St(x,'#efe4c8',1,[253,7,256,3]);St(x,'#efe4c8',1,[273,7,270,3]);
 Rr(x,'#3a2414',126,20,2,3);Pg(x,'#4a5a3a',[121,23,133,23,135,46,119,46]);Rr(x,'#3a4a2a',126,23,2,23);E(x,'#5a4030',127,20,7,2);Rr(x,'#5a4030',123,15,8,5);Rr(x,'#3a7a3a',123,18,8,1);
 // Regal mit Gläsern, Büchern, Nest
 Rr(x,'#4a2e18',236,26,58,3);Rr(x,'#4a2e18',236,42,58,3);Rr(x,'#6a4428',236,26,58,1);Rr(x,'#6a4428',236,42,58,1);
 [[240,'#c8a050',7],[249,'#7a9a5a',8],[259,'#a8503a',6],[267,'#d8c8a0',7],[276,'#6a8ab0',6],[284,'#c87a3a',7]].forEach(([a,k,h])=>{Rr(x,k,a,42-h,6,h);Rr(x,'#e8dcc0',a,42-h,6,1);Rr(x,'#5a3820',a+1,42-h-2,4,2);Rr(x,'rgba(255,255,255,.35)',a+1,43-h,1,h-2);Rr(x,'#f4ecd8',a+1,38,4,2)});
 [[239,'#8a3a2a'],[243,'#2a5a6a'],[247,'#6a6a2a'],[251,'#4a3a6a']].forEach(([a,k],i)=>{Rr(x,k,a,15+(i%2),4,11-(i%2));dot(x,'#e8c070',a+1,18,2,1)});Pg(x,'#6a3a2a',[255,26,259,16,262,17,258,26]);
 E(x,'#7a5a3a',272,22,7,3);E(x,'#9a7a4a',272,21,5,2);E(x,'#c8d8e0',270,20,1.4,1);E(x,'#c8d8e0',273,20,1.4,1);E(x,'#8a5a34',286,22,3,4);E(x,'#a8703a',286,22,2,3);
 // Ofen: Gusseisen mit Rohr, Kessel, Ofenplatte
 Rr(x,'#5a5652',6,70,54,14);Rr(x,'#7a7670',6,70,54,2);for(let a=8;a<58;a+=9)Rr(x,'#4a4642',a,72,1,12);
 Rr(x,'#1e1e22',23,0,10,34);Rr(x,'#3a3a42',23,0,2,34);[8,20].forEach(y=>Rr(x,'#2e2e34',22,y,12,2));
 hdPut(x,12,30,40,46,(i,j)=>{const t=(i-12)/40,l=.35+Math.sin(t*Math.PI)*.45-(t>.7?.1:0);return[clamp255(52*l+10),clamp255(52*l+10),clamp255(58*l+12)]});
 Rr(x,'#2a2a30',10,28,44,4);Rr(x,'#5a5a64',10,28,44,1);Rr(x,'#2a2a30',10,72,44,3);Rr(x,'#2a2a30',13,75,5,5);Rr(x,'#2a2a30',46,75,5,5);
 Rr(x,'#121216',19,44,26,22);Rr(x,'#4a4a54',19,44,26,2);for(let a=22;a<44;a+=4)Rr(x,'#3a3a42',a,46,1,19);Rr(x,'#8a8a94',41,53,3,3);
 if(!W.ofen){Rr(x,'#2a2424',21,58,22,6);dot(x,'#5a5a5a',25,60,3,2);dot(x,'#6a6a6a',33,61,2,2);St(x,'#8a6a5a',.8,[40,32,48,40])}
 E(x,'#3a3a40',32,26,8,3);Rr(x,'#4a4a52',25,20,14,7);E(x,'#5a5a64',32,20,7,2);St(x,'#3a3a40',1,[39,22,44,20]);St(x,'#2a2a30',1,[27,18,32,14,37,18]);
 // Holzkorb und Feuerholz
 Rr(x,'#6a4428',56,62,22,16);for(let a=56;a<78;a+=3)Rr(x,'#5a3820',a,62,1,16);Rr(x,'#8a5a36',56,62,22,2);for(let k=0;k<5;k++)logEnd(x,59+k*4,60-(k%2)*2,2.4);
 // Flickenteppich mit Fransen
 hdPut(x,94,114,112,44,(i,j)=>{const u=i-94,v=j-114;if(u<3||u>108||v<2||v>41){return[150,60,40]}const band=Math.floor(v/5),st=(u+v)%6<3;const P=[[176,72,50],[200,150,70],[110,60,40],[70,100,110],[176,72,50],[200,150,70],[110,60,40],[70,100,110]][band%8];const n=(hdNoise(i/2,j/2,5)-.5)*20;return[clamp255(P[0]+n+(st?10:0)),clamp255(P[1]+n+(st?8:0)),clamp255(P[2]+n)]});
 for(let a=96;a<206;a+=3){Rr(x,'#d8c8a0',a,111,1,3);Rr(x,'#d8c8a0',a,158,1,3)}
 if(!W.dust.every(v=>!v))for(let i=0;i<90;i++)dot(x,'rgba(180,165,145,.45)',94+r()*112|0,114+r()*44|0,2,1);
 // Tisch mit Maserung, Notizbuch, Tintenfass, Lampe, Becher
 E(x,'rgba(0,0,0,.3)',146,108,34,6);Rr(x,'#3a2414',120,100,4,10);Rr(x,'#3a2414',168,100,4,10);
 hdPut(x,116,80,60,22,(i,j)=>{const g=hdNoise(i/10,j/1.3,12),v=.62+(g-.5)*.25+(j<83?.1:0)-(j>98?.18:0);return[clamp255(150*v),clamp255(98*v),clamp255(60*v)]});Rr(x,'#3a2414',116,101,60,2);
 Rr(x,'#00000030',131,86,22,13);Rr(x,'#f4ecd8',130,84,10,12);Rr(x,'#ece0c4',140,84,10,12);Rr(x,'#8a3a2a',139,84,2,12);
 E(x,'#a8693a',134,89,3,1.6);Rr(x,'#a8693a',132,90,1,2);Rr(x,'#a8693a',136,90,1,2);for(let q=0;q<4;q++)Rr(x,'#9a8a7a',142,86+q*2,6-(q%2),1);
 Rr(x,'#1a1a2a',156,88,4,4);St(x,'#e8e0d0',.8,[158,88,163,80]);
 Rr(x,'#5a3820',163,92,9,3);Rr(x,'#c8a050',165,84,5,8);E(x,fin?'#ffe08a':'#d8c8a0',167.5,84,3,4);E(x,fin?'#fff6c8':'#e8dcc0',167.5,84,1.4,2);Rr(x,'#3a3a40',165,79,5,2);
 Rr(x,'#c8c0b0',122,88,5,5);Rr(x,'#a8a090',126,89,2,3);
 // Stühle
 const chair=(a,b,fl)=>{E(x,'rgba(0,0,0,.25)',a+6,b+14,8,2);Rr(x,'#4a2e18',a,b+8,13,3);Rr(x,'#6a4428',a,b+8,13,1);Rr(x,'#3a2414',a+1,b+11,2,5);Rr(x,'#3a2414',a+10,b+11,2,5);Rr(x,'#4a2e18',fl?a+11:a,b-4,2,13);Rr(x,'#4a2e18',fl?a+11:a,b-4,2,2)};chair(100,96,0);chair(180,96,1);
 // Bett mit geschnitztem Kopfteil und Quilt
 Rr(x,'#3a2414',246,86,50,12);Rr(x,'#5a3820',248,88,46,8);for(let a=252;a<292;a+=8)E(x,'#7a5030',a+3,92,2,2);
 Rr(x,'#3a2414',246,96,50,58);Rr(x,'#e8e0d0',250,98,42,12);Rr(x,'#f4f0e8',252,99,18,8);Rr(x,'#f4f0e8',272,99,18,8);
 hdPut(x,250,110,42,40,(i,j)=>{const cx=Math.floor((i-250)/7),cy=Math.floor((j-110)/7),e=(i-250)%7===0||(j-110)%7===0;const P=fin?[[176,72,50],[70,120,90],[200,160,80],[80,110,150],[150,90,130]]:[[110,104,90],[96,92,80],[120,112,96]];const k=P[(cx*3+cy*5)%P.length],n=(hdNoise(i/1.5,j/1.5,3)-.5)*14;if(e)return[k[0]*.7,k[1]*.7,k[2]*.7];return[clamp255(k[0]+n),clamp255(k[1]+n),clamp255(k[2]+n)]});
 Rr(x,'#3a2414',246,150,50,4);
 E(x,'#7a6a5a',232,150,14,5);E(x,'#9a8a78',231,149,11,3.6);
 // Truhe mit Eisenbändern
 E(x,'rgba(0,0,0,.3)',34,163,20,3);hdPut(x,16,138,36,24,(i,j)=>{const g=hdNoise(i/8,j/1.4,14),v=.55+(g-.5)*.25+(j<142?.12:0);return[clamp255(140*v),clamp255(92*v),clamp255(58*v)]});
 Rr(x,'#3a3a42',16,146,36,2);[19,47].forEach(a=>Rr(x,'#3a3a42',a,138,3,24));Rr(x,'#c8a050',32,145,4,5);dot(x,'#5a4a20',33,147,2,1);for(const a of[20,48])for(const b of[141,151,158])dot(x,'#8a8a94',a,b,1,1);
 // Tür unten
 Rr(x,'#2a1a10',128,182,44,8);for(let k=0;k<5;k++)Rr(x,k%2?'#6a4428':'#7a5030',130+k*8,183,8,7);Rr(x,'#c8a050',165,185,2,2);
 // Spinnweben
 if(W.dust[0])web(x,8,8,1);if(W.dust[1])web(x,292,8,-1);
 // Schatten in den Ecken
 const vg=x.createRadialGradient(150,110,60,150,110,200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,10,4,.35)');x.fillStyle=vg;x.fillRect(0,0,300,190);
 return c};
RB.huette=null;

/* ===== Höhle innen: neu, detailliert ===== */
const CED=(()=>{const D=new Uint8Array(520*300);for(let y=0;y<300;y++)for(let x=0;x<520;x++){if(!cIn(x,y)){let d=0;for(let q=1;q<=26;q++)if(cIn(x,y+q)){d=q;break}D[y*520+x]=d?100+d:0}else{let e=12;for(let d=1;d<12;d++)if(!cIn(x,y-d)||!cIn(x-d,y)||!cIn(x+d,y)||!cIn(x,y+d)){e=d;break}D[y*520+x]=e}}return D})();
caveBg=function(){const c=RB.hoehle||(RB.hoehle=cv(520,300)),x=c.getContext('2d'),r=rng(91),S=season(),wi=S==='wi';
 hdPut(x,0,0,520,300,(i,j)=>{const e=CED[j*520+i];
  if(cIn(i,j)){if(cPool(i,j))return null;const n=hdNoise(i/9,j/7,3),n2=hdNoise(i/2.4,j/2.4,8),cr=Math.abs(hdNoise(i/16,j/16,12)-.5)<.012;let v=64+n*26+(n2>.8?12:0)-(n2<.14?12:0)-(12-e)*4;if(cr)v-=22;
   const ent=Math.max(0,1-Math.hypot(i-80,j-300)/120);const moss=ent>.2&&hdNoise(i/5,j/5,20)>.58;if(moss&&!wi)return[clamp255(v*.6+10),clamp255(v*.9+16),clamp255(v*.5)];return[clamp255(v+6+ent*20),clamp255(v+ent*18),clamp255(v-7+ent*10)]}
  if(e>100){const d=e-100,f=1-d/26,n=hdNoise(i/4,j/10,4),strata=Math.sin(j/2.6+n*5+i/40)*.5+.5,crk=hdNoise(i/3,j/7,9)>.84;let v=48+f*52+n*16+strata*14;if(d<=2)v+=24;if(crk)v-=26;
   const wet=hdNoise(i/2,j/14,15)>.75&&d>4;return[clamp255(v+(wet?-6:6)),clamp255(v+(wet?2:0)),clamp255(v+(wet?10:-6))]}
  const n=hdNoise(i/6,j/12,4);const v=18+n*16;return[v+2,v-1,v+3]});
 // Lichtschacht am Eingang mit Staub
 const g=x.createLinearGradient(80,300,80,210);g.addColorStop(0,'rgba(226,234,210,.32)');g.addColorStop(1,'rgba(226,234,210,0)');Pg(x,g,[44,300,116,300,106,214,62,214]);
 for(let i=0;i<10;i++){const a=50+i*7;St(x,'#3a2a1c',1,[a,226,a+((i*7)%5)-2,232+(i*5)%9,a+((i*3)%5)-2,238+(i*7)%10]);if(!wi&&i%3===0)E(x,'#3e6a30',a,232,2,1.4)}
 if(wi)for(let i=0;i<8;i++){const a=52+i*8,L=4+(i*5)%6;Pg(x,'#dfeaf2',[a-1,226,a+1,226,a,226+L])}
 // See mit Tiefe und Ufersteinen
 const[px,py,rx,ry]=CPOOL;hdPut(x,px-rx,py-ry,rx*2,ry*2,(i,j)=>{const q=((i-px)/rx)**2+((j-py)/ry)**2;if(q>=1)return null;const dp=1-q,n=hdNoise(i/6,j/3,30);const R=30-dp*16+n*8,G=70-dp*24+n*12+dp*10,B=80-dp*14+n*10;if(q>.82)return[70,110,110];return[clamp255(R),clamp255(G),clamp255(B)]});
 for(let k=0;k<26;k++){const an=k/26*Math.PI*2,p=px+Math.cos(an)*(rx+2),q=py+Math.sin(an)*(ry+2),s=2+((k*7)%3);E(x,'#2a2826',p,q+1,s+1,s*.6+.6);E(x,'#7a7670',p,q,s,s*.6);E(x,'#9a968e',p-1,q-1,s*.5,s*.3)}
 for(let i=0;i<12;i++)Rr(x,'rgba(170,220,225,.55)',px-36+r()*72|0,py-14+r()*24|0,3+r()*6|0,1);
 // Tropfsteine: stehend, mit Glanz und Ring
 CSTAL.forEach(([a,b,s])=>{E(x,'rgba(0,0,0,.35)',a+2,b+2,s+3,2);hdPut(x,a-s-1,b-s*4-2,s*2+2,s*4+3,(i,j)=>{const t=(b-j)/(s*4),hw=s*(1-t)+.3;if(t<0||Math.abs(i-a)>hw)return null;const l=.5+(a-i)/s*.25+Math.sin(t*14)*.06;return[clamp255(150*l+50),clamp255(142*l+46),clamp255(128*l+40)]})});
 [[150,130,3],[160,134,2],[380,145,3],[470,232,4],[300,255,3]].forEach(([a,b,s])=>{if(!cIn(a,b))return;E(x,'rgba(0,0,0,.3)',a+1,b+1,s+2,1.4);Pg(x,'#8a8276',[a-s,b,a+s,b,a,b-s*3]);Pg(x,'#b0a698',[a-s+1,b,a,b,a,b-s*3+1])});
 // hängende Tropfsteine an den Wandkanten
 for(let i=0;i<90;i++){const a=4+r()*512|0;let b=-1;for(let y=4;y<296;y++)if(!cIn(a,y)&&cIn(a,y+1)){b=y;break}if(b<0)continue;const L=3+r()*11|0,w=1+(r()<.4?1:0);Pg(x,'#7a7268',[a-w-1,b-2,a+w+1,b-2,a,b-2+L]);dot(x,'#b0a89c',a-w,b-2,1,L-3)}
 // Höhlenmalerei auf glatter Fläche
 hdPut(x,70,24,84,24,(i,j)=>{const q=((i-112)/42)**2+((j-36)/12)**2;if(q>1)return null;const n=hdNoise(i/3,j/3,40);return[clamp255(150+n*24),clamp255(126+n*20),clamp255(100+n*14)]});
 const pa='#a8482a',pb='#6a2a18',pc='#c87a3a';
 [[84,36,1],[104,32,0],[128,38,1]].forEach(([a,b,an],i)=>{E(x,pa,a,b,6,2.6);Rr(x,pa,a-5,b+1,1,5);Rr(x,pa,a-2,b+2,1,4);Rr(x,pa,a+3,b+2,1,5);Rr(x,pa,a+5,b+1,1,4);Pg(x,pa,[a+4,b-1,a+8,b-5,a+9,b-1]);dot(x,pb,a+8,b-4,1,1);if(an){St(x,pb,1,[a+8,b-5,a+11,b-9,a+13,b-9]);St(x,pb,1,[a+8,b-5,a+6,b-9,a+4,b-10])}});
 E(x,pb,116,44,4,1.6);Rr(x,pb,113,45,1,3);Rr(x,pb,119,45,1,3);Pg(x,pb,[119,43,122,41,121,44]);
 [[144,32],[148,28],[92,44],[140,44]].forEach(([a,b])=>{E(x,pc,a,b,2.2,2.8);for(let k=-2;k<=2;k++)Rr(x,pc,a+k,b-5+Math.abs(k),1,3)});
 for(let k=0;k<7;k++)dot(x,pb,76+k*10,48,2,1);
 // Felsspalte mit Stroh, Federn und Pfotenabdrücken
 E(x,'#080606',270,48,14,10);E(x,'#140e0a',270,47,11,7);for(let i=0;i<12;i++)Rr(x,i%3?'#c8a868':'#a88a50',258+r()*24|0,53+r()*4|0,4,1);dot(x,'#e8e4dc',262,52,2,1);dot(x,'#d8d0c0',279,53,2,1);
 [[268,64],[273,70],[267,76],[272,82]].forEach(([a,b])=>{E(x,'#3a3632',a,b,1.4,1.2);dot(x,'#3a3632',a-1,b-2,1,1);dot(x,'#3a3632',a+1,b-2,1,1)});
 // Kristalle mit Facetten
 const krist=(a,b,h,w,k1,k2)=>{Pg(x,k1,[a-w,b,a,b+2,a+w,b,a+w*.6,b-h*.7,a,b-h]);Pg(x,k2,[a,b+2,a+w,b,a+w*.6,b-h*.7,a,b-h]);St(x,'rgba(255,255,255,.7)',.6,[a-w*.4,b-2,a-w*.1,b-h*.8])};
 [[418,42,12,3,'#7a4ab8','#b48af0'],[426,40,18,4,'#8a5ac8','#c8a0f8'],[436,44,10,3,'#4a8ac8','#8ac8f0'],[446,40,22,5,'#9a6ad8','#d8b8ff'],[458,42,14,3,'#5a9ad8','#a0d8f8'],[466,44,9,3,'#8a5ac8','#c8a0f8'],[452,48,7,2,'#7a4ab8','#b48af0']].forEach(v=>krist(...v));
 [[414,70],[468,64],[456,96]].forEach(([a,b])=>krist(a,b,6,2.4,'#7a4ab8','#c8a0f8'));
 // Antons Lager neben der Kiste: Schlafsack, Feuerstelle, Seil
 E(x,'rgba(0,0,0,.3)',176,138,14,4);Rr(x,'#4a6a4a',164,128,24,10);Rr(x,'#5a7a5a',164,128,24,3);E(x,'#8a7a5a',166,133,3,5);for(let a=168;a<188;a+=5)Rr(x,'#3a5a3a',a,128,1,10);
 for(let k=0;k<8;k++){const an=k/8*Math.PI*2;E(x,'#5a5652',248+Math.cos(an)*7,148+Math.sin(an)*4,2.2,1.6);E(x,'#8a8680',248+Math.cos(an)*7,147.5+Math.sin(an)*4,1.6,1)}St(x,'#1a1410',2,[244,148,252,147]);St(x,'#2a1e16',2,[246,146,251,150]);dot(x,'#6a3a2a',248,147,2,1);
 // Leuchtpilze in Gruppen, Kies, Pfützen, Laterne
 const pilz=(a,b,s)=>{Rr(x,'#e0e6d8',a,b-s,1,s+1);E(x,'#2a9a8a',a,b-s,s*.9+1,s*.5+.6);E(x,'#5ae8d0',a,b-s-.4,s*.7+.6,s*.35+.4);dot(x,'#d8fff4',a-1,b-s-1)};
 [[112,214,3],[118,220,2],[126,212,4],[132,222,2],[108,222,2],[121,226,3],[300,140,2],[306,146,3],[470,170,3],[476,176,2],[60,250,2],[66,254,3]].forEach(([a,b,s])=>pilz(a,b,s));
 for(let i=0;i<420;i++){const a=r()*520|0,b=r()*300|0;if(cIn(a,b)&&!cPool(a,b)){const s=r();if(s<.15){E(x,'#3a3632',a,b+1,2,1);E(x,'#8a8680',a,b,1.6,1)}else dot(x,s<.6?'#7a7268':'#4a443e',a,b,1,1)}}
 [[180,250,9,2],[320,180,7,2],[230,272,6,1.6]].forEach(([a,b,w,h])=>{E(x,'#1c2a30',a,b,w,h);E(x,'#3a5a62',a-1,b-.4,w*.7,h*.5);dot(x,'#a8d0d8',a-3,b-1,3,1)});
 Rr(x,'#2a2420',94,258,10,2);Rr(x,'#3a3020',96,260,6,9);Rr(x,'#c8a050',97,262,4,5);E(x,'#ffe08a',99,264,1.6,2);St(x,'#2a2420',1,[96,258,99,254,102,258]);
 return c};
RB.hoehle=null;
/* Glühwürmchen an der Decke, Nebel über dem See */
{const _mlC=moreList;moreList=function(list){_mlC(list);if(scene!=='hoehle')return;const now=performance.now()/1000;list.push({y:9999,f:()=>{for(let k=0;k<40;k++){const a=(k*97)%520,b=(k*53)%120+8;if(cIn(a,b))continue;const tw=.5+.5*Math.sin(now*1.7+k*2.3);if(tw<.35)continue;X.fillStyle=`rgba(150,240,220,${tw*.9})`;X.fillRect(a,b,1,1)}
  for(let k=0;k<4;k++){const t=(now*.05+k/4)%1;X.fillStyle=`rgba(200,230,235,${.07*Math.sin(t*Math.PI)})`;X.beginPath();X.ellipse(CPOOL[0]-40+t*80,CPOOL[1]-6-k*3,26,5,0,0,7);X.fill()}}})}}
/* Hindernisse für neue Möbel */
{const _soH=solids;solids=function(s){const R=_soH(s);if(s==='huette')return R.concat([[56,62,78,78],[100,104,113,112],[180,104,193,112],[6,70,60,84]]);if(s==='hoehle')return R.concat([[164,128,188,138],[240,144,256,152]]);return R}}

/* ===== Wochenmarkt und Hofmarkt: jeden Tag ein anderes Sortiment, ganz oben im Fenster ===== */
const trustSp=(L,n)=>{let c=0;G.an.forEach(a=>{if(L.includes(a.sp)){a.trust=Math.min(100,(a.trust||0)+n);c++}});return c};
const MKP={m0:[
 ['apf','Ein Korb Äpfel',20,'+25 Futter',()=>{G.futter+=25;return'+25 Futter'}],
 ['kar','Bund Möhren',25,'Kaninchen und Meerschweinchen: +8 Vertrauen',()=>{const c=trustSp(['rab','gp'],8);return c?`${c} Tiere freuen sich: +8 Vertrauen`:'Die Möhren liegen bereit, sobald ein Hase oder Meerschweinchen einzieht. +15 Futter'+((G.futter+=15)&&'')}],
 ['sal','Salatköpfe',18,'Schildkröten und Reptilien: +8 Vertrauen',()=>{const c=trustSp(['rep','tur'],8);G.futter+=c?0:12;return c?`${c} Tiere freuen sich: +8 Vertrauen`:'+12 Futter'}],
 ['hon','Glas Waldhonig',35,'+10 Herzen',()=>{G.herz+=10;return'+10 Herzen'}],
 ['eier','Eier vom Hof',30,'+40 Futter',()=>{G.futter+=40;return'+40 Futter'}],
 ['kra','Kräuterbund',15,'3 Kräuter (zum Versorgen verletzter Tiere)',()=>{const N=natS();N.inv.kraut=(N.inv.kraut||0)+3;return'+3 Kräuter in der Tasche'}],
 ['kae','Käse für die Hunde',28,'Hunde: +8 Vertrauen',()=>{const c=trustSp(['dog'],8);G.futter+=c?0:12;return c?`${c} Hunde freuen sich: +8 Vertrauen`:'+12 Futter'}],
 ['fis','Fisch vom Händler',28,'Katzen: +8 Vertrauen',()=>{const c=trustSp(['cat'],8);G.futter+=c?0:12;return c?`${c} Katzen freuen sich: +8 Vertrauen`:'+12 Futter'}],
 ['bee','Schale Beeren',22,'Igel und Vögel: +8 Vertrauen',()=>{const c=trustSp(['hed','owl'],8);G.futter+=c?0:12;return c?`${c} Tiere freuen sich: +8 Vertrauen`:'+12 Futter'}],
 ['kuer','Kürbis',30,'+20 Futter, +4 Herzen',()=>{G.futter+=20;G.herz+=4;return'+20 Futter, +4 Herzen'},['he','wi']],
 ['erd','Erdbeeren',24,'+6 Herzen, +10 Futter',()=>{G.herz+=6;G.futter+=10;return'+6 Herzen, +10 Futter'},['fr','so']],
 ['f','Sack Futter',45,'+50 Futter',()=>{G.futter+=50;return'+50 Futter'}],
 ['h','Selbstgestrickte Decken',50,'+15 Herzen',()=>{G.herz+=15;return'+15 Herzen'}]],
 m1:[['box','Lumi-Box',140,'Eine Überraschung',()=>{G.box=(G.box||0)+1;return'Eine Lumi-Box'}],['lk','10 Leckerli',50,'Geben ohne Wartezeit',()=>{G.it9.lk+=10;return'+10 Leckerli'}],
 ['f2','120 Futter (Großgebinde)',100,'Spart Geld',()=>{G.futter+=120;return'+120 Futter'}],['ball','Quietschball',45,'Lieblingsspielzeug',()=>{G.it9.ball=(G.it9.ball||0)+1;return'Ein Quietschball'}],
 ['stroh','Ballen Stroh',35,'+12 Herzen (frische Betten)',()=>{G.herz+=12;return'+12 Herzen'}],['zap','Tüte Tannenzapfen',20,'6 Tannenzapfen zum Anzünden',()=>{const N=natS();N.inv.zapfen=(N.inv.zapfen||0)+6;return'+6 Tannenzapfen'}],
 ['heu','Heu vom Bauern',40,'+60 Futter',()=>{G.futter+=60;return'+60 Futter'}]]};
function mkDay(k){const r=rng(hsh(k+'v2'+tKey())),S=season(),L=MKP[k].filter(q=>!q[5]||q[5].includes(S)).slice(),o=[];while(o.length<(k==='m0'?4:3)&&L.length)o.push(L.splice(Math.floor(r()*L.length),1)[0]);
 if(k==='m0'){const dk=Object.keys(DEKO).filter(q=>!DEKO[q].ev&&DEKO[q].p&&(!DEKO[q].s||DEKO[q].s.includes(S)));if(dk.length&&r()<.6){const q=dk[Math.floor(r()*dk.length)];o.push(['dk:'+q,DEKO[q].n+' (halber Preis)',Math.round(DEKO[q].p/2),'Deko fürs Tierheim',()=>{G.dinv[q]=(G.dinv[q]||0)+1;return`${DEKO[q].n} liegt im Lager (Bauen und Deko)`}])}}return o}
function mkHtml(k){const d=dayS(),T=G.taler;return`<div class="mkst"><h3 style="margin:6px 0 4px">${k==='m0'?'Heute an Rosis Stand':'Heute am Hofmarkt'}</h3><div class="alist">${mkDay(k).map(([id,n,p,t])=>{const got=d.got[k+id];return`<div class="arow"><span><b>${esc(n)}</b><br><span class="mut">${esc(t)}</span></span><button class="px${got?'':' grn'} sm" data-a="mkb2" data-v="${k}|${id}"${got||T<p?' disabled':''}>${got?'Gekauft':p+' Taler'}</button></div>`}).join('')}</div><p class="mut">Jeden Tag gibt es etwas anderes, jedes einmal am Tag.</p></div>`}
{const _o9M=DLG.o9;DLG.o9=k=>{let h=_o9M(k);if((k!=='m0'&&k!=='m1')||!h||!isOpen(k))return h;
 h=h.replace(/<div class="btns">(?:(?!<\/div>).)*data-a="mkb"[\s\S]*?<\/div>/,'').replace(/<p class="mut">Jeden Tag andere Angebote, jedes einmal am Tag\.<\/p>/,'');
 const i=h.indexOf('class="dh"');if(i>=0){const j=h.indexOf('</div></div></div>',i);if(j>=0)return h.slice(0,j+18)+mkHtml(k)+h.slice(j+18)}
 const t=h.indexOf('</h2>');return t>=0?h.slice(0,t+5)+mkHtml(k)+h.slice(t+5):mkHtml(k)+h}}
H.mkb2=v=>{const[k,id]=v.split('|'),q=mkDay(k).find(z=>z[0]===id),d=dayS();if(!q||d.got[k+id]||G.taler<q[2])return;G.taler-=q[2];d.got[k+id]=1;const m=q[4]();save();hud();renderD();toast(`${q[1]}: ${m}.`)};
