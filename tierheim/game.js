'use strict';
/* Zustand, Szenen Hof und Haus, Fenster im Spiel */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const rnd=(a,b)=>a+Math.random()*(b-a);
const TRAITS=['ängstlich','verspielt','mutig','verfressen','ruhig','verschmust','neugierig'];
const NAMES={cat:['Luna','Simba','Kiwi','Pepper','Mochi','Tiger','Minka','Felix','Nala','Oskar'],dog:['Balu','Frieda','Otto','Lotte','Bruno','Emma','Sammy','Paula'],rab:['Hoppel','Möhre','Puschel','Flocke','Stups','Lilly'],hed:['Stachel','Igor','Pieks','Kugel','Hedwig'],owl:['Kauz','Ulli','Wilma','Eugen','Fiete']};
const HOME={cat:'Katzenzimmer',dog:'Hundezimmer',rab:'Hasenstall',hed:'Igelgarten',owl:'Vogelvoliere'};
const HOMED={cat:'Im Haus, mit Kratzbaum, Körbchen und Fensterbank.',dog:'Im Haus, mit Hundekörben und viel Spielzeug.',rab:'Draußen im Hof, mit Heu und Möhrenbeet.',hed:'Draußen im Hof, mit Laubhaufen zum Verkriechen.',owl:'Draußen im Hof, eine hohe Voliere mit Ästen.'};
const BCOST={rab:120,hed:200,owl:320};const BLV={rab:2,hed:3,owl:4};
const LOOKS=[{hair:'#5a3a22',skin:'#f0c8a0',shirt:'#4f7fc0',pants:'#3a3a50'},{hair:'#d9d9d9',skin:'#e8b890',shirt:'#9a5a8a',pants:'#5a4a3a',old:1},{hair:'#2a1d15',skin:'#a86a48',shirt:'#e8b13a',pants:'#3a5a3a',long:1},{hair:'#e8c26a',skin:'#f4d2b0',shirt:'#c8462c',pants:'#3a3a50',long:1},{hair:'#7a3a1a',skin:'#f0c8a0',shirt:'#5f8a3a',pants:'#4a3a2a'},{hair:'#3a2a22',skin:'#c88a62',shirt:'#e8939e',pants:'#3a3a50',long:1}];
const SAVE='lumi-tierheim-3';
const DEFPL={name:'',g:'m',skin:0,hs:'kurz',hc:1,top:'shirt',tc:0,pc:0};
function fresh(){return{taler:160,futter:30,herz:12,ans:250,aid:6,
an:[{id:1,sp:'cat',c:'rot',name:'Rudi',tr:['verspielt','verfressen'],trust:62,col:1},{id:2,sp:'cat',c:'grau',name:'Mia',tr:['ängstlich','ruhig'],trust:12},{id:3,sp:'cat',c:'smoking',name:'Nox',tr:['mutig','neugierig'],trust:40},{id:4,sp:'dog',c:'misch',name:'Bello',tr:['verspielt','mutig'],trust:80,col:1},{id:5,sp:'dog',c:'labi',name:'Keks',tr:['ruhig','verschmust'],trust:35}],
cap:{cat:4,dog:3,rab:3,hed:3,owl:2},built:{cat:1,dog:1,rab:0,hed:0,owl:0,cg:0,dr:0,pond:0},pl:null,inv:{},box:2,fish:[],
req:[{who:'Oma Helga',txt:'Ich suche eine ruhige Katze, die gern auf dem Sofa liegt.',sp:'cat',tr:'ruhig',min:30,t:60,a:50,lk:1},{who:'Familie Yilmaz',txt:'Unsere zwei Kinder wünschen sich einen verspielten Hund.',sp:'dog',tr:'verspielt',min:50,t:80,a:60,lk:2,kid:1}],
stray:{sp:'rab',c:'weiss',name:'',tr:['neugierig','verschmust'],trust:5,col:0},
seen:['cat:rot','cat:grau','cat:smoking','dog:misch','dog:labi'],daily:{tr:1,wa:1,sk:1},td:{}}}
let G;try{G=JSON.parse(localStorage.getItem(SAVE)||'null')}catch(e){G=null}if(!G||!G.an)G=fresh();G.inv=G.inv||{};G.fish=G.fish||[];
function save(){try{localStorage.setItem(SAVE,JSON.stringify(G))}catch(e){}}
const lv=a=>{let n=1;while((n+1)*n*50<=a)n++;return n};const lvB=n=>n*(n-1)*50;
const tl=t=>t<25?'Scheu':t<50?'Vorsichtig':t<80?'Vertraut':'Bester Freund';
const A=id=>G.an.find(a=>a.id===id)||(id<0&&typeof teamA==='function'?teamA(id):undefined);
const resid=sp=>G.an.filter(a=>a.sp===sp);

