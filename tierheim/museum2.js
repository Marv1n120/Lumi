/* ===== Dorfmuseum: schickere Einrichtung, Besucher, Gästebuch und Spendenkasse ===== */
const musN=()=>{const N=natS();return AKEYS.filter(k=>N.mus[k]).length};
const musOpen=()=>{const h=typeof npcClock==='function'?npcClock():12;return h>=9&&h<19};
/* So viele Besucher kommen: je mehr ausgestellt ist, desto mehr */
const musVis=()=>{const N=natS();if(!N.mo)return 0;const n=musN();return n?Math.min(6,1+Math.floor(n/3)):0};
const GBN=['Familie Yilmaz','Oma Helga','Herr Brandt','Frau Petersen','Mia','Tobi','Herr Okafor','Lena','Rosi','Bäckerin Emma','Familie Schulz','Ein Wanderer','Klasse 3b','Herr Lindner','Frau Albers','Paul und Greta','Ein Tourist aus Hamburg','Dr. Ahrens'];
const GBT=['{a} hat mich ganz still werden lassen.','So viel Geschichte in einer alten Scheune!','Die Kinder wollten gar nicht mehr gehen. Besonders {a}.','{a} kenne ich noch von meiner Großmutter.','Wunderschön gemacht. Wir kommen wieder!','Wer hat {a} gefunden? Unglaublich.','Endlich hat das Dorf ein Museum. Danke!','Ich habe 2 Taler in die Kasse gelegt. Für die Tiere.','{a} ist mein Liebling.','Tante Hilde hätte sich gefreut.','Gemütlich und spannend zugleich.','Beim nächsten Mal bringe ich meine Enkel mit.'];
function gbEntry(N,t){const ks=AKEYS.filter(k=>N.mus[k]),k=ks[Math.floor(Math.random()*ks.length)],a=k?FUND[k].n:'die Sammlung';
 const txt=GBT[Math.floor(Math.random()*GBT.length)].replace('{a}',a);N.gb=N.gb||[];N.gb.unshift({n:GBN[Math.floor(Math.random()*GBN.length)],x:txt,t:t||Date.now()});if(N.gb.length>40)N.gb.length=40;N.vis=(N.vis||0)+1}
/* Während du weg warst: Spenden und Einträge nachholen (höchstens 3 Tage) */
function musCatch(){const N=natS();if(!N.mo)return;const now=Date.now();if(!N.donT){N.donT=now;return}const h=Math.min(72,(now-N.donT)/36e5);if(h<.05)return;N.donT=now;const n=musN();if(!n)return;
 // grob 11 von 24 Stunden offen
 const vis=h*11/24*musVis()*.9;N.donF=(N.donF||0)+vis*1.6;const add=Math.floor(N.donF);N.donF-=add;N.don=Math.min(250,(N.don||0)+add);
 const e=Math.min(4,Math.floor(vis/2));for(let i=0;i<e;i++)gbEntry(N,now-Math.random()*h*36e5);if(N.gb)N.gb.sort((a,b)=>b.t-a.t)}
