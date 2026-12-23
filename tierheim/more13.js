/* ===== Erweiterung 13: Räume gemütlicher, Wegweiser, Leisten in den Ecken, Stufe auf- und zuklappen ===== */
/* ---------- Pixelschrift: fehlende Buchstaben ---------- */
Object.assign(FONT,{D:'110101101101110',O:'111101101101111',F:'111100110100100',S:'111100111001111',N:'110101101101101',C:'111100100100111',K:'101101110101101',P:'111101111100100',W:'101101111111101',B:'110101110101110',Y:'101101010010010',V:'101101101101010',Z:'111001010100111'});
/* ---------- Räume ---------- */
function roomExtra(s,x){const S=season();
 if(s==='flur'){
  // Fotowand "Vermittelt"
  Rr(x,'#6b4428',150,10,34,30);Rr(x,'#c98a52',152,12,30,26);[[154,14,'#f2b8cc'],[166,15,'#a8d0f0'],[155,26,'#f2e27a'],[167,25,'#c9e8a8']].forEach(([a,b,c])=>{Rr(x,'#f4f0e9',a,b,11,10);Rr(x,c,a+1,b+1,9,6);E(x,'#8a5a34',a+5,b+5,2,1.6);dot(x,'#c8462c',a+5,b,1,1)});E(x,'#e8556a',179,14,2,1.6);
  Rr(x,'#6b4428',218,12,30,22);Rr(x,'#f4e3c1',220,14,26,18);[[222,16],[230,18],[238,16]].forEach(([a,b])=>{E(x,'#e8556a',a+2,b+2,2,1.6);E(x,'#e8556a',a+4,b+2,2,1.6);Pg(x,'#e8556a',[a,b+2.5,a+6,b+2.5,a+3,b+6])});for(let k=0;k<3;k++)Rr(x,'#a89a80',223,26+k*2,20,1);
  // Empfang mit Klingel und Gästebuch
  Rr(x,'rgba(0,0,0,.15)',252,78,52,4);Rr(x,'#6b4428',250,58,52,20);Rr(x,'#8a5a34',252,62,48,14);Rr(x,'#c98a52',248,56,56,4);Rr(x,'#e0aa6a',248,56,56,1);for(let k=0;k<4;k++)Rr(x,'#7a4a26',256+k*12,64,1,10);
  E(x,'#c8a64a',260,55,4,2);Rr(x,'#c8a64a',259,52,2,2);dot(x,'#fff2b0',261,53,1,1);Rr(x,'#f4f0e9',274,53,14,4);Rr(x,'#c8462c',274,53,7,4);Rr(x,'#a89a80',281,53,1,4);Rr(x,'#3d8445',292,50,6,6);E(x,'#5a9a4a',295,48,4,3);
  Rr(x,'#5a3820',259,65,34,9);Rr(x,'#f4e3c1',260,66,32,7);ptxt(x,'EMPFANG',262,67,'#3a2a1c');
  // Läufer vom Eingang, Wassernapf für Besucherhunde
  Rr(x,'#8f3528',188,136,24,30);Rr(x,'#b5483a',190,136,20,30);for(let j=139;j<166;j+=6)Rr(x,'#e8b13a',192,j,16,1);Rr(x,'#f2c94c',189,136,1,30);Rr(x,'#f2c94c',210,136,1,30);
  E(x,'#4f7fc0',236,160,6,2.5);E(x,'#8ac0e8',236,159,4,1.5);
  // Wandleuchten
  [[112,30],[288,30]].forEach(([a,b])=>{Rr(x,'#5a3820',a-1,b,3,4);Pg(x,'#f2d48a',[a-4,b,a+5,b,a+3,b-6,a-2,b-6]);Rr(x,'#e8b13a',a-4,b,9,1)})}
 if(s==='cat'){
  // Kletterbretter an der Wand
  [[150,34],[172,24],[194,14],[216,24]].forEach(([a,b],i)=>{Rr(x,'rgba(0,0,0,.12)',a+1,b+4,20,2);Rr(x,'#a8693a',a,b,20,4);Rr(x,'#c98a52',a,b,20,1);Rr(x,'#6b4428',a+3,b+4,2,3);Rr(x,'#6b4428',a+15,b+4,2,3);if(i===2){E(x,'#c9a6d8',a+10,b-1,8,2);E(x,'#e0c8ea',a+8,b-2,4,1)}});
  // Fensterkissen
  [[30,8,26],[296,8,26]].forEach(([a,b,w])=>{Rr(x,'#e8939e',a-1,b+21,w+2,3);Rr(x,'#f2b8cc',a,b+21,w,1)});
  // Spielzeugkorb, Kratzbrett
  Pg(x,'#c98a52',[104,144,128,144,126,158,106,158]);Rr(x,'#a8693a',104,144,24,2);for(let k=0;k<4;k++)Rr(x,'#a8693a',106+k*6,146,1,12);E(x,'#e8556a',110,142,3,3);E(x,'#4f7fc0',118,141,3,3);Rr(x,'#c9a6d8',121,139,5,3);dot(x,'#8a8f9a',124,137,1,3);}
 if(s==='dog'){
  // Leinenhaken
  Rr(x,'#6b4428',132,16,46,4);[['#c8462c',138],['#4f7fc0',152],['#5f8a3a',166]].forEach(([c,a])=>{Rr(x,'#8a8f9a',a,20,2,3);x.strokeStyle=c;x.lineWidth=1.5;x.beginPath();x.moveTo(a+1,23);x.quadraticCurveTo(a-4,34,a+1,40);x.quadraticCurveTo(a+6,34,a+1,23);x.stroke()});
  // Tafel "Gassi"
  Rr(x,'#6b4428',254,10,36,26);Rr(x,'#2f4a3a',256,12,32,22);ptxt(x,'GASSI',258,13,'#f4f0e9');for(let k=0;k<3;k++){Rr(x,'#d8d2c8',258,21+k*4,18,1);dot(x,'#f2c94c',280,20+k*4,3,3)}
  // Spielzeugkiste, große Pflanze
  Rr(x,'#8a5a34',96,146,30,14);Rr(x,'#a8693a',96,146,30,3);Rr(x,'#6b4428',96,158,30,2);Rr(x,'#e8b13a',100,141,4,6);x.strokeStyle='#c8462c';x.lineWidth=2;x.beginPath();x.moveTo(108,145);x.quadraticCurveTo(114,136,120,144);x.stroke();E(x,'#f4f0e9',114,143,4,2);
  Pg(x,'#b5603a',[324,150,342,150,340,166,326,166]);Rr(x,'#d07a4e',324,150,18,2);E(x,'#3d8445',333,140,10,9);E(x,'#5a9a4a',328,134,5,5);E(x,'#2f6a32',338,144,5,4)}
 if(s==='buero'){
  // Stuhl hinter dem Schreibtisch, Lampe, Tasse
  Rr(x,'#3a3a40',160,62,18,14);Rr(x,'#5a5a6a',162,64,14,10);Rr(x,'#2a2a30',166,74,6,3);
  Rr(x,'#2a2a30',186,70,2,8);Pg(x,'#2f6b3a',[182,70,194,70,191,65,185,65]);Rr(x,'#fff2b0',184,70,8,1);Rr(x,'#f4f0e9',148,72,5,5);Rr(x,'#c8462c',148,72,5,1);
  // Aktenschrank, Kalender
  Rr(x,'rgba(0,0,0,.15)',86,58,22,3);Rr(x,'#8a8f9a',84,24,22,34);Rr(x,'#a8adb6',84,24,22,2);for(let k=0;k<3;k++){Rr(x,'#6a6f7a',86,28+k*10,18,8);Rr(x,'#c8ced8',92,31+k*10,6,2)}
  Rr(x,'#f4f0e9',150,10,22,24);Rr(x,'#c8462c',150,10,22,6);for(let j=0;j<3;j++)for(let i=0;i<4;i++)dot(x,'#a89a80',152+i*5,18+j*5,3,3);dot(x,'#c8462c',157,23,3,3)}}
