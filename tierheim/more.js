/* Lumi Tierheim: Bauen und Deko, Hinterhof-Betriebe (Tycoon), Jahreszeiten-Events, Hunde-Parcours, Neustart mit Bonus */
G.deco=G.deco||[];G.dinv=G.dinv||{};G.biz=G.biz||{};G.pr=G.pr||0;G.ev=G.ev||{};G.pk=G.pk||{};
const mult=()=>1+.25*(G.pr||0);
const LOCS=['Lindenhof','Am Waldrand','Seeblick','Bergwiese','Sonnenhang','Mühlenbach','Kirschgarten'];
const locName=()=>LOCS[(G.pr||0)%LOCS.length];
MAPS2.hof.n=locName();

/* ---------- Deko-Bilder ---------- */
const DEKO={
bank:{n:'Bank',p:40},kuebel:{n:'Blumenkübel',p:30},laterne:{n:'Laterne',p:60,gl:1},zwerg:{n:'Gartenzwerg',p:35,out:1},vogelhaus:{n:'Vogelhaus',p:45,out:1},
brunnen:{n:'Brunnen',p:180,out:1},bogen:{n:'Lichterbogen',p:120,gl:1},sonnenblume:{n:'Sonnenblumen',p:25,s:['fr','so'],out:1},
baum:{n:'Weihnachtsbaum',p:250,s:['wi'],gl:1},schneemann:{n:'Schneemann',p:40,s:['wi'],out:1},kuerbis:{n:'Kürbislaterne',p:50,s:['he'],gl:1},
eier:{n:'Ostereier',p:30,s:['fr']},schirm:{n:'Sonnenschirm',p:70,s:['so'],out:1},
sofa:{n:'Sofa',p:90,in:1},stehlampe:{n:'Stehlampe',p:50,in:1,gl:1},pflanze:{n:'Zimmerpflanze',p:25,in:1},kratzbaum:{n:'Kratzbaum',p:70,in:1},regal:{n:'Bücherregal',p:60,in:1},
schlitten:{n:'Rentierschlitten',ev:'wi',out:1},vogelsch:{n:'Vogelscheuche',ev:'he',out:1},korb:{n:'Osterkorb',ev:'fr'},strandkorb:{n:'Strandkorb',ev:'so',out:1}};
const DSC=['hof','flur','cat','dog','buero'];const dScn=d=>d.s||'hof';
const dFits=(k,sc)=>DSC.includes(sc)&&!(DEKO[k].out&&sc!=='hof')&&!(DEKO[k].in&&sc==='hof');
const DKC={};
function dkS(k,f){const id=k+(f||0);if(DKC[id])return DKC[id];const c=cv(24,30),x=c.getContext('2d'),b=29;
if(k==='bank'){Rr(x,'#6b4428',3,b-8,2,8);Rr(x,'#6b4428',19,b-8,2,8);Rr(x,'#a8693a',2,b-10,20,3);Rr(x,'#c98a52',2,b-10,20,1);Rr(x,'#8a5a34',2,b-17,20,2);Rr(x,'#8a5a34',2,b-14,20,2);Rr(x,'#6b4428',3,b-17,2,8);Rr(x,'#6b4428',19,b-17,2,8)}
if(k==='kuebel'){Pg(x,'#b5603a',[6,b-9,18,b-9,16,b,8,b]);Rr(x,'#d07a4e',6,b-9,12,2);E(x,'#4f8a3a',12,b-12,7,4);[[8,b-14,'#e8556a'],[12,b-16,'#f2c94c'],[16,b-14,'#c9a6d8'],[10,b-11,'#f4f0e9'],[15,b-11,'#e8556a']].forEach(([a,y,c])=>{dot(x,c,a,y,2,2)})}
if(k==='laterne'){Rr(x,'#2a2a30',11,b-20,2,20);Rr(x,'#2a2a30',8,b-2,8,2);Rr(x,'#2a2a30',8,b-26,8,2);Rr(x,'#ffe08a',9,b-24,6,5);Rr(x,'#2a2a30',11,b-24,2,5);Pg(x,'#2a2a30',[7,b-26,17,b-26,12,b-29])}
if(k==='zwerg'){Rr(x,'#3a6ab0',9,b-8,6,6);Rr(x,'#5a3820',9,b-2,3,2);Rr(x,'#5a3820',13,b-2,3,2);Rr(x,'#f2c9a0',10,b-12,4,4);Rr(x,'#f4f0e9',9,b-10,6,4);Pg(x,'#c8462c',[8,b-12,16,b-12,12,b-20])}
if(k==='vogelhaus'){Rr(x,'#6b4428',11,b-14,2,14);Rr(x,'#c98a52',6,b-22,12,9);Pg(x,'#b5483a',[4,b-21,20,b-21,12,b-28]);E(x,'#3a2a1c',12,b-18,2,2);Rr(x,'#6b4428',11,b-15,3,1)}
if(k==='brunnen'){E(x,'#8a8f9a',12,b-4,11,4);E(x,'#5aa0d8',12,b-5,9,3);Rr(x,'#9aa0aa',10,b-14,4,10);E(x,'#9aa0aa',12,b-14,5,2);const w=f%2;Rr(x,'#b8e0ff',11,b-20+w,2,6);dot(x,'#dff2ff',8+w,b-16);dot(x,'#dff2ff',15-w,b-16);dot(x,'#dff2ff',9,b-8+w);dot(x,'#dff2ff',15,b-7-w)}
if(k==='bogen'){x.strokeStyle='#5a3820';x.lineWidth=2;x.beginPath();x.arc(12,b-6,10,Math.PI,0);x.stroke();Rr(x,'#5a3820',1,b-6,2,6);Rr(x,'#5a3820',21,b-6,2,6);for(let i=0;i<9;i++){const a=Math.PI+i*Math.PI/8;dot(x,(i+f)%2?'#ffe08a':'#ff9a5a',Math.round(12+Math.cos(a)*10),Math.round(b-6+Math.sin(a)*10)-1,2,2)}}
if(k==='sonnenblume'){[[7,0],[13,3],[18,1]].forEach(([a,o])=>{Rr(x,'#3d8445',a,b-16+o,1,16-o);dot(x,'#3d8445',a-2,b-8,2,1);E(x,'#f2c94c',a,b-17+o,3,3);E(x,'#6b4428',a,b-17+o,1.4,1.4)})}
if(k==='baum'){Rr(x,'#6b4428',10,b-4,4,4);Pg(x,'#2f6b3a',[2,b-4,22,b-4,12,b-14]);Pg(x,'#3a7f45',[4,b-11,20,b-11,12,b-20]);Pg(x,'#469052',[6,b-17,18,b-17,12,b-26]);
 [[6,b-6,'#c8462c'],[17,b-7,'#f2c94c'],[10,b-9,'#4f7fc0'],[14,b-13,'#c8462c'],[8,b-14,'#f2c94c'],[15,b-18,'#4f7fc0'],[11,b-20,'#c8462c']].forEach(([a,y,c],i)=>dot(x,(i+f)%3===0?'#fff6c2':c,a,y,2,2));Pg(x,'#f6d27a',[12,b-29,14,b-26,10,b-26]);dot(x,'#fff6c2',11,b-27,2,1);Rr(x,'#c8462c',3,b-2,5,3);Rr(x,'#4f7fc0',16,b-2,5,3);dot(x,'#f2c94c',5,b-2,1,3);dot(x,'#f4f0e9',18,b-2,1,3)}
if(k==='schneemann'){E(x,'#ffffff',12,b-5,7,5);E(x,'#ffffff',12,b-13,5,4);E(x,'#ffffff',12,b-19,4,3);dot(x,'#2a1d15',10,b-20);dot(x,'#2a1d15',13,b-20);Rr(x,'#e07a2e',12,b-19,3,1);Rr(x,'#c8462c',8,b-16,8,2);Rr(x,'#2a1d15',9,b-26,6,4);Rr(x,'#2a1d15',8,b-22,8,1);dot(x,'#2a1d15',12,b-13);dot(x,'#2a1d15',12,b-10)}
if(k==='kuerbis'){E(x,'#d96a1e',12,b-6,9,6);E(x,'#e8822e',9,b-6,3,5.5);E(x,'#e8822e',15,b-6,3,5.5);Rr(x,'#3d6a2a',11,b-14,2,3);const g=f%2?'#ffe08a':'#ffc24a';Pg(x,g,[7,b-9,10,b-9,8.5,b-7]);Pg(x,g,[14,b-9,17,b-9,15.5,b-7]);Rr(x,g,8,b-5,9,2);dot(x,'#d96a1e',10,b-5);dot(x,'#d96a1e',14,b-4)}
if(k==='eier'){Rr(x,'#5f9a3a',3,b-2,18,2);[[6,'#f2b8cc','#f4f0e9'],[12,'#a8d0f0','#f2c94c'],[17,'#cfe3a8','#e8556a']].forEach(([a,c,s])=>{E(x,c,a,b-6,3,4);Rr(x,s,a-3,b-6,6,1)})}
if(k==='schirm'){Rr(x,'#f4f0e9',11,b-22,2,22);Pg(x,'#4fa0c8',[0,b-20,24,b-20,12,b-28]);for(let i=0;i<4;i++)Pg(x,'#f4f0e9',[3+i*6,b-20,6+i*6,b-20,12,b-28]);Rr(x,'#e8c26a',4,b-2,16,2)}
if(k==='schlitten'){Rr(x,'#8a8f9a',2,b-2,20,1);dot(x,'#8a8f9a',21,b-4,1,2);Rr(x,'#c8462c',4,b-9,15,6);Rr(x,'#e8604a',4,b-9,15,1);Pg(x,'#c8462c',[4,b-9,4,b-15,8,b-9]);Rr(x,'#f2c94c',6,b-6,11,1);Rr(x,'#4f7fc0',9,b-13,5,4);Rr(x,'#f2c94c',11,b-13,1,4);Rr(x,'#3a8a45',14,b-12,4,3)}
if(k==='vogelsch'){Rr(x,'#6b4428',11,b-24,2,24);Rr(x,'#6b4428',3,b-18,18,2);Rr(x,'#6a5aa0',7,b-18,10,9);Rr(x,'#e8c26a',3,b-17,3,2);Rr(x,'#e8c26a',18,b-17,3,2);E(x,'#e8c26a',12,b-22,3,3);Rr(x,'#2a2230',8,b-26,8,1);Rr(x,'#2a2230',10,b-29,4,3);dot(x,'#2a1d15',11,b-22);dot(x,'#2a1d15',13,b-22);Rr(x,'#e8c26a',10,b-9,1,3);Rr(x,'#e8c26a',13,b-9,1,3)}
if(k==='korb'){x.strokeStyle='#8a5a34';x.lineWidth=1;x.beginPath();x.arc(12,b-8,7,Math.PI,0);x.stroke();Pg(x,'#c98a52',[4,b-8,20,b-8,18,b,6,b]);Rr(x,'#a8693a',4,b-8,16,1);Rr(x,'#a8693a',6,b-4,13,1);E(x,'#f2b8cc',9,b-9,2.5,3);E(x,'#a8d0f0',13,b-10,2.5,3);E(x,'#f2e27a',16,b-9,2.5,3);Rr(x,'#5f9a3a',5,b-8,14,1)}
if(k==='strandkorb'){Rr(x,'#e8d6a8',3,b-18,18,18);Pg(x,'#e8d6a8',[3,b-18,21,b-18,19,b-24,5,b-24]);Rr(x,'#4f7fc0',5,b-16,14,9);for(let i=0;i<4;i++)Rr(x,'#f4f0e9',5+i*4,b-16,2,9);Rr(x,'#c8b080',3,b-6,18,2);Rr(x,'#c8b080',3,b-18,1,18);Rr(x,'#c8b080',20,b-18,1,18)}
if(k==='sofa'){Rr(x,'#5a3a6a',1,b-14,22,8);Rr(x,'#8a6aa0',2,b-13,20,6);Rr(x,'#6a4a80',0,b-9,24,7);Rr(x,'#9a7ab0',3,b-9,8,3);Rr(x,'#9a7ab0',13,b-9,8,3);Rr(x,'#3a2a1c',2,b-2,2,2);Rr(x,'#3a2a1c',20,b-2,2,2);Rr(x,'#e8b13a',4,b-12,4,3)}
if(k==='stehlampe'){Rr(x,'#3a2a1c',8,b-2,8,2);Rr(x,'#3a2a1c',11,b-22,2,20);Pg(x,f%2?'#ffe8a8':'#ffdf8a',[6,b-22,18,b-22,15,b-29,9,b-29]);Rr(x,'#e8c26a',6,b-22,12,1)}
if(k==='pflanze'){Pg(x,'#c98a52',[7,b-8,17,b-8,15,b,9,b]);Rr(x,'#a8693a',7,b-8,10,2);[[12,b-24,4,8],[7,b-18,4,6],[17,b-18,4,6],[9,b-13,4,4],[15,b-13,4,4]].forEach(([a,y,r1,r2])=>E(x,'#3d8445',a,y,r1,r2));Rr(x,'#2f6b3a',11,b-20,2,12);dot(x,'#5fa85a',11,b-26,2,3)}
if(k==='kratzbaum'){Rr(x,'#d8c29a',4,b-2,16,2);Rr(x,'#c9a878',7,b-24,3,22);Rr(x,'#c9a878',15,b-14,3,12);Rr(x,'#8a6aa0',3,b-26,10,3);Rr(x,'#8a6aa0',12,b-16,10,3);E(x,'#6a4a80',8,b-9,5,4);E(x,'#2a1d15',8,b-9,2.5,2.5);for(let i=0;i<5;i++)Rr(x,'#a8885a',7,b-22+i*4,3,1);dot(x,'#e8556a',19,b-13,2,2);Rr(x,'#f4f0e9',20,b-11,1,4)}
if(k==='regal'){Rr(x,'#6b4428',3,b-26,18,26);Rr(x,'#8a5a34',4,b-25,16,24);[b-18,b-10].forEach(y=>Rr(x,'#6b4428',4,y,16,2));[[5,b-25,'#c8462c'],[8,b-25,'#4f7fc0'],[11,b-24,'#e8b13a'],[14,b-25,'#5f8a3a'],[5,b-17,'#8a6aa0'],[9,b-17,'#f4f0e9'],[12,b-16,'#c8462c'],[16,b-17,'#4f7fc0'],[6,b-9,'#5f8a3a'],[10,b-9,'#e8b13a'],[14,b-8,'#c8462c']].forEach(([a,y,c])=>Rr(x,c,a,y,3,7))}
return DKC[id]=c}
const dkU=k=>dkS(k,0).toDataURL();
const dkOn=d=>{const s=DEKO[d.k].s;return!s||s.includes(season())};