function annex(x,r,sp,X0,Y0,W,H){const L=lv(G.ans);if(!G.built[sp]){dashed(x,X0,Y0,W,H);signPost(x,X0+W/2-8,Y0+H/2-8,L<BLV[sp]);return}
if(sp==='rab'){grassFill(x,X0,Y0,W,H,r,GSA());Rr(x,'#8a5a34',X0+4,Y0+6,30,20);Rr(x,'#c98a52',X0+4,Y0+6,30,2);for(let i=0;i<8;i++)Rr(x,'#b5483a',X0+2+i,Y0+5-i,34-2*i,1);for(let i=X0+16;i<X0+32;i+=3)dot(x,'#d8d2c8',i,Y0+12,1,12);Rr(x,'#3a2a1c',X0+7,Y0+14,7,12);x.drawImage(prop('hay'),X0+W-22,Y0+H-18);[[6,H-10],[12,H-8]].forEach(([a,b])=>{dot(x,'#e07a2e',X0+a,Y0+b,2,4);dot(x,'#5f9a3a',X0+a,Y0+b-2,2,2)});woodFence(x,X0,Y0+2,X0+W,Y0+H-8,null)}
if(sp==='owl'){grassFill(x,X0,Y0,W,H,r,GSA());Rr(x,'#6b4428',X0+20,Y0+10,4,H-12);Rr(x,'#6b4428',X0+6,Y0+22,36,3);Rr(x,'#6b4428',X0+10,Y0+40,32,3);Rr(x,'#6b4428',X0+14,Y0+52,20,3);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;for(let i=X0+.5;i<X0+W;i+=5){x.beginPath();x.moveTo(i,Y0);x.lineTo(i,Y0+H);x.stroke()}for(let j=Y0+.5;j<Y0+H;j+=5){x.beginPath();x.moveTo(X0,j);x.lineTo(X0+W,j);x.stroke()}Rr(x,'#5a3820',X0,Y0,2,H);Rr(x,'#5a3820',X0+W-2,Y0,2,H);Rr(x,'#5a3820',X0,Y0,W,2);Rr(x,'#5a3820',X0,Y0+H-2,W,2)}
if(sp==='hed'){grassFill(x,X0,Y0,W,H,r,GSA());for(let i=0;i<40;i++)dot(x,pick(['#c8743c','#a8551e','#d9a040','#7a4a26']),X0+60+r()*30|0,Y0+10+r()*20|0,3,2);Rr(x,'#8a5a34',X0+6,Y0+8,18,12);for(let i=0;i<6;i++)Rr(x,'#7a4a26',X0+4+i,Y0+8-i,22-2*i,1);Rr(x,'#2a1d15',X0+11,Y0+14,7,6);woodFence(x,X0,Y0,X0+W,Y0+H-8,null)}}
let D=null,SEL=null;
const tags=(tr,hit)=>tr.map(t=>`<span class="tag${t===hit?' hit':''}">${t}</span>`).join('');
const bar=t=>`<div class="tb"><i style="width:${t}%"></i></div>`;
function openD(k,v){D={k,v,msg:''};if(k==='animal')SEL=v;renderD()}
function closeD(){D=null;SEL=null;$('#dlg').hidden=true}
function renderD(){if(!D){$('#dlg').hidden=true;return}const f=DLG[D.k];const h=f?f(D.v):'';if(!h){closeD();return}$('#dlg').innerHTML=`<div class="dbox"><button class="dx" data-a="dclose" aria-label="Schließen">×</button>${h}</div>`;$('#dlg').hidden=false}
const aRow=a=>{const e=ent(a);return`<button class="arow" data-a="openA" data-v="${a.id}"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b> <span class="r-${(COATS[a.sp]?.[a.c]||{}).r}">${RN[(COATS[a.sp]?.[a.c]||{}).r]}</span><br>${tags(a.tr)}<span class="mut">${tl(a.trust)}${(a.sp==='cat'||a.sp==='dog')?(e.out?' · im Garten':' · drinnen'):''}</span></span></button>`};
const DLG={
animal(id){const a=A(id);if(!a)return'';const C=COATS[a.sp][a.c],e=ent(a);return`<div class="dh"><img class="por" src="${portraitA(a)}" alt=""><div>${D.edit?`<div class="ren"><input id="rn" maxlength="16" value="${esc(a.name)}" aria-label="Name"><button class="px" data-a="rensave">OK</button></div>`:`<h2>${esc(a.name)} <button class="lnk" data-a="ren">umbenennen</button></h2>`}<div class="mut">${SPN[a.sp]}, ${C.n} · <b class="r-${C.r}">${RN[C.r]}</b></div><div>${tags(a.tr)}</div></div></div>
${bar(a.trust)}<div class="mut">Vertrauen ${a.trust} von 100 · ${tl(a.trust)}${a.toy?' · hat sein Lieblingsspielzeug':''}</div>
<div class="mut">${a.col?'Kam mit Halsband und Namensmarke.':'Kam ohne Halsband, den Namen hast du ausgesucht.'} Wohnt im ${HOME[a.sp]}.</div>
${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}
<div class="btns"><button class="px" data-a="care" data-v="feed">Füttern <small>2 Futter</small></button><button class="px" data-a="care" data-v="pet">Streicheln</button><button class="px" data-a="care" data-v="play">Spielen</button><button class="px alt" data-a="care" data-v="gift"${a.toy?' disabled':''}>Spielzeug <small>10 Herzen</small></button>${(a.sp==='cat'||a.sp==='dog')?`<button class="px alt" data-a="inout">${e.out?'Reinholen':'In den Garten'}</button>`:''}</div>
${accBlock(a)}<p class="mut">In der Nachtwache macht Vertrauen ${esc(a.name)} um ${Math.round(a.trust/2)} % stärker.</p>`},
room(sp){const r=resid(sp),cap=G.cap[sp],L=lv(G.ans),uc=80+(cap-2)*40;return`<h2>${HOME[sp]}</h2><p class="mut">${HOMED[sp]} ${r.length} von ${cap} Plätzen belegt.</p><div class="alist">${r.length?r.map(aRow).join(''):'<p class="mut">Hier wohnt noch niemand.</p>'}</div><div class="btns">${cap<8?`<button class="px" data-a="upg" data-v="${sp}"${G.taler<uc?' disabled':''}>Ausbauen: +1 Platz <small>${uc} Taler</small></button>`:'<span class="mut">Voll ausgebaut.</span>'}</div>`},
build(sp){const L=lv(G.ans),lk=L<BLV[sp];return`<h2>Bauplatz: ${HOME[sp]}</h2><p>${HOMED[sp]}</p><p class="mut">Erst mit dem ${HOME[sp]} laufen dir ${SPN[sp]=== 'Eule'?'Eulen':SPN[sp]==='Hase'?'Hasen':'Igel'} zu.</p>${lk?`<p class="msg">Ab Stufe ${BLV[sp]}. Vermittle Tiere, um aufzusteigen.</p>`:`<div class="btns"><button class="px grn" data-a="build" data-v="${sp}"${G.taler<BCOST[sp]?' disabled':''}>Bauen <small>${BCOST[sp]} Taler</small></button></div>`}`},
stray(){const s=G.stray;if(!s)return'';const C=COATS[s.sp][s.c],room=G.built[s.sp],full=resid(s.sp).length>=G.cap[s.sp];return`<div class="dh"><img class="por" src="${portrait(s.sp,s.c,s.col)}" alt=""><div><h2>${s.col?esc(s.name)+' ist zugelaufen':'Ein '+SPN[s.sp]+' ist zugelaufen'}</h2><div class="mut">${SPN[s.sp]}, ${C.n} · <b class="r-${C.r}">${RN[C.r]}</b></div><div class="mut">Wirkt: ${s.tr.join(', ')}</div></div></div>
${s.col?`<p>Trägt ein Halsband. Auf der Marke steht <b>${esc(s.name)}</b>.</p>`:`<p>Kein Halsband. Wie soll ${s.sp==='cat'?'die Katze':s.sp==='dog'?'der Hund':s.sp==='rab'?'der Hase':s.sp==='hed'?'der Igel':'die Eule'} heißen?</p><div class="ren"><input id="sn" maxlength="16" placeholder="Name" value="${esc(D.nm||'')}" aria-label="Name"><button class="px alt" data-a="sugg">Vorschlag</button></div>`}
${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}
${!room?`<p class="msg">Dafür brauchst du erst den ${HOME[s.sp]}.</p><div class="btns"><button class="px" data-a="openB" data-v="${s.sp}">Zum Bauplatz</button><button class="px alt" data-a="dclose">Später</button></div>`:full?`<p class="msg">Im ${HOME[s.sp]} ist kein Platz mehr. Baue aus oder vermittle ein Tier.</p><div class="btns"><button class="px" data-a="room" data-v="${s.sp}">${HOME[s.sp]} öffnen</button><button class="px alt" data-a="dclose">Später</button></div>`:`<div class="btns"><button class="px grn" data-a="take">Aufnehmen</button><button class="px alt" data-a="dclose">Später</button></div>`}`},
req(i){const q=G.req[i];if(!q)return'';const c=resid(q.sp);return`<div class="dh"><img class="por hum" src="${humU(q)}" alt=""><div><h2>${esc(q.who)}</h2><p>„${esc(q.txt)}“</p></div></div><div class="mut">Gesucht: ${SPN[q.sp]}, ${q.tr}, Vertrauen ab ${q.min}. Belohnung ${q.t} Taler und ${q.a} Ansehen.</div><div class="alist">${c.length?c.map(a=>{const ok=a.tr.includes(q.tr)&&a.trust>=q.min;return`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b><br>${tags(a.tr,q.tr)}<span class="mut">Vertrauen ${a.trust}${a.tr.includes(q.tr)?(a.trust<q.min?', noch zu scheu':', passt'):', passt nicht'}</span></span><button class="px grn" data-a="adopt" data-v="${i}:${a.id}"${ok?'':' disabled'}>Vermitteln</button></div>`}).join(''):`<p class="mut">Du hast gerade keine passenden Tiere.</p>`}</div>`},
board(){return`<h2>Pinnwand: Vermittlung</h2><p class="mut">Familien, die ein Tier suchen. Sie warten auch draußen am Tor.</p><div class="alist">${G.req.map((q,i)=>`<button class="arow" data-a="openR" data-v="${i}"><img src="${humU(q)}" alt="" class="hum"><span><b>${esc(q.who)}</b><br>${esc(q.txt)}<br><span class="mut">${SPN[q.sp]}, ${q.tr} · ${q.t} Taler</span></span></button>`).join('')}</div>`},
mail(){const L=[['tr','Training erledigt','+20 Futter und eine Lumi-Box'],['wa','2 Liter Wasser getrunken','Wassertrog voll: +6 Herzen'],['sk','Skincare gemacht','+5 Herzen']];return`<h2>Post aus Lumi</h2><p class="mut">Ein Bonus für deinen echten Tag, keine Pflicht. Hier mit Beispielwerten.</p><div class="alist">${L.map(([k,l,r])=>`<div class="arow"><span><b>${l}</b><br><span class="mut">${r}</span></span><button class="px" data-a="claim" data-v="${k}"${G.daily[k]?'':' disabled'}>${G.daily[k]?'Abholen':'Abgeholt'}</button></div>`).join('')}</div>`},
store(){return`<h2>Vorrat</h2><p>${G.futter} Futter im Lager. Futter gibt es in der Nachtwache, aus deinem Alltag oder hier.</p><div class="btns"><button class="px" data-a="buy"${G.taler<25?' disabled':''}>10 Futter kaufen <small>25 Taler</small></button></div>`},
album(){const all=[];for(const sp in COATS)for(const c in COATS[sp])all.push([sp,c]);const n=all.filter(([s,c])=>G.seen.includes(s+':'+c)).length;return`<h2>Tieralbum · ${n} von ${all.length}</h2><p class="mut">Seltene Tiere laufen nur zu, wenn ihr Zuhause gebaut ist.</p><div class="alb">${all.map(([s,c])=>{const h=G.seen.includes(s+':'+c),C=COATS[s][c];return`<div class="${h?'':'no'}"><img src="${portrait(s,c,0)}" alt="">${h?C.n:'?'}<br><span class="r-${C.r}">${RN[C.r]}</span></div>`}).join('')}</div>`}};
const HU={};function humU(q){const k=q.lk+(q.kid?'k':'');if(HU[k])return HU[k];const h=human(LOOKS[q.lk],0),c=cv(h.width*4,h.height*4),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(h,0,0,c.width,c.height);return HU[k]=c.toDataURL()}


