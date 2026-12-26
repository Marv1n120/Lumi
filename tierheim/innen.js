/* ===== Wald: begehbare Försterhütte und Höhle, Waldaufgaben, Geschichte „Antons Geheimnis“ ===== */
function wlS(){G.wl=G.wl||{};const W=G.wl;W.st=W.st||0;W.dust=W.dust||[1,1,1,1,1];W.t=W.t||null;return W}
const wlFix=()=>{RB.huette=null;RB.hoehle=null};

/* ---------- Karten ---------- */
MAPS2.huette={w:300,h:190,n:'Alte Försterhütte'};
MAPS2.hoehle={w:520,h:300,n:'Höhle'};
LIGHTS.huette=[[146,84,40],[32,66,50]];
const CVE=[[80,262,60,34],[220,190,120,78],[110,90,80,44],[270,90,50,36],[400,200,100,70],[440,80,60,40],[160,130,40,30],[340,130,40,34],[150,240,50,30],[440,125,30,20]];
const CPOOL=[420,215,52,26],CSTAL=[[190,170,5],[262,226,5],[330,240,5],[120,150,4]];
const CM=(()=>{const w=520,h=300,m=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let o=0;for(const[a,b,rx,ry]of CVE)if(((x-a)/rx)**2+((y-b)/ry)**2<1){o=1;break}m[y*w+x]=o}return m})();
const cIn=(x,y)=>x>=0&&y>=0&&x<520&&y<300&&CM[(y|0)*520+(x|0)]===1;
const cPool=(x,y)=>((x-CPOOL[0])/CPOOL[2])**2+((y-CPOOL[1])/CPOOL[3])**2<1;
const CSOL=(()=>{const R=[];for(let y=0;y<300;y+=4){let s=-1;for(let x=0;x<=520;x+=4){const free=x<520&&cIn(x+2,y+2)&&!cPool(x+2,y+2);if(!free&&s<0)s=x;if((free||x===520)&&s>=0){R.push([s,y,x,y+4]);s=-1}}}CSTAL.forEach(([a,b,r])=>R.push([a-r,b-3,a+r,b+3]));R.push([200,112,232,128]);return R})();
{const _sol=solids;solids=function(s){if(s==='hoehle')return CSOL;if(s==='huette')return[[0,0,300,56],[0,0,6,190],[294,0,300,190],[0,184,130,190],[170,184,300,190],[12,40,52,80],[118,84,174,106],[248,96,294,152],[16,140,52,162],[236,44,292,60]];return _sol(s)}}
{const _sp=spawnFor;spawnFor=function(to,from){if(to==='huette')return[150,168];if(to==='hoehle')return[80,276];if(to==='wald'&&from==='huette')return[W3.HUT[0]+1,W3.HUT[1]+14];if(to==='wald'&&from==='hoehle')return[WCAVE.x,WCAVE.y+16];return _sp(to,from)}}
/* Eingänge im Wald */
{const _ob=objs;objs=function(s){const O=_ob(s);if(s==='wald')return O.map(o=>o.a==='hoehle'?{...o,a:'enter',v:'hoehle',lab:'Höhle'}:o.a==='w3'&&o.v==='huette'?{...o,a:'enter',v:'huette',lab:'Försterhütte'}:o);
 const W=wlS();
 if(s==='huette')return[{rc:[128,78,164,96],ap:[146,116],lab:'Notizbuch',lp:[146,72],a:'wl',v:'buch'},{rc:[12,26,52,80],ap:[40,92],lab:'Ofen',lp:[32,22],a:'wl',v:'ofen'},{rc:[194,12,236,44],ap:[214,68],lab:'Fenster',lp:[214,8],a:'wl',v:'fenster'},
  {rc:[74,12,118,46],ap:[96,68],lab:'Waldaufgaben',lp:[96,8],a:'wl',v:'brett'},{rc:[248,96,294,152],ap:[238,124],lab:'Bett',lp:[271,90],a:'wl',v:'bett'},{rc:[16,136,52,162],ap:[62,150],lab:'Truhe',lp:[34,130],a:'wl',v:'truhe'},
  {rc:[130,178,170,190],ap:[150,176],lab:'Zum Wald',lp:[150,182],a:'enter',v:'wald'}];
 if(s==='hoehle')return[{rc:[50,282,110,300],ap:[80,282],lab:'Zum Wald',lp:[80,290],a:'enter',v:'wald'},{rc:[70,24,152,48],ap:[110,72],lab:'Höhlenmalerei',lp:[110,18],a:'wl',v:'mal'},
  {rc:[254,34,288,58],ap:[270,74],lab:'Felsspalte',lp:[270,28],a:'wl',v:'bau'},{rc:[414,16,470,46],ap:[440,96],lab:'Kristalle',lp:[442,12],a:'wl',v:'kris'},
  {rc:[372,192,470,240],ap:[420,180],lab:'Unterirdischer See',lp:[420,246],a:'wl',v:'see'},{rc:[198,108,234,130],ap:[216,142],lab:W.st>=3?'Antons Kiste':'Alte Kiste',lp:[216,102],a:'wl',v:'kiste'},
  {rc:[104,200,142,226],ap:[140,206],lab:'Leuchtpilze',lp:[122,196],a:'wl',v:'pilz'}];
 return O}}
{const _ac=act;act=function(o){if(o&&o.a==='wl'){openD('wl',o.v);return}if(o&&o.a==='hsitz')wlProg('hsitz');return _ac(o)}}