/* ---------- Events ---------- */
const EVS={wi:{n:'Winterwunder',t:'Schneeflocken',d:'Im Winter: Schneeflocken sammeln und den Hof festlich machen.',dk:'schlitten',acc:'wmuetze',c:['#c8462c','#f4f0e9']},
he:{n:'Kürbisnacht',t:'Kürbisse',d:'Im Herbst: Kürbisse sammeln für die gruselig-gemütliche Nacht.',dk:'vogelsch',acc:'hexenhut',c:['#e07a2e','#5a3a9a']},
fr:{n:'Frühlingsfest',t:'Ostereier',d:'Im Frühling: bunte Eier sammeln und alles blühen lassen.',dk:'korb',acc:'hasenohren',c:['#f2b8cc','#cfe3a8']},
so:{n:'Sommerfest',t:'Muscheln',d:'Im Sommer: Muscheln sammeln und den Hof zum Strand machen.',dk:'strandkorb',acc:'sonnenhut',c:['#4fa0c8','#f2e27a']}};
Object.assign(ACC,{wmuetze:{n:'Weihnachtsmütze',s:'h',r:'l',ev:'wi'},hexenhut:{n:'Hexenhut',s:'h',r:'l',ev:'he'},hasenohren:{n:'Hasenohren',s:'h',r:'l',ev:'fr'},sonnenhut:{n:'Strohhut',s:'h',r:'l',ev:'so'}});
const _accDraw=accDraw;
accDraw=function(x,k,p,fr){const[a,b]=p;
if(k==='wmuetze'){Pg(x,'#c8462c',[a-3,b,a+4,b,a+4,b-5]);Rr(x,'#c8462c',a-3,b-2,6,2);Rr(x,'#f4f0e9',a-3,b,8,1);dot(x,'#f4f0e9',a+4,b-6,2,2);return}
if(k==='hexenhut'){Rr(x,'#2a2230',a-4,b,9,1);Pg(x,'#2a2230',[a-2,b,a+3,b,a+2,b-7]);Rr(x,'#e07a2e',a-2,b-1,5,1);return}
if(k==='hasenohren'){Rr(x,'#f4f0e9',a-3,b-6,2,6);Rr(x,'#f4f0e9',a+1,b-6,2,6);dot(x,'#f2b8cc',a-3,b-5,1,4);dot(x,'#f2b8cc',a+2,b-5,1,4);return}
if(k==='sonnenhut'){Rr(x,'#e8c26a',a-4,b,9,1);Rr(x,'#e8c26a',a-2,b-3,5,3);Rr(x,'#c8462c',a-2,b-1,5,1);dot(x,'#b8963a',a-4,b+1,9,1);return}
_accDraw(x,k,p,fr)};
function rollAcc(){let r=Math.random()*100,rr='g',acc=0;for(const k of['g','s','e','l']){acc+=BW[k];if(r<acc){rr=k;break}}return pick(Object.keys(ACC).filter(k=>ACC[k].r===rr&&!ACC[k].ev))}
const evNow=()=>EVS[season()];
function evKey(){const d=new Date(),s=season();return s+(s==='wi'&&d.getMonth()<2?d.getFullYear()-1:d.getFullYear())}
function evSt(){const k=evKey();if(G.ev.k!==k)G.ev={k,n:0,got:{}};return G.ev}
function evGain(n,why){const e=evSt();e.n+=n;save();if(why)toast(`+${n} ${evNow().t}${why?' '+why:''}`)}
const TKC={};function tokU(s){if(TKC[s])return TKC[s];const c=cv(8,8),x=c.getContext('2d');
if(s==='wi'){['#ffffff'].forEach(w=>{Rr(x,w,3,0,2,8);Rr(x,w,0,3,8,2);dot(x,w,1,1,2,2);dot(x,w,5,1,2,2);dot(x,w,1,5,2,2);dot(x,w,5,5,2,2)});dot(x,'#a8d0f0',3,3,2,2)}
if(s==='he'){E(x,'#d96a1e',4,5,4,3);Rr(x,'#3d6a2a',3,0,2,2);dot(x,'#e8822e',2,4,1,2)}
if(s==='fr'){E(x,'#f2b8cc',4,4,3,4);Rr(x,'#f2e27a',1,4,6,1)}
if(s==='so'){Pg(x,'#f2a8b0',[4,0,8,7,0,7]);dot(x,'#d8808a',3,3,1,4);dot(x,'#d8808a',5,4,1,3)}
return TKC[s]=c.toDataURL()}

