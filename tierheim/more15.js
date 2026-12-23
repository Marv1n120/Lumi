/* ===== Erweiterung 15: Kirche, Freundschaft mit Dorfbewohnern, Haustiere der Familien, schöne Marktstände mit Verkäufern, Licht bei Nacht, Vögel ===== */
MAPS2.ort.w=960;RB.ort=null;
const CHX=890;
/* ---------- Kirche ---------- */
function churchD(x){const S=season(),cx=CHX;Rr(x,'rgba(0,0,0,.18)',840,118,102,6);
 const stone=(X0,Y0,W,H)=>{Rr(x,'#e4dccb',X0,Y0,W,H);for(let j=Y0;j<Y0+H;j+=5){const off=((j-Y0)/5%2)*5;for(let i=X0-off;i<X0+W;i+=10)if(i>=X0)Rr(x,'#d0c6b0',i,j,1,5);Rr(x,'#d0c6b0',X0,j,W,1)}Rr(x,'#f4eee2',X0,Y0,1,H)};
 stone(844,58,92,60);Pg(x,'#4a5466',[838,61,942,61,922,34,858,34]);for(let j=37;j<61;j+=4){const t=(j-34)/27;Rr(x,'#3a4252',858-20*t,j,84+40*t,1)}Rr(x,'#66728a',858,34,84,2);
 [856,924].forEach(a=>{E(x,'#8a8070',a,70,7,6);Rr(x,'#8a8070',a-7,70,14,30);Rr(x,'#2f4a8a',a-5,70,10,28);E(x,'#2f4a8a',a,70,5,4.5);[['#c8462c',-4,70],['#f2c94c',1,73],['#5f8a3a',-4,80],['#c8462c',1,85],['#f2c94c',-4,90],['#7a5aa0',1,93]].forEach(([c,u,v])=>dot(x,c,a+u,v,3,5));Rr(x,'#2a2a3a',a-.5,66,1,32);Rr(x,'#2a2a3a',a-5,82,10,1);Rr(x,'#a89e8c',a-8,99,16,2)});
 stone(872,30,36,88);Rr(x,'#c8beaa',906,30,2,88);Pg(x,'#3a4252',[868,33,912,33,890,6]);Pg(x,'#4f5a6e',[868,33,890,33,890,6]);Rr(x,'#2a3040',867,31,46,3);Rr(x,'#c8a64a',889,0,2,8);Rr(x,'#c8a64a',886,2,8,2);
 E(x,'#2a2a30',cx,44,8,8);E(x,'#f4f0e9',cx,44,7,7);Rr(x,'#2a2a30',cx-.5,39,1,5.5);Rr(x,'#2a2a30',cx,43.5,4,1);[0,1,2,3].forEach(k=>dot(x,'#2a2a30',cx+Math.round(Math.cos(k*Math.PI/2)*5.5)-.5,44+Math.round(Math.sin(k*Math.PI/2)*5.5)-.5,1,1));
 [882,898].forEach(a=>{Rr(x,'#3a3020',a-3,57,6,12);E(x,'#3a3020',a,57,3,2.5);for(let j=59;j<69;j+=2)Rr(x,'#8a6a40',a-3,j,6,1)});
 E(x,'#8a8070',cx,76,5,5);E(x,'#c8462c',cx,76,3.5,3.5);dot(x,'#f2c94c',cx-1,75,2,2);
 E(x,'#8a8070',cx,90,10,9);Rr(x,'#8a8070',cx-10,90,20,28);E(x,'#6b4428',cx,91,8,7);Rr(x,'#6b4428',cx-8,91,16,27);Rr(x,'#4f3018',cx-.5,85,1,33);for(let j=94;j<116;j+=6){dot(x,'#c8a64a',cx-6,j,1,1);dot(x,'#c8a64a',cx+5,j,1,1)}dot(x,'#c8a64a',cx-3,104,2,2);dot(x,'#c8a64a',cx+2,104,2,2);
 Rr(x,'#b8b0a0',874,118,32,3);Rr(x,'#a8a090',870,121,40,3);dot(x,'#d0c8b8',874,118,32,1);
 Rr(x,'#5a3820',840,104,31,11);Rr(x,'#f4e3c1',841,105,29,9);ptxt(x,'KIRCHE',844,107,'#3a2a1c');
 if(S==='wi'){Pg(x,'#ffffff',[858,35,922,35,925,38,855,38]);Pg(x,'#ffffff',[872,30,908,30,890,10,890,14]);Rr(x,'#ffffff',867,30,46,2)}
 // Garten unten
 const r=rng(950);tree(x,900,372);[[860,420],[932,420]].forEach(([a,b])=>{E(x,'rgba(0,0,0,.15)',a,b+1,13,2);Rr(x,'#6b4428',a-10,b-6,2,6);Rr(x,'#6b4428',a+8,b-6,2,6);Rr(x,'#a8693a',a-12,b-8,24,3);Rr(x,'#c98a52',a-12,b-8,24,1);Rr(x,'#8a5a34',a-12,b-15,24,2);Rr(x,'#8a5a34',a-12,b-12,24,2)});trashBin(x,896,424);
 if(S!=='wi')for(let i=0;i<26;i++)dot(x,['#e8556a','#f2c94c','#f4f0e9','#c9a6d8'][i%4],830+r()*120|0,440+r()*16|0,2,2);
 Rr(x,'#5a3820',876,322,2,14);Rr(x,'#5a3820',914,322,2,14);Rr(x,'#5a3820',870,318,52,12);Rr(x,'#f4e3c1',872,320,48,8);ptxt(x,'FRANZISKUS',874,321,'#3a2a1c')}
const _ortBg15=ortBg;ortBg=function(){const c=_ortBg15();churchD(c.getContext('2d'));return c};
const OLAMP2=[[940,134],[836,288],[944,288]];OLAMP2.forEach(l=>OLAMP.push(l));LIGHTS.ort.push(...OLAMP2.map(([a,b])=>[a,b-30,30]),[856,84,22],[924,84,22],[CHX,104,20]);
function lampD(x,a,b){const S=season();E(x,'rgba(0,0,0,.18)',a+3,b+1,6,1.5);Rr(x,'#2a2a30',a-1,b-26,3,26);Rr(x,'#2a2a30',a-4,b-1,9,2);Rr(x,'#ffe08a',a-3,b-32,7,6);Rr(x,'#2a2a30',a-.5,b-32,1,6);Pg(x,'#2a2a30',[a-4,b-32,a+5,b-32,a+.5,b-36]);if(S==='wi')Rr(x,'#c8462c',a-3,b-22,7,3)}
const _ortBg15b=ortBg;ortBg=function(){const c=_ortBg15b(),x=c.getContext('2d');OLAMP2.forEach(([a,b])=>lampD(x,a,b));return c};
const _sol15=solids;solids=function(s){let R=_sol15(s);if(s==='ort'){R=R.filter(r=>!(r[0]===816&&r[2]===820));R.push([956,0,960,480],[0,0,960,128],[840,30,942,118],[892,362,908,376],[848,412,872,422],[920,412,944,422],[890,416,902,426]);OLAMP2.forEach(([a,b])=>R.push([a-2,b-3,a+3,b+1]))}return R};
const _objs15=objs;objs=function(s){const O=_objs15(s);if(s==='ort')O.push({rc:[872,30,908,118],ap:[CHX,130],lab:'Kirche',lp:[CHX,108],a:'kirche',v:''});return O};

/* ---------- Freundschaft ---------- */
VN.lange={n:'Pfarrerin Lange',d:'Pfarrerin Lange',s:'kirche',lk:{hair:'#9a9a9a',skin:'#f0c8a0',shirt:'#2a2a40',pants:'#2a2a40',fem:1,dress:'#2a2a40'}};VWO.kirche='in der Kirche';
const FRP=['brandt','mia','petersen','okafor','ahrens','nolte','emma','jonas','lange'];
const FRL={brandt:[['Der Wind kommt heute von Westen. Das merke ich in den Knien.','Früher war hier am Platz eine Schmiede. Das weiß heute kaum noch jemand.'],['Meine Frau hat die Linde hinter der Kirche gepflanzt. Da sitze ich manchmal.','Die Meisen am Vogelhaus haben Nachwuchs. Schau mal vorbei, wenn du Zeit hast.'],['Du bist ein guter Mensch, {P}. Das sage ich nicht oft.','Seit du hier bist, gehe ich wieder öfter raus. Danke dafür.']],
 mia:[['Wusstest du, dass Igel ganz viele Stacheln haben? So fünftausend. Oder fünfhundert.','Ich darf nicht allein über die Straße. Aber bis zum Brunnen schon!'],['Ich hab ein Buch über Kaninchen gelesen. Zweimal!','Wenn ich groß bin, habe ich auch ein Tierheim. Ein noch größeres. Aber nur ein bisschen.'],['Du bist meine Lieblings-Erwachsene. Nicht Mama sagen!','Ich hab dir ein Bild gemalt. Es hängt noch am Kühlschrank, weil ich es fertig machen muss.']],
 petersen:[['Das Dorfblatt erscheint jeden Monat. Du stehst auch bald drin, wart’s ab.','Hast du gehört? Bei Emma gibt es jetzt Dinkelbrot. Neumodisch.'],['Moritz schläft am liebsten auf meinen Zeitungen. Natürlich auf den ungelesenen.','Ich schreibe seit 31 Jahren fürs Dorfblatt. Ich weiß alles über jeden. Fast.'],['Ich verrate dir was: Herr Brandt hat Emma früher Gedichte geschrieben. Pssst.','Wenn jemand schlecht über dein Tierheim redet, bekommt er es mit mir zu tun.']],
 okafor:[['Die Kapelle sucht noch eine Tuba. Spielst du zufällig Tuba?','Am Brunnen klingt Musik am schönsten. Das liegt an den Mauern.'],['Meine Großmutter hielt Ziegen. Die waren lauter als jede Blaskapelle.','Ich übe ein neues Stück. Es heißt „Der Hund, der mitsang“. Du weißt, warum.'],['Beim nächsten Fest spiele ich ein Lied für dein Tierheim. Es ist schon geschrieben.','Du bist jederzeit zum Essen eingeladen. Mein Jollof-Reis ist der beste im Landkreis.']],
 ahrens:[['Denk an den Impfpass, wenn du ein Tier bringst.','Heute war ein Papagei hier, der hat „Aua“ gesagt. Er hatte nichts.'],['Ich bin Tierärztin geworden, weil ich als Kind einen Spatz gesund gepflegt habe. Wie Mia.','Deine Tiere sehen gut aus. Man merkt, dass du dich kümmerst.'],['Wenn nachts etwas ist: Klingel einfach. Für dich mache ich auf.','Ehrlich, ich bin froh, dass es dein Tierheim gibt. Vorher wusste ich oft nicht, wohin mit den Fundtieren.']],
 nolte:[['Neue Ware ist da. Quietscheentchen in drei Größen.','Ein Halsband sagt viel über einen Hund. Und über seinen Menschen.'],['Den Laden hat schon mein Vater geführt. Damals hieß er „Futter und Pfote“.','Stammgäste bekommen bei mir immer ein Leckerli extra. Für die Tiere, nicht für dich.'],['Ich lege dir die besten Sachen zurück, bevor sie ins Schaufenster kommen.','Ohne dein Tierheim wäre mein Laden halb so lebendig. Danke.']],
 emma:[['Frisch aus dem Ofen. Riechst du das?','Um vier Uhr stehe ich auf. Jeden Tag. Auch sonntags.'],['Das Rezept für die Rosinenschnecken ist von meiner Oma. Geheim natürlich.','Herr Brandt kauft seit zwanzig Jahren jeden Morgen zwei Brötchen. Nie drei.'],['Zu deinem Geburtstag backe ich dir einen Kuchen in Hundeform. Versprochen.','Weißt du, was das Schönste am Backen ist? Dass Leute wie du wiederkommen.']],
 jonas:[['Jetzt ist die richtige Zeit für Zwiebeln. Oder für gar nichts, je nach Wetter.','Regen ist gut. Zu viel Regen ist schlecht. So einfach ist Gärtnern.'],['Ich rede mit meinen Pflanzen. Die Tomaten hören am besten zu.','Im Gewächshaus überwintert ein Igel. Ich habe ihn Kaktus genannt.'],['Wenn du willst, zeige ich dir, wie man Rosen veredelt. Das kann im Dorf sonst keiner.','Du hast ein gutes Händchen. Für Tiere jedenfalls. Pflanzen üben wir noch.']],
 lange:[['Die Glocken läuten um zwölf. Wenn sie nicht klemmen.','Der heilige Franziskus hat mit den Vögeln geredet. Ich versuche es auch, aber sie antworten nie.'],['Einmal im Jahr segnen wir die Tiere des Dorfes. Bring deine gern mit.','Im Sommer ist es in der Kirche schön kühl. Dann schläft Moritz manchmal unter der Bank.'],['Du tust viel Gutes, {P}. Man sieht es nicht immer, aber es zählt.','Wenn du mal reden willst: Die Tür steht offen. Auch ohne Grund.']]};
