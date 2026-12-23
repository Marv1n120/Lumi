'use strict';
/* Jahreszeit, Tageszeit, Karten (Hof, Flur, Zimmer), Teich */
const SEAS={fr:'Frühling',so:'Sommer',he:'Herbst',wi:'Winter'};
const PHN={morgen:'Morgen',tag:'Tag',abend:'Abend',nacht:'Nacht'};
function season(){const e=G.env||{};if(e.s&&e.s!=='auto')return e.s;const m=new Date().getMonth()+1;return m>=3&&m<=5?'fr':m>=6&&m<=8?'so':m>=9&&m<=11?'he':'wi'}
function phase(){const e=G.env||{};if(e.t&&e.t!=='auto')return e.t;const h=new Date().getHours();return h>=6&&h<9?'morgen':h>=9&&h<17?'tag':h>=17&&h<20?'abend':'nacht'}
const isNight=()=>phase()==='nacht';
function GSA(){return{fr:['#86bf5c','#72ab4c','#5a9440','#9fd070'],so:['#86bf5c','#72ab4c','#5a9440','#9fd070'],he:['#a4ac56','#8e9644','#76803a','#b8bc66'],wi:['#eef3f8','#dde6ef','#cdd8e4','#ffffff']}[season()]}
Object.assign(PROPS,{
treeSp:()=>bake(40,46,x=>{Rr(x,'#6b4428',17,28,6,16);E(x,'#e89ab4',20,18,16,14);E(x,'#f2b8cc',17,15,12,10);E(x,'#fbd8e4',14,11,7,5.5);E(x,'#5f9a3a',30,25,5,4)},['#6b4428','#e89ab4','#f2b8cc','#fbd8e4','#5f9a3a'],x=>{[[10,10],[24,9],[8,17],[28,14],[18,22]].forEach(([a,b])=>dot(x,'#ffffff',a,b))}),
treeW:()=>bake(40,46,x=>{Rr(x,'#5a3820',18,20,5,24);St(x,'#5a3820',2.4,[20,24,12,18,8,10]);St(x,'#5a3820',2.4,[21,22,28,16,32,8]);St(x,'#5a3820',2,[20,18,19,10,21,4]);St(x,'#5a3820',1.6,[12,18,6,16,4,14]);St(x,'#5a3820',1.6,[28,16,34,16,36,13])},['#5a3820'],x=>{[[7,9,4],[30,7,4],[19,3,4],[3,13,3],[34,12,3],[11,16,3]].forEach(([a,b,w])=>dot(x,'#f4f8fc',a,b,w,1))}),
bushW:()=>bake(24,16,x=>{E(x,'#3d6a45',8,9,7,6);E(x,'#3d6a45',16,9,7,6);E(x,'#f4f8fc',8,5.6,6,3);E(x,'#f4f8fc',16,5.6,6,3)},['#3d6a45','#f4f8fc']),
bushA:()=>bake(24,16,x=>{E(x,'#5f7034',8,9,7,6);E(x,'#5f7034',16,9,7,6);E(x,'#76803a',10,7,4,3);E(x,'#76803a',17,7,3,2.4)},['#5f7034','#76803a'],x=>{[[5,7,'#e8a648'],[9,5,'#e8c45a'],[14,6,'#c8743c'],[18,9,'#a8551e'],[7,11,'#c8743c'],[12,10,'#d9a040'],[20,6,'#e8c45a'],[3,10,'#d9a040'],[16,12,'#e8a648'],[11,8,'#a8551e']].forEach(([a,b,c])=>dot(x,c,a,b))}),
snowman:()=>bake(22,34,x=>{E(x,'#f4f8fc',11,25,8,7.5);E(x,'#f4f8fc',11,14,6,5.6);E(x,'#f4f8fc',11,6.4,4.4,4.2);Rr(x,'#2a2a30',6,1,10,2);Rr(x,'#2a2a30',8,-3,6,4);Rr(x,'#c8462c',6,9.4,10,2.4);Rr(x,'#c8462c',13,10,2.4,6);St(x,'#6b4428',1.4,[5,14,1,11,1,9]);St(x,'#6b4428',1.4,[17,14,21,11,21,9])},['#f4f8fc','#2a2a30','#c8462c','#6b4428','#dfe9f3'],x=>{dot(x,'#2a2a30',9,5);dot(x,'#2a2a30',12,5);dot(x,'#e8732e',11,7,3,1);dot(x,'#2a2a30',11,13);dot(x,'#2a2a30',11,16);dot(x,'#dfe9f3',5,27,12,1)}),
leaves:()=>bake(34,9,x=>{E(x,'#b4632a',17,6,15,2.6)},['#b4632a'],x=>{const r=rng(7);for(let i=0;i<46;i++){const a=2+r()*30|0,b=2+r()*6|0;dot(x,['#c8743c','#d9a040','#a8551e','#e8c45a','#8f3528'][i%5],a,b,(i%3)?2:1,1)}},null),
tulips:()=>bake(30,12,x=>{Rr(x,'#6b4428',1,6,28,5);E(x,'#3d8445',15,6,13,3)},['#6b4428','#3d8445'],x=>{[3,7,11,15,19,23,27].forEach((a,i)=>{dot(x,'#3d8445',a,3,1,4);dot(x,['#e8556a','#f2c94c','#c9a6d8','#f6ead2'][i%4],a-1,1,3,3)})}),
tunnel:()=>bake(30,18,x=>{E(x,'#3f6fa8',15,10,13,7);E(x,'#2a1d15',15,12,8,5);Rr(x,'#3f6fa8',2,12,26,5);Rr(x,'#2a1d15',7,12,16,5)},['#3f6fa8','#2a1d15'],x=>{for(let i=4;i<27;i+=5)dot(x,'#5a8ac0',i,5,1,8)}),
tire:()=>bake(20,12,x=>{E(x,'#2a2a30',10,6,9,5);E(x,'#78b450',10,6,4.6,2.4)},['#2a2a30','#78b450'],x=>{dot(x,'#4a4a52',3,4,3,1)}),
plank:()=>bake(32,30,x=>{Rr(x,'#8a5a34',4,4,3,25);Rr(x,'#8a5a34',25,4,3,25);Rr(x,'#c98a52',2,8,28,3);Rr(x,'#c98a52',2,18,28,3);Rr(x,'#d9b27a',13,22,8,7)},['#8a5a34','#c98a52','#d9b27a']),
cathut:()=>bake(28,24,x=>{Rr(x,'#e8d3a8',3,10,22,12);Pg(x,'#b5483a',[0,11,14,1,28,11]);E(x,'#2a1d15',14,18,4,4);Rr(x,'#2a1d15',10,18,8,4)},['#e8d3a8','#b5483a','#2a1d15'])});
Object.assign(PROPS,{
nwb:()=>bake(30,34,x=>{Rr(x,'#5e3a20',4,12,3,22);Rr(x,'#5e3a20',23,12,3,22);Rr(x,'#8a5a34',1,8,28,16);Rr(x,'#2a3450',3,10,24,12);Pg(x,'#5e3a20',[0,9,15,2,30,9])},['#5e3a20','#8a5a34','#2a3450'],x=>{dot(x,'#f6e27a',8,12,4,4);dot(x,'#2a3450',10,12,2,2);[[17,13],[22,12],[20,17],[14,19],[24,19]].forEach(([a,b])=>dot(x,'#f6ead2',a,b));dot(x,'#3a3c44',26,22,4,1);dot(x,'#3a3c44',27,23,2,4);dot(x,'#f6d27a',27,24,2,2)}),
wardrobe:()=>bake(34,48,x=>{Rr(x,'#7a4a26',1,4,32,43);Rr(x,'#5a3820',0,1,34,4);Rr(x,'#a8693a',3,7,13,36);Rr(x,'#a8693a',18,7,13,36);Rr(x,'#5a3820',1,44,32,3)},['#7a4a26','#5a3820','#a8693a'],x=>{dot(x,'#f2c94c',14,24,1,3);dot(x,'#f2c94c',19,24,1,3);dot(x,'#c98a52',5,9,9,1);dot(x,'#c98a52',20,9,9,1);dot(x,'#8a5a34',5,30,9,1);dot(x,'#8a5a34',20,30,9,1)}),
mirror:()=>bake(14,26,x=>{E(x,'#c98a52',7,12,6.4,11.4);E(x,'#bfe0f0',7,12,4.6,9.6)},['#c98a52','#bfe0f0'],x=>{dot(x,'#ffffff',5,6,1,4);dot(x,'#ffffff',6,5,1,1)}),
coat:()=>bake(18,40,x=>{Rr(x,'#6b4428',8,4,2,34);Rr(x,'#6b4428',3,37,12,2);Rr(x,'#6b4428',3,5,12,2);Rr(x,'#c8462c',2,7,6,14);Rr(x,'#4f7fc0',10,7,6,12)},['#6b4428','#c8462c','#4f7fc0']),
desk:()=>bake(56,30,x=>{Rr(x,'#6e4022',2,8,52,6);Rr(x,'#8a5a34',2,6,52,4);Rr(x,'#6e4022',4,14,4,16);Rr(x,'#6e4022',48,14,4,16);Rr(x,'#3a3c44',16,-4,20,11);Rr(x,'#8fc8e8',18,-2,16,7)},['#6e4022','#8a5a34','#3a3c44','#8fc8e8'],x=>{dot(x,'#e8b13a',42,2,6,4);dot(x,'#f6ead2',8,4,8,2)}),
board:()=>bake(62,34,x=>{Rr(x,'#8a5a34',0,0,62,34);Rr(x,'#c99a62',3,3,56,28)},['#8a5a34','#c99a62'],x=>{for(let i=0;i<20;i++)dot(x,'#b98a52',3+(i*17)%56,3+(i*11)%28)}),
pic:()=>bake(20,16,x=>{Rr(x,'#8a5a34',0,0,20,16);Rr(x,'#9fd0ea',2,2,16,12);Rr(x,'#78b450',2,9,16,5);E(x,'#f2c94c',14,5,2,2)},['#8a5a34','#9fd0ea','#78b450','#f2c94c'])});
const FISH={gold:{n:'Goldfisch',r:'g',p:30,b:'#f08a2a',l:'#f6c84a'},koi:{n:'Koi',r:'s',p:60,b:'#f4f0e9',l:'#e8552a'},moor:{n:'Schwarzer Moor',r:'s',p:60,b:'#3a3440',l:'#6a6272'},schleier:{n:'Schleierschwanz',r:'e',p:110,b:'#f2c14e',l:'#fff1c2',veil:1},mond:{n:'Mondkoi',r:'l',p:220,b:'#c8d6f0',l:'#6a8ae0'}};
const FC={};
function fishS(k,flip){const key=k+(flip?1:0);if(FC[key])return FC[key];if(flip)return FC[key]=flipC(fishS(k,0));const f=FISH[k];return FC[key]=bake(13,8,x=>{E(x,f.b,7.4,4,3.6,2);Pg(x,f.veil?f.l:f.b,[4.4,4,0.6,f.veil?0.4:1.4,0.6,f.veil?7.6:6.6]);if(k==='koi'){E(x,f.l,8,3.4,1.4,1);E(x,f.l,5.6,4.6,1,1)}if(k==='mond')E(x,f.l,7,4,1.2,.8)},[f.b,f.l],x=>{dot(x,DK,9,3)},'#1e3a4a')}
const FU={};function fishU(k){if(FU[k])return FU[k];const s=fishS(k,0),c=cv(s.width*4,s.height*4),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(s,0,0,c.width,c.height);return FU[k]=c.toDataURL()}
const PC0=[346,212];const FE=[],RIP=[];
function fishSync(){const n=(G.fish||[]).length;while(FE.length<n)FE.push({x:PC0[0]+rnd(-20,20),y:PC0[1]+rnd(-6,6),tx:PC0[0],ty:PC0[1],fl:0,t:0});FE.length=n}
function fishUpd(dt){const w=season()==='wi';FE.forEach(f=>{f.t-=dt;if(f.t<=0||Math.hypot(f.tx-f.x,f.ty-f.y)<1){f.t=rnd(2,6);const g=rnd(0,Math.PI*2),r=Math.sqrt(Math.random());f.tx=PC0[0]+Math.cos(g)*36*r;f.ty=PC0[1]+Math.sin(g)*14*r}const dx=f.tx-f.x,dy=f.ty-f.y,d=Math.hypot(dx,dy)||1,s=(w?3:9)*dt;f.x+=dx/d*Math.min(s,d);f.y+=dy/d*Math.min(s,d);if(Math.abs(dx)>.3)f.fl=dx<0})}