/* ---------- Hinterhof mit Betrieben ---------- */
const BIZ={kueche:{n:'Futterküche',p:200,lv:2,r:'futter',rate:.25,d:'Kocht Futter für deine Tiere.',x:70},
arzt:{n:'Tierarztpraxis',p:350,lv:3,r:'herz',rate:.1,d:'Die Tierärztin hilft auch Nachbarn. Dafür gibt es Herzen.',x:190},
cafe:{n:'Katzencafé',p:500,lv:5,r:'taler',rate:1.5,d:'Gäste trinken Kakao zwischen den Katzen und bringen Taler.',x:310}};
const RES={futter:['food','Futter'],herz:['heart','Herzen'],taler:['coin','Taler']};
const CAPM=120,ST={x:420};
MAPS2.werk={w:480,h:176,n:'Hinterhof'};
const bizCost=k=>Math.round(BIZ[k].p*.75*(G.biz[k]?G.biz[k].l:0));
function bizAmt(k){const b=G.biz[k];if(!b)return 0;const m=Math.min(CAPM,(Date.now()-b.t)/60000);return Math.floor(BIZ[k].rate*b.l*m*(BIZ[k].r==='futter'?1:mult()))}
const bizFull=k=>G.biz[k]&&(Date.now()-G.biz[k].t)/60000>=CAPM;
function werkBg(){const m=MAPS2.werk,c=RB.werk||(RB.werk=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(77);x.clearRect(0,0,m.w,m.h);
grassFill(x,0,0,m.w,m.h,r,GSA());cobble(x,r,0,112,m.w,40);
Rr(x,'#8a5a34',0,0,m.w,4);for(let i=0;i<m.w;i+=12){Rr(x,'#a8693a',i,0,8,14);Rr(x,'#c98a52',i,0,8,1)}
for(const k in BIZ){const B=BIZ[k],b=G.biz[k],X0=B.x-38,Y0=26;if(!b){dashed(x,X0,Y0+8,76,70);signPost(x,B.x-8,Y0+34,lv(G.ans)<B.lv);continue}
 const L=b.l,wall=k==='kueche'?'#c8743c':k==='arzt'?'#f4f0e9':'#f2d9b0',roof=k==='kueche'?'#6b3a2a':k==='arzt'?'#3a7a5a':'#8f3528';
 Rr(x,'rgba(0,0,0,.18)',X0+2,Y0+80,76,4);Rr(x,wall,X0,Y0+26,76,56);Pg(x,roof,[X0-4,Y0+28,X0+80,Y0+28,X0+64,Y0+6,X0+12,Y0+6]);Rr(x,'rgba(255,255,255,.18)',X0+12,Y0+6,52,2);
 if(k==='kueche'){for(let j=0;j<7;j++)for(let i=0;i<10;i++)if((i+j)%3===0)Rr(x,'#b0602e',X0+2+i*7+(j%2)*3,Y0+28+j*8,5,1);Rr(x,'#5a3020',X0+56,Y0-4,8,14)}
 if(k==='arzt'){Rr(x,'#3a9a5a',B.x-5,Y0+30,10,3);Rr(x,'#3a9a5a',B.x-1.5,Y0+26.5,3,10)}
 if(k==='cafe'){for(let i=0;i<8;i++)Rr(x,i%2?'#f4f0e9':'#c8462c',X0+i*9.5,Y0+40,9.5,6);Pg(x,'#8f3528',[X0,Y0+46,X0+76,Y0+46,X0+76,Y0+48,X0,Y0+48])}
 Rr(x,'#5a3820',B.x-7,Y0+60,14,22);Rr(x,'#8a5a34',B.x-6,Y0+61,12,21);dot(x,'#f2c94c',B.x+3,Y0+71,2,2);
 [[X0+8,Y0+56],[X0+54,Y0+56]].forEach(([a,b2])=>{Rr(x,'#5a3820',a,b2,14,12);Rr(x,'#bfe0f0',a+1,b2+1,12,10);Rr(x,'#5a3820',a+7,b2,1,12)});
 if(L>=2){[[X0+8,Y0+68],[X0+54,Y0+68]].forEach(([a,b2])=>{Rr(x,'#8a5a34',a-1,b2,16,3);dot(x,'#e8556a',a+1,b2-1,2,2);dot(x,'#f2c94c',a+6,b2-1,2,2);dot(x,'#e8556a',a+11,b2-1,2,2)})}
 if(L>=3){Rr(x,'#2a2a30',X0-6,Y0+50,2,32);Rr(x,'#ffe08a',X0-8,Y0+46,6,5)}
 if(L>=4){Rr(x,'#5a3820',B.x-6,Y0+14,12,10);Rr(x,'#bfe0f0',B.x-5,Y0+15,10,8)}
 if(L>=5){Rr(x,'#f2c94c',X0+12,Y0+6,52,1);Rr(x,'#f2c94c',X0-4,Y0+27,84,1)}
 Rr(x,'#6e4022',B.x-22,Y0+18+(k==='kueche'?0:0),44,10);Rr(x,'#f4e3c1',B.x-21,Y0+19,42,8);for(let i=0;i<L;i++)Pg(x,'#e8b13a',[B.x-12+i*6,Y0+20,B.x-10+i*6,Y0+20,B.x-11+i*6,Y0+25])}
// Event-Stand
const e=evNow();if(e){const a=ST.x;Rr(x,'#6b4428',a-26,56,3,44);Rr(x,'#6b4428',a+23,56,3,44);Rr(x,'#a8693a',a-28,82,56,18);Rr(x,'#c98a52',a-28,82,56,2);for(let i=0;i<7;i++)Pg(x,e.c[i%2],[a-30+i*8.6,50,a-30+(i+1)*8.6,50,a-30+(i+1)*8.6,60,a-30+i*8.6,58]);Rr(x,e.c[0],a-30,44,60,7);
 const dk=dkS(e.dk,0);x.drawImage(dk,a-24,70-16)}
Rr(x,'#5a3820',0,0,4,m.h);Rr(x,'#5a3820',m.w-4,0,4,m.h);
return c}
const _roomBg=roomBg;roomBg=function(s){return s==='werk'?werkBg():_roomBg(s)};
const _solids=solids;solids=function(s){if(s!=='werk')return _solids(s);const R=[[0,0,480,22],[0,0,4,176],[476,0,480,176],[0,172,480,176]];for(const k in BIZ){const B=BIZ[k];if(G.biz[k])R.push([B.x-40,40,B.x+40,108]);else R.push([B.x-10,58,B.x+6,80])}if(evNow())R.push([ST.x-28,74,ST.x+28,100]);return R};
const _objs=objs;objs=function(s){const O=s==='werk'?[]:_objs(s);const o=(rc,ap,lab,lp,a,v)=>O.push({rc,ap,lab,lp,a,v});
if(s==='hof')o([0,262,22,298],[14,280],'Hinterhof',[30,270],'enter','werk');
if(s==='werk'){o([0,112,18,160],[14,132],'Zum Hof',[32,132],'enter','hof');for(const k in BIZ){const B=BIZ[k];o([B.x-40,26,B.x+40,110],[B.x,118],G.biz[k]?BIZ[k].n:'Bauplatz',[B.x,G.biz[k]?38:50],'biz',k)}if(evNow())o([ST.x-30,44,ST.x+30,100],[ST.x,110],evNow().n,[ST.x,40],'evshop','')}
return O};
const _spawnFor=spawnFor;spawnFor=function(to,from){if(to==='werk')return[24,134];if(to==='hof'&&from==='werk')return[22,280];return _spawnFor(to,from)};
LIGHTS.werk=[[BIZ.kueche.x,96,40],[BIZ.arzt.x,96,40],[BIZ.cafe.x,96,40],[ST.x,70,40],[30,130,30]];
const LH0={};DSC.forEach(s=>LH0[s]=(LIGHTS[s]||[]).slice());
function decoLights(){DSC.forEach(s=>{if(!LH0[s])LH0[s]=(LIGHTS[s]||[]).slice();LIGHTS[s]=LH0[s].concat(G.deco.filter(d=>dScn(d)===s&&DEKO[d.k].gl&&dkOn(d)).map(d=>[d.x,d.y-12,22]))})}
decoLights();

/* ---------- Zeichnen (Haken in draw) ---------- */
let BM=null;
function moreList(list){const now=performance.now(),f=Math.floor(now/400)%2;
if(DSC.includes(scene)){G.deco.forEach((d,i)=>{if(dScn(d)!==scene||!dkOn(d))return;if(BM&&BM.mv===i)return;list.push({y:d.y,f:()=>{X.drawImage(dkS(d.k,DEKO[d.k].gl||d.k==='brunnen'?f:0),d.x-12,d.y-29);if(BM&&!BM.k&&BM.sel===i){X.strokeStyle='#f6d27a';X.lineWidth=1;X.strokeRect(d.x-12.5,d.y-30.5,25,31)}}})});
 if(scene==='hof')list.push({y:262,f:()=>{Rr(X,'#6b4428',6,252,2,14);Rr(X,'#a8693a',2,248,26,8);Pg(X,'#a8693a',[28,248,32,252,28,256])}});
 if(BM&&BM.k){const g=BM.ok;list.push({y:BM.y,f:()=>{X.globalAlpha=.5;X.fillStyle=g?'#8fc25a':'#e07a5f';X.beginPath();X.ellipse(BM.x,BM.y,10,4,0,0,7);X.fill();X.globalAlpha=.85;X.drawImage(dkS(BM.k,0),BM.x-12,BM.y-29);X.globalAlpha=1}})}}
if(scene==='werk'){for(const k in BIZ){const a=bizAmt(k);if(a>0){const B=BIZ[k],y=20+Math.sin(now/300+B.x)*2;list.push({y:200,f:()=>{Rr(X,'#2b1d14',B.x+22,y-1,14,14);Rr(X,bizFull(k)?'#ffe08a':'#fbf1d9',B.x+23,y,12,12);X.drawImage(icoC(RES[BIZ[k].r][0]),B.x+25,y+2)}})}}
 if(G.biz.kueche&&Math.random()<.05)FX.push({k:'s',x:BIZ.kueche.x+22,y:20,vy:-8,t:0,d:2.5,sc:'werk'})}}

/* ---------- Bauen ---------- */
const dkFree=k=>(G.dinv[k]||0);
function placeOk(x,y,skip){const sc=scene,m=MAPS2[sc];if(!DSC.includes(sc))return false;
if(sc==='hof'){if(y>246||y<132||x<16||x>464)return false;if(Math.abs(x-240)<16&&y<160)return false}
else{if(y<62||y>m.h-12||x<16||x>m.w-16)return false;if(sc==='flur'){if(Math.abs(x-200)<26&&y>140)return false;for(const k in FDOOR)if(Math.abs(x-FDOOR[k])<20&&y<80)return false}else if(Math.abs(x-m.w/2)<26&&y>140)return false}
const g=grid(sc);if(!freeAt(g,x,y)||!freeAt(g,x-6,y)||!freeAt(g,x+6,y))return false;
return!G.deco.some((d,i)=>i!==skip&&dScn(d)===sc&&dkOn(d)&&Math.abs(d.x-x)<14&&Math.abs(d.y-y)<8)}
function bmBar(){let b=$('#bm');if(!BM){if(b)b.remove();$('#hb').hidden=scene==='td';return}if(!b){b=document.createElement('div');b.id='bm';$('#stage').appendChild(b)}$('#hb').hidden=true;
const nm=BM.k?DEKO[BM.k].n:BM.sel!=null?DEKO[G.deco[BM.sel].k].n:'';
b.innerHTML=BM.k?`<span>${esc(nm)}: ${BM.x==null?`Tippe auf den Boden${scene==='hof'?'':' im '+MAPS2[scene].n}, wo es stehen soll.`:BM.ok?'Passt hier.':'Hier ist kein Platz.'}</span><button class="px grn" data-a="bmok"${BM.ok?'':' disabled'}>Hinstellen</button><button class="px alt" data-a="bmx">Abbrechen</button>`
:`<span>${BM.sel!=null?esc(nm)+' ausgewählt.':`Bau-Modus (${MAPS2[scene].n}): Tippe auf eine Deko, um sie zu verschieben oder einzulagern.`}</span>${BM.sel!=null?'<button class="px" data-a="bmmv">Verschieben</button><button class="px alt" data-a="bmin">Einlagern</button>':''}<button class="px alt" data-a="bmshop">Laden</button><button class="px grn" data-a="bmx">Fertig</button>`}
const _tapWorld=tapWorld;tapWorld=function(x,y){if(!BM||!DSC.includes(scene))return _tapWorld(x,y);
if(BM.k){BM.x=Math.round(x/2)*2;BM.y=Math.round(y/2)*2;BM.ok=placeOk(BM.x,BM.y,BM.mv);bmBar();return}
let s=null;G.deco.forEach((d,i)=>{if(dScn(d)===scene&&dkOn(d)&&Math.abs(x-d.x)<11&&y>d.y-28&&y<d.y+3)s=i});BM.sel=s;bmBar()};
DLG.shop=()=>{const S=season(),tab=D.tab||'laden';const inv=Object.keys(G.dinv).filter(k=>G.dinv[k]>0);
return`<h2>Bauen und Deko</h2><div class="btns"><button class="px${tab==='laden'?'':' alt'}" data-a="shtab" data-v="laden">Laden</button><button class="px${tab==='lager'?'':' alt'}" data-a="shtab" data-v="lager">Lager${inv.length?' '+inv.reduce((a,k)=>a+G.dinv[k],0):''}</button><button class="px alt" data-a="bmedit">Möbel und Deko umstellen</button></div>
${tab==='laden'?`<p class="mut">Kaufe Deko mit Talern. Aufgestellt wird da, wo du gerade stehst: im Hof, im Flur oder in einem Zimmer. Saison-Sachen gibt es nur in ihrer Jahreszeit, außerhalb der Saison sind sie eingelagert.</p><div class="alb">${Object.keys(DEKO).filter(k=>!DEKO[k].ev&&(!DEKO[k].s||DEKO[k].s.includes(S))).map(k=>`<div><img src="${dkU(k)}" alt="">${DEKO[k].n}${DEKO[k].s?'<br><span class="r-e">Saison</span>':DEKO[k].out?'<br><span class="mut">Nur draußen</span>':DEKO[k].in?'<br><span class="mut">Nur drinnen</span>':''}<br><button class="px" data-a="dkbuy" data-v="${k}"${G.taler<DEKO[k].p?' disabled':''}>${DEKO[k].p} Taler</button></div>`).join('')}</div>`
:inv.length?`<p class="mut">Tippe auf „Aufstellen“, dann auf einen freien Platz. Stell dich vorher in den Raum, den du schmücken willst.</p><div class="alb">${inv.map(k=>`<div><img src="${dkU(k)}" alt="">${DEKO[k].n}<br><span class="mut">${G.dinv[k]}x</span><br><button class="px grn" data-a="dkput" data-v="${k}">Aufstellen</button></div>`).join('')}</div>`:'<p class="mut">Das Lager ist leer.</p>'}${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}`};
function bmStart(o){if(D)closeD();const ok=o.k?dFits(o.k,scene):DSC.includes(scene);if(!ok){const to=o.k&&DEKO[o.k].in?'flur':'hof';enter(to);setTimeout(()=>{BM=o;bmBar();if(o.k&&DEKO[o.k].in)toast('Drinnen aufstellen: Hier im Flur oder geh vorher in ein Zimmer.')},260);return}BM=o;bmBar()}

/* ---------- Fenster: Betrieb, Event, Parcours, Neustart ---------- */
DLG.biz=k=>{const B=BIZ[k],b=G.biz[k],L=lv(G.ans),[ic,rn]=RES[B.r];
if(!b)return`<h2>Bauplatz: ${B.n}</h2><p>${B.d}</p><p class="mut">Produziert ${rn}, auch wenn du nicht spielst (bis zu 2 Stunden lang).</p>${L<B.lv?`<p class="msg">Ab Stufe ${B.lv}.</p>`:`<div class="btns"><button class="px grn" data-a="bzbuild" data-v="${k}"${G.taler<B.p?' disabled':''}>Bauen <small>${B.p} Taler</small></button></div>`}`;
const a=bizAmt(k),per=Math.round(B.rate*b.l*60*(B.r==='futter'?1:mult())),uc=bizCost(k);
return`<h2>${B.n} <span class="mut">Stufe ${b.l} von 5</span></h2><p>${B.d}</p><p class="mut">${per} ${rn} pro Stunde, speichert bis zu 2 Stunden.${G.pr&&B.r!=='futter'?` Mit Neustart-Bonus +${G.pr*25} %.`:''}</p>
<div class="msg"><img src="${icoU(ic)}" alt="" style="width:16px;image-rendering:pixelated;vertical-align:-2px"> ${a} ${rn} bereit${bizFull(k)?' · voll':''}</div>${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}
<div class="btns"><button class="px grn" data-a="bzget" data-v="${k}"${a?'':' disabled'}>Einsammeln</button>${b.l<5?`<button class="px" data-a="bzup" data-v="${k}"${G.taler<uc?' disabled':''}>Ausbauen <small>${uc} Taler</small></button>`:''}</div>`};
DLG.evshop=()=>{const e=evNow(),s=evSt(),S=season();const it=[['dk',e.dk,DEKO[e.dk].n,20,dkU(e.dk)],['acc',e.acc,ACC[e.acc].n,15,accU(e.acc)],['box','','Lumi-Box',8,boxU()]];
return`<h2>${e.n}</h2><p>${e.d}</p><p><img src="${tokU(S)}" alt="" style="width:16px;image-rendering:pixelated;vertical-align:-2px"> <b>${s.n} ${e.t}</b></p>
<p class="mut">So sammelst du: Betriebe im Hinterhof einsammeln (+1), Tiere versorgen (manchmal +1), Hunde-Parcours (+3), Tier vermitteln (+5).</p>
<div class="alb evg">${it.map(([t,k,n,p,img])=>`<div>${img?`<img src="${img}" alt="">`:''}<b>${n}</b>${t!=='box'?'<span class="r-l">Nur im Event</span>':''}<button class="px" data-a="evbuy" data-v="${t}"${s.n<p||(t!=='box'&&s.got[t])?' disabled':''}>${t!=='box'&&s.got[t]?'Hast du':p+' '+e.t}</button></div>`).join('')}</div>${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}`};
DLG.park=()=>{const ds=resid('dog');const pk=pkDay();return`<h2>Hunde-Parcours</h2><p>Ein kleiner Lauf über Hürden und durch Reifen. Tippe, damit der Hund springt.</p><p class="mut">Heute noch ${Math.max(0,3-pk.n)} von 3 Läufen mit Belohnung (Taler und Vertrauen).</p><div class="alist">${ds.length?ds.map(a=>`<button class="arow" data-a="pkgo" data-v="${a.id}"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b><br><span class="mut">${tl(a.trust)}</span></span></button>`).join(''):'<p class="mut">Gerade wohnt kein Hund bei dir.</p>'}</div>`};
const _encl=DLG.encl;DLG.encl=k=>_encl(k)+(k==='dr'&&G.built.dr?`<div class="btns"><button class="px abl" data-a="park">Hunde-Parcours</button></div>`:'');
DLG.prest=()=>{const L=lv(G.ans),all=Object.keys(BIZ).every(k=>G.biz[k]),ok=L>=10&&all;return`<h2>Neues Tierheim eröffnen</h2><p>Du ziehst an einen neuen Ort: <b>${LOCS[((G.pr||0)+1)%LOCS.length]}</b>. Taler, Stufe und Betriebe fangen von vorn an.</p><p>Es bleiben: alle Tiere, Gehege und Anbauten, deine Deko, Anziehsachen und deine Figur.</p><p><b>Bonus:</b> Jeder Neustart gibt einen Stern und +25 % auf alle Taler, Herzen aus Betrieben und Belohnungen für immer. Jetzt: ${G.pr||0} ${G.pr===1?'Stern':'Sterne'}.</p>
${ok?`<div class="btns"><button class="px red" data-a="prgo">Umziehen</button><button class="px alt" data-a="dclose">Noch nicht</button></div>`:`<p class="msg">Möglich ab Stufe 10 mit allen drei Betrieben im Hinterhof. Du bist auf Stufe ${L}${all?'':', es fehlen noch Betriebe'}.</p>`}`};
const _menu=DLG.menu;DLG.menu=()=>{const e=evNow();return _menu().replace('<button class="px" data-a="env">',`<button class="px" data-a="shop">Bauen und Deko</button>${e?`<button class="px abl" data-a="evshop">Event: ${e.n}</button>`:''}<button class="px" data-a="prest">Neues Tierheim${G.pr?' ('+G.pr+(G.pr===1?' Stern':' Sterne')+')':''}</button><button class="px" data-a="env">`)};

/* ---------- Parcours-Minispiel ---------- */
const pkDay=()=>{const d=new Date().toDateString();if(G.pk.d!==d)G.pk={d,n:0};return G.pk};
let PK=null;
function pkStart(id){const a=A(id);if(!a)return;closeD();const o=document.createElement('div');o.id='pk';o.innerHTML=`<div class="pkt"><b>Hunde-Parcours mit ${esc(a.name)}</b><span id="pks">0 von 12</span><button class="px alt" data-a="pkx">Aufhören</button></div><canvas id="pkc" width="320" height="120"></canvas><p id="pkh">Tippe irgendwo, um zu springen.</p>`;$('#stage').appendChild(o);
const c=$('#pkc');PK={a,c,x:c.getContext('2d'),y:0,vy:0,ob:[],sp:80,dist:0,next:90,n:0,ok:0,hit:0,t:0,st:0,done:0,last:performance.now(),fr:0};PK.x.imageSmoothingEnabled=false;
o.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();if(PK&&!PK.done&&PK.y===0)PK.vy=-175});requestAnimationFrame(pkLoop)}
function pkLoop(now){if(!PK)return;const p=PK,dt=Math.min(.05,(now-p.last)/1000);p.last=now;const x=p.x,GY=98;
if(!p.done){p.t+=dt;p.sp=Math.min(150,80+p.t*4)*(p.st>0?.55:1);p.st=Math.max(0,p.st-dt);p.vy+=520*dt;p.y=Math.min(0,p.y+p.vy*dt);if(p.y===0)p.vy=0;p.fr+=dt*p.sp/40;
 p.next-=p.sp*dt;if(p.next<=0&&p.n<12){p.ob.push({x:330,k:Math.random()<.5?'h':'r',d:0});p.n++;p.next=110+Math.random()*70}
 p.ob.forEach(o=>{o.x-=p.sp*dt;if(!o.d&&o.x<74&&o.x>50){if(p.y<-12){o.d=1;p.ok++}else{o.d=2;p.hit++;p.st=.6}}if(!o.d&&o.x<=50){o.d=1;p.ok++}});
 p.ob=p.ob.filter(o=>o.x>-20);const s=$('#pks');if(s)s.textContent=`${p.ok} von 12`;if(p.n>=12&&!p.ob.length)pkEnd()}
// Bild
const S=season();x.fillStyle=GSA()[0];x.fillRect(0,0,320,120);x.fillStyle=S==='wi'?'#dfe8f0':'#b8d8f0';x.fillRect(0,0,320,44);for(let i=0;i<320;i+=12){Rr(x,'#a8693a',(i-(p.dist|0)%12+12)%332-12,34,8,12)}Rr(x,'#c98a52',0,40,320,2);
p.dist+=p.sp*dt*.5;Rr(x,'#8aa060',0,GY+2,320,20);for(let i=0;i<320;i+=20)Rr(x,'#7a9050',(i-(p.dist*2|0)%20+20)%340-20,GY+8,8,2);
p.ob.forEach(o=>{const a=Math.round(o.x);if(o.k==='h'){Rr(x,'#f4f0e9',a,GY-12,2,14);Rr(x,'#f4f0e9',a+10,GY-12,2,14);for(let i=0;i<3;i++)Rr(x,i%2?'#f4f0e9':'#c8462c',a+i*4,GY-12,4,2)}else{Rr(x,'#6b4428',a+5,GY-6,2,8);x.strokeStyle='#e8b13a';x.lineWidth=2;x.beginPath();x.ellipse(a+6,GY-16,4,9,0,0,7);x.stroke()}if(o.d===2){Rr(x,'#e07a5f',a+2,GY-26,8,2)}});
const sp=aSprA(p.a,p.done?'sit':(p.y<0?'walk1':Math.floor(p.fr)%2?'walk1':'walk0'),0);if(p.st>0&&Math.floor(p.t*10)%2)x.globalAlpha=.5;x.fillStyle='rgba(0,0,0,.2)';x.fillRect(48,GY+1,22,2);x.drawImage(sp,60-sp.width/2,GY+2-sp.height+Math.round(p.y));x.globalAlpha=1;
requestAnimationFrame(pkLoop)}
function pkEnd(){const p=PK;p.done=1;const pk=pkDay(),paid=pk.n<3;let msg;if(paid){pk.n++;const t=Math.round(p.ok*4*mult());G.taler+=t;const tr=Math.ceil(p.ok/3);p.a.trust=Math.min(100,p.a.trust+tr);msg=`+${t} Taler, ${esc(p.a.name)} +${tr} Vertrauen.`;if(evNow())evSt().n+=3,msg+=` +3 ${evNow().t}.`;save();hud()}else msg='Für heute gibt es keine Belohnung mehr, aber Spaß macht es trotzdem.';
$('#pkh').innerHTML=`<b>${p.ok} von 12 geschafft${p.ok===12?', fehlerfrei!':'.'}</b> ${msg} <button class="px grn" data-a="pkagain">Nochmal</button>`}
function pkClose(){PK=null;const o=$('#pk');if(o)o.remove()}

