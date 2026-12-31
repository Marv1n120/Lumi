/* ===== Etappe 5: Tierheim ausbauen (Anbauten links, rechts, hinten), neue Räume, Meerschweinchen und Schildkröten ===== */

/* ---------- Anbauten ---------- */
const EXT={
 l:{n:'Westflügel',s:'Kleintierhaus',p:450,lv:3,d:'Ein Anbau links am Haus mit einem hellen Kleintierzimmer. Dort können Meerschweinchen und Schildkröten einziehen, jeweils mit eigenem Gehege drinnen und einem Freilauf draußen.'},
 r:{n:'Ostflügel',s:'Tierstube',p:700,lv:4,d:'Ein Anbau rechts mit einer großen, gemütlichen Tierstube. Das sind 3 Plätze mehr für Katzen und 3 mehr für Hunde. Ein Teil der Katzen und Hunde wohnt dann dort.'},
 b:{n:'Wintergarten',s:'Glashaus hinterm Haus',p:550,lv:4,d:'Ein Glashaus hinten am Haus, hell, warm und voller Pflanzen. Die Tiere dösen dort gern: Jeden Tag wächst das Vertrauen aller Tiere ein bisschen. Im Winter schlafen hier die Schildkröten.'}};
function extS(){if(!G.ext)G.ext={l:0,r:0,b:0};return G.ext}
const XW={l:[116,166],r:[314,364]};
function extLay(){const XE=extS();PLOT.cg[2]=XE.l?94:140;AREA.cg[2]=XE.l?104:150;PLOT.dr[0]=XE.r?366:320;PLOT.dr[2]=XE.r?94:140;AREA.dr[0]=XE.r?378:332}
extLay();

/* Anbau zeichnen: Dach mit Ziegelreihen, Fachwerk, Fenster, Schatten. Die Seite am Haus ist bündig. */
function wingDraw(x,side,lab){const[X0,X1]=XW[side],W=X1-X0,RT=38,RB=74,WB=122,inL=side==='r',S=season(),wi=S==='wi';
 // Schlagschatten am Boden
 x.fillStyle='rgba(20,36,16,.26)';x.fillRect(X0-2,WB,W+4,4);x.fillStyle='rgba(20,36,16,.13)';x.fillRect(X0-4,WB+4,W+8,3);
 // Wand mit Putz
 hdPut(x,X0,RB,W,WB-RB,(a,b)=>{const v=hdNoise(a/6,b/5,13)*.7+hdNoise(a/2,b/2,6)*.3;return v>.8?[248,238,212]:v<.36?[226,210,176]:[240,228,198]});
 // Fachwerk
 const bm=(a,b,w,h)=>Rr(x,'#6e4022',a,b,w,h);bm(X0,RB,W,3);bm(X0,WB-5,W,3);bm(X0,RB,3,WB-RB);bm(X1-3,RB,3,WB-RB);
 const mid=Math.round(X0+W/2);bm(mid-1,RB,3,WB-RB);
 x.strokeStyle='#6e4022';x.lineWidth=2;x.beginPath();x.moveTo(X0+3,RB+3);x.lineTo(mid-1,WB-6);x.moveTo(X1-3,RB+3);x.lineTo(mid+2,WB-6);x.stroke();
 hdPut(x,X0,RB,W,WB-RB,(a,b,d,o)=>d[o]===110&&d[o+1]===64&&d[o+2]===34?(hdH(a,b>>1,3)<.18?[88,48,24]:hdH(a>>1,b,5)<.08?[132,84,48]:null):null);
 // Fenster mit Blumenkasten (auf der äußeren Hälfte)
 const wx=inL?mid+6:X0+7;Rr(x,'#f4f0e9',wx-2,RB+9,20,22);Rr(x,'#5a90b8',wx,RB+11,16,18);Rr(x,'#8fc8e8',wx,RB+11,16,7);Rr(x,'#f4f0e9',wx+7,RB+11,2,18);Rr(x,'#f4f0e9',wx,RB+19,16,2);dot(x,'#ffffff',wx+2,RB+13,2,3);
 if(isNight()){x.globalAlpha=.75;Rr(x,'#ffd98a',wx,RB+11,16,18);x.globalAlpha=1;Rr(x,'#f4f0e9',wx+7,RB+11,2,18)}
 Rr(x,'#8a5a34',wx-3,RB+31,22,4);Rr(x,'#a8693a',wx-3,RB+31,22,1);if(!wi)[[0,'#e8556a'],[5,'#f2c94c'],[10,'#f4f0e9'],[15,'#c9a6d8']].forEach(([a,c])=>{E(x,'#3d8445',wx+a+1,RB+30,3,2);dot(x,c,wx+a,RB+28,2,2)});else Rr(x,'#f4f8fb',wx-3,RB+30,22,1);
 // Schild am Anbau (auf der Hausseite)
 const sx=inL?X0+5:mid+4,tw=lab.length*4+4;Rr(x,'#5a3820',sx,RB+12,tw+2,9);Rr(x,'#f4e3c1',sx+1,RB+13,tw,7);ptxt(x,lab,sx+3,RB+14,'#3a2a1c');
 // Sockel
 Rr(x,'#8a8070',X0-1,WB-3,W+2,4);for(let i=X0;i<X1;i+=7)dot(x,'#6e6658',i,WB-3,1,4);dot(x,'#a89e8c',X0-1,WB-3,W+2,1);
 // Dach: Walmdach, an der Hausseite höher; Ziegelreihen wie beim Haupthaus
 const RH=RB-RT;for(let i=0;i<RH;i++){const ins=Math.round((RH-i)/RH*12),a=inL?X0-4:X0-4+ins,b=inL?X1+4-ins:X1+4;Rr(x,'#b5483a',a,RT+i,b-a,1);
  const row=Math.floor(i/6),m=i%6;for(let k=a+((row%2)?4:0);k<b-7;k+=8){if(m===4)dot(x,'#8f3528',k+1,RT+i,6,1);if(m===1)dot(x,'#e07a60',k+2,RT+i,3,1);if(m===0)dot(x,'#a63e30',k,RT+i,1,1)}}
 // Kante oben (First) und seitlicher Grat für Tiefe
 const ta=inL?X0-4+0:X0-4+12,tb=inL?X1+4-12:X1+4;Rr(x,'#8f3528',ta,RT-2,tb-ta,2);dot(x,'#e07a60',ta,RT-2,tb-ta,1);
 x.strokeStyle='#8f3528';x.lineWidth=1.4;x.beginPath();if(inL){x.moveTo(X1+4-12,RT);x.lineTo(X1+4,RB)}else{x.moveTo(X0-4+12,RT);x.lineTo(X0-4,RB)}x.stroke();
 // Schattenseite der Dachfläche zur Außenseite
 x.globalAlpha=.16;x.fillStyle='#3a1008';x.beginPath();if(inL){x.moveTo(X1+4-12,RT);x.lineTo(X1+4,RB);x.lineTo(X1-8,RB);x.lineTo(X1-16,RT)}else{x.moveTo(X0-4+12,RT);x.lineTo(X0-4,RB);x.lineTo(X0+8,RB);x.lineTo(X0+16,RT)}x.fill();x.globalAlpha=1;
 Rr(x,'rgba(60,20,10,.35)',X0-4,RB,W+8,3);Rr(x,'rgba(60,20,10,.16)',X0,RB+3,W,2);
 // Dachfenster
 const dx=Math.round(X0+W/2-6);Rr(x,'#8f3528',dx-1,RT+8,14,13);Pg(x,'#a63e30',[dx-3,RT+9,dx+15,RT+9,dx+6,RT+2]);Rr(x,'#f4f0e9',dx+1,RT+11,10,9);Rr(x,'#5a90b8',dx+2,RT+12,8,7);Rr(x,'#f4f0e9',dx+5,RT+12,2,7);if(isNight()){x.globalAlpha=.7;Rr(x,'#ffd98a',dx+2,RT+12,8,7);x.globalAlpha=1}
 if(wi){for(let i=0;i<RH;i+=2){const ins=Math.round((RH-i)/RH*12),a=inL?X0-4:X0-4+ins,b=inL?X1+4-ins:X1+4;if(i<4||i%6===0)Rr(x,'#f4f8fc',a+1,RT+i,b-a-2,1)}Pg(x,'#ffffff',[dx-3,RT+9,dx+15,RT+9,dx+6,RT+2])}
 // Regenrinne
 Rr(x,'#8a8f9a',X0-4,RB-1,W+8,2);dot(x,'#c8ced8',X0-4,RB-1,W+8,1);const fr=inL?X1+1:X0-3;Rr(x,'#7a7f8a',fr,RB,3,WB-RB-3);dot(x,'#b8bec8',fr,RB,1,WB-RB-3)}