const GIFTS={blume:{n:'Blumenstrauß',p:8,w:'gaert'},kuchen:{n:'Rosinenschnecke',p:5,w:'baeck'},lk:{n:'Leckerli'}};
const LIKE={brandt:{kuchen:1},mia:{lk:1,kuchen:1},petersen:{blume:1,lk:1},okafor:{kuchen:1,blume:-1},ahrens:{blume:1},nolte:{kuchen:1,lk:-1},emma:{blume:1,kuchen:-1},jonas:{kuchen:1,blume:-1},lange:{blume:1,kuchen:1}};
const DISL={okafor:'„Blumen? Hatschi! Danke, aber ich bekomme davon Heuschnupfen.“',nolte:'„Leckerli? Die verkaufe ich doch selbst. Aber danke.“',emma:'„Eine Rosinenschnecke? Von mir? Das ist, als würdest du dem Meer Wasser schenken.“',jonas:'„Blumen habe ich selbst genug. Aber lieb gemeint.“'};
const dayK=()=>new Date().toDateString();
function frGet(p){G.fr=G.fr||{};const f=G.fr[p]||(G.fr[p]={v:0,m:0,t:'',g:'',s:0});if(f.s){const days=(Date.now()-f.s)/864e5;if(days>=6){f.lang=1;if(f.m>-1)f.m=-1;const dec=Math.floor((days-5)/3);if(dec>0&&!f.dk){f.v=Math.max(0,f.v-dec);f.dk=1}}}return f}
const frLvl=v=>['Fremd','Bekannt','Freundlich','Befreundet','Gute Freunde'][Math.min(4,Math.floor(v/20))];
const frMood=m=>m>=2?'bester Laune':m===1?'gut gelaunt':m===0?'freundlich':m===-1?'etwas kühl':'verstimmt';
const frPips=v=>{const n=Math.min(5,Math.floor(v/20)+(v>=100?0:0));let h='';for(let i=0;i<5;i++)h+=`<span class="frp${i<n?' on':''}"></span>`;return h};
function frSeen(p){const f=frGet(p);f.s=Date.now();f.lang=0;f.dk=0}
function frGreet(p){const f=frGet(p),P=(G.pl&&G.pl.name)||'du';if(f.lang)return`„Ach, ${P}. Lange nicht gesehen. Hast du uns vergessen?“`;if(f.m<=-2)return'„Hm. Hallo.“';if(f.m===-1)return pick([`„Na, ${P}. Mal wieder in Eile?“`,'„Ach, du bist es.“']);if(f.m>=1)return pick([`„${P}! Schön, dich zu sehen.“`,`„Da ist ja ${P}! Wie geht es den Tieren?“`]);return pick([`„Hallo, ${P}.“`,`„Tag, ${P}. Viel zu tun heute?“`])}
function frLine(p){const f=frGet(p),T=FRL[p];if(!T)return'';const tier=f.v>=60?2:f.v>=25?1:0,pet=G.vpet&&G.vpet[p];if(pet&&Math.random()<.45)return pick([`„${pet.name} schläft gerade auf dem Sofa. Unglaublich, wie schnell man sich verliebt.“`,`„${pet.name} hat heute den Postboten begrüßt. Sehr gründlich.“`,`„Danke noch mal für ${pet.name}. Das Haus ist nicht mehr still.“`]);return'„'+vt(pick(T[tier]))+'“'}
function frAdd(p,dv,dm){const f=frGet(p);f.v=Math.max(0,Math.min(100,f.v+dv));f.m=Math.max(-2,Math.min(2,f.m+dm))}
function frPart(p){if(!FRL[p])return'';const f=frGet(p),td=f.t===dayK(),gd=f.g===dayK(),gi=G.gift||{};const it={blume:gi.blume||0,kuchen:gi.kuchen||0,lk:(G.it9&&G.it9.lk)||0};
 return`<div class="frb"><div class="frh"><b>${frLvl(f.v)}</b> <span class="frps">${frPips(f.v)}</span> <span class="mut">· ${frMood(f.m)}</span></div>${D&&D.frm?`<p>${esc(D.frm)}</p>`:''}<div class="btns"><button class="px" data-a="frtalk" data-v="${p}"${td?' disabled':''}>${td?'Heute schon geplaudert':'Plaudern'}</button>${Object.keys(it).map(k=>`<button class="px alt" data-a="frgift" data-v="${p}|${k}"${gd||!it[k]?' disabled':''}>${GIFTS[k].n} <small>${it[k]}x</small></button>`).join('')}</div>${gd?'<p class="mut">Heute hast du schon etwas geschenkt.</p>':!it.blume&&!it.kuchen?'<p class="mut">Geschenke: Blumensträuße gibt es in der Gärtnerei, Rosinenschnecken in der Bäckerei.</p>':''}</div>`}
H.frtalk=p=>{const f=frGet(p);if(f.t===dayK())return;const g=frGreet(p);frSeen(p);f.t=dayK();frAdd(p,f.m>0?4:3,1);save();if(D){D.frm=g+' '+frLine(p);renderD()}};
H.frgift=v=>{const[p,k]=v.split('|'),f=frGet(p);if(f.g===dayK())return;if(k==='lk'){if(!(G.it9&&G.it9.lk))return;G.it9.lk--}else{G.gift=G.gift||{};if(!G.gift[k])return;G.gift[k]--}frSeen(p);f.g=dayK();const l=(LIKE[p]||{})[k]||0,N=GIFTS[k].n;let t;if(l>0){frAdd(p,8,2);t=`„Für mich? ${N==='Leckerli'?'Leckerli':'Ein '+N}! Genau mein Geschmack. Danke!“`}else if(l<0){frAdd(p,1,-1);t=DISL[p]||'„Oh. Danke.“'}else{frAdd(p,4,1);t='„Das ist aber nett von dir. Danke!“'}save();hud();if(D){D.frm=t;renderD()}};
const _cl15=closeD;closeD=function(){if(D)D.frm=null;return _cl15.apply(this,arguments)};
// Geschenke kaufen
H.frbuy=k=>{const g=GIFTS[k];if(!g||G.taler<g.p)return;G.taler-=g.p;G.gift=G.gift||{};G.gift[k]=(G.gift[k]||0)+1;save();hud();if(D){D.msg=`${g.n} gekauft. Du hast jetzt ${G.gift[k]}. Verschenken kannst du ihn im Gespräch.`;renderD()}};
const _o9_15=DLG.o9;DLG.o9=k=>{let h=_o9_15(k);if(!h)return h;const p=SHOPN[k];const b=Object.keys(GIFTS).filter(g=>GIFTS[g].w===k).map(g=>`<div class="vqb"><b>Als Geschenk</b><p class="mut">Freust du jemanden im Dorf damit? Jeder mag etwas anderes.</p><div class="btns"><button class="px" data-a="frbuy" data-v="${g}"${G.taler<GIFTS[g].p?' disabled':''}>${GIFTS[g].n} <small>${GIFTS[g].p} Taler</small></button></div></div>`).join('');
 if(p&&!/class="vqtop"/.test(h))h=`<div class="vqtop"><div class="dh"><img class="por" src="${vqPor(p)}" alt=""><div><h2>${esc(VN[p].n)}</h2></div></div></div>`+h;if(p)h=h.replace(/(<div class="vqtop">[\s\S]*?<\/div><\/div>)/,'$1'+frPart(p));return h+b};
const _vq15=DLG.vq;DLG.vq=p=>{const h=_vq15(p);return h?h+frPart(p):h};
const _vqDone15=vqDone;vqDone=function(id){const q=VQI[id];if(q&&FRL[q.w]){frAdd(q.w,10,1);frSeen(q.w)}return _vqDone15(id)};
// Bewohner sprechen dich manchmal an
function frApproach(){if(scene!=='ort'||D||isNight()||!ORTO())return;if(Date.now()<(G.frN||0))return;G.frN=Date.now()+(35+Math.random()*25)*60000;if(Math.random()>.5){save();return}const L=['brandt','mia','petersen','okafor'];const p=pick(L);openD('frapp',p);save()}
DLG.frapp=p=>{const v=VN[p],f=frGet(p);if(!D.frm0)D.frm0=frGreet(p)+' '+frLine(p);return`<div class="dh"><img class="por" src="${vqPor(p)}" alt=""><div><h2>${esc(v.n)}</h2><div class="mut">kommt auf dich zu</div></div></div><p>${esc(D.frm0)}</p>${D.frm?`<p>${esc(D.frm)}</p>`:`<div class="btns"><button class="px grn" data-a="frok" data-v="${p}">Gern, kurz plaudern</button><button class="px alt" data-a="frno" data-v="${p}">Gerade keine Zeit</button></div>`}<div class="frh"><b>${frLvl(f.v)}</b> <span class="frps">${frPips(f.v)}</span> <span class="mut">· ${frMood(f.m)}</span></div>`};
H.frok=p=>{const f=frGet(p);frSeen(p);const first=f.t!==dayK();f.t=dayK();frAdd(p,first?4:1,1);save();D.frm=pick(['Ihr plaudert ein bisschen über das Wetter und die Tiere.','Ihr lacht zusammen über Herrn Noltes neue Quietscheentchen.','Ihr redet über das nächste Fest auf dem Platz.'])+' '+(frGet(p).m>=1?'Gute Laune steckt an.':'');renderD()};
H.frno=p=>{frAdd(p,-1,-1);frSeen(p);save();closeD();toast(`${VN[p].n} schaut ein bisschen enttäuscht.`)};
const _enter15=enter;enter=function(to,pos){const r=_enter15(to,pos);if(to==='ort')setTimeout(frApproach,1800);return r};
// Kirche
DLG.kirche=()=>{const lit=G.kz===dayK();return`<h2>Kirche St. Franziskus</h2><p>Franziskus ist der Schutzpatron der Tiere. Drinnen ist es still, es riecht nach Wachs und altem Holz. Auf einem Tisch flackern Kerzen.</p><div class="btns"><button class="px grn" data-a="kerze"${lit||G.taler<1?' disabled':''}>${lit?'Deine Kerze brennt schon':'Kerze für die Tiere anzünden'} <small>1 Taler</small></button></div>${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}<div class="dh" style="margin-top:8px"><img class="por" src="${vqPor('lange')}" alt=""><div><h2>Pfarrerin Lange</h2></div></div>${frPart('lange')}`};
H.kerze=()=>{if(G.kz===dayK()||G.taler<1)return;G.taler-=1;G.kz=dayK();G.herz+=3;save();hud();D.msg='Die kleine Flamme flackert. Du denkst an alle Tiere, die schon ein Zuhause gefunden haben. +3 Herzen.';renderD()};
const _act15=act;act=function(o){if(o.a==='kirche'){openD('kirche');return}return _act15(o)};
(()=>{const st=document.createElement('style');st.textContent='.frb{border-top:2px solid rgba(0,0,0,.12);margin-top:8px;padding-top:6px}.frh{font-size:12px;margin:4px 0}.frps{display:inline-flex;gap:2px;vertical-align:middle}.frp{width:8px;height:8px;background:#d8cbb0;border:1px solid #8a6a40}.frp.on{background:#e8556a}';document.head.appendChild(st)})();

