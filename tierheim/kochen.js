/* ===================================================================================
   Kochen und Einkaufen: Supermarkt "Frischmarkt" in der Stadt, Gemüse bei Rosi im Dorf,
   Kochnische im eigenen Zimmer, Rezepte für Tiere und als Geschenk für die Leute
   =================================================================================== */
/* ---------- Zutaten: [Name, Preis, Regal, Farbe] Regal: k Kühlregal, o Obst/Gemüse, v Vorrat/Backen ---------- */
const ZUT={mehl:['Mehl',2,'v','#f4f0e6'],zucker:['Zucker',2,'v','#ffffff'],haferfl:['Haferflocken',2,'v','#d8c08a'],reis:['Reis',2,'v','#f4f0e9'],nudeln:['Nudeln',2,'v','#e8c86a'],
 honig:['Honig',4,'v','#e8a83a'],erdnuss:['Erdnussbutter',4,'v','#b8783a'],zimt:['Zimt',2,'v','#8a5a34'],schoko:['Schokolade',3,'v','#5a3a2a'],
 milch:['Milch',2,'k','#f4f8fc'],butter:['Butter',3,'k','#f2e27a'],eier:['Eier',3,'k','#f0dcc0'],quark:['Quark',2,'k','#f4f0e9'],kaese:['Käse',4,'k','#f2c94c'],lachs:['Lachs',7,'k','#f08a6a'],huhn:['Hähnchen',6,'k','#f0c8a8'],
 aepfel:['Äpfel',3,'o','#c8462c'],banane:['Bananen',2,'o','#f2d84c'],beeren:['Beeren',3,'o','#8a2a4a'],moehren:['Möhren',2,'o','#e8833a'],kartoffeln:['Kartoffeln',2,'o','#c8a870'],
 kuerbis:['Kürbis',4,'o','#e8803a'],tomaten:['Tomaten',2,'o','#e0443a'],zwiebel:['Zwiebeln',1,'o','#d8b88a']};
const ROSIZ=['aepfel','moehren','kartoffeln','beeren','kuerbis','tomaten','zwiebel','eier','milch','honig'];
const REGN={k:'Kühlregal',o:'Obst und Gemüse',v:'Vorrat und Backen'};
/* ---------- Rezepte: t=tier (verteilen), g=Geschenk, s=selbst essen ---------- */
const REZ={
 hkeks:{n:'Hundekekse',t:'tier',sp:['dog'],z:{mehl:1,eier:1,erdnuss:1},y:1,d:'Knusprig, ohne Zucker. Alle Hunde: +6 Vertrauen.',fx:{tr:6}},
 lachsh:{n:'Lachs-Häppchen',t:'tier',sp:['cat'],z:{lachs:1,eier:1},y:1,d:'Weich gegart, ohne Gräten. Alle Katzen: +6 Vertrauen.',fx:{tr:6}},
 mtaler:{n:'Möhren-Apfel-Taler',t:'tier',sp:'klein',z:{moehren:1,aepfel:1,haferfl:1},y:1,d:'Für Kaninchen, Meerschweinchen, Schildkröten und Igel. Alle Kleintiere: +6 Vertrauen.',fx:{tr:6}},
 brei:{n:'Hühnchen-Reis-Brei',t:'tier',sp:'krank',z:{huhn:1,reis:1,moehren:1},y:1,d:'Schonkost. Macht bis zu zwei kranke Tiere wieder gesund (nicht bei chronischen Krankheiten).',fx:{heal:2}},
 qleck:{n:'Kürbis-Quark-Leckerli',t:'lk',z:{kuerbis:1,quark:1,haferfl:1},y:8,d:'Ergibt 8 Leckerli, die du einzelnen Tieren geben kannst.'},
 apfelk:{n:'Apfelkuchen',t:'g',z:{aepfel:2,mehl:1,butter:1,zucker:1,eier:1},y:2,d:'Mit Streuseln. Ergibt 2 Stück zum Verschenken.'},
 suppe:{n:'Kürbissuppe',t:'g',z:{kuerbis:1,kartoffeln:1,zwiebel:1,milch:1},y:2,d:'Wärmt von innen. Ergibt 2 Portionen zum Verschenken.'},
 bbrot:{n:'Bananenbrot',t:'g',z:{banane:2,mehl:1,eier:1,honig:1},y:2,d:'Saftig und süß. Ergibt 2 Stück zum Verschenken.'},
 auflauf:{n:'Nudelauflauf',t:'g',z:{nudeln:1,tomaten:1,kaese:1},y:2,d:'Mit viel Käse überbacken. Ergibt 2 Portionen zum Verschenken.'},
 kekse:{n:'Schokokekse',t:'g',z:{mehl:1,butter:1,zucker:1,schoko:1},y:3,d:'Kinder lieben sie. Ergibt 3 Tüten zum Verschenken.'},
 porr:{n:'Porridge mit Beeren',t:'s',z:{haferfl:1,milch:1,beeren:1,honig:1},y:1,d:'Ein gutes Frühstück für dich: +5 Herzen und ein bisschen mehr Schwung.',fx:{herz:5}},
 fuchs:{n:'Hildes Fuchsplätzchen',t:'g',z:{haferfl:1,honig:1,butter:1,zimt:1},y:2,d:'Hildes altes Rezept, mit einem Fuchs aus Teig obendrauf. Ergibt 2 Stück.',lock:1}};