/* ---------- Karten ---------- */
const MAPS2={hof:{w:480,h:320,n:'Hof'},flur:{w:400,h:176,n:'Flur'},cat:{w:352,h:176,n:'Katzenzimmer'},dog:{w:352,h:176,n:'Hundezimmer'},buero:{w:352,h:176,n:'Büro und Vorrat'}};
const HX=168,HY=18,DOOR=[240,134];
const PLOT={cg:[20,36,140,96],dr:[320,36,140,96],rab:[20,162,56,64],hed:[86,200,100,50],owl:[408,160,56,76],pond:[296,184,100,56]};
const FDOOR={cat:70,buero:200,dog:330};const RW=352;
function solids(s){const R=[];const r=(a,b,c,d)=>R.push([a,b,c,d]);
if(s==='hof'){r(0,0,480,24);r(0,0,12,250);r(468,0,480,250);r(164,6,316,124);
 for(const k of['cg','dr','rab','hed','owl','pond'])if(G.built[k]){const p=PLOT[k];r(p[0]-2,p[1]-2,p[0]+p[2]+2,p[1]+p[3]+2)}
 r(198,238,212,252);r(262,236,290,252);r(0,250,224,266);r(256,250,480,266);r(0,294,480,320);r(52,262,66,270);r(408,262,422,270)}
else if(s==='flur'){r(0,0,400,50);r(0,0,8,176);r(392,0,400,176);r(0,170,184,176);r(216,170,400,176);r(6,48,44,60);r(352,48,370,58);r(374,48,392,60)}
else{r(0,0,RW,50);r(0,0,8,176);r(RW-8,0,RW,176);r(0,170,RW/2-16,176);r(RW/2+16,170,RW,176);if(s==='buero'){r(262,50,348,112);r(140,82,196,104)}if(s==='cat'){r(262,48,292,62);r(62,48,92,62)}}
return R}
function objs(s){const O=[];const o=(rc,ap,lab,lp,a,v)=>O.push({rc,ap,lab,lp,a,v});
if(s==='hof'){o([222,78,258,126],DOOR,'Ins Haus',[240,74],'enter','flur');
 const pl=(k,ap,nm,bn)=>{const p=PLOT[k];o([p[0],p[1],p[0]+p[2],p[1]+p[3]],ap,G.built[k]?nm:bn,[p[0]+p[2]/2,p[1]+(k==='cg'||k==='dr'?2:-4)],k==='cg'||k==='dr'?'encl':k==='pond'?'pond':(G.built[k]?'room':'build'),k)};
 pl('cg',[90,144],'Freigehege','Bauplatz Gehege');pl('dr',[390,144],'Hundeauslauf','Bauplatz Auslauf');pl('rab',[48,154],'Hasenstall','Bauplatz');pl('hed',[136,192],'Igelgarten','Bauplatz');pl('owl',[436,152],'Voliere','Bauplatz');pl('pond',[346,178],'Teich','Bauplatz Teich');
 o([196,220,214,252],[192,246],'Post',[206,216],'mail','');o([258,216,290,252],[296,246],'Nachtwache',[274,212],'go','td')}
else if(s==='flur'){o([FDOOR.cat-13,12,FDOOR.cat+13,48],[FDOOR.cat,58],`Katzen ${resid('cat').length}/${G.cap.cat}`,[FDOOR.cat,32],'enter','cat');o([FDOOR.buero-13,12,FDOOR.buero+13,48],[FDOOR.buero,58],'Büro',[FDOOR.buero,32],'enter','buero');o([FDOOR.dog-13,12,FDOOR.dog+13,48],[FDOOR.dog,58],`Hunde ${resid('dog').length}/${G.cap.dog}`,[FDOOR.dog,32],'enter','dog');
 o([6,8,44,60],[26,68],'Kleiderschrank',[25,30],'wardrobe','');o([180,160,220,176],[200,166],'Zum Hof',[200,168],'enter','hof')}
else{o([RW/2-20,160,RW/2+20,176],[RW/2,166],'Zum Flur',[RW/2,168],'enter','flur');
 if(s==='cat'||s==='dog')o([RW/2-40,10,RW/2+40,40],[RW/2,60],null,null,'room',s);
 if(s==='buero'){o([14,6,78,42],[46,60],'Pinnwand',[46,30],'board','');o([260,48,350,114],[252,118],'Vorrat',[304,58],'store','');o([140,70,196,104],[168,112],'Laptop',[168,68],'laptop','')}}
return O}
function spawnFor(to,from){if(to==='hof')return[240,138];if(to==='flur'){if(from==='hof')return[200,158];return[FDOOR[from]||200,60]}return[RW/2,156]}