function newReq(){const L=lv(G.ans);const sps=['cat','dog','rab','hed','owl'].filter(s=>G.built[s]);const sp=pick(sps),tr=pick(TRAITS.filter(t=>t!=='ängstlich'));const W={ruhig:'ein ruhiges Tier für unsere kleine Wohnung',verspielt:'jemanden zum Toben',mutig:'einen mutigen Begleiter für den Garten',verfressen:'ein Tier, das gerne isst, wir kochen viel',verschmust:'jemanden zum Kuscheln',neugierig:'ein neugieriges Tier, das alles erkundet'};const min=20+Math.floor(Math.random()*4)*10;const lk=Math.floor(Math.random()*LOOKS.length);return{who:pick(['Herr Becker','Lena und Tom','Familie Nowak','Opa Karl','Studentin Ida','Familie Schmidt','Frau Öztürk']),txt:`Wir suchen ${W[tr]}.`,sp,tr,min,t:50+min+L*10,a:40+L*10,lk,kid:Math.random()<.3?1:0}}
function spawnStray(){if(G.stray)return;const L=lv(G.ans);const sps=['cat','dog','rab','hed','owl'].filter(s=>G.built[s]||L>=BLV[s]-1);const sp=pick(sps);const cs=Object.keys(COATS[sp]),w={g:60,s:26,e:11,l:3};let tot=cs.reduce((s,c)=>s+w[(COATS[sp]?.[c]||{}).r],0),r=Math.random()*tot,c=cs[0];for(const q of cs){r-=w[(COATS[sp]?.[q]||{}).r];if(r<0){c=q;break}}const t1=pick(TRAITS),t2=pick(TRAITS.filter(t=>t!==t1)),col=Math.random()<.45;G.stray={sp,c,name:col?pick(NAMES[sp]):'',tr:Math.random()<.5?[t1]:[t1,t2],trust:t1==='ängstlich'?0:10,col:col?1:0};mkStray();save();toast(col?`${G.stray.name} steht am Tor.`:'Ein Tier ohne Halsband steht am Tor.')}
function mkStray(){STRAY=G.stray?{d:G.stray,x:-16,y:282,fr:0,arr:0}:null}
function mkVis(){VIS.length=0;G.req.slice(0,2).forEach((q,i)=>VIS.push({look:LOOKS[q.lk],kid:q.kid,x:500+i*30,y:284,fr:0,mv:1}))}
function lvlCheck(o){const L=lv(G.ans);if(L>o){const un=Object.keys(BLV).filter(s=>BLV[s]===L).map(s=>HOME[s]).concat(L===2?['Außengehege']:L===3?['Teich']:[]);toast(`Stufe ${L}!${un.length?' Jetzt baubar: '+un.join(', ')+'.':''}`);hofBg();labels()}}

const H={
go(v){go(v)},dclose(){closeD()},openA(v){openD('animal',Number(v))},openR(v){openD('req',Number(v))},openB(v){openD('build',v)},room(v){openD('room',v)},build(v){if(D&&D.k==='build'&&D.v===v){const c=BCOST[v];if(G.taler<c)return;G.taler-=c;G.built[v]=1;save();hofBg();labels();hud();toast(`${HOME[v]} ist fertig.`);openD('room',v)}else openD(G.built[v]?'room':'build',v)},
pond(){openD('pond')},mail(){openD('mail')},board(){openD('board')},store(){openD('store')},album(){openD('album')},
ren(){D.edit=1;renderD();setTimeout(()=>{const i=$('#rn');if(i){i.focus();i.select()}},30)},
rensave(){const a=A(D.v),v=($('#rn').value||'').trim();if(v)a.name=v.slice(0,16);D.edit=0;save();renderD()},
care(v){const a=A(D.v);if(!a)return;const now=performance.now();a.cd=a.cd||{};if(a.cd[v]&&now-a.cd[v]<2000){D.msg=`${a.name} braucht eine kleine Pause.`;return renderD()}let d=0,h=0,m='';
if(v==='feed'){if(G.futter<2){D.msg='Kein Futter mehr. Hol welches in der Nachtwache oder im Vorrat.';return renderD()}G.futter-=2;d=a.tr.includes('verfressen')?10:7;h=1;m=`${a.name} frisst alles auf.`}
if(v==='pet'){if(a.tr.includes('ängstlich')&&a.trust<25){d=2;m=`${a.name} zuckt zurück. Erst ein paarmal füttern, dann klappt es.`}else{d=a.tr.includes('verschmust')?8:5;h=1;m=a.sp==='cat'?`${a.name} schnurrt.`:a.sp==='dog'?`${a.name} wedelt mit dem Schwanz.`:`${a.name} hält still und genießt es.`}}
if(v==='play'){d=a.tr.includes('verspielt')?8:4;h=a.tr.includes('verspielt')?3:1;m=`${a.name} tobt herum.`;const e=ent(a);e.st='play';e.t=3;const R=areaOf(a,e);e.tx=rnd(R[0],R[2]);e.ty=rnd(R[1],R[3])}
if(v==='gift'){if(G.herz<10){D.msg='Dafür brauchst du 10 Herzen.';return renderD()}G.herz-=10;a.toy=1;d=15;m=`${a.name} liebt das neue Spielzeug.`}
a.cd[v]=now;const o=tl(a.trust);a.trust=Math.min(100,a.trust+d);G.herz+=h;hearts(a,Math.max(2,Math.round(d/3)));if(tl(a.trust)!==o)m+=` Jetzt: ${tl(a.trust)}.`;D.msg=m;const e=ent(a);if(v!=='play'){e.st='sit';e.t=3}save();hud();renderD()},
inout(){const a=A(D.v),e=ent(a);doorGo(a,e);D.msg=e.out?`${a.name} geht rein.`:`${a.name} geht raus in den Garten.`;renderD()},
sugg(){D.nm=pick(NAMES[G.stray.sp]);renderD()},
take(){const s=G.stray;let name=s.name;if(!s.col){name=(($('#sn')||{}).value||'').trim();if(!name){D.msg='Gib dem Tier noch einen Namen.';return renderD()}}const a={id:G.aid++,sp:s.sp,c:s.c,name:name.slice(0,16),tr:s.tr,trust:s.trust,col:s.col};G.an.push(a);if(!G.seen.includes(s.sp+':'+s.c))G.seen.push(s.sp+':'+s.c);G.stray=null;const e=ent(a);e.out=1;e.x=240;e.y=200;if(a.sp==='owl'){e.x=436;e.y=200}if(a.sp==='rab'){e.x=48;e.y=210}if(a.sp==='hed'){e.x=140;e.y=232}e.st='sit';e.t=2;STRAY=null;hearts(a,5);save();toast(`${a.name} wohnt jetzt im ${HOME[a.sp]}.`);openD('animal',a.id);setTimeout(spawnStray,20000)},
adopt(v){const[i,id]=v.split(':').map(Number);const q=G.req[i],a=A(id);if(!a||!q)return;const o=lv(G.ans);G.an=G.an.filter(x=>x!==a);delete ENT[a.id];G.taler+=q.t;G.ans+=q.a;const vis=VIS[i];LEAVE.push({look:LOOKS[q.lk],x:vis?vis.x:276,y:vis?vis.y:284,sp:a.sp,c:a.c,fr:0});G.req[i]=newReq();mkVis();VIS.forEach((w,j)=>{if(j!==i){w.x=276+j*24;w.y=284;w.mv=0}});save();closeD();hud();toast(`${a.name} hat ein Zuhause bei ${q.who}. +${q.t} Taler, +${q.a} Ansehen.`);lvlCheck(o);RB.buero=null;setTimeout(spawnStray,5000)},
upg(sp){const uc=80+(G.cap[sp]-2)*40;if(G.taler<uc)return;G.taler-=uc;G.cap[sp]++;save();hud();labels();renderD()},
claim(k){if(!G.daily[k])return;G.daily[k]=0;if(k==='tr'){G.futter+=20;G.box=(G.box||0)+1}else if(k==='wa')G.herz+=6;else G.herz+=5;save();hud();renderD()},
buy(){if(G.taler<25)return;G.taler-=25;G.futter+=10;save();hud();renderD()},
reset(){if(D&&D.k==='reset'){G=fresh();save();location.reload()}}};

/* ---------- Bildschirm ---------- */
const cvs=$('#cv');let X=cvs.getContext('2d');
let scene='hof',SC=2,CW=400,CH=200;const cam={x:0,y:0};
function layout(){const st=$('#stage'),W=st.clientWidth,H=st.clientHeight,dpr=window.devicePixelRatio||1;st.dataset.sc=scene;
if(scene==='td'){const land=W>H*1.15;st.classList.add('tdm');st.classList.toggle('land',land);const trw=Math.min(370,Math.round(W*.45));st.style.setProperty('--trw',trw+'px');const aw=W-(land?trw:0),ah=land?H:H-Math.min(240,H*.42);let s=Math.min(aw/256,ah/320);s=Math.max(.5,Math.floor(s*dpr*2)/(dpr*2));if(cvs.width!==256||cvs.height!==320){cvs.width=256;cvs.height=320}const v=$('#view');v.style.width=256*s+'px';v.style.height=320*s+'px';cvs.style.width='100%';cvs.style.height='100%';SC=s;X.imageSmoothingEnabled=false;return}
st.classList.remove('tdm','land');const v=$('#view');v.style.width='';v.style.height='';
const m=Math.min(W,H);let s=Math.round(m/200*2)/2;if(m<300)s=Math.max(1,Math.round(m/170*2)/2);s=Math.max(1,s);SC=s;CW=Math.ceil(W/s);CH=Math.ceil(H/s);cvs.width=CW;cvs.height=CH;cvs.style.width=CW*s+'px';cvs.style.height=CH*s+'px';X.imageSmoothingEnabled=false;camSnap();$('#rot').hidden=!(H>W*1.1)||localStorage.getItem('th-rot')==='1'}
window.addEventListener('resize',()=>layout());
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3000)}
function hud(){$('#res').innerHTML=[['coin',G.taler,'Taler'],['food',G.futter,'Futter'],['heart',G.herz,'Herzen']].map(([i,n,l])=>`<span class="chip" title="${l}"><img src="${icoU(i)}" alt="${l}">${n}</span>`).join('');const L=lv(G.ans),a=lvB(L),b=lvB(L+1);$('#lvt').textContent='Stufe '+L;$('#lvb').style.width=Math.round((G.ans-a)/(b-a)*100)+'%';$('#bagn').textContent=G.box?G.box:'';$('#bagn').hidden=!G.box}