/* ---------- Hütte zeichnen ---------- */
function hutBg(){const W=wlS(),c=RB.huette||(RB.huette=cv(300,190)),x=c.getContext('2d'),r=rng(77);x.clearRect(0,0,300,190);
 // Boden: Dielen
 for(let y=56;y<190;y+=7){const off=((y/7)|0)%2?18:0;for(let a=-off;a<300;a+=44){const t=r();Rr(x,t<.3?'#7a5236':t<.7?'#835a3c':'#8c6243',a,y,43,6);Rr(x,'#5a3a24',a+43,y,1,6);dot(x,'#4a2e1c',a+3,y+2);dot(x,'#4a2e1c',a+39,y+2)}Rr(x,'#5a3a24',0,y+6,300,1)}
 for(let i=0;i<500;i++){const a=r()*300|0,b=56+r()*130|0;dot(x,r()<.5?'#6e4a30':'#94694a',a,b,r()<.3?3:2,1)}
 // Wand: Baumstämme
 for(let y=0;y<56;y+=8){Rr(x,((y/8)|0)%2?'#6b4428':'#744a2c',0,y,300,8);Rr(x,'#8a5a36',0,y+1,300,1);Rr(x,'#3e2614',0,y+7,300,1);for(let a=4;a<300;a+=23+((y*7+a)%11))dot(x,'#5a3820',a,y+3,3,2)}
 Rr(x,'#3a2414',0,54,300,3);
 // Fenster
 Rr(x,'#4a2e1a',192,10,46,36);Rr(x,W.fen?'#a8c8d8':'#5a6a70',196,14,38,28);
 if(W.fen){Rr(x,'#d8ecf4',198,16,10,6);Rr(x,'#4a2e1a',214,14,2,28);Rr(x,'#4a2e1a',196,27,38,2)}else{St(x,'#c8d8e0',1,[200,16,214,30]);St(x,'#c8d8e0',1,[214,30,208,40]);St(x,'#c8d8e0',1,[214,30,230,22]);Pg(x,'#2a3438',[220,14,234,14,234,24])}
 Rr(x,'#6b4428',190,44,50,4);
 // Aufgabenbrett mit Zetteln
 Rr(x,'#5a3820',74,12,44,32);Rr(x,'#a07850',76,14,40,28);[[79,16,'#f4ecd8'],[93,18,'#e8d8b0'],[103,15,'#f4ecd8'],[82,28,'#e8d8b0'],[98,29,'#f4ecd8']].forEach(([a,b,k])=>{Rr(x,k,a,b,10,11);dot(x,'#c8462c',a+4,b);Rr(x,'#8a7a6a',a+2,b+4,6,1);Rr(x,'#8a7a6a',a+2,b+6,5,1)});
 // Karte vom Wald und Geweih
 Rr(x,'#e8dcc0',150,14,32,24);Rr(x,'#7fa06a',154,18,12,8);Rr(x,'#5a8ab0',168,26,8,6);St(x,'#a0522d',1,[156,32,176,18]);dot(x,'#c8462c',172,20,2,2);
 Rr(x,'#5a3820',252,16,14,6);St(x,'#e8dcc0',2,[254,16,248,6]);St(x,'#e8dcc0',2,[264,16,270,6]);St(x,'#e8dcc0',1,[250,10,246,10]);St(x,'#e8dcc0',1,[268,10,272,9]);
 // Regal mit Gläsern
 Rr(x,'#5a3820',236,40,56,4);Rr(x,'#5a3820',236,28,56,3);[[240,'#c8a050'],[250,'#7a9a5a'],[260,'#a8503a'],[272,'#d8c8a0'],[282,'#6a8ab0']].forEach(([a,k],i)=>{Rr(x,k,a,32+(i%2),7,8);Rr(x,'#e8dcc0',a,31+(i%2),7,2)});Rr(x,'#8a6a4a',242,20,20,8);Rr(x,'#a07850',264,22,14,6);
 // Ofen
 Rr(x,'#2a2a2e',22,0,8,30);Rr(x,'#3a3a40',22,0,2,30);Rr(x,'#2e2e34',12,30,40,48);Rr(x,'#45454c',12,30,40,4);Rr(x,'#1a1a1e',20,46,24,20);Rr(x,'#5a5a62',18,44,28,2);Rr(x,'#45454c',14,76,6,4);Rr(x,'#45454c',44,76,6,4);
 if(!W.ofen){Rr(x,'#3a3030',22,58,20,6);dot(x,'#6a6a6a',26,60,3,2);dot(x,'#6a6a6a',34,61,2,2);St(x,'#8a6a5a',1,[38,32,46,40])}else{Rr(x,'#5a2a18',22,56,20,8)}
 // Holzstapel
 for(let i=0;i<4;i++)for(let k=0;k<3-((i/2)|0);k++){E(x,'#8a5a34',62+k*8+(i%2)*4,72-i*5,4,2.6);E(x,'#c89a6a',62+k*8+(i%2)*4,72-i*5,2.4,1.6)}
 // Teppich
 Rr(x,'#7a3a2a',96,116,108,40);Rr(x,'#9a5a3a',100,120,100,32);for(let a=104;a<196;a+=8)Rr(x,'#c8a050',a,134,4,4);Rr(x,'#6a2a1a',96,116,108,2);
 if(!W.dust.every(v=>!v))for(let i=0;i<70;i++)dot(x,'rgba(170,150,130,.5)',96+r()*108|0,116+r()*40|0,2,1);
 // Tisch mit Hockern
 E(x,'#00000030',146,104,32,6);Rr(x,'#6b4428',118,82,56,22);Rr(x,'#8a5a34',118,82,56,4);Rr(x,'#4a2e1a',120,104,4,6);Rr(x,'#4a2e1a',168,104,4,6);
 Rr(x,'#e8dcc0',132,84,16,11);Rr(x,'#8a3a2a',132,84,2,11);Rr(x,'#a89a80',136,87,9,1);Rr(x,'#a89a80',136,90,8,1);
 Rr(x,'#c8a050',156,80,6,8);E(x,'#f4d87a',159,79,3,3);Rr(x,'#5a3820',154,88,10,2);
 E(x,'#00000030',112,124,8,3);Rr(x,'#6b4428',106,112,12,10);E(x,'#00000030',182,124,8,3);Rr(x,'#6b4428',176,112,12,10);
 // Bett
 Rr(x,'#5a3820',248,96,46,56);Rr(x,'#e8dcc0',252,100,38,12);Rr(x,W.st>=6?'#4a7a5a':'#6a6a5a',252,112,38,36);for(let a=252;a<290;a+=6)Rr(x,W.st>=6?'#5a8a6a':'#7a7a6a',a,116,3,30);Rr(x,'#4a2e1a',248,146,46,6);
 // Truhe
 Rr(x,'#5a3820',16,140,36,22);Rr(x,'#7a4e2e',18,142,32,8);Rr(x,'#3a2414',16,150,36,2);Rr(x,'#c8a050',32,148,4,5);
 // Tür unten
 Rr(x,'#4a2e1a',128,184,44,6);Rr(x,'#6b4428',132,184,36,6);
 // Spinnweben, wenn noch nicht geputzt
 if(W.dust[0])web(x,6,6,1);if(W.dust[1])web(x,294,6,-1);
 return c}
function web(x,a,b,s){for(let i=0;i<4;i++)St(x,'rgba(230,230,230,.55)',1,[a,b,a+s*(6+i*5),b+16-i*4]);for(let k=1;k<4;k++)St(x,'rgba(230,230,230,.45)',1,[a+s*k*4,b,a,b+k*4])}
const DUSTP=[[20,14],[280,14],[80,100],[220,170],[200,70]];

