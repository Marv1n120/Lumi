/* ===== Erweiterung 14: Mein Zimmer (schlafen), Fahrradständer und mehr Leben im Dorf, Fahrrad-Aufgabe, Fahrrad fahren ===== */
/* ---------- Mein Zimmer ---------- */
MAPS2.zim={w:300,h:176,n:'Mein Zimmer'};
const ZDOOR=100;
function zimBg(){const c=RB.zim||(RB.zim=cv(300,176)),x=c.getContext('2d'),r=rng(314);x.clearRect(0,0,300,176);
 // Tapete und Leiste
 Rr(x,'#e8dcc8',0,0,300,46);for(let a=0;a<300;a+=10){Rr(x,'#dccdb4',a,0,4,46);dot(x,'#e8c0b0',a+7,8+((a/10)%3)*12,1,1)}Rr(x,'#8a5a34',0,40,300,6);Rr(x,'#a8693a',0,40,300,1);Rr(x,'#6b4428',0,46,300,2);
 // Dielen
 for(let j=48;j<176;j+=8){Rr(x,(j/8)%2?'#b98a5a':'#c4955f',0,j,300,8);Rr(x,'#9a6e44',0,j,300,1);for(let a=(j*17)%56;a<300;a+=56)Rr(x,'#9a6e44',a,j,1,8);for(let k=0;k<4;k++)dot(x,'#a87a4c',r()*300|0,j+2+(r()*5|0),3,1)}
 // Fenster mit Vorhängen
 const wx=140;Rr(x,'#f4f0e9',wx-2,6,34,26);Rr(x,'#8fc8e8',wx,8,30,22);Rr(x,'#b8e0f4',wx,8,30,8);Rr(x,'#f4f0e9',wx+14,8,2,22);Rr(x,'#f4f0e9',wx,18,30,2);dot(x,'#ffffff',wx+2,10,3,2);Rr(x,'#8a5a34',wx-4,31,38,3);
 Rr(x,'#6b4428',wx-8,4,50,2);Pg(x,'#c8604a',[wx-8,6,wx+2,6,wx-1,34,wx-8,34]);Pg(x,'#c8604a',[wx+30,6,wx+42,6,wx+42,34,wx+33,34]);dot(x,'#a84a3a',wx-5,6,1,28);dot(x,'#a84a3a',wx+37,6,1,28);Pg(x,'#b5603a',[wx+20,26,wx+28,26,wx+27,31,wx+21,31]);E(x,'#5a9a4a',wx+24,24,4,3);
 // Bett an der Wand
 Rr(x,'rgba(0,0,0,.15)',10,98,46,4);Rr(x,'#6b4428',8,26,48,10);Rr(x,'#8a5a34',10,28,44,6);Rr(x,'#6b4428',8,36,48,62);Rr(x,'#f4f0e9',11,38,42,14);E(x,'#ffffff',22,44,8,4);E(x,'#ffffff',42,44,8,4);E(x,'#e8e2d8',22,46,7,2);
 Rr(x,'#4f7fc0',10,52,44,44);Rr(x,'#6a9ad8',10,52,44,4);for(let j=58;j<96;j+=8)for(let a=12;a<54;a+=8)Rr(x,((a+j)/8)%2?'#3f6aa8':'#5a8ad0',a,j,6,6);Rr(x,'#2f5a98',10,94,44,2);Rr(x,'#6b4428',8,96,3,4);Rr(x,'#6b4428',53,96,3,4);
 // Nachttisch mit Lampe und Wecker
 Rr(x,'rgba(0,0,0,.15)',60,62,18,3);Rr(x,'#8a5a34',60,44,18,18);Rr(x,'#a8693a',60,44,18,2);Rr(x,'#6b4428',62,50,14,1);dot(x,'#f2c94c',68,54,2,1);Rr(x,'#5a3820',67,36,2,8);Pg(x,'#f2d48a',[62,36,74,36,71,28,65,28]);Rr(x,'#e8b13a',62,36,12,1);Rr(x,'#f4f0e9',72,40,5,4);dot(x,'#c8462c',74,41,1,1);
 // Schreibtisch mit Laptop und Stuhl
 Rr(x,'rgba(0,0,0,.15)',204,64,56,3);Rr(x,'#8a5a34',202,40,56,10);Rr(x,'#a8693a',202,40,56,2);Rr(x,'#6b4428',204,50,3,14);Rr(x,'#6b4428',253,50,3,14);Rr(x,'#3a3a40',214,30,22,12);Rr(x,'#8fc8e8',216,32,18,8);dot(x,'#ffffff',217,33,3,1);Rr(x,'#5a5a6a',212,41,26,2);Rr(x,'#f4f0e9',242,36,6,5);Rr(x,'#c8462c',242,36,6,1);Rr(x,'#e8b13a',250,38,4,3);
 Rr(x,'#c8462c',222,56,14,12);Rr(x,'#e8604a',222,56,14,2);Rr(x,'#5a3820',224,68,2,4);Rr(x,'#5a3820',232,68,2,4);
 // Bücherregal
 Rr(x,'rgba(0,0,0,.15)',266,74,30,3);Rr(x,'#6b4428',264,14,32,60);for(let k=0;k<4;k++){Rr(x,'#8a5a34',266,16+k*14,28,12);for(let q=0;q<6;q++)if((q+k)%5!==3)Rr(x,['#8a3a2a','#3a5a8a','#5a7a3a','#c8a64a','#7a5aa0'][(q*3+k)%5],267+q*4.4,18+k*14+(q%2),3,10-(q%2))}E(x,'#5a9a4a',290,14,4,3);
 // Poster, Fotos
 Rr(x,'rgba(0,0,0,.15)',94,54,36,3);x.drawImage(prop('wardrobe'),94,6);[[186,12],[186,24]].forEach(([a,b])=>{Rr(x,'#f4f0e9',a,b,10,9);Rr(x,'#a8d0f0',a+1,b+1,8,5);E(x,'#8a5a34',a+5,b+5,2,1.5)});
 // Teppich, Hundekorb, Pflanze, Kiste
 E(x,'#a84a3a',150,124,52,20);E(x,'#e8b13a',150,124,46,17);E(x,'#c8604a',150,124,40,14);for(let k=-36;k<=36;k+=8)dot(x,'#f4e3c1',150+k,124,2,2);
 x.drawImage(prop('dbed'),246,140);Pg(x,'#b5603a',[278,150,294,150,292,166,280,166]);Rr(x,'#d07a4e',278,150,16,2);E(x,'#3d8445',286,141,9,8);E(x,'#5a9a4a',282,136,4,4);E(x,'#2f6a32',291,144,4,3);
 Rr(x,'#8a5a34',12,140,26,18);Rr(x,'#a8693a',12,140,26,3);Rr(x,'#6b4428',12,156,26,2);Rr(x,'#c98a52',22,147,6,4);
 // Tür unten
 Rr(x,'#6b4428',ZDOOR-20,170,40,6);Rr(x,'#8a5a34',ZDOOR-18,166,36,4);Rr(x,'#c8604a',ZDOOR-16,160,32,6);Rr(x,'#e8604a',ZDOOR-16,160,32,1);
 return c}