/* ---------- Tiere ---------- */
const ENT={};const FX=[];let STRAY=null;const VIS=[];const LEAVE=[];
const AREA={hofG:[198,162,290,246],cg:[30,52,150,124],dr:[332,52,450,118],rab:[30,196,70,222],hed:[100,222,180,244],room:[22,64,330,152]};
const OWLP=[[424,182],[440,200],[432,212],[446,182]];
const ADOOR={hof:[240,132],room:[176,160]};
function areaOf(a,e){if(a.sp==='cat'||a.sp==='dog'){if(!e.out)return AREA.room;if(a.sp==='cat'&&G.built.cg)return AREA.cg;if(a.sp==='dog'&&G.built.dr)return AREA.dr;return AREA.hofG}return AREA[a.sp]||AREA.hofG}
function sceneOf(a,e){return(a.sp==='cat'||a.sp==='dog')&&!e.out?a.sp:'hof'}
function ent(a){let e=ENT[a.id];if(!e){e=ENT[a.id]={out:!isNight()&&Math.random()<.5,st:'idle',t:Math.random()*2,fr:0,flip:Math.random()<.5};const r=areaOf(a,e);e.x=rnd(r[0],r[2]);e.y=rnd(r[1],r[3]);if(a.sp==='owl'){const p=OWLP[a.id%OWLP.length];e.x=p[0];e.y=p[1]}}return e}
function doorGo(a,e){const d=e.out?ADOOR.hof:ADOOR.room;e.st='door';e.tx=d[0];e.ty=d[1]}
function think(a,e){const r=Math.random(),R=areaOf(a,e);
if(isNight()){if((a.sp==='cat'||a.sp==='dog')&&e.out){doorGo(a,e);return}if(a.sp!=='owl'||r<.5){e.st='sleep';e.t=rnd(8,16);return}}
if(a.sp==='owl'){if(r<.25){const p=pick(OWLP);e.st='walk';e.tx=p[0];e.ty=p[1];e.fly=1}else{e.st=r<.75?'sit':'sleep';e.t=rnd(4,10)}return}
if((a.sp==='cat'||a.sp==='dog')&&r<.06){doorGo(a,e);return}
if(r<.42){e.st='walk';e.tx=rnd(R[0],R[2]);e.ty=rnd(R[1],R[3])}else if(r<.62){e.st='sit';e.t=rnd(3,7)}else if(r<.78){e.st='sleep';e.t=rnd(6,14)}else{e.st='play';e.t=rnd(3,6);if(a.sp==='dog'&&e.out&&!G.built.dr){e.tx=BALL.x;e.ty=BALL.y}else{e.tx=rnd(R[0],R[2]);e.ty=rnd(R[1],R[3])}}}
const BALL={x:240,y:210,vx:0,vy:0};
function moveTo(e,s,dt){const dx=e.tx-e.x,dy=e.ty-e.y,d=Math.hypot(dx,dy);if(d<1.2)return true;const m=Math.min(s*dt,d);e.x+=dx/d*m;e.y+=dy/d*m;if(Math.abs(dx)>.4)e.flip=dx<0;return false}
const SPD={cat:14,dog:17,rab:11,hed:6,owl:30};
function updAnimals(dt){G.an.forEach(a=>{const e=ent(a);e.fr+=dt;
if(e.out&&((a.sp==='cat'&&G.built.cg)||(a.sp==='dog'&&G.built.dr))&&!isNight()){e.tg=(e.tg||0)+dt;if(e.tg>45){e.tg=0;if(a.trust<100){a.trust++;hearts(a,1);save()}}}
if(e.hold>0){e.hold-=dt;return}
if(e.st==='walk'||e.st==='door'){if(moveTo(e,SPD[a.sp]*(e.st==='door'?1.3:1),dt)){if(e.st==='door'){e.out=!e.out;const d=e.out?ADOOR.hof:ADOOR.room;e.x=d[0];e.y=d[1]+(e.out?4:-4);const R=areaOf(a,e);e.st='walk';e.tx=rnd(R[0],R[2]);e.ty=rnd(R[1],R[3]);if(isNight()&&!e.out){e.tx=rnd(40,310);e.ty=rnd(110,150)}}else{e.fly=0;think(a,e)}}}
else if(e.st==='play'){if(a.sp==='dog'&&e.out&&!G.built.dr){e.tx=BALL.x;e.ty=BALL.y+2;if(moveTo(e,34,dt)){const g=rnd(0,Math.PI*2);BALL.vx=Math.cos(g)*55;BALL.vy=Math.sin(g)*40}}else if(moveTo(e,a.sp==='cat'?26:20,dt)){const R=areaOf(a,e);e.tx=rnd(R[0],R[2]);e.ty=rnd(R[1],R[3])}e.t-=dt;if(e.t<=0)think(a,e)}
else{e.t-=dt;if(e.t<=0)think(a,e);if(e.st==='sleep'&&Math.random()<dt*.5)FX.push({k:'z',x:e.x+4,y:e.y-14,vy:-6,t:0,d:1.6,sc:sceneOf(a,e)})}});
BALL.x+=BALL.vx*dt;BALL.y+=BALL.vy*dt;BALL.vx*=Math.pow(.25,dt);BALL.vy*=Math.pow(.25,dt);const R=AREA.hofG;if(BALL.x<R[0]||BALL.x>R[2]){BALL.vx*=-1;BALL.x=Math.max(R[0],Math.min(R[2],BALL.x))}if(BALL.y<R[1]||BALL.y>R[3]){BALL.vy*=-1;BALL.y=Math.max(R[1],Math.min(R[3],BALL.y))}}
function poseOf(a,e){const f=Math.floor(e.fr*6)%2;const mv=e.st==='walk'||e.st==='door'||e.st==='play';
if(a.sp==='owl')return e.fly?'fly':e.st==='sleep'?'sleep':'sit';
if(a.sp==='hed')return e.st==='sleep'?'ball':'walk0';
if(a.sp==='rab')return mv?(f?'hop':'walk0'):e.st==='sleep'?'sleep':'walk0';
if(mv){if(a.sp==='cat'&&e.st==='play'&&f)return'pounce';return f?'walk1':'walk0'}
return e.st==='sleep'?'sleep':'sit'}
function drawA(a,e,sel){const s=aSprA(a,poseOf(a,e),e.flip);const hop=a.sp==='rab'&&poseOf(a,e)==='hop'?2:0;const fy=e.fly?8:0;X.fillStyle='rgba(0,0,0,.18)';X.fillRect(Math.round(e.x-s.width/3),Math.round(e.y-1),Math.round(s.width*2/3),2);X.drawImage(s,Math.round(e.x-s.width/2),Math.round(e.y-s.height+1-hop-fy));if(sel)arrow(e.x,e.y-s.height-2)}
function arrow(x,y){const b=Math.floor(performance.now()/250)%2;x=Math.round(x);y=Math.round(y)+b;Rr(X,'#2a1d15',x-4,y-1,9,4);Rr(X,'#f2c94c',x-3,y,7,2);Rr(X,'#2a1d15',x-2,y+3,5,1);Rr(X,'#f2c94c',x-2,y+2,5,1);Rr(X,'#f2c94c',x-1,y+3,3,1);Rr(X,'#2a1d15',x-1,y+4,3,1);Rr(X,'#f2c94c',x,y+4,1,1)}
function heart(x,y,al){X.globalAlpha=al;Rr(X,'#e8939e',x,y,2,2);Rr(X,'#e8939e',x+3,y,2,2);Rr(X,'#e8939e',x,y+1,5,2);Rr(X,'#e8939e',x+1,y+3,3,1);Rr(X,'#e8939e',x+2,y+4,1,1);X.globalAlpha=1}
function hearts(a,n){const e=ENT[a.id];if(!e)return;for(let i=0;i<n;i++)FX.push({k:'h',x:e.x+rnd(-6,6),y:e.y-16,vy:-rnd(12,20),t:0,d:rnd(1,1.5),sc:sceneOf(a,e)})}
function drawFX(dt){for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;f.y+=f.vy*dt;if(f.t>=f.d){FX.splice(i,1);continue}if(f.sc!==scene)continue;const al=1-f.t/f.d;if(f.k==='h')heart(Math.round(f.x),Math.round(f.y),al);else if(f.k==='z'){X.globalAlpha=al;Rr(X,'#f6ead2',f.x|0,f.y|0,3,1);Rr(X,'#f6ead2',(f.x|0)+1,(f.y|0)+1,1,1);Rr(X,'#f6ead2',f.x|0,(f.y|0)+2,3,1);X.globalAlpha=1}else if(f.k==='s'){X.globalAlpha=al*.6;Rr(X,'#d8d2c8',Math.round(f.x),Math.round(f.y),3,3);X.globalAlpha=1}}}