/* ---------- Höhle zeichnen ---------- */
function caveBg(){const c=RB.hoehle||(RB.hoehle=cv(520,300)),x=c.getContext('2d'),r=rng(91);
 hdPut(x,0,0,520,300,(i,j)=>{if(cIn(i,j)){if(cPool(i,j))return null;let e=99;for(let d=1;d<8;d++)if(!cIn(i,j-d)||!cIn(i-d,j)||!cIn(i+d,j)||!cIn(i,j+d)){e=d;break}const n=hdNoise(i/7,j/7,3),n2=hdNoise(i/2.2,j/2.2,8),k=e<8?(8-e)*5:0;
   let v=58+n*22+(n2>.78?10:0)-k;if(n2<.12)v-=10;return[v+4,v-2,v-8]}
  let d=0;for(let q=1;q<=22;q++)if(cIn(i,j+q)){d=q;break}const n=hdNoise(i/5,j/11,4),st=Math.sin(j/3+n*4)*6;
  if(d){const f=1-d/22,v=46+f*40+n*18+st;return[v+6,v,v-6]}const v=22+n*14+st*.6;return[v,v-3,v-6]});
 // Lichtschacht am Eingang
 const g=x.createLinearGradient(80,300,80,220);g.addColorStop(0,'rgba(220,230,200,.35)');g.addColorStop(1,'rgba(220,230,200,0)');x.fillStyle=g;Pg(x,g,[48,300,112,300,104,226,62,226]);
 // Wurzeln vom Eingang
 for(let i=0;i<6;i++){const a=50+i*11;St(x,'#3a2a1c',1,[a,228,a+r()*6-3,236+r()*10])}
 // See
 const[px,py,rx,ry]=CPOOL;E(x,'#1c2e34',px,py,rx,ry);E(x,'#24424a',px,py-2,rx-6,ry-5);E(x,'#2f5a62',px+8,py-4,rx-24,ry-12);for(let i=0;i<9;i++)Rr(x,'#6aa8b0',px-34+r()*68|0,py-14+r()*26|0,3+r()*5|0,1);
 x.strokeStyle='#4a4038';x.lineWidth=2;x.beginPath();x.ellipse(px,py,rx,ry,0,0,7);x.stroke();
 // Tropfsteine (stehend)
 CSTAL.forEach(([a,b,s])=>{E(x,'#00000040',a,b+2,s+2,2);Pg(x,'#8a8278',[a-s,b+1,a+s,b+1,a+1,b-s*4]);Pg(x,'#a89e92',[a-s+2,b+1,a,b+1,a,b-s*4+3])});
 // Tropfsteine (hängend) an den Wandflächen
 for(let i=0;i<60;i++){const a=r()*520|0;let b=-1;for(let y=4;y<290;y++)if(!cIn(a,y)&&cIn(a,y+1)){b=y;break}if(b<0)continue;const L=4+r()*10|0;Pg(x,'#7a7268',[a-2,b-6,a+2,b-6,a,b-6+L]);dot(x,'#a89e92',a-1,b-6,1,L-2)}
 // Höhlenmalerei
 const pa='#b8683a',pb='#8a4a2a';[[82,36],[100,32],[126,38]].forEach(([a,b],i)=>{E(x,pa,a,b,6,3);Rr(x,pa,a-4,b+2,1,5);Rr(x,pa,a+3,b+2,1,5);Pg(x,pa,[a+5,b-1,a+9,b-6,a+8,b]);if(i===1){St(x,pb,1,[a+8,b-6,a+11,b-10]);St(x,pb,1,[a+8,b-6,a+5,b-10])}});
 [[142,34],[146,30],[90,44]].forEach(([a,b])=>{E(x,'#c87a4a',a,b,2.4,3);for(let k=-2;k<=2;k++)Rr(x,'#c87a4a',a+k,b-5,1,3)});E(x,pb,114,42,3,2);Rr(x,pb,112,44,5,1);
 // Felsspalte (Fuchsbau)
 E(x,'#0e0a08',270,48,13,9);E(x,'#1a120e',270,46,10,7);for(let i=0;i<7;i++)Rr(x,'#c8a868',260+r()*20|0,52+r()*3|0,4,1);
 // Kristalle
 [[420,40,'#9a6ad8'],[430,32,'#b48af0'],[442,38,'#7ab8e8'],[452,30,'#c8a0f8'],[462,40,'#8a5ac8'],[436,44,'#a0d0f0']].forEach(([a,b,k])=>{Pg(x,k,[a-3,b+4,a+3,b+4,a+1,b-10]);Pg(x,'#f0e8ff',[a,b+2,a+1,b+2,a+1,b-8])});
 // Leuchtpilze
 [[112,214],[118,220],[126,212],[132,222],[108,222],[300,140],[306,146],[470,170],[476,176],[60,250]].forEach(([a,b])=>{Rr(x,'#d8e0d0',a,b,1,4);E(x,'#5ae0c8',a,b,3,1.8);dot(x,'#c8fff0',a-1,b-1)});
 // Kies und Pfützen
 for(let i=0;i<260;i++){const a=r()*520|0,b=r()*300|0;if(cIn(a,b)&&!cPool(a,b))dot(x,r()<.5?'#7a7268':'#4a443e',a,b,r()<.3?2:1,1)}
 [[180,250,8,2],[320,180,6,2]].forEach(([a,b,w,h])=>{E(x,'#2a3a40',a,b,w,h);dot(x,'#6a8a90',a-2,b-1,3,1)});
 // Alte Laterne
 Rr(x,'#3a3020',96,262,6,8);Rr(x,'#c8a050',97,264,4,4);
 return c}
{const _rb=roomBg;roomBg=function(s){if(s==='huette')return hutBg();if(s==='hoehle')return caveBg();return _rb(s)}}

/* ---------- Bewegtes: Kiste, Fuchs, Fledermäuse, Tropfen, Staub ---------- */
{const _ml=moreList;moreList=function(list){_ml(list);const W=wlS(),now=performance.now();
 if(scene==='hoehle'){list.push({y:128,f:()=>{const o=W.st>=3;Rr(X,'#00000050',200,126,32,4);Rr(X,'#5a3820',200,112,32,16);Rr(X,'#7a4e2e',202,114,28,5);Rr(X,'#c8a050',200,118,32,2);if(o){Rr(X,'#3a2414',200,104,32,9);Rr(X,'#5a3820',202,104,28,3)}else Rr(X,'#c8a050',214,118,4,5)}});
  if(W.st===3||W.st===4)list.push({y:60,f:()=>{const b=Math.sin(now/400)*1;X.drawImage(wSpr('fuchs',0,0),262,44+b,15,10)}});
  for(let i=0;i<5;i++){const t=(now/1000+i*1.3)%3;if(t<1.4){const a=330+i*22,b=70+t*90;if(b<200)dot(X,'#8ac0c8',a,b,1,2)}}
  const fl=Math.floor(now/2600)%5===0;for(let i=0;i<6;i++){const a=300+i*14+(fl?Math.sin(now/120+i)*10:0),b=(fl?90+Math.cos(now/150+i)*14:66)+(i%2)*4;list.push({y:999,f:()=>{dot(X,'#140c18',a-2,b,5,2);dot(X,'#140c18',a,b-1,1,3);if(fl&&Math.floor(now/90+i)%2){dot(X,'#140c18',a-4,b-2,2,1);dot(X,'#140c18',a+3,b-2,2,1)}}})}}
 if(scene==='huette'){W.dust.forEach((v,i)=>{if(!v||i<2)return;const[a,b]=DUSTP[i];list.push({y:b,f:()=>{E(X,'#9a8a78',a,b,7,3);E(X,'#b0a090',a-2,b-1,4,2);dot(X,'#6a5a4a',a+3,b,2,1)}})});
  if(W.ofen){const fl=Math.sin(now/90)*1.5;list.push({y:80,f:()=>{Rr(X,'#f08a2a',23,54+fl*.4,18,9);Rr(X,'#ffd86a',27,57+fl*.4,10,6);dot(X,'#fff2b0',30,58,3,3)}})}
  if(W.st>=5)list.push({y:96,f:()=>{X.drawImage(wSpr('fuchs',0,0),56,86,18,12);if(Math.floor(now/2000)%3===0)dot(X,'#ffffff',72,85,1,1)}})}
 if(scene==='wald'&&W.st>=5){const[h,k]=W3.HUT;list.push({y:k+20,f:()=>X.drawImage(wSpr('fuchs',Math.floor(now/500)%2,0),h+40,k+10,18,12)})}
 if(scene==='wald'&&W.ml&&W.ml.d===dayK())W.ml.p.forEach(p=>list.push({y:p[1],f:()=>litter(p)}))}}
function litter(p){const[a,b,t]=p;if(t===0){Rr(X,'#3a7a4a',a-1,b-7,3,7);Rr(X,'#5aa86a',a,b-6,1,4);Rr(X,'#c8c8c8',a-1,b-8,3,1)}else if(t===1){Rr(X,'#c8462c',a-3,b-4,6,4);Rr(X,'#e8e0d0',a-3,b-3,6,1)}else{Pg(X,'#e8e4d8',[a-4,b,a+3,b-1,a+4,b-5,a-3,b-4]);dot(X,'#a89a88',a-2,b-3,4,1)}}