/* ---------- Haken in vorhandene Aktionen ---------- */
const _care=H.care;H.care=v=>{const a=A(D&&D.v),b=a?a.trust:0;_care(v);if(evNow()&&a&&a.trust>b&&Math.random()<.35){evSt().n++;save();if(D)D.msg=(D.msg?D.msg+' ':'')+`+1 ${evNow().t}`;renderD()}};
const _adopt=H.adopt;H.adopt=v=>{const t0=G.taler;_adopt(v);const g=G.taler-t0;if(g>0){const bon=Math.round(g*(mult()-1));G.taler+=bon;if(evNow())evSt().n+=5;save();hud();if(bon||evNow())setTimeout(()=>toast(`${bon?`Neustart-Bonus +${bon} Taler. `:''}${evNow()?`+5 ${evNow().t}.`:''}`),3200)}};
const _hud=hud;hud=function(){_hud();if(G.pr)$('#lvt').textContent+=` · ${G.pr} ${G.pr===1?'Stern':'Sterne'}`};
let evShown=0;const _enter=enter;enter=function(to,pos){_enter(to,pos);if(BM){BM=null;bmBar()}if(to==='werk'&&!RB.werk)werkBg();if(!evShown&&evNow()){evShown=1;setTimeout(()=>toast(`Event: ${evNow().n}! Sammle ${evNow().t} im Hinterhof und beim Versorgen.`),600)}};
setInterval(()=>{if(RB.werk&&evNow()!==werkBg.e){werkBg.e=evNow();werkBg();decoLights();if(scene==='werk')labels()}},30000);werkBg.e=evNow();