/* ---------- Familien holen sich ein Tier ---------- */
const VPREF={brandt:['dog'],mia:['cat','rab'],petersen:['rab','hed','cat'],okafor:['dog','cat']};
const VPTXT={brandt:'Seit ich mit einem deiner Hunde spazieren war, ist es so still bei mir. Ich hätte gern einen eigenen. Gern einen ruhigen.',mia:'Mia redet von nichts anderem. Wir hätten gern ein Tier für die ganze Familie. Mia verspricht, jeden Tag zu helfen.',petersen:'Moritz braucht Gesellschaft, sagen alle. Ich glaube, ich brauche sie auch.',okafor:'Bei uns fehlt jemand, der mitsingt. Hast du ein Tier mit Rhythmus im Blut?'};
const VWHO={brandt:'Herr Brandt',mia:'Familie Kaya',petersen:'Frau Petersen',okafor:'Herr Okafor'};
const _nr15=newReq;newReq=function(){const q=_nr15();try{if(!ORTO())return q;G.vpet=G.vpet||{};const cand=Object.keys(VPREF).filter(p=>!G.vpet[p]&&frGet(p).v>=20&&!(G.req||[]).some(r=>r&&r.vil===p));if(cand.length&&Math.random()<.3){const p=pick(cand),sps=VPREF[p].filter(s=>G.built[s]&&G.an.some(a=>a.sp===s&&!a.kr));if(sps.length){const sp=pick(sps),a=pick(G.an.filter(a=>a.sp===sp&&!a.kr)),tr=(a.tr||[]).filter(t=>t!=='ängstlich');q.sp=sp;if(tr.length)q.tr=pick(tr);q.vil=p;q.who=VWHO[p];q.txt=VPTXT[p];delete q.age;const lk=VN[p].lk;let i=LOOKS.indexOf(lk);if(i<0){LOOKS.push(lk);i=LOOKS.length-1}q.lk=i;q.kid=0}}}catch(e){}return q};
const _ad15=H.adopt;H.adopt=v=>{const[i,id]=String(v).split(':').map(Number);const q=G.req[i],a=A(id),n=G.an.length;_ad15(v);if(q&&q.vil&&a&&G.an.length<n){G.vpet=G.vpet||{};G.vpet[q.vil]={sp:a.sp,c:a.c,name:a.name,col:a.col,at:Date.now()};frAdd(q.vil,15,2);save();setTimeout(()=>toast(`${a.name} wohnt jetzt bei ${VWHO[q.vil]} am Lindenweg. Besuch die beiden doch mal.`),3400)}};
const PETSP=[[66,150],[176,128],[226,150],[200,142]];
function petDraw(list){const now=Date.now();if(/^hm\d$/.test(scene)){const i=Number(scene[2]),p=SH[i].p,pet=G.vpet&&G.vpet[p];if(!pet)return;const[a,b]=PETSP[i],pose=isNight()||Math.floor(now/20000)%3===0?'sleep':'sit';list.push({y:b,f:()=>{try{const s=aSpr(pet.sp,pet.c,pose,i%2,pet.col);X.drawImage(s,Math.round(a-s.width/2),Math.round(b-s.height))}catch(e){}}})}
 if(scene==='ort'&&!isNight()&&G.vpet)SH.forEach((R,i)=>{const pet=G.vpet[R.p];if(!pet||Math.floor(now/45000+i)%2)return;const a=R.x+34,b=444;list.push({y:b,f:()=>{try{const s=aSpr(pet.sp,pet.c,'sit',0,pet.col);X.drawImage(s,Math.round(a-s.width/2),Math.round(b-s.height))}catch(e){}}})})}

/* ---------- Schöne Marktstände ---------- */
function stallD(x,a,b,i,S){const AW=[['#c8462c','#f4ecdc'],['#3f6aa8','#f4ecdc'],['#4f7f3a','#f4ecdc']][i],D2=shade(AW[0],-.25);
 E(x,'rgba(0,0,0,.2)',a,b+3,37,4);Rr(x,'rgba(40,24,10,.35)',a-30,b-38,60,24);Rr(x,'rgba(40,24,10,.2)',a-30,b-38,60,3);
 [a-32,a+28].forEach(p=>{Rr(x,'#4f3018',p,b-52,4,52);Rr(x,'#8a5a34',p+1,b-52,2,52);dot(x,'#a8743e',p+1,b-52,1,52)});
 for(let k=0;k<8;k++){const t0=a-28+k*7,t1=t0+7,b0=a-34+k*8.5,b1=b0+8.5,c=AW[k%2][0]===AW[0]&&k%2===0?AW[0]:AW[1][0];const cc=k%2?AW[1]:AW[0];Pg(x,k%2?AW[1]:AW[0],[t0,b-54,t1,b-54,b1,b-40,b0,b-40]);Pg(x,k%2?'#ffffff':shade(AW[0],.15),[t0,b-54,t0+2,b-54,b0+2,b-40,b0,b-40])}
 Rr(x,'rgba(255,255,255,.35)',a-28,b-54,56,1);Rr(x,'rgba(0,0,0,.18)',a-34,b-41,68,1);
 for(let k=0;k<8;k++){const cx=a-29.75+k*8.5,c=k%2?AW[1]:AW[0];Rr(x,c,cx-4.25,b-40,8.5,3);E(x,c,cx,b-37,4.25,3);dot(x,k%2?'#d8cfc0':D2,Math.round(cx-2),b-34,4,1)}
 // Ware hängt unter dem Dach
 const hang=[['#e8862e','#d8402c'],['#c98a52','#e0aa6a'],['#c9a6d8','#e8556a']][i];for(let k=0;k<3;k++){const hx=a-18+k*18;Rr(x,'#5a3820',hx,b-34,1,4);E(x,hang[k%2],hx+.5,b-29,2.2,2.6);dot(x,'#ffffff',hx,b-30,1,1)}
 // Theke
 Rr(x,'#6b4428',a-33,b-15,66,15);for(let k=0;k<11;k++)Rr(x,k%2?'#8a5a34':'#7a4c2a',a-32+k*6,b-13,6,13);Rr(x,'#4f3018',a-33,b-1,66,1);Rr(x,'#c98a52',a-34,b-17,68,3);Rr(x,'#e8b878',a-34,b-17,68,1);
 Rr(x,AW[1],a-22,b-14,44,4);for(let k=0;k<11;k++)Pg(x,AW[1],[a-22+k*4,b-10,a-18+k*4,b-10,a-20+k*4,b-7]);for(let k=0;k<11;k++)dot(x,AW[0],a-21+k*4,b-12,2,1);
 Rr(x,'#2a2a30',a+20,b-12,11,8);Rr(x,'#8a5a34',a+19,b-13,13,1);ptxt(x,i===2?'3':'2',a+22,b-11,'#f4f0e9');dot(x,'#f4f0e9',a+26,b-9,3,1);
 // Ware auf der Theke
 if(i===0){[['#d8402c','#ff8a70'],['#8ac04a','#c8f088'],['#e8862e','#ffc080'],['#f2c94c','#fff0a0']].forEach(([c,h],k)=>{const bx=a-31+k*15;Rr(x,'#a8693a',bx,b-23,13,6);Rr(x,'#8a5a34',bx,b-20,13,1);Rr(x,'#c98a52',bx,b-23,13,1);for(let q=0;q<4;q++){E(x,c,bx+2+q*3,b-24,1.8,1.8);dot(x,h,bx+1+q*3,b-25,1,1)}for(let q=0;q<3;q++)E(x,c,bx+3.5+q*3,b-26,1.8,1.8)});Rr(x,'#3d7a38',a-30,b-28,2,3)}
 if(i===1){E(x,'#c88a3a',a-22,b-20,7,3.5);E(x,'#e0aa5a',a-23,b-21,5,2);[-26,-22,-18].forEach(u=>dot(x,'#a86a2a',a+u,b-21,2,1));E(x,'#f2c94c',a-6,b-21,7,4);E(x,'#f8e08a',a-7,b-23,5,1.5);Pg(x,'#e8b13a',[a-6,b-21,a+1,b-24,a+1,b-18]);dot(x,'#c8962a',a-10,b-21,1,1);
  E(x,'#b8783a',a+10,b-20,5,3);E(x,'#d8984a',a+9,b-21,3,1.5);Rr(x,'#f4f0e9',a+17,b-24,5,7);Rr(x,'#c8462c',a+17,b-25,5,2);Rr(x,'#e8b13a',a+18,b-21,3,3)}
 if(i===2){[-24,-10,4,18].forEach((o,j)=>{Pg(x,'#b5603a',[a+o,b-21,a+o+10,b-21,a+o+9,b-17,a+o+1,b-17]);Rr(x,'#d07a4e',a+o,b-21,10,1);if(S!=='wi'){E(x,'#3d7a38',a+o+5,b-23,5,3);[[0,-2],[3,-3],[6,-2],[1,-4]].forEach(([u,v],q)=>dot(x,['#e8556a','#f2c94c','#c9a6d8','#f4f0e9'][(j+q)%4],a+o+2+u,b-23+v,2,2))}else E(x,'#2f6234',a+o+5,b-23,5,3)})}
 if(S==='wi'){Rr(x,'#ffffff',a-28,b-55,56,2);dot(x,'#ffffff',a-34,b-41,68,1)}}
const VEND=[{hair:'#7a4a22',skin:'#e8b890',shirt:'#5f8a3a',pants:'#3a3a50'},{hair:'#e8c26a',skin:'#f4d2b0',shirt:'#f4f0e9',pants:'#3a3a50',fem:1,dress:'#c8462c'},{hair:'#2a1d15',skin:'#a86a48',shirt:'#e8939e',pants:'#3a3a50',fem:1}];
const MKT=()=>[[MST[0][0],MST[0][1]],[MST[1][0],MST[1][1]],[770,238]];
function vendDraw(list){if(scene!=='ort'||phase()==='nacht'||phase()==='abend')return;const now=performance.now()/1000;MKT().forEach(([a,b],i)=>{const off=Math.round(Math.sin(now*.7+i*2)*6);list.push({y:b-4,f:()=>{const h=human(VEND[i],Math.floor(now*1.5+i)%7===0?1:0);X.drawImage(h,a-9+off,b-40);const C=RB.ort;if(C){X.drawImage(C,a-35,b-18,70,19,a-35,b-18,70,19);X.drawImage(C,a-35,b-41,70,9,a-35,b-41,70,9)}}})})}