/* ---------- Hof zeichnen ---------- */
let HB=null;const RB={};
function hofBg(){const c=HB||(HB=cv(480,320)),x=c.getContext('2d');const r=rng(11),S=season();
const GP={fr:['#80bc56','#6caa48','#5e9a40','#9ad470'],so:GDAY,he:['#9aa64e','#86903f','#6f7a34','#b0b45e'],wi:['#eef3f8','#dde6ef','#cdd8e4','#ffffff']}[S];
grassFill(x,0,0,480,320,r,GP);if(S==='fr')flowersRnd(x,r,14,150,452,100,70);if(S==='so')flowersRnd(x,r,14,150,452,100,36);if(S==='he')for(let i=0;i<420;i++)dot(x,pick(['#c8743c','#d9a040','#a8551e','#e8c45a']),14+r()*452|0,20+r()*240|0,2,1);
const TR={fr:'treeSp',so:'tree',he:'treeA',wi:'treeW'}[S],BU={fr:'bush',so:'bush',he:'bushA',wi:'bushW'}[S];
// Wege
cobble(x,r,228,126,24,128);cobble(x,r,24,140,432,10);Rr(x,'#8a7a62',24,139,432,1);Rr(x,'#8a7a62',24,150,204,1);Rr(x,'#8a7a62',252,150,204,1);Rr(x,'#8a7a62',227,150,1,104);Rr(x,'#8a7a62',252,150,1,104);
if(S==='wi')for(let i=0;i<260;i++)dot(x,'#f4f8fc',24+r()*432|0,140+r()*10|0,3,2),dot(x,'#f4f8fc',228+r()*24|0,126+r()*128|0,3,2);
// Bäume oben und an den Seiten
for(let i=-14;i<480;i+=22)x.drawImage(prop(TR),i,-28+(i%3)*2);for(let j=18;j<236;j+=30){x.drawImage(prop(TR),-22,j);x.drawImage(prop(TR),462,j+12)}
houseExt(x,HX,HY);if(S==='wi')roofSnow(x,HX,HY,r);
const fl=S==='fr'?'tulips':S==='so'?'flowers':null;if(fl){x.drawImage(prop(fl),190,124);x.drawImage(prop(fl),262,124)}
x.drawImage(prop(BU),170,114);x.drawImage(prop(BU),288,114);
// Gehege und Bauplätze
const P=PLOT;
if(G.built.cg){const p=P.cg;grassFill(x,p[0],p[1],p[2],p[3],r,GSA());encl(x,p[0],p[1],p[2],p[3],'net');x.drawImage(prop('cathut'),p[0]+6,p[1]+10);x.drawImage(prop('ktree'),p[0]+104,p[1]+8);x.drawImage(prop('plank'),p[0]+40,p[1]+46);x.drawImage(prop('tunnel'),p[0]+84,p[1]+66);if(typeof enclF==='function')enclF(x,p[0],p[1],p[2],p[3])}else plot(x,P.cg,lv(G.ans)<2);
if(G.built.dr){const p=P.dr;woodFence(x,p[0],p[1],p[0]+p[2],p[1]+p[3]-8,null);x.drawImage(prop('hurdle'),p[0]+16,p[1]+20);x.drawImage(prop('hurdle'),p[0]+80,p[1]+44);x.drawImage(prop('tunnel'),p[0]+20,p[1]+56);x.drawImage(prop('tire'),p[0]+106,p[1]+66);x.drawImage(prop('bowlW'),p[0]+112,p[1]+12)}else plot(x,P.dr,lv(G.ans)<2);
annex(x,r,'rab',...P.rab);annex(x,r,'hed',...P.hed);annex(x,r,'owl',...P.owl);
if(G.built.pond)pond(x,P.pond[0],P.pond[1],S);else plot(x,P.pond,lv(G.ans)<3);
// Garten in der Mitte
x.drawImage(prop('sand'),200,196);x.drawImage(prop('bench'),258,156);x.drawImage(prop('bowlW'),206,160);
x.drawImage(prop(BU),150,226);x.drawImage(prop(BU),282,236);x.drawImage(prop(BU),400,240);x.drawImage(prop(BU),80,166);
if(S==='he'){[[96,170],[196,238],[300,160],[150,128],[380,250],[30,236]].forEach(([a,b])=>x.drawImage(prop('leaves'),a,b))}
if(S==='wi')x.drawImage(prop('snowman'),112,160);
// Post, Nachtwache
x.drawImage(prop('mailbox'),199,228);x.drawImage(prop('nwb'),260,220);
// Zaun, Gehweg, Straße
Rr(x,'#a9adb6',0,266,480,28);for(let i=0;i<480;i+=16)dot(x,'#8b8f99',i,266,1,28);dot(x,'#8b8f99',0,279,480,1);dot(x,'#c9ccd2',0,266,480,1);Rr(x,'#6d727b',0,294,480,26);for(let i=6;i<480;i+=28)Rr(x,'#e9e6de',i,306,14,2);dot(x,'#5a5f68',0,294,480,2);
if(S==='wi'){for(let i=0;i<90;i++)dot(x,'#e9eef4',r()*480|0,294+r()*26|0,4,1);for(let i=0;i<480;i+=2)dot(x,'#f4f8fc',i,266,2,2)}if(S==='he')for(let i=0;i<60;i++)dot(x,pick(['#c8743c','#d9a040']),r()*480|0,266+r()*54|0,2,1);
picket(x,0,222,254);picket(x,258,480,254);if(S==='wi'){for(let i=0;i<222;i+=2)dot(x,'#ffffff',i,253,2,1);for(let i=258;i<480;i+=2)dot(x,'#ffffff',i,253,2,1)}
Rr(x,'#8b8f99',220,248,6,20);Rr(x,'#8b8f99',254,248,6,20);dot(x,'#b8bcc4',220,248,6,1);dot(x,'#b8bcc4',254,248,6,1);
x.drawImage(prop('lamp'),54,236);x.drawImage(prop('lamp'),410,236)}
function plot(x,p,locked){dashed(x,p[0],p[1],p[2],p[3]);signPost(x,p[0]+p[2]/2-8,p[1]+p[3]/2-6,locked)}
function roofSnow(x,X,Y,r){const RH=50,W=144;for(let i=0;i<RH;i++){const ins=Math.round((RH-i)/RH*24),a=X-6+ins,b=X+W+6-ins;if(i<7)Rr(x,i<5?'#f4f8fc':'#dfe9f3',a,Y+i,b-a,1);else if(i%6===0)for(let k=a;k<b;k++)if(r()<.55)dot(x,'#f4f8fc',k,Y+i)}Rr(x,'#f4f8fc',X-6,Y+RH-3,W+12,2);for(const gx of[X+28,X+W-48])for(let i=0;i<4;i++)Rr(x,'#f4f8fc',gx-2+i,Y+12-i+3,24-2*i,1);Rr(x,'#f4f8fc',X+W-36,Y-13,18,3)}
function encl(x,X0,Y0,W,H){for(let i=X0;i<=X0+W;i+=12){Rr(x,'#6b4428',i,Y0,3,H);dot(x,'#8a5a34',i,Y0,1,H)}x.strokeStyle='rgba(235,235,235,.5)';x.lineWidth=1;for(let k=0;k<3;k++){x.beginPath();x.moveTo(X0,Y0+2+k*3+.5);x.lineTo(X0+W,Y0+2+k*3+.5);x.stroke();x.beginPath();x.moveTo(X0,Y0+H-2-k*3+.5);x.lineTo(X0+W,Y0+H-2-k*3+.5);x.stroke()}Rr(x,'#5a3820',X0,Y0+H-1,W+3,2);Rr(x,'#5a3820',X0,Y0,W+3,2)}
function pond(x,X0,Y0,S){const w=S==='wi';const p=bake(100,56,q=>{E(q,'#7a8a6a',50,28,49,27);E(q,w?'#cfe6f2':'#4f9fd1',50,28,45,23);E(q,w?'#b5d6e8':'#3f86bc',52,30,32,14)},['#7a8a6a',w?'#cfe6f2':'#4f9fd1',w?'#b5d6e8':'#3f86bc'],q=>{for(let i=0;i<24;i++){const g=i/24*Math.PI*2;dot(q,i%2?'#a9adb6':'#8b8f99',Math.round(50+Math.cos(g)*47)-1,Math.round(28+Math.sin(g)*25)-1,3,2)}if(w){dot(q,'#ffffff',30,18,12,1);dot(q,'#ffffff',56,34,9,1)}else{dot(q,'#8fd0f0',30,16,8,1);dot(q,'#8fd0f0',64,36,6,1)}},null);x.drawImage(p,X0,Y0);
if(!w){[[X0+20,Y0+34],[X0+70,Y0+18],[X0+76,Y0+38]].forEach(([a,b])=>{E(x,'#5f9a3a',a,b,4,2.4);dot(x,'#78b450',a-2,b-1,3,1)});dot(x,'#f2b8cc',X0+70,Y0+17,2,2)}
for(const a of[X0+8,X0+12,X0+90])for(let k=0;k<3;k++){Rr(x,S==='he'?'#a8803a':'#5f8a3a',a+k*2,Y0+4+k,1,12-k*2);if(S!=='wi')dot(x,'#7a4a26',a+k*2,Y0+3+k,1,3)}}