const _roomBg14=roomBg;roomBg=function(s){return s==='zim'?zimBg():_roomBg14(s)};
LIGHTS.zim=[[68,32,46],[155,24,40],[150,110,110]];
const _solids14=solids;solids=function(s){if(s==='zim')return[[0,0,300,50],[0,0,6,176],[294,0,300,176],[0,170,80,176],[120,170,300,176],[8,46,56,100],[60,46,78,64],[94,46,128,56],[202,46,258,64],[222,56,236,72],[264,46,296,76],[246,140,282,160],[278,140,294,166],[12,140,38,158]];const R=_solids14(s);return R};
const _spawnFor14=spawnFor;spawnFor=function(to,from){if(to==='zim')return[ZDOOR,154];if(to==='flur'&&from==='zim')return[ZDOOR,62];return _spawnFor14(to,from)};
// Tür im Flur
const _roomExtra14=roomExtra;roomExtra=function(s,x){_roomExtra14(s,x);if(s!=='flur')return;const cx=ZDOOR;Rr(x,'#5a3820',cx-13,10,26,36);Rr(x,'#c8604a',cx-11,13,22,33);dot(x,'#a84a3a',cx-4,13,1,33);dot(x,'#a84a3a',cx+4,13,1,33);dot(x,'#f2c94c',cx+6,30,2,2);Rr(x,'#f4e3c1',cx-7,17,14,9);E(x,'#e8556a',cx-2,21,2,1.6);E(x,'#e8556a',cx+2,21,2,1.6);Pg(x,'#e8556a',[cx-4,21.5,cx+4,21.5,cx,25])};
RB.flur=null;
// Bett: schlafen
const slpOk=()=>{const p=phase();return p==='abend'||p==='nacht'};
const _objs14=objs;objs=function(s){if(s==='zim')return[{rc:[8,30,56,98],ap:[62,90],lab:'Bett',lp:[32,26],a:'bed',v:''},{rc:[94,6,128,54],ap:[111,64],lab:'Kleiderschrank',lp:[111,24],a:'wardrobe',v:''},{rc:[204,30,258,64],ap:[230,76],lab:'Schreibtisch',lp:[230,26],a:'desk',v:''},{rc:[ZDOOR-20,160,ZDOOR+20,176],ap:[ZDOOR,166],lab:'Zum Flur',lp:[ZDOOR,168],a:'enter',v:'flur'}];const O=_objs14(s);if(s==='flur')O.push({rc:[ZDOOR-13,12,ZDOOR+13,48],ap:[ZDOOR,58],lab:'Mein Zimmer',lp:[ZDOOR,32],a:'enter',v:'zim'});return O};
DLG.bed=()=>{const p=phase();if(G.slp&&Date.now()<G.slp.u)return`<h2>Bett</h2><p>Du hast gut geschlafen. Der neue Tag hat schon angefangen.</p>`;
 if(!slpOk())return`<h2>Bett</h2><p>Du bist noch nicht müde. Schlafen kannst du ab 17 Uhr, dann geht es direkt mit dem nächsten Morgen weiter.</p>`;
 return`<h2>Bett</h2><p>${p==='nacht'?'Es ist spät.':'Der Abend ist da.'} Willst du schlafen gehen? Im Spiel wird es dann sofort Morgen, bis die echte Nacht vorbei ist. Deine Tiere schlafen auch.</p><div class="btns"><button class="px grn" data-a="sleep">Schlafen</button></div>`};