/* ---------- Vögel ---------- */
const BSP={hof:[[110,190],[330,205],[400,172],[86,232],[300,236],[160,164],[420,226]],ort:[[230,222],[340,226],[470,166],[150,206],[720,268],[880,150],[320,372],[476,430],[900,440],[620,140]]};
const BIRD={};function birdsFor(s){if(!BSP[s])return null;if(!BIRD[s]){const S=season();BIRD[s]=BSP[s].filter(()=>Math.random()<.55).map(([x,y])=>({x:x+Math.random()*16-8,y,k:S==='wi'?pick(['rk','am']):s==='ort'?pick(['ta','sp','sp','am']):pick(['sp','am','mz']),st:0,t:Math.random()*3,fl:Math.random()<.5}))}return BIRD[s]}
const BCOL={sp:['#8a6a44','#c8a67a','#5a4026'],am:['#2a2a30','#4a4a50','#e8a02a'],mz:['#5f8a3a','#f2c94c','#2a3a6a'],ta:['#8a8f9a','#b8bec8','#5a6a8a'],rk:['#7a5a3a','#e8602a','#4a3a2a']};
function birdDraw(list){const s=scene,L=birdsFor(s);if(!L||isNight())return;const now=performance.now(),dt=Math.min(.1,(now-(birdDraw.t||now))/1000);birdDraw.t=now;
 L.forEach(b=>{if(b.st===0){b.t-=dt;if(b.t<0){b.t=1+Math.random()*3;b.fl=Math.random()<.5?!b.fl:b.fl;if(Math.random()<.3)b.x+=b.fl?-3:3}if(Math.hypot(P.x-b.x,P.y-b.y)<(RIDE&&RIDE()?60:42)){b.st=1;b.vx=(b.x<P.x?-1:1)*(60+Math.random()*40);b.vy=-70-Math.random()*40;b.fl=b.vx<0}}else if(b.st===1){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy-=10*dt;b.t+=dt;if(b.y<-30||b.t>6){b.st=2;b.back=now+40000+Math.random()*50000}}else if(b.st===2&&now>b.back){const sp=pick(BSP[s]);b.x=sp[0]+Math.random()*16-8;b.y=sp[1];b.st=0;b.t=2}
  if(b.st===2)return;const C=BCOL[b.k],fl=b.fl?-1:1;list.push({y:b.st?999:b.y,f:()=>{const x0=Math.round(b.x),y0=Math.round(b.y);if(b.st===0){X.fillStyle='rgba(0,0,0,.18)';X.fillRect(x0-2,y0,5,1);const peck=b.t<.35;Rr(X,C[0],x0-2,y0-3,5,3);dot(X,C[1],x0-1,y0-2,3,1);Rr(X,C[0],x0+(fl>0?2:-3),y0-(peck?2:4),2,2);dot(X,C[2],x0+(fl>0?4:-4),y0-(peck?1:3),1,1);dot(X,'#1a1210',x0+(fl>0?3:-3),y0-(peck?2:4),1,1);dot(X,C[0],x0+(fl>0?-3:3),y0-3,1,1);dot(X,'#5a4026',x0,y0,1,1)}
   else{const w=Math.floor(now/70)%2;Rr(X,C[0],x0-2,y0-1,5,2);dot(X,C[0],x0+(fl>0?3:-3),y0-2,1,1);if(w){dot(X,C[1],x0-3,y0-4,3,3);dot(X,C[1],x0+1,y0-4,3,3)}else{dot(X,C[1],x0-4,y0,3,1);dot(X,C[1],x0+2,y0,3,1)}}}})})}
const _enter15b=enter;enter=function(to,pos){const r=_enter15b(to,pos);setTimeout(()=>{if(BIRD[to])BIRD[to].forEach(b=>{if(b.st)return})},300);return r};
setInterval(()=>{for(const k in BIRD)if(k!==scene)delete BIRD[k]},90000);
const _ml15=moreList;moreList=function(list){_ml15(list);try{vendDraw(list);birdDraw(list);petDraw(list)}catch(e){}};

/* ---------- Nacht: Laternen leuchten ---------- */
function lampGlow(){const P2=phase();if(P2==='tag'||P2==='morgen'||scene!=='ort')return;const t=performance.now()/1000;X.save();X.globalCompositeOperation='lighter';OLAMP.forEach(([a,b],i)=>{const y=b-29,rr=(P2==='nacht'?16:11)+Math.sin(t*2+i)*.6,g=X.createRadialGradient(a,y,1,a,y,rr);g.addColorStop(0,'rgba(255,220,130,.55)');g.addColorStop(1,'rgba(255,200,100,0)');X.fillStyle=g;X.beginPath();X.arc(a,y,rr,0,7);X.fill()});
 [[856,84],[924,84]].forEach(([a,b])=>{const g=X.createRadialGradient(a,b,1,a,b,14);g.addColorStop(0,'rgba(255,200,120,.35)');g.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=g;X.beginPath();X.arc(a,b,14,0,7);X.fill()});X.restore();
 if(P2==='nacht'||P2==='abend')[856,924].forEach(a=>{Rr(X,'rgba(255,214,120,.55)',a-5,70,10,28)})}