Object.assign(H,{
shop(){openD('shop')},shtab(v){D.tab=v;D.msg='';renderD()},
dkbuy(k){const d=DEKO[k];if(G.taler<d.p)return;G.taler-=d.p;G.dinv[k]=(G.dinv[k]||0)+1;save();hud();D.msg=`${d.n} gekauft. Du findest es im Lager.`;D.tab='lager';renderD()},
dkput(k){if(!dkFree(k))return;bmStart({k,x:null,y:null,ok:false,mv:null})},
bmedit(){bmStart({k:null,sel:null})},bmshop(){BM=null;bmBar();openD('shop')},
bmok(){if(!BM||!BM.ok)return;if(BM.mv!=null){const d=G.deco[BM.mv];d.x=BM.x;d.y=BM.y}else{G.dinv[BM.k]--;G.deco.push({k:BM.k,x:BM.x,y:BM.y,s:scene})}const n=DEKO[BM.k].n;save();decoLights();BM={k:null,sel:null};bmBar();toast(`${n} steht.`)},
bmx(){BM=null;bmBar()},
bmmv(){if(BM.sel==null)return;const i=BM.sel;BM={k:G.deco[i].k,mv:i,x:G.deco[i].x,y:G.deco[i].y,ok:true};bmBar()},
bmin(){if(BM.sel==null)return;const d=G.deco.splice(BM.sel,1)[0];G.dinv[d.k]=(G.dinv[d.k]||0)+1;BM.sel=null;save();decoLights();bmBar();toast(`${DEKO[d.k].n} ist im Lager.`)},
biz(k){openD('biz',k)},
bzbuild(k){const B=BIZ[k];if(G.taler<B.p||lv(G.ans)<B.lv)return;G.taler-=B.p;G.biz[k]={l:1,t:Date.now()};save();hud();RB.werk=null;werkBg();labels();toast(`${B.n} hat eröffnet.`);renderD()},
bzget(k){const a=bizAmt(k);if(!a)return;G[BIZ[k].r]+=a;G.biz[k].t=Date.now();let m=`+${a} ${RES[BIZ[k].r][1]}`;if(evNow()){evSt().n++;m+=`, +1 ${evNow().t}`}save();hud();D.msg=m+'.';renderD()},
bzup(k){const c=bizCost(k),b=G.biz[k];if(!b||b.l>=5||G.taler<c)return;const a=bizAmt(k);if(a)G[BIZ[k].r]+=a;G.taler-=c;b.l++;b.t=Date.now();save();hud();RB.werk=null;werkBg();D.msg=`Ausgebaut auf Stufe ${b.l}.${a?` ${a} ${RES[BIZ[k].r][1]} eingesammelt.`:''}`;renderD()},
evshop(){if(evNow())openD('evshop')},
evbuy(t){const e=evNow(),s=evSt(),p={dk:20,acc:15,box:8}[t];if(!e||s.n<p||(t!=='box'&&s.got[t]))return;s.n-=p;if(t==='dk'){G.dinv[e.dk]=(G.dinv[e.dk]||0)+1;s.got.dk=1;D.msg=`${DEKO[e.dk].n} liegt im Lager (Bauen und Deko).`}else if(t==='acc'){G.inv[e.acc]=(G.inv[e.acc]||0)+1;s.got.acc=1;D.msg=`${ACC[e.acc].n} ist in deiner Tasche. Tippe ein Tier an, um es anzuziehen.`}else{G.box=(G.box||0)+1;D.msg='Eine Lumi-Box liegt in deiner Tasche.'}save();hud();renderD()},
park(){openD('park')},pkgo(id){pkStart(Number(id))},pkx(){pkClose()},pkagain(){const id=PK&&PK.a.id;pkClose();if(id)pkStart(id)},
prest(){openD('prest')},
prgo(){if(lv(G.ans)<10||!Object.keys(BIZ).every(k=>G.biz[k]))return;G.pr=(G.pr||0)+1;G.taler=160+G.pr*40;G.ans=0;G.biz={};save();RB.werk=null;MAPS2.hof.n=locName();closeD();hud();hofBg();if(scene!=='hof')enter('hof');else{labels();sceneName(locName())}toast(`Willkommen in ${locName()}! Jetzt mit ${G.pr*25} % Bonus.`)}});