/* ---------- Innenräume ---------- */
const WINS={flur:[[124,8,22,18],[254,8,22,18]],cat:[[30,8,26,20],[296,8,26,20]],dog:[[30,8,26,20],[296,8,26,20]],buero:[[110,8,26,20],[206,8,26,20]]};
function roomBg(s){const m=MAPS2[s],c=RB[s]||(RB[s]=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(s.length*13+5);x.clearRect(0,0,m.w,m.h);
const W={flur:['#e9d8b8','#e0cca8',null,'wood'],cat:['#e9c9b8','#e0bba8',null,'wood'],dog:['#cfe0d0',null,'#b9d0bc','dark'],buero:['#f2e4c4','#eadab4',null,'wood']}[s];
wallP(x,0,0,m.w,46,W[0],W[1],W[2]);floorP(x,r,0,46,m.w,m.h-46,W[3]);(WINS[s]||[]).forEach(w=>windowW(x,...w));
Rr(x,'#5a3820',0,0,4,m.h);Rr(x,'#5a3820',m.w-4,0,4,m.h);Rr(x,'#5a3820',0,m.h-4,m.w,4);
const mat=(cx)=>{Rr(x,'#2a1d15',cx-17,m.h-4,34,4);Rr(x,'#b5483a',cx-15,m.h-12,30,10);Rr(x,'#8f3528',cx-13,m.h-10,26,6)};
if(s==='flur'){for(const k in FDOOR){const cx=FDOOR[k];Rr(x,'#5a3820',cx-14,10,28,36);Rr(x,'#8a5a34',cx-12,13,24,33);dot(x,'#7a4a26',cx-5,13,1,33);dot(x,'#7a4a26',cx+4,13,1,33);dot(x,'#f2c94c',cx+7,30,2,2);Rr(x,'#c98a52',cx-7,17,14,8);if(k!=='buero'){E(x,'#6e4022',cx,22.5,2,1.6);dot(x,'#6e4022',cx-3,19);dot(x,'#6e4022',cx-1,18);dot(x,'#6e4022',cx+1,18);dot(x,'#6e4022',cx+3,19)}else{dot(x,'#6e4022',cx-4,19,8,1);dot(x,'#6e4022',cx-4,21,6,1);dot(x,'#6e4022',cx-4,23,7,1)}}
 rug(x,200,112,96,22,'#c9a6d8','#a885bb');x.drawImage(prop('wardrobe'),8,10);x.drawImage(prop('mirror'),42,20);x.drawImage(prop('coat'),352,16);x.drawImage(prop('plant'),374,32);x.drawImage(prop('plant'),12,144);x.drawImage(prop('plant'),370,144);x.drawImage(prop('pic'),164,20);x.drawImage(prop('pic'),290,20);x.drawImage(prop('bench'),300,150);x.drawImage(prop('bench'),66,150);mat(200)}
if(s==='cat'){shelf(x,104,18,40);x.drawImage(prop('plant'),110,4);x.drawImage(prop('pic'),200,18);rug(x,176,110,74,22,'#c9a6d8','#a885bb');x.drawImage(prop('ktree'),262,10);x.drawImage(prop('ktree'),62,10);x.drawImage(prop('cbed'),14,152);x.drawImage(prop('cbed'),44,152);x.drawImage(prop('cbed'),74,152);Rr(x,'#c9b48a',284,150,46,14);Rr(x,'#b39c70',284,162,46,2);x.drawImage(prop('bowl'),290,153);x.drawImage(prop('bowlW'),310,153);x.drawImage(prop('mouse'),156,104);x.drawImage(prop('ball'),190,106);mat(RW/2)}
if(s==='dog'){rug(x,176,110,76,22,'#e8c26a','#c99f2e');x.drawImage(prop('dbed'),12,52);x.drawImage(prop('dbed2'),304,52);x.drawImage(prop('dbed'),52,52);Rr(x,'#c9b48a',284,150,46,14);Rr(x,'#b39c70',284,162,46,2);x.drawImage(prop('bowl'),290,153);x.drawImage(prop('bowlW'),310,153);x.drawImage(prop('bone'),150,106);x.drawImage(prop('ball'),196,104);Rr(x,'#c8462c',176,14,2,14);Rr(x,'#6b4428',170,12,14,2);x.drawImage(prop('pic'),110,18);x.drawImage(prop('pic'),226,18);x.drawImage(prop('plant'),12,144);mat(RW/2)}
if(s==='buero'){x.drawImage(prop('board'),14,6);G.req.forEach((q,i)=>{const nx=20+i*16,ny=11+(i%2)*6;Rr(x,['#f6ead2','#fff6c2','#dcefd0'][i%3],nx,ny,12,16);dot(x,'#c8462c',nx+5,ny,2,2);for(let k=0;k<3;k++)dot(x,'#a89a80',nx+2,ny+5+k*3,8,1)});
 x.drawImage(prop('desk'),140,76);rug(x,168,124,46,12,'#b5483a','#8f3528');
 shelf(x,264,18,80);shelf(x,264,30,80);[0,8,16,24,32,40,48,56,64,72].forEach(i=>{Rr(x,['#c8462c','#e8b13a','#4f7fc0'][i/8%3],266+i,11,6,7);Rr(x,'#d8d2c8',266+i,10,6,1)});[0,10,20,30,40,50,60].forEach(i=>Rr(x,['#5f8a3a','#c99a62','#e8939e'][i/10%3],268+i,22,7,8));
 x.drawImage(prop('sack'),266,50);x.drawImage(prop('sack'),286,50);x.drawImage(prop('sack'),306,50);x.drawImage(prop('barrel'),328,54);x.drawImage(prop('hay'),268,76);x.drawImage(prop('plant'),14,144);x.drawImage(prop('plant'),84,48);mat(RW/2)}
return c}