const _on15=ortNight;ortNight=function(now){_on15(now);lampGlow()};
/* ---------- Rauch aus dem Tierheim-Schornstein ---------- */
const _ml15b=moreList;moreList=function(list){_ml15b(list);if(scene!=='hof')return;const ph=phase(),S=season(),pr=ph==='nacht'?.8:ph==='abend'?.75:ph==='morgen'?.6:(S==='wi'||S==='he')?.5:.2;if(hdH(99,Math.floor(Date.now()/1200000),7)>pr)return;const now=performance.now(),cx=HX+144-27,cy=HY-12;list.push({y:-1,f:()=>{for(let k=0;k<5;k++){const t=((now/1000)*.6+k*.7)%3.5;X.globalAlpha=.5*(1-t/3.5);E(X,ph==='nacht'?'#c8cad8':'#e8e8ec',cx+Math.sin(t*2)*3+t*2,cy-t*10,2+t*1.2,1.8+t)}X.globalAlpha=1}})};
/* ---------- Wohnhäuser ordentlich eingerichtet: Küche, Essecke, Wohnbereich, besondere Ecke ---------- */
hmBg=function(s){const i=Number(s[2]),c=RB[s]||(RB[s]=cv(352,176)),x=c.getContext('2d'),r=rng(500+i),[w1,w2]=HMW[i],AC=['#a84a3a','#4f7fc0','#7a5aa0','#c8862c'][i],AC2=['#c8604a','#6a9ad8','#9a7ab8','#e8a64a'][i];x.clearRect(0,0,352,176);
 // Wand: Streifen, Punkte, Blümchen, Putz mit Backstein
 Rr(x,w1,0,0,352,62);
 if(i===0)for(let a=0;a<352;a+=10){Rr(x,w2,a,0,4,62);dot(x,shade(w2,-.08),a+4,0,1,62)}
 if(i===1)for(let a=0;a<352;a+=12)for(let b=4;b<56;b+=12)dot(x,w2,a+(b/12%2)*6,b,3,3);
 if(i===2)for(let a=0;a<352;a+=14)for(let b=6;b<58;b+=14){const u=a+(b/14%2)*7;dot(x,shade(w2,-.12),u,b-1,1,1);dot(x,shade(w2,-.12),u-1,b,3,1);dot(x,shade(w2,-.12),u,b+1,1,1);dot(x,'#e8939e',u,b,1,1)}
 if(i===3){for(let b=0;b<62;b+=6)for(let a=206+((b/6)%2)*6;a<352;a+=12){Rr(x,r()<.5?'#b5603a':'#a8563a',a,b,11,5);dot(x,'#c87a52',a,b,11,1)}Rr(x,'#d8c8b0',206,0,1,62)}
 Rr(x,'#8a5a34',0,62,352,8);Rr(x,'#a8693a',0,62,352,1);Rr(x,'#6b4428',0,70,352,2);
 // Boden: Fischgrät, helle Dielen, Teppichboden, Terrakotta
 if(i===0)for(let j=72;j<176;j+=6)for(let a=0;a<352;a+=12){if(((a/12)+(j-72)/6)%2){Rr(x,'#8a5a34',a,j,12,3);Rr(x,'#7a4c2a',a,j+3,12,3);dot(x,'#5a3820',a,j+3,12,1)}else{for(let q=0;q<4;q++)Rr(x,q%2?'#8a5a34':'#7a4c2a',a+q*3,j,3,6)}dot(x,'#5a3820',a,j,1,6)}
 if(i===1)for(let j=72;j<176;j+=8){Rr(x,(j/8)%2?'#e0c49a':'#d8bc90',0,j,352,8);Rr(x,'#c4a478',0,j,352,1);for(let a=(j*17)%64;a<352;a+=64)Rr(x,'#c4a478',a,j,1,8)}
 if(i===2){Rr(x,'#c8b4d0',0,72,352,104);for(let j=72;j<176;j+=2)for(let a=(j%4);a<352;a+=4)if(hdH(a,j,3)<.3)dot(x,'#b8a2c2',a,j,1,1);Rr(x,'#a890b4',0,72,352,1)}
 if(i===3)for(let j=72;j<176;j+=12)for(let a=0;a<352;a+=12){Rr(x,'#e8d8c0',a,j,12,12);Rr(x,(a/12+j/12)%2?'#c8724a':'#b8643e',a,j,11,11);dot(x,'#d8865a',a,j,11,1)}
 // Küche links
 if(i!==3)for(let j=72;j<100;j+=7)for(let a=0;a<(i===2?74:114);a+=7)Rr(x,((a+j)/7)%2?'#e8e4dc':'#d4cec2',a,j,7,7);
 const KW=i===2?64:84;
 if(i===3){[24,36].forEach(b=>{Rr(x,'#8a5a34',8,b,80,3);Rr(x,'#a8693a',8,b,80,1)});[[12,'#f4f0e9'],[22,'#c8462c'],[32,'#f2c94c'],[46,'#5a9a4a'],[58,'#f4f0e9'],[70,'#4f7fc0']].forEach(([a,cc],q)=>{Rr(x,cc,a,(q%2?33:21)-(q%3),6,q%2?3:3+q%3)});E(x,'#5a9a4a',80,20,5,4);Rr(x,'#b5603a',77,20,6,4)}
 else{Rr(x,'#8a5a34',8,20,KW-4,18);for(let k=0;k<Math.floor((KW-4)/20);k++){Rr(x,'#a8693a',10+k*20,22,18,14);dot(x,'#f2c94c',k%2?12+k*20:24+k*20,30,1,2)}}
 for(let a=8;a<6+KW;a+=5)for(let b=38;b<56;b+=5)Rr(x,(a+b)%10?'#f4f0e9':(i===3?'#f2d48a':'#dfe8ec'),a,b,5,5);
 Rr(x,'#6b4428',6,56,KW,28);Rr(x,'#c8b8a0',6,56,KW,4);Rr(x,'#e0d4bc',6,56,KW,1);for(let k=0;k<Math.floor(KW/21);k++){Rr(x,'#8a5a34',8+k*21,62,19,20);Rr(x,'#5a3820',16+k*21,70,4,1)}
 Rr(x,'#a8b4c0',30,57,16,3);Rr(x,'#8a8f9a',37,49,2,8);Rr(x,'#8a8f9a',37,49,5,2);Rr(x,'#3a3a40',KW-22,57,18,3);E(x,'#2a2a30',KW-17,58,3,1.2);E(x,'#2a2a30',KW-8,58,3,1.2);Rr(x,'#c8462c',KW-16,50,8,6);Rr(x,'#e8604a',KW-16,50,8,1);
 if(i===2){Rr(x,'rgba(0,0,0,.15)',76,84,34,3);Rr(x,'#6b4428',74,20,36,64);Rr(x,'#bfe0f0',77,24,30,30);for(let k=0;k<3;k++){Rr(x,'#8a5a34',77,33+k*10,30,1);for(let q=0;q<4;q++)E(x,['#f4f0e9','#a8d0f0','#f4f0e9','#e8939e'][q],81+q*7,31+k*10-2,3,3)}Rr(x,'#5a3820',91,24,1,30);Rr(x,'#8a5a34',77,58,30,22);Rr(x,'#5a3820',90,66,4,1)}
 else{Rr(x,'rgba(0,0,0,.15)',92,84,20,3);Rr(x,'#e8ecf0',92,26,20,58);Rr(x,'#c8d0d8',92,52,20,1);Rr(x,'#a8b0b8',108,34,2,10);Rr(x,'#a8b0b8',108,58,2,14);[[96,30,'#f2c94c'],[100,36,'#e8556a']].forEach(([a,b,cc])=>Rr(x,cc,a,b,4,4))}
 if(i===1){Rr(x,'rgba(0,0,0,.15)',30,114,52,3);Rr(x,'#6b4428',28,100,54,14);Rr(x,'#e8e4dc',28,98,54,4);Rr(x,'#8a5a34',30,104,50,9);Pg(x,'#c8462c',[46,96,54,96,52,100,48,100]);E(x,'#f2c94c',64,97,3,2);[36,54,72].forEach(a=>{E(x,'#3a3a40',a,121,4,2);Rr(x,'#5a5a6a',a-1,115,2,6)})}
 // Fenster, Uhr
 win(x,150,14,22,22);win(x,180,14,22,22);Rr(x,AC,146,12,4,28);Rr(x,AC,202,12,4,28);Rr(x,AC2,146,12,60,3);Rr(x,'#8a5a34',148,38,56,3);Pg(x,'#b5603a',[168,32,176,32,175,37,169,37]);E(x,'#5a9a4a',172,30,4,3);
 if(i!==3){Rr(x,'#5a3820',122,14,18,24);E(x,'#f4f0e9',131,22,6,6);Rr(x,'#2a1d15',131,18,1,4);Rr(x,'#2a1d15',131,22,3,1);Rr(x,'#c8a64a',130,30,2,6)}else{E(x,'#1a1a1e',131,24,10,10);E(x,'#c8462c',131,24,3,3);E(x,'#1a1a1e',131,24,1,1)}
 // Wohnbereich je Haus
 if(i===0){Rr(x,'#8a8070',220,26,54,48);Rr(x,'#a8a090',222,28,50,46);for(let b=30;b<72;b+=6)for(let a=222+((b/6)%2)*5;a<272;a+=10)Rr(x,'#968c7a',a,b,1,6);Rr(x,'#6b4428',216,24,62,5);Rr(x,'#8a5a34',216,24,62,1);Rr(x,'#2a1d15',234,48,26,26);E(x,'#e8862e',247,68,9,6);E(x,'#f2c94c',247,70,6,4);E(x,'#fff2b0',247,71,3,2);Rr(x,'#5a3820',236,70,22,3);Rr(x,'#f4f0e9',222,18,3,6);Rr(x,'#f4f0e9',268,18,3,6);dot(x,'#f2c94c',222,16,3,2);dot(x,'#f2c94c',268,16,3,2);Rr(x,'#5a3820',240,14,14,10);Rr(x,'#bfe0f0',242,16,10,6);
  E(x,AC,247,94,36,14);E(x,'#f4e3c1',247,94,32,12);E(x,AC2,247,94,26,9);
  [[214,96],[280,96]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.15)',a-11,b+8,22,3);Rr(x,shade('#5a7a4a',-.2),a-11,b-12,22,20);Rr(x,'#5a7a4a',a-9,b-14,18,10);Rr(x,shade('#5a7a4a',-.3),a-12,b-6,4,14);Rr(x,shade('#5a7a4a',-.3),a+8,b-6,4,14);Rr(x,'#6a8a5a',a-8,b-2,16,6)});Rr(x,'#8a5a34',241,100,12,10);Rr(x,'#a8693a',241,100,12,2);Rr(x,'#f4f0e9',244,97,6,3);Rr(x,'#c8462c',246,94,2,3);
  E(x,'rgba(0,0,0,.15)',52,152,26,4);E(x,'#f4e3c1',52,144,30,16);E(x,AC2,52,144,26,13);E(x,'#6b4428',52,140,16,9);E(x,'#a8693a',52,139,15,8);Pg(x,'#4f7fc0',[50,134,54,134,53,138,51,138]);E(x,'#e8556a',52,133,2,2);[[28,140],[68,140]].forEach(([a,b])=>{Rr(x,'#6b4428',a,b-8,10,14);Rr(x,'#8a5a34',a+1,b-7,8,8)})}
 if(i===1){Rr(x,'rgba(0,0,0,.15)',206,86,86,3);Rr(x,shade(AC,-.25),204,52,88,18);Rr(x,AC,206,54,84,14);Rr(x,shade(AC,-.25),204,68,88,16);Rr(x,AC2,208,68,82,10);Rr(x,shade(AC,-.25),204,52,18,62);Rr(x,AC,206,54,14,58);Rr(x,AC2,208,68,12,44);Rr(x,shade(AC,-.3),286,58,6,26);[[226,60,'#f2c94c'],[250,60,'#f4e3c1'],[270,60,'#e8556a'],[208,84,'#f4e3c1']].forEach(([a,b,cc])=>{Rr(x,cc,a,b,10,8)});
  Rr(x,'#f4e3c1',226,92,62,32);Rr(x,AC2,228,94,58,28);for(let a=230;a<286;a+=6)dot(x,'#f4e3c1',a,107,3,2);Rr(x,'rgba(0,0,0,.15)',240,112,36,3);Rr(x,'#e8e4dc',238,98,40,14);Rr(x,'#c8c2b6',238,110,40,2);E(x,'#c8462c',250,102,3,2);Rr(x,'#4f7fc0',260,101,8,6);
  Rr(x,shade(AC,-.1),10,124,96,46);Rr(x,'#f4e3c1',12,126,92,42);Rr(x,'rgba(0,0,0,.15)',24,152,70,3);Rr(x,'#8a5a34',22,134,72,18);Rr(x,'#a8693a',22,134,72,3);[[28,138],[48,140],[68,138],[84,140]].forEach(([a,b],q)=>{Rr(x,'#f4f0e9',a,b,8,6);E(x,['#c8462c','#5f8a3a','#f2c94c','#4f7fc0'][q],a+4,b+3,2,1.5)});[30,54,78].forEach(a=>{Rr(x,'#6b4428',a,124,10,9);Rr(x,'#6b4428',a,154,10,9)});Rr(x,'#f2c94c',96,136,10,14);Rr(x,'#e8b13a',96,134,10,3)}
 if(i===2){Rr(x,'rgba(0,0,0,.15)',152,82,54,3);Rr(x,'#6b4428',150,58,56,24);Rr(x,'#8a5a34',150,58,56,4);Rr(x,'#5a3820',152,80,4,4);Rr(x,'#5a3820',200,80,4,4);Rr(x,'#2a2a30',164,52,22,10);Rr(x,'#3a3a40',166,50,18,4);Rr(x,'#f4f0e9',168,44,14,8);for(let k=0;k<3;k++)Rr(x,'#8a8f9a',170,46+k*2,10,1);Rr(x,'#f4f0e9',190,56,10,6);Rr(x,'#f4f0e9',192,55,10,6);Rr(x,'#c8462c',154,54,6,4);
  Rr(x,'rgba(0,0,0,.15)',214,84,62,3);Rr(x,'#5a3a80',214,56,62,10);E(x,'#7a5aa0',245,56,30,5);Rr(x,'#7a5aa0',216,64,58,18);Rr(x,'#9a7ab8',218,66,54,8);Rr(x,'#5a3a80',212,60,6,24);Rr(x,'#5a3a80',272,60,6,24);Rr(x,'#e8939e',222,66,10,7);
  E(x,'#e8e0d0',245,108,34,14);E(x,'#d4c8b4',245,108,30,12);E(x,'rgba(0,0,0,.15)',245,118,12,3);E(x,'#8a5a34',245,104,12,7);E(x,'#a8693a',245,103,11,6);Rr(x,'#f4f0e9',240,99,10,4);Pg(x,'#f4f0e9',[248,96,254,96,252,100]);
  [[280,70],[280,62],[286,74]].forEach(([a,b])=>{Rr(x,'#f4f0e9',a,b,10,8);Rr(x,'#a89a80',a,b+2,10,1);Rr(x,'#a89a80',a,b+5,10,1)});
  E(x,'rgba(0,0,0,.15)',46,152,22,3);E(x,'#8a5a34',46,140,12,8);E(x,'#a8693a',46,139,11,7);Rr(x,'#5a3820',45,146,2,6);Rr(x,'#f4f0e9',43,135,6,4);[[26,138],[62,138]].forEach(([a,b])=>{Rr(x,'#5a3a80',a,b-6,10,12);Rr(x,'#7a5aa0',a+1,b-5,8,6)});Pg(x,'#b5603a',[14,150,26,150,25,166,15,166]);E(x,'#3d8445',20,142,8,7);dot(x,'#e8939e',17,138,2,2);dot(x,'#e8939e',22,140,2,2)}
 if(i===3){Rr(x,'rgba(0,0,0,.15)',208,80,56,3);Rr(x,'#5a3820',206,56,58,24);Rr(x,'#8a5a34',206,56,58,3);for(let k=0;k<9;k++)Rr(x,['#c8462c','#2a2a30','#e8b13a','#4f7fc0','#2a2a30','#5f8a3a','#c8462c','#2a2a30','#7a5aa0'][k],208+k*3,62,2,14);Rr(x,'#2a2a30',236,48,22,9);E(x,'#1a1a1e',246,52,7,3);E(x,'#c8462c',246,52,2,1);Rr(x,'#c8ced8',254,48,1,6);[[212,36],[252,36]].forEach(([a,b])=>{Rr(x,'#2a2a30',a-4,b,10,16);E(x,'#5a5a6a',a+1,b+5,3,3);E(x,'#5a5a6a',a+1,b+12,2,2)});
  E(x,'#e8b13a',240,118,42,18);E(x,'#c8462c',240,118,36,15);E(x,'#5f8a3a',240,118,28,11);E(x,'#f2c94c',240,118,18,7);E(x,'#4f7fc0',240,118,8,3);[[210,112,'#c8462c'],[270,112,'#4f7fc0']].forEach(([a,b,cc])=>{E(x,'rgba(0,0,0,.15)',a,b+5,8,2);E(x,cc,a,b,8,6);E(x,shade(cc,.2),a-1,b-2,5,3)});
  Rr(x,'#8a5a34',196,46,2,26);x.strokeStyle='#c8862c';x.lineWidth=1;E(x,'#c8862c',197,66,5,6);Rr(x,'#5a3820',196,40,3,20);
  Rr(x,shade(AC,-.1),10,118,92,50);Rr(x,'#f4e3c1',12,120,88,46);Rr(x,'rgba(0,0,0,.15)',24,148,68,3);Rr(x,'#6b4428',22,128,70,20);Rr(x,'#8a5a34',22,128,70,3);E(x,'#f2c94c',57,137,6,3);E(x,'#c8462c',57,136,4,2);[[30,134],[78,136]].forEach(([a,b])=>Rr(x,'#f4f0e9',a,b,8,6));Rr(x,'#5a3820',22,152,70,6);Rr(x,'#8a5a34',22,152,70,2);[34,66].forEach(a=>{Rr(x,'#6b4428',a,118,12,9)})}
 // Tür, Pflanze neben der Tür
 Rr(x,'#6b4428',156,170,40,6);Rr(x,'#8a5a34',158,166,36,4);Rr(x,'#5f8a3a',160,160,32,6);Rr(x,'#7fa85a',160,160,32,1);
 Pg(x,'#b5603a',[204,150,220,150,218,168,206,168]);Rr(x,'#d07a4e',204,150,16,2);E(x,'#3d8445',212,140,10,9);E(x,'#5a9a4a',207,134,5,5);E(x,'#2f6a32',217,144,5,4);
 // Die besondere Ecke rechts
 if(i===0){Rr(x,'#5a3820',300,14,46,48);for(let k=0;k<3;k++){Rr(x,'#6b4428',302,28+k*12,42,2);for(let q=0;q<7;q++)Rr(x,['#8a3a2a','#3a5a8a','#5a7a3a','#c8a64a'][(q+k)%4],303+q*5.8,19+k*12,4,9)}
  Rr(x,'rgba(0,0,0,.15)',300,152,44,3);Rr(x,'#6b4428',298,84,46,66);Rr(x,'#5a8a4a',300,86,42,62);x.strokeStyle='#8a8f9a';x.lineWidth=2;x.beginPath();x.ellipse(321,118,15,24,0,0,7);x.stroke();Rr(x,'#c8462c',304,98,6,5);Rr(x,'#f4f0e9',326,92,8,6);Pg(x,'#5a6a8a',[324,92,336,92,330,87]);E(x,'#3d7a3a',308,134,3,3);E(x,'#3d7a3a',334,140,3,3);Rr(x,'#4f7fc0',312,116,18,3);
  Rr(x,'#c8a64a',140,44,1,12);x.strokeStyle='#c8a64a';x.lineWidth=1;x.beginPath();x.arc(140,62,8,Math.PI,0);x.stroke();for(let k=0;k<5;k++)Rr(x,'#c8a64a',132+k*4,62,1,10);Rr(x,'#c8a64a',131,72,18,2);Rr(x,'#5a3820',139,74,2,10);E(x,'#5f8a3a',140,66,2,2)}
 if(i===1){[[300,16,'#f2b8cc'],[316,12,'#a8d0f0'],[332,18,'#f2e27a'],[306,32,'#c9e8a8'],[324,32,'#f2b8cc']].forEach(([a,b,cc])=>{Rr(x,'#f4f0e9',a,b,13,11);dot(x,cc,a+2,b+2,9,7);dot(x,'#3a2a1c',a+5,b+5,1,1);dot(x,'#c8462c',a+6,b,1,1)});
  Rr(x,'#4f7fc0',298,92,48,52);for(let a=298;a<346;a+=12)for(let b=92;b<144;b+=12)Rr(x,((a+b)/12)%2?'#f2c94c':'#e8556a',a,b,12,12);Rr(x,'rgba(255,255,255,.25)',298,92,48,52);
  Rr(x,'#c98a52',300,70,26,16);Rr(x,'#a8693a',300,70,26,3);E(x,'#e8556a',306,68,3,3);Rr(x,'#4f7fc0',312,64,6,6);E(x,'#f2c94c',322,67,3,3);E(x,'#a8693a',330,110,6,6);E(x,'#a8693a',326,104,2.5,2.5);E(x,'#a8693a',334,104,2.5,2.5);dot(x,'#2a1d15',328,109,1,1);dot(x,'#2a1d15',331,109,1,1);[[306,124,'#c8462c'],[314,128,'#4f7fc0'],[310,120,'#5f8a3a']].forEach(([a,b,cc])=>Rr(x,cc,a,b,6,6))}
 if(i===2){Rr(x,'#5a3820',300,14,46,48);for(let k=0;k<3;k++){Rr(x,'#6b4428',302,28+k*12,42,2);for(let q=0;q<7;q++)Rr(x,['#7a5aa0','#c8a64a','#3a5a8a','#8a3a2a'][(q+k)%4],303+q*5.8,19+k*12,4,9)}
  Rr(x,'rgba(0,0,0,.15)',302,118,36,3);Rr(x,'#7a5aa0',300,88,38,30);Rr(x,'#9a7ab8',304,94,30,16);Rr(x,'#5a3a80',300,84,38,8);Rr(x,'#5a3a80',298,88,5,30);Rr(x,'#5a3a80',335,88,5,30);
  Rr(x,'#8a5a34',284,96,12,14);Rr(x,'#f4f0e9',285,92,10,4);Rr(x,'#d8d2c8',286,90,9,2);Pg(x,'#2f6b3a',[286,96,294,96,292,92,288,92]);
  Pg(x,'#c98a52',[300,134,332,134,330,152,302,152]);Rr(x,'#a8693a',300,134,32,3);E(x,'#e8939e',316,144,12,4);Pg(x,'#b5603a',[284,128,296,128,295,136,285,136]);E(x,'#3d8445',290,125,4,3);dot(x,'#c9a6d8',288,122,2,2)}
 if(i===3){Rr(x,'rgba(0,0,0,.15)',296,88,50,3);Rr(x,'#2a1d15',296,40,50,48);Rr(x,'#3a2a22',298,42,46,26);Rr(x,'#f4f0e9',298,66,46,7);for(let k=0;k<12;k++)Rr(x,'#2a1d15',299+k*3.8,66,1,7);for(let k=0;k<11;k++)if(k%7!==2&&k%7!==6)Rr(x,'#2a1d15',300+k*3.8,66,2,4);Rr(x,'#f4f0e9',312,46,18,12);Rr(x,'#2a1d15',316,49,10,1);Rr(x,'#2a1d15',316,52,10,1);Rr(x,'#3a2a22',304,92,34,8);Rr(x,'#5a3820',306,100,3,6);Rr(x,'#5a3820',333,100,3,6);
  E(x,'#c8862c',318,24,7,9);E(x,'#2a1d15',318,25,2.5,2.5);Rr(x,'#8a5a34',317,4,3,14);Rr(x,'#c8a64a',300,112,30,4);E(x,'#c8a64a',332,114,5,6);Rr(x,'#c8a64a',306,116,2,4);Rr(x,'#c8a64a',312,116,2,4);Rr(x,'#3a3a40',290,120,2,24);Rr(x,'#3a3a40',284,118,14,6);Rr(x,'#f4f0e9',285,119,12,4)}
 return c};