/* ---------- Aussehen ---------- */
const _musBg0=museumBg;
museumBg=function(){if(!HDON())return _musBg0();const m=MAPS2.museum,c=RB.museum||(RB.museum=cv(m.w,m.h)),x=c.getContext('2d'),N=natS();x.clearRect(0,0,m.w,m.h);
 // Tapete: dunkles Grün mit Rautenmuster
 hdPut(x,0,0,m.w,54,(i,j)=>{const d=(Math.abs((i%16)-8)+Math.abs((j%16)-8));let f=(hdNoise(i/6,j/6,3)-.5)*.08-(j<10?.12:0);if(d===7)f+=.16;else if(d===8&&(i+j)%2)f+=.08;if(i%16===8&&j%16===8)f+=.3;return[52,86,66].map(v=>Math.round(v*(1+f)))});
 // Stuckleiste oben
 Rr(x,'#e8dcc0',0,0,320,4);Rr(x,'#c8b894',0,4,320,2);for(let i=0;i<320;i+=6)dot(x,'#b8a47c',i+2,1,2,2);
 // Holzvertäfelung unten mit Feldern
 hdPut(x,0,54,m.w,16,(i,j)=>{let f=(hdNoise(i/3,j/14,5)-.5)*.12;return[122,74,40].map(v=>Math.round(v*(1+f)))});
 Rr(x,'#4a2a16',0,53,320,2);Rr(x,'#a8703e',0,55,320,1);for(let a=4;a<316;a+=26){Rr(x,'#5a3820',a,58,22,9);Rr(x,'#8a5a30',a+1,59,20,7);Rr(x,'#a06a3a',a+1,59,20,1)}Rr(x,'#3a2212',0,68,320,2);
 // Parkett im Fischgrätmuster
 hdPut(x,0,70,m.w,130,(i,j)=>{const u=i+j,v=i-j,blk=Math.floor(u/8)%2,e=blk?(v%16+16)%16===0:((u%16)+16)%16===0;let f=(hdH(Math.floor(u/8),Math.floor(v/16),7)-.5)*.16+(hdNoise(i/3,j/3,2)-.5)*.06;if(blk)f-=.05;if(e)f-=.28;f-=(1-(j-70)/130)*.06;return[176,122,74].map(q=>Math.round(q*(1+f)))});
 Rr(x,'#4a2a16',0,0,6,200);Rr(x,'#4a2a16',314,0,6,200);Rr(x,'#4a2a16',0,196,140,4);Rr(x,'#4a2a16',180,196,140,4);
 // roter Läufer vom Eingang bis zu den Vitrinen, mit goldenem Rand
 const rug=(a,b,w,h)=>{Rr(x,'#6e2418',a,b,w,h);Rr(x,'#a8382a',a+1,b+1,w-2,h-2);Rr(x,'#e8c45a',a+3,b+3,w-6,1);Rr(x,'#e8c45a',a+3,b+h-4,w-6,1);Rr(x,'#e8c45a',a+3,b+3,1,h-6);Rr(x,'#e8c45a',a+w-4,b+3,1,h-6);for(let k=b+8;k<b+h-8;k+=10){dot(x,'#c8462c',a+w/2-2,k,4,4);dot(x,'#e8c45a',a+w/2-1,k+1,2,2)}};
 rug(144,128,32,72);rug(104,150,112,24);
 // Wandlampen
 const lamp=(a)=>{Rr(x,'#8a6a2a',a,24,2,8);E(x,'#ffe7a0',a+1,22,3,3);E(x,'#fff6d0',a+1,22,1.5,1.5);x.fillStyle='rgba(255,230,160,.10)';x.beginPath();x.moveTo(a-6,52);x.lineTo(a+8,52);x.lineTo(a+2,24);x.fill()};
 // Nischen mit Spot, Messingschild
 const slot=(k,a,b)=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(a+6,b+12,6,1.6,0,0,7);x.fill();if(N.mus[k])x.drawImage(artIcon(k),a,b);else{x.globalAlpha=.14;x.drawImage(artIcon(k),a,b);x.globalAlpha=1}};
 for(let i=0;i<6;i++){const a=20+i*50+(i>2?20:0),b=26;
  Rr(x,'#2e1c10',a-7,b-9,28,26);Rr(x,'#c9a040',a-6,b-8,26,24);Rr(x,'#8a6a2a',a-5,b-7,24,22);Rr(x,'#efe4cc',a-4,b-6,22,20);
  for(let j=0;j<16;j++)Rr(x,`rgba(255,240,190,${(.35*(1-j/16)).toFixed(3)})`,a-4+j*.4,b-6+j,22-j*.8,1);
  Rr(x,'#d8c8a8',a-4,b+10,22,4);Rr(x,'#b8a888',a-4,b+13,22,1);slot(AKEYS[i],a+1,b-2);
  Rr(x,'#8a6a2a',a+1,b+16,12,4);Rr(x,'#e8c45a',a+2,b+17,10,2);dot(x,'#fff2b0',a+2,b+17,3,1);
  if(i<5)lamp(a+(i===2?52:36))}
 // Schild oben
 if(N.mo){Rr(x,'#2e1c10',118,7,84,12);Rr(x,'#c9a040',119,8,82,10);Rr(x,'#e8c45a',119,8,82,1);ptxt(x,'DORFMUSEUM',131,10,'#3a2212')}
 // Foto von Tante Hilde im Goldrahmen
 Rr(x,'#2e1c10',144,20,32,34);Rr(x,'#c9a040',145,21,30,32);Rr(x,'#e8c45a',145,21,30,1);Rr(x,'#e8dcc4',148,24,24,26);Rr(x,'#b8a888',150,26,20,22);E(x,'#8a7a62',160,32,4,4);Rr(x,'#8a7a62',154,36,12,12);E(x,'#a8693a',165,44,4,3);
 // Vitrinen mit Messingecken
 for(const[t0,off]of[[62,6],[182,12]]){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(t0+2,124,78,5);
  Rr(x,'#2e1c10',t0-1,93,78,32);Rr(x,'#5a3820',t0,108,76,16);Rr(x,'#7a4a26',t0,108,76,3);for(let k=t0+4;k<t0+72;k+=17){Rr(x,'#4a2c18',k,112,14,9);Rr(x,'#8a5a30',k+1,113,12,7)}
  Rr(x,'#3a2416',t0+3,121,5,5);Rr(x,'#3a2416',t0+68,121,5,5);Rr(x,'#cfe6ee',t0+2,96,72,13);
  for(let i=0;i<6;i++){const k=AKEYS[off+i];Rr(x,'#e8dcc4',t0+2+i*12,106,10,2);slot(k,t0+1+i*12,96)}
  Rr(x,'rgba(255,255,255,.4)',t0+2,96,72,3);Pg(x,'rgba(255,255,255,.22)',[t0+10,109,t0+20,96,t0+26,96,t0+16,109]);Rr(x,'#ffffff',t0+4,96,30,1);
  Rr(x,'#c9a040',t0,94,76,2);[[t0,94],[t0+73,94],[t0,107],[t0+73,107]].forEach(([a,b])=>Rr(x,'#e8c45a',a,b,3,3));
  Rr(x,'#c9a040',t0+30,114,16,5);Rr(x,'#e8c45a',t0+31,115,14,1)}
 // Absperrkordel vor den Vitrinen
 const post=a=>{Rr(x,'#2e1c10',a-1,130,4,12);Rr(x,'#c9a040',a,131,2,10);E(x,'#e8c45a',a+1,130,2,2);Rr(x,'#8a6a2a',a-2,141,6,2)};
 [[60,140],[180,260]].forEach(([a,b])=>{post(a);post(b);x.strokeStyle='#a8282a';x.lineWidth=1.4;x.beginPath();x.moveTo(a+1,133);x.quadraticCurveTo((a+b)/2,140,b+1,133);x.stroke()});
 // Tafeln links/rechts
 Rr(x,'#2e1c10',11,73,34,32);Rr(x,'#5a3820',12,74,32,30);Rr(x,'#e8dcc4',14,76,28,26);Object.keys(FSH).forEach((k,i)=>{if(N.fb[k])x.drawImage(fishI(k),15+(i%2)*13,78+Math.floor(i/2)*6)});
 Rr(x,'#2e1c10',275,73,34,32);Rr(x,'#5a3820',276,74,32,30);Rr(x,'#e8dcc4',278,76,28,26);Object.keys(WILD).forEach((k,i)=>{const s=wSpr(k,0,0),sc=Math.min(1,10/Math.max(s.width,s.height));if(N.wb[k])x.drawImage(s,279+(i%3)*9,78+Math.floor(i/3)*8,s.width*sc,s.height*sc);else Rr(x,'#c8bca4',281+(i%3)*9,80+Math.floor(i/3)*8,5,5)});
 // Pflanzen in den Ecken
 const fern=(a,b)=>{Pg(x,'#2e1c10',[a-7,b-10,a+7,b-10,a+5,b,a-5,b]);Pg(x,'#8a4a2a',[a-6,b-9,a+6,b-9,a+4,b-1,a-4,b-1]);Rr(x,'#b0603a',a-6,b-9,12,1);for(let k=0;k<9;k++){const an=-Math.PI*.95+k*Math.PI*.95/8;x.strokeStyle=k%2?'#3f8238':'#2f6a32';x.lineWidth=2;x.beginPath();x.moveTo(a,b-10);x.quadraticCurveTo(a+Math.cos(an)*6,b-16,a+Math.cos(an)*11,b-10+Math.sin(an)*12);x.stroke()}};
 fern(300,190);fern(58,96);fern(262,96);
 // Gästebuch auf einem Pult, Spendenkasse
 Rr(x,'rgba(0,0,0,.25)',234,168,24,3);Rr(x,'#2e1c10',241,152,10,17);Rr(x,'#6b4428',242,152,8,16);Pg(x,'#2e1c10',[232,147,258,147,256,155,234,155]);Pg(x,'#7a4a26',[233,148,257,148,255,154,235,154]);
 Pg(x,'#f4ecd8',[236,144,245,146,245,152,236,151]);Pg(x,'#e8dcc0',[245,146,254,144,254,151,245,152]);for(let k=0;k<3;k++){Rr(x,'#8a8070',237,146+k*2,6,1);Rr(x,'#8a8070',247,146+k*2,6,1)}St(x,'#2a2a30',1,[252,141,249,147]);dot(x,'#a8282a',245,146,1,7);
 Rr(x,'rgba(0,0,0,.25)',268,168,22,3);Rr(x,'#2e1c10',272,156,14,13);Rr(x,'#8a5a30',273,157,12,11);Rr(x,'#2e1c10',261,140,36,17);Rr(x,'#c9a040',262,141,34,15);Rr(x,'#e8c45a',262,141,34,1);Rr(x,'#2e1c10',275,143,8,2);ptxt(x,'SPENDEN',265,147,'#3a2212');
 if(N.don>0){dot(x,'#f2c94c',274,154,2,1);if(N.don>20)dot(x,'#f2c94c',279,154,2,1)}
 if(!N.rod){St(x,'#8a5a34',2,[16,190,30,150]);St(x,'#c8c8c8',.6,[30,150,34,178]);E(x,'#5a5a64',20,180,3,3)}
 return c};