/* ---------- Spielfigur und Wege ---------- */
const P={x:240,y:150,dir:'d',fr:0,path:[],then:null,mv:0};
const GR={};const CS=4;
function grid(s){const m=MAPS2[s],k=s+JSON.stringify(G.built);if(GR[s]&&GR[s].k===k)return GR[s];const w=Math.ceil(m.w/CS),h=Math.ceil(m.h/CS),b=new Uint8Array(w*h);const R=solids(s);
for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=i*CS+CS/2,y=j*CS+CS/2;for(const r of R)if(x>r[0]-3&&x<r[2]+3&&y>r[1]-1&&y<r[3]+2){b[j*w+i]=1;break}}return GR[s]={k,w,h,b}}
function freeAt(g,x,y){const i=Math.floor(x/CS),j=Math.floor(y/CS);return i>=0&&j>=0&&i<g.w&&j<g.h&&!g.b[j*g.w+i]}
function los(g,a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/2);for(let i=1;i<=n;i++){const t=i/n;if(!freeAt(g,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))return false}return true}
function findPath(tx,ty){const g=grid(scene);let si=Math.floor(P.x/CS),sj=Math.floor(P.y/CS);const W=g.w,Hh=g.h;
if(g.b[sj*W+si]){let best=null,bd=1e9;for(let j=0;j<Hh;j++)for(let i=0;i<W;i++)if(!g.b[j*W+i]){const d=(i-si)**2+(j-sj)**2;if(d<bd){bd=d;best=[i,j]}}if(!best)return[];si=best[0];sj=best[1];P.x=si*CS+CS/2;P.y=sj*CS+CS/2}
const par=new Int32Array(W*Hh).fill(-2),q=new Int32Array(W*Hh);let qh=0,qt=0;const st=sj*W+si;par[st]=-1;q[qt++]=st;let bi=st,bd=1e18;const ti=tx/CS,tj=ty/CS;
while(qh<qt){const c=q[qh++],ci=c%W,cj=(c/W)|0;const d=(ci+.5-ti)**2+(cj+.5-tj)**2;if(d<bd){bd=d;bi=c}
for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const ni=ci+di,nj=cj+dj;if(ni<0||nj<0||ni>=W||nj>=Hh)continue;const n=nj*W+ni;if(par[n]!==-2||g.b[n])continue;if(di&&dj&&(g.b[cj*W+ni]||g.b[nj*W+ci]))continue;par[n]=c;q[qt++]=n}}
const cells=[];for(let c=bi;c!==-1;c=par[c])cells.push([(c%W)*CS+CS/2,((c/W)|0)*CS+CS/2]);cells.reverse();
const end=freeAt(g,tx,ty)?[tx,ty]:cells[cells.length-1];if(cells.length)cells[cells.length-1]=end;else cells.push(end);
const out=[];let cur=[P.x,P.y],k=0;while(k<cells.length){let j=cells.length-1;while(j>k&&!los(g,cur,cells[j]))j--;out.push(cells[j]);cur=cells[j];k=j+1}return out}
function walkTo(x,y,then){P.path=findPath(x,y);P.then=then||null;if(!P.path.length&&then){P.then=null;then()}}
let MARK=null;
function updPlayer(dt){if(D){P.mv=0;return}if(P.path.length){const t=P.path[0],dx=t[0]-P.x,dy=t[1]-P.y,d=Math.hypot(dx,dy),s=74*dt;P.mv=1;P.fr+=dt;if(Math.abs(dx)>Math.abs(dy))P.dir=dx<0?'l':'r';else P.dir=dy<0?'u':'d';if(d<=s){P.x=t[0];P.y=t[1];P.path.shift();if(!P.path.length){P.mv=0;const f=P.then;P.then=null;if(f)f()}}else{P.x+=dx/d*s;P.y+=dy/d*s}}else P.mv=0}
function drawP(){const f=P.mv?1+Math.floor(P.fr*8)%2:0;const s=playerS(G.pl||DEFPL,P.dir,f);X.fillStyle='rgba(0,0,0,.2)';X.fillRect(Math.round(P.x-5),Math.round(P.y-1),10,2);X.drawImage(s,Math.round(P.x-8),Math.round(P.y-25-(P.mv&&f===1?1:0)))}
function camSnap(){const m=MAPS2[scene];if(!m)return;cam.x=camT(m.w,CW,P.x);cam.y=camT(m.h,CH,P.y)}
function camT(mw,vw,p){return mw<=vw?(mw-vw)/2:Math.max(0,Math.min(mw-vw,p-vw/2))}
function camUpd(dt){const m=MAPS2[scene];const tx=camT(m.w,CW,P.x),ty=camT(m.h,CH,P.y-8);const k=Math.min(1,dt*7);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k}

/* ---------- Szenen wechseln ---------- */
let busy=0;
function enter(to,pos){if(busy)return;busy=1;const f=$('#fade');f.classList.add('on');setTimeout(()=>{const from=scene;if(D)closeD();scene=to;const p=pos||spawnFor(to,from);P.x=p[0];P.y=p[1];P.path=[];P.then=null;P.dir=to==='hof'&&from!=='td'?'d':(p[1]>120?'u':'d');if(to!=='hof'&&!RB[to])roomBg(to);$('#hud').hidden=false;$('#hb').hidden=false;$('#tray').hidden=true;layout();labels();camSnap();sceneName(MAPS2[to].n);f.classList.remove('on');busy=0},170)}
function go(s){if(s==='td'){if(D)closeD();$('#scn').classList.remove('on');scene='td';$('#hud').hidden=true;$('#hb').hidden=true;$('#tray').hidden=false;$('#ui').innerHTML='';layout();tdEnter();return}enter(s,s==='hof'&&scene==='td'?[274,244]:null)}
let snT;function sceneName(n){const e=$('#scn');e.textContent=n;e.classList.add('on');clearTimeout(snT);snT=setTimeout(()=>e.classList.remove('on'),1400)}

/* ---------- Beschriftungen ---------- */
let LBL=[];
function labels(){const u=$('#ui');if(scene==='td'){u.innerHTML='';LBL=[];return}const O=objs(scene);LBL=[];u.innerHTML=O.map((o,i)=>o.lab?`<button class="lbl${o.a==='enter'?' door':''}" data-a="obj" data-v="${i}">${esc(o.lab)}</button>`:'').join('');let k=0;O.forEach((o,i)=>{if(o.lab){LBL.push({el:u.children[k++],x:o.lp[0],y:o.lp[1]})}});lblPos()}
function lblPos(){for(const l of LBL)l.el.style.transform=`translate(${Math.round((l.x-cam.x)*SC)}px,${Math.round((l.y-cam.y)*SC)}px) translate(-50%,-50%)`}
function act(o){if(o.a==='enter')return enter(o.v);if(o.a==='go')return go(o.v);if(o.a==='wardrobe')return openD('char');if(o.a==='encl')return openD('encl',o.v);if(o.a==='pond')return openD('pond');if(o.a==='room')return openD(G.built[o.v]||o.v==='cat'||o.v==='dog'?'room':'build',o.v);if(o.a==='build')return openD(G.built[o.v]?'room':'build',o.v);openD(o.a,o.v)}
function useObj(o){const near=Math.hypot(P.x-o.ap[0],P.y-o.ap[1])<6||(o.a!=='enter'&&P.x>o.rc[0]-14&&P.x<o.rc[2]+14&&P.y>o.rc[1]-14&&P.y<o.rc[3]+20);if(near){P.path=[];act(o)}else walkTo(o.ap[0],o.ap[1],()=>act(o))}