DLG.desk=()=>`<h2>Schreibtisch</h2><p>Hier liegen deine Notizen zum Tierheim, eine Tasse kalter Tee und eine Postkarte von Tante Hilde: „Ich bin stolz auf dich. Und grüß mir die Tiere!“</p>`;
function nextMorning(){const d=new Date();if(d.getHours()>=6)d.setDate(d.getDate()+1);d.setHours(6,0,0,0);return d.getTime()}
H.sleep=()=>{if(!slpOk())return;closeD();const f=$('#fade');f.classList.add('on');f.style.transition='opacity .8s';setTimeout(()=>{G.slp={u:nextMorning(),a:Date.now()};G.slept=(G.slept||0)+1;save();try{hofBg()}catch(e){}Object.keys(RB).forEach(k=>{if(k!=='zim')RB[k]=null});labels();toast('Guten Morgen! Du hast tief geschlafen. Die Tiere sind schon wach und warten auf dich.');setTimeout(()=>{f.classList.remove('on');setTimeout(()=>f.style.transition='',900)},900)},800)};
const _phase14=phase;phase=function(){const e=G&&G.env||{};if(e.t&&e.t!=='auto')return _phase14();if(G&&G.slp&&Date.now()<G.slp.u)return Date.now()-G.slp.a<3600000?'morgen':'tag';return _phase14()};
const _act14=act;act=function(o){if(o.a==='bed'){openD('bed');return}if(o.a==='desk'){openD('desk');return}return _act14(o)};