/* ---------- In Lumi eingebettet: echte Tageswerte für die Post, Zurück-Knopf ---------- */
const tKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function lumiDay(){try{const o=JSON.parse(localStorage.getItem('lumi-th-day')||'null');return o&&o.d===tKey()?o:null}catch(e){return null}}
const INLUMI=window.parent!==window||!!localStorage.getItem('lumi-th-day');
function postSync(){if(!INLUMI)return;const L=lumiDay()||{};if(!G.dl||G.dl.d!==tKey())G.dl={d:tKey(),got:{}};['tr','wa','sk'].forEach(k=>G.daily[k]=L[k]&&!G.dl.got[k]?1:0)}
postSync();
const _mail=DLG.mail;DLG.mail=()=>{if(!INLUMI)return _mail();postSync();const L=lumiDay()||{};const R=[['tr','Training erledigt','+20 Futter und eine Lumi-Box'],['wa','Wasserziel geschafft','Wassertrog voll: +6 Herzen'],['sk','Hautpflege gemacht','+5 Herzen']];
return`<h2>Post aus Lumi</h2><p class="mut">Ein Bonus für deinen echten Tag in Lumi, keine Pflicht. Neue Post gibt es jeden Tag.</p><div class="alist">${R.map(([k,l,r])=>{const got=G.dl.got[k],done=L[k];return`<div class="arow"><span><b>${l}</b><br><span class="mut">${r}</span></span><button class="px" data-a="claim" data-v="${k}"${done&&!got?'':' disabled'}>${got?'Abgeholt':done?'Abholen':'Noch offen'}</button></div>`}).join('')}</div>`};
const _claim=H.claim;H.claim=k=>{if(INLUMI){postSync();if(!G.daily[k])return;G.dl.got[k]=1}_claim(k)};
if(window.parent!==window){const hb=$('#hb'),bt=document.createElement('button');bt.dataset.a='thback';bt.textContent='Lumi';bt.setAttribute('aria-label','Zurück zu Lumi');hb.insertBefore(bt,hb.firstChild);
 H.thback=()=>{save();parent.postMessage({lumi:'th-close'},location.origin)};
 window.addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.lumi==='th-day'){postSync();if(D&&D.k==='mail')renderD()}})}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});

/* ---------- Zufalls-Events: alle 15 bis 25 Minuten Spielzeit, besondere Tiere sehr selten ---------- */
// Besondere Felle: nur über das seltene Event, nie bei normalen Streunern oder Boxen
RN.m='Einzigartig';
Object.assign(COATS.cat,{polar:{n:'Polarlichtkatze',r:'m',x:1,b:'#7fd0c0',s:'#5aa8a0',l:'#e8fff8',d:'#4f7fc0',pt:'tabby',eye:'#f6e27a'}});
Object.assign(COATS.dog,{feuer:{n:'Feuerfell',r:'m',x:1,b:'#e07a2e',s:'#b5483a',l:'#ffe0a0',e:'#8f3528',pt:'husky',eye:'#f6e27a'}});
Object.assign(COATS.rab,{kristall:{n:'Kristallhase',r:'m',x:1,b:'#cfeefa',s:'#9ad0e8',l:'#ffffff',eye:'#c8465a'}});
Object.assign(COATS.hed,{gold:{n:'Goldigel',r:'m',x:1,b:'#c8902a',s:'#f2c14e',l:'#fff1c2',eye:'#3a2a1c'}});
Object.assign(COATS.owl,{nord:{n:'Polarlichteule',r:'m',x:1,b:'#2f6b5a',s:'#1f4a40',l:'#8ad8c0',f:'#c8f0e0',stars:1}});
const SPECN={cat:['Aurora','Nova','Lumen'],dog:['Phoenix','Funke','Glut'],rab:['Kristall','Frost','Perle'],hed:['Goldi','Taler','Sonne'],owl:['Polaris','Nordstern','Aurora']};
const SPECC={cat:'polar',dog:'feuer',rab:'kristall',hed:'gold',owl:'nord'};
function spawnStray(){if(G.stray)return;const L=lv(G.ans);const sb=['cat','dog','rab','hed','owl'].filter(s=>G.built[s]),sf=sb.filter(s=>resid(s).length<(G.cap[s]||0)),sps=sf.length?sf:sb.length?sb:['cat'];const sp=pick(sps);const cs=Object.keys(COATS[sp]).filter(c=>!(COATS[sp]?.[c]||{}).x),w={g:60,s:26,e:11,l:3};let tot=cs.reduce((s,c)=>s+w[(COATS[sp]?.[c]||{}).r],0),r=Math.random()*tot,c=cs[0];for(const q of cs){r-=w[(COATS[sp]?.[q]||{}).r];if(r<0){c=q;break}}const t1=pick(TRAITS),t2=pick(TRAITS.filter(t=>t!==t1)),col=Math.random()<.45;G.stray={sp,c,name:col?pick(NAMES[sp]):'',tr:Math.random()<.5?[t1]:[t1,t2],trust:t1==='ängstlich'?0:10,col:col?1:0};mkStray();save();toast(col?`${G.stray.name} steht am Tor.`:'Ein Tier ohne Halsband steht am Tor.')}
function specStray(){const sps=['cat','dog','rab','hed','owl'].filter(s=>s==='cat'||s==='dog'||G.built[s]);const sp=pick(sps),c=SPECC[sp];const t1=pick(TRAITS),t2=pick(TRAITS.filter(t=>t!==t1));G.stray={sp,c,name:pick(SPECN[sp]),tr:[t1,t2],trust:20,col:1};mkStray();save()}
Object.assign(ACC,{medaille:{n:'Siegermedaille',s:'n',r:'l',ev:'tu'}});
const _accDraw2=accDraw;accDraw=function(x,k,p,fr){if(k==='medaille'){const[a,b]=p;if(fr){dot(x,'#c8462c',a-2,b,1,2);dot(x,'#4f7fc0',a+2,b,1,2);Rr(x,'#f2c94c',a-1,b+2,3,3);dot(x,'#fff1c2',a,b+3)}else{dot(x,'#c8462c',a,b,1,2);Rr(x,'#f2c94c',a-1,b+2,3,3)}return}_accDraw2(x,k,p,fr)};