/* Wintergarten: Glasdach, das hinter dem Haupthaus hervorschaut */
function wgDraw(x){const X0=188,X1=272,T=1,B=20,wi=season()==='wi';
 Rr(x,'rgba(20,36,16,.22)',X0-2,B-1,X1-X0+4,3);
 for(let j=T;j<B;j++){const ins=Math.round((B-j)/(B-T)*10);Rr(x,'#8cc0d8',X0+ins-10+10,j,X1-X0-2*(ins-10+10)+0,1)}
 hdPut(x,X0,T,X1-X0,B-T,(a,b,d,o)=>{if(!d[o+3])return null;const v=((a-X0)+(b-T)*1.4)%22;return v<3?[220,240,250]:v<5?[180,214,232]:b<T+5?[150,196,220]:[126,176,204]});
 x.strokeStyle='#f4f0e9';x.lineWidth=1;for(let i=X0+12;i<X1-10;i+=12){x.beginPath();x.moveTo(i,T+1);x.lineTo(i+(i<(X0+X1)/2?-4:4),B);x.stroke()}
 Rr(x,'#f4f0e9',X0+8,T,X1-X0-16,2);Rr(x,'#d8d2c6',X0+8,T+2,X1-X0-16,1);Rr(x,'#f4f0e9',X0,B-2,X1-X0,2);
 if(wi)for(let i=X0+10;i<X1-10;i+=3)dot(x,'#ffffff',i,T+2+((i*7)%3),3,2);
 if(isNight()){x.globalAlpha=.5;Rr(x,'#ffd98a',X0+10,T+4,X1-X0-20,B-T-7);x.globalAlpha=1}
 // Grün hinter dem Glas
 [[X0+18,B-6],[X0+46,B-5],[X1-30,B-6]].forEach(([a,b])=>{x.globalAlpha=.55;E(x,'#3d8445',a,b,6,3);E(x,'#5aa84a',a-2,b-1,3,2);x.globalAlpha=1})}

/* Bauschild im Hof und Anbauten antippen */
function extSign(x){const X=330,Y=160;Rr(x,'rgba(0,0,0,.2)',X-6,Y+1,14,3);Rr(x,'#5a3820',X,Y-12,2,13);Rr(x,'#5a3820',X-11,Y-22,24,11);Rr(x,'#f4e3c1',X-10,Y-21,22,9);ptxt(x,'AUSBAU',X-9,Y-19,'#3a2a1c');Rr(x,'#c8462c',X+8,Y-25,4,3)}
const extAll=()=>{const XE=extS();return XE.l&&XE.r&&XE.b};

const _hofBgX=hofBg;hofBg=function(){extLay();const c=_hofBgX.apply(this,arguments);const x=(c||HB).getContext('2d'),XE=extS();if(XE.l)wingDraw(x,'l','KLEINTIERE');if(XE.r)wingDraw(x,'r','TIERSTUBE');if(XE.b)wgDraw(x);if(!extAll()&&lv(G.ans)>=3)extSign(x);if(G.built.gpo)gpoDraw(x);return c};
const _solidsX=solids;solids=function(s){if(XSC.includes(s))return xSolids(s);const R=_solidsX(s);if(s==='hof'){const XE=extS();if(XE.l)R.push([XW.l[0]-2,40,XW.l[1],124]);if(XE.r)R.push([XW.r[0],40,XW.r[1]+2,124]);if(!extAll()&&lv(G.ans)>=3)R.push([326,154,334,162]);if(G.built.gpo)R.push([GPO[0]-2,GPO[1]-2,GPO[0]+GPO[2]+2,GPO[1]+GPO[3]+2])}
 if(s==='flur'){const XE=extS();if(XE.l)for(let i=R.length-1;i>=0;i--){const r=R[i];if(r[0]===0&&r[2]===8&&r[3]===176){R.splice(i,1);R.push([0,0,8,84],[0,124,8,176])}}if(XE.r)for(let i=R.length-1;i>=0;i--){const r=R[i];if(r[0]===392&&r[2]===400&&r[3]===176){R.splice(i,1);R.push([392,0,400,84],[392,124,400,176])}}}
 return R};
const _objsX=objs;objs=function(s){let O=_objsX(s);const XE=extS();
 if(XSC.includes(s))O=O.filter(o=>!(o.a==='enter'&&o.v==='flur')&&o.a!=='room');
 if(s==='hof'){if(!extAll()&&lv(G.ans)>=3)O.push({rc:[318,136,342,162],ap:[330,170],lab:'Ausbau',lp:[330,132],a:'ext',v:''});
  if(XE.l)O.push({rc:[XW.l[0],42,XW.l[1],122],ap:[140,136],lab:'Kleintierhaus',lp:[141,36],a:'extinfo',v:'l'});
  if(XE.r)O.push({rc:[XW.r[0],42,XW.r[1],122],ap:[340,136],lab:'Tierstube',lp:[339,36],a:'extinfo',v:'r'});
  if(XE.l&&!G.built.gpo&&G.built.gp)O.push({rc:[GPO[0],GPO[1],GPO[0]+GPO[2],GPO[1]+GPO[3]],ap:[GPO[0]+GPO[2]/2,GPO[1]-6],lab:'Bauplatz Freilauf',lp:[GPO[0]+GPO[2]/2,GPO[1]-4],a:'xbld',v:'gpo'});
  if(G.built.gpo)O.push({rc:[GPO[0],GPO[1],GPO[0]+GPO[2],GPO[1]+GPO[3]],ap:[GPO[0]+GPO[2]/2,GPO[1]-6],lab:`Meerschweinchen-Freilauf`,lp:[GPO[0]+GPO[2]/2,GPO[1]-4],a:'room',v:'gp'})}
 if(s==='flur'){if(XE.l)O.push({rc:[0,84,10,124],ap:[16,104],lab:'Kleintierzimmer',lp:[30,78],a:'enter',v:'klein'});if(XE.r)O.push({rc:[390,84,400,124],ap:[384,104],lab:'Tierstube',lp:[370,78],a:'enter',v:'ost'});if(XE.b)O.push({rc:[220,12,246,48],ap:[233,58],lab:'Wintergarten',lp:[233,8],a:'enter',v:'wg'})}
 if(s==='klein'){O.push({rc:[342,84,352,124],ap:[334,104],lab:'Zum Flur',lp:[322,78],a:'enter',v:'flur'});
  O.push({rc:[GPI[0],GPI[1],GPI[2],GPI[3]],ap:[86,GPI[3]+8],lab:G.built.gp?`Meerschweinchen ${resid('gp').length}/${G.cap.gp}`:'Bauplatz Meerschweinchen',lp:[86,GPI[1]-4],a:G.built.gp?'room':'build',v:'gp'});
  O.push({rc:[TUI[0],TUI[1],TUI[2],TUI[3]],ap:[266,TUI[3]+10],lab:G.built.tur?`Schildkröten ${resid('tur').length}/${G.cap.tur}`:'Bauplatz Schildkröten',lp:[266,TUI[1]-4],a:G.built.tur?'room':'build',v:'tur'})}
 if(s==='ost')O.push({rc:[0,84,10,124],ap:[16,104],lab:'Zum Flur',lp:[30,78],a:'enter',v:'flur'},{rc:[150,52,206,74],ap:[178,82],lab:'Kamin',lp:[178,46],a:'xfire',v:''});
 if(s==='wg'){O.push({rc:[140,166,180,176],ap:[160,162],lab:'Zum Flur',lp:[160,152],a:'enter',v:'flur'});if(G.built.tur)O.push({rc:[232,120,300,150],ap:[266,158],lab:season()==='wi'?'Winterquartier':'Winterkisten',lp:[266,116],a:'xwq',v:''})}
 if(s==='wiese'&&XE.l&&G.built.tur)O.push({rc:[TUO[0],TUO[1],TUO[0]+TUO[2],TUO[1]+TUO[3]],ap:[TUO[0]+TUO[2]/2,TUO[1]+TUO[3]+8],lab:G.built.tuo?'Schildkröten-Garten':'Bauplatz Schildkröten-Garten',lp:[TUO[0]+TUO[2]/2,TUO[1]-4],a:G.built.tuo?'room':'xbld',v:G.built.tuo?'tur':'tuo'});
 return O};