/* ---------- Dorf: Fahrradständer und mehr Leben ---------- */
function bikeSide(x,a,b,col,fl){const k=fl?-1:1,wh=(cx,cy)=>{for(let t=0;t<16;t++){const an=t/16*Math.PI*2;dot(x,'#2a2a30',Math.round(cx+Math.cos(an)*4.5),Math.round(cy+Math.sin(an)*4.5))}dot(x,'#8a8f9a',cx,cy);dot(x,'#8a8f9a',cx-2,cy,5,1);dot(x,'#8a8f9a',cx,cy-2,1,5)};
 wh(a-7*k,b-5);wh(a+7*k,b-5);const ln=(x0,y0,x1,y1,c)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++)dot(x,c,Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n))};
 ln(a-7*k,b-5,a,b-5,col);ln(a,b-5,a-2*k,b-11,col);ln(a-7*k,b-5,a-2*k,b-11,col);ln(a-2*k,b-11,a+5*k,b-11,col);ln(a,b-5,a+5*k,b-11,col);ln(a+5*k,b-11,a+7*k,b-5,col);ln(a+5*k,b-11,a+4*k,b-14,'#3a3a40');dot(x,'#3a3a40',a+3*k,b-14,3,1);dot(x,'#3a2a22',a-4*k-1,b-12,4,1);dot(x,'#8a8f9a',a-2*k,b-12,1,1)}
const BRK=[402,228],LITP=[506,198];
function trashBin(x,a,b){Rr(x,'rgba(0,0,0,.18)',a-5,b,12,2);Rr(x,'#3d5a4a',a-5,b-12,10,12);Rr(x,'#4f7060',a-4,b-12,2,12);Rr(x,'#2a3f34',a+3,b-12,2,12);Rr(x,'#2a3f34',a-6,b-14,12,3);Rr(x,'#5f8070',a-6,b-14,12,1);for(let j=b-9;j<b-1;j+=3)Rr(x,'#2a3f34',a-5,j,10,1)}
function planter(x,a,b,S){Rr(x,'rgba(0,0,0,.15)',a-8,b+1,17,3);Rr(x,'#8a5a34',a-8,b-8,16,9);Rr(x,'#a8693a',a-8,b-8,16,2);Rr(x,'#6b4428',a-8,b,16,1);dot(x,'#6b4428',a-3,b-6,1,6);dot(x,'#6b4428',a+3,b-6,1,6);if(S==='wi'){E(x,'#2f6234',a,b-11,7,4);dot(x,'#ffffff',a-6,b-14,12,2)}else{E(x,'#3d7a38',a,b-11,8,5);E(x,'#5a9a44',a-2,b-13,3,2);(S==='he'?[['#d96a1e',-4,-13],['#e8822e',2,-14],['#f2c94c',5,-10]]:[['#e8556a',-4,-13],['#f2c94c',1,-15],['#f4f0e9',5,-11],['#c9a6d8',-6,-9]]).forEach(([c,u,v])=>dot(x,c,a+u,b+v,2,2))}}
function mktGround(x){const S=season(),X0=566,Y0=178,W=246,H=76;Rr(x,'#8a7a62',X0-2,Y0-2,W+4,H+4);for(let j=Y0;j<Y0+H;j+=8)for(let i=X0+((j-Y0)/8%2)*8;i<X0+W;i+=16){Rr(x,'#d8c8a4',i,j,8,8);Rr(x,'#c4b08a',i+8<X0+W?i+8:i,j,Math.min(8,X0+W-i-8),8)}for(let i=X0;i<X0+W;i+=4){dot(x,'#a8977c',i,Y0-2,2,2);dot(x,'#a8977c',i,Y0+H,2,2)}
 // Wimpelkette zwischen zwei Masten
 [X0+4,X0+W-4].forEach(a=>{Rr(x,'#5a3820',a-1,Y0-34,3,34);E(x,'#c8a64a',a+.5,Y0-35,2.5,2.5)});for(let i=0;i<=24;i++){const t=i/24,a=X0+4+t*(W-8),b=Y0-31+Math.sin(t*Math.PI)*10;dot(x,'#5a3820',Math.round(a),Math.round(b));if(i%2===0&&i<24)Pg(x,['#c8462c','#f2c94c','#4f7fc0','#5f8a3a','#e8556a'][(i/2)%5],[a,b,a+8,b+(Math.sin((t+.04)*Math.PI)-Math.sin(t*Math.PI))*10,a+4,b+7])}
 // Schild
 Rr(x,'#5a3820',X0+W/2-28,Y0-50,56,12);Rr(x,'#f4e3c1',X0+W/2-26,Y0-48,52,8);ptxt(x,'WOCHENMARKT',X0+W/2-22,Y0-47,'#5a3820');Rr(x,'#5a3820',X0+W/2-1,Y0-38,2,6);
 stallD(x,770,238,2,S);
 // Kisten und Körbe vor den Ständen
 [[580,250],[648,252],[728,250],[800,252]].forEach(([u,v],i)=>{Rr(x,'rgba(0,0,0,.15)',u-6,v+1,13,2);Rr(x,'#a8693a',u-6,v-7,12,8);Rr(x,'#8a5a34',u-6,v-4,12,1);Rr(x,'#c98a52',u-6,v-7,12,1);if(S!=='wi')for(let q=0;q<3;q++)E(x,[['#c8462c','#e07a2e','#5f8a3a','#f2c94c'][i]][0],u-3+q*3,v-8,1.6,1.4)})}