const REVS={
gold:{n:'Glücksregen',d:'Überall im Hof glitzern Taler. Schnell einsammeln!',s:90,w:10,hof:1},
lief:{n:'Futterlieferung',d:'Ein Lieferwagen hat Futtersäcke am Tor verloren. Sammle sie ein!',s:120,w:9,hof:1},
hase:{n:'Ausgebüxt',d:'Der Hase der Nachbarn ist im Hof verschwunden. Findest du ihn?',s:150,w:7,hof:1},
paket:{n:'Geheimnisvolles Paket',d:'Am Tor liegt ein Paket ohne Absender. Was wohl drin ist?',s:120,w:9,hof:1},
spende:{n:'Spendenstunde',d:'Eine Stiftung verdoppelt alles: Vermittlungen und Betriebe bringen doppelt so viel.',s:300,w:8},
regen:{n:'Regenbogen',d:'Unter dem Regenbogen sind alle Tiere gut drauf: doppeltes Vertrauen beim Versorgen.',s:300,w:7,ok:()=>!isNight()},
stern:{n:'Sternschnuppen',d:'Tippe eine an, dann gibt es eine Lumi-Box.',s:60,w:6,hof:1,ok:()=>isNight()},
gewitter:{n:'Gewitter',d:'Die Tiere kuscheln sich an dich: jedes Versorgen gibt ein Herz extra.',s:240,w:6,ok:()=>season()!=='wi'},
nordlicht:{n:'Nordlicht',d:'Grüne Lichter am Himmel. Herzen beim Versorgen extra, und wer weiß, wer davon angelockt wird …',s:300,w:6,ok:()=>season()==='wi'&&(phase()==='nacht'||phase()==='abend')},
nebel:{n:'Nebel',d:'Im Nebel liegen verlorene Sachen herum. Findest du alle fünf?',s:180,w:6,hof:1,ok:()=>season()!=='so'&&!isNight()},
turnier:{n:'Hunde-Turnier',d:'Jetzt im Hunde-Parcours: 10 von 12 schaffen und die Siegermedaille gewinnen! Alle Läufe zählen.',s:600,w:7,ok:()=>G.built.dr&&resid('dog').length>0},
besonders:{n:'Etwas Besonderes',d:'Am Tor steht ein Tier, wie du es noch nie gesehen hast!',s:20,w:1,ok:()=>!G.stray}};
let REV=null,RLAST=performance.now();
if(G.rt==null)G.rt=(15+Math.random()*10)*60;
const revOn=k=>REV&&REV.k===k&&Date.now()<REV.end;
function revSpots(n){const g=grid('hof'),o=[];let tries=0;while(o.length<n&&tries++<400){const x=30+Math.random()*420|0,y=140+Math.random()*104|0;if(freeAt(g,x,y)&&!o.some(p=>Math.abs(p.x-x)<20&&Math.abs(p.y-y)<12))o.push({x,y})}return o}
function revStart(k){if(!k){const ks=Object.keys(REVS).filter(q=>!REVS[q].ok||REVS[q].ok());let r=Math.random()*ks.reduce((a,q)=>a+REVS[q].w,0);k=ks.find(q=>(r-=REVS[q].w)<0)||ks[0]}
const E=REVS[k];REV={k,end:Date.now()+E.s*1000,it:[],fx:[]};
if(k==='gold')REV.it=revSpots(10).map(p=>({...p,t:'coin'}));
if(k==='lief')REV.it=[[300,272],[330,276],[360,270],[390,278],[420,272],[450,276]].map(([x,y])=>({x,y,t:'sack'}));
if(k==='hase')REV.it=revSpots(1).map(p=>({...p,t:'hase'}));
if(k==='paket')REV.it=[{x:250,y:276,t:'paket'}];
if(k==='stern')REV.it=[{x:-20,y:30,t:'stern',vx:120}];
if(k==='nebel')REV.it=revSpots(5).map(p=>({...p,t:pick(['pilz','kast','feder'])}));
if(k==='besonders'){specStray();toast(`Etwas ganz Besonderes! Am Tor steht ${G.stray.name}, ${COATS[G.stray.sp][G.stray.c].n}. Das passiert nur ganz selten.`);REV=null;revBar();return}
revBar();toast(`${E.n}! ${E.d}`)}
function revEnd(msg){if(!REV)return;const k=REV.k,E=REVS[k];if(msg!==false)toast(msg||`Event beendet: ${E.n}.`);REV=null;revBar();if(k==='nordlicht'&&!G.stray&&Math.random()<.25)setTimeout(()=>revStart('besonders'),2500)}
function revBar(){let b=$('#rev');if(!REV||scene==='td'){if(b)b.hidden=true;return}if(!b){b=document.createElement('button');b.id='rev';b.dataset.a='revgo';$('#stage').appendChild(b)}const E=REVS[REV.k],s=Math.max(0,Math.ceil((REV.end-Date.now())/1000));b.hidden=false;b.textContent=`${E.n} · ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}${E.hof&&scene!=='hof'?' · im Hof':''}`}
H.revgo=()=>{if(!REV)return;const E=REVS[REV.k];if(E.hof&&scene!=='hof')enter('hof');else if(REV.k==='turnier'&&scene!=='hof')enter('hof');else toast(E.d)};
function revTick(){const now=performance.now(),dt=Math.min(.1,(now-RLAST)/1000);RLAST=now;if(document.hidden)return;
if(REV){if(Date.now()>=REV.end){revEnd()}else{REV.it.forEach(i=>{if(i.t==='stern'){i.x+=i.vx*dt;i.y+=18*dt;if(i.x>500){i.x=-20;i.y=14+Math.random()*50}}});if(Math.floor(now/1000)!==revTick.s){revTick.s=Math.floor(now/1000);revBar()}}}
else if(G.pl){G.rt-=dt;if(G.rt<=0&&!D&&!BM&&!PK){G.rt=(15+Math.random()*10)*60;save();revStart()}}
if(REV&&REV.k!=='stern'&&!REV.it.length&&REVS[REV.k].hof)revEnd(false)}
const ITN={pilz:'Pilz',kast:'Kastanien',feder:'Feder'};
function revDraw(list){
// Glitzer an besonderen Tieren
const now=performance.now();G.an.forEach(a=>{if(!(COATS[a.sp]?.[a.c]||{}).x)return;const e=ent(a);if(sceneOf(a,e)!==scene)return;list.push({y:e.y+.5,f:()=>{for(let i=0;i<3;i++){const t=now/300+i*2.1+a.id;if(Math.sin(t*1.7)>.4)Rr(X,i%2?'#fff6c2':'#c8f0ff',Math.round(e.x+Math.cos(t)*9),Math.round(e.y-10+Math.sin(t*1.3)*7),1,1)}}})});
if(STRAY&&scene==='hof'&&COATS[STRAY.d.sp][STRAY.d.c].x){const s=STRAY;list.push({y:s.y+.5,f:()=>{for(let i=0;i<4;i++){const t=now/250+i*1.6;if(Math.sin(t*2)>.2)Rr(X,'#fff6c2',Math.round(s.x+Math.cos(t)*10),Math.round(s.y-12+Math.sin(t*1.4)*8),1,1)}}})}
if(!REV||scene!=='hof')return;const b=Math.round(Math.sin(now/200)*1.5);
REV.it.filter(i=>i.t!=='stern').forEach(i=>list.push({y:i.y,f:()=>{
if(i.t==='coin'){X.drawImage(icoC('coin'),i.x-4,i.y-10+b);if(Math.sin(now/150+i.x)>.6)Rr(X,'#fff6c2',i.x+3,i.y-12+b,1,1)}
if(i.t==='sack')X.drawImage(prop('sack'),i.x-8,i.y-14);
if(i.t==='hase'){const s=aSpr('rab','weiss',Math.floor(now/600)%3?'sit':'walk0',0,0);X.drawImage(s,i.x-s.width/2,i.y-s.height+1)}
if(i.t==='paket'){Rr(X,'#a8693a',i.x-7,i.y-10+b,14,10);Rr(X,'#c98a52',i.x-7,i.y-10+b,14,2);Rr(X,'#c8462c',i.x-1,i.y-10+b,2,10);Rr(X,'#c8462c',i.x-7,i.y-6+b,14,2);dot(X,'#f2c94c',i.x-2,i.y-13+b,4,3)}
if(i.t==='pilz'){Rr(X,'#f4f0e9',i.x-1,i.y-4,3,4);E(X,'#c8462c',i.x,i.y-5,4,2.5);dot(X,'#ffffff',i.x-2,i.y-6);dot(X,'#ffffff',i.x+1,i.y-6)}
if(i.t==='kast'){E(X,'#7a3a1c',i.x-2,i.y-2,2.5,2.5);E(X,'#8a4a24',i.x+2,i.y-2,2.5,2.5);dot(X,'#c98a52',i.x-3,i.y-3)}
if(i.t==='feder'){Rr(X,'#6a8ae0',i.x-3,i.y-3,6,2);Rr(X,'#f4f0e9',i.x-4,i.y-2,8,1)}}}))}
const _envOver=envOver;envOver=function(now,dt){_envOver(now,dt);if(!REV||scene!=='hof')return;const m=MAPS2.hof;
if(REV.k==='stern')REV.it.forEach(i=>{if(i.t!=='stern')return;const x=i.x|0,y=i.y|0;for(let k=1;k<16;k++){X.globalAlpha=1-k/16;Rr(X,'#fff6c2',x-k*3,y-k,3,2)}X.globalAlpha=1;Rr(X,'#ffffff',x-2,y-2,5,5);Rr(X,'#fff6c2',x,y-5,1,11);Rr(X,'#fff6c2',x-5,y,11,1);if(Math.sin(now/90)>0){Rr(X,'#ffffff',x-1,y-4,3,9);Rr(X,'#ffffff',x-4,y-1,9,3)}});
if(REV.k==='regen'){const cx=240,cy=170;['#e8556a','#f2a24a','#f2e27a','#7ad07a','#6aa0e8','#9a7ae0'].forEach((c,i)=>{X.strokeStyle=c;X.globalAlpha=.32;X.lineWidth=3;X.beginPath();X.arc(cx,cy,200-i*3,Math.PI*1.05,Math.PI*1.95);X.stroke()});X.globalAlpha=1}};
const _envScreen=envScreen;envScreen=function(dt){_envScreen(dt);if(!REV||scene==='td')return;const now=performance.now(),inside=scene!=='hof'&&scene!=='werk';
if(REV.k==='gewitter'){if(!inside){X.strokeStyle='rgba(190,210,240,.55)';X.lineWidth=1;X.beginPath();for(let i=0;i<CW*CH/900;i++){const x=(i*97+now*.35)%(CW+40)-20,y=(i*53+now*.6)%(CH+20)-10;X.moveTo(x,y);X.lineTo(x-3,y+8)}X.stroke();X.fillStyle='rgba(20,26,50,.22)';X.fillRect(0,0,CW,CH)}
 const f=(now/1000)%7;if(f<.12||(f>.25&&f<.32)){X.fillStyle=inside?'rgba(255,255,255,.18)':'rgba(255,255,255,.45)';X.fillRect(0,0,CW,CH)}}
if(REV.k==='nordlicht'&&(scene==='hof'||scene==='werk')){for(let j=0;j<3;j++){X.globalAlpha=.22+.1*Math.sin(now/900+j);for(let x=0;x<CW;x+=3){const y=CH*.06+j*CH*.07+Math.sin(x/38+now/1400+j*1.7)*CH*.05;Rr(X,j===1?'#7ae0c0':j===2?'#b07ae0':'#5ad08a',x,y|0,3,CH*.09|0)}}X.globalAlpha=1}
if(REV.k==='nebel'&&scene==='hof'){for(let j=0;j<4;j++){X.globalAlpha=.2;X.fillStyle='#eef0f2';const y=(j*CH/4+Math.sin(now/2000+j)*10);X.fillRect(0,y,CW,CH/4+6)}X.globalAlpha=1}};
function revTap(x,y){if(!REV||scene!=='hof')return false;const i=REV.it.findIndex(o=>o.t==='stern'?Math.hypot(x-o.x,y-o.y)<22:Math.abs(x-o.x)<12&&y>o.y-18&&y<o.y+6);if(i<0)return false;const o=REV.it.splice(i,1)[0],k=REV.k;let m='';
if(o.t==='coin'){const t=Math.round(10*mult());G.taler+=t;m=`+${t} Taler`}
if(o.t==='sack'){G.futter+=8;m='+8 Futter'}
if(o.t==='hase'){G.herz+=20;const t=Math.round(50*mult());G.taler+=t;m=`Gefunden! Die Nachbarn bedanken sich: +20 Herzen, +${t} Taler`}
if(o.t==='paket'){const r=Math.random();if(r<.45){G.box=(G.box||0)+1;m='Im Paket: eine Lumi-Box!'}else if(r<.8){const t=Math.round(100*mult());G.taler+=t;m=`Im Paket: ${t} Taler!`}else{G.futter+=30;G.herz+=12;m='Im Paket: 30 Futter und 12 Herzen!'}}
if(o.t==='stern'){G.box=(G.box||0)+1;m='Wunsch erfüllt: eine Lumi-Box!';REV.it=[]}
if(ITN[o.t]){G.herz+=4;m=`${ITN[o.t]} gefunden: +4 Herzen (${5-REV.it.length} von 5)`;if(!REV.it.length){G.box=(G.box||0)+1;m='Alles gefunden! Dafür gibt es eine Lumi-Box.'}}
for(let j=0;j<5;j++)FX.push({k:'h',x:o.x+rnd(-6,6),y:o.y-10,vy:-20,t:0,d:1,sc:'hof'});
if(!REV.it.length&&evNow()){evSt().n+=2;m+=` +2 ${evNow().t}`}
save();hud();toast(m);if(!REV.it.length&&REVS[k].hof)setTimeout(()=>{if(REV&&REV.k===k)revEnd(`Event beendet: ${REVS[k].n}. Alles gefunden.`)},50);return true}
// Haken: zeichnen, tippen, Boni
const _moreList=moreList;moreList=function(list){_moreList(list);revTick();revDraw(list)};
const _tapW2=tapWorld;tapWorld=function(x,y){if(!BM&&revTap(x,y))return;_tapW2(x,y)};
const _bzget=H.bzget;H.bzget=k=>{const r=G[BIZ[k].r];_bzget(k);if(revOn('spende')){const g=G[BIZ[k].r]-r;if(g>0){G[BIZ[k].r]+=g;save();hud();if(D)D.msg=(D.msg||'')+` Spendenstunde: nochmal +${g}.`;renderD()}}};
const _adopt2=H.adopt;H.adopt=v=>{const t0=G.taler;_adopt2(v);if(revOn('spende')){const g=G.taler-t0;if(g>0){G.taler+=g;save();hud();setTimeout(()=>toast(`Spendenstunde: nochmal +${g} Taler.`),1600)}}};
const _care2=H.care;H.care=v=>{const a=A(D&&D.v),b=a?a.trust:0;_care2(v);if(!a||a.trust<=b)return;let m='';if(revOn('regen')){const g=a.trust-b;a.trust=Math.min(100,a.trust+g);m='Regenbogen: doppeltes Vertrauen.'}if(revOn('gewitter')||revOn('nordlicht')){G.herz++;hud();m=(m?m+' ':'')+'+1 Herz.'}if(m){save();if(D){D.msg=(D.msg?D.msg+' ':'')+m;renderD()}}};
// Turnier: Parcours-Läufe zählen immer, Medaille ab 10 von 12
const _pkEnd=pkEnd;pkEnd=function(){const on=revOn('turnier'),p=PK;if(on){const pk=pkDay();pk.n=Math.min(pk.n,2)}_pkEnd();if(on&&p){let m='';if(p.ok>=10){if(!G.inv.medaille){G.inv.medaille=1;m=` <b>Turniersieg! ${esc(p.a.name)} bekommt die Siegermedaille.</b> Du findest sie in der Tasche.`;save()}else{G.box=(G.box||0)+1;m=' <b>Wieder Erster: eine Lumi-Box!</b>';save();hud()}}else m=' Für die Medaille brauchst du 10 von 12. Versuch es nochmal!';const h=$('#pkh');if(h)h.insertAdjacentHTML('afterbegin',m+' ')}};
const _go2=go;go=function(s){_go2(s);revBar()};
const _enter3=enter;enter=function(to,pos){_enter3(to,pos);setTimeout(revBar,200)};
(()=>{const st=document.createElement('style');st.textContent='#rev{position:absolute;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 44px);z-index:3;font:inherit;font-size:15px;font-weight:600;background:#2a3450;color:#f6e27a;border:2px solid #11162a;box-shadow:inset -2px -2px 0 #1a2038;padding:4px 12px;min-height:36px;cursor:pointer;white-space:nowrap}#rev[hidden]{display:none}.r-m{color:#c0408a}';document.head.appendChild(st)})();
window.revStart=revStart;

