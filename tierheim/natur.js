/* ===== Natur: Wiese hinterm Tierheim (Angelteich, alte Scheune = Museum), Wald (Wildtiere, Sammeln, Graben), Fundstücke ===== */
MAPS2.wiese={w:520,h:320,n:'Wiese hinterm Tierheim'};
MAPS2.wald={w:560,h:360,n:'Wald'};
MAPS2.museum={w:320,h:200,n:'Alte Scheune'};
LIGHTS.wiese=[[106,74,34],[359,206,20]];
LIGHTS.wald=[[280,190,70],[120,240,24],[440,120,24]];
LIGHTS.museum=[[160,30,90],[60,40,40],[260,40,40],[160,150,90]];
function natS(){G.nat=G.nat||{};const N=G.nat;for(const k of['inv','art','mus','wb','fb'])N[k]=N[k]||{};N.got=N.got||[];return N}
const NOPEN=()=>G.pl&&(G.intro==null||G.intro>=3);
const PON=[392,240,92,44];// Angelteich: cx, cy, rx, ry
const PIER=[352,366,182,216];
const BARN=[34,14,180,118];

/* ---------- Gesammeltes ---------- */
const NATI={
 blume:{n:'Wildblumen',sea:['fr','so'],sc:['wiese'],p:2},
 kraut:{n:'Kräuter',sea:['fr','so','he'],sc:['wiese','wald'],p:4},
 beere:{n:'Brombeeren',sea:['so','he'],sc:['wiese','wald'],p:3,f:2},
 pilz:{n:'Pilze',sea:['he','fr'],sc:['wald'],p:6},
 nuss:{n:'Haselnüsse',sea:['he'],sc:['wald'],p:3,f:2},
 zapfen:{n:'Tannenzapfen',sea:['fr','so','he','wi'],sc:['wald'],p:1},
 hagebutte:{n:'Hagebutten',sea:['he','wi'],sc:['wiese'],p:3,f:1}};
const NIC={};
function natIcon(k){if(NIC[k])return NIC[k];const D2={
 blume:[x=>{St(x,'#3d8445',1,[3,9,3,4]);St(x,'#3d8445',1,[6,9,7,3]);St(x,'#3d8445',1,[8,9,9,5]);E(x,'#f2c94c',3,3.5,1.6,1.6);E(x,'#e8939e',7,2.5,1.6,1.6);E(x,'#c9a6d8',9,4.5,1.4,1.4)},['#3d8445','#f2c94c','#e8939e','#c9a6d8']],
 kraut:[x=>{St(x,'#2f6a34',1,[5,10,5,2]);E(x,'#5fa444',3,4,2,1.2,-.6);E(x,'#5fa444',7,5,2,1.2,.6);E(x,'#5fa444',3.4,7,2,1.2,-.5);E(x,'#5fa444',7,8,2,1.2,.5)},['#2f6a34','#5fa444']],
 beere:[x=>{E(x,'#3d8445',7,3,2.6,1.4,.5);[[3,5],[5,5],[4,7],[6,7],[5,9]].forEach(([a,b])=>E(x,'#3a1f3e',a,b,1.3,1.3))},['#3d8445','#3a1f3e'],x=>{dot(x,'#8a5a9a',3,4);dot(x,'#8a5a9a',5,6)}],
 pilz:[x=>{Rr(x,'#efe4c8',4,5,3,5);E(x,'#8a5428',5.5,4.5,4.5,2.8)},['#efe4c8','#8a5428'],x=>{dot(x,'#b07a44',3,3,2,1)}],
 nuss:[x=>{E(x,'#a8693a',5,6.5,3.4,3.2);E(x,'#6a8a3a',5,3,3.6,1.6)},['#a8693a','#6a8a3a'],x=>{dot(x,'#d9a46a',4,6)}],
 zapfen:[x=>{E(x,'#8a5a34',5,5.5,3,4.6)},['#8a5a34'],x=>{for(let j=2;j<10;j+=2)for(let i=3;i<8;i+=2)dot(x,'#5e3a20',i+(j%4?1:0),j)}],
 hagebutte:[x=>{St(x,'#5a3820',1,[6,1,5,4]);E(x,'#d43a2a',4,6.5,2.4,3);E(x,'#d43a2a',8,6,2,2.6)},['#5a3820','#d43a2a'],x=>{dot(x,'#f08a6a',3,5)}]}[k];
 return NIC[k]=bake(11,11,D2[0],D2[1],D2[2])}

/* ---------- Fundstücke fürs Museum ---------- */
const FUND={
 muenze:{n:'Alte Kupfermünze',r:'g',w:'wdg',d:'Ein Pfennig von 1873. Wer hat ihn wohl verloren?'},
 scherbe:{n:'Tonscherbe mit Muster',r:'g',w:'wdg',d:'Teil eines alten Kruges. Das Wellenmuster ist mit dem Finger gezogen.'},
 hufeisen:{n:'Rostiges Hufeisen',r:'g',w:'wdg',d:'Früher sind hier Pferdefuhrwerke zum Markt gefahren.'},
 geweih:{n:'Abwurfstange vom Hirsch',r:'g',w:'wg',d:'Hirsche werfen ihr Geweih jeden Winter ab und bekommen ein neues.'},
 pfeil:{n:'Pfeilspitze aus Feuerstein',r:'s',w:'wd',d:'Über 4000 Jahre alt. Hier haben schon in der Steinzeit Menschen gejagt.'},
 glasperle:{n:'Blaue Glasperle',r:'s',w:'wfg',d:'Aus einer Kette, vielleicht aus dem Mittelalter.'},
 schluessel:{n:'Großer Messingschlüssel',r:'s',w:'wf',d:'Passt in kein Schloss im Dorf. Pfarrerin Lange meint, er könnte von der alten Kirchentür sein.'},
 zinn:{n:'Zinnsoldat',r:'s',w:'wdg',d:'Ein Spielzeug, wie es Kinder vor 150 Jahren hatten.'},
 ammonit:{n:'Ammonit',r:'s',w:'wd',d:'Eine versteinerte Meeresschnecke. Hier war einmal Meer!'},
 seeigel:{n:'Versteinerter Seeigel',r:'s',w:'wd',d:'Die Leute nannten sie früher Donnersteine und legten sie auf den Fenstersims.'},
 gloeckchen:{n:'Bronzeglöckchen',r:'s',w:'wdg',d:'Hing vielleicht einmal am Hals einer Ziege.'},
 bernstein:{n:'Bernstein mit Mücke',r:'e',w:'w',d:'In dem Harz steckt eine Mücke, Millionen Jahre alt.'},
 fibel:{n:'Römische Gewandnadel',r:'e',w:'w',d:'Damit wurde ein Umhang zusammengehalten. Sie ist fast 2000 Jahre alt.'},
 taschenuhr:{n:'Silberne Taschenuhr',r:'e',w:'wdf',d:'Innen eingraviert: „Für W., zum Dienstjubiläum, Bahnhof 1931“.'},
 flasche:{n:'Flaschenpost',r:'e',w:'f',d:'Ein Zettel in Kinderschrift: „Wer das findet: Ich baue einmal ein Haus für alle Tiere. Hilde, 11 Jahre, Sommer 1962.“'},
 schild:{n:'Emaille-Schild „Tierheim 1958“',r:'e',w:'dg',d:'Das erste Schild des Tierheims. Es hing wohl einmal am Tor.'},
 medaillon:{n:'Medaillon mit zwei Fotos',r:'l',w:'wfdg',d:'Innen zwei winzige Fotos: eine junge Frau und ein Mann mit Hut. Eingraviert: „H. und J. 1968“.'},
 mammut:{n:'Mammutzahn',r:'l',w:'w',d:'Ein Stück Stoßzahn aus der Eiszeit. Das ist eine Sensation!'}};
const AKEYS=Object.keys(FUND),AWT={g:60,s:26,e:9,l:1.6},APR={g:15,s:35,e:90,l:250};
const AIC={};
function artIcon(k){if(AIC[k])return AIC[k];const M='#2a1d15';const D2={
 muenze:[x=>{E(x,'#b8742c',6,6,4.6,4.6);E(x,'#d9944a',6,6,3,3)},['#b8742c','#d9944a'],x=>{dot(x,'#8a5420',5,5,2,2);dot(x,'#f0b46a',4,3)}],
 scherbe:[x=>{Pg(x,'#c8743c',[1,4,6,1,11,3,10,9,4,11])},['#c8743c'],x=>{for(let i=2;i<10;i+=2)dot(x,'#8a4420',i,5+(i%4?1:0));dot(x,'#e8a06a',5,3)}],
 hufeisen:[x=>{St(x,'#8a7a72',2.6,[3,11,6,-4,9,11])},['#8a7a72'],x=>{dot(x,'#4a3e3a',3,7);dot(x,'#4a3e3a',8,7);dot(x,'#b4a49a',5,2)}],
 geweih:[x=>{St(x,'#d9c8a0',1.8,[2,11,4,5,9,1]);St(x,'#d9c8a0',1.3,[4,6,1,3,1,2]);St(x,'#d9c8a0',1.3,[6,3,8,6,9,7])},['#d9c8a0'],x=>{dot(x,'#a8977c',3,9)}],
 pfeil:[x=>{Pg(x,'#5a5a64',[6,0,10,7,6,11,2,7])},['#5a5a64'],x=>{dot(x,'#8a8a96',5,4,2,2);dot(x,'#8a8a96',6,7)}],
 glasperle:[x=>{E(x,'#3f6fa8',6,6,4.2,4.2)},['#3f6fa8'],x=>{dot(x,'#1b2a44',5,5,2,2);dot(x,'#bfe0f0',3,3);dot(x,'#bfe0f0',4,3)}],
 schluessel:[x=>{E(x,'#c9a040',3.6,3.6,3,3);St(x,'#c9a040',1.8,[5,5,11,11]);Rr(x,'#c9a040',8,10,2,2);Rr(x,'#c9a040',10,8,2,2)},['#c9a040'],x=>{dot(x,'#5a3820',3,3,2,2)}],
 zinn:[x=>{Rr(x,'#8a8e96',4,4,4,6);E(x,'#b4b8c0',6,3,1.8,1.8);Rr(x,'#5a5e66',4,0,4,2);Rr(x,'#8a8e96',3,10,6,2)},['#8a8e96','#b4b8c0','#5a5e66'],x=>{dot(x,'#c8462c',5,5,2,1)}],
 ammonit:[x=>{E(x,'#c8b898',6,6,5,5)},['#c8b898'],x=>{x.strokeStyle='#8a7a62';x.lineWidth=1;x.beginPath();for(let a=0;a<12;a+=.3){const r=.4*a;x.lineTo(6+Math.cos(a)*r,6+Math.sin(a)*r)}x.stroke()}],
 seeigel:[x=>{E(x,'#d9c8a0',6,7,5,4)},['#d9c8a0'],x=>{[[6,4],[4,6],[8,6],[3,8],[9,8],[6,9],[6,6]].forEach(([a,b])=>dot(x,'#a8977c',a,b))}],
 gloeckchen:[x=>{Pg(x,'#b8862c',[3,9,4,3,6,1,8,3,9,9]);Rr(x,'#b8862c',2,9,8,2)},['#b8862c'],x=>{dot(x,'#5a3820',5,11,2,1);dot(x,'#e8b860',5,3)}],
 bernstein:[x=>{Pg(x,'#e8a040',[3,2,9,1,11,7,8,11,2,9])},['#e8a040'],x=>{dot(x,'#5a3820',6,6);dot(x,'#f8d8a0',5,5);dot(x,'#f8d8a0',7,5);dot(x,'#fff0c0',4,3)}],
 fibel:[x=>{St(x,'#a8742c',1.8,[2,8,6,0,10,8]);St(x,'#c8943c',1,[2,9,10,9])},['#a8742c','#c8943c'],x=>{dot(x,'#5f9a7a',5,3);dot(x,'#5f9a7a',8,6)}],
 taschenuhr:[x=>{E(x,'#c0c4cc',6,7,4.6,4.6);E(x,'#f4f0e9',6,7,3.2,3.2);Rr(x,'#c0c4cc',5,0,2,3)},['#c0c4cc','#f4f0e9'],x=>{dot(x,M,6,5,1,3);dot(x,M,7,7,2,1)}],
 flasche:[x=>{Pg(x,'#6aa886',[1,9,7,3,9,5,3,11]);St(x,'#6aa886',1.8,[8,4,11,1])},['#6aa886'],x=>{dot(x,'#f4f0e9',4,7,2,1);dot(x,'#f4f0e9',5,6,1,1);dot(x,'#8a5a34',11,1)}],
 schild:[x=>{Rr(x,'#3f6fa8',0,2,12,8);Rr(x,'#f4f0e9',1,3,10,6)},['#3f6fa8','#f4f0e9'],x=>{for(let i=2;i<10;i+=2)dot(x,'#3f6fa8',i,5);dot(x,'#3f6fa8',3,7,6,1);dot(x,M,11,2)}],
 medaillon:[x=>{E(x,'#d9b040',6,7,4,4.6);Rr(x,'#d9b040',5,0,2,3)},['#d9b040'],x=>{dot(x,'#a8742c',5,6,3,2);dot(x,'#a8742c',6,8);dot(x,'#fff0a0',4,4)}],
 mammut:[x=>{St(x,'#efe4c8',3,[1,11,2,2,11,3])},['#efe4c8'],x=>{dot(x,'#c8b898',3,8);dot(x,'#c8b898',5,4);dot(x,'#c8b898',8,3)}]}[k];
 return AIC[k]=bake(12,12,D2[0],D2[1],D2[2])}