const KOG=['apfelk','suppe','bbrot','auflauf','kekse','fuchs'];
KOG.forEach(k=>{GIFTS[k]={n:REZ[k].n}});Object.assign(GIFTN,{apfelk:'Apfelkuchen',suppe:'Kürbissuppe',bbrot:'Bananenbrot',auflauf:'Nudelauflauf',kekse:'Schokokekse',fuchs:'Fuchsplätzchen'});
/* wer was mag */
const KLIKE={brandt:{apfelk:1,suppe:1},mia:{kekse:1,bbrot:1},petersen:{apfelk:1,suppe:1},okafor:{auflauf:1,bbrot:1},ahrens:{suppe:1,kekse:-1},nolte:{auflauf:1},emma:{suppe:1,apfelk:-1},jonas:{apfelk:1,bbrot:1},lange:{apfelk:1,kekse:1},
 tobi:{kekse:1,auflauf:1},lena:{bbrot:1,suppe:1},rosi:{apfelk:1,suppe:-1},okko:{auflauf:1},finn:{kekse:1},lotte:{bbrot:1},janssen:{suppe:1,apfelk:1},hinnerk:{auflauf:1,suppe:1},
 kowalski:{suppe:1,apfelk:1},aylin:{bbrot:-1,auflauf:1},jules:{auflauf:1,kekse:1},ronja:{kekse:1,bbrot:1},greta:{apfelk:1},mattes:{auflauf:1},lindqvist:{suppe:1,apfelk:1}};