function dogStatue(x,a,b,S){Rr(x,'rgba(0,0,0,.2)',a-14,b+1,30,4);Rr(x,'#8a8f9a',a-13,b-14,26,15);Rr(x,'#a8adb6',a-13,b-14,26,2);Rr(x,'#6e737e',a-13,b,26,1);Rr(x,'#7a7f8a',a-15,b-17,30,4);Rr(x,'#b8bec8',a-15,b-17,30,1);Rr(x,'#c8a64a',a-7,b-10,14,5);ptxt(x,'BELLO',a-9,b-10,'#5a4a20');
 const C='#8a6a3a',D='#5e4626',L='#b8925a';E(x,C,a+1,b-25,7,5);Rr(x,C,a-5,b-26,3,9);Rr(x,C,a+5,b-26,3,9);E(x,C,a-6,b-33,4,6);Rr(x,C,a-8,b-36,6,8);E(x,C,a-6,b-40,5,4);Pg(x,D,[a-10,b-42,a-7,b-46,a-6,b-40]);Pg(x,D,[a-3,b-42,a-4,b-46,a-1,b-40]);E(x,D,a-10,b-38,2,1.5);dot(x,'#2a1d15',a-7,b-41,1,1);Rr(x,C,a+7,b-31,2,6);dot(x,L,a-8,b-42,2,1);dot(x,L,a-1,b-28,6,1);dot(x,L,a-6,b-35,1,4);Rr(x,'#c8462c',a-9,b-35,6,1);if(S==='wi'){Rr(x,'#ffffff',a-15,b-18,30,2);dot(x,'#ffffff',a-9,b-45,5,2);dot(x,'#ffffff',a-2,b-31,8,1)}if(S==='fr'||S==='so')[[-17,0],[17,0]].forEach(([u])=>{E(x,'#3d7a38',a+u,b-2,4,3);dot(x,'#e8556a',a+u-1,b-5,2,2);dot(x,'#f2c94c',a+u+1,b-3,2,2)})}