/* Hindernisse und Knöpfe */
{const _solM=solids;solids=function(s){const r=_solM(s);if(s==='museum'&&HDON()){r.push([234,146,258,168],[266,144,292,168],[292,178,310,194])}return r}}
{const _objM=objs;objs=function(s){const O=_objM(s);if(s==='museum'&&HDON()&&NOPEN()){const N=natS();O.push({rc:[232,140,258,168],ap:[246,178],lab:'Gästebuch',lp:[246,134],a:'gbook',v:''},{rc:[266,142,292,168],ap:[279,178],lab:'Spendenkasse'+(N.don?' ('+N.don+')':''),lp:[279,134],a:'spk',v:''});
 MV.forEach((v,i)=>O.push({rc:[v.x-9,v.y-28,v.x+9,v.y+2],ap:[v.x,v.y+6],lab:null,lp:null,a:'mvis',v:String(i)}))}return O}}
DLG.gbook=()=>{musCatch();const N=natS(),L=N.gb||[];return`<h2>Gästebuch</h2><p class="mut">${N.vis?`${N.vis} Besucher bisher. `:''}${musN()?'Je mehr Fundstücke ausgestellt sind, desto mehr Leute kommen.':'Stell Fundstücke aus, dann kommen Besucher.'} Offen von 9 bis 19 Uhr.</p>${L.length?`<div class="alist">${L.map(e=>`<div class="arow"><span><b>${esc(e.n)}</b> <span class="mut">${fmD(e.t)}</span><br><i>„${esc(e.x)}“</i></span></div>`).join('')}</div>`:'<p>Noch keine Einträge.</p>'}`};
DLG.spk=()=>{musCatch();const N=natS();return`<h2>Spendenkasse</h2><p>Die Besucher legen etwas für das Museum und das Tierheim hinein.</p><p><b>${N.don||0} Taler</b> liegen in der Kasse.${(N.don||0)>=250?' <span class="mut">Die Kasse ist voll.</span>':''}</p><div class="btns"><button class="px grn" data-a="spkt"${N.don?'':' disabled'}>Leeren</button></div>`};
H.gbook=()=>openD('gbook',0);H.spk=()=>openD('spk',0);
H.spkt=()=>{const N=natS(),n=N.don||0;if(!n)return;G.taler+=n;N.don=0;RB.museum=null;if(typeof sfxCoin==='function')sfxCoin();save();hud();D.msg=null;closeD();toast(`+${n} Taler aus der Spendenkasse.`)};
const MSAY=['Schau mal, {a}!','Wie alt das wohl ist?','Hier war ich als Kind schon.','Toll, was hier alles steht.','Das muss ich Oma erzählen.','Hast du die Spendenkasse gesehen?','{a} gefällt mir am besten.'];
H.mvis=i=>{const v=MV[+i];if(!v)return;const N=natS(),ks=AKEYS.filter(k=>N.mus[k]),k=ks[Math.floor(Math.random()*ks.length)];v.say=MSAY[Math.floor(Math.random()*MSAY.length)].replace('{a}',k?FUND[k].n:'die Sammlung');v.sayT=performance.now()+3500};
/* ---------- Besucher ---------- */
const MV=[];
const MSTOP=[[26,84,'u'],[76,84,'u'],[126,84,'u'],[216,84,'u'],[266,84,'u'],[296,84,'u'],[86,136,'u'],[112,136,'u'],[206,136,'u'],[236,136,'u'],[30,114,'u'],[290,114,'u'],[160,84,'u'],[279,174,'u'],[246,176,'u']];
const MCOR=[48,160,272];
function mvRoute(a,b){const P=[];const lane=y=>y<92?84:y<128?114:Math.max(136,y);if(Math.abs(a[1]-b[1])<6)return[b];const cx=MCOR.reduce((p,c)=>Math.abs(c-(a[0]+b[0])/2)<Math.abs(p-(a[0]+b[0])/2)?c:p,MCOR[0]);P.push([cx,a[1]],[cx,b[1]],b);return P}
function mvNew(i){const L=LOOKS[(i*3+Math.floor(Date.now()/36e5))%LOOKS.length];return{x:160,y:196,lk:{...L},path:[[160,150]],wait:0,st:-1,kid:Math.random()<.2,age:0,i}}
function mvTick(dt){const want=musOpen()?musVis():0;while(MV.length<want){const v=mvNew(MV.length);v.wait=MV.length*2.5;MV.push(v)}
 MV.forEach((v,k)=>{v.age+=dt;if(v.wait>0){v.wait-=dt;v.mv=0;return}
  if(!v.path.length){if(v.st>=0&&v.leave){MV.splice(k,1);return}
   // nächster Halt
   if(v.age>60+v.i*7&&!v.leave&&Math.random()<.35){v.leave=1;v.path=mvRoute([v.x,v.y],[160,150]).concat([[160,198]]);v.st=0;return}
   let s;do{s=Math.floor(Math.random()*MSTOP.length)}while(s===v.st&&MSTOP.length>1);v.st=s;const t=MSTOP[s];v.path=mvRoute([v.x,v.y],[t[0]+((v.i*5)%9)-4,t[1]]);v.dir=t[2];return}
  const t=v.path[0],dx=t[0]-v.x,dy=t[1]-v.y,d=Math.hypot(dx,dy),sp=24*dt;
  if(d<=sp){v.x=t[0];v.y=t[1];v.path.shift();if(!v.path.length){v.wait=3+Math.random()*5;v.mv=0;
    const N=natS();if(MSTOP[v.st]&&MSTOP[v.st][0]===279&&!v.leave){const g=1+Math.floor(Math.random()*3);N.don=Math.min(250,(N.don||0)+g);v.coin=performance.now();RB.museum=null}
    if(MSTOP[v.st]&&MSTOP[v.st][0]===246&&!v.leave){gbEntry(N);save()}}}
  else{v.x+=dx/d*sp;v.y+=dy/d*sp;v.mv=1}})}