hmSol=function(i){const R=[[0,0,352,74],[0,0,6,176],[346,0,352,176],[0,170,156,176],[196,170,352,176],[6,56,114,86],[202,138,222,168]];
 if(i===0)R.push([218,56,276,78],[202,84,226,106],[268,84,292,106],[240,98,254,110],[22,128,82,156],[296,62,346,152]);
 if(i===1)R.push([28,96,82,118],[204,58,292,86],[204,58,222,112],[238,96,278,112],[20,124,106,162],[298,66,328,86]);
 if(i===2)R.push([150,56,206,82],[212,58,278,86],[234,98,256,112],[278,60,296,82],[20,128,72,150],[12,140,28,166],[296,80,340,120],[298,132,334,152],[282,94,298,110]);
 if(i===3)R.push([204,56,264,80],[202,104,218,118],[262,104,278,118],[20,116,94,158],[194,40,200,72],[294,40,346,104],[282,116,300,126]);return R};
Object.assign(HMX[0],{rc:[298,84,346,150],ap:[288,140],lp:[322,80]});Object.assign(HMX[1],{rc:[34,70,62,104],ap:[94,108],lp:[52,64]});Object.assign(HMX[2],{rc:[298,130,334,154],ap:[316,162],lp:[316,124]});Object.assign(HMX[3],{rc:[294,40,346,104],ap:[320,112],lp:[320,34]});
PETSP.splice(0,4,[247,96],[256,126],[246,126],[240,124]);
for(let k=0;k<4;k++)RB['hm'+k]=null;
/* ---------- Dorf: Stände und Brunnen fest, Leute laufen um Hindernisse herum ---------- */
const _sol15b=solids;solids=function(s){const R=_sol15b(s);if(s==='ort'){MKT().forEach(([a,b])=>R.push([a-36,b-44,a+36,b+4]));R.push([FTN[0]-32,FTN[1]-18,FTN[0]+32,FTN[1]+20],[FTN[0]-24,FTN[1]-24,FTN[0]+24,FTN[1]+24])}return R};
const NG={c:6,g:null,w:0,h:0};
function ngBuild(){const m=MAPS2.ort,c=NG.c,W=Math.ceil(m.w/c),Hh=Math.ceil(300/c),R=solids('ort'),g=new Uint8Array(W*Hh);for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){const x=i*c+c/2,y=j*c+c/2;g[j*W+i]=(y<132||y>292||x<20||x>950||R.some(r=>x>r[0]-5&&x<r[2]+5&&y>r[1]-3&&y<r[3]+4))?1:0}NG.g=g;NG.w=W;NG.h=Hh}
function ngPath(x0,y0,x1,y1){if(!NG.g)ngBuild();const c=NG.c,W=NG.w,Hh=NG.h,g=NG.g,id=(x,y)=>Math.max(0,Math.min(Hh-1,Math.floor(y/c)))*W+Math.max(0,Math.min(W-1,Math.floor(x/c)));let s=id(x0,y0);const t=id(x1,y1);if(g[t])return null;const P=new Int32Array(W*Hh).fill(-1),Q=[s];P[s]=s;
 for(let h=0;h<Q.length;h++){const u=Q[h];if(u===t)break;const ux=u%W,uy=(u/W)|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const vx=ux+dx,vy=uy+dy;if(vx<0||vy<0||vx>=W||vy>=Hh)continue;const v=vy*W+vx;if(P[v]>=0||(g[v]&&v!==t))continue;if(dx&&dy&&(g[uy*W+vx]||g[vy*W+ux]))continue;P[v]=u;Q.push(v)}}
 if(P[t]<0)return null;const L=[];for(let u=t;u!==s;u=P[u])L.push([(u%W)*c+c/2,((u/W)|0)*c+c/2]);L.reverse();const out=[];for(let k=0;k<L.length;k++)if(k===L.length-1||k%3===2)out.push(L[k]);return out}