/* Bauen */
DLG.ext=()=>{const XE=extS(),L=lv(G.ans);return`<h2>Tierheim ausbauen</h2><p class="mut">Das Haus wächst nach links, nach rechts und nach hinten. Jeder Anbau ist von außen zu sehen und hat einen eigenen Raum, den du vom Flur aus erreichst.</p>
<div class="alist">${Object.keys(EXT).map(k=>{const X=EXT[k];return`<div class="arow" style="display:block"><b>${X.n}: ${X.s}</b><br><span class="mut">${X.d}</span><br>${XE[k]?'<span class="r-g">Gebaut</span>':L<X.lv?`<span class="mut">Ab Stufe ${X.lv}.</span>`:`<button class="px grn" data-a="xbuild" data-v="${k}"${G.taler<X.p?' disabled':''}>Bauen <small>${X.p} Taler</small></button>`}</div>`}).join('')}</div>${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}`};
DLG.extinfo=k=>{const X=EXT[k];if(!X)return'';return`<h2>${X.n}: ${X.s}</h2><p>${X.d}</p><p class="mut">Hinein geht es durch den Flur: ${k==='l'?'die Tür links':k==='r'?'die Tür rechts':'die Glastür hinten'}.</p>`};
H.ext=()=>openD('ext');H.extinfo=k=>openD('extinfo',k);
H.xbuild=k=>{const X=EXT[k],XE=extS();if(!X||XE[k]||G.taler<X.p||lv(G.ans)<X.lv)return;G.taler-=X.p;XE[k]=1;if(k==='r'){G.cap.cat=(G.cap.cat||0)+3;G.cap.dog=(G.cap.dog||0)+3}
 extLay();delete GR.hof;delete GR.flur;RB.flur=null;hofBg();roomBg('flur');save();hud();labels();if(typeof sfxCoin==='function')sfxCoin();
 for(let i=0;i<14;i++)FX.push({k:'h',x:(k==='l'?140:k==='r'?340:240)+(Math.random()*40-20),y:60+Math.random()*30,vy:-18,t:-i*.06,d:.9,sc:1});
 D.msg=`${X.n} ist fertig! ${k==='l'?'Im Kleintierzimmer kannst du jetzt Gehege für Meerschweinchen und Schildkröten bauen.':k==='r'?'Katzen und Hunde haben jetzt je 3 Plätze mehr.':'Ab heute dösen die Tiere im Wintergarten.'}`;renderD();
 setTimeout(()=>letter({k:'letter',from:'Handwerker Jonas',sub:`Der ${X.n} steht`,txt:`Hallo!\n\nDer ${X.n} ist fertig, und ich muss sagen: Der sieht aus, als hätte er schon immer da gestanden. Deine Tante hätte sich gefreut. Sie hat früher oft gesagt, dass das Haus irgendwann zu klein wird.\n\nViel Freude damit!\nJonas`}),1500)};


/* ---------- Neue Räume ---------- */
const XSC=['klein','ost','wg'];
MAPS2.klein={w:352,h:176,n:'Kleintierzimmer'};MAPS2.ost={w:352,h:176,n:'Tierstube'};MAPS2.wg={w:320,h:176,n:'Wintergarten'};
LIGHTS.klein=[[86,30,60],[266,40,60],[176,120,80]];LIGHTS.ost=[[178,60,70],[60,90,60],[300,90,60]];LIGHTS.wg=[[80,90,70],[240,90,70],[160,40,60]];
DSC.push(...XSC);
const GPI=[22,60,152,146],TUI=[206,58,328,104],GPO=[112,158,80,34],TUO=[410,54,84,62];
AREA.gp=[34,74,140,136];AREA.gpo=[120,166,186,186];AREA.tur=[216,72,318,96];AREA.tuo=[418,66,486,108];AREA.turw=[240,126,296,142];AREA.ost=[24,82,330,152];

function xSolids(s){const m=MAPS2[s],R=[[0,0,m.w,50],[0,170,m.w,176]];
 if(s==='klein'){R.push([0,0,8,176],[344,0,352,84],[344,124,352,176]);R.push([GPI[0],GPI[1]+6,GPI[2],GPI[3]]);if(G.built.tur)R.push([TUI[0],TUI[1]+8,TUI[2],TUI[3]])}
 if(s==='ost'){R.push([0,0,8,84],[0,124,8,176],[344,0,352,176],[150,48,206,70],[24,52,70,70],[284,52,332,70],[12,150,48,170],[300,148,340,170])}
 if(s==='wg'){R[1]=[0,170,140,176];R.push([180,170,320,176],[0,0,8,176],[312,0,320,176],[14,52,44,80],[278,52,306,80]);if(G.built.tur)R.push([232,124,300,148])}
 return R}

/* Hilfen für Innenräume */
function xFloor(x,r,W,H,c1,c2,ln){for(let j=48;j<H;j+=8){Rr(x,(j/8)%2?c1:c2,0,j,W,8);Rr(x,ln,0,j,W,1);for(let a=(j*17)%56;a<W;a+=56)Rr(x,ln,a,j,1,8);for(let k=0;k<4;k++)dot(x,ln,r()*W|0,j+2+(r()*5|0),3,1)}}
function xWall(x,W,c1,c2,ac){Rr(x,c1,0,0,W,46);for(let a=0;a<W;a+=10){Rr(x,c2,a,0,4,46);dot(x,ac,a+7,8+((a/10)%3)*12,1,1)}Rr(x,'#8a5a34',0,40,W,6);Rr(x,'#a8693a',0,40,W,1);Rr(x,'#6b4428',0,46,W,2)}
function xWin(x,wx,wy,w,h){Rr(x,'#f4f0e9',wx-2,wy-2,w+4,h+4);Rr(x,'#8fc8e8',wx,wy,w,h);Rr(x,'#b8e0f4',wx,wy,w,Math.round(h/3));Rr(x,'#f4f0e9',wx+w/2-1,wy,2,h);Rr(x,'#f4f0e9',wx,wy+h/2-1,w,2);dot(x,'#ffffff',wx+2,wy+2,3,2);Rr(x,'#8a5a34',wx-4,wy+h+1,w+8,3)}
function xSideDoor(x,X,lr){const a=lr?X-8:X;Rr(x,'#5a3820',a,82,8,44);Rr(x,'#8a5a34',a+(lr?0:2),85,6,38);dot(x,'#f2c94c',lr?a+1:a+5,104,2,2);Rr(x,'#b5483a',lr?a-18:a+8,92,18,26);Rr(x,'#8f3528',lr?a-16:a+10,94,14,22)}
function xBorders(x,W,H){Rr(x,'#5a3820',0,0,4,H);Rr(x,'#5a3820',W-4,0,4,H);Rr(x,'#5a3820',0,H-4,W,4)}
function hayD(x,a,b,w){for(let i=0;i<w;i+=2){const h=2+((i*7)%3);Rr(x,i%4?'#e0c870':'#c8a850',a+i,b-h,2,h)}}