/* ---------- Dunkelheit in der Höhle, Licht von der Laterne ---------- */
const CVO=cv(520,300),CVX=CVO.getContext('2d');
{const _eo=envOver;envOver=function(now,dt){if(scene!=='hoehle')return _eo(now,dt);const fl=1+Math.sin(now/130)*.04+Math.sin(now/53)*.02;
 CVX.globalCompositeOperation='source-over';CVX.clearRect(0,0,520,300);CVX.fillStyle='rgba(8,6,14,.74)';CVX.fillRect(0,0,520,300);CVX.globalCompositeOperation='destination-out';
 const hole=(a,b,r,s)=>{const g=CVX.createRadialGradient(a,b,2,a,b,r);g.addColorStop(0,`rgba(0,0,0,${s})`);g.addColorStop(1,'rgba(0,0,0,0)');CVX.fillStyle=g;CVX.beginPath();CVX.arc(a,b,r,0,7);CVX.fill()};
 hole(P.x,P.y-8,112*fl,1);hole(80,300,90,.85);hole(442,34,60,.8);hole(420,210,56,.45);hole(120,216,34,.75);hole(303,143,22,.7);hole(473,173,22,.7);hole(99,266,16,.6);
 X.drawImage(CVO,0,0);X.globalCompositeOperation='lighter';
 const glow=(a,b,r,k)=>{const g=X.createRadialGradient(a,b,1,a,b,r);g.addColorStop(0,k);g.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=g;X.beginPath();X.arc(a,b,r,0,7);X.fill()};
 glow(442,34,40,'rgba(150,90,230,.32)');glow(120,216,24,'rgba(60,220,190,.28)');glow(303,143,14,'rgba(60,220,190,.25)');glow(473,173,14,'rgba(60,220,190,.25)');glow(P.x,P.y-10,40*fl,'rgba(255,180,90,.10)');
 X.globalCompositeOperation='source-over'}}
if(typeof mzMood==='function'){const _mz=mzMood;mzMood=function(){if(!window.MUS_FORCE){if(scene==='hoehle')return[5,7];if(scene==='huette')return[4,2,1]}return _mz()}}

/* ---------- Tippen: Staub in der Hütte, Müll im Wald ---------- */
{const _tw=tapWorld;tapWorld=function(x,y){const W=wlS();
 if(scene==='huette'){const i=DUSTP.findIndex(([a,b],k)=>W.dust[k]&&Math.abs(x-a)<(k<2?18:11)&&Math.abs(y-b)<(k<2?16:8));if(i>=0){W.dust[i]=0;RB.huette=null;for(let j=0;j<4;j++)FX.push({k:'h',x:DUSTP[i][0]+rnd(-4,4),y:DUSTP[i][1]-4,vy:-14,t:0,d:.6,sc:'huette'});
  const left=W.dust.filter(v=>v).length;if(!left){const o=lv(G.ans);G.ans+=3;lvlCheck(o);toast('Die Hütte ist sauber! +3 Ansehen.');wlDone()}else toast(i<2?'Spinnweben weg.':'Staub weggefegt.'+` Noch ${left}.`);save();hud();return}}
 if(scene==='wald'&&W.ml&&W.ml.d===dayK()){const i=W.ml.p.findIndex(p=>Math.abs(x-p[0])<10&&y>p[1]-12&&y<p[1]+5);if(i>=0){W.ml.p.splice(i,1);G.taler+=2;wlProg('muell');save();hud();toast('Müll aufgesammelt, +2 Taler. Der Wald sagt danke.');return}}
 return _tw(x,y)}}
function wlLitter(){const W=wlS(),d=dayK();if(W.ml&&W.ml.d===d)return;const g=grid('wald'),p=[];let n=0;while(p.length<5&&n++<400){const a=200+Math.random()*900|0,b=250+Math.random()*560|0;if(freeAt(g,a,b))p.push([a,b,p.length%3])}W.ml={d,p}}

/* ---------- Waldaufgaben: jeden Tag drei ---------- */
const WLT={sam:{t:'Sammle 3 Sachen im Wald',n:3},muell:{t:'Sammle 3 Mal Müll im Wald auf',n:3},kris:{t:'Hol einen Kristall aus der Höhle',n:1},see:{t:'Beobachte den unterirdischen See',n:1},
 pilz:{t:'Pflück Leuchtpilze in der Höhle',n:1},hsitz:{t:'Beobachte die Tiere vom Hochsitz',n:1},w3:{t:'Besuch die Ruine oder den Steinkreis',n:1},hut:{t:'Schau in der Försterhütte vorbei',n:1}};
const WLR={t:30,a:2};
function wlTasks(){const W=wlS(),d=dayK();if(!W.t||W.t.d!==d){const cave=['kris','see','pilz'],wood=['sam','muell','hsitz','w3'],sh=a=>a.slice().sort(()=>Math.random()-.5);
  const L=[sh(cave)[0],sh(wood)[0]];const rest=sh(Object.keys(WLT).filter(k=>!L.includes(k)&&k!=='hut'));L.push(rest[0]);W.t={d,g:L.map(k=>({k,p:0,got:0})),all:0};save()}return W.t}
function wlProg(k,n){try{if(!G.pl||(G.intro!=null&&G.intro<3))return;const T=wlTasks();T.g.forEach(q=>{if(q.k!==k||q.p>=WLT[k].n)return;q.p=Math.min(WLT[k].n,q.p+(n||1));if(q.p>=WLT[k].n)toast(`Waldaufgabe geschafft: ${WLT[k].t}. Belohnung am Brett in der Försterhütte.`)});save()}catch(e){}}
{const _wp=wkProg;wkProg=function(k,n){_wp(k,n);if(k==='sam'&&scene==='wald')wlProg('sam',n||1)}}
{const _w3=H.w3go;H.w3go=v=>{_w3(v);wlProg('w3')}}
function wlHtml(){const T=wlTasks();return`<div class="alist">${T.g.map((q,i)=>{const o=WLT[q.k],ok=q.p>=o.n;return`<div class="arow"><span class="gk${ok?' ok':''}"></span><span><b>${esc(o.t)}</b><br><span class="mut">${Math.min(q.p,o.n)} von ${o.n}</span></span>${ok&&!q.got?`<button class="px grn sm" data-a="wlget" data-v="${i}">Abholen</button>`:q.got?'<span class="mut">Abgeholt</span>':''}</div>`}).join('')}</div>`}
H.wlget=v=>{const q=wlTasks().g[Number(v)];if(!q||q.got||q.p<WLT[q.k].n)return;q.got=1;G.taler+=WLR.t;const o=lv(G.ans);G.ans+=WLR.a;lvlCheck(o);const T=wlTasks();let m=`+${WLR.t} Taler, +${WLR.a} Ansehen.`;
 if(T.g.every(z=>z.got)&&!T.all){T.all=1;G.box=(G.box||0)+1;m+=' Alle drei geschafft: eine Lumi-Box dazu!'}save();hud();renderD();toast(m)};
/* in der Zielliste mit anzeigen */
{const _wh=wkHtml;wkHtml=function(){return _wh()+`<h2 style="margin-top:12px">Waldaufgaben heute</h2><p class="mut">Neue gibt es jeden Tag. Abholen am Brett in der Försterhütte. ${esc(wlStory())}</p>`+wlHtml().replace(/<button[^>]*data-a="wlget"[^>]*>Abholen<\/button>/g,'<span class="mut">Fertig</span>')}}