function ngFree(){if(!NG.g)ngBuild();for(let k=0;k<60;k++){const i=(Math.random()*NG.w)|0,j=(Math.random()*NG.h)|0;if(!NG.g[j*NG.w+i])return[i*NG.c+NG.c/2,j*NG.c+NG.c/2]}return[100,270]}
const ONP2=ONPC.splice(0).map(n=>{const[x,y]=ngFree();return{...n,x,y,path:null,w:Math.random()*3}});
npcInit=function(){};
const _ml15n=moreList;moreList=function(list){_ml15n(list);if(scene!=='ort')return;const now=performance.now(),dt=Math.min(.1,(now-(NG.t||now))/1000);NG.t=now;
 ONP2.forEach(n=>{if(n.w>0)n.w-=dt;else{if(!n.path||!n.path.length){const[a,b]=ngFree();n.path=ngPath(n.x,n.y,a,b);if(!n.path||!n.path.length){n.path=null;n.w=1;return}}const[tx,ty]=n.path[0],dx=tx-n.x,dy=ty-n.y,d=Math.hypot(dx,dy);if(d<1.5){n.path.shift();if(!n.path.length){n.path=null;n.w=2+Math.random()*5}}else{const st=Math.min(d,16*dt);n.x+=dx/d*st;n.y+=dy/d*st;n.fr+=dt;n.fl=dx<-.3?1:dx>.3?0:n.fl}}
  list.push({y:n.y,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(Math.round(n.x-5),Math.round(n.y-1),10,2);let h=HDON()?human(n.l,n.w<=0?hwf(n,1):0,hdir(n)):human(n.l,n.w<=0&&Math.floor(n.fr*5)%2);if(n.fl&&!HDON())h=flipC(h);X.drawImage(h,Math.round(n.x-9),Math.round(n.y-27))}})})};
const _enter15n=enter;enter=function(to,pos){if(to==='ort')NG.g=null;return _enter15n(to,pos)};
/* ---------- Katzen-Freigehege neu: Holzrahmen, Drahtgitter, Tür, Netzdach ---------- */
function meshF(x,a,b,w,h){x.fillStyle='rgba(60,60,60,.16)';x.fillRect(a,b,w,h);for(let i=0;i<w;i++)for(let j=0;j<h;j++)if((i+j)%4===0||(i-j+400)%4===0)dot(x,'rgba(210,214,218,.55)',a+i,b+j,1,1)}
function postF(x,a,b,h,S){Rr(x,'rgba(0,0,0,.18)',a+1,b+h,5,2);Rr(x,'#6b4428',a,b,4,h);Rr(x,'#8a5a34',a,b,1,h);Rr(x,'#5a3820',a-1,b-2,6,3);if(S==='wi')Rr(x,'#f4f8fb',a-1,b-3,6,2)}
encl=function(x,X0,Y0,W,H){const S=season(),L=X0,R=X0+W;
 // Kiesweg von der Tür zum Katzenhaus, Sandfleck, Pflanzen
 for(let k=0;k<2;k++){const a=L+W/2+(k?8:0),b=Y0+H-20-k*8;E(x,'#b8ab94',a,b,6,3);E(x,'#d4c8b0',a,b-1,4,1.6)}
 E(x,'#e2cf9e',L+30,Y0+76,14,6);E(x,'#ecdcb0',L+28,Y0+75,9,3);
 [[L+12,Y0+H-20],[R-14,Y0+H-24],[L+64,Y0+24]].forEach(([a,b],i)=>{E(x,'#2f6a32',a,b,6,4);E(x,'#4f8a3a',a-1,b-1,4,3);if(i===0&&S!=='wi'){dot(x,'#c9a6d8',a-2,b-2,1,1);dot(x,'#c9a6d8',a+2,b-1,1,1)}});
 // Rückwand
 Rr(x,'rgba(0,0,0,.12)',L,Y0+16,W,3);meshF(x,L,Y0+2,W,13);Rr(x,'#8a5a34',L,Y0,W+3,3);Rr(x,'#a8693a',L,Y0,W+3,1);Rr(x,'#6b4428',L,Y0+14,W+3,2);if(S==='wi')Rr(x,'#f4f8fb',L,Y0-1,W+3,2);
 for(let i=0;i<=4;i++)postF(x,Math.round(L+i*W/4)-(i===4?1:0),Y0,16,S);
 // Seiten
 [L,R-1].forEach(a=>{meshF(x,a,Y0+16,4,H-30);Rr(x,'#6b4428',a,Y0+16,1,H-30);Rr(x,'#6b4428',a+3,Y0+16,1,H-30)});[L,R-1].forEach(a=>postF(x,a,Y0+Math.round(H/2)-6,10,S));
 // Netzdach: zarte Linien
 x.strokeStyle='rgba(255,255,255,.09)';x.lineWidth=1;for(let k=1;k<6;k++){x.beginPath();x.moveTo(L+k*W/6+.5,Y0+3);x.lineTo(L+k*W/6+.5,Y0+H-14);x.stroke()}for(let k=1;k<4;k++){x.beginPath();x.moveTo(L+2,Y0+k*(H-14)/4+.5);x.lineTo(R,Y0+k*(H-14)/4+.5);x.stroke()}};
function enclF(x,X0,Y0,W,H){const S=season(),L=X0,R=X0+W,b=Y0+H-14,gx=Math.round(L+W/2-10);
 // Vorderzaun mit Tür
 Rr(x,'rgba(0,0,0,.18)',L,Y0+H,W+3,2);meshF(x,L,b+2,gx-L,11);meshF(x,gx+20,b+2,R-gx-20,11);Rr(x,'#8a5a34',L,b,gx-L,3);Rr(x,'#8a5a34',gx+20,b,R-gx-17,3);Rr(x,'#a8693a',L,b,W+3,1);Rr(x,'#6b4428',L,Y0+H-2,W+3,2);if(S==='wi'){Rr(x,'#f4f8fb',L,b-1,gx-L,2);Rr(x,'#f4f8fb',gx+20,b-1,R-gx-17,2)}
 // Tür: Rahmen, Gitter, Riegel, Schild
 Rr(x,'#5a3820',gx-1,b-6,22,3);meshF(x,gx+2,b,16,12);Rr(x,'#8a5a34',gx+1,b-3,2,15);Rr(x,'#8a5a34',gx+17,b-3,2,15);Rr(x,'#8a5a34',gx+1,b+5,18,2);Rr(x,'#c8a64a',gx+14,b+3,3,2);
 Rr(x,'#f4e3c1',gx+3,b-13,14,7);Rr(x,'#8a5a34',gx+3,b-13,14,1);E(x,'#3a2a1c',gx+10,b-9,2,1.5);dot(x,'#3a2a1c',gx+8,b-12,1,1);dot(x,'#3a2a1c',gx+11,b-12,1,1);
 [L,L+Math.round(W/4),gx-2,gx+20,R-Math.round(W/4),R-1].forEach(a=>postF(x,a,b-2,14,S))}
if(typeof HB!=='undefined'&&HB&&G&&G.built&&G.built.cg)hofBg();
function enclI(x,L,T,W,H){const S=season(),wi=S==='wi';
 // Liegebretter an der Rückwand
 [[L+50,T+6],[L+70,T+11]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.15)',a+1,b+5,16,2);Rr(x,'#a8693a',a,b,16,4);Rr(x,'#c98a52',a,b,16,1);Rr(x,'#6b4428',a+2,b+4,2,3);Rr(x,'#6b4428',a+12,b+4,2,3);if(wi)Rr(x,'#f4f8fb',a,b-1,16,1)});
 // Sonnenliege mit Kissen
 const a=L+40,b=T+50;Rr(x,'rgba(0,0,0,.16)',a+2,b+16,30,3);Rr(x,'#6b4428',a+2,b+10,3,7);Rr(x,'#6b4428',a+25,b+10,3,7);Rr(x,'#8a5a34',a,b,30,11);for(let k=0;k<5;k++)Rr(x,k%2?'#a8693a':'#b8763e',a+1,b+1+k*2,28,2);
 Rr(x,'#c8462c',a+4,b-1,22,8);Rr(x,'#e8604a',a+4,b-1,22,2);for(let k=0;k<3;k++)dot(x,'#f4e3c1',a+8+k*7,b+3,2,2);Rr(x,'#a83a2a',a+4,b+6,22,1);
 // Katzengras in Holzkästen
 [[L+10,T+46],[L+22,T+46]].forEach(([c,d])=>{Rr(x,'rgba(0,0,0,.15)',c,d+8,10,2);Rr(x,'#8a5a34',c,d,10,8);Rr(x,'#a8693a',c,d,10,1);Rr(x,'#6b4428',c,d+4,10,1);if(!wi)for(let k=0;k<5;k++){Rr(x,k%2?'#6aa84a':'#4f8a3a',c+1+k*2,d-5+(k%2),1,5);dot(x,'#8ac85a',c+1+k*2,d-5+(k%2),1,1)}else Rr(x,'#f4f8fb',c,d-1,10,2)});
 // Näpfe
 [[L+90,T+78,'#4f7fc0','#9ad0f0'],[L+100,T+78,'#c8462c','#a8693a']].forEach(([c,d,o,i])=>{E(x,'rgba(0,0,0,.15)',c,d+2,5,2);E(x,o,c,d,5,3);E(x,shade(o,.25),c,d-1,5,1.5);E(x,i,c,d-.5,3,1.5)});
 // Katzenkorb
 E(x,'rgba(0,0,0,.15)',L+88,T+40,11,3);E(x,'#a8763e',L+88,T+36,11,6);E(x,'#c8964e',L+88,T+35,10,5);E(x,'#e8d4a8',L+88,T+35,7,3);for(let k=-8;k<9;k+=3)dot(x,'#8a5a34',L+88+k,T+38,1,1)}
/* ---------- Zugelaufene Tiere nur, wenn es ein Zuhause für sie gibt ---------- */
function strayFix(){try{const s=G.stray;if(!s||(G.intro!=null&&G.intro<3))return;if(!G.built[s.sp]){G.stray=null;STRAY=null;save();setTimeout(()=>{if(!G.stray)spawnStray()},15000)}}catch(e){}}
setTimeout(strayFix,3000);setInterval(strayFix,30000);
/* ---------- Gassi-Kinder: alle paar Tage fragt ein Kind, ob es mit einem Hund Gassi gehen darf ---------- */
const GKK=[{n:'Paul',l:{hair:'#7a4a22',skin:'#f0c8a0',shirt:'#4f7fc0',pants:'#3a3a50',kid:1}},{n:'Mila',l:{hair:'#e8c26a',skin:'#f4d2b0',shirt:'#e8939e',pants:'#3a3a50',fem:1,kid:1,dress:'#e8939e'}},{n:'Emir',l:{hair:'#2a1d15',skin:'#c88a62',shirt:'#5f8a3a',pants:'#3a3a50',kid:1}},{n:'Lotte',l:{hair:'#a8562a',skin:'#f0c8a0',shirt:'#f2c94c',pants:'#4a4a6a',fem:1,kid:1,dress:'#f2c94c'}},{n:'Ben',l:{hair:'#5a3a22',skin:'#e8b890',shirt:'#c8462c',pants:'#3a3a50',kid:1}}];
const GKP=5,GKW=20*60000,GKPOS=[470,286];
const gkS=()=>G.gk||(G.gk={next:Date.now()+20*60000,kid:null,walk:null,n:0});
const gkNext=()=>Date.now()+(2+Math.random()*2)*864e5;
const gkDogs=()=>G.an.filter(a=>a.sp==='dog'&&!a.kr&&!(gkS().walk&&gkS().walk.id===a.id));
const gkWalking=a=>{const w=G.gk&&G.gk.walk;return!!w&&w.id===a.id};
const _sceneOf15=sceneOf;sceneOf=function(a,e){return gkWalking(a)?'__gassi':_sceneOf15(a,e)};
function gkTick(){try{if(!G||G.intro==null||G.intro<3)return;const s=gkS(),now=Date.now();
 if(s.walk&&now>=s.walk.until){const a=G.an.find(q=>q.id===s.walk.id),k=GKK[s.walk.k];s.walk=null;if(a){a.trust=Math.min(100,(a.trust||0)+8);a.gassi=(a.gassi||0)+1;if(ENT[a.id]){ENT[a.id].out=1}}G.herz=(G.herz||0)+2;save();hud&&hud();toast(`${k.n} ist mit ${a?a.name:'deinem Hund'} zurück. ${a?a.name:'Er'} ist müde und glücklich. +8 Vertrauen, +2 Herzen.`)}
 if(s.kid&&now-s.kid.at>2*36e5){s.kid=null;s.next=gkNext();save()}
 const P2=phase();if(!s.kid&&!s.walk&&now>=s.next&&(P2==='tag'||P2==='morgen')&&gkDogs().length){s.kid={k:Math.floor(Math.random()*GKK.length),at:now};save();if(scene==='hof')toast(`${GKK[s.kid.k].n} steht am Tor und möchte etwas fragen.`)}}catch(e){}}