/* ---------- Tutorial beim ersten Spielen ---------- */
if(G.tut==null)G.tut=G.pl?'x':0;
const TUT=[
{t:'Willkommen in deinem Tierheim! Tippe irgendwo auf den Boden, dann läufst du dorthin.'},
{t:'Das hier sind deine Tiere. Tippe eins an.',ar:()=>{const a=G.an.find(a=>sceneOf(a,ent(a))===scene);if(!a)return null;const e=ent(a);return[e.x,e.y-26]}},
{t:'Füttern, Streicheln oder Spielen: So wächst das Vertrauen. Probier eins aus.'},
{t:'Am Tor warten Familien, die ein Tier suchen. Tippe sie an. Passt ein Tier mit genug Vertrauen, kannst du es vermitteln.',ar:()=>scene==='hof'&&VIS[0]?[VIS[0].x,VIS[0].y-44]:null,hof:1},
{t:'Jetzt ab ins Haus: Tippe auf die Tür. Drinnen sind Katzenzimmer, Hundezimmer und das Büro mit der Pinnwand.',ar:()=>scene==='hof'?[240,62]:null,hof:1},
{t:'Oben rechts: In der Tasche liegen deine Lumi-Boxen mit Sachen zum Anziehen für die Tiere. Unter ··· findest du Bauen und Deko und das aktuelle Event.',btn:'Weiter'},
{t:'Unten links im Hof geht es in den Hinterhof zu deinen Betrieben, abends lohnt sich die Nachtwache. Und die Post bringt Boni für deinen Tag in Lumi. Viel Spaß!',btn:'Los geht’s'}];
let TUTX=null;
function tutOn(){return typeof G.tut==='number'&&G.tut<TUT.length&&G.pl&&scene!=='td'}
function tutNext(){if(!tutOn())return;G.tut++;if(G.tut>=TUT.length)G.tut='x';save();tutBox()}
function tutBox(){let b=$('#tut');if(!tutOn()||D||BM||PK){if(b)b.hidden=true;return}if(!b){b=document.createElement('div');b.id='tut';$('#stage').appendChild(b)}const s=TUT[G.tut];b.hidden=false;
b.innerHTML=`<span class="tn">${G.tut+1} von ${TUT.length}</span><p>${s.t}</p><div class="btns">${s.btn?`<button class="px grn" data-a="tutok">${s.btn}</button>`:''}<button class="px alt" data-a="tutx">${G.tut===TUT.length-1?'Schließen':'Überspringen'}</button></div>`}
H.tutok=()=>tutNext();H.tutx=()=>{G.tut='x';save();tutBox()};
function tutTick(){if(!tutOn()){const b=$('#tut');if(b&&!b.hidden)b.hidden=true;return}const st=G.tut;
if(st===0){if(!TUTX)TUTX=[P.x,P.y];else if(Math.hypot(P.x-TUTX[0],P.y-TUTX[1])>16)tutNext()}
if(st===1&&D&&D.k==='animal')tutNext();
if(st===3&&D&&(D.k==='req'||D.k==='board'))tutNext();
if(st===4&&scene==='flur')tutNext();
const b=$('#tut');if(b&&(!!D||!!BM)!==b.hidden)tutBox();else if(!b)tutBox()}
function tutDraw(list){if(!tutOn()||D)return;const s=TUT[G.tut];if(!s.ar)return;const p=s.ar();if(!p)return;const now=performance.now(),bb=Math.round(Math.abs(Math.sin(now/260))*4);
list.push({y:9999,f:()=>{const x=Math.round(p[0]),y=Math.round(p[1])-bb;Rr(X,'#2b1d14',x-4,y-9,9,6);Rr(X,'#f6d27a',x-3,y-8,7,4);Pg(X,'#2b1d14',[x-6,y-3,x+6,y-3,x,y+4]);Pg(X,'#f6d27a',[x-4,y-3,x+4,y-3,x,y+2])}})}
const _care3=H.care;H.care=v=>{const st=G.tut;_care3(v);if(st===2&&tutOn())setTimeout(()=>{if(G.tut===2)tutNext()},400)};
const _closeD=closeD;closeD=function(){_closeD();setTimeout(tutBox,0)};
const _moreList2=moreList;moreList=function(list){_moreList2(list);tutTick();tutDraw(list)};
const _psave=H.psave;H.psave=()=>{const first=!G.pl;_psave();if(first&&G.pl){if(G.tut==='x'||G.tut==null)G.tut=0;TUTX=null;save();setTimeout(tutBox,300)}};
// Zufalls-Events erst nach dem Tutorial
const _revTick=revTick;revTick=function(){if(tutOn()){RLAST=performance.now();return}_revTick()};
(()=>{const st=document.createElement('style');st.textContent='#tut{position:absolute;left:calc(env(safe-area-inset-left) + 8px);top:calc(env(safe-area-inset-top) + 58px);z-index:4;width:min(300px,calc(100% - 16px));background:var(--par);border:3px solid var(--wood);box-shadow:inset -3px -3px 0 var(--par2);padding:8px 10px;color:var(--ink)}#tut[hidden]{display:none}#tut p{margin:2px 0 4px;font-size:15px;line-height:1.3}#tut .tn{font-size:12px;color:var(--mut)}#tut .btns{margin-top:4px}';document.head.appendChild(st)})();
/* Pflege mit Wartezeit: jede Pflege-Art pro Tier erst nach einer Pause wieder (echte Zeit, läuft auch bei geschlossener App) */
const CDM={feed:120,pet:45,play:90};
const cdLeft=(a,v)=>((a.cw&&a.cw[v])||0)+CDM[v]*60000-Date.now();
const cdTxt=ms=>{const m=Math.max(1,Math.ceil(ms/60000));return m<60?`${m} Min.`:`${Math.floor(m/60)} Std.${m%60?' '+m%60+' Min.':''}`};
const CDW={feed:n=>`${n} ist noch satt.`,pet:n=>`${n} möchte gerade nicht gestreichelt werden.`,play:n=>`${n} ist noch müde vom Spielen.`};
const _care4=H.care;H.care=v=>{const a=A(D&&D.v);if(a&&CDM[v]){const l=cdLeft(a,v);if(l>0){D.msg=`${CDW[v](a.name)} Wieder in ${cdTxt(l)}`;renderD();return}}const c0=a&&a.cd?a.cd[v]:undefined;_care4(v);if(a&&CDM[v]&&a.cd&&a.cd[v]!==c0){a.cw=a.cw||{};a.cw[v]=Date.now();save();if(D&&D.k==='animal')renderD()}};
const _dAnimal=DLG.animal;DLG.animal=id=>{let h=_dAnimal(id);const a=A(id);if(!a||!h)return h;for(const v in CDM){const l=cdLeft(a,v);if(l>0)h=h.replace(new RegExp(`(data-a="care" data-v="${v}")>([^<]*)(?: <small>[^<]*</small>)?`),`$1 disabled>$2 <small>wieder in ${cdTxt(l)}</small>`)}return h};
setInterval(()=>{if(D&&D.k==='animal'&&!D.edit)renderD()},30000);