/* ---------- Geschichte: Antons Geheimnis ---------- */
function wlStory(){const W=wlS();return['Lies das Notizbuch in der Försterhütte.','Such beim Steinkreis im Wald nach dem Schlüssel.','Öffne die alte Kiste in der Höhle.','In der Felsspalte in der Höhle ist ein verletzter Fuchswelpe.','Morgen nach dem Fuchswelpen schauen.','Mach die Hütte wieder schön: Ofen, Fenster, putzen.','Antons Hütte ist jetzt deine Waldstation.'][Math.min(W.st,6)]}
function wlDone(){const W=wlS();if(W.st===5&&W.ofen&&W.fen&&W.dust.every(v=>!v)){W.st=6;G.taler+=100;RB.huette=null;save();hud();
 if(typeof letter==='function')letter({k:'letter',from:'Tante Hilde',sub:'Antons Hütte',txt:`Mein liebes Kind, Jonas hat mir erzählt, dass in der alten Försterhütte wieder Licht brennt. Anton und ich haben dort früher jeden verletzten Fuchs und jedes Reh gesund gepflegt. Dass du seine Hütte wieder schön gemacht hast und sich um Funke kümmerst, macht mich so glücklich. Ich lege dir 100 Taler bei, für Holz und Futter.`});
 setTimeout(()=>toast('Geschafft: Antons Hütte ist jetzt deine Waldstation. Post von Tante Hilde!'),600)}}
DLG.wl=v=>{const W=wlS(),N=natS(),d=dayK(),m=D&&D.msg?`<p class="msg">${D.msg}</p>`:'',btn=(a,l,dis)=>`<div class="btns"><button class="px grn" data-a="wlgo" data-v="${a}"${dis?' disabled':''}>${l}</button></div>`;W.vd=W.vd||{};
 if(v==='buch'){if(W.st===0)return`<h2>Antons Notizbuch</h2><p>Ein dickes Buch mit Ledereinband. Auf jeder Seite Zeichnungen: Rehe, Füchse, Eulen, dazu kurze Notizen in krakeliger Schrift. Der Förster hieß Anton.</p>${m}${btn('lesen','Die letzte Seite lesen')}`;
  return`<h2>Antons Notizbuch</h2><p>„Für Hilde. Was wir damals im Wald gefunden haben, liegt sicher in der Kiste in der Höhle. Den Schlüssel hat der älteste der sieben Steine. Pass gut auf die Füchse auf.“</p>${N.w3&&N.w3.hb?'<p class="mut">Vorne im Buch steckt das Foto von Tante Hilde mit dem Fuchswelpen.</p>':''}<p class="mut">Als Nächstes: ${esc(wlStory())}</p>${m}`}
 if(v==='brett')return`<h2>Waldaufgaben</h2><p class="mut">Jeden Tag drei neue. Je Aufgabe ${WLR.t} Taler und ${WLR.a} Ansehen, für alle drei eine Lumi-Box.</p>${wlHtml()}<p class="mut" style="margin-top:8px"><b>Antons Geheimnis:</b> ${esc(wlStory())}</p>`;
 if(v==='ofen'){if(W.ofen)return`<h2>Ofen</h2><p>Das Feuer knistert. Die ganze Hütte riecht nach Harz und Holz.</p>${m}`;const z=N.inv.zapfen||0;return`<h2>Alter Ofen</h2><p>Das Ofenrohr ist verstopft, die Klappe klemmt. Mit etwas Arbeit und Anzündmaterial brennt er wieder.</p><p class="mut">Du brauchst 30 Taler und 6 Tannenzapfen zum Anzünden (du hast ${z}). Tannenzapfen findest du im Wald.</p>${m}${btn('ofen','Ofen reparieren',G.taler<30||z<6)}`}
 if(v==='fenster'){if(W.fen)return`<h2>Fenster</h2><p>Neues Glas, und draußen siehst du die Tannen im Wind.</p>${m}`;return`<h2>Kaputtes Fenster</h2><p>Die Scheibe ist zersprungen, es zieht kalt herein.</p><p class="mut">Glaser im Dorf: 40 Taler.</p>${m}${btn('fenster','Neues Glas einsetzen (40 Taler)',G.taler<40)}`}
 if(v==='bett'){if(!W.ofen)return`<h2>Altes Bett</h2><p>Die Decke ist klamm und es ist eiskalt. Erst wenn der Ofen brennt, kann man hier schlafen.</p>`;return`<h2>Bett</h2><p>Warm, nach Holz duftend, Funke schnarcht leise am Ofen.</p>${slpOk()?btn('schlaf','Hier schlafen'):'<p class="mut">Schlafen kannst du ab 17 Uhr.</p>'}`}
 if(v==='truhe'){if(W.tru)return`<h2>Truhe</h2><p>Ein paar alte Decken, sonst nichts mehr.</p>${m}`;return`<h2>Truhe</h2><p>Eine schwere Holztruhe mit Eisenbeschlägen. Sie ist nicht abgeschlossen.</p>${m}${btn('truhe','Öffnen')}`}
 if(v==='kiste'){if(W.st<2)return`<h2>Alte Kiste</h2><p>Eine Kiste aus dunklem Holz, mit einem schweren Schloss. Jemand hat sie mit Absicht hier versteckt.</p><p class="mut">${W.st===0?'Vielleicht weiß jemand im Wald mehr darüber.':'Den Schlüssel hat der älteste der sieben Steine.'}</p>`;
  if(W.st===2)return`<h2>Alte Kiste</h2><p>Der Schlüssel aus dem Steinkreis passt genau.</p>${m}${btn('kiste','Aufschließen')}`;return`<h2>Antons Kiste</h2><p>Leer bis auf ein paar trockene Blätter. Den Brief und den Kompass hast du mitgenommen.</p>${m}`}
 if(v==='bau'){if(W.st<3)return`<h2>Felsspalte</h2><p>Ein schmaler Spalt im Fels, mit Stroh und Federn ausgepolstert. Es riecht nach Tier. Gerade ist niemand zu Hause.</p>`;
  if(W.st===3)return`<h2>Felsspalte</h2><p>Ganz hinten liegt ein kleiner Fuchs, zusammengerollt. Seine Pfote ist verletzt, er zittert. Anton hat genau hier immer die Füchse versorgt.</p><p class="mut">Zum Versorgen: 3 Kräuter (du hast ${N.inv.kraut||0}) oder 10 Futter aus dem Tierheim (du hast ${G.futter}).</p>${m}${btn('fuchs','Pfote versorgen',(N.inv.kraut||0)<3&&G.futter<10)}`;
  if(W.st===4&&W.fd===d)return`<h2>Felsspalte</h2><p>Der Fuchswelpe schläft, die Pfote ist verbunden. Komm morgen wieder.</p>${m}`;
  if(W.st===4)return`<h2>Felsspalte</h2><p>Der kleine Fuchs steht auf allen vier Pfoten und schaut dich neugierig an.</p>${m}${btn('funke','Ihn mitnehmen')}`;return`<h2>Felsspalte</h2><p>Hier hat Funke früher gewohnt. Jetzt schläft er lieber am Ofen in der Hütte.</p>${m}`}
 const once=(k,h,l)=>`${h}${m}<p class="mut">${W.vd[k]===d?'Heute warst du schon hier. Morgen wieder.':'Einmal am Tag gibt es hier etwas zu entdecken.'}</p>${btn(k,l,W.vd[k]===d)}`;
 if(v==='kris')return once('kris','<h2>Kristalle</h2><p>Aus der Felswand wachsen lila und blaue Kristalle. Sie leuchten von innen, ganz schwach.</p>','Einen Splitter abbrechen');
 if(v==='see')return once('see','<h2>Unterirdischer See</h2><p>Das Wasser ist glasklar und eiskalt. Von der Decke tropft es, jeder Tropfen hallt durch die Höhle.</p>','Still hinschauen');
 if(v==='pilz')return once('pilz','<h2>Leuchtpilze</h2><p>Kleine Pilze, die türkis glimmen. Jonas sagt, sie wachsen nur an Orten, wo es nie hell wird.</p>','Ein paar pflücken');
 if(v==='mal')return once('mal',`<h2>Höhlenmalerei</h2><p>Rote und braune Figuren auf dem Fels: Hirsche, ein Hund, Hände. Die Menschen von damals haben hier schon Tiere gemalt.</p>${W.malf?'':'<p class="mut">Ein Foto davon würde das Museum freuen.</p>'}`,W.malf?'Genauer ansehen':'Foto machen');
 return'<h2>Wald</h2>'};