setTimeout(gkTick,4000);setInterval(gkTick,15000);
const _objs15g=objs;objs=function(s){const O=_objs15g(s);const g=G.gk;if(s==='hof'&&g&&g.kid){const[x0,y0]=GKPOS;O.push({rc:[x0-10,y0-24,x0+10,y0+2],ap:[x0-16,y0],lab:GKK[g.kid.k].n,lp:[x0,y0-34],a:'gk',v:''})}return O};
DLG.gk=()=>{const g=gkS();if(!g.kid)return'<p>Niemand mehr da.</p>';const k=GKK[g.kid.k],L=gkDogs(),por=(()=>{const h=human(k.l,0),c=cv(h.width*4,h.height*4),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(h,0,0,c.width,c.height);return c.toDataURL()})();
 return`<div class="dh"><img class="por hum" src="${por}" alt=""><div><h2>${esc(k.n)}</h2><div class="mut">aus dem Dorf</div></div></div><p>„Hallo! Darf ich mit einem von deinen Hunden Gassi gehen? Für ${GKP} Taler mache ich eine große Runde durchs Dorf, versprochen.“</p>${D.gkm?`<p>${esc(D.gkm)}</p>`:L.length?`<div class="btns">${L.map(a=>`<button class="px grn" data-a="gkgo" data-v="${a.id}"${G.taler<GKP?' disabled':''}>Mit ${esc(a.name)} (${GKP} Taler)</button>`).join('')}<button class="px alt" data-a="gkno">Heute nicht</button></div>${G.taler<GKP?'<p class="mut">Dafür fehlen dir gerade Taler.</p>':''}`:`<p class="mut">Gerade ist kein Hund fit genug.</p><div class="btns"><button class="px alt" data-a="gkno">Schade</button></div>`}<p class="mut">Ein Spaziergang dauert etwa 20 Minuten. Danach hat der Hund mehr Vertrauen zu Menschen.</p>`};
H.gkgo=v=>{const g=gkS(),a=G.an.find(q=>q.id===Number(v));if(!g.kid||!a||G.taler<GKP)return;G.taler-=GKP;g.walk={id:a.id,k:g.kid.k,until:Date.now()+GKW,at:Date.now()};g.kid=null;g.n++;g.next=gkNext();save();hud();labels();D.gkm=`„Komm, ${a.name}!“ ${GKK[g.walk.k].n} nimmt die Leine, und die beiden laufen los Richtung Dorf.`;renderD()};
H.gkno=()=>{const g=gkS();g.kid=null;g.next=gkNext();save();labels();closeD();toast('Vielleicht beim nächsten Mal.')};
const _ml15g=moreList;moreList=function(list){_ml15g(list);const g=G.gk;if(!g)return;const now=performance.now();
 if(scene==='hof'&&g.kid){const[x0,y0]=GKPOS,k=GKK[g.kid.k],b=Math.round(Math.sin(now/300)*1.5);list.push({y:y0,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(x0-4,y0-1,8,2);X.drawImage(human(k.l,0),x0-9,y0-27);bub(x0,y0-30,'!',b)}})}
 if(scene==='ort'&&g.walk&&!isNight()){const a=G.an.find(q=>q.id===g.walk.id);if(!a)return;const k=GKK[g.walk.k],T=(Date.now()-g.walk.at)/1000,per=70,u=(T%per)/per,dir=u<.5?1:-1,xx=60+(u<.5?u*2:2-u*2)*820,yy=284,fr=Math.floor(now/220)%2;
  list.push({y:yy,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(xx-4,yy-1,8,2);let h=HDON()?human(k.l,hwf(k,1),dir<0?'l':'r'):human(k.l,fr);if(dir<0&&!HDON())h=flipC(h);X.drawImage(h,Math.round(xx-9),yy-27);const sp=aSpr('dog',a.c,fr?'walk1':'walk0',dir<0,1),dx=xx+dir*18;X.drawImage(sp,Math.round(dx-sp.width/2),Math.round(yy-sp.height+1));X.strokeStyle='#c8462c';X.lineWidth=1;X.beginPath();X.moveTo(xx+dir*3,yy-11);X.quadraticCurveTo(xx+dir*10,yy-4,dx-dir*4,yy-9);X.stroke()}})}};
const _openD15g=openD;openD=function(k,v){if(k==='gk')D&&(D.gkm=null);const r=_openD15g(k,v);if(k==='gk'&&D)D.gkm=null;return r};
/* ---------- Wochenziele: fair mischen, nicht die der Vorwoche, mehr Abwechslung ---------- */
WKP.push({k:'vq',n:3,t:'Erledige 3 Aufgaben im Dorf'},{k:'frp',n:40,t:'Sammle 40 Freundschaftspunkte im Dorf'},{k:'gassi',n:3,t:'Lass Kinder 3 Mal mit deinen Hunden Gassi gehen'},{k:'kz',n:4,t:'Zünde an 4 Tagen eine Kerze in der Kirche an'},{k:'gift',n:5,t:'Verschenke 5 Geschenke im Dorf'});
function wkPool(){const L=lv(G.ans||0);return WKP.filter(q=>(q.k!=='tdh'||L>=3)&&(q.k!=='heal'||L>=2)&&(q.k!=='gassi'||G.an.some(a=>a.sp==='dog')))}
wkNow=function(){if(!G.wk||G.wk.id!==wkKey()){const prev=G.wk?G.wk.g.map(q=>q.k):[];let P=wkPool();const fresh=P.filter(q=>!prev.includes(q.k));if(fresh.length>=3)P=fresh;P=P.slice();for(let i=P.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[P[i],P[j]]=[P[j],P[i]]}const p=P.slice(0,3);
 G.wk={id:wkKey(),g:p.map(q=>({k:q.k,n:q.n,t:q.t,p:0,got:0})),all:0};if(G.pl&&(G.intro==null||G.intro>=3)&&typeof letter==='function'&&G.mail)letter({k:'letter',from:'Tierschutzverein',sub:'Neue Wochenziele',txt:`Diese Woche schaffst du es bestimmt: ${G.wk.g.map(q=>q.t).join(', ')}. Für jedes Ziel gibt es ${WKR.t} Taler und ${WKR.box} Lumi-Boxen, für alle drei zusammen noch eine Krone für ein Tier deiner Wahl.`});save()}return G.wk};
const _frAdd15w=frAdd;frAdd=function(p,dv,dm){const a=frGet(p).v;_frAdd15w(p,dv,dm);const d=frGet(p).v-a;if(d>0)wkProg('frp',d)};
const _vqDone15w=vqDone;vqDone=function(id){const r=_vqDone15w(id);wkProg('vq',1);return r};
const _gkgo15w=H.gkgo;H.gkgo=v=>{const n=(G.gk&&G.gk.n)||0;_gkgo15w(v);if(G.gk&&G.gk.n>n)wkProg('gassi',1)};
const _kerze15w=H.kerze;H.kerze=()=>{const b=G.kz;_kerze15w();if(G.kz!==b)wkProg('kz',1)};
const _frgift15w=H.frgift;H.frgift=v=>{const b=JSON.stringify(G.fr||{});_frgift15w(v);if(JSON.stringify(G.fr||{})!==b&&G.fr)wkProg('gift',1)};
/* ---------- Öffnungszeiten im Dorf ---------- */
FONT.Z='111001010100111';
const OPH={baeck:[6,18,'Bäckerei','morgens und tagsüber'],pfote:[7,20,'Pfotenladen','morgens bis abends'],gaert:[7,20,'Gärtnerei','morgens bis abends'],kirche:[7,20,'Kirche','morgens bis abends'],hm:[7,22,'']};
function hourNow(){return{morgen:7,tag:12,abend:18,nacht:23}[phase()]||12}
function isOpen(k){if(k==='m0'||k==='m1'){const p=phase();return p==='morgen'||p==='tag'}const o=OPH[k];if(!o)return true;const h=hourNow();return h>=o[0]&&h<o[1]}
function zuKey(o){if(o.a==='enter'&&/^in_/.test(o.v)){const k=o.v.slice(3);return OPH[k]?k:null}if(o.a==='enter'&&/^hm\d$/.test(o.v))return o.v;if(o.a==='kirche')return'kirche';if(o.a==='o9'&&(o.v==='m0'||o.v==='m1'))return o.v;return null}
const _objs15z=objs;objs=function(s){const O=_objs15z(s);if(s!=='ort')return O;return O.map(o=>{if(o.v==='in_arzt'&&phase()==='nacht')return{...o,lab:o.lab+' · Notdienst'};const k=zuKey(o);if(k&&/^hm/.test(k)&&vqNeed(SH[Number(k[2])].p))return o;if(!k||isOpen(/^hm/.test(k)?'hm':k))return o;return{...o,a:'zu',v:k,lab:o.lab.replace(/^\S+ (?=Haus|Familie)/,'')+' · zu'}})};
DLG.zu=k=>{if(/^hm\d$/.test(k)){const R=SH[Number(k[2])];return`<h2>${esc(R.n)}</h2><p>Hier ist schon alles dunkel. Die schlafen bestimmt. Klingeln kannst du wieder am Morgen.</p>`}
 if(k==='m0'||k==='m1')return`<h2>${k==='m0'?'Wochenmarkt':'Hofmarkt'}</h2><p>Die Stände sind abgedeckt, die Händler sind nach Hause gegangen. Morgen früh ist wieder Markt.</p>`;
 const o=OPH[k];return`<h2>${o[2]}</h2><p>Geschlossen. Geöffnet ist ${o[3]}. Nachts ist zu. Wenn du nicht warten willst: In deinem Zimmer im Tierheim kannst du dich schlafen legen, dann ist Morgen.</p>`};
function zuSign(list,x,y){list.push({y:y+30,f:()=>{Rr(X,'#3a2a1c',x-1,y-1,13,9);Rr(X,'#c8462c',x,y,11,7);ptxt(X,'ZU',x+2,y+1,'#fff3e0')}})}
const _ml15z=moreList;moreList=function(list){_ml15z(list);if(scene!=='ort')return;for(const k of ['baeck','pfote','gaert'])if(!isOpen(k))zuSign(list,OB[k].x-6,92);if(!isOpen('kirche'))zuSign(list,CHX-6,92);if(!isOpen('hm'))SH.forEach(R=>zuSign(list,R.x-6,380))};
/* Job-Häuser der Nachbarschaft: Antippen löst den Job aus (vorher öffnete act einen leeren Dialog und nichts geschah) */
const _act15n=act;act=function(o){if(o&&o.a==='njh'){H.njh(o.v);return}return _act15n(o)};