const U4C={};function up4(c,key,s){s=s||4;if(key&&U4C[key])return U4C[key];const o=cv(c.width*s,c.height*s),x=o.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,o.width,o.height);const u=o.toDataURL();if(key)U4C[key]=u;return u}
function artSil(k){const key='sil'+k;if(U4C[key])return U4C[key];const c=artIcon(k),o=cv(12,12),x=o.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#b8a888';x.fillRect(0,0,12,12);return up4(o,key)}
function artPick(src){const L=AKEYS.filter(k=>FUND[k].w.includes(src));let t=0;L.forEach(k=>t+=AWT[FUND[k].r]*(natS().mus[k]?.5:1));let r=Math.random()*t;for(const k of L){r-=AWT[FUND[k].r]*(natS().mus[k]?.5:1);if(r<=0)return k}return L[0]}
function artGet(k){const N=natS();N.art[k]=(N.art[k]||0)+1;N.seenA=N.seenA||{};const neu=!N.seenA[k];N.seenA[k]=1;save();return neu}
const RCOL={g:'#8a7a62',s:'#3f6fa8',e:'#8a3fa8',l:'#c8862c'};

/* ---------- Wildtiere ---------- */
const WILD={
 reh:{n:'Reh',sc:['wald','wiese'],ph:['morgen','tag','abend'],sp:26,t:'Ein Reh! Es hebt den Kopf, schaut dich mit großen dunklen Augen an und springt mit ein paar Sätzen davon.'},
 fuchs:{n:'Fuchs',sc:['wald','wiese'],ph:['morgen','abend','nacht'],sp:30,t:'Ein Fuchs schnürt durchs Gras, die Nase am Boden. Als er dich bemerkt, verschwindet er lautlos.'},
 eichh:{n:'Eichhörnchen',sc:['wald'],ph:['morgen','tag','abend'],sp:34,t:'Ein Eichhörnchen sitzt auf den Hinterbeinen und knabbert an einer Nuss. Dann flitzt es davon.'},
 hase:{n:'Wildkaninchen',sc:['wiese','wald'],ph:['morgen','tag','abend'],sp:32,t:'Ein Wildkaninchen mümmelt Klee. Sein weißer Schwanz blitzt, als es davonhoppelt.'},
 dachs:{n:'Dachs',sc:['wald'],ph:['abend','nacht'],sea:['fr','so','he'],sp:18,t:'Ein Dachs! Er brummelt vor sich hin und gräbt nach Würmern. Er ist ganz schön mutig.'},
 specht:{n:'Buntspecht',sc:['wald'],ph:['morgen','tag'],tree:1,t:'Tock-tock-tock! Ein Buntspecht hämmert an einem Baumstamm. Seine rote Kappe leuchtet.'},
 kauz:{n:'Waldkauz',sc:['wald'],ph:['abend','nacht'],tree:1,t:'Huhu-huuu. Ein Waldkauz sitzt in einer Astgabel und dreht den Kopf fast ganz herum.'},
 reiher:{n:'Graureiher',sc:['wiese'],ph:['morgen','tag'],pond:1,t:'Ein Graureiher steht reglos am Ufer und wartet auf einen Fisch. Dann breitet er die riesigen Flügel aus.'}};
const WSC={};
function wSpr(k,f,fl){const key=k+f+(fl?1:0);if(WSC[key])return WSC[key];if(fl)return WSC[key]=flipC(wSpr(k,f,0));const a=f?1:0;let c;
 if(k==='reh'||k==='kitz'){const kz=k==='kitz';c=bake(24,22,x=>{const L='#6e4022';Rr(x,L,6+a,13,2,8);Rr(x,L,9-a,13,2,8);Rr(x,L,15+a,13,2,8);Rr(x,L,18-a,13,2,8);E(x,'#a8693a',12,12,8,4.4);E(x,'#d9b27a',12,14.6,5,1.4);Pg(x,'#a8693a',[15,10,18,3,21,3,19,12]);E(x,'#a8693a',20.4,4,3,2.2);E(x,'#a8693a',18.5,1.2,1,2.1,-.4);E(x,'#f4f0e9',4.4,10,1.6,1.6)},['#a8693a','#6e4022','#d9b27a','#f4f0e9'],x=>{dot(x,'#2a1d15',21,3);dot(x,'#2a1d15',23,4);if(kz)[[9,10],[12,9],[15,10],[10,12],[14,12]].forEach(([p,q])=>dot(x,'#f4f0e9',p,q))})}
 else if(k==='fuchs'){c=bake(22,14,x=>{E(x,'#d9762a',4.5,8,4.4,2.4,-.3);E(x,'#f4f0e9',1.4,9.4,1.6,1.2);E(x,'#d9762a',11,8,6,3);Rr(x,'#2a2a30',7+a,10,2,4);Rr(x,'#2a2a30',9-a,10,2,4);Rr(x,'#2a2a30',14+a,10,2,4);Rr(x,'#2a2a30',16-a,10,2,4);E(x,'#d9762a',18,6,3,2.4);Pg(x,'#d9762a',[19,5,22,7,19,8]);Pg(x,'#d9762a',[16,5,17,1,18.6,4.4]);Pg(x,'#d9762a',[18.6,4.4,19.8,1,20.6,5]);E(x,'#f4f0e9',17.8,8.6,1.6,1.4)},['#d9762a','#f4f0e9','#2a2a30'],x=>{dot(x,'#2a1d15',19,5);dot(x,'#2a1d15',21,7);dot(x,'#2a2a30',17,2);dot(x,'#2a2a30',20,2)})}
 else if(k==='eichh'){c=bake(13,13,x=>{E(x,'#b4562a',3.4,5,3,4.6);E(x,'#b4562a',7.4,8.4,2.8,3);E(x,'#b4562a',9.6,4.8,2.3,2.1);Pg(x,'#b4562a',[9,3,9.6,0,10.6,3]);Rr(x,'#b4562a',6+a,11,1.4,2);Rr(x,'#b4562a',8.6-a,11,1.4,2);E(x,'#efe4c8',8,9,1.2,1.6)},['#b4562a','#efe4c8'],x=>{dot(x,'#2a1d15',10,4);dot(x,'#d9763a',2,3)})}
 else if(k==='hase'){c=bake(13,11,x=>{E(x,'#9a8064',6,7,4.6,3);E(x,'#9a8064',10,4.6,2.4,2.2);E(x,'#9a8064',9.4,1.6,.9,2.3,-.3);E(x,'#9a8064',10.8,1.8,.9,2.2,.2);E(x,'#f4f0e9',1.6,6.4,1.3,1.3);Rr(x,'#7a6048',3+a,9,2,2);Rr(x,'#7a6048',8-a,9,2,2)},['#9a8064','#f4f0e9','#7a6048'],x=>{dot(x,'#2a1d15',11,4)})}
 else if(k==='dachs'){c=bake(21,12,x=>{E(x,'#7a7a82',10,7,8,3.6);Rr(x,'#2a2a30',4+a,9,2,3);Rr(x,'#2a2a30',7-a,9,2,3);Rr(x,'#2a2a30',13+a,9,2,3);Rr(x,'#2a2a30',16-a,9,2,3);E(x,'#f4f0e9',17.6,6.4,3.2,2.4);Pg(x,'#f4f0e9',[19,6,21,7.4,19,8])},['#7a7a82','#2a2a30','#f4f0e9'],x=>{dot(x,'#2a2a30',15,5,5,1);dot(x,'#2a2a30',16,7,4,1);dot(x,'#2a1d15',20,7);dot(x,'#9a9aa2',8,4,4,1)})}
 else if(k==='specht'){c=bake(8,11,x=>{E(x,'#2a2a30',4,6,2.4,3.6);E(x,'#f4f0e9',4.6,6.4,1.2,2.4);E(x,'#2a2a30',4.6,2.4,1.8,1.8);Rr(x,'#2a2a30',3,9,2,2);Pg(x,'#8a7a62',[6,2,8,2.6,6,3])},['#2a2a30','#f4f0e9','#8a7a62'],x=>{dot(x,'#d43a2a',4,1,2,1);dot(x,'#d43a2a',4,9);dot(x,'#f4f0e9',5,2)})}
 else if(k==='kauz'){c=bake(11,13,x=>{E(x,'#8a6a48',5.5,7.4,4.2,5);E(x,'#c8a878',5.5,5,3.2,2.6);E(x,'#c8a878',5.5,9,2.4,2.4)},['#8a6a48','#c8a878'],x=>{dot(x,'#2a1d15',4,4);dot(x,'#2a1d15',7,4);dot(x,'#e8b13a',5,6,2,1);dot(x,'#5e4a34',4,9);dot(x,'#5e4a34',6,10)})}
 else if(k==='reiher'){c=bake(16,24,x=>{St(x,'#8a8a8a',1.2,[7,16,7,23]);St(x,'#8a8a8a',1.2,[9,16,9,23]);E(x,'#a8acb4',8,12,4.6,4.6);St(x,'#c8ccd4',2.2,[10,9,12,4,10,2]);E(x,'#c8ccd4',11,2,2,1.6);Pg(x,'#e8b13a',[12,1.4,16,2,12,2.8]);E(x,'#7a7e88',5,12,3,3.6)},['#8a8a8a','#a8acb4','#c8ccd4','#e8b13a','#7a7e88'],x=>{dot(x,'#2a2a30',11,1);dot(x,'#2a2a30',9,1,3,1)})}
 return WSC[key]=c}

/* ---------- Szenen: Hindernisse, Objekte ---------- */
function pondSolids(R){const[cx,cy,rx,ry]=PON;for(let y=cy-ry;y<cy+ry;y+=4){const t=(y+2-cy)/ry,hw=rx*Math.sqrt(Math.max(0,1-t*t))-4;if(hw<=0)continue;const a=cx-hw,b=cx+hw;if(y<PIER[3]&&a<PIER[1]&&b>PIER[0]){if(a<PIER[0])R.push([a,y,PIER[0],y+4]);if(b>PIER[1])R.push([PIER[1],y,b,y+4])}else R.push([a,y,b,y+4])}}
const WT=(()=>{const r=rng(4242),L=[];let n=0;while(L.length<26&&n++<3000){const x=40+r()*480|0,y=60+r()*260|0;if(Math.abs(x-280)<28&&y>200)continue;if((x-280)**2/120**2+(y-185)**2/66**2<1)continue;if(x>450)continue;if(L.some(q=>(q[0]-x)**2+(q[1]-y)**2<46*46))continue;L.push([x,y,r()<.5?0:1])}return L})();
const BROOK=[[470,0],[478,40],[462,90],[486,140],[476,200],[500,260],[492,320],[506,360]];
const _solidsN=solids;solids=function(s){
 if(s==='hof'){const R=_solidsN(s).filter(r=>!(r[0]===468&&r[1]===0&&r[2]===480&&r[3]===250));R.push([468,0,480,130],[468,160,480,250]);return R}
 if(s==='wiese'){const R=[[0,0,520,26],[0,0,10,128],[0,164,10,320],[0,300,520,320],[506,0,520,320],[BARN[0],BARN[1],BARN[2],BARN[3]-4]];R[0]=[0,0,282,26];R.push([318,0,520,26]);pondSolids(R);R.push([224,92,236,100],[454,214,466,222],[30,264,44,276],[50,264,64,276],[176,226,200,236]);return R}
 if(s==='wald'){const R=[[0,0,560,30],[0,0,26,360],[534,0,560,360],[0,340,262,360],[298,340,560,360]];WT.forEach(([x,y])=>R.push([x-5,y-6,x+5,y]));R.push([262,92,298,104]);R.push([170,206,214,214]);
  for(let i=0;i<BROOK.length-1;i++){const[a,b]=BROOK[i],[c,d]=BROOK[i+1];for(let t=0;t<1;t+=.1){const x=a+(c-a)*t,y=b+(d-b)*t;R.push([x-8,y-3,x+8,y+5])}}return R}
 if(s==='museum'){return[[0,0,320,70],[0,0,10,200],[310,0,320,200],[0,194,140,200],[180,194,320,200],[62,100,138,122],[182,100,258,122],[10,150,36,190]]}
 return _solidsN(s)};
const _spawnN=spawnFor;spawnFor=function(to,from){if(to==='wiese')return from==='wald'?[300,34]:from==='museum'?[106,128]:[22,146];if(to==='wald')return[280,330];if(to==='museum')return[160,184];if(to==='hof'&&from==='wiese')return[456,145];return _spawnN(to,from)};
const _objsN=objs;objs=function(s){let O=_objsN(s);if(s==='wiese'||s==='wald'||s==='museum')O=O.filter(o=>!(o.a==='enter'&&o.v==='flur')&&o.a!=='room');if(!NOPEN())return O;const N=natS();
 if(s==='hof'){O.push({rc:[464,128,480,162],ap:[472,145],lab:'Zur Wiese',lp:[456,124],a:'enter',v:'wiese'});if(N.pfl)O.push({rc:[194,160,216,182],ap:[205,188],lab:'Pflegebox',lp:[205,154],a:'pflb',v:''})}
 if(s==='wiese'){O.push({rc:[0,128,12,164],ap:[10,146],lab:'Zum Hof',lp:[24,122],a:'enter',v:'hof'},{rc:[282,0,318,20],ap:[300,26],lab:'Zum Wald',lp:[300,34],a:'enter',v:'wald'},{rc:[86,76,126,118],ap:[106,124],lab:N.mo?'Dorfmuseum':'Alte Scheune',lp:[106,22],a:'enter',v:'museum'},{rc:[350,190,368,216],ap:[359,210],lab:'Angeln',lp:[359,176],a:'angeln',v:''})}
 if(s==='wald'){O.push({rc:[262,346,298,360],ap:[280,350],lab:'Zur Wiese',lp:[280,330],a:'enter',v:'wiese'});if(N.pfl&&Date.now()>=N.pfl.until)O.push({rc:[262,170,298,200],ap:[280,200],lab:'Freilassen',lp:[280,162],a:'pflfrei',v:''})}
 if(s==='museum'){O.push({rc:[140,186,180,200],ap:[160,190],lab:'Raus',lp:[160,180],a:'enter',v:'wiese'},{rc:[60,96,140,124],ap:[100,132],lab:'Vitrinen',lp:[100,92],a:'mus',v:''},{rc:[180,96,260,124],ap:[220,132],lab:null,lp:null,a:'mus',v:''},{rc:[12,74,44,104],ap:[30,112],lab:'Angelrekorde',lp:[28,70],a:'fbook',v:''},{rc:[276,74,308,104],ap:[290,112],lab:'Wildtiere',lp:[292,70],a:'wbook',v:''},{rc:[146,24,174,52],ap:[160,82],lab:'Altes Foto',lp:[160,20],a:'hfoto',v:''});if(!N.rod)O.push({rc:[10,148,36,192],ap:[42,172],lab:'Alte Angel',lp:[24,142],a:'rod',v:''})}
 return O};

/* ---------- Zeichnen: Hilfen ---------- */
function maskPoly(W,H,pts,w){const m=cv(W,H),x=m.getContext('2d');x.strokeStyle='#000';x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i];x.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}const l=pts[pts.length-1];x.lineTo(l[0],l[1]);x.stroke();return x.getImageData(0,0,W,H).data}
function paintMask(x,W,H,M,fn){hdPut(x,0,0,W,H,(i,j)=>{const k=(j*W+i)*4;if(M[k+3]<100)return null;const ed=(i>0&&M[k-1]<100)||(i<W-1&&M[k+7]<100)||(j>0&&M[k-W*4+3]<100)||(j<H-1&&M[k+W*4+3]<100);return fn(i,j,ed)})}
const DIRT=(i,j,ed)=>{if(ed)return[126,98,64];const n=hdNoise(i/3,j/3,7)+(hdH(i,j,2)-.5)*.3;return n<.35?[160,124,82]:n>.75?[196,160,112]:[178,142,96]};
const SNOWD=(i,j,ed)=>ed?[200,210,222]:hdH(i,j,4)<.15?[214,222,232]:[236,241,247];
function waterPx(i,j,ed,fr){if(fr){if(ed)return[150,170,190];const n=hdNoise(i/9,j/4,3);return n<.3?[196,216,232]:n>.7?[236,244,250]:[214,230,242]}if(ed)return[62,98,120];const n=hdNoise(i/10,j/3,5),s=hdH(i,j,8);return s>.985?[200,230,240]:n<.3?[64,118,160]:n>.72?[104,160,196]:[82,138,178]}
function GPS(){const S=season();return{fr:['#80bc56','#6caa48','#5e9a40','#9ad470'],so:GDAY,he:['#9aa64e','#86903f','#6f7a34','#b0b45e'],wi:['#eef3f8','#dde6ef','#cdd8e4','#ffffff']}[S]}
const NTC={};function treeN(v){const S=season(),k=S+v;if(NTC[k])return NTC[k];if(HDON()&&typeof treeHD2==='function'&&typeof TPAL2!=='undefined'&&TPAL2[S])return NTC[k]=treeHD2(S,v?46:40,v?56:48)();return NTC[k]=prop({fr:'treeSp',so:'tree',he:'treeA',wi:'treeW'}[S])}
const FIRP={n:['#0c1e16','#14362a','#1c4834','#265c40','#33714c','#4a8a5c','#6aa676'],he:['#0c1e16','#163428','#1f4630','#2a5a3a','#3a6e44','#548654','#74a06a'],wi:['#0e1e1c','#18342e','#204438','#2c5644','#3a6a52','#5a8670','#7aa08a']};const FIRC={};
function firHD(S,W,H){const k=S+W+'x'+H;if(FIRC[k])return FIRC[k];const c=cv(W,H),x=c.getContext('2d'),P=(FIRP[S]||FIRP.n).map(hxa),cx=W/2,y0=2,yb=H-9,n=5,r=rng(W*7+H),wi=S==='wi',sd=(W+H)%9;
 x.fillStyle='rgba(16,36,20,.3)';x.beginPath();x.ellipse(cx,H-3,W*.34,3,0,0,7);x.fill();
 hdPut(x,Math.round(cx-2),yb-2,4,H-yb-1,(i,j)=>{const t=(i-(cx-2))/4;return t<.4?[122,80,48]:t<.75?[96,60,34]:[70,42,24]});
 const T=[];for(let i=0;i<n;i++){const tb=y0+(yb-y0)*((i+1)/n)+1,tt=Math.max(y0,y0+(yb-y0)*(i/n)-(i?(yb-y0)/n*.55:0));T.push([tt,tb])}
 const maxw=y=>Math.max(1.5,(y-y0)/(yb-y0)*W*.47+1.5);
 const inT=(i,y,dx)=>{const[tt,tb]=T[i];const e=tb+Math.abs(Math.sin(dx*.7+i*1.3))*1.6-.8;if(y<tt||y>e)return 0;const pr=(y-tt)/(tb-tt),hw=maxw(tb)*(.28+.72*Math.pow(pr,.85));return Math.abs(dx)<=hw?{pr,hw}:0};
 const M=new Int8Array(W*H).fill(-1),D=new Float32Array(W*H);
 for(let y=0;y<H;y++)for(let X=0;X<W;X++){const dx=X+.5-cx;for(let i=n-1;i>=0;i--){const q=inT(i,y,dx);if(q){M[y*W+X]=i;D[y*W+X]=dx/q.hw;break}}}
 hdPut(x,0,0,W,H,(X,y)=>{const m=M[y*W+X];if(m<0)return null;const q=D[y*W+X],[tt,tb]=T[m],pr=(y-tt)/(tb-tt);
  let v=.62-q*.28-pr*.22+(hdNoise(X/2.2,y/1.6,sd)-.5)*.5+(hdH(X,y,sd)-.5)*.12;
  if(m>0&&y<T[m-1][1]+2.5&&y>=tt)v-=.18;
  if(wi&&(y===0||M[(y-1)*W+X]<0||(M[(y-1)*W+X]!==m&&q<.6))&&q<.75)return hdH(X,y,3)<.25?[214,228,240]:[244,248,252];
  const idx=Math.max(1,Math.min(6,Math.round(v*6)));return P[idx]});
 hdPut(x,0,0,W,H,(X,y,d,o)=>{if(d[o+3])return null;const nb=(a,b)=>a>=0&&b>=0&&a<W&&b<H&&M[b*W+a]>=0;return(nb(X-1,y)||nb(X+1,y)||nb(X,y-1)||nb(X,y+1))?P[0]:null});
 return FIRC[k]=c}