H.wlgo=v=>{const W=wlS(),N=natS(),d=dayK();let msg='';W.vd=W.vd||{};const rw=(t,a,h)=>{if(t)G.taler+=t;if(h)G.herz+=h;if(a){const o=lv(G.ans);G.ans+=a;lvlCheck(o)}};
 if(v==='lesen'){if(W.st!==0)return;W.st=1;if(!(N.w3&&N.w3.hb)){N.w3=N.w3||{};N.w3.hb=1;G.herz+=5;RB.museum=null;msg='Zwischen den Seiten fällt ein Foto heraus: eine junge Frau mit einem Fuchswelpen im Arm. Das ist Tante Hilde! +5 Herzen. '}msg+='Auf der letzten Seite steht etwas über eine Kiste in der Höhle und einen Schlüssel beim Steinkreis.'}
 else if(v==='ofen'){if(W.ofen||G.taler<30||(N.inv.zapfen||0)<6)return;G.taler-=30;N.inv.zapfen-=6;W.ofen=1;RB.huette=null;msg='Rohr frei, Klappe geölt, und mit den Zapfen brennt das erste Feuer seit Jahren. Die Hütte wird warm.';wlDone()}
 else if(v==='fenster'){if(W.fen||G.taler<40)return;G.taler-=40;W.fen=1;RB.huette=null;msg='Das neue Glas sitzt. Endlich zieht es nicht mehr.';wlDone()}
 else if(v==='schlaf'){closeD();H.sleep();return}
 else if(v==='truhe'){if(W.tru)return;W.tru=1;rw(25,0,0);msg='Unter alten Decken liegen 25 Taler und ein Fernglas. Damit siehst du vom Hochsitz mehr Tiere.';W.fg=1}
 else if(v==='kiste'){if(W.st!==2)return;W.st=3;rw(60,5,0);msg='Darin: ein alter Kompass und ein Brief. „Liebe Hilde, die Fuchsmutter aus der Felsspalte hat wieder Junge. Wenn ich nicht mehr kann, kümmer dich um sie.“ +60 Taler, +5 Ansehen. Vielleicht solltest du in der Felsspalte nachsehen.'}
 else if(v==='fuchs'){if(W.st!==3)return;if((N.inv.kraut||0)>=3)N.inv.kraut-=3;else if(G.futter>=10)G.futter-=10;else return;W.st=4;W.fd=d;msg='Du verbindest die Pfote vorsichtig. Der kleine Fuchs leckt dir über die Hand und schläft ein. Komm morgen wieder.'}
 else if(v==='funke'){if(W.st!==4||W.fd===d)return;W.st=5;rw(0,5,10);msg='Du nennst ihn Funke. Er trippelt dir hinterher bis zur Försterhütte und rollt sich vor dem Ofen ein. +10 Herzen, +5 Ansehen. Jetzt fehlt nur noch, die Hütte wieder schön zu machen.';RB.huette=null;wlDone()}
 else if(['kris','see','pilz','mal'].includes(v)){if(W.vd[v]===d)return;W.vd[v]=d;const r=Math.random();
  if(v==='kris'){const t=rint(12,24);rw(t,0,0);msg=`Der Splitter funkelt in deiner Hand. Im Dorf zahlt man dir ${t} Taler dafür.`;wlProg('kris')}
  if(v==='see'){if(r<.3){const k=artPick('w'),neu=artGet(k);wlProg('see');save();hud();D=null;openD('fund',k);if(D)D.neu=neu;renderD();return}rw(0,0,2);msg=r<.65?'Ein heller, fast durchsichtiger Fisch gleitet vorbei. Er hat keine Augen, er braucht hier keine. +2 Herzen.':'Ganz hinten im Wasser schimmert etwas. Als du genau hinsiehst, ist es nur ein Kiesel. Aber was für einer. +2 Herzen.';wlProg('see')}
  if(v==='pilz'){N.inv.pilz=(N.inv.pilz||0)+2;msg='Du pflückst 2 Leuchtpilze. In deiner Tasche glimmen sie weiter.';wlProg('pilz')}
  if(v==='mal'){if(!W.malf){W.malf=1;rw(0,4,0);RB.museum=null;msg='Dein Foto kommt ins Museum. +4 Ansehen.'}else if(r<.25){const k=artPick('w'),neu=artGet(k);save();hud();D=null;openD('fund',k);if(D)D.neu=neu;renderD();return}else msg='Neben dem Hirsch entdeckst du eine kleine Figur, die du vorher übersehen hast: ein Fuchs.'}}
 save();hud();if(D)D.msg=msg;renderD();labels()};