for(const p in KLIKE)LIKE[p]=Object.assign(LIKE[p]||{},KLIKE[p]);
const KOS=()=>{const k=G.ko||(G.ko={z:{},t:{},n:0,rz:{},kn:{}});k.z=k.z||{};k.t=k.t||{};k.rz=k.rz||{};k.kn=k.kn||{};return k};
const rezKnown=k=>!REZ[k].lock||KOS().rz[k];
const zHas=z=>Object.keys(z).every(q=>(KOS().z[q]||0)>=z[q]);
function zTxt(z){const S=KOS();return Object.keys(z).map(q=>{const h=S.z[q]||0,ok=h>=z[q];return`<span class="zt${ok?'':' no'}">${z[q]>1?z[q]+'x ':''}${esc(ZUT[q][0])}${ok?'':` (${h}/${z[q]})`}</span>`}).join(' ')}
/* ---------- Einkaufen ---------- */
function shopRows(list,src){const S=KOS();return`<div class="alist">${list.map(q=>{const[n,p]=ZUT[q];const pr=src==='rosi'?p+1:p;return`<div class="arow"><span class="zic" style="background:${ZUT[q][3]}"></span><span><b>${esc(n)}</b><br><span class="mut">${pr} Taler · im Vorrat: ${S.z[q]||0}</span></span><button class="px" data-a="kobuy" data-v="${q}|${pr}|1"${G.taler<pr?' disabled':''}>Kaufen</button><button class="px alt" data-a="kobuy" data-v="${q}|${pr}|3"${G.taler<pr*3?' disabled':''}>3x</button></div>`}).join('')}</div>`}
H.kobuy=v=>{const[q,p,n]=v.split('|'),P=Number(p)*Number(n);if(!ZUT[q]||G.taler<P)return;G.taler-=P;const S=KOS();S.z[q]=(S.z[q]||0)+Number(n);save();hud();if(D){D.kom=`${n}x ${ZUT[q][0]} gekauft (${P} Taler).`;renderD()}try{if(typeof hgItem==='function')hgItem()}catch(e){}};
DLG.smreg=r=>{const L=Object.keys(ZUT).filter(q=>ZUT[q][2]===r);return`<h2>${REGN[r]}</h2><p class="mut">Frischmarkt. Du bezahlst direkt am Regal. Du hast ${G.taler} Taler.</p>${D.kom?`<p class="msg">${esc(D.kom)}</p>`:''}${shopRows(L,'sm')}<p class="mut">Kochen kannst du in deinem Zimmer im Tierheim, dort gibt es jetzt eine Kochnische.</p>`};
DLG.smkasse=()=>`<div class="dh"><img class="por" src="${vqPor('bea')}" alt=""><div><h2>Kassiererin Bea</h2><div class="mut">Frischmarkt</div></div></div>${D.kom?`<p class="msg">${esc(D.kom)}</p>`:''}<p>„${esc(pick(['Na, heute wieder für die Tiere einkaufen? Die Hundekekse aus Erdnussbutter, die macht meine Nachbarin auch. Ihr Dackel dreht durch vor Freude.','Kürbis ist diese Woche im Angebot. Na ja, eigentlich ist er immer im Angebot. Keiner kauft Kürbis.','Ich arbeite hier seit zwölf Jahren. Ich kenne jeden Kunden am Einkaufswagen.','Wenn du ein Rezept suchst: Frag Aylin vom Café Bohne. Die backt das beste Bananenbrot der Stadt.']))}“</p><h3>Alles auf einen Blick</h3>${shopRows(Object.keys(ZUT),'sm')}`;
VN.bea={n:'Kassiererin Bea',d:'Kassiererin Bea',lk:{hair:'#c84a2a',skin:'#f0c8a0',shirt:'#3d8445',pants:'#2a2a40',fem:1}};
/* Rosi verkauft frische Sachen im Dorf */
{const _o=DLG.o9;DLG.o9=k=>{const h=_o(k);if(k!=='m0'||!h||isNight())return h;return h+`<h3 style="margin-top:10px">Zum Kochen</h3><p class="mut">Frisch vom Hof, einen Taler teurer als im Supermarkt in der Stadt.</p>${D&&D.kom?`<p class="msg">${esc(D.kom)}</p>`:''}${shopRows(ROSIZ,'rosi')}`}}
/* ---------- Supermarkt in der Stadt: Fassade auf Haus 7 ---------- */
MAPS2.smarkt={w:340,h:200,n:'Frischmarkt'};
const SMOPEN=()=>!isNight();
{const _cb=cBg;cBg=function(){const c=_cb();if(c.sm)return c;c.sm=1;const x=c.getContext('2d'),r=rng(77);
 Rr(x,'#1e2a1e',800,60,100,48);Rr(x,'#f4f0e6',801,61,98,46);
 Rr(x,'#1e3a24',802,62,96,12);Rr(x,'#3d8445',803,63,94,10);Rr(x,'#5aa86a',803,63,94,1);x.fillStyle='#fff7ec';x.font='bold 8px monospace';x.fillText('FRISCHMARKT',818,71);
 for(let i=0;i<8;i++)Rr(x,i%2?'#f4f0e9':'#3d8445',802+i*12,75,12,5);Rr(x,'rgba(0,0,0,.2)',802,80,96,2);
 [[804,44],[880,18]].forEach(([a,w])=>{Rr(x,'#1e1e24',a,84,w,20);Rr(x,'#cfe6ee',a+1,85,w-2,18);Rr(x,'#e8f4f8',a+1,85,w-2,3);for(let s=0;s<2;s++){Rr(x,'#8a8a92',a+1,92+s*6,w-2,1);for(let i=0;i<(w-4)/5;i++)Rr(x,pick(['#c8462c','#f2d84c','#e8833a','#3d8445','#f4f0e9','#3f8fd0']),a+2+i*5,88+s*6,3,3)}});
 Rr(x,'#1e1e24',851,82,26,26);Rr(x,'#bfe0f0',852,83,12,25);Rr(x,'#bfe0f0',864,83,12,25);Rr(x,'#e8f4fa',852,83,24,3);Rr(x,'#1e1e24',863,83,2,25);Rr(x,'#3d8445',851,80,26,2);
 [[806,104],[828,104],[882,104]].forEach(([a,b],i)=>{Rr(x,'#6b4428',a,b,16,4);Rr(x,'#8a5a34',a,b,16,1);for(let j=0;j<5;j++)gE(x,['#c8462c','#e8833a','#f2d84c'][i],a+2+j*3,b,1.6,1.4)});
 return c}}
{const _o=objs;objs=function(s){const O=s==='smarkt'?[]:_o(s);if(s==='city')O.push(SMOPEN()?{rc:[850,76,878,108],ap:[864,120],lab:'Supermarkt',lp:[864,52],a:'enter',v:'smarkt'}:{rc:[850,76,878,108],ap:[864,120],lab:'Supermarkt · zu',lp:[864,52],a:'smzu',v:''});
 if(s==='smarkt'){O.push({rc:[150,188,190,200],ap:[170,186],lab:'Nach draußen',lp:[170,176],a:'enter',v:'city'},{rc:[10,8,200,44],ap:[100,56],lab:'Kühlregal',lp:[100,6],a:'smreg',v:'k'},{rc:[214,8,330,44],ap:[270,56],lab:'Vorrat und Backen',lp:[270,6],a:'smreg',v:'v'},{rc:[40,64,150,92],ap:[96,104],lab:'',a:'smreg',v:'v'},{rc:[190,64,300,92],ap:[244,104],lab:'',a:'smreg',v:'k'},{rc:[12,120,112,164],ap:[62,174],lab:'Obst und Gemüse',lp:[62,112],a:'smreg',v:'o'},{rc:[230,120,320,164],ap:[230,176],lab:'Kasse',lp:[276,112],a:'smkasse',v:''})}return O}}
{const _a=act;act=function(o){if(o&&o.a==='smreg'){openD('smreg',o.v);if(D){D.kom=null;renderD()}return}if(o&&o.a==='smkasse'){openD('smkasse','');return}if(o&&o.a==='smzu'){toast('Der Frischmarkt hat nachts zu. Geöffnet ist morgens bis abends.');return}if(o&&o.a==='kueche'){openD('kueche','');return}return _a(o)}}
{const _rb=roomBg;roomBg=function(s){if(s==='smarkt')return smBg();return _rb(s)}}
{const _sp=spawnFor;spawnFor=function(to,from){if(to==='smarkt')return[170,182];if(to==='city'&&from==='smarkt')return[864,122];return _sp(to,from)}}
{const _so=solids;solids=function(s){if(s==='smarkt')return[[0,0,340,48],[0,0,6,200],[334,0,340,200],[0,194,150,200],[190,194,340,200],[40,66,150,92],[190,66,300,92],[12,122,112,164],[240,124,320,164]];if(s==='zim'){const R=_so(s);R.push([134,46,198,58]);return R}return _so(s)}}
LIGHTS.smarkt=[[60,30,70],[170,30,70],[280,30,70],[170,140,80]];
function smBg(){if(RB.smarkt)return RB.smarkt;const c=cv(340,200),x=c.getContext('2d'),r=rng(4242);RB.smarkt=c;
 for(let y=40;y<200;y+=12)for(let a=0;a<340;a+=12){Rr(x,((a+y)/12)%2?'#e8e4dc':'#f4f0e8',a,y,12,12);Rr(x,'rgba(0,0,0,.04)',a,y,12,1)}
 Rr(x,'#d8e0d4',0,0,340,40);Rr(x,'#3d8445',0,0,340,5);Rr(x,'#5aa86a',0,5,340,1);
 /* Kühlregal */Rr(x,'#5a6a72',10,8,190,38);for(let i=0;i<6;i++){const a=12+i*31;Rr(x,'#cfe6ee',a,10,29,34);Rr(x,'#e8f4fa',a,10,29,2);for(let s=0;s<3;s++){Rr(x,'#8a9aa2',a,20+s*9,29,1);for(let j=0;j<6;j++)Rr(x,pick(['#f4f8fc','#f2e27a','#f0dcc0','#f2c94c','#f08a6a','#f0c8a8','#3f8fd0']),a+1+j*5,14+s*9,4,6)}Rr(x,'rgba(255,255,255,.35)',a+2,11,2,32)}
 Rr(x,'#1e3a24',10,4,190,5);x.fillStyle='#fff';x.font='bold 5px monospace';x.fillText('KÜHLREGAL',80,8);
 /* Brot und Backen */Rr(x,'#6b4428',214,8,116,38);for(let s=0;s<3;s++){Rr(x,'#8a5a34',216,18+s*10,112,2);for(let j=0;j<18;j++)Rr(x,pick(['#e8c890','#b8783a','#f4f0e6','#c8a06a','#e8a83a','#5a3a2a','#c8462c']),217+j*6,11+s*10,5,7)}
 Rr(x,'#1e3a24',214,4,116,5);x.fillStyle='#fff';x.font='bold 5px monospace';x.fillText('VORRAT UND BACKEN',236,8);
 /* Regalinseln */[[40,66,110],[190,66,110]].forEach(([a,b,w])=>{Rr(x,'rgba(0,0,0,.18)',a+2,b+24,w,4);Rr(x,'#8a9298',a,b,w,26);Rr(x,'#c8ccd0',a,b,w,2);for(let s=0;s<2;s++)for(let j=0;j<w/6-1;j++)Rr(x,pick(['#c8462c','#3f8fd0','#f2d84c','#3d8445','#e8833a','#f4f0e9','#8a5aa0']),a+3+j*6,b+4+s*11,4,8)});
 /* Obst und Gemüse */Rr(x,'rgba(0,0,0,.18)',14,160,100,5);for(let i=0;i<4;i++)for(let j=0;j<2;j++){const a=14+i*25,b=122+j*20;Rr(x,'#6b4428',a,b,23,18);Rr(x,'#8a5a34',a,b,23,2);const cc=[['#c8462c','#f2d84c','#e8833a','#3d8445'],['#8a2a4a','#e8803a','#c8a870','#e0443a']][j][i];for(let k=0;k<9;k++)gE(x,cc,a+4+(k%3)*7,b+6+Math.floor(k/3)*4,2.6,2.2)}
 /* Kasse */Rr(x,'rgba(0,0,0,.2)',240,160,82,5);Rr(x,'#2a2a30',240,124,80,38);Rr(x,'#5a5a62',241,125,78,10);Rr(x,'#1e1e24',244,136,44,3);for(let i=0;i<10;i++)Rr(x,'#3a3a42',244+i*4,136,2,3);Rr(x,'#c8ccd0',296,116,18,12);Rr(x,'#3d8445',298,118,14,6);Rr(x,'#1e1e24',303,128,4,8);
 /* Einkaufswagen */for(let i=0;i<3;i++){const a=14+i*8,b=176;St(x,'#8a9298',1,[a,b,a+10,b,a+12,b+10,a+2,b+10,a,b]);gE(x,'#1e1e24',a+3,b+12,1.5,1.5)}
 /* Eingang */Rr(x,'#5a5a62',150,194,40,6);Rr(x,'#cfe6ee',152,194,36,6);x.fillStyle='#5a6a72';x.font='5px monospace';x.fillText('AUSGANG',157,191);
 return c}
{const _ml=moreList;moreList=function(list){_ml(list);if(scene==='smarkt'){const h=human(VN.bea.lk,0);list.push({y:124,f:()=>X.drawImage(h,262-h.width/2,124-h.height)})}}}
/* ---------- Kochnische im eigenen Zimmer ---------- */
{const _rb=roomBg;roomBg=function(s){const c=_rb(s);if(s!=='zim'||!c||c.ko)return c;c.ko=1;const x=c.getContext('2d');
 Rr(x,'rgba(0,0,0,.2)',134,56,64,3);Rr(x,'#e8eef0',134,20,18,38);Rr(x,'#c8d0d4',134,20,18,2);Rr(x,'#a8b0b4',149,28,1,10);Rr(x,'#a8b0b4',149,42,1,10);Rr(x,'#c8d0d4',134,38,18,1);
 Rr(x,'#2a2a30',154,32,24,26);Rr(x,'#3a3a42',155,33,22,4);for(const a of[159,171])for(const b of[34]){gE(x,'#1e1e24',a,b+1,3.5,1.2);gE(x,'#c8462c',a,b+1,2,.6)}Rr(x,'#1e1e24',157,40,18,14);Rr(x,'#4a3a2a',158,41,16,12);Rr(x,'#e8a83a',160,49,12,2);
 Rr(x,'#8a5a34',178,34,20,24);Rr(x,'#a8774a',178,34,20,2);Rr(x,'#6b4428',180,40,16,1);Rr(x,'#6b4428',180,48,16,1);gE(x,'#c8c8d0',190,32,4,1.5);Rr(x,'#6a6a72',183,28,8,4);
 for(let i=0;i<3;i++)Rr(x,['#c8462c','#3f8fd0','#f2c94c'][i],156+i*7,22,5,7);Rr(x,'#6b4428',154,29,24,2);return c}}
{const _o=objs;objs=function(s){const O=_o(s);if(s==='zim')O.push({rc:[134,18,198,58],ap:[166,70],lab:'Kochnische',lp:[166,14],a:'kueche',v:''});return O}}
/* ---------- Kochen ---------- */
function kTiere(R){if(R.sp==='krank')return G.an.filter(a=>a.kr&&!(KR[a.kr]&&KR[a.kr].ch));if(R.sp==='klein')return G.an.filter(a=>!['dog','cat'].includes(a.sp));return G.an.filter(a=>R.sp.includes(a.sp))}
DLG.kueche=()=>{const S=KOS(),ks=Object.keys(REZ).filter(rezKnown),inv=Object.keys(S.z).filter(q=>S.z[q]>0);
 const sec=(t,h)=>{const L=ks.filter(k=>REZ[k].t===t||(t==='g'&&REZ[k].t==='s')||(t==='tier'&&REZ[k].t==='lk'));if(!L.length)return'';return`<h3>${h}</h3><div class="alist">${L.map(k=>{const R=REZ[k],ok=zHas(R.z),have=R.t==='tier'?S.t[k]||0:R.t==='g'?(G.gift&&G.gift[k])||0:0;
  return`<div class="arow rez"><span><b>${esc(R.n)}</b>${have?` <span class="mut">(${have} fertig)</span>`:''}<br><span class="mut">${esc(R.d)}</span><br>${zTxt(R.z)}</span><span class="btnc"><button class="px grn" data-a="kocook" data-v="${k}"${ok?'':' disabled'}>Kochen</button>${R.t==='tier'&&have?`<button class="px" data-a="kogive" data-v="${k}"${kTiere(R).length?'':' disabled'}>Verteilen</button>`:''}</span></div>`}).join('')}</div>`};
 return`<h2>Kochnische</h2><p class="mut">Zutaten bekommst du im Supermarkt in der Stadt oder frisch bei Rosi auf dem Wochenmarkt im Dorf.${S.n?` Schon ${S.n}-mal gekocht.`:''}</p>${D.kom?`<p class="msg">${esc(D.kom)}</p>`:''}
 <p><b>Vorrat:</b> ${inv.length?inv.map(q=>`${S.z[q]}x ${esc(ZUT[q][0])}`).join(', '):'<span class="mut">leer</span>'}</p>${sec('tier','Für deine Tiere')}${sec('g','Zum Verschenken und für dich')}
 <p class="mut">Geschenke gibst du im Gespräch weiter. Jede Person mag etwas anderes.${Object.keys(REZ).some(k=>!rezKnown(k))?' Manche Rezepte lernst du erst noch kennen.':''}</p>`};