function ortExtra(x){const S=season(),[bx,by]=BRK;
 // Fahrradständer mit drei Rädern
 Rr(x,'rgba(0,0,0,.15)',bx-4,by+14,72,3);for(let i=0;i<5;i++){const a=bx+i*15;x.strokeStyle='#5a5f6a';x.lineWidth=2;x.beginPath();x.moveTo(a,by+14);x.lineTo(a,by+4);x.quadraticCurveTo(a+5,by-2,a+10,by+4);x.lineTo(a+10,by+14);x.stroke();dot(x,'#b8bec8',a,by+4,1,6)}
 [['#c8462c',0],['#3f6aa8',1],['#5f8a3a',3]].forEach(([c,i])=>bikeSide(x,bx+5+i*15,by+15,c,i%2));Pg(x,'#c98a52',[bx+48,by+2,bx+56,by+2,bx+55,by+7,bx+49,by+7]);
 if(S==='wi')for(let i=0;i<5;i++)dot(x,'#ffffff',bx+i*15+1,by+1,9,1);
 // Litfaßsäule
 const[lx,ly]=LITP;Rr(x,'rgba(0,0,0,.18)',lx-11,ly+2,22,4);Rr(x,'#5a5f6a',lx-10,ly-40,20,42);Rr(x,'#f2e4c4',lx-9,ly-36,18,34);Rr(x,'#c8462c',lx-9,ly-34,10,14);Rr(x,'#f2c94c',lx-1,ly-30,9,10);Rr(x,'#4f7fc0',lx-9,ly-18,18,8);ptxt(x,'FEST',lx-7,ly-17,'#f4f0e9');Rr(x,'#3a3f4a',lx-12,ly-44,24,5);Pg(x,'#3a3f4a',[lx-8,ly-44,lx+8,ly-44,lx,ly-50]);dot(x,'#8a8f9a',lx-10,ly-40,1,42);if(S==='wi')Rr(x,'#ffffff',lx-12,ly-46,24,2);
 // Bänke am Brunnen: Mülleimer und Blumenkübel
 trashBin(x,280,254);planter(x,212,254,S);planter(x,348,254,S);
 // Denkmal
 dogStatue(x,96,256,S);
 // Briefkasten an der Bäckerei
 Rr(x,'#2a2a30',398,146,2,10);Rr(x,'#f2c94c',393,136,12,11);Rr(x,'#d8a82c',393,144,12,3);Rr(x,'#2a2a30',396,139,6,1);E(x,'#2a2a30',399,142,1.5,1.2);
 // Kreidebild am Boden
 if(S!=='wi'){x.strokeStyle='rgba(244,240,233,.7)';x.lineWidth=1;x.beginPath();x.arc(470,270,5,0,7);x.stroke();for(let i=0;i<4;i++){Rr(x,'rgba(244,240,233,.7)',484+i*9,264,8,1);Rr(x,'rgba(244,240,233,.7)',484+i*9,272,8,1);Rr(x,'rgba(244,240,233,.7)',484+i*9,264,1,9)}}}
const _ortBg14=ortBg;ortBg=function(){const c=_ortBg14();ortExtra(c.getContext('2d'));return c};RB.ort=null;
const _solids14b=solids;solids=function(s){const R=_solids14b(s);if(s==='ort')R.push([BRK[0]-4,BRK[1]-2,BRK[0]+66,BRK[1]+16],[LITP[0]-10,LITP[1]-14,LITP[0]+10,LITP[1]+2],[274,244,286,256],[204,246,220,256],[340,246,356,256],[82,238,112,258],[392,136,406,150],[738,222,802,240]);return R};
// Radfahrer, der ab und zu vorbeifährt
const RIDERS=[{c:'#c8462c',lk:{hair:'#c8862c',skin:'#f0c8a0',shirt:'#4f7fc0',pants:'#3a3a50'}},{c:'#5f8a3a',lk:{hair:'#2a1d15',skin:'#a87a5a',shirt:'#e8b13a',pants:'#4a4a4a',fem:1}},{c:'#3f6aa8',lk:{hair:'#d9d9d9',skin:'#e8b890',shirt:'#7a5aa0',pants:'#3a3a50',old:1}}];
const RD={i:-1,x:0,dy:0,sp:125,t:0,ph:0,w:0};
function rdPeople(){const L=[];if(typeof P!=='undefined')L.push(P);try{ONP2.forEach(n=>L.push(n))}catch(e){}try{LW.forEach(n=>L.push(n))}catch(e){}return L}
const _ml14=moreList;moreList=function(list){_ml14(list);if(scene!=='ort'||isNight())return;const nowMs=performance.now(),now=nowMs/1000,dt=Math.min(.1,(nowMs-(RD.t||nowMs))/1000);RD.t=nowMs;
 if(RD.i<0){RD.w-=dt;if(RD.w>0)return;RD.i=(RD.n=(RD.n||0)+1)%RIDERS.length;const dir=RD.i%2?-1:1;RD.d=dir;RD.x=dir>0?-30:850;RD.dy=0;RD.sp=125;RD.ph=0}
 const R=RIDERS[RD.i],dir=RD.d,base=dir>0?(HDON()?270:268):(HDON()?281:252);
 /* Ausweichen: Leute vor dem Rad (bis 46 px) in der Spur */
 let want=0,brake=0;rdPeople().forEach(q=>{const ax=(q.x-RD.x)*dir;if(ax<-6||ax>46)return;const dyy=q.y-(base+RD.dy);if(Math.abs(dyy)<11){want=dyy>0?-14:14;if(ax<20&&Math.abs(dyy)<6)brake=1}});
 RD.dy+=Math.max(-40*dt,Math.min(40*dt,want-RD.dy));if(!want&&Math.abs(RD.dy)>.5)RD.dy-=Math.sign(RD.dy)*20*dt;
 const tgt=brake?25:125;RD.sp+=(tgt-RD.sp)*Math.min(1,dt*4);RD.x+=dir*RD.sp*dt;RD.ph+=RD.sp*dt*.12;
 if(RD.x<-40||RD.x>880){RD.i=-1;RD.w=14+Math.random()*16;return}
 const xx=RD.x,yy=Math.round(base+RD.dy),ph=RD.ph;
 list.push({y:yy,f:()=>{if(HDON()&&typeof rideHD==='function'){rideHD(X,Math.round(xx),yy,dir<0?'l':'r',human(R.lk,0,dir<0?'l':'r'),R.lk.pants,R.c,ph,1,27,R.lk.dress||R.lk.shirt);return}bikeSide(X,Math.round(xx),yy,R.c,dir<0);X.drawImage(dir<0?flipC(human(R.lk,0)):human(R.lk,0),Math.round(xx-9),yy-30)}})};