const _roomBg13=roomBg;roomBg=function(s){const c=_roomBg13(s);if(['flur','cat','dog','buero'].includes(s)&&c)roomExtra(s,c.getContext('2d'));return c};
const _solids13=solids;solids=function(s){const R=_solids13(s);if(s==='flur')R.push([248,52,304,80]);if(s==='buero')R.push([84,48,106,60]);if(s==='cat')R.push([104,142,128,160]);if(s==='dog')R.push([96,142,126,160],[324,140,342,166]);return R};
for(const k of ['flur','cat','dog','buero'])RB[k]=null;
/* ---------- Wegweiser ---------- */
function signW(x,a,b,txt,dir){const w=txt.length*4+10;Rr(x,'rgba(0,0,0,.18)',a-2,b,6,2);Rr(x,'#5a3820',a-1,b-22,3,22);const L=dir>0?a-4:a-w+4;Rr(x,'#8a5a34',L,b-22,w,9);Rr(x,'#c98a52',L,b-22,w,1);Rr(x,'#6b4428',L,b-14,w,1);if(dir>0)Pg(x,'#8a5a34',[L+w,b-22,L+w+5,b-17.5,L+w,b-13]);else Pg(x,'#8a5a34',[L,b-22,L-5,b-17.5,L,b-13]);ptxt(x,txt,L+5,b-20,'#2a1d15');if(season()==='wi')Rr(x,'#ffffff',L,b-23,w,1)}
const SGN={hof:()=>[[438,256,G.loc==='stadt'?'STADT':G.loc==='strand'?'STRAND':'DORF',1],[40,256,'HINTERHOF',-1]],ort:()=>[[30,148,'TIERHEIM',-1],[200,298,'LINDENWEG',1],[612,298,'LINDENWEG',-1]]};
function signsOn(s){return(SGN[s]?SGN[s]():[]).filter(z=>s!=='hof'||z[2]!=='HINTERHOF'||objs('hof').some(o=>o.v==='werk'))}
const _ml13=moreList;moreList=function(list){_ml13(list);if(!SGN[scene])return;signsOn(scene).forEach(([a,b,t,d])=>list.push({y:b,f:()=>signW(X,a,b,t,d)}))};
// Hof: auch vor der Öffnung des Dorfs sichtbar, mit Hinweis
const _objs13=objs;objs=function(s){const O=_objs13(s);if(s==='hof'&&!O.some(o=>o.v==='ort')&&G.pl)O.push({rc:[426,232,468,258],ap:[440,270],lab:'',lp:[440,228],a:'sgn',v:'ort'});return O};
const _act13=act;act=function(o){if(o.a==='sgn'){toast(`Ins ${ortN()} geht es, sobald du dein Tierheim aufgeräumt hast.`);return}return _act13(o)};
/* ---------- Leisten in die Ecken ---------- */
(()=>{let emb=false;try{emb=window.self!==window.top}catch(e){emb=true}
 const css=`#zm{gap:4px!important}#zm .px{min-width:30px!important;font-size:16px!important;padding:3px 0!important;min-height:28px}.lvl.cl{min-width:0!important;padding:2px 7px 3px!important}.lvl.cl #lvn{display:none}.lvl.cl .bar{height:5px!important}.lvl #lvi{display:inline-block;margin-left:6px;text-decoration:underline;cursor:pointer}.lvl .lvc{float:right;margin-left:8px;opacity:.8}`;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 if(!emb)return;document.documentElement.classList.add('emb');
 const fix=n=>{if(n&&n.tagName==='STYLE'&&/safe-area-inset/.test(n.textContent))n.textContent=n.textContent.replace(/env\(safe-area-inset-[a-z]+\)/g,'0px')};
 document.querySelectorAll('style').forEach(fix);new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(fix))).observe(document.head,{childList:true});
 const st2=document.createElement('style');st2.textContent='#hud{left:4px!important;top:4px!important}#hb{right:4px!important;top:4px!important}#zm{right:4px!important;bottom:4px!important}';document.head.appendChild(st2)})();