H.kocook=k=>{const R=REZ[k],S=KOS();if(!R||!rezKnown(k)||!zHas(R.z))return;for(const q in R.z)S.z[q]-=R.z[q];S.n++;let m;
 if(R.t==='tier'){S.t[k]=(S.t[k]||0)+R.y;m=`${R.n} sind fertig. Tippe auf „Verteilen“.`}
 else if(R.t==='lk'){G.it9=G.it9||{lk:0,ball:0,br:0};G.it9.lk+=R.y;m=`${R.y} Leckerli gebacken. Geben kannst du sie, wenn du ein Tier antippst.`}
 else if(R.t==='g'){G.gift=G.gift||{};G.gift[k]=(G.gift[k]||0)+R.y;m=`${R.n} ist fertig: ${R.y} Stück zum Verschenken.`}
 else{G.herz+=R.fx.herz||0;m=`Du setzt dich mit einer Schüssel ${R.n} ans Fenster. Lecker. +${R.fx.herz} Herzen.`}
 if(typeof wkProg==='function')wkProg('koch',1);D.kom=m;save();hud();renderD();try{sfxCoin&&0}catch(e){}try{if(typeof hgItem==='function')hgItem()}catch(e){}};
H.kogive=k=>{const R=REZ[k],S=KOS();if(!R||!(S.t[k]>0))return;const L=kTiere(R);if(!L.length)return;S.t[k]--;let m;
 if(R.fx.heal){const n=[];for(const a of L.slice(0,R.fx.heal)){delete a.kr;a.trust=Math.min(100,a.trust+5);n.push(a.name)}m=`${n.join(' und ')} ${n.length>1?'sind':'ist'} wieder gesund. Schonkost wirkt.`}
 else{L.forEach(a=>{a.trust=Math.min(100,a.trust+R.fx.tr);a.lc=Date.now()});G.herz+=2;m=`${L.length} Tier${L.length>1?'e':''} schmatzen glücklich. +${R.fx.tr} Vertrauen, +2 Herzen.`;L.forEach(a=>{try{hearts(a,2)}catch(e){}})}
 D.kom=m;save();hud();renderD()};