/* ---------- Fahrrad-Aufgabe ---------- */
const BQ={id:'rad',w:'brandt',t:'Das alte Hollandrad',ask:'„In meinem Schuppen steht mein altes Hollandrad. Damit bin ich jeden Sonntag zum See gefahren. Heute schaffe ich das nicht mehr, aber es ist zu schade zum Verrosten. Wenn du es wieder flott machst, gehört es dir. Herr Okafor kennt sich mit so etwas aus.“',
 st:[{k:'go',w:'okafor',h:'Frag Herrn Okafor, ob er das Rad reparieren kann.',s:'„Ein Hollandrad? Klar, ich habe früher in einer Werkstatt gejobbt. Ich brauche einen neuen Schlauch und Kettenöl. Gärtner Jonas hat so etwas für seine Schubkarren.“'},
 {k:'buy',w:'jonas',c:40,b:'Schlauch und Kettenöl kaufen',h:'Kauf Schlauch und Kettenöl bei Gärtner Jonas.',s:'„Für Herrn Brandts Rad? Dann nimm die Drahtbürste noch mit, da sitzt bestimmt Rost dran. Geschenkt.“'},
 {k:'find',sc:'ort',p:[436,256],h:'Herr Brandt hat die Klingel einmal am Fahrradständer verloren. Schau dort nach.',f:'Unter dem Fahrradständer liegt eine alte Messingklingel. Sie klingelt noch! Jetzt hast du alles für Herrn Okafor.'},
 {k:'go',w:'okafor',h:'Bring Herrn Okafor die Teile.',s:'„Alles da. Gib mir eine Stunde, dann glänzt das Rad wie neu.“'},
 {k:'wait',m:60,h:'Herr Okafor repariert das Fahrrad.',f:'Herr Okafor winkt: Das Fahrrad ist fertig!'},
 {k:'go',w:'okafor',h:'Hol das Fahrrad bei Herrn Okafor ab.',s:'„Probefahrt gemacht, es läuft wie geschmiert. Fahr es Herrn Brandt vor, er soll es noch einmal sehen.“'},
 {k:'go',w:'brandt',h:'Zeig Herrn Brandt sein Fahrrad.',s:'„Ach, wie früher! Das Klingeln habe ich vermisst. Es gehört jetzt dir. Fahr vorsichtig, und grüß den See von mir.“'}],rew:{bike:1,ans:12,taler:20},
 post:{h:24,from:'Herr Brandt',sub:'Klingeling',txt:'Hallo {P}, heute bist du mit meinem alten Rad am Brunnen vorbeigeflitzt. Ich habe mich gefreut wie lange nicht. Anbei etwas für die Tiere.',rew:{herz:15}}};