/* ---------- Zeichnen ---------- */
const BUT=[{x:220,y:180,t:0,p:0,c:'#f6ead2'},{x:270,y:200,t:3,p:2,c:'#f2c94c'},{x:120,y:170,t:5,p:4,c:'#e8939e'}];
function hofUpd(dt){if(STRAY){const s=STRAY;if(!s.arr){s.x+=22*dt;s.fr+=dt;if(s.x>=232){s.x=232;s.arr=1}}}
VIS.forEach((v,i)=>{v.fr+=dt;const ty=284,tx=276+i*24;if(Math.abs(v.x-tx)>1||Math.abs(v.y-ty)>1){const dx=tx-v.x,dy=ty-v.y,d=Math.hypot(dx,dy);v.x+=dx/d*Math.min(22*dt,d);v.y+=dy/d*Math.min(22*dt,d);v.mv=1;v.fl=dx<0}else v.mv=0});
for(let i=LEAVE.length-1;i>=0;i--){const l=LEAVE[i];l.x+=24*dt;l.fr+=dt;if(l.x>520)LEAVE.splice(i,1)}
if(Math.random()<dt*1.2)FX.push({k:'s',x:283+rnd(0,6),y:4,vy:-8,t:0,d:2.5,sc:'hof'});
BUT.forEach(b=>{b.t+=dt;b.x+=Math.cos(b.t*.7+b.p)*14*dt;b.y+=Math.sin(b.t*1.1+b.p)*9*dt;if(b.x<40||b.x>440)b.p+=Math.PI;if(b.y<156||b.y>246)b.p+=Math.PI/2})}
function draw(now,dt){const m=MAPS2[scene];X.setTransform(1,0,0,1,0,0);X.fillStyle=scene==='hof'?GSA()[0]:'#1b120c';X.fillRect(0,0,CW,CH);
const ox=Math.round(-cam.x),oy=Math.round(-cam.y);X.setTransform(1,0,0,1,ox,oy);
if(scene==='hof'){X.drawImage(HB,0,0);envUnder(now,dt)}else X.drawImage(RB[scene]||roomBg(scene),0,0);
const b=Math.floor(now/250)%2;const list=[];
G.an.forEach(a=>{const e=ent(a);if(sceneOf(a,e)===scene)list.push({y:e.y,f:()=>drawA(a,e,SEL===a.id)})});
list.push({y:P.y,f:drawP});if(window.moreList)moreList(list);
if(scene==='hof'){
 if(!isNight())list.push({y:BALL.y+3,f:()=>X.drawImage(prop('ball'),Math.round(BALL.x-4),Math.round(BALL.y-6))});
 if(STRAY){const s=STRAY;list.push({y:s.y,f:()=>{const sp=aSpr(s.d.sp,s.d.c,s.arr?(s.d.sp==='cat'||s.d.sp==='dog'?'sit':'walk0'):(Math.floor(s.fr*6)%2?'walk1':'walk0'),0,s.d.col);X.drawImage(sp,Math.round(s.x-sp.width/2),Math.round(s.y-sp.height+1));if(s.arr){const by=Math.round(s.y-sp.height-14+b),sx=Math.round(s.x);Rr(X,'#2a1d15',sx-4,by-1,9,12);Rr(X,'#fbf1d9',sx-3,by,7,10);Rr(X,'#c8462c',sx-1,by+1,3,5);Rr(X,'#c8462c',sx-1,by+7,3,2)}}})}
 VIS.forEach(v=>list.push({y:v.y,f:()=>{let h=human(v.look,typeof hwf==='function'?hwf(v,v.mv):v.mv&&Math.floor(v.fr*5)%2,typeof hdir==='function'?hdir(v):'d');if(v.fl&&v.mv)h=h;X.drawImage(h,Math.round(v.x-9),Math.round(v.y-27));if(v.kid){const k=human({...LOOKS[3],kid:1},0);X.drawImage(k,Math.round(v.x+5),Math.round(v.y-27))}if(!v.mv){const by=Math.round(v.y-38+b),vx=Math.round(v.x);Rr(X,'#2a1d15',vx-5,by-1,11,10);Rr(X,'#fbf1d9',vx-4,by,9,8);heart(vx-2,by+2,1)}}}));
 LEAVE.forEach(l=>list.push({y:l.y,f:()=>{const h=human(l.look,typeof hwf==='function'?hwf(l,1):Math.floor(l.fr*5)%2,typeof hdir==='function'?hdir(l):'d');X.drawImage(h,Math.round(l.x-9),Math.round(l.y-27));const s=aSpr(l.sp,l.c,Math.floor(l.fr*6)%2?'walk1':'walk0',0,1);X.drawImage(s,Math.round(l.x+6),Math.round(l.y-s.height+1))}}))}
list.sort((p,q)=>p.y-q.y).forEach(o=>o.f());
if(scene==='hof'){if(!isNight()&&season()!=='wi')BUT.forEach(u=>{const w=Math.floor(u.t*8)%2,ux=Math.round(u.x),uy=Math.round(u.y);Rr(X,u.c,ux-(w?1:2),uy,w?1:2,2);Rr(X,u.c,ux+1,uy,w?1:2,2);Rr(X,'#2a1d15',ux,uy,1,2)});
 if(G.daily.tr||G.daily.wa||G.daily.sk){Rr(X,'#c8462c',211,226+b,2,8);Rr(X,'#c8462c',213,226+b,5,4)}}
if(MARK){MARK.t+=dt;if(MARK.t>.6)MARK=null;else{X.globalAlpha=1-MARK.t/.6;X.strokeStyle='#fbefd2';X.lineWidth=1;X.beginPath();X.ellipse(MARK.x,MARK.y,3+MARK.t*8,1.5+MARK.t*4,0,0,7);X.stroke();X.globalAlpha=1}}
drawFX(dt);envOver(now,dt);X.setTransform(1,0,0,1,0,0);envScreen(dt);lblPos()}