/* Geschenke im Gespräch: gekochte Sachen dazu */
{const _fp=frPart;frPart=function(p){const h=_fp(p);if(!h||!FRL[p])return h;const f=frGet(p),gd=f.g===dayK(),gi=G.gift||{};const ex=KOG.filter(k=>gi[k]>0).map(k=>`<button class="px alt" data-a="frgift" data-v="${p}|${k}"${gd?' disabled':''}>${esc(REZ[k].n)} <small>${gi[k]}x</small></button>`).join('');
 if(!ex)return h;return h.replace(/(data-a="frgift"[^]*?<\/button>)(?=<\/div>)/,'$1'+ex)}}
{const st=document.createElement('style');st.textContent=`.zt{display:inline-block;font-size:12px;background:rgba(61,132,69,.15);border:1px solid rgba(61,132,69,.5);padding:0 4px;margin:2px 2px 0 0}.zt.no{background:rgba(200,64,44,.1);border-color:rgba(200,64,44,.45);color:#7a2416}
.zic{display:inline-block;width:14px;height:14px;border:2px solid #3a2414;margin-right:6px;flex:none}.arow.rez{align-items:flex-start}.btnc{display:flex;flex-direction:column;gap:4px;margin-left:auto;flex:none}.arow.rez .btnc .px{width:auto!important;min-width:92px;flex:none!important}.arow.rez .btnc{width:auto!important;max-width:120px}.arow.rez>span:first-child{flex:1}`;document.head.appendChild(st)}