/* ---------- Stufe auf- und zuklappen ---------- */
const lvOpen=()=>localStorage.getItem('th-lvo')==='1';
const _hud13=hud;hud=function(){_hud13();const l=$('.lvl');if(!l)return;l.dataset.a='lvtog';l.classList.toggle('cl',!lvOpen());const t=$('#lvt');if(t&&!t.querySelector('.lvc'))t.insertAdjacentHTML('beforeend',`<span class="lvc">${lvOpen()?'−':'+'}</span>`);const n=$('#lvn');if(n&&lvOpen()&&!n.querySelector('#lvi')){n.textContent=n.textContent.replace(/ · antippen$/,'');n.insertAdjacentHTML('beforeend','<span id="lvi" data-a="lvinfo">Stufen</span>')}};
H.lvtog=()=>{localStorage.setItem('th-lvo',lvOpen()?'0':'1');hud();if(typeof tutBox==='function')tutBox()};
setTimeout(hud,0);
/* ---------- Gärtnerei: nur Pflanzen und Sachen für draußen ---------- */
const GAERT_NO=['eier'];
const gaertOk=k=>{const d=DEKO[k];return!d.ev&&(!d.in||k==='pflanze')&&!GAERT_NO.includes(k)};
function gaertShop(){const S=season(),L=Object.keys(DEKO).filter(k=>gaertOk(k)&&(!DEKO[k].s||DEKO[k].s.includes(S)));
 return`<h2>Gärtnerei</h2><p class="mut">Pflanzen und alles für Hof und Garten. Möbel für drinnen gibt es im Menü unter „Bauen und Deko“.</p><div class="alb">${L.map(k=>`<div><img src="${dkU(k)}" alt="">${DEKO[k].n}${DEKO[k].s?'<br><span class="r-e">Saison</span>':''}<br><button class="px" data-a="dkbuy" data-v="${k}"${G.taler<DEKO[k].p?' disabled':''}>${DEKO[k].p} Taler</button></div>`).join('')}</div>${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}`}
const _shop13=DLG.shop;DLG.shop=()=>D&&D.k==='o9'&&D.v==='gaert'?gaertShop():_shop13();