/* Steinkreis: Schlüssel finden */
{const _d3=DLG.w3;DLG.w3=v=>{const h=_d3(v);const W=wlS();if(v==='stein'&&W.st===1)return h+`<p class="mut">Antons Notiz: „Den Schlüssel hat der älteste der sieben Steine.“ Ein Stein ist viel moosiger als die anderen.</p><div class="btns"><button class="px grn" data-a="wlkey">Am moosigsten Stein graben</button></div>`;return h}}
H.wlkey=()=>{const W=wlS();if(W.st!==1)return;W.st=2;save();if(D)D.msg='Unter dem Moos klemmt ein rostiger Schlüssel. Er gehört bestimmt zur Kiste in der Höhle!';renderD();toast('Schlüssel gefunden. Ab in die Höhle!')};
/* Hochsitz mit Fernglas: mehr Tiere */
{const _hs=DLG.hsitz;DLG.hsitz=()=>{const h=_hs();return wlS().fg?h.replace('</p>',' Mit Antons Fernglas siehst du sogar die Eule im Wipfel und den Dachs am Bau.</p>'):h}}
/* Hütte betreten zählt als Aufgabe, Müll im Wald vorbereiten */
{const _en=enter;enter=function(to,pos){const r=_en(to,pos);try{if(to==='wald')wlLitter();if(to==='huette')wlProg('hut')}catch(e){}return r}}
/* ---------- Such-Aufgaben: genauer sagen, wo, und ein goldener Pfeil über der Stelle ---------- */
{const HF={'Such die seltene Blüte im Hof.':'Such die seltene Blüte vor deinem Tierheim: ganz links am Rand, unter dem Gebüsch. Achte auf den goldenen Pfeil.',
 'Such das zweite Notenblatt beim Tierheim.':'Such das zweite Notenblatt vor deinem Tierheim, unten links am Weg. Achte auf den goldenen Pfeil.',
 'Such am Brunnen nach der Brille.':'Such am Brunnen in der Ortsmitte nach der Brille. Achte auf den goldenen Pfeil.',
 'Such das erste Notenblatt am Markt.':'Such das erste Notenblatt am Markt, unten rechts in der Ortsmitte. Achte auf den goldenen Pfeil.'};
 VQ.forEach(q=>(q.st||[]).forEach(st=>{if(st.k==='find'&&HF[st.h])st.h=HF[st.h]}))}
{const _mlF=moreList;moreList=function(list){_mlF(list);try{const now=performance.now();vqFinds(scene).forEach(f=>{const[x,y]=f.st.p,b=Math.sin(now/220)*2.5;list.push({y:9998,f:()=>{const t=y-26+b;Pg(X,'#3a2414',[x-5,t-1,x+5,t-1,x,t+7]);Pg(X,'#f2c94c',[x-4,t,x+4,t,x,t+5.5]);Rr(X,'#3a2414',x-2,t-9,4,9);Rr(X,'#f2c94c',x-1,t-8,2,8)}})})}catch(e){}}}
/* ---------- Freischalten über Aufgaben: Weg in den Wald, Hüttenschlüssel, Lampe für die Höhle ---------- */
const WLQ=[
{id:'wl_baum',w:'jonas',req:'brille',dl:0,t:'Der umgestürzte Baum',ask:'„Der letzte Sturm hat eine alte Fichte quer über den Waldweg geworfen. Seitdem kommt keiner mehr in den Wald, und die Rehe fressen mir die Hecke kahl. Ich leih dir meine Säge, wenn du den Stamm durchsägst. Der Baum liegt auf der Wiese, ganz oben rechts am Waldweg.“',
 st:[{k:'buy',w:'jonas',c:20,b:'Säge ausleihen (20 Taler Pfand)',h:'Leih dir bei Gärtner Jonas eine Säge.',s:'„Hier, frisch geschliffen. Immer schön ziehen, nicht drücken.“'},
 {k:'find',sc:'wiese',p:[300,44],h:'Säg den umgestürzten Baum durch: auf der Wiese ganz oben rechts, am Weg in den Wald. Achte auf den goldenen Pfeil.',f:'Ritsch, ratsch. Nach einer Weile bricht der Stamm in zwei Teile. Der Weg in den Wald ist frei!'},
 {k:'go',w:'jonas',h:'Bring Gärtner Jonas die Säge zurück.',s:'„Der Weg ist frei? Klasse! Tief im Wald steht übrigens die alte Försterhütte von Anton. Herr Brandt war sein bester Freund, frag ihn mal danach.“'}],rew:{taler:40,ans:5}},
{id:'wl_schl',w:'brandt',req:'wl_baum',dl:0,t:'Antons Schlüssel',ask:'„Du warst im Wald? Dann hast du die alte Försterhütte gesehen. Anton und ich haben da früher Karten gespielt, ganze Nächte lang. Den Schlüssel hab ich noch, irgendwo in meinem Schuppen. Gib mir ein bisschen Zeit zum Suchen.“',
 st:[{k:'wait',m:20,h:'Herr Brandt sucht in seinem Schuppen nach dem Hüttenschlüssel.',f:'Herr Brandt winkt mit einem rostigen Schlüssel.'},
 {k:'go',w:'brandt',h:'Hol den Hüttenschlüssel bei Herrn Brandt ab.',s:'„Hier ist er. Rostig, aber er passt bestimmt noch. Und wenn du drinnen bist, grüß die Hütte von mir. Klingt albern, ich weiß.“'}],rew:{herz:5,ans:4}},
{id:'wl_lampe',w:'okafor',req:'wl_schl',dl:0,t:'Licht für die Höhle',ask:'„Jonas sagt, du willst in die Höhle an der Felswand? Da drin ist es stockdunkel, ohne Licht brichst du dir die Beine. Anton hatte eine alte Grubenlampe, die hing immer in seiner Hütte. Bring sie mir, dann mach ich sie wieder heil.“',
 st:[{k:'find',sc:'huette',p:[262,72],h:'Such in der Försterhütte nach Antons alter Grubenlampe, unter dem Regal rechts. Achte auf den goldenen Pfeil.',f:'Unter dem Regal liegt eine verbeulte Grubenlampe. Das Glas ist gesprungen, der Docht verkohlt.'},
 {k:'go',w:'okafor',h:'Bring Herrn Okafor die Grubenlampe.',s:'„Oh, ein schönes altes Stück! Gib mir eine halbe Stunde.“'},
 {k:'wait',m:30,h:'Herr Okafor repariert die Grubenlampe.',f:'Herr Okafor winkt: Die Lampe ist fertig.'},
 {k:'go',w:'okafor',h:'Hol die Grubenlampe bei Herrn Okafor ab.',s:'„Neues Glas, neuer Docht, frisches Öl. Die leuchtet dir jede Höhle aus. Und pass auf dich auf da unten!“'}],rew:{taler:20,ans:4}}];
WLQ.forEach(q=>{if(VN[q.w]&&!VQI[q.id]){VQ.push(q);VQI[q.id]=q}});
{const _vdW=vqDone;vqDone=function(id){const W=wlS();if(id==='wl_baum'){W.wald=1;RB.wiese=null}if(id==='wl_schl')W.key=1;if(id==='wl_lampe')W.lamp=1;const r=_vdW(id);
 const extra={wl_baum:' Der Weg in den Wald ist jetzt offen.',wl_schl:' Mit dem Schlüssel kommst du jetzt in die Försterhütte im Wald.',wl_lampe:' Mit der Grubenlampe kannst du jetzt in die Höhle an der Felswand.'}[id];try{labels()}catch(e){}return extra&&typeof r==='string'?r+extra:r}}
/* Wer schon im Wald war, behält den Weg */
setTimeout(()=>{try{const W=wlS(),N=G.nat||{};if(W.wald==null&&(N.cave||N.w3||(N.got||[]).length||Object.keys(N.inv||{}).some(k=>N.inv[k]>0)||vqS().d.wl_baum))W.wald=1;if(vqS().d.wl_schl)W.key=1;if(vqS().d.wl_lampe)W.lamp=1;if(W.st>0)W.key=1;if(W.st>=2)W.lamp=1}catch(e){}},1200);
{const _obZ=objs;objs=function(s){const O=_obZ(s),W=wlS();
 const bA=vqS().a.wl_baum;if(bA&&bA.s>=2&&!W.wald){W.wald=1;RB.wiese=null}
 if(s==='wiese'&&!W.wald)return O.map(o=>o.a==='enter'&&o.v==='wald'?{...o,a:'wl',v:'zu_w',lab:'Waldweg · versperrt'}:o);
 if(s==='wald'){return O.map(o=>o.a==='enter'&&o.v==='huette'&&!W.key?{...o,a:'wl',v:'zu_h',lab:'Försterhütte · zu'}:o.a==='enter'&&o.v==='hoehle'&&!W.lamp?{...o,a:'wl',v:'zu_c',lab:'Höhle · dunkel'}:o)}
 if(s==='huette'||s==='hoehle')vqFinds(s).forEach(f=>{if(!O.some(o=>o.a==='vqf'&&o.v===f.id))O.push(vqFO(s,f))});return O}}
{const _dZ=DLG.wl;DLG.wl=v=>{const S=vqS(),A=id=>S.a[id]||S.o.includes(id);
 if(v==='zu_w')return`<h2>Waldweg</h2><p>Eine riesige Fichte liegt quer über dem Weg, die Äste sind ineinander verkeilt. Hier kommt keiner durch.</p><p class="mut">${A('wl_baum')?'Mit Jonas’ Säge kannst du den Stamm durchsägen.':'Vielleicht hat Gärtner Jonas im Dorf eine Säge. Er braucht bestimmt bald Hilfe.'}</p>`;
 if(v==='zu_h')return`<h2>Försterhütte</h2><p>Die Tür ist mit einem schweren Vorhängeschloss verschlossen. Durchs Fenster siehst du einen Ofen, ein Bett und einen Tisch voller Papiere.</p><p class="mut">${A('wl_schl')?'Herr Brandt sucht schon nach dem Schlüssel.':'Wer hat wohl den Schlüssel? Jemand im Dorf kannte den Förster bestimmt.'}</p>`;
 if(v==='zu_c')return`<h2>Höhle</h2><p>Nach drei Schritten ist es stockdunkel. Es tropft, irgendwo flattert etwas. Ohne Licht ist das zu gefährlich.</p><p class="mut">${A('wl_lampe')?'Herr Okafor kümmert sich um die Lampe.':'Du brauchst eine Lampe. Vielleicht hatte der alte Förster eine.'}</p>`;
 return _dZ(v)}}