let mvLast=0;
{const _mlM=moreList;moreList=function(list){_mlM(list);if(scene!=='museum'||!HDON()){MV.length=0;return}const now=performance.now(),dt=mvLast?Math.min(.1,(now-mvLast)/1000):0;mvLast=now;mvTick(dt);
 MV.forEach(v=>list.push({y:v.y,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(v.x-5,v.y-1,10,2);const lk=v.kid?{...v.lk,kid:1}:v.lk;const h=human(lk,v.mv?hwf(v,1):0,v.mv?hdir(v):(v.dir||'u'));const s=v.kid?.75:1;X.drawImage(h,Math.round(v.x-9*s),Math.round(v.y-27*s),h.width*s,h.height*s);
  if(v.coin&&now-v.coin<900){const k=(now-v.coin)/900;E(X,'#f2c94c',v.x+8,v.y-22-k*10,2,2)}
  if(v.say&&now<v.sayT){X.font='7px monospace';const w=Math.min(150,X.measureText(v.say).width+8);Rr(X,'#2e1c10',v.x-w/2-1,v.y-44,w+2,12);Rr(X,'#fff8e8',v.x-w/2,v.y-43,w,10);X.fillStyle='#2e1c10';X.fillText(v.say,v.x-w/2+4,v.y-35,w-8)}}}))};window.moreList=moreList}
window.moreList=moreList;
/* Beim Betreten nachholen */
{const _enM=enter;enter=function(to,pos){const r=_enM(to,pos);if(to==='museum'){musCatch();RB.museum=null;MV.length=0;mvLast=0;save()}return r}}