Object.defineProperty(BQ,'req',{get(){const d=vqS().d;return d.brille&&Object.keys(d).length>=4?'brille':'__nie'}});
VQ.push(BQ);VQI.rad=BQ;
const _vqRew14=vqRew;vqRew=function(r){const t=_vqRew14(r);if(r&&r.bike){G.bike=1;setTimeout(()=>{bkBtn();toast('Du hast jetzt ein Fahrrad! Unten rechts kannst du auf- und absteigen.')},600);return(t?t+', ':'')+'ein Fahrrad'}return t};

/* ---------- Fahrrad fahren ---------- */
const BKOUT=['hof','ort','werk','strand','stadt'];
const RIDE=()=>!!(G&&G.bike&&G.ride&&BKOUT.includes(scene));
const _upd14=updPlayer;updPlayer=function(dt){return _upd14(RIDE()?dt*1.9:dt)};
const _drawP14=drawP;drawP=function(){if(!RIDE())return _drawP14();const d=P.dir,x0=Math.round(P.x),y0=Math.round(P.y),f=P.mv?Math.floor(P.fr*10)%2:0;
 X.fillStyle='rgba(0,0,0,.2)';X.fillRect(x0-10,y0-1,20,2);const s=playerS(G.pl||DEFPL,d,0),top=(dx,dy)=>X.drawImage(s,0,0,18,18,x0-8+dx,y0-28+dy,18,18);
 if(d==='l'||d==='r'){const k=d==='l'?-1:1;bikeSide(X,x0,y0+1,'#3d6a4a',d==='l');top(-2*k,1);Rr(X,'#3a3a50',x0-2*k-1,y0-10,3,3);Rr(X,'#3a3a50',x0-1+(f?1:-1)*k,y0-8,2,4);dot(X,'#3a2a22',x0-1+(f?1:-1)*k,y0-4,3,1)}
 else{const back=d==='u';if(back){top(0,0)}Rr(X,'#2a2a30',x0-1,y0-9,3,9);dot(X,'#8a8f9a',x0,y0-7,1,5);Rr(X,'#3d6a4a',x0-1,y0-13,3,5);Rr(X,'#3a3a40',x0-7,y0-14,14,2);dot(X,'#2a2a30',x0-8,y0-14,2,2);dot(X,'#2a2a30',x0+6,y0-14,2,2);if(!back){top(0,0);dot(X,'#f2c94c',x0,y0-12,1,1)}Rr(X,'#3a3a50',x0-4,y0-10,2,5);Rr(X,'#3a3a50',x0+2,y0-10,2,5)}};
function bkBtn(){const z=$('#zm');if(!z)return;let b=$('#bkb');if(!b){b=document.createElement('button');b.id='bkb';b.className='px alt sm';b.dataset.a='ride';b.setAttribute('aria-label','Fahrrad');z.insertBefore(b,z.firstChild)}const on=G.bike&&BKOUT.includes(scene);b.hidden=!on;b.style.display=on?'':'none';b.textContent=G.ride?'Absteigen':'Rad';b.classList.toggle('grn',!!G.ride);b.classList.toggle('alt',!G.ride)}
H.ride=()=>{if(!G.bike)return;G.ride=G.ride?0:1;save();bkBtn();toast(G.ride?'Los geht’s! Mit dem Rad bist du fast doppelt so schnell.':'Du schiebst das Rad neben dir her.')};
const _zm14=zmBar;zmBar=function(){_zm14();bkBtn()};
const _enter14=enter;enter=function(to,pos){const r=_enter14(to,pos);setTimeout(bkBtn,260);return r};
(()=>{const st=document.createElement('style');st.textContent='#bkb{min-width:52px!important;font-size:12px!important}';document.head.appendChild(st)})();
setTimeout(bkBtn,400);