function fir(x,a,b,h){const S=season(),big=h>=36,W=big?34:28,H=big?56:46;const c=firHD(S,W,H);x.drawImage(c,Math.round(a-W/2),Math.round(b-H+3))}

/* ---------- Wiese ---------- */
function wieseBg(){const m=MAPS2.wiese,c=RB.wiese||(RB.wiese=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(77),S=season(),wi=S==='wi';x.clearRect(0,0,m.w,m.h);
 grassFill(x,0,0,m.w,m.h,r,GPS());
 if(S==='fr'||S==='so')flowersRnd(x,r,14,160,240,130,S==='so'?70:110);if(S==='fr')flowersRnd(x,r,190,40,90,90,30);if(S==='he')for(let i=0;i<300;i++)dot(x,pick(['#c8743c','#d9a040','#a8551e']),r()*520|0,30+r()*270|0,2,1);
 // Wege
 const M=maskPoly(m.w,m.h,[[0,146],[60,146],[106,144],[200,148],[300,140],[300,80],[300,0]],13);paintMask(x,m.w,m.h,M,wi?SNOWD:DIRT);
 const M2=maskPoly(m.w,m.h,[[106,146],[106,120]],12);paintMask(x,m.w,m.h,M2,wi?SNOWD:DIRT);
 const M3=maskPoly(m.w,m.h,[[300,146],[330,160],[359,172],[359,186]],11);paintMask(x,m.w,m.h,M3,wi?SNOWD:DIRT);
 // Teich mit Ufer
 const[cx,cy,rx,ry]=PON;x.fillStyle=wi?'#c8d0d8':'#8a7a62';x.beginPath();x.ellipse(cx,cy+2,rx+5,ry+5,0,0,7);x.fill();x.fillStyle=wi?'#dde4ea':'#c8b48a';x.beginPath();x.ellipse(cx,cy,rx+3,ry+3,0,0,7);x.fill();
 const pm=cv(m.w,m.h),px=pm.getContext('2d');px.fillStyle='#000';px.beginPath();px.ellipse(cx,cy,rx,ry,0,0,7);px.fill();const PM=px.getImageData(0,0,m.w,m.h).data;paintMask(x,m.w,m.h,PM,(i,j,ed)=>waterPx(i,j,ed,wi));
 for(let i=0;i<46;i++){const a=r()*Math.PI*2,R=1.02+r()*.06,sx=cx+Math.cos(a)*rx*R,sy=cy+Math.sin(a)*ry*R;E(x,pick(['#8a8a8a','#a8a8a8','#6a6a6a']),sx,sy,2+r()*2,1.4+r());}
 if(!wi){[[cx-60,cy-20],[cx+40,cy+12],[cx+66,cy-14],[cx-30,cy+22]].forEach(([a,b],i)=>{E(x,'#3d8445',a,b,5,2.6);dot(x,'#2a1d15',a,b-1,3,1);if(i%2){E(x,'#f6ead2',a+1,b-1,2,1.5);dot(x,'#e8b13a',a+1,b-1)}});
  for(const[a,b]of[[cx+rx-14,cy-ry+6],[cx-rx+8,cy+8],[cx+rx-4,cy+14],[cx-rx+20,cy-22]])for(let k=0;k<7;k++){const h=8+r()*8;St(x,S==='he'?'#8a7a3a':'#4f7a34',1,[a+k*2,b,a+k*2+(r()-.5)*3,b-h]);if(k%3===0){Rr(x,'#6a4428',a+k*2-1,b-h-3,2,4)}}}
 // Steg
 Rr(x,'rgba(0,0,0,.25)',PIER[0]+2,PIER[2]+4,PIER[1]-PIER[0],PIER[3]-PIER[2]);for(let y=PIER[2];y<PIER[3];y+=4){Rr(x,'#8a5a34',PIER[0],y,PIER[1]-PIER[0],3);Rr(x,'#b98250',PIER[0],y,PIER[1]-PIER[0],1);dot(x,'#5e3a20',PIER[0]+2,y+1);dot(x,'#5e3a20',PIER[1]-3,y+1)}
 [[PIER[0]-1,PIER[3]-2],[PIER[1]-2,PIER[3]-2],[PIER[0]-1,PIER[2]+12],[PIER[1]-2,PIER[2]+12]].forEach(([a,b])=>{Rr(x,'#5e3a20',a,b,3,7);Rr(x,'#3d2414',a,b+6,3,1)});if(wi)Rr(x,'#f4f8fc',PIER[0],PIER[2],PIER[1]-PIER[0],2);
 // Scheune
 barnDraw(x,S);
 // Bienenkästen von Jonas, Bank
 [[30,276],[50,276]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.2)',a-1,b-1,16,3);Rr(x,'#5e3a20',a,b-4,14,4);Rr(x,'#f2c94c',a,b-14,14,10);Rr(x,'#e8b13a',a,b-10,14,1);Rr(x,'#c98a52',a-1,b-17,16,3);dot(x,'#2a1d15',a+6,b-6,3,1)});
 x.drawImage(prop('bench'),174,214);
 // Bäume am Rand
 const TR={fr:'treeSp',so:'tree',he:'treeA',wi:'treeW'}[S];for(let i=-14;i<520;i+=22){if(i>262&&i<322)continue;x.drawImage(prop(TR),i,-28+(Math.abs(i)%3)*2)}for(let j=18;j<300;j+=30){if(j+12>96&&j+12<170)continue;x.drawImage(prop(TR),-24,j+12)}for(let j=18;j<300;j+=30)x.drawImage(prop(TR),494,j);
 for(let i=0;i<520;i+=18)x.drawImage(prop(S==='he'?'bushA':S==='wi'?'bushW':'bush'),i-4,300);
 signW(x,286,24,'WALD',1);signW(x,34,138,'HOF',-1);
 return c}
function barnDraw(x,S){const[a,b,c2,d]=BARN,w=c2-a,cx=(a+c2)/2,top=46,wi=S==='wi',N=natS();
 x.fillStyle='rgba(20,30,20,.28)';x.beginPath();x.ellipse(cx+4,d+1,w/2+8,6,0,0,7);x.fill();
 // Wand
 hdPut(x,a+6,top,w-12,d-top,(i,j)=>{const pl=Math.floor((i-a)/6),e=(i-a)%6===0;let f=(hdH(pl,3,9)-.5)*.14+(hdNoise(i/3,j/9,4)-.5)*.12;if(e)return[96,40,30];const base=[168,64,46];return base.map(v=>Math.max(0,Math.min(255,v*(1+f))))});
 Rr(x,'#e8e0d0',a+6,top,2,d-top);Rr(x,'#e8e0d0',c2-8,top,2,d-top);
 // Dach (Giebel nach vorn)
 const rf='#4a4f58',rf2='#5d636e',rf3='#3a3e46';Pg(x,rf3,[a-2,top+4,cx,b-2,c2+2,top+4]);hdPut(x,a,b,w,top-b+4,(i,j)=>{const dy=(j-b)/(top-b+2),hw=dy*(w/2+2);if(Math.abs(i-cx)>hw)return null;const row=Math.floor((j-b)/4),sh=((i+row*3)%7===0);let f=(hdH(Math.floor(i/7),row,3)-.5)*.12;const B=j%4===0?[58,62,70]:sh?[70,75,85]:[86+f*80,92+f*80,104+f*80];return B});
 Pg(x,'#e8e0d0',[a-4,top+5,cx,b-4,cx,b-1,a,top+5]);Pg(x,'#e8e0d0',[c2+4,top+5,cx,b-4,cx,b-1,c2,top+5]);if(wi){Pg(x,'#f4f8fc',[a,top+2,cx,b-2,c2,top+2,cx,b+6]);}
 // Heuboden-Tür
 Rr(x,'#e8e0d0',cx-9,top-18,18,16);Rr(x,'#8a3a2a',cx-7,top-16,14,14);St(x,'#e8e0d0',1.4,[cx-7,top-16,cx+7,top-2]);St(x,'#e8e0d0',1.4,[cx+7,top-16,cx-7,top-2]);Rr(x,'#5a3820',cx-1,top-24,2,6);
 // Tor
 Rr(x,'#e8e0d0',cx-22,top+28,44,d-top-28);Rr(x,'#7a2e22',cx-20,top+30,19,d-top-30);Rr(x,'#7a2e22',cx+1,top+30,19,d-top-30);for(const o of[-20,1]){St(x,'#e8e0d0',1.6,[cx+o,top+30,cx+o+19,d]);St(x,'#e8e0d0',1.6,[cx+o+19,top+30,cx+o,d])}dot(x,'#2a1d15',cx-3,top+48,2,3);dot(x,'#2a1d15',cx+1,top+48,2,3);
 // Fenster
 for(const fx of[a+14,c2-30]){Rr(x,'#e8e0d0',fx,top+14,16,14);Rr(x,N.mo?'#f6d98a':'#5a6a7a',fx+2,top+16,12,10);Rr(x,'#e8e0d0',fx+7,top+16,2,10);Rr(x,'#e8e0d0',fx+2,top+20,12,1);if(!N.mo)dot(x,'#8aa0b4',fx+3,top+17,3,2)}
 // Laterne + Schild
 Rr(x,'#2a2a30',cx+26,top+18,6,8);Rr(x,'#f6d98a',cx+27,top+19,4,5);
 const t=N.mo?'DORFMUSEUM':'SCHEUNE',tw=t.length*4+8;Rr(x,'#5a3820',cx-tw/2,top+19,tw,9);Rr(x,'#c98a52',cx-tw/2+1,top+20,tw-2,7);ptxt(x,t,cx-tw/2+4,top+21,'#2a1d15');
 // Sockel, Fässer, Heu
 Rr(x,'#8a8478',a+6,d-3,w-12,3);Rr(x,'#e8c45a',a-6,d-14,14,12);Rr(x,'#c8a040',a-6,d-8,14,1);dot(x,'#f6dc8a',a-4,d-13,8,1);Rr(x,'#7a4a26',c2-6,d-16,12,14);Rr(x,'#5a3820',c2-6,d-12,12,1);Rr(x,'#5a3820',c2-6,d-6,12,1)}

/* ---------- Wald ---------- */
function waldBg(){const m=MAPS2.wald,c=RB.wald||(RB.wald=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(313),S=season(),wi=S==='wi';x.clearRect(0,0,m.w,m.h);
 const P0={fr:['#5f9a40','#4f8a36','#3f7a2e','#7ab456'],so:['#4f8a36','#437a30','#366a28','#66a048'],he:['#7a7a3a','#6a6a30','#5a5a28','#8f8a44'],wi:['#e6ecf2','#d4dde8','#c4cfdc','#f6f9fc']}[S];grassFill(x,0,0,m.w,m.h,r,P0);
 // Lichtung
 hdPut(x,160,115,240,140,(i,j,d,k)=>{const q=((i-280)/118)**2+((j-185)/66)**2,e=1-q+(hdNoise(i/6,j/6,9)-.5)*.5;if(e<=0)return null;const f=1+Math.min(1,e*2.2)*.13;return[d[k]*f*.97,d[k+1]*f,d[k+2]*f*.9].map(v=>Math.min(255,v))});
 if(!wi)for(let i=0;i<420;i++){const a=r()*560|0,b=r()*360|0;dot(x,S==='he'?pick(['#c8743c','#a8551e','#d9a040','#8a4420']):pick(['#2f5a26','#6a8a3a','#3a6a2a']),a,b,2,1)}
 if(S==='fr')flowersRnd(x,r,190,140,180,90,40);
 const M=maskPoly(m.w,m.h,[[280,360],[284,300],[270,250],[280,200]],13);paintMask(x,m.w,m.h,M,wi?SNOWD:DIRT);
 // Bach
 const BM=maskPoly(m.w,m.h,BROOK,13);paintMask(x,m.w,m.h,BM,(i,j,ed)=>waterPx(i,j,ed,wi));for(let i=0;i<BROOK.length-1;i+=1){const[a,b]=BROOK[i];E(x,'#8a8a8a',a-8,b+6,2.4,1.6);E(x,'#a8a8a8',a+9,b+2,2,1.4)}
 // Farn, Moos, Stümpfe, Pilzkreis
 const fern=(a,b)=>{if(wi)return;for(let k=-3;k<=3;k++){St(x,S==='he'?'#a8862c':'#3d7a34',1.2,[a,b,a+k*2,b-6+Math.abs(k),a+k*3.4,b-3+Math.abs(k)*.4])}};
 for(let i=0;i<40;i++){const a=40+r()*480|0,b=50+r()*290|0;if((a-280)**2/110**2+(b-185)**2/60**2<1)continue;fern(a,b)}
 [[120,240],[430,300],[200,90]].forEach(([a,b])=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(a,b+1,8,3,0,0,7);x.fill();Rr(x,'#6e4022',a-6,b-6,12,7);E(x,'#c98a52',a,b-6,6,2.4);E(x,'#a8693a',a,b-6,3,1.2);if(wi)E(x,'#f4f8fc',a,b-7,6,2)});
 if(!wi)for(let k=0;k<9;k++){const a=Math.cos(k/9*Math.PI*2),b=Math.sin(k/9*Math.PI*2);const px=330+a*14,py=232+b*7;Rr(x,'#efe4c8',px-1,py-2,2,3);E(x,'#c8462c',px,py-2,2.6,1.6);dot(x,'#f4f0e9',px-1,py-3)}
 // umgestürzter Baum
 Rr(x,'rgba(0,0,0,.2)',172,212,44,4);Rr(x,'#6e4022',170,202,46,10);Rr(x,'#8a5a34',170,202,46,3);E(x,'#c98a52',216,207,3,5);E(x,'#8a5a34',216,207,1.6,3);if(!wi){dot(x,'#5f9a3a',180,201,6,2);dot(x,'#5f9a3a',198,201,4,2)}else Rr(x,'#f4f8fc',170,200,46,3);
 // Rand: dichter Wald
 for(let i=-20;i<580;i+=16){fir(x,i,26+(i%3)*3,34);}for(let j=40;j<360;j+=18){fir(x,8+(j%3)*3,j,30);fir(x,550-(j%3)*3,j,30)}for(let i=-10;i<580;i+=18){if(i>246&&i<314)continue;fir(x,i,362,30)}
 signW(x,252,344,'WIESE',-1);
 return c}

/* ---------- Museum ---------- */
function museumBg(){const m=MAPS2.museum,c=RB.museum||(RB.museum=cv(m.w,m.h)),x=c.getContext('2d'),N=natS();x.clearRect(0,0,m.w,m.h);
 hdPut(x,0,0,m.w,70,(i,j)=>{const pl=Math.floor(i/10),e=i%10===0;let f=(hdH(pl,1,4)-.5)*.16+(hdNoise(i/4,j/12,6)-.5)*.1-(j/70)*.08;if(e)return[90,58,36];return[176,120,76].map(v=>v*(1+f))});
 Rr(x,'#5a3820',0,0,320,6);for(const bx of[0,106,212,314])Rr(x,'#6e4022',bx,0,6,70);Rr(x,'#5a3820',0,66,320,4);
 hdPut(x,0,70,m.w,130,(i,j)=>{const row=Math.floor((j-70)/8),off=(row%2)*17,e=(j-70)%8===0||((i+off)%34===0);let f=(hdH(Math.floor((i+off)/34),row,2)-.5)*.14+(hdNoise(i/8,j/3,3)-.5)*.08;if(e)return[110,70,42];return[188,138,90].map(v=>v*(1+f))});
 Rr(x,'#4a2a16',0,0,6,200);Rr(x,'#4a2a16',314,0,6,200);Rr(x,'#4a2a16',0,196,140,4);Rr(x,'#4a2a16',180,196,140,4);
 Rr(x,'#8f3528',110,150,100,30);Rr(x,'#b5483a',112,152,96,26);Rr(x,'#e8c45a',112,152,96,1);Rr(x,'#e8c45a',112,177,96,1);
 // Wandnischen oben (6)
 const slot=(k,a,b)=>{x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(a+6,b+12,6,1.6,0,0,7);x.fill();if(N.mus[k])x.drawImage(artIcon(k),a,b);else{x.globalAlpha=.14;x.drawImage(artIcon(k),a,b);x.globalAlpha=1}};
 for(let i=0;i<6;i++){const a=20+i*50+(i>2?20:0),b=26;Rr(x,'#5a3820',a-6,b-8,26,24);Rr(x,'#d8c8a8',a-4,b-6,22,20);Rr(x,'#c0b090',a-4,b+10,22,4);slot(AKEYS[i],a+1,b-2);Rr(x,'#e8e0d0',a-2,b+16,18,3)}
 // Foto von Tante Hilde
 Rr(x,'#c9a040',146,22,28,30);Rr(x,'#e8dcc4',148,24,24,26);Rr(x,'#b8a888',150,26,20,22);E(x,'#8a7a62',160,32,4,4);Rr(x,'#8a7a62',154,36,12,12);E(x,'#a8693a',165,44,4,3);
 // Vitrinentische (2 x 6)
 for(const[t0,off]of[[62,6],[182,12]]){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(t0+2,124,76,4);Rr(x,'#5a3820',t0,108,76,16);Rr(x,'#7a4a26',t0,108,76,3);Rr(x,'#3a2416',t0+4,120,4,6);Rr(x,'#3a2416',t0+68,120,4,6);Rr(x,'#d8ecf2',t0+2,96,72,14);
  for(let i=0;i<6;i++){const k=AKEYS[off+i];slot(k,t0+1+i*12,97)}Rr(x,'#ffffff',t0+4,96,30,1);Rr(x,'rgba(255,255,255,.35)',t0+2,96,72,4);Rr(x,'#5a3820',t0,94,76,2)}
 // Tafeln links/rechts
 Rr(x,'#5a3820',12,74,32,30);Rr(x,'#e8dcc4',14,76,28,26);let fy=78;Object.keys(FSH).forEach((k,i)=>{if(N.fb[k])x.drawImage(fishI(k),15+(i%2)*13,fy+Math.floor(i/2)*6)});
 Rr(x,'#5a3820',276,74,32,30);Rr(x,'#e8dcc4',278,76,28,26);Object.keys(WILD).forEach((k,i)=>{const s=wSpr(k,0,0),sc=Math.min(1,10/Math.max(s.width,s.height));if(N.wb[k]){x.drawImage(s,279+(i%3)*9,78+Math.floor(i/3)*8,s.width*sc,s.height*sc)}else{Rr(x,'#c8bca4',281+(i%3)*9,80+Math.floor(i/3)*8,5,5)}});
 if(!N.rod){St(x,'#8a5a34',2,[16,190,30,150]);St(x,'#c8c8c8',.6,[30,150,34,178]);E(x,'#5a5a64',20,180,3,3)}
 Rr(x,'#e8c45a',14,150,1,1);return c}
const _roomBgN=roomBg;roomBg=function(s){return s==='wiese'?wieseBg():s==='wald'?waldBg():s==='museum'?museumBg():_roomBgN(s)};

/* ---------- Hof: Weg zur Wiese ---------- */
function natHof(){if(!HB||!NOPEN())return;const x=HB.getContext('2d'),r=rng(19),S=season(),TR={fr:'treeSp',so:'tree',he:'treeA',wi:'treeW'}[S];grassFill(x,452,118,28,48,r,GPS());cobble(x,r,452,140,28,10);Rr(x,'#8a7a62',452,139,28,1);Rr(x,'#8a7a62',452,150,28,1);x.drawImage(prop(TR),462,90);x.drawImage(prop(TR),462,150)}
const _hofBgN=hofBg;hofBg=function(){const r=_hofBgN.apply(this,arguments);try{natHof()}catch(e){}return r};
SGN.hof=(f=>()=>f().concat(NOPEN()?[[446,138,'WIESE',1]]:[]))(SGN.hof);

/* ---------- Tagesfunde ---------- */
const ZON={wiese:[[20,170,250,290],[190,40,270,128],[440,40,496,190],[30,40,180,130]],wald:[[40,50,520,330]]};
function natDay(){const N=natS(),d=dayK();if(N.day!==d){N.day=d;N.got=[];N.hurt=null;const r=rng(hsh('hurt'+d));if(!N.pfl&&r()<.4)N.hurt={k:['kitz','fuchs','eichh','hase'][Math.floor(r()*4)],x:0,y:0};save()}return N}
const SPC={};
function spots(sc){const N=natDay(),key=sc+N.day+season();if(!SPC[key]){const r=rng(hsh(key)),g=grid(sc),L=[],S=season(),kinds=Object.keys(NATI).filter(k=>NATI[k].sc.includes(sc)&&NATI[k].sea.includes(S));const n=sc==='wald'?6:5;let t=0;
  const rp=()=>{const Z=ZON[sc][Math.floor(r()*ZON[sc].length)];return[Z[0]+r()*(Z[2]-Z[0])|0,Z[1]+r()*(Z[3]-Z[1])|0]};
  while(L.length<n&&kinds.length&&t++<400){const[x,y]=rp();if(!freeAt(g,x,y)||L.some(q=>(q.x-x)**2+(q.y-y)**2<900))continue;L.push({id:sc+L.length,x,y,k:kinds[Math.floor(r()*kinds.length)]})}
  if(sc==='wald'){let i=0;t=0;while(i<3&&t++<400){const[x,y]=rp();if(!freeAt(g,x,y)||L.some(q=>(q.x-x)**2+(q.y-y)**2<900))continue;L.push({id:'dig'+i,x,y,k:'dig'});i++}
   t=0;while(t++<400){const[x,y]=rp();if(freeAt(g,x,y)&&!L.some(q=>(q.x-x)**2+(q.y-y)**2<900)){L.push({id:'hurt',x,y,k:'hurt'});break}}}
  SPC[key]=L}
 return SPC[key].filter(q=>!N.got.includes(q.id)&&(q.k!=='hurt'||(N.hurt&&!N.pfl)))}
let NPEND=null;const NFX=[];
function natTake(q){const N=natS();if(q.k==='hurt'){openD('hurt');return}N.got.push(q.id);
 if(q.k==='dig'){const r=Math.random();for(let i=0;i<10;i++)NFX.push({x:q.x,y:q.y-2,vx:rnd(-20,20),vy:rnd(-40,-15),t:0,d:.7,c:'#8a6a42'});
  if(r<.58){const k=artPick('w'),neu=artGet(k);D=null;openD('fund',k);if(D)D.neu=neu;renderD()}else if(r<.85){const S=season(),ks=Object.keys(NATI).filter(k=>NATI[k].sc.includes('wald')&&NATI[k].sea.includes(S)),k=pick(ks.length?ks:['zapfen']),n=rint(2,3);N.inv[k]=(N.inv[k]||0)+n;toast(`Ausgegraben: ${n} ${NATI[k].n}.`)}else{const o=lv(G.ans);G.ans+=1;lvlCheck(o);toast('Nur eine alte Blechdose. Du nimmst sie mit, damit der Wald sauber bleibt. +1 Ansehen.')}}
 else{N.inv[q.k]=(N.inv[q.k]||0)+1;toast(`+1 ${NATI[q.k].n}`);for(let i=0;i<3;i++)FX.push({k:'h',x:q.x+rnd(-4,4),y:q.y-8,vy:-16,t:0,d:.6,sc:scene});if(typeof wkProg==='function')wkProg('sam',1)}
 save();hud();labels()}

/* ---------- Wildtiere bewegen ---------- */
let NWA=[],NWsc='',NWph='',NWlast=0;
function wildSpawn(){NWA=[];NWsc=scene;NWph=phase();const S=season(),g=grid(scene);
 for(const k in WILD){const W=WILD[k];if(!W.sc.includes(scene)||!W.ph.includes(phase())||(W.sea&&!W.sea.includes(S)))continue;if(Math.random()>.62)continue;
  if(W.tree){if(scene!=='wald')continue;const t=pick(WT);NWA.push({k,x:t[0]+(k==='specht'?4:0),y:t[1]-(k==='specht'?14:30),st:1,fl:0,tr:1});continue}
  if(W.pond){NWA.push({k,x:PON[0]-PON[2]+6,y:PON[1]-6,st:1,fl:0});continue}
  for(let t=0;t<60;t++){const Z=ZON[scene][Math.floor(Math.random()*ZON[scene].length)],x=rnd(Z[0],Z[2]),y=rnd(Z[1],Z[3]);if(freeAt(g,x,y)&&Math.hypot(x-P.x,y-P.y)>90){NWA.push({k,x,y,tx:x,ty:y,t:rnd(1,3),fl:0,run:0,f:0});break}}}}
function wildUpd(dt){if(NWsc!==scene||NWph!==phase())wildSpawn();const g=grid(scene);
 NWA.forEach(a=>{if(a.gone)return;const d=Math.hypot(a.x-P.x,a.y-P.y);
  if(a.st){if(d<30||a.run){a.run=1;a.al=(a.al==null?1:a.al)-dt*1.6;if(a.al<=0)a.gone=1}return}
  if(d<36&&!a.run){a.run=1;const ang=Math.atan2(a.y-P.y,a.x-P.x);a.tx=a.x+Math.cos(ang)*110;a.ty=a.y+Math.sin(ang)*110;a.t=3}
  a.t-=dt;if(a.t<=0&&!a.run){a.t=rnd(2,5);if(Math.random()<.55){a.tx=a.x+rnd(-50,50);a.ty=a.y+rnd(-30,30)}else{a.tx=a.x;a.ty=a.y}}
  const dx=a.tx-a.x,dy=a.ty-a.y,L=Math.hypot(dx,dy),sp=((WILD[a.k]||{}).sp||25)*(a.run?3:1);
  if(L>1){const nx=a.x+dx/L*sp*dt,ny=a.y+dy/L*sp*dt;if(freeAt(g,nx,ny)){a.x=nx;a.y=ny;a.mv=1;if(Math.abs(dx)>.5)a.fl=dx<0}else{a.tx=a.x;a.ty=a.y;a.mv=0;if(a.run)a.gone=1}}else{a.mv=0;if(a.run){a.gone=1}}
  if(a.run&&(a.x<20||a.y<20||a.x>MAPS2[scene].w-20||a.y>MAPS2[scene].h-20))a.gone=1});
 NWA=NWA.filter(a=>!a.gone||a.al>0)}
function wildSeen(k){const N=natS(),neu=!N.wb[k];N.wb[k]=(N.wb[k]||0)+1;if(neu){G.herz+=3;RB.museum=null}save();hud();return neu}

/* ---------- Zeichnen pro Bild ---------- */
const _mlN=moreList;moreList=function(list){_mlN(list);const now=performance.now(),dt=Math.min(.1,(now-(NWlast||now))/1000);NWlast=now;
 if(scene==='hof'&&natS().pfl){const N=G.nat,rd=Date.now()>=N.pfl.until;list.push({y:182,f:()=>{X.fillStyle='rgba(0,0,0,.22)';X.fillRect(194,180,22,3);Rr(X,'#8a5a34',194,164,22,17);Rr(X,'#b98250',194,164,22,2);for(let i=196;i<214;i+=4)Rr(X,'#6b4428',i,167,2,12);Rr(X,'#e8d3a8',196,160,18,5);if(!N.pfl.lead){const s=wSpr(N.pfl.k,0,0);X.drawImage(s,205-s.width/2,166-s.height+2,s.width,Math.min(s.height,10))}if(rd&&!N.pfl.lead)bub(205,158,'!',Math.round(Math.sin(now/220)*1.5))}})}
 if(!['wiese','wald'].includes(scene))return;
 if(NPEND&&NPEND.sc===scene&&Math.hypot(P.x-NPEND.x,P.y-NPEND.y)<16){const q=spots(scene).find(z=>z.id===NPEND.id);NPEND=null;if(q)natTake(q)}
 // Bäume im Wald (Tiefe)
 if(scene==='wald')WT.forEach(([a,b,v],i)=>{list.push({y:b,f:()=>{if(i%3===1){fir(X,a,b,38);return}const t=treeN(v);X.fillStyle='rgba(15,30,15,.28)';X.beginPath();X.ellipse(a,b,14,4,0,0,7);X.fill();X.drawImage(t,Math.round(a-t.width/2),Math.round(b-t.height+4))}})});
 if(scene==='wald'){const t=treeN(1);list.push({y:102,f:()=>{X.fillStyle='rgba(15,30,15,.3)';X.beginPath();X.ellipse(280,102,26,6,0,0,7);X.fill();X.save();X.translate(280,104);X.drawImage(t,-t.width,-t.height*2+6,t.width*2,t.height*2);X.restore()}})}
 if(scene==='wiese')[[230,98,0],[460,220,1]].forEach(([a,b,v])=>list.push({y:b,f:()=>{const t=treeN(v);X.fillStyle='rgba(15,30,15,.25)';X.beginPath();X.ellipse(a,b,14,4,0,0,7);X.fill();X.drawImage(t,Math.round(a-t.width/2),Math.round(b-t.height+4))}}));
 // Funde
 spots(scene).forEach(q=>{const b=Math.round(Math.sin(now/300+q.x)*1);list.push({y:q.y,f:()=>{if(q.k==='dig'){E(X,'#6e4a2a',q.x,q.y,6,2.4);E(X,'#8a6a42',q.x-2,q.y-1,3,1.6);E(X,'#8a6a42',q.x+3,q.y-1,2,1.2);if((now/200|0)%6===0)dot(X,'#ffffff',q.x+2,q.y-5,1,1);dot(X,'#fff2b0',q.x-1+((now/400|0)%3),q.y-4+b)}
   else if(q.k==='hurt'){const N=natS(),s=wSpr(N.hurt.k,0,0);X.fillStyle='rgba(0,0,0,.2)';X.fillRect(q.x-6,q.y-1,12,2);X.drawImage(s,Math.round(q.x-s.width/2),Math.round(q.y-s.height+2));bub(q.x,q.y-s.height-2,'!',b)}
   else{const s=natIcon(q.k);X.fillStyle='rgba(0,0,0,.18)';X.fillRect(q.x-4,q.y,8,2);X.drawImage(s,Math.round(q.x-5),Math.round(q.y-10+b));if((now/260+q.x|0)%9===0)dot(X,'#ffffff',q.x+3,q.y-11)}}})});
 // Wildtiere
 wildUpd(dt);NWA.forEach(a=>{list.push({y:a.y,f:()=>{const s=wSpr(a.k,a.mv?(Math.floor(now/160)%2):0,a.fl);if(a.al!=null)X.globalAlpha=Math.max(0,a.al);if(!a.tr){X.fillStyle='rgba(0,0,0,.2)';X.fillRect(Math.round(a.x-s.width/3),Math.round(a.y-1),Math.round(s.width*2/3),2)}X.drawImage(s,Math.round(a.x-s.width/2),Math.round(a.y-s.height+1));X.globalAlpha=1}})});
 // Glühwürmchen
 if(scene==='wald'&&(phase()==='abend'||phase()==='nacht')&&season()!=='wi')for(let i=0;i<14;i++){const a=80+((i*97)%400)+Math.sin(now/1300+i)*20,b=80+((i*53)%240)+Math.cos(now/1100+i*2)*14,on=(Math.sin(now/400+i*1.7)+1)/2;list.push({y:999,f:()=>{X.globalAlpha=on;dot(X,'#f6f29a',Math.round(a),Math.round(b),1,1);X.globalAlpha=on*.3;E(X,'#f6f29a',a,b,3,3);X.globalAlpha=1}})}
 // Staub
 for(let i=NFX.length-1;i>=0;i--){const p=NFX[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt;if(p.t>p.d){NFX.splice(i,1);continue}list.push({y:999,f:()=>dot(X,p.c,Math.round(p.x),Math.round(p.y),2,2)})}
 // Angeln
 if(scene==='wiese'&&D&&D.k==='angeln'&&D.fs&&D.fs!=='idle'){const bx=PON[0]-32,by=PIER[3]+16,bite=D.fs==='bite',reel=D.fs==='reel',bob=bite?3+Math.round(Math.sin(now/60)*2):Math.round(Math.sin(now/500)*1);list.push({y:998,f:()=>{X.strokeStyle='#5a3820';X.lineWidth=1.4;X.beginPath();X.moveTo(P.x+4,P.y-14);X.lineTo(P.x+10,P.y-30);X.stroke();X.strokeStyle='rgba(240,240,240,.8)';X.lineWidth=.6;X.beginPath();X.moveTo(P.x+10,P.y-30);X.quadraticCurveTo(bx,P.y-20,bx,by+bob-3);X.stroke();if(!reel){Rr(X,'#d43a2a',bx-1,by+bob-3,3,2);Rr(X,'#f4f0e9',bx-1,by+bob-1,3,2);if(bite||(now/700|0)%3===0){X.strokeStyle='rgba(255,255,255,.5)';X.beginPath();X.ellipse(bx,by+2,4+((now/90)%6),1.6,0,0,7);X.stroke()}}}})}};
const _tapWN=tapWorld;tapWorld=function(x,y){if((scene==='wiese'||scene==='wald')&&NOPEN()&&!(typeof BM!=='undefined'&&BM)){
  const a=NWA.find(q=>!q.gone&&WILD[q.k]&&Math.abs(q.x-x)<12&&y>q.y-18&&y<q.y+5);if(a){const W=WILD[a.k],neu=wildSeen(a.k);toast((neu?'Neu im Wildtier-Buch: ':'')+W.t+(neu?' +3 Herzen.':''));a.run=1;if(!a.st){const ang=Math.atan2(a.y-P.y,a.x-P.x);a.tx=a.x+Math.cos(ang)*120;a.ty=a.y+Math.sin(ang)*120}return}
  const q=spots(scene).find(z=>Math.abs(z.x-x)<11&&y>z.y-14&&y<z.y+6);if(q){if(Math.hypot(P.x-q.x,P.y-q.y)<20){natTake(q);return}NPEND={sc:scene,id:q.id,x:q.x,y:q.y};return _tapWN(q.x,q.y+2)}}
 return _tapWN(x,y)};
const _enterN=enter;enter=function(to,pos){NPEND=null;if(to!==scene)NWsc='';if(to==='wiese'||to==='wald'||to==='museum')RB[to]=null;const r=_enterN(to,pos);if(to==='museum'){setTimeout(()=>{const N=natS();if(!N.mo&&scene==='museum'){N.mo=1;RB.wiese=null;save();openD('mus0')}},800)}return r};

/* ---------- Dialoge: Fund, verletztes Tier, Pflege ---------- */
DLG.fund=k=>{const A=FUND[k];if(!A)return'';return`<div class="dh"><img class="por" src="${up4(artIcon(k),'a'+k)}" alt=""><div><h2>${esc(A.n)}</h2><div class="mut" style="color:${RCOL[A.r]}">${RN[A.r]}</div></div></div><p>${D.neu?'Ein Fundstück! ':''}${esc(A.d)}</p><p class="mut">Es liegt jetzt in deiner Tasche. ${natS().mo?'Im Dorfmuseum in der alten Scheune kannst du es ausstellen.':'In der alten Scheune hinter dem Tierheim ist Platz für so etwas.'}</p><div class="btns"><button class="px alt" data-a="dclose">Schön</button></div>`};
const HURT={kitz:['ein Rehkitz','Rehkitz','Es liegt still im Farn und kann ein Hinterbein nicht belasten.'],fuchs:['einen Fuchswelpen','Fuchswelpe','Er hat sich in einem alten Drahtzaun verfangen und humpelt.'],eichh:['ein junges Eichhörnchen','Eichhörnchen','Es ist aus dem Nest gefallen und zittert.'],hase:['ein Wildkaninchen','Wildkaninchen','Es hat eine kleine Wunde am Ohr und ist sehr schwach.']};
DLG.hurt=()=>{const N=natS();if(!N.hurt)return'';const h=HURT[N.hurt.k];return`<div class="dh"><img class="por" src="${up4(wSpr(N.hurt.k,0,0),'w'+N.hurt.k)}" alt=""><div><h2>Ein verletztes Wildtier</h2><div class="mut">${esc(h[1])}</div></div></div><p>Du findest ${esc(h[0])}. ${esc(h[2])}</p><p class="mut">Du kannst es mitnehmen und in einer Pflegebox im Hof gesund pflegen. Das dauert zwei Stunden und kostet 10 Futter. Danach bringst du es zurück in den Wald.</p><div class="btns"><button class="px grn" data-a="hurtok"${G.futter<10?' disabled':''}>Mitnehmen und pflegen</button><button class="px alt" data-a="dclose">Lieber nicht stören</button></div>`};
H.hurtok=()=>{const N=natS();if(!N.hurt||N.pfl||G.futter<10)return;G.futter-=10;N.pfl={k:N.hurt.k,until:Date.now()+2*36e5,at:Date.now()};N.hurt=null;N.got.push('hurt');save();hud();labels();closeD();toast(`Du trägst ${HURT[N.pfl.k][0]} vorsichtig zum Tierheim. Die Pflegebox steht im Hof.`)};
DLG.pflb=()=>{const N=natS(),p=N.pfl;if(!p)return'';const h=HURT[p.k],rd=Date.now()>=p.until;return`<div class="dh"><img class="por" src="${up4(wSpr(p.k,0,0),'w'+p.k)}" alt=""><div><h2>Pflegebox</h2><div class="mut">${esc(h[1])}</div></div></div><p>${rd?'Es ist wieder gesund und munter und kratzt schon an der Box. Bring es zurück in den Wald und lass es auf der Lichtung frei.':'Es schläft viel und frisst gut. Noch '+cdTxt(p.until-Date.now())+', dann ist es wieder fit.'}</p><p class="mut">Wildtiere gehören in die Natur. Darum werden sie nicht vermittelt, sondern ausgewildert.</p>`};
H.pflb=()=>openD('pflb');
H.pflfrei=()=>{const N=natS(),p=N.pfl;if(!p||Date.now()<p.until)return;const k=p.k==='kitz'?'reh':p.k;N.pfl=null;N.rel=(N.rel||0)+1;wildSeen(k);const r=vqRew({herz:10,ans:5,taler:20});NWA.push({k:p.k,x:280,y:196,tx:280,ty:60,t:9,run:1,fl:0,f:0});save();hud();labels();openD('frei');D.txt=`Du öffnest die Box. ${HURT[p.k][1]} schnuppert, zögert, dreht sich noch einmal zu dir um und verschwindet dann im Wald. (${r})`;renderD()};
DLG.frei=()=>`<h2>Ausgewildert</h2><p>${esc(D.txt||'')}</p><p class="mut">Ausgewilderte Tiere: ${natS().rel||0}</p><div class="btns"><button class="px alt" data-a="dclose">Mach's gut!</button></div>`;
H.pflb2=H.pflb;
// Zeitanzeige: Pflege fertig
setInterval(()=>{try{const N=G&&G.nat;if(N&&N.pfl&&!N.pfl.msg&&Date.now()>=N.pfl.until){N.pfl.msg=1;save();toast(`${HURT[N.pfl.k][1]} ist wieder gesund. Nimm es an der Pflegebox an die Leine und bring es in den Wald.`);labels()}}catch(e){}},10000);

/* ---------- Angeln ---------- */
const FSH={
 rotauge:{n:'Rotauge',r:'g',c:['#b8c0c8','#c8462c'],cm:[12,25]},
 barsch:{n:'Barsch',r:'g',c:['#9aa64e','#2a3a20'],cm:[15,32]},
 rotfeder:{n:'Rotfeder',r:'g',c:['#c8b070','#d9762a'],cm:[12,28]},
 schleie:{n:'Schleie',r:'s',c:['#5f7034','#c8a040'],cm:[20,42]},
 karpfen:{n:'Karpfen',r:'s',c:['#b8862c','#7a5a20'],cm:[30,62],sea:['fr','so','he']},
 aal:{n:'Aal',r:'s',c:['#4a4a3a','#8a8a6a'],cm:[40,85],ph:['abend','nacht'],eel:1},
 hecht:{n:'Hecht',r:'e',c:['#6a8a4a','#d9d0a0'],cm:[50,105]},
 wels:{n:'Wels',r:'e',c:['#5a5048','#8a7a6a'],cm:[60,140],ph:['abend','nacht'],sea:['so','he']},
 goldschleie:{n:'Goldschleie',r:'l',c:['#f2c14e','#e8762a'],cm:[25,42]}};
const JUNK={stiefel:'Ein alter Gummistiefel. Der kommt in den Müll. +1 Ansehen.',ast:'Ein moosiger Ast. Den legst du ans Ufer.',dose:'Eine rostige Dose. Gut, dass sie aus dem Wasser ist. +1 Ansehen.'};
const FIC={};function fishI(k){if(FIC[k])return FIC[k];const F=FSH[k];return FIC[k]=bake(13,6,x=>{if(F.eel){St(x,F.c[0],2.4,[1,3,6,1,12,3])}else{E(x,F.c[0],6.6,3,4.4,2.2);Pg(x,F.c[0],[3,3,0,.5,0,5.5]);E(x,F.c[1],7,4,2.6,.9)}},[F.c[0],F.c[1]],x=>{dot(x,'#2a1d15',F.eel?11:9,2);if(k==='barsch')[5,7].forEach(a=>dot(x,'#2a3a20',a,1,1,3))})}
const FW={g:58,s:24,e:8,l:1.4};
function fishPick(){const S=season(),ph=phase(),L=Object.keys(FSH).filter(k=>{const f=FSH[k];return(!f.sea||f.sea.includes(S))&&(!f.ph||f.ph.includes(ph))});const N=natS(),r0=Math.random();
 if(r0<.03&&!N.art.flasche&&!N.mus.flasche)return{art:'flasche'};if(r0<.05)return{art:pick(['schluessel','glasperle','taschenuhr'])};if(r0<.13)return{junk:pick(Object.keys(JUNK))};
 let t=0;L.forEach(k=>t+=FW[FSH[k].r]);let r=Math.random()*t;for(const k of L){r-=FW[FSH[k].r];if(r<=0)return{f:k}}return{f:L[0]}}
const FZ={g:[.30,2,1],s:[.22,3,1.3],e:[.16,3,1.7],l:[.11,4,2.1]};
H.angeln=()=>{const N=natS();if(!N.rod){openD('norod');return}openD('angeln');if(D){D.fs='idle';renderD()}};
DLG.norod=()=>`<h2>Angelteich</h2><p>Ein schöner, stiller Teich mit Seerosen. Hier gibt es bestimmt Fische. Aber ohne Angel geht das nicht.</p><p class="mut">In der alten Scheune lehnt vielleicht noch eine von Tante Hilde.</p>`;
H.rod=()=>{const N=natS();N.rod=1;RB.museum=null;save();labels();openD('rod0')};
DLG.rod0=()=>`<h2>Tante Hildes Angel</h2><p>Eine alte Bambusangel. Am Griff ist ein Zettel festgeklebt: „Nur so viele, wie die Katzen essen. Den Rest zurück. H.“</p><p class="mut">Jetzt kannst du am Steg im Angelteich angeln.</p><div class="btns"><button class="px alt" data-a="dclose">Mitnehmen</button></div>`;
DLG.angeln=()=>{const N=natS(),w=typeof wxNow==='function'?wxNow():'sonne';
 if(season()==='wi')return`<h2>Angelteich</h2><p>Der Teich ist zugefroren. Unter dem Eis ruhen die Fische. Im Frühling kannst du wieder angeln.</p>`;
 if(w==='gewitter')return`<h2>Angelteich</h2><p>Bei Gewitter mit einer langen Angel am Wasser? Lieber nicht. Warte, bis es vorbei ist.</p>`;
 const st=D.fs||'idle',head='<h2>Angeln</h2>';
 if(st==='idle')return head+`<p>Du sitzt am Ende des Stegs. Das Wasser ist ruhig${w==='regen'?', und der Regen macht die Fische hungrig':''}.</p><p class="mut">Wirf aus und warte. Wenn die Pose untertaucht, tippe sofort. Beim Einholen tippst du, wenn der Strich im grünen Feld ist.</p><div class="btns"><button class="px grn" data-a="fcast">Auswerfen</button></div>${fbSum()}`;
 if(st==='wait')return head+`<p>Die Pose schaukelt auf dem Wasser … Geduld.</p><div class="fbob"><i></i></div><div class="btns"><button class="px alt" data-a="fstop">Einholen</button></div>`;
 if(st==='bite')return head+`<p><b>Es zieht!</b></p><div class="btns"><button class="px grn fbig" data-a="fhit">Anschlagen!</button></div>`;
 if(st==='reel'){const z=D.z;return head+`<p>Einholen … ${D.h} von ${D.need}${D.miss?` · daneben: ${D.miss}`:''}</p><div class="fbar"><b style="left:${z*100}%;width:${D.zw*100}%"></b><i id="fmk"></i></div><div class="btns"><button class="px grn fbig" data-a="freel">Jetzt!</button></div>`}
 if(st==='lost')return head+`<p>${esc(D.lm||'Weg ist er.')}</p><div class="btns"><button class="px grn" data-a="fcast">Nochmal auswerfen</button></div>`;
 if(st==='junk')return head+`<p>${esc(JUNK[D.c.junk])}</p><div class="btns"><button class="px grn" data-a="fcast">Nochmal auswerfen</button></div>`;
 if(st==='done'){const k=D.c.f,F=FSH[k],cm=D.cm,rec=D.rec;return head+`<div class="dh"><img class="por" src="${up4(fishI(k),'f'+k,5)}" alt="" style="image-rendering:pixelated"><div><h2>${esc(F.n)}</h2><div class="mut" style="color:${RCOL[F.r]}">${RN[F.r]} · ${cm} cm${rec?' · Rekord!':''}</div></div></div>${D.neu?'<p class="msg">Neu im Fangbuch! +1 Ansehen</p>':''}${D.fm?`<p class="msg">${esc(D.fm)}</p>`:`<div class="btns col"><button class="px grn" data-a="fgo" data-v="kat">Den Katzen geben <small>+${fishFut(k,cm)} Futter</small></button><button class="px" data-a="fgo" data-v="sell">Verkaufen <small>${fishPr(k,cm)} Taler</small></button><button class="px alt" data-a="fgo" data-v="frei">Zurück ins Wasser <small>+${fishHz(k)} Herzen</small></button></div>`}${D.fm?'<div class="btns"><button class="px grn" data-a="fcast">Nochmal auswerfen</button></div>':''}`}
 return''};
function fbSum(){const N=natS(),n=Object.keys(N.fb).length;return n?`<p class="mut">Fangbuch: ${n} von ${Object.keys(FSH).length} Arten</p>`:''}
const fishFut=(k,cm)=>Math.round(cm/6)+2,fishPr=(k,cm)=>({g:6,s:14,e:35,l:90}[FSH[k].r]+Math.round(cm/5)),fishHz=k=>({g:1,s:2,e:4,l:8}[FSH[k].r]);
let FTO=null,FRAF=0;
function fClear(){clearTimeout(FTO);FTO=null;cancelAnimationFrame(FRAF)}
H.fcast=()=>{fClear();if(!D||D.k!=='angeln')return;D.fm=null;D.c=fishPick();D.fs='wait';const w=typeof wxNow==='function'?wxNow():'sonne',m=w==='regen'?.6:1;renderD();FTO=setTimeout(()=>{if(!D||D.k!=='angeln'||D.fs!=='wait')return;D.fs='bite';renderD();try{if(SND&&SND.fx)SND.fx('pop')}catch(e){}FTO=setTimeout(()=>{if(!D||D.k!=='angeln'||D.fs!=='bite')return;D.fs='lost';D.lm='Zu spät. Der Fisch hat den Köder geklaut.';renderD()},1100)},rnd(2500,6500)*m)};
H.fstop=()=>{fClear();D.fs='idle';renderD()};
H.fhit=()=>{if(!D||D.fs!=='bite')return;fClear();const c=D.c;if(c.junk){D.fs='junk';if(c.junk!=='ast'){const o=lv(G.ans);G.ans+=1;lvlCheck(o)}save();hud();renderD();return}if(c.art){const neu=artGet(c.art);fClear();D=null;openD('fund',c.art);if(D)D.neu=neu;renderD();return}
 const Z=FZ[FSH[c.f].r];D.fs='reel';D.h=0;D.miss=0;D.need=Z[1];D.zw=Z[0];D.sp=Z[2];D.z=rnd(.08,.92-Z[0]);D.t0=performance.now();renderD();fLoop()};
function fPos(){const t=(performance.now()-D.t0)/1000*D.sp;const u=t%2;return u<1?u:2-u}
function fLoop(){if(!D||D.k!=='angeln'||D.fs!=='reel')return;const m=document.getElementById('fmk');if(m)m.style.left=(fPos()*100)+'%';FRAF=requestAnimationFrame(fLoop)}
H.freel=()=>{if(!D||D.fs!=='reel')return;const p=fPos();if(p>=D.z-.01&&p<=D.z+D.zw+.01){D.h++;if(D.h>=D.need){fClear();fishWin();return}D.z=rnd(.08,.92-D.zw)}else{D.miss++;if(D.miss>2){fClear();D.fs='lost';D.lm=`Die Schnur wird schlaff. ${FSH[D.c.f].n==='Hecht'?'Der Hecht':'Der Fisch'} ist entwischt.`;renderD();return}}renderD();fLoop()};
function fishWin(){const k=D.c.f,F=FSH[k],N=natS(),cm=rint(F.cm[0],F.cm[1]),b=N.fb[k];D.neu=!b;D.rec=b&&cm>b.max;N.fb[k]={n:(b?b.n:0)+1,max:Math.max(b?b.max:0,cm)};if(D.neu){const o=lv(G.ans);G.ans+=1;lvlCheck(o);RB.museum=null}D.cm=cm;D.fs='done';D.fm=null;N.fn=(N.fn||0)+1;if(typeof wkProg==='function')wkProg('fish',1);save();hud();renderD()}
H.fgo=v=>{if(!D||D.fs!=='done'||D.fm)return;const k=D.c.f,cm=D.cm;
 if(v==='kat'){const n=fishFut(k,cm);G.futter+=n;const cats=(G.an||[]).filter(a=>a.sp==='cat'&&!a.kr);cats.forEach(a=>a.trust=Math.min(100,a.trust+2));D.fm=`+${n} Futter.${cats.length?' Die Katzen sind begeistert: +2 Vertrauen bei allen Katzen.':''}`}
 if(v==='sell'){const p=fishPr(k,cm);G.taler+=p;D.fm=`Rosi kauft ihn dir ab: +${p} Taler.`;try{if(typeof sfxCoin==='function')sfxCoin()}catch(e){}}
 if(v==='frei'){const h=fishHz(k);G.herz+=h;D.fm=`Mit einem Platsch schwimmt er davon. +${h} Herzen.`}
 save();hud();renderD()};
const _clN=closeD;closeD=function(){fClear();return _clN.apply(this,arguments)};
(()=>{const st=document.createElement('style');st.textContent=`.fbar{position:relative;height:22px;border:2px solid #5a3820;background:#cfe4ee;margin:8px 0;border-radius:3px;overflow:hidden}.fbar b{position:absolute;top:0;bottom:0;background:#78b450}.fbar i{position:absolute;top:-2px;bottom:-2px;width:3px;margin-left:-1px;background:#c8462c}.fbob{height:30px;position:relative;background:linear-gradient(#cfe4ee,#9cc4d8);border-radius:4px;margin:6px 0}.fbob i{position:absolute;left:50%;top:8px;width:8px;height:10px;margin-left:-4px;background:linear-gradient(#d43a2a 50%,#f4f0e9 50%);border-radius:3px;animation:fbo 1.6s ease-in-out infinite}@keyframes fbo{50%{top:11px}}.fbig{font-size:18px!important;padding:10px 18px!important}.mgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin:8px 0}.mgrid button{padding:3px!important;min-height:0!important;display:flex;flex-direction:column;align-items:center;font-size:9px!important;line-height:1.1}.mgrid img{width:36px;height:36px;image-rendering:pixelated}.mgrid .no{opacity:.55}`;document.head.appendChild(st)})();

/* ---------- Museum ---------- */
DLG.mus0=()=>`<h2>Die alte Scheune</h2><p>Staub tanzt im Licht. An den Wänden stehen alte Vitrinen, leer bis auf kleine Schilder mit Tante Hildes Handschrift: „Pfeilspitze?“, „Münze?“, „Was ist das?“</p><p>Auf einem Tisch liegt ein Zettel: <i>„Für das Dorfmuseum, das wir nie eröffnet haben. Vielleicht schaffst du es.“</i></p><p class="mut">Bring Fundstücke aus dem Wald, vom Angeln oder von den Gassi-Kindern hierher und stell sie aus. Für jede volle Reihe gibt es eine Belohnung.</p><div class="btns"><button class="px grn" data-a="mus">Vitrinen ansehen</button></div>`;
const MUSR=[[3,{taler:60}],[6,{box:1}],[9,{taler:120,ans:5}],[12,{dk:'vogelhaus',herz:15}],[15,{taler:200,herz:20}],[18,{taler:400,ans:20,box:2}]];
H.mus=()=>{openD('mus');D.sel=null;renderD()};
DLG.mus=()=>{const N=natS(),n=AKEYS.filter(k=>N.mus[k]).length,nx=MUSR.find(m=>m[0]>n);const has=AKEYS.filter(k=>N.art[k]>0);
 return`<h2>Dorfmuseum</h2><p class="mut">${n} von ${AKEYS.length} Fundstücken ausgestellt.${nx?' Nächste Belohnung bei '+nx[0]+'.':' Die Sammlung ist vollständig!'}</p>
 <div class="mgrid">${AKEYS.map(k=>{const d=N.mus[k];return`<button class="px${d?'':' no'}" data-a="msel" data-v="${k}"><img src="${d?up4(artIcon(k),'a'+k):artSil(k)}" alt="">${d?esc(FUND[k].n.split(' ').slice(-1)[0]):'?'}</button>`}).join('')}</div>
 ${D.sel?`<p><b>${N.mus[D.sel]?esc(FUND[D.sel].n):'Noch nicht gefunden'}</b>${N.mus[D.sel]?` <span class="mut" style="color:${RCOL[FUND[D.sel].r]}">${RN[FUND[D.sel].r]}</span><br>${esc(FUND[D.sel].d)}`:`<br><span class="mut">${({g:'Gewöhnlich',s:'Selten',e:'Episch',l:'Legendär'})[FUND[D.sel].r]}. Zu finden ${artWhere(D.sel)}.</span>`}</p>`:''}
 ${D.msg?`<p class="msg">${D.msg}</p>`:''}
 ${has.length?`<h3>In deiner Tasche</h3><div class="alist">${has.map(k=>`<div class="arow"><span><img src="${up4(artIcon(k),'a'+k)}" alt="" style="width:24px;height:24px;image-rendering:pixelated;vertical-align:middle"> <b>${esc(FUND[k].n)}</b>${N.art[k]>1?' ×'+N.art[k]:''}</span>${N.mus[k]?`<button class="px" data-a="msell" data-v="${k}">Verkaufen <small>${APR[FUND[k].r]} Taler</small></button>`:`<button class="px grn" data-a="mgive" data-v="${k}">Ausstellen</button>`}</div>`).join('')}</div>`:'<p class="mut">Du hast gerade keine Fundstücke dabei.</p>'}`};
function artWhere(k){const w=FUND[k].w,t=[];if(w.includes('w'))t.push('beim Graben im Wald');if(w.includes('f'))t.push('beim Angeln');if(w.includes('d'))t.push('von deinen Hunden im Garten');if(w.includes('g'))t.push('von den Gassi-Kindern');return t.join(', ').replace(/, ([^,]*)$/,' oder $1')}
H.msel=k=>{D.sel=k;renderD()};
H.mgive=k=>{const N=natS();if(!(N.art[k]>0)||N.mus[k])return;N.art[k]--;N.mus[k]=1;RB.museum=null;const o=lv(G.ans);G.ans+=2;lvlCheck(o);const n=AKEYS.filter(q=>N.mus[q]).length;N.mr=N.mr||0;let m=`${FUND[k].n} steht jetzt in der Vitrine. +2 Ansehen.`;const R=MUSR.find(q=>q[0]===n);if(R&&N.mr<n){N.mr=n;m+=` Belohnung für ${n} Fundstücke: ${vqRew(R[1])}.`;if(n===AKEYS.length){letter({k:'letter',from:'Frau Petersen',sub:'Das Dorfmuseum ist komplett!',txt:'Das ganze Dorf spricht davon: Deine Sammlung in der alten Scheune ist vollständig. Ich schreibe einen großen Artikel. Tante Hilde wäre so stolz. Ihr Traum vom Dorfmuseum ist wahr geworden.'})}}D.msg=m;D.sel=k;save();hud();renderD()};
H.msell=k=>{const N=natS();if(!(N.art[k]>0)||!N.mus[k])return;N.art[k]--;G.taler+=APR[FUND[k].r];D.msg=`Verkauft: +${APR[FUND[k].r]} Taler.`;save();hud();renderD()};
DLG.fbook=()=>{const N=natS();return`<h2>Angelrekorde</h2><div class="alist">${Object.keys(FSH).map(k=>{const b=N.fb[k],F=FSH[k];return`<div class="arow"><span><img src="${up4(fishI(k),'f'+k,3)}" alt="" style="height:18px;image-rendering:pixelated;vertical-align:middle;${b?'':'filter:brightness(0);opacity:.25'}"> <b>${b?esc(F.n):'???'}</b><br><span class="mut" style="color:${RCOL[F.r]}">${RN[F.r]}${b?` · ${b.n} gefangen · Rekord ${b.max} cm`:F.ph?' · eher abends und nachts':''}</span></span></div>`}).join('')}</div>`};
DLG.wbook=()=>{const N=natS();return`<h2>Wildtier-Buch</h2><p class="mut">Tippe Wildtiere auf der Wiese und im Wald an. Manche zeigen sich nur morgens oder abends.</p><div class="alist">${Object.keys(WILD).map(k=>{const s=N.wb[k],W=WILD[k];return`<div class="arow"><span><img src="${up4(wSpr(k,0,0),'w'+k,2)}" alt="" style="image-rendering:pixelated;vertical-align:middle;${s?'':'filter:brightness(0);opacity:.25'}"> <b>${s?esc(W.n):'???'}</b><br><span class="mut">${s?s+' Mal gesehen':(W.sc.includes('wiese')&&W.sc.includes('wald')?'Wiese und Wald':W.sc.includes('wald')?'im Wald':'auf der Wiese')+', '+W.ph.map(p=>PHN[p].toLowerCase()).join('/')}</span></span></div>`}).join('')}</div><p class="mut">Ausgewildert: ${N.rel||0}</p>`};
DLG.hfoto=()=>`<h2>Ein altes Foto</h2><p>Eine junge Frau in Gummistiefeln steht vor dieser Scheune und lacht. Auf dem Arm hält sie einen Fuchswelpen mit Verband.</p><p>Auf der Rückseite steht: <i>„Hilde, Sommer 1968. Die erste Pflegestation. J. hat das Foto gemacht.“</i></p><p class="mut">Wer ist J.?</p>`;
H.fbook=()=>openD('fbook');H.wbook=()=>openD('wbook');H.hfoto=()=>openD('hfoto');

/* ---------- Tasche: Sammelkorb, Rosi kauft ---------- */
const _bagN=DLG.bag;DLG.bag=()=>{const h=_bagN(),N=natS(),ks=Object.keys(NATI).filter(k=>N.inv[k]>0),as=AKEYS.filter(k=>N.art[k]>0);if(!ks.length&&!as.length&&!N.pfl)return h;
 return h+`<h2 style="margin-top:12px">Sammelkorb</h2>${ks.length?`<div class="alist">${ks.map(k=>`<div class="arow"><span><img src="${up4(natIcon(k),'n'+k,3)}" alt="" style="image-rendering:pixelated;vertical-align:middle"> <b>${esc(NATI[k].n)}</b> ×${N.inv[k]}</span>${k==='blume'&&N.inv[k]>=3?'<button class="px" data-a="nstr">Strauß binden (3)</button>':NATI[k].f?`<button class="px" data-a="nfut" data-v="${k}">Ins Futterlager <small>+${NATI[k].f*N.inv[k]}</small></button>`:''}</div>`).join('')}</div><p class="mut">Marktfrau Rosi kauft Gesammeltes am Wochenmarkt.</p>`:''}
 ${as.length?`<p><b>Fundstücke:</b> ${as.map(k=>esc(FUND[k].n)+(N.art[k]>1?' ×'+N.art[k]:'')).join(', ')}. <span class="mut">Ausstellen im Dorfmuseum in der alten Scheune.</span></p>`:''}${N.pfl?`<p><b>In Pflege:</b> ${esc(HURT[N.pfl.k][1])} (Pflegebox im Hof)</p>`:''}`};
H.nstr=()=>{const N=natS();if((N.inv.blume||0)<3)return;N.inv.blume-=3;G.gift=G.gift||{};G.gift.blume=(G.gift.blume||0)+1;toast('Ein hübscher Wiesenstrauß. Er liegt bei deinen Geschenken.');save();renderD()};
H.nfut=k=>{const N=natS(),n=N.inv[k]||0;if(!n)return;N.inv[k]=0;G.futter+=n*NATI[k].f;toast(`+${n*NATI[k].f} Futter.`);save();hud();renderD()};
const natVal=()=>{const N=natS();return Object.keys(NATI).reduce((s,k)=>s+(N.inv[k]||0)*NATI[k].p,0)};
const _o9N=DLG.o9;DLG.o9=k=>{const h=_o9N(k);if(k!=='m0'||!h||isNight())return h;const v=natVal();return h+(v?`<h3>Rosi kauft Gesammeltes</h3><p class="mut">„Pilze, Beeren, Kräuter von deiner Wiese? Her damit!“</p><div class="btns"><button class="px grn" data-a="nsell">Alles verkaufen <small>${v} Taler</small></button></div>`:'')};
H.nsell=()=>{const v=natVal();if(!v)return;const N=natS();Object.keys(NATI).forEach(k=>N.inv[k]=0);G.taler+=v;toast(`Rosi zahlt dir ${v} Taler.`);if(typeof frAdd==='function')frAdd('rosi',3,0);try{if(typeof sfxCoin==='function')sfxCoin()}catch(e){}save();hud();renderD()};

/* ---------- Gassi-Kinder und Hunde bringen Funde ---------- */
let NGW=null;setInterval(()=>{try{if(!G||!G.gk||!NOPEN())return;const w=G.gk.walk;if(w){NGW={k:w.k,id:w.id};return}if(NGW){const W=NGW;NGW=null;if(Math.random()<.3){const k=artPick('g');artGet(k);const kid=typeof GKK!=='undefined'&&GKK[W.k]?GKK[W.k].n:'Das Kind',a=G.an.find(q=>q.id===W.id);letter({k:'letter',from:kid,sub:'Guck mal, was ich gefunden habe!',txt:`„Guck mal, was ich im Wald gefunden habe! ${a?a.name+' hat es aus dem Laub geschnüffelt.':''} Das ist bestimmt was fürs Museum!“ ${kid} hat dir ${FUND[k].n} dagelassen. Es liegt in deiner Tasche.`});toast(`${kid} hat beim Gassigehen etwas gefunden: ${FUND[k].n}!`)}}}catch(e){}},3000);
const _enterN2=enter;enter=function(to,pos){const r=_enterN2(to,pos);try{const N=natS();if(to==='hof'&&NOPEN()&&N.dd!==dayK()){N.dd=dayK();const dogs=(G.an||[]).filter(a=>a.sp==='dog'&&!a.kr);if(dogs.length&&Math.random()<.22){const d=pick(dogs),k=artPick('d');artGet(k);setTimeout(()=>toast(`${d.name} hat im Garten gebuddelt und dir etwas gebracht: ${FUND[k].n}!`),1200)}save()}}catch(e){}return r};

/* ---------- Wochenziele ---------- */
if(typeof WKP!=='undefined')WKP.push({k:'fish',n:5,t:'Fange 5 Fische im Angelteich'},{k:'sam',n:15,t:'Sammle 15 Sachen auf der Wiese und im Wald'});
if(HB)try{hofBg()}catch(e){}
/* ---------- Tageszeit-Licht auf Wiese und im Wald ---------- */
const _envOverN=envOver;envOver=function(now,dt){if(scene!=='wiese'&&scene!=='wald')return _envOverN(now,dt);const P2=phase(),m=MAPS2[scene];if(P2==='tag')return;if(OV.width<m.w||OV.height<m.h){OV.width=Math.max(OV.width,m.w);OV.height=Math.max(OV.height,m.h)}
 OX.globalCompositeOperation='source-over';OX.clearRect(0,0,OV.width,OV.height);const dk=scene==='wald'?.06:0;OX.fillStyle=P2==='nacht'?`rgba(14,20,62,${.54+dk})`:P2==='abend'?`rgba(150,60,40,${.22+dk})`:'rgba(255,190,120,.12)';OX.fillRect(0,0,m.w,m.h);
 if(P2!=='morgen'){OX.globalCompositeOperation='destination-out';const L=(LIGHTS[scene]||[]).concat([[P.x,P.y-10,P2==='nacht'?46:0]]);L.forEach(([a,b,rr])=>{if(!rr)return;const g=OX.createRadialGradient(a,b,2,a,b,rr*(P2==='nacht'?1:.7));g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');OX.fillStyle=g;OX.beginPath();OX.arc(a,b,rr,0,7);OX.fill()});OX.globalCompositeOperation='source-over'}
 X.drawImage(OV,0,0,m.w,m.h,0,0,m.w,m.h)};