/* ---------- Eingabe ---------- */
function tapWorld(x,y){
const hit=G.an.filter(a=>sceneOf(a,ent(a))===scene).sort((p,q)=>ent(q).y-ent(p).y).find(a=>{const e=ent(a);return Math.abs(e.x-x)<12&&y>e.y-22&&y<e.y+5});
if(hit){SEL=hit.id;const e=ent(hit);if(Math.hypot(P.x-e.x,P.y-e.y)<30){P.path=[];openD('animal',hit.id)}else walkTo(e.x,e.y+6,()=>openD('animal',hit.id));return}
if(scene==='hof'){if(STRAY&&STRAY.arr&&Math.abs(x-STRAY.x)<14&&y>STRAY.y-34&&y<STRAY.y+6){walkTo(STRAY.x,STRAY.y-6,()=>openD('stray'));return}
 const v=VIS.findIndex(v=>Math.abs(x-v.x)<10&&y>v.y-40&&y<v.y+4);if(v>=0){walkTo(VIS[v].x,VIS[v].y-8,()=>openD('req',v));return}
 if(!isNight()&&Math.hypot(x-BALL.x,y-BALL.y)<9){BALL.vx=rnd(-70,70);BALL.vy=rnd(-50,50);return}}
const O=objs(scene);for(let i=O.length-1;i>=0;i--){const o=O[i],r=o.rc;if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3]){useObj(o);return}}
SEL=null;MARK={x,y,t:0};walkTo(x,y)}
cvs.addEventListener('pointerdown',e=>{if(busy)return;const r=cvs.getBoundingClientRect(),sx=(e.clientX-r.left)*cvs.width/r.width,sy=(e.clientY-r.top)*cvs.height/r.height;if(scene==='td')tdTap(sx,sy);else tapWorld(sx+cam.x,sy+cam.y)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=H[b.dataset.a]||(window.TH&&TH[b.dataset.a]);if(f)f(b.dataset.v)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='rn')H.rensave();if(e.key==='Enter'&&e.target.id==='sn')H.take();if(e.key==='Escape'&&D)closeD()});
document.addEventListener('input',e=>{if(e.target.id==='sn'&&D)D.nm=e.target.value;if(e.target.id==='pn'&&D&&D.L)D.L.name=e.target.value});
let last=performance.now(),DT=1/60;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;DT=dt;
try{X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';if(scene==='td'){tdLoop(dt,now)}else{updAnimals(dt);hofUpd(dt);updPlayer(dt);camUpd(dt);draw(now,dt)}}catch(e){logErr(e)}}
function logErr(e){try{const L=JSON.parse(localStorage.getItem('th-err')||'[]'),m=String(e&&e.message||e)+' | '+String(e&&e.stack||'').split('\n').slice(0,3).join(' < ')+' | '+scene;if(!L.length||L[L.length-1].m!==m){L.push({m,t:new Date().toLocaleString('de-DE')});localStorage.setItem('th-err',JSON.stringify(L.slice(-6)))}}catch(x){}}
window.addEventListener('error',e=>logErr(e.error||e.message));

/* ---------- Licht, Wetter, Teich ---------- */
const OV=cv(480,320),OX=OV.getContext('2d');const SPT=[];
function envUnder(now,dt){fishSync();fishUpd(dt);if(!G.built.pond)return;const w=season()==='wi';X.save();X.beginPath();X.ellipse(PC0[0],PC0[1],42,20,0,0,7);X.clip();FE.forEach((f,i)=>{X.globalAlpha=w?.35:.9;X.drawImage(fishS(G.fish[i],f.fl),Math.round(f.x-6),Math.round(f.y-4))});X.globalAlpha=1;for(let i=RIP.length-1;i>=0;i--){const q=RIP[i];q.t+=dt;if(q.t>1.2){RIP.splice(i,1);continue}if(q.t<0)continue;X.strokeStyle=`rgba(220,240,255,${1-q.t/1.2})`;X.beginPath();X.ellipse(q.x,q.y,3+q.t*10,1.5+q.t*4,0,0,7);X.stroke()}X.restore()}
const LIGHTS={hof:[[217,92,30],[263,92,30],[59,240,42],[415,240,42],[203,83,24],[275,83,24],[206,42,18],[274,42,18],[240,130,30]],flur:[[200,90,110]],cat:[[176,90,110]],dog:[[176,90,110]],buero:[[176,90,110],[168,74,40]]};
function envOver(now,dt){const P2=phase();if(P2==='tag')return;const m=MAPS2[scene];
if(scene!=='hof'){(WINS[scene]||[]).forEach(([a,b,w,h])=>{Rr(X,P2==='nacht'?'#1c2a5a':P2==='abend'?'#e08a5a':'#f2c9a0',a,b,w,h);Rr(X,'#f4f0e9',a+w/2-1,b,2,h);if(P2==='nacht'){dot(X,'#fff6c2',a+3,b+3);dot(X,'#fff6c2',a+w-5,b+6);dot(X,'#f3e9c6',a+w-8,b+2,3,3)}});if(P2!=='nacht')return}
OX.globalCompositeOperation='source-over';OX.clearRect(0,0,480,320);OX.fillStyle=scene!=='hof'?'rgba(14,20,62,.3)':P2==='nacht'?'rgba(14,20,62,.56)':P2==='abend'?'rgba(150,60,40,.22)':'rgba(255,190,120,.12)';OX.fillRect(0,0,m.w,m.h);
if(P2!=='morgen'){OX.globalCompositeOperation='destination-out';(LIGHTS[scene]||[]).forEach(([a,b,rr])=>{const g=OX.createRadialGradient(a,b,2,a,b,rr*(P2==='nacht'?1:.7));g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(1,'rgba(0,0,0,0)');OX.fillStyle=g;OX.beginPath();OX.arc(a,b,rr,0,7);OX.fill()})}
X.drawImage(OV,0,0,m.w,m.h,0,0,m.w,m.h);
if(scene==='hof'&&(P2==='nacht'||P2==='abend')){[196,268].forEach(a=>{Rr(X,'#ffd877',a,76,14,14);Rr(X,'#f4f0e9',a+6,76,2,14);Rr(X,'#f4f0e9',a,82,14,2)});[201,269].forEach(a=>Rr(X,'#ffd877',a,38,10,9));[[216,89],[262,89],[57,239],[413,239]].forEach(([a,b])=>Rr(X,'#fff2b0',a,b,4,6))}
if(scene==='hof'&&P2==='nacht'&&season()==='so'){for(let i=0;i<14;i++){const a=(i*61+Math.sin(now/1500+i)*20+400)%440+20,b2=158+((i*37)%90)+Math.cos(now/1100+i)*8;if(Math.sin(now/350+i*2)>.3)Rr(X,'#f6e27a',a|0,b2|0,1,1)}}}
function envScreen(dt){if(scene!=='hof'){SPT.length=0;return}const S=season();const WW=typeof wxNow==='function'?wxNow():'sonne',kind=S==='wi'?(WW==='schnee'?'snow':null):(WW==='regen'||WW==='gewitter')?null:S==='he'?'leaf':S==='fr'?'petal':null;if(kind&&SPT.length<(kind==='snow'?Math.round(CW*CH/1100):Math.round(CW*CH/3200))&&Math.random()<(kind==='snow'?.9:.3))SPT.push({k:kind,x:Math.random()*CW,y:-4,t:0,p:Math.random()*6});
for(let i=SPT.length-1;i>=0;i--){const p=SPT[i];p.t+=dt;if(p.k==='snow'){p.y+=16*dt;p.x+=Math.sin(p.t+p.p)*.3;Rr(X,'#ffffff',Math.round(p.x),Math.round(p.y),1,1)}else{p.y+=12*dt;p.x+=Math.sin(p.t*2+p.p)*.5;Rr(X,p.k==='leaf'?['#c8743c','#d9a040','#a8551e'][i%3]:'#f2b8cc',Math.round(p.x),Math.round(p.y),2,1)}if(p.y>CH+4)SPT.splice(i,1)}}
setInterval(()=>{const k=season()+phase();if(k!==setInterval.k){if(setInterval.k){hofBg();labels()}setInterval.k=k}},30000);

/* ---------- Fenster: Gehege, Teich, Zeit ---------- */
const ECOST={cg:150,dr:150},ELV={cg:2,dr:2},EN2={cg:'Katzen-Freigehege',dr:'Hundeauslauf'},ED={cg:'Ein Außengehege mit Netz, Katzenhaus, Kletterbrett und Tunnel. Katzen draußen gewinnen hier langsam Vertrauen dazu.',dr:'Ein eingezäunter Auslauf mit Hürden, Tunnel und Reifen. Hunde draußen gewinnen hier langsam Vertrauen dazu.'};
Object.assign(DLG,{
encl(k){const b=G.built[k],L=lv(G.ans);return`<h2>${EN2[k]}</h2><p>${ED[k]}</p>${b?`<p class="mut">Gebaut. ${resid(k==='cg'?'cat':'dog').filter(a=>ent(a).out).length} ${k==='cg'?'Katzen':'Hunde'} sind gerade draußen.</p>`:L<ELV[k]?`<p class="msg">Ab Stufe ${ELV[k]}.</p>`:`<div class="btns"><button class="px grn" data-a="ebuild" data-v="${k}"${G.taler<ECOST[k]?' disabled':''}>Bauen <small>${ECOST[k]} Taler</small></button></div>`}`},
pond(){const L=lv(G.ans);if(!G.built.pond)return`<h2>Teich</h2><p>Ein Teich mit Seerosen und Schilf. Hier kannst du Fische halten und füttern.</p>${L<3?'<p class="msg">Ab Stufe 3.</p>':`<div class="btns"><button class="px grn" data-a="pbuild"${G.taler<250?' disabled':''}>Bauen <small>250 Taler</small></button></div>`}`;const f=G.fish||[],cnt={};f.forEach(k=>cnt[k]=(cnt[k]||0)+1);const w=season()==='wi';
return`<h2>Teich · ${f.length} von 8 Fischen</h2>${w?'<p class="mut">Im Winter ist der Teich zugefroren. Die Fische ruhen unter dem Eis.</p>':'<p class="mut">Gefütterte Fische bringen Herzen.</p>'}${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}<div class="btns"><button class="px" data-a="ffeed"${!f.length||w?' disabled':''}>Füttern <small>1 Futter</small></button></div><div class="alist">${Object.entries(FISH).map(([k,q])=>`<div class="arow"><img src="${fishU(k)}" alt="" style="width:52px"><span><b>${q.n}</b> <span class="r-${q.r}">${RN[q.r]}</span><br><span class="mut">${cnt[k]?cnt[k]+' im Teich':'noch keiner'}</span></span><button class="px" data-a="fbuy" data-v="${k}"${G.taler<q.p||f.length>=8?' disabled':''}>Kaufen <small>${q.p} Taler</small></button></div>`).join('')}</div>`},
env(){const e=G.env||{};const row=(k,opts,cur)=>`<div class="btns">${opts.map(([v,l])=>`<button class="px ${cur===v?'grn':'alt'}" data-a="envset" data-v="${k}:${v}">${l}</button>`).join('')}</div>`;return`<h2>Zeit und Jahreszeit</h2><p>Das Tierheim folgt deiner echten Uhrzeit und dem Datum. Jetzt: ${SEAS[season()]}, ${PHN[phase()]}.</p><p class="mut">Zum Ausprobieren kannst du es hier umstellen.</p><b>Tageszeit</b>${row('t',[['auto','Echt'],['morgen','Morgen'],['tag','Tag'],['abend','Abend'],['nacht','Nacht']],e.t||'auto')}<b>Jahreszeit</b>${row('s',[['auto','Echt'],['fr','Frühling'],['so','Sommer'],['he','Herbst'],['wi','Winter']],e.s||'auto')}`},
menu(){return`<h2>Menü</h2><div class="btns col"><button class="px" data-a="char">Figur ändern</button><button class="px" data-a="env">Zeit und Jahreszeit</button><button class="px" data-a="album">Tieralbum</button><button class="px alt" data-a="reset0">Neu anfangen</button></div><p class="mut">Tippe auf den Boden, um hinzulaufen. Tippe auf Türen, Tiere und Schilder, um sie zu benutzen.</p>`},
reset(){return`<h2>Neu anfangen?</h2><p>Alle Tiere, Taler und Gebäude dieser Vorschau werden gelöscht.</p><div class="btns"><button class="px red" data-a="reset">Ja, neu anfangen</button><button class="px alt" data-a="dclose">Abbrechen</button></div>`},
char(){const L=D.L||(D.L={...(G.pl||DEFPL)});const sw=(k,arr)=>`<div class="sw">${arr.map((c,i)=>`<button data-a="pset" data-v="${k}:${i}" class="${L[k]===i?'on':''}" style="background:${c}" aria-label="Farbe ${i+1}"></button>`).join('')}</div>`;const ch=(k,obj)=>`<div class="btns">${Object.entries(obj).map(([v,l])=>`<button class="px ${L[k]===v?'grn':'alt'} sm" data-a="pset" data-v="${k}:${v}">${l}</button>`).join('')}</div>`;
return`<h2>${G.pl?'Kleiderschrank':'Willkommen im Tierheim'}</h2>${G.pl?'':'<p class="mut">Erstell zuerst deine Figur. Du kannst sie später im Kleiderschrank in deinem Zimmer ändern.</p>'}<div class="cc"><div class="ccp"><img src="${playerU(L,6)}" alt="Deine Figur"><div class="ccs"><img src="${pU(L,'r')}" alt=""><img src="${pU(L,'u')}" alt=""></div><button class="px grn" data-a="psave">${G.pl?'Speichern':'Los geht’s'}</button></div><div class="ccf">
 ${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}<label>Name<input id="pn" maxlength="14" value="${esc(L.name||'')}" placeholder="Dein Name"></label>
<b>Figur</b>${ch('g',{m:'Männlich',w:'Weiblich'})}<b>Hautton</b>${sw('skin',SKIN)}<b>Frisur</b>${ch('hs',HSTY)}<b>Haarfarbe</b>${sw('hc',HAIRC)}<b>Oberteil</b>${ch('top',TOPS)}${sw('tc',CLOTH)}<b>${L.top==='kleid'?'Schuhe':'Hose'}</b>${sw('pc',PANTS)}</div></div>
`},
bag(){const owned=Object.keys(ACC).filter(k=>G.inv[k]);return`<h2>Tasche</h2><div class="boxrow"><img src="${boxU()}" alt="" class="bx"><span><b>${G.box||0} Lumi-Box${G.box===1?'':'en'}</b><br><span class="mut">Boxen bekommst du über die Post aus Lumi und für gewonnene Nachtwachen. Darin sind Sachen zum Anziehen für deine Tiere.</span></span></div><div class="btns"><button class="px grn" data-a="bopen"${G.box?'':' disabled'}>Box öffnen</button><button class="px alt" data-a="bbuy"${G.herz<20?' disabled':''}>Box kaufen <small>20 Herzen</small></button></div>
<h2 style="margin-top:12px">Anziehsachen</h2>${owned.length?`<div class="alb">${owned.map(k=>`<div><img src="${accU(k)}" alt="">${ACC[k].n}<br><span class="r-${ACC[k].r}">${RN[ACC[k].r]}</span><br><span class="mut">${G.inv[k]}x, ${free(k)} frei</span></div>`).join('')}</div><p class="mut">Anziehen: Tippe ein Tier an, dann auf eine Sache unter „Anziehen“.</p>`:'<p class="mut">Noch leer. Öffne eine Box.</p>'}`},
box(){const v=D.v||{};if(!v.k)return`<h2>Lumi-Box</h2><div class="bxo${v.sh?' shake':''}"><img src="${boxU()}" alt=""></div><div class="btns"><button class="px grn" data-a="broll"${v.sh?' disabled':''}>${v.sh?'Wird geöffnet …':'Öffnen'}</button></div>`;const a=ACC[v.k];return`<h2>${a.n}</h2><div class="bxo got r-b-${a.r}"><img src="${accU(v.k)}" alt=""></div><p class="ctr"><b class="r-${a.r}">${RN[a.r]}</b> · für ${SLOTN[a.s]==='Kopf'?'den Kopf':SLOTN[a.s]==='Hals'?'den Hals':'die Augen'}</p><div class="btns"><button class="px grn" data-a="bopen"${G.box?'':' disabled'}>Nächste Box <small>${G.box} übrig</small></button><button class="px alt" data-a="bag">Zur Tasche</button></div>`}});
function free(k){return(G.inv[k]||0)-G.an.filter(a=>a.acc&&a.acc[ACC[k].s]===k).length}
function accBlock(a){const ks=Object.keys(ACC).filter(k=>G.inv[k]);if(!ks.length)return`<p class="mut">Anziehen: Öffne eine Lumi-Box in der Tasche, dann kannst du ${esc(a.name)} etwas anziehen.</p>`;const w=a.acc||{};return`<b>Anziehen</b><div class="accs">${ks.map(k=>{const on=w[ACC[k].s]===k;return`<button data-a="wear" data-v="${k}" class="${on?'on':''}"${!on&&free(k)<1?' disabled':''}><img src="${accU(k)}" alt=""><span>${ACC[k].n}</span></button>`}).join('')}</div>`}
const PUC={};function pU(L,d){const k=JSON.stringify(L)+d;if(PUC[k])return PUC[k];const s=playerS(L,d,0),c=cv(s.width*3,s.height*3),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(s,0,0,c.width,c.height);return PUC[k]=c.toDataURL()}
let BXU=null;function boxU(){if(BXU)return BXU;const s=bake(18,16,x=>{Rr(x,'#c9a6d8',2,6,14,9);Rr(x,'#b088c8',1,3,16,4);Rr(x,'#f2c94c',8,3,2,12);Rr(x,'#f2c94c',1,4,16,2);E(x,'#f2c94c',6,2,3,1.8);E(x,'#f2c94c',12,2,3,1.8)},['#c9a6d8','#b088c8','#f2c94c'],x=>{dot(x,'#fff6c2',3,8,2,1);dot(x,'#8a68a8',2,14,14,1)}),c=cv(72,64),y=c.getContext('2d');y.imageSmoothingEnabled=false;y.drawImage(s,0,0,72,64);return BXU=c.toDataURL()}
const BW={g:56,s:30,e:11,l:3};
function rollAcc(){let r=Math.random()*100,rr='g',acc=0;for(const k of['g','s','e','l']){acc+=BW[k];if(r<acc){rr=k;break}}return pick(Object.keys(ACC).filter(k=>ACC[k].r===rr))}
Object.assign(H,{
obj(v){const o=objs(scene)[Number(v)];if(o)useObj(o)},
encl(v){openD('encl',v)},ebuild(v){if(G.taler<ECOST[v])return;G.taler-=ECOST[v];G.built[v]=1;save();hofBg();labels();hud();toast(`${EN2[v]} ist fertig.`);renderD()},
pbuild(){if(G.taler<250)return;G.taler-=250;G.built.pond=1;G.fish=G.fish||[];G.fish.push('gold','gold');save();hofBg();labels();hud();toast('Der Teich ist fertig. Zwei Goldfische schwimmen schon drin.');renderD()},
fbuy(k){const q=FISH[k];G.fish=G.fish||[];if(G.taler<q.p||G.fish.length>=8)return;G.taler-=q.p;G.fish.push(k);save();hud();D.msg=`Ein ${q.n} schwimmt jetzt im Teich.`;RIP.push({x:PC0[0],y:PC0[1],t:0});renderD()},
ffeed(){const now=performance.now();if(G.futter<1)return;if(G.fcd&&now-G.fcd<8000){D.msg='Die Fische sind noch satt.';return renderD()}G.fcd=now;G.futter-=1;const n=G.fish.length;G.herz+=n;FE.forEach(f=>{f.tx=PC0[0]+rnd(-6,6);f.ty=PC0[1]+rnd(-3,3);f.t=3});for(let i=0;i<4;i++)RIP.push({x:PC0[0]+rnd(-8,8),y:PC0[1]+rnd(-3,3),t:-i*.2});save();hud();D.msg=`Die Fische schnappen nach dem Futter. +${n} Herzen.`;renderD()},
env(){openD('env')},envset(v){const[k,val]=v.split(':');G.env=G.env||{};G.env[k]=val;save();hofBg();SPT.length=0;labels();renderD()},
menu(){openD('menu')},char(){openD('char')},reset0(){openD('reset')},
pset(v){const[k,val]=v.split(':');const nm=($('#pn')||{}).value;if(nm!==undefined)D.L.name=nm;D.L[k]=/^\d+$/.test(val)?Number(val):val;renderD()},
psave(){const nm=(($('#pn')||{}).value||'').trim();if(!nm){D.msg='Gib deiner Figur noch einen Namen.';return renderD()}D.L.name=nm.slice(0,14);const first=!G.pl;G.pl=D.L;save();closeD();if(first){toast(`Hallo ${G.pl.name}! Tippe auf den Boden, um zu laufen.`)}},
bag(){openD('bag')},bopen(){if(!G.box)return;openD('box',{})},bbuy(){if(G.herz<20)return;G.herz-=20;G.box=(G.box||0)+1;save();hud();renderD()},
broll(){if(!G.box||D.v.sh)return;D.v.sh=1;renderD();setTimeout(()=>{if(!D||D.k!=='box')return;G.box--;const k=rollAcc();G.inv[k]=(G.inv[k]||0)+1;D.v={k};save();hud();renderD()},900)},
wear(k){const a=A(D.v);if(!a)return;a.acc=a.acc||{};const s=ACC[k].s;if(a.acc[s]===k)delete a.acc[s];else{if(free(k)<1)return;a.acc[s]=k}save();renderD()},
rotx(){localStorage.setItem('th-rot','1');$('#rot').hidden=true}});

function boot(){hofBg();G.an.forEach(ent);if(G.stray){mkStray();STRAY.x=232;STRAY.arr=1}mkVis();VIS.forEach((v,i)=>{v.x=276+i*24;v.mv=0});hud();scene='hof';P.x=240;P.y=150;layout();labels();camSnap();requestAnimationFrame(loop);if(!G.pl)openD('char')}