function kleinBg(){const m=MAPS2.klein,c=RB.klein||(RB.klein=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(512);x.clearRect(0,0,m.w,m.h);
 xWall(x,m.w,'#e2ecd6','#d6e2c8','#a8c890');xFloor(x,r,m.w,m.h,'#c4955f','#b98a5a','#9a6e44');xBorders(x,m.w,m.h);
 xWin(x,86,8,34,22);xWin(x,250,8,34,22);
 // Poster und Regal
 Rr(x,'#f4f0e9',150,10,22,26);Rr(x,'#c8e0b0',152,12,18,16);E(x,'#e0b070',161,22,6,4);E(x,'#f4f0e9',157,21,2,2);dot(x,'#3a2a1c',165,21,1,1);ptxt(x,'GRAS',152,30,'#3a2a1c');
 Rr(x,'#8a5a34',188,24,44,3);Rr(x,'#6b4428',190,27,2,4);Rr(x,'#6b4428',228,27,2,4);Rr(x,'#e0c870',190,16,10,8);Rr(x,'#c8a850',190,16,10,1);Rr(x,'#5aa84a',204,18,6,6);Rr(x,'#f4f0e9',214,14,8,10);Rr(x,'#c8462c',214,14,8,2);E(x,'#5a9a4a',228,20,4,4);
 // Meerschweinchen-Gehege
 if(G.built.gp){const[x0,y0,x1,y1]=GPI;Rr(x,'rgba(0,0,0,.14)',x0+2,y1,x1-x0,4);
  Rr(x,'#d8c08a',x0+3,y0+6,x1-x0-6,y1-y0-8);hdPut(x,x0+3,y0+6,x1-x0-6,y1-y0-8,(a,b)=>{const v=hdNoise(a/3,b/2,31);return v>.7?[232,210,150]:v<.3?[200,176,120]:null});
  hayD(x,x0+10,y0+30,30);hayD(x,x0+60,y1-10,24);
  // Häuschen
  Rr(x,'#a8693a',x0+96,y0+14,28,18);Pg(x,'#8a5a34',[x0+94,y0+15,x0+126,y0+15,x0+110,y0+5]);E(x,'#3a2a1c',x0+110,y0+28,5,5);Rr(x,'#3a2a1c',x0+105,y0+28,10,4);Rr(x,'#c98a52',x0+96,y0+14,28,1);
  Rr(x,'#a8693a',x0+14,y0+60,22,14);Pg(x,'#8a5a34',[x0+12,y0+61,x0+38,y0+61,x0+25,y0+53]);E(x,'#3a2a1c',x0+25,y0+70,4,4);Rr(x,'#3a2a1c',x0+21,y0+70,8,4);
  // Tunnel, Heuraufe, Trinkflasche, Napf
  E(x,'#5a9a4a',x0+70,y0+46,12,5);E(x,'#3d8445',x0+60,y0+46,3,4);E(x,'#2a3a1c',x0+60,y0+46,2,3);
  Rr(x,'#8a5a34',x0+40,y0+8,24,3);for(let i=0;i<24;i+=3)Rr(x,'#6b4428',x0+40+i,y0+8,1,9);hayD(x,x0+41,y0+16,22);
  Rr(x,'#a8d8f0',x0+6,y0+8,4,10);Rr(x,'#4f7fc0',x0+6,y0+8,4,2);Rr(x,'#c8ced8',x0+7,y0+18,2,3);
  E(x,'#c8462c',x0+118,y1-16,6,3);E(x,'#e8604a',x0+118,y1-17,4,1.5);[[x0+116,y1-18,'#f2a03a'],[x0+120,y1-18,'#5aa84a']].forEach(([a,b,cc])=>dot(x,cc,a,b,2,1));
  // Holzrahmen (niedrig, man sieht hinein)
  Rr(x,'#8a5a34',x0,y0+4,x1-x0,4);Rr(x,'#a8693a',x0,y0+4,x1-x0,1);Rr(x,'#8a5a34',x0,y0+4,4,y1-y0-4);Rr(x,'#8a5a34',x1-4,y0+4,4,y1-y0-4)}
 else{const[x0,y0,x1,y1]=GPI;x.globalAlpha=.5;x.strokeStyle='#8a5a34';x.setLineDash([3,2]);x.strokeRect(x0+.5,y0+6.5,x1-x0-1,y1-y0-7);x.setLineDash([]);x.globalAlpha=1}
 // Schildkröten-Terrarium (offen, mit Wärmelampe)
 if(G.built.tur){const[x0,y0,x1,y1]=TUI;Rr(x,'rgba(0,0,0,.14)',x0+2,y1+2,x1-x0,4);
  Rr(x,'#6b4428',x0,y0+8,x1-x0,y1-y0-6);hdPut(x,x0+4,y0+12,x1-x0-8,y1-y0-16,(a,b)=>{const v=hdNoise(a/3,b/2,41)*.7+hdH(a,b,4)*.3;return v>.66?[222,196,140]:v<.32?[184,150,98]:[206,176,120]});
  E(x,'#7a8a9a',x0+30,y0+28,12,6);E(x,'#5a90b8',x0+30,y0+27,9,4);dot(x,'#b8e0f4',x0+26,y0+26,3,1);
  E(x,'#8a8478',x0+80,y0+30,9,5);E(x,'#a8a296',x0+79,y0+28,6,3);E(x,'#8a8478',x0+98,y0+22,6,4);
  [[x0+12,y0+18],[x0+108,y0+36],[x0+60,y0+18]].forEach(([a,b])=>{E(x,'#3d8445',a,b,5,3);E(x,'#5aa84a',a-1,b-1,3,2)});
  Rr(x,'#c8a850',x0+50,y0+34,14,3);dot(x,'#e8604a',x0+52,y0+33,3,2);dot(x,'#5aa84a',x0+57,y0+33,3,2);
  Rr(x,'#8a5a34',x0,y0+8,x1-x0,3);Rr(x,'#a8693a',x0,y0+8,x1-x0,1);Rr(x,'#5a3820',x0,y1-2,x1-x0,4);
  Rr(x,'#3a3a40',x0+60,y0-10,2,14);Rr(x,'#2a2a30',x0+54,y0-12,14,5);E(x,'#f6d27a',x0+61,y0-7,4,1.5)}
 else{const[x0,y0,x1,y1]=TUI;x.globalAlpha=.5;x.strokeStyle='#8a5a34';x.setLineDash([3,2]);x.strokeRect(x0+.5,y0+8.5,x1-x0-1,y1-y0-9);x.setLineDash([]);x.globalAlpha=1}
 // Teppich, Pflanzen, Tür zum Flur (rechts)
 E(x,'#7a9a5a',250,140,40,13);E(x,'#9ab86a',250,140,34,10);for(let k=-28;k<=28;k+=8)dot(x,'#f4e3c1',250+k,140,2,2);
 x.drawImage(prop('plant'),12,144);x.drawImage(prop('plant'),300,144);x.drawImage(prop('sack'),170,62);
 xSideDoor(x,352,1);return c}

function ostBg(){const m=MAPS2.ost,c=RB.ost||(RB.ost=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(733);x.clearRect(0,0,m.w,m.h);
 xWall(x,m.w,'#f0dcc0','#e8d0b0','#c8a070');xFloor(x,r,m.w,m.h,'#b98a5a','#ad7e50','#8a6040');xBorders(x,m.w,m.h);
 xWin(x,92,8,40,24);xWin(x,226,8,40,24);
 // Kamin
 Rr(x,'#8a8070',150,8,56,62);Rr(x,'#a89e8c',150,8,56,2);for(let j=12;j<46;j+=6)for(let i=150+((j/6)%2)*5;i<204;i+=10)Rr(x,'#9a9080',i,j,9,5);Rr(x,'#6b4428',146,38,64,5);Rr(x,'#8a5a34',146,38,64,1);
 Rr(x,'#2a1d15',162,46,32,22);Rr(x,'#3a2a1c',164,48,28,20);
 // Bilder und Regale für Katzen
 [[30,14],[290,14]].forEach(([a,b])=>{Rr(x,'#8a5a34',a,b,22,16);Rr(x,'#f4e3c1',a+2,b+2,18,12);E(x,'#e8b06a',a+11,b+9,5,3);dot(x,'#3a2a1c',a+8,b+6,1,1);dot(x,'#3a2a1c',a+13,b+6,1,1)});
 [[64,30],[262,30]].forEach(([a,b])=>{Rr(x,'#a8693a',a,b,24,4);Rr(x,'#c98a52',a,b,24,1);Rr(x,'#6b4428',a+2,b+4,2,4);Rr(x,'#6b4428',a+20,b+4,2,4)});
 // Sofas, Hundebetten, Kratzbäume, Näpfe
 const sofa=(a,b,c1,c2)=>{Rr(x,'rgba(0,0,0,.15)',a+2,b+18,46,3);Rr(x,c1,a,b,46,10);Rr(x,c2,a+2,b+2,42,6);Rr(x,c1,a-2,b+8,50,10);Rr(x,c2,a+3,b+9,19,4);Rr(x,c2,a+25,b+9,19,4);Rr(x,'#3a2a1c',a,b+18,3,2);Rr(x,'#3a2a1c',a+43,b+18,3,2)};
 sofa(24,52,'#5a7a4a','#7a9a5a');sofa(284,52,'#7a4a5a','#9a6a7a');
 x.drawImage(prop('dbed'),12,150);x.drawImage(prop('dbed2'),300,148);x.drawImage(prop('ktree'),92,52);x.drawImage(prop('ktree'),232,52);
 Rr(x,'#c9b48a',120,154,46,14);Rr(x,'#b39c70',120,166,46,2);x.drawImage(prop('bowl'),126,157);x.drawImage(prop('bowlW'),146,157);
 // großer Teppich
 E(x,'#a84a3a',176,116,72,24);E(x,'#e8b13a',176,116,66,21);E(x,'#c8604a',176,116,58,17);for(let k=-50;k<=50;k+=10)dot(x,'#f4e3c1',176+k,116,2,2);
 x.drawImage(prop('ball'),210,128);x.drawImage(prop('mouse'),140,104);x.drawImage(prop('plant'),324,30);
 xSideDoor(x,0,0);return c}

function wgBg(){const m=MAPS2.wg,c=RB.wg||(RB.wg=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(917),wi=season()==='wi',n=isNight();x.clearRect(0,0,m.w,m.h);
 // Glaswand mit Blick in den Garten
 Rr(x,n?'#24304a':wi?'#dfe8f0':'#9ccce8',0,0,m.w,46);if(!n){for(let i=0;i<m.w;i+=3){const h=10+Math.round(Math.sin(i/9)*3+Math.sin(i/23)*4);Rr(x,wi?'#f4f8fc':'#5aa84a',i,46-h,3,h)}for(let i=8;i<m.w;i+=34){E(x,wi?'#c8d8d0':'#3d8445',i,22,10,9);E(x,wi?'#ffffff':'#5aa84a',i-3,19,5,4);Rr(x,'#6b4428',i-1,30,2,8)}}else for(let i=0;i<30;i++)dot(x,'#f4f0e9',r()*m.w|0,r()*30|0,1,1);
 for(let i=0;i<m.w;i+=32){Rr(x,'#f4f0e9',i,0,3,46);dot(x,'#d8d2c6',i+2,0,1,46)}Rr(x,'#f4f0e9',0,0,m.w,3);Rr(x,'#f4f0e9',0,20,m.w,2);x.globalAlpha=.25;for(let i=6;i<m.w;i+=32)Pg(x,'#ffffff',[i,4,i+8,4,i+2,44,i-6,44]);x.globalAlpha=1;
 Rr(x,'#e8e2d8',0,40,m.w,6);Rr(x,'#c8c0b0',0,46,m.w,2);
 // Fliesenboden aus Terrakotta
 Rr(x,'#b8a890',0,48,m.w,m.h-48);for(let j=48;j<m.h;j+=16)for(let i=((j-48)/16%2)*8;i<m.w;i+=16){Rr(x,'#d8ccb4',i+1,j+1,14,14);dot(x,'#e6dcc6',i+1,j+1,14,1);dot(x,'#c8bca2',i+1,j+14,14,1);if((i*7+j)%5===0)dot(x,'#ccc0a6',i+5,j+6,3,2)}
 xBorders(x,m.w,m.h);
 // Pflanzen in Kübeln
 const pot=(a,b,big)=>{Rr(x,'rgba(0,0,0,.15)',a-8,b+2,18,3);Pg(x,'#b5603a',[a-7,b-10,a+9,b-10,a+7,b+2,a-5,b+2]);Rr(x,'#d07a4e',a-7,b-10,16,2);if(big){Rr(x,'#6b4428',a,b-34,2,24);[[-12,-34],[12,-34],[-8,-42],[8,-42],[0,-46]].forEach(([dx,dy])=>{E(x,'#2f6b3a',a+1+dx,b+dy,9,3);E(x,'#5aa84a',a+1+dx*.7,b+dy-1,6,2)})}else{E(x,'#3d8445',a+1,b-16,9,8);E(x,'#5aa84a',a-2,b-19,5,4);dot(x,'#e8556a',a+4,b-20,2,2);dot(x,'#f2c94c',a-3,b-14,2,2)}};
 pot(28,80,1);pot(292,80,1);pot(120,60,0);pot(200,60,0);pot(20,150,0);pot(300,150,0);
 // Korbsessel und Tisch
 const chair=(a,b)=>{Rr(x,'rgba(0,0,0,.15)',a-1,b+14,20,3);E(x,'#c8a060',a+9,b+2,10,9);E(x,'#e0c080',a+9,b+3,7,6);Rr(x,'#a8804a',a+1,b+8,16,8);Rr(x,'#c8462c',a+3,b+6,12,4)};chair(70,96);chair(150,96);
 Rr(x,'rgba(0,0,0,.15)',112,116,24,3);E(x,'#a8693a',124,104,12,5);E(x,'#c98a52',124,103,10,3);Rr(x,'#6b4428',123,106,2,10);Rr(x,'#f4f0e9',119,99,5,4);dot(x,'#c8462c',122,100,1,1);
 // kleiner Springbrunnen
 E(x,'#8a8f9a',236,84,16,6);E(x,'#5aa0d8',236,83,13,4);Rr(x,'#9aa0aa',234,70,4,13);E(x,'#9aa0aa',236,70,6,2);dot(x,'#dff2ff',236,64,1,6);
 // Winterquartier für Schildkröten
 if(G.built.tur){Rr(x,'rgba(0,0,0,.15)',234,148,68,3);Rr(x,'#8a5a34',232,124,68,24);Rr(x,'#a8693a',232,124,68,2);hdPut(x,236,128,60,18,(a,b)=>{const v=hdNoise(a/3,b/2,53);return v>.6?[120,84,50]:v<.3?[90,60,36]:[104,72,42]});for(let i=0;i<60;i+=6)dot(x,'#c8a850',236+i,129+(i%4),3,1);}
 // Ausgang unten
 Rr(x,'#6b4428',140,170,40,6);Rr(x,'#8a5a34',142,166,36,4);Rr(x,'#c8604a',144,160,32,6);Rr(x,'#e8604a',144,160,32,1);return c}

const _roomBgX=roomBg;roomBg=function(s){if(s==='klein')return kleinBg();if(s==='ost')return ostBg();if(s==='wg')return wgBg();const c=_roomBgX(s);if(s==='flur'&&c){const x=c.getContext('2d'),XE=extS();if(XE.l)xSideDoor(x,0,0);if(XE.r)xSideDoor(x,400,1);if(XE.b){const a=220;Rr(x,'#e9d8b8',a-4,8,34,38);Rr(x,'#f4f0e9',a-2,10,30,36);Rr(x,'#9ccce8',a,12,26,34);Rr(x,'#c8e6f4',a,12,26,10);Rr(x,'#f4f0e9',a+12,12,2,34);Rr(x,'#f4f0e9',a,28,26,2);dot(x,'#ffffff',a+2,14,3,3);dot(x,'#c8a64a',a+9,30,2,2);dot(x,'#c8a64a',a+15,30,2,2);E(x,'#5aa84a',a+6,40,4,3);E(x,'#5aa84a',a+20,41,4,2)}}return c};
const _spawnX=spawnFor;spawnFor=function(to,from){if(to==='klein')return[330,104];if(to==='ost')return[22,104];if(to==='wg')return[160,156];if(to==='flur'&&from==='klein')return[20,104];if(to==='flur'&&from==='ost')return[380,104];if(to==='flur'&&from==='wg')return[233,62];return _spawnX(to,from)};
const _enterX=enter;enter=function(to,pos){if(XSC.includes(to))RB[to]=null;return _enterX(to,pos)};

/* Kamin und Winterquartier */
H.xfire=()=>{toast(isNight()||season()==='wi'?'Das Feuer knistert. Zwei Katzen rollen sich davor ein.':'Der Kamin ist kalt. Im Winter wird es hier richtig gemütlich.')};
H.xwq=()=>{toast(season()==='wi'?`Die Schildkröten schlafen tief und fest. Bis zum Frühling.`:'Hier überwintern die Schildkröten, kühl und ruhig. Jetzt ist die Kiste leer.')};

/* Wintergarten: jeden Tag etwas Vertrauen */
function wgTick(){const XE=extS();if(!XE.b)return;const d=dayK();if(G.wgd===d)return;G.wgd=d;let n=0;G.an.forEach(a=>{if(a.trust<100){a.trust=Math.min(100,a.trust+2);n++}});if(n){save();setTimeout(()=>toast(`Wintergarten: Die Tiere haben gut gedöst. Etwas mehr Vertrauen für ${n} ${n===1?'Tier':'Tiere'}.`),2500)}}

/* ---------- Neue Tierarten: Meerschweinchen (gp) und Schildkröte (tur) ---------- */
COATS.gp={
glatt:{n:'Glatthaar dreifarbig',r:'g',b:'#e8b06a',s:'#3a2a1c',l:'#f6f0e4'},
rosette:{n:'Rosette',r:'g',b:'#b8763e',s:'#f6f0e4',l:'#d8a060',ro:1},
teddy:{n:'Teddy',r:'g',b:'#a8a090',s:'#7a7266',l:'#d8d0c0',fz:1},
peru:{n:'Peruaner',r:'s',b:'#f2e8d8',s:'#c8904a',l:'#ffffff',lh:1},
sheltie:{n:'Sheltie',r:'s',b:'#3a3028',s:'#e8d8c0',l:'#5a4a3a',lh:1},
lunk:{n:'Lunkarya',r:'e',b:'#c86a3a',s:'#8a4a2a',l:'#e8986a',fz:1,lh:1},
skinny:{n:'Skinny',r:'l',b:'#e8b8a0',s:'#8a6a5a',l:'#f4d0c0',nk:1}};
COATS.tur={
griech:{n:'Griechische Landschildkröte',r:'g',b:'#c8a04a',s:'#3a2a14',l:'#e8c870',k:'#a89870'},
mauri:{n:'Maurische Landschildkröte',r:'g',b:'#a88a4a',s:'#4a3a1c',l:'#d0b070',k:'#8a8060'},
brei:{n:'Breitrandschildkröte',r:'s',b:'#3a3022',s:'#7a6a40',l:'#5a4a30',k:'#6a6050',fl:1},
stern:{n:'Sternschildkröte',r:'e',b:'#2a2418',s:'#f2d26a',l:'#f2d26a',k:'#c8b070',st:1},
albino:{n:'Albino-Schildkröte',r:'l',b:'#f4e8d0',s:'#e8c8b0',l:'#fff6e8',k:'#f0d8c8',eye:'#d0384a'}};
SPN.gp='Meerschweinchen';SPN.tur='Schildkröte';HOME.gp='Meerschweinchen-Gehege';HOME.tur='Schildkröten-Terrarium';
HOMED.gp='Im Kleintierzimmer: viel Heu, zwei Häuschen, ein Tunnel. Meerschweinchen leben nie allein.';HOMED.tur='Im Kleintierzimmer: Sand, Steine, eine Wasserschale und eine warme Lampe.';
BCOST.gp=180;BCOST.tur=220;BLV.gp=3;BLV.tur=3;SPD.gp=9;SPD.tur=3;AGE.gp={j:1,s:5,max:8};AGE.tur={j:3,s:40,max:70};
NAMES.gp=['Krümel','Mümmel','Erdnuss','Popcorn','Wuschel','Paprika','Möhrchen','Fussel','Keks','Muffin'];NAMES.tur=['Kurt','Frieda','Shelly','Tempo','Kalle','Gustav','Rosine','Bodo','Oma Ilse','Speedy'];
SPECN.gp=['Zimtstern'];SPECN.tur=['Methusalem'];
if(typeof TRK!=='undefined'){TRK.gp=['Auf Zuruf quieken','Durch den Tunnel flitzen','Aus der Hand fressen'];TRK.tur=['Zum Futterplatz kommen','Den Namen erkennen','Über die Rampe laufen']}
function xFix(){if(!G.cap)return;extS();for(const[k,c]of[['gp',3],['tur',2]]){if(G.cap[k]==null)G.cap[k]=c;if(G.built&&G.built[k]==null)G.built[k]=0}if(G.built){if(G.built.gpo==null)G.built.gpo=0;if(G.built.tuo==null)G.built.tuo=0}extLay()}
xFix();

/* Sprites */
const XSP={};
function gpS(c,pose){const k='gp'+c.n+pose;if(XSP[k])return XSP[k];const s=cv(18,12),x=s.getContext('2d'),sl=pose==='sleep',ph=pose==='walk1'?1:0,by=sl?7:6;
 const B=c.b,D=c.s,L=c.l;
 E(x,'rgba(0,0,0,.2)',9,11,7,1.2);
 E(x,B,8,by,7,sl?3.6:4);E(x,B,13,by-.5,3.6,3.4);
 if(!c.nk){dot(x,D,3,by-3,4,3);dot(x,L,9,by-3,3,2);dot(x,D,12,by-3,3,2);dot(x,L,6,by+1,4,2)}else{dot(x,D,12,by-3,2,1);dot(x,D,4,by-2,2,1)}
 if(c.ro){dot(x,L,5,by-3,1,1);dot(x,L,8,by-4,1,1);dot(x,L,4,by,1,1);dot(x,L,10,by-1,1,1)}
 if(c.fz)for(let i=2;i<15;i+=2)dot(x,L,i,by-4+((i/2)%2),1,1);
 if(c.lh){for(let i=1;i<14;i++)dot(x,i%3?B:L,i,by+3,1,2+(i%2));dot(x,L,2,by,1,3)}
 dot(x,D,12,by-4,2,1);dot(x,'#e8a0a0',13,by-4,1,1);
 if(sl)dot(x,'#1b1611',14,by-1,2,1);else{dot(x,c.eye||'#1b1611',14,by-2,1,2);dot(x,'#ffffff',14,by-2,1,1)}
 dot(x,'#e8a0a0',16,by,1,1);
 if(!sl){const F=ph?[[4,0],[11,1]]:[[5,1],[12,0]];F.forEach(([a,o])=>dot(x,c.nk?'#c88a80':'#e8c0b0',a,by+3+o,2,1))}
 return XSP[k]=s}
function turS(c,pose){const k='tur'+c.n+pose;if(XSP[k])return XSP[k];const s=cv(20,11),x=s.getContext('2d'),sl=pose==='sleep',ph=pose==='walk1'?1:0;
 E(x,'rgba(0,0,0,.22)',10,10,8,1.4);
 if(!sl){const F=ph?[[4,1],[13,0]]:[[5,0],[14,1]];F.forEach(([a,o])=>{Rr(x,c.k,a,7+o,2,2);dot(x,c.k,a+2,8,1,1)});Rr(x,c.k,15,4,3,3);dot(x,c.k,18,5,1,2);dot(x,c.eye||'#1b1611',17,4);Rr(x,c.k,1,7,2,1)}
 else{dot(x,c.k,15,6,1,1)}
 if(c.fl){E(x,c.l,9.5,6,8,2.2)}
 E(x,c.b,9.5,5,7,4.2);E(x,c.l,9.5,7.6,7,1);
 if(c.st){[[6,4],[10,3],[13,5],[8,6]].forEach(([a,b])=>{dot(x,c.s,a,b,1,1);dot(x,c.s,a-1,b,1,1);dot(x,c.s,a,b-1,1,1)})}
 else{x.fillStyle=c.s;[[6,4],[10,3],[13,4],[8,6],[12,6]].forEach(([a,b])=>{x.fillRect(a-1,b-1,3,1);x.fillRect(a-2,b,1,1);x.fillRect(a+2,b,1,1);x.fillRect(a-1,b+1,3,1)})}
 dot(x,'#ffffff',7,2,2,1);
 return XSP[k]=s}
const _aSprX=aSpr;aSpr=function(sp,coat,pose,flip,collar){if(sp!=='gp'&&sp!=='tur')return _aSprX(sp,coat,pose,flip,collar);const k=sp+coat+pose+(flip?1:0);if(XSP[k])return XSP[k];const C=COATS[sp][coat]||COATS[sp][Object.keys(COATS[sp])[0]],b=sp==='gp'?gpS(C,pose):turS(C,pose);return XSP[k]=flip?flipC(b):b};
const _ancX=anc;anc=function(sp,coat,pose){if(sp==='gp')return{h:[13,1],n:[11,7],e:[[14,3]]};if(sp==='tur')return{h:[16,2],n:[14,6],e:[[17,3]]};return _ancX(sp,coat,pose)};

/* Wohnort: drinnen im Kleintierzimmer, an guten Tagen draußen im Freilauf; Schildkröten halten Winterruhe */
const xOut=()=>!isNight()&&season()!=='wi'&&!/regen|gewitter|schnee|sturm/.test(typeof wxNow==='function'?wxNow():'');
function xWhere(a){if(a.sp==='gp')return G.built.gpo&&xOut()?['hof',AREA.gpo]:['klein',AREA.gp];
 if(a.sp==='tur'){if(season()==='wi'&&extS().b)return['wg',AREA.turw];return G.built.tuo&&xOut()?['wiese',AREA.tuo]:['klein',AREA.tur]}return null}
function ostHas(a){if(!extS().r||(a.sp!=='cat'&&a.sp!=='dog'))return false;const L=resid(a.sp);return L.indexOf(a)%2===1}
const _sceneOfX=sceneOf;sceneOf=function(a,e){const w=xWhere(a);if(w)return w[0];if(e&&!e.out&&ostHas(a))return'ost';return _sceneOfX(a,e)};
const _areaOfX=areaOf;areaOf=function(a,e){const w=xWhere(a);if(w)return w[1];if(e&&!e.out&&ostHas(a))return AREA.ost;return _areaOfX(a,e)};
const _poseOfX=poseOf;poseOf=function(a,e){if(a.sp!=='gp'&&a.sp!=='tur')return _poseOfX(a,e);if(a.sp==='tur'&&season()==='wi')return'sleep';const mv=e.st==='walk'||e.st==='play';return mv?(Math.floor(e.fr*(a.sp==='gp'?4:2))%2?'walk1':'walk0'):e.st==='sleep'?'sleep':'walk0'};
const _updX=updAnimals;updAnimals=function(dt){_updX(dt);G.an.forEach(a=>{const w=xWhere(a);if(!w)return;const e=ENT[a.id];if(!e)return;e.out=0;if(e.st==='door')e.st='sit';if(a.sp==='tur'&&season()==='wi')e.st='sleep';const R=w[1];e.x=Math.max(R[0],Math.min(R[2],e.x));e.y=Math.max(R[1],Math.min(R[3],e.y))})};

/* Freilauf im Hof und Schildkröten-Garten auf der Wiese */
function gpoDraw(x){const[X,Y,W,H]=GPO,S=season();grassFill(x,X,Y,W,H,rng(66),GSA());Rr(x,'rgba(0,0,0,.16)',X,Y+H,W+2,2);
 hayD(x,X+8,Y+12,16);Rr(x,'#a8693a',X+W-26,Y+6,20,12);Pg(x,'#8a5a34',[X+W-28,Y+7,X+W-4,Y+7,X+W-16,Y]);E(x,'#3a2a1c',X+W-16,Y+15,3,3);Rr(x,'#3a2a1c',X+W-19,Y+15,6,3);
 E(x,'#5a9a4a',X+40,Y+22,9,4);E(x,'#2a3a1c',X+32,Y+22,2,3);
 // niedriger Zaun: hinten und an den Seiten nur Bretter, vorne Gitter
 Rr(x,'#8a5a34',X,Y-2,W+2,3);Rr(x,'#a8693a',X,Y-2,W+2,1);Rr(x,'#8a5a34',X,Y-2,2,H+2);Rr(x,'#8a5a34',X+W,Y-2,2,H+2);
 x.globalAlpha=.5;for(let i=X+2;i<X+W;i+=3)Rr(x,'#e8e8e8',i,Y+H-6,1,6);x.globalAlpha=1;Rr(x,'#a8693a',X,Y+H-7,W+2,2);Rr(x,'#8a5a34',X,Y+H,W+2,2);
 for(const i of[X,X+W/2|0,X+W]){Rr(x,'#6b4428',i,Y-5,3,6);Rr(x,'#6b4428',i,Y+H-9,3,11)}
 if(S==='wi'){Rr(x,'#f4f8fb',X,Y-3,W+2,1);Rr(x,'#f4f8fb',X,Y+H-8,W+2,1)}}
function tuoDraw(x){const[X,Y,W,H]=TUO;Rr(x,'rgba(0,0,0,.14)',X+2,Y+H,W,3);
 hdPut(x,X,Y,W,H,(a,b)=>{const v=hdNoise(a/4,b/3,61);return v>.62?[214,190,130]:v<.3?[150,170,90]:[120,160,80]});
 E(x,'#8a8478',X+20,Y+20,9,5);E(x,'#a8a296',X+19,Y+18,6,3);E(x,'#7a8a9a',X+58,Y+40,9,4);E(x,'#5a90b8',X+58,Y+39,7,3);
 [[X+10,Y+44],[X+70,Y+14],[X+40,Y+52]].forEach(([a,b])=>{E(x,'#3d8445',a,b,5,3);dot(x,'#f2c94c',a,b-2,2,2)});
 Rr(x,'#a8693a',X+30,Y+8,22,12);Rr(x,'#c98a52',X+30,Y+8,22,2);E(x,'#3a2a1c',X+41,Y+18,5,3);
 Rr(x,'#8a8070',X-2,Y-2,W+4,3);Rr(x,'#8a8070',X-2,Y+H-1,W+4,3);Rr(x,'#8a8070',X-2,Y-2,3,H+4);Rr(x,'#8a8070',X+W-1,Y-2,3,H+4);for(let i=X;i<X+W;i+=6){dot(x,'#a89e8c',i,Y-2,4,1);dot(x,'#a89e8c',i,Y+H-1,4,1)}}
const _roomBgX2=roomBg;roomBg=function(s){const c=_roomBgX2(s);if(s==='wiese'&&c&&G.built&&G.built.tuo)tuoDraw(c.getContext('2d'));return c};
const _solidsX2=solids;solids=function(s){const R=_solidsX2(s);if(s==='wiese'&&G.built&&G.built.tuo)R.push([TUO[0]-2,TUO[1]-2,TUO[0]+TUO[2]+2,TUO[1]+TUO[3]+2]);return R};
const XB={gpo:{n:'Meerschweinchen-Freilauf',p:120,d:'Ein Freilauf im Hof mit Gras, Heu und einem Häuschen. An trockenen, warmen Tagen sind die Meerschweinchen draußen, abends und im Winter wieder drinnen.'},tuo:{n:'Schildkröten-Garten',p:150,d:'Ein sonniges Stück Wiese mit Steinmauer, Kräutern und einer flachen Wasserschale. Im Sommer leben die Schildkröten draußen. Im Winter halten sie Winterruhe, mit Wintergarten dort.'}};
DLG.xbld=k=>{const B=XB[k];if(!B)return'';const on=G.built[k];return`<h2>${on?'':'Bauplatz: '}${B.n}</h2><p>${B.d}</p>${on?'':`<div class="btns"><button class="px grn" data-a="xbldok" data-v="${k}"${G.taler<B.p?' disabled':''}>Bauen <small>${B.p} Taler</small></button></div>`}`};
H.xbld=k=>openD('xbld',k);
H.xbldok=k=>{const B=XB[k];if(!B||G.built[k]||G.taler<B.p)return;G.taler-=B.p;G.built[k]=1;delete GR.hof;delete GR.wiese;RB.wiese=null;if(k==='gpo')hofBg();else if(scene==='wiese')roomBg('wiese');save();hud();labels();closeD();toast(`${B.n} ist fertig.`)};

/* Bauplatz-Text: erst mit Westflügel */
const _buildX=DLG.build;DLG.build=sp=>{if(sp!=='gp'&&sp!=='tur')return _buildX(sp);const lk=lv(G.ans)<BLV[sp],nx=!extS().l;
 const t=sp==='gp'?'Meerschweinchen sind gesellig, neugierig und quieken, wenn sie dich sehen. Viele Familien mit Kindern suchen genau so ein Tier.':'Schildkröten sind ruhig, werden sehr alt und kommen oft aus Haushalten, die sich übernommen haben. Sie brauchen Sonne, Ruhe und Geduld.';
 return`<h2>Bauplatz: ${HOME[sp]}</h2><p>${HOMED[sp]}</p><p class="mut">${t}</p>${nx?'<p class="msg">Dafür brauchst du zuerst den Westflügel.</p>':lk?`<p class="msg">Ab Stufe ${BLV[sp]}.</p>`:`<div class="btns"><button class="px grn" data-a="build" data-v="${sp}"${G.taler<BCOST[sp]?' disabled':''}>Bauen <small>${BCOST[sp]} Taler</small></button></div>`}`};
const _buildHX=H.build;H.build=v=>{const r=_buildHX(v);if((v==='gp'||v==='tur')&&G.built[v]){RB.klein=null;delete GR.klein;if(scene==='klein')roomBg('klein')}return r};

/* Fundtiere und Familien */
function xCoat(sp){const cs=Object.keys(COATS[sp]).filter(c=>!(COATS[sp]?.[c]||{}).x),w={g:60,s:26,e:11,l:3};let tot=cs.reduce((s,c)=>s+w[(COATS[sp]?.[c]||{}).r],0),r=Math.random()*tot,c=cs[0];for(const q of cs){r-=w[(COATS[sp]?.[q]||{}).r];if(r<0){c=q;break}}return c}
const _spawnStrayX=spawnStray;spawnStray=function(){if(G.stray)return;const can=['gp','tur'].filter(s=>G.built[s]&&resid(s).length<G.cap[s]);if(can.length&&Math.random()<.16){const sp=pick(can),c=xCoat(sp),t1=pick(TRAITS.filter(t=>sp==='gp'||t!=='verspielt')),col=Math.random()<.5;
 G.stray={sp,c,name:col?pick(NAMES[sp]):'',tr:[t1],trust:t1==='ängstlich'?0:10,col:col?1:0};mkStray();save();
 toast(sp==='gp'?(col?`${G.stray.name} wurde in einem Karton am Tor abgegeben.`:'Am Tor steht ein Karton. Drinnen quiekt es.'):(col?`${G.stray.name} wurde in einer Kiste am Tor abgegeben.`:'Am Tor sitzt eine Schildkröte in einer Kiste. Sie hat Zeit.'));return}_spawnStrayX()};
const _newReqX=newReq;newReq=function(){const q=_newReqX();const can=['gp','tur'].filter(s=>G.built[s]);if(can.length&&Math.random()<.14){const sp=pick(can);q.sp=sp;q.tr=pick(sp==='gp'?['verspielt','neugierig','ruhig']:['ruhig','mutig','neugierig']);q.txt=sp==='gp'?pick(['Unsere Tochter wünscht sich Meerschweinchen. Wir haben einen großen Stall im Garten.','Wir haben schon ein Meerschweinchen, das allein ist. Es braucht Gesellschaft.','Wir suchen zwei liebe Meerschweinchen für unsere Kinder.']):pick(['Wir haben einen Garten mit Steinmauer und viel Sonne. Perfekt für eine Schildkröte.','Mein Opa hatte immer eine Schildkröte. Jetzt möchte ich auch eine.','Wir suchen ein ruhiges Tier, das lange bei uns bleibt.'])}return q};
const _animalX=DLG.animal;DLG.animal=id=>{const h=_animalX(id),a=A(id);if(!a||!h||(a.sp!=='gp'&&a.sp!=='tur'))return h;return h.replace('Kam mit Halsband und Namensmarke','Kam mit Namensschild am Karton').replace('Kam ohne Halsband','Kam ohne Namen').replace(/<p[^>]*>In der Nachtwache[^<]*<\/p>/,'').replace(/In der Nachtwache macht Vertrauen[^<.]*\./,'')};
const _mlX=moreList;moreList=function(list){_mlX(list);if(scene==='hof'&&STRAY&&(STRAY.d.sp==='gp'||STRAY.d.sp==='tur')){const s=STRAY;list.push({y:s.y-.5,f:()=>{const c=prop('crate');X.drawImage(c,Math.round(s.x-c.width/2),Math.round(s.y-c.height+3))}})}};
window.moreList=moreList;

/* Laden, Standortwechsel, Tageswechsel */
const _applyLocX=applyLoc;applyLoc=function(){xFix();_applyLocX();xFix()};
const _hudX=hud;hud=function(){_hudX.apply(this,arguments);try{wgTick()}catch(e){}};

/* ---------- Familien warten nicht ewig: Restzeit sichtbar, Warnung, Abschied mit Namen ---------- */
const rqLeft=q=>q.wx==null?null:Math.max(0,q.wx-(q.w||0));
const rqTxt=q=>{const s=rqLeft(q);if(s==null)return'';const m=Math.max(1,Math.round(s/60));return s<300?`<span style="color:#c8462c">Wird ungeduldig: geht in ${m} Min.</span>`:`<span class="mut">Wartet noch etwa ${m} Min.</span>`};
const _repTickW=repTick;repTick=function(dt){const before=G.req.slice();_repTickW(dt);
 const gone=before.filter(q=>!G.req.includes(q)&&q.w>=q.wx);
 if(gone.length&&scene!=='hof'&&scene!=='werk')toast(gone.length>1?'Ein paar Familien haben zu lange gewartet und sind gegangen.':`${gone[0].who} ${/^Familie|^Herr|^Frau/.test(gone[0].who||'')?'hat':'hat'} zu lange gewartet und ist gegangen.`);
 if(gone.length&&D&&(D.k==='board'||D.k==='req'))renderD();
 G.req.forEach(q=>{const s=rqLeft(q);if(s!=null&&s<300&&!q.wn){q.wn=1;toast(`${q.who} wartet schon lange und wird ungeduldig.`);save()}})};
const _boardW=DLG.board;DLG.board=()=>{let h=_boardW();G.req.forEach((q,i)=>{const k=`data-a="openR" data-v="${i}"`,p=h.indexOf(k);if(p<0)return;const e=h.indexOf('</span></span></button>',p);if(e<0)return;h=h.slice(0,e)+'<br>'+rqTxt(q)+h.slice(e)});return h.replace('Sie warten auch draußen am Tor.','Sie warten auch draußen am Tor, aber nicht ewig: Wer zu lange wartet, geht wieder.')};
const _reqW=DLG.req;DLG.req=i=>{const h=_reqW(i),q=G.req[i];if(!h||!q)return h;return h.replace('</div></div>',`<p>${rqTxt(q)}</p></div></div>`)};