/* Umgestürzter Baum auf der Wiese: Fichte mit Wurzelteller, runder Stamm, hängende Zweige, Schnee im Winter */
const FTC={};
function fallTree(S){if(FTC[S])return FTC[S];const W=124,Hh=52,c=cv(W,Hh),x=c.getContext('2d'),wi=S==='wi',r=rng(77);
 const cy=t=>33-t*7,cx=t=>16+t*104,rad=t=>6.2-t*4.4;
 /* Schatten */
 x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.moveTo(8,44);x.quadraticCurveTo(64,50,122,38);x.quadraticCurveTo(64,44,8,40);x.fill();E(x,'rgba(0,0,0,.2)',14,45,11,3);
 /* Nadelmasse: buschig, zur Spitze schmaler */
 const mass=(side,dens,snow)=>{const B=[];for(let n=0;n<dens;n++){const t=.06+r()*.94,w=(1-t)*15+3.5,o=r();const px=cx(t)+(r()-.5)*5,py=cy(t)+side*(rad(t)*(side<0?.55:.95)+o*w*(side<0?.7:.8))+(side>0?o*o*3:0);B.push([px,py,1.6+r()*2.2*(1-t*.5),o])}
  B.sort((a,b)=>a[1]-b[1]);B.forEach(([px,py,s])=>E(x,'#14301f',px,py+1,s+.8,s*.75+.4));B.forEach(([px,py,s])=>E(x,'#1f4a2c',px,py,s,s*.7));
  B.forEach(([px,py,s],k)=>{if(k%2)E(x,'#2c6038',px-.6,py-.6,s*.6,s*.45);if(k%5===0)dot(x,'#4a8650',Math.round(px-s*.5),Math.round(py-s*.5),1,1)});
  if(snow)B.forEach(([px,py,s,o])=>{if(o>.45)Rr(x,'#eef3f8',Math.round(px-s*.7),Math.round(py-s*.75),Math.ceil(s*1.3),1)})};
 mass(-1,150,wi);
 /* Stamm */
 for(let px=12;px<=cx(1);px++){const t=(px-16)/104;if(t<-.05)continue;const tt=Math.max(0,t),yc=cy(tt),rr=rad(tt);for(let py=Math.floor(yc-rr);py<=Math.ceil(yc+rr);py++){const v=(py-yc)/rr;if(Math.abs(v)>1)continue;
  let col=v<-.62?'#8c6a46':v<-.15?'#6e4c2e':v<.45?'#563820':'#3c2616';const h=(px*7+py*13)%17;if(h===0&&Math.abs(v)<.8)col='#2e1d10';if(((px*3)%11===0)&&v>-.6&&v<.7)col='#45301c';x.fillStyle=col;x.fillRect(px,py,1,1)}}
 /* Rindenrisse, Aststummel */
 for(let k=0;k<9;k++){const t=.08+k*.1,px=Math.round(cx(t)),py=Math.round(cy(t)-rad(t)*.2);Rr(x,'#3a2414',px,py,3,1)}
 [[.3,-1],[.55,1],[.72,-1]].forEach(([t,d])=>{const px=cx(t),py=cy(t)+d*rad(t)*.7;Pg(x,'#4a3018',[px-1,py,px+1,py,px+3,py+d*5,px+1,py+d*5])});
 /* Schnee auf dem Stamm */
 if(wi)for(let px=18;px<cx(.98);px++){const t=(px-16)/104,yc=cy(t),rr=rad(t);const top=Math.round(yc-rr),h=2+(Math.sin(px*.45)>.6?1:0);Rr(x,'#f6f9fc',px,top-h+1,1,h);Rr(x,'#dbe5ee',px,top+1,1,1)}
 /* vordere Zweige */
 mass(1,70,wi);
 /* Wurzelteller */
 const rx=12,ry=30;E(x,'#3a2614',rx,ry,8.5,16);E(x,'#5a3c24',rx-1,ry-1,7,14.5);E(x,'#6c4a2e',rx-2,ry-3,4.5,9);
 for(let k=0;k<14;k++){const a=r()*Math.PI*2,d=4+r()*9;dot(x,r()<.5?'#2e1e10':'#7a5a3a',Math.round(rx+Math.cos(a)*d*.45),Math.round(ry+Math.sin(a)*d),r()<.3?2:1,1)}
 [[3,18,-1],[2,28,-1],[4,40,-1],[8,15,0],[16,16,1],[18,44,1]].forEach(([a,b,d])=>{x.strokeStyle='#4a3018';x.lineWidth=1;x.beginPath();x.moveTo(rx+(a-rx)*.4,ry+(b-ry)*.6);x.quadraticCurveTo(a+d*2,b,a-3+d*4,b+(b<ry?-4:4));x.stroke()});
 [[7,22],[15,38],[9,41]].forEach(([a,b])=>{E(x,'#8a8a84',a,b,2,1.5);dot(x,'#b0b0a8',a-1,b-1)});
 if(wi){E(x,'#f2f6fa',rx-1,ry-14,6,2.5);Rr(x,'#ffffff',rx-4,ry-16,4,1)}
 /* abgebrochene Zweige und Nadeln am Boden */
 for(let k=0;k<10;k++){const a=24+r()*92,b=40+r()*8;Rr(x,wi?'#c9d3db':'#4a3a22',Math.round(a),Math.round(b),2+Math.round(r()*3),1)}
 return FTC[S]=c}
{const _mlZ=moreList;moreList=function(list){_mlZ(list);if(scene!=='wiese'||wlS().wald)return;list.push({y:46,f:()=>X.drawImage(fallTree(season()),244,2)})}}
/* Die Wald-Aufgaben kommen bald nacheinander, ohne lange Pause */
setInterval(()=>{try{if(!G.pl||(G.intro!=null&&G.intro<3)||!ORTO())return;const S=vqS();if(S.o.length+Object.keys(S.a).length>=VQMAX)return;
 for(const q of WLQ){if(S.d[q.id]||S.o.includes(q.id)||S.a[q.id])continue;if(q.req&&!S.d[q.req])return;if(Date.now()<(S.d[q.req]||0)+60000)return;if(vqOpen(q.w))return;S.o.push(q.id);save();toast(`Im ${ortN()}: ${VN[q.w].n} bittet dich um Hilfe.`);try{labels();vqPill()}catch(e){}return}}catch(e){}},20000);
