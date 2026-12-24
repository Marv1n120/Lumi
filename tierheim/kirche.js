/* ===== Kirche St. Franziskus: begehbar, Renovierung, Spenden, Glocke ===== */
MAPS2.kirche={w:352,h:240,n:'Kirche St. Franziskus'};
LIGHTS.kirche=[[176,40,90],[70,40,50],[282,40,50],[40,214,30],[176,150,120]];
const KRD=id=>!!(vqS().d[id]);
const KRP=[
{id:'kr_putz',t:'Großputz in der Kirche',ask:'„Ehrlich gesagt ist unsere Kirche in die Jahre gekommen. Überall Staub und Spinnweben, die Bänke wackeln, die Fenster sind gesprungen. Allein schaffe ich das nicht. Fangen wir mit einem Großputz an?“',
 st:[{k:'find',sc:'kirche',p:[60,112],h:'Wisch den Staub von der Kanzel.',f:'Eine dicke Staubwolke. Darunter kommt schönes dunkles Holz zum Vorschein.'},{k:'find',sc:'kirche',p:[300,60],h:'Entferne die Spinnweben an der Orgel.',f:'Eine sehr beleidigte Spinne zieht um. Die Orgelpfeifen glänzen schon ein bisschen.'},{k:'find',sc:'kirche',p:[110,182],h:'Fege zwischen den Bänken.',f:'Unter einer Bank liegt ein alter Knopf und ein Bonbonpapier von 1987.'},{k:'find',sc:'kirche',p:[176,84],h:'Poliere den Altar.',f:'Der Altar glänzt. Sogar das Kreuz darüber sieht heller aus.'},{k:'go',w:'lange',h:'Sag Pfarrerin Lange Bescheid.',s:'„Das ist ja eine ganz andere Kirche! Danke. Wenn du magst, machen wir weiter. Ich habe da eine Liste …“'}],rew:{herz:10,ans:3}},
{id:'kr_baenke',req:'kr_putz',t:'Die wackeligen Bänke',ask:'„Die Bänke wackeln so, dass Herr Brandt letzten Sonntag fast umgekippt ist. Mit Holz, Leim und Lack bekommen wir sie wieder hin. Gärtner Jonas hat Holz.“',
 st:[{k:'buy',w:'jonas',c:45,b:'Holz und Lack kaufen',h:'Kauf Holz und Lack bei Gärtner Jonas.',s:'„Für die Kirchenbänke? Dann gebe ich dir das gute Eichenholz.“'},{k:'find',sc:'kirche',p:[120,148],h:'Bessere die linken Bänke aus.',f:'Leimen, schrauben, schleifen. Die Bank steht wie eine Eins.'},{k:'find',sc:'kirche',p:[234,173],h:'Bessere die rechten Bänke aus.',f:'Noch eine Schicht Lack. Es riecht nach Wald und Honig.'},{k:'wait',m:30,h:'Der Lack trocknet.',f:'Der Lack auf den Kirchenbänken ist trocken.'},{k:'go',w:'lange',h:'Zeig Pfarrerin Lange die Bänke.',s:'„Sie glänzen ja! Und keine wackelt mehr. Herr Brandt wird sich freuen.“'}],rew:{herz:8,ans:4}},
{id:'kr_fenster',req:'kr_putz',t:'Neue Kirchenfenster',ask:'„Die bunten Fenster sind gesprungen, zwei sind sogar mit Brettern zugenagelt. Eine Glaserin aus der Stadt würde sie erneuern. Das kostet leider einiges. Darf ich dich um eine Spende bitten?“',
 st:[{k:'ch',w:'lange',h:'Such mit Pfarrerin Lange das Motiv für das große Fenster aus.',q:'„Was soll auf dem großen Fenster über dem Altar zu sehen sein?“',o:[['Franziskus mit den Tieren','„Franziskus mit den Tieren. Natürlich. Das passt zu dir.“'],['Eine aufgehende Sonne','„Eine Sonne. Dann ist es morgens ganz golden hier drin.“'],['Ein Blumenkranz','„Ein Blumenkranz. Fröhlich und schlicht. Gefällt mir.“']]},{k:'pay',w:'lange',r:'taler',n:220,b:'220 Taler spenden',h:'Spende Pfarrerin Lange 220 Taler für die Fenster.',s:'„Danke. Ich rufe gleich die Glaserin an.“'},{k:'wait',m:60,h:'Die Glaserin setzt die Fenster ein.',f:'Die neuen Kirchenfenster sind drin.'},{k:'go',w:'lange',h:'Schau dir die Fenster an.',s:'„Sieh nur, wie das Licht jetzt auf den Boden fällt. Wie ein bunter Teppich.“'}],rew:{herz:15,ans:8}},
{id:'kr_orgel',req:'kr_putz',t:'Die Orgel singt wieder',ask:'„Unsere Orgel pfeift aus dem letzten Loch. Einige Pfeifen sind verbeult, und gestimmt wurde sie seit Jahren nicht. Herr Okafor kennt sich mit Instrumenten aus. Hilfst du mir?“',
 st:[{k:'pay',w:'lange',r:'taler',n:150,b:'150 Taler für neue Pfeifen',h:'Gib Pfarrerin Lange 150 Taler für neue Orgelpfeifen.',s:'„Die neuen Pfeifen sind bestellt. Jetzt fehlt nur noch jemand mit gutem Gehör.“'},{k:'go',w:'okafor',h:'Frag Herrn Okafor, ob er die Orgel stimmt.',s:'„Eine Orgel stimmen? Das ist wie eine riesige Trompete mit hundert Mundstücken. Ich bin dabei!“'},{k:'wait',m:30,h:'Herr Okafor stimmt die Orgel.',f:'Aus der Kirche klingt ein tiefer, voller Ton. Die Orgel ist gestimmt.'},{k:'go',w:'lange',h:'Hör dir die Orgel an.',s:'Herr Okafor spielt ein kleines Stück. Pfarrerin Lange hat Tränen in den Augen. „So hat sie seit zwanzig Jahren nicht geklungen.“'}],rew:{herz:12,ans:6}},
{id:'kr_licht',req:'kr_putz',t:'Licht für die Kirche',ask:'„Abends ist es hier so dunkel, dass ich mein Gesangbuch kaum lesen kann. Ein Kronleuchter mit Kerzen wäre schön. Emma hat noch Bienenwachskerzen.“',
 st:[{k:'buy',w:'emma',c:30,b:'Bienenwachskerzen kaufen',h:'Kauf Bienenwachskerzen bei Bäckerin Emma.',s:'„Die sind von Jonas’ Bienen. Riechen nach Sommer.“'},{k:'pay',w:'lange',r:'taler',n:80,b:'80 Taler für den Leuchter',h:'Gib Pfarrerin Lange 80 Taler für einen Kronleuchter.',s:'„Ich habe einen alten Leuchter beim Trödler gefunden. Er muss nur noch aufgehängt werden.“'},{k:'find',sc:'kirche',p:[176,132],h:'Häng den Kronleuchter im Mittelgang auf.',f:'Der Leuchter hängt. Alle Kerzen brennen und flackern warm.'},{k:'go',w:'lange',h:'Sag Pfarrerin Lange Bescheid.',s:'„Wunderschön. Jetzt kommen bestimmt auch mehr Leute zur Abendandacht.“'}],rew:{herz:8,ans:4}},
{id:'kr_garten',req:'kr_putz',t:'Ein Garten vor der Kirche',ask:'„Draußen am Weg zur Kirche ist nur kahle Erde. Früher blühten da Rosen. Pflanzen wir neue?“',
 st:[{k:'buy',w:'jonas',c:35,b:'Rosen und Lavendel kaufen',h:'Kauf Rosen und Lavendel bei Gärtner Jonas.',s:'„Rosen für die Kirche. Die alten hat meine Mutter gepflanzt. Schön, dass es weitergeht.“'},{k:'find',sc:'ort',pk:'L',h:'Pflanz die Rosen links am Kirchweg.',f:'Die Rosen sind gepflanzt. Eine Biene ist sofort zur Stelle.'},{k:'find',sc:'ort',pk:'R',h:'Pflanz den Lavendel rechts am Kirchweg.',f:'Der Lavendel duftet schon. Ein Schmetterling setzt sich darauf.'},{k:'go',w:'lange',h:'Sag Pfarrerin Lange Bescheid.',s:'„Jetzt heißt der Weg zur Kirche die Besucher willkommen. Danke!“'}],rew:{herz:8,ans:4}},
{id:'kr_glocke',req:'kr_putz',need:3,t:'Die Glocke mit dem Sprung',ask:'„Unsere Glocke hat einen Sprung und klingt wie ein Kochtopf. Herr Brandt kennt angeblich einen Glockengießer. Das wäre das letzte große Stück.“',
 st:[{k:'go',w:'brandt',h:'Frag Herrn Brandt nach dem Glockengießer.',s:'„Der alte Hinrichs! Wir haben zusammen bei der Bahn angefangen. Ich rufe ihn an. Aber billig ist er nicht.“'},{k:'pay',w:'lange',r:'taler',n:300,b:'300 Taler für die Glocke',h:'Gib Pfarrerin Lange 300 Taler für die Glocke.',s:'„Herr Hinrichs holt die Glocke heute noch ab.“'},{k:'wait',m:120,h:'Die Glocke wird neu gegossen.',f:'Die neue Glocke hängt im Turm.'},{k:'go',w:'lange',h:'Geh zu Pfarrerin Lange.',s:'Zum ersten Mal läutet die neue Glocke. Im ganzen Dorf öffnen sich die Fenster. „Hörst du? Das ist unsere Kirche.“'}],rew:{herz:20,ans:10}}];
KRP.forEach(q=>{q.w='lange';q.kr=1;VQI[q.id]=q});
function krPts(){const x=typeof CHX!=='undefined'?CHX:859;return{L:nfree('ort',x-22,200),R:nfree('ort',x+22,200)}}
KRP.find(q=>q.id==='kr_garten').st.forEach(s=>{if(s.pk)Object.defineProperty(s,'p',{get(){return krPts()[s.pk]},enumerable:true})});
const krDone=()=>KRP.filter(q=>KRD(q.id)).length;
function krAvail(q){if(KRD(q.id)||vqS().a[q.id])return false;if(q.req&&!KRD(q.req))return false;if(q.need&&krDone()<q.need+1)return false;return true}
const krActive=()=>KRP.find(q=>vqS().a[q.id]);
DLG.renov=()=>{const S=vqS(),act=krActive(),n=krDone();
 return`<h2>Renovierung der Kirche</h2><p class="mut">Pfarrerin Lange hat eine Liste an die Wand gehängt. Immer ein Projekt nach dem anderen.</p><div class="bar2"><i style="width:${Math.round(n/KRP.length*100)}%"></i></div><p class="mut">${n} von ${KRP.length} geschafft.${n===KRP.length?' Die Kirche erstrahlt in neuem Glanz!':''}</p>
 <div class="alist">${KRP.map(q=>{const d=KRD(q.id),a=S.a[q.id],av=krAvail(q);return`<div class="arow"><span>${d?'&#10003;':'&#9675;'} <b>${esc(q.t)}</b><br><span class="mut">${d?'Erledigt.':a?esc(vqHint(q.id)):q.req&&!KRD(q.req)?'Erst nach dem Großputz.':q.need&&krDone()<q.need+1?`Erst wenn ${q.need} andere Projekte fertig sind.`:esc(vt(q.ask).slice(0,90))+'…'}</span></span>${av&&!act?`<button class="px grn" data-a="krgo" data-v="${q.id}">Anfangen</button>`:''}</div>`}).join('')}</div>${act?'<p class="mut">Gerade läuft: '+esc(act.t)+'. Erst wenn es fertig ist, geht es mit dem nächsten weiter.</p>':''}`};
H.renov=()=>openD('renov');
H.krgo=id=>{const q=VQI[id];if(!q||!krAvail(q)||krActive())return;const S=vqS();S.a[id]={s:0,t0:Date.now()};const st=q.st[0];if(st.k==='wait')S.a[id].w=Date.now()+st.m*60000;save();openD('vqm');D.vqm=[vt(q.ask),`Angenommen: ${q.t}. ${vt(st.h,id)}`];if(st.k==='go'&&st.w==='lange')D.vqm=D.vqm.concat(vqMeet('lange'));renderD();labels();vqPill()};
const _vqDoneK=vqDone;vqDone=function(id){const r=_vqDoneK(id);if(VQI[id]&&VQI[id].kr){RB.kirche=null;RB.ort=null;if(krDone()===KRP.length){const x=vqRew({taler:300,herz:30,ans:15});frAdd('lange',20,2);setTimeout(()=>letter({k:'letter',from:'Pfarrerin Lange',sub:'Kirchweih',txt:`Liebe/r ${(G.pl&&G.pl.name)||'Freund'}, die Kirche ist fertig. Am Sonntag haben wir Kirchweih gefeiert, und das ganze Dorf war da. Herr Okafor hat die Orgel gespielt, Emma hat Kuchen gebacken, und Mia hat allen erzählt, dass du die Spinne umgesiedelt hast. Danke für alles. Beigelegt: ${x}.`}),1500)}}return r};
// Spendenstock
DLG.kspende=()=>{const s=G.ksp||0;return`<h2>Spendenstock</h2><p>Ein alter Holzkasten mit Schlitz. „Für die Kirche und die Armen im Dorf.“</p><p class="mut">Du hast bisher ${s} Taler gespendet. Jede Spende freut Pfarrerin Lange, und alle 100 Taler spricht sich das im Dorf herum (+3 Ansehen).</p>${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}<div class="btns">${[5,20,50].map(n=>`<button class="px" data-a="kspd" data-v="${n}"${G.taler<n?' disabled':''}>${n} Taler</button>`).join('')}</div>`};
H.kspd=v=>{const n=Number(v);if(G.taler<n)return;const o=G.ksp||0;G.taler-=n;G.ksp=o+n;G.herz+=Math.ceil(n/10);frAdd('lange',Math.ceil(n/10),n>=20?1:0);let m=`Danke! +${Math.ceil(n/10)} ${n>=10?'Herzen':'Herz'}.`;if(Math.floor(G.ksp/100)>Math.floor(o/100)){const l=lv(G.ans);G.ans+=3;lvlCheck(l);m+=' Im Dorf spricht sich deine Großzügigkeit herum: +3 Ansehen.'}save();hud();D.msg=m;renderD()};

/* ---------- Szene ---------- */
const _objsK=objs;objs=function(s){let O=_objsK(s);if(s==='ort')O=O.map(o=>o.a==='kirche'?{...o,a:'enter',v:'kirche',lab:'Kirche'+(KRP.some(q=>krAvail(q))&&!krActive()&&KRD('kr_putz')?'':'')}:o);
 if(s==='kirche'){O=O.concat([{rc:[150,226,202,240],ap:[176,226],lab:'Raus',lp:[176,216],a:'enter',v:'ort'},{rc:[22,196,58,222],ap:[40,228],lab:'Kerzen',lp:[40,190],a:'kerzeK',v:''},{rc:[296,198,326,222],ap:[310,228],lab:'Spendenstock',lp:[310,190],a:'kspende2',v:''},{rc:[322,120,346,160],ap:[326,170],lab:'Renovierung',lp:[334,114],a:'renov',v:''}]);
  if(!isNight()){const n=vqNeed('lange');O.push({rc:[200,62,222,96],ap:[211,104],lab:(n?n+' ':'')+'Pfarrerin Lange',lp:[211,56],a:'vq',v:'lange'})}}return O};
H.kerzeK=()=>openD('kirche');H.kspende2=()=>openD('kspende');
const _spawnK=spawnFor;spawnFor=function(to,from){if(to==='kirche')return[176,214];if(to==='ort'&&from==='kirche')return[typeof CHX!=='undefined'?CHX:859,136];return _spawnK(to,from)};
const _solidsK=solids;solids=function(s){if(s!=='kirche')return _solidsK(s);const R=[[0,0,352,96],[0,0,16,240],[336,0,352,240],[0,236,150,240],[202,236,352,240],[40,100,80,118],[270,70,330,100]];
 [118,143,168,193].forEach(y=>{R.push([34,y,154,y+9],[198,y,318,y+9])});R.push([24,204,56,218],[298,206,324,220],[328,124,344,158]);return R};
const _roomBgK=roomBg;roomBg=function(s){return s==='kirche'?kircheBg():_roomBgK(s)};
function kircheBg(){if(RB.kirche)return RB.kirche;const W=352,Hh=240,c=RB.kirche=cv(W,Hh),x=c.getContext('2d'),putz=KRD('kr_putz'),fen=KRD('kr_fenster'),ban=KRD('kr_baenke'),org=KRD('kr_orgel'),lic=KRD('kr_licht'),mot=vqMem('kr_fenster').ch||0;
 // Rückwand aus Sandstein
 hdPut(x,0,0,W,96,(i,j)=>{const row=Math.floor(j/8),off=row%2?7:0,bx=Math.floor((i+off)/14),edge=(j%8===0)||((i+off)%14===0);let f=(hdH(bx,row,3)-.5)*.16+(hdNoise(i/6,j/6,2)-.5)*.1-(j/96)*.06;if(edge)f-=.18;if(!putz&&hdH(i,j,9)>.93)f-=.22;const C=putz?[214,200,172]:[184,172,150];return C.map(v=>Math.max(0,Math.min(255,v*(1+f)|0)))});
 // Säulen
 [[16,96],[128,96],[224,96],[336,96]].forEach(([a])=>{if(a===16||a===336)return;Rr(x,'#8a7a62',a-4,0,8,96);Rr(x,'#c8b898',a-3,0,6,96);Rr(x,'#e0d4b8',a-3,0,2,96);Rr(x,'#6a5a46',a-5,90,10,6);Rr(x,'#6a5a46',a-5,0,10,4)});
 // Fenster
 const winA=(cx,y0,w,h,big)=>{x.fillStyle='#4a3e30';x.beginPath();x.moveTo(cx-w/2-2,y0+h+2);x.lineTo(cx-w/2-2,y0+w/2);x.arc(cx,y0+w/2,w/2+2,Math.PI,0);x.lineTo(cx+w/2+2,y0+h+2);x.fill();
  hdPut(x,cx-w/2,y0,w,h,(i,j)=>{const dx=i+.5-cx,dy=j+.5-(y0+w/2);if(j<y0+w/2&&dx*dx+dy*dy>(w/2)*(w/2))return null;if(!fen){if(big?false:(Math.abs(dx)<w/2&&((j-y0)%10<5)&&j>y0+h*.35))return[120,86,52];const cr=Math.abs((i*3+j*2)%23-11)<1;return cr?[60,60,64]:[150,160,168].map(v=>v+(hdH(i,j,4)*16|0))}
   const lead=(Math.abs(dx)%(w/4)<1)||((j-y0)%9<1);if(lead)return[50,44,40];const cell=Math.floor((dx+w)/(w/4))*7+Math.floor((j-y0)/9);
   if(big){const P=[[[64,120,72],[200,150,60],[90,140,200],[230,200,120]],[[240,190,70],[230,140,50],[250,220,120],[200,90,40]],[[220,90,110],[240,200,80],[120,170,90],[160,120,200]]][mot];return P[(cell*5)%4].map(v=>Math.min(255,v+(hdH(cell,1,2)*30|0)))}
   const P=[[70,110,190],[190,70,70],[230,190,80],[80,150,90],[150,100,180]];return P[(cell*3+cx)%5]});
  if(fen&&big){if(mot===0){E(x,'#f4e3c1',cx,y0+h*.5,3,3);Rr(x,'#7a5aa0',cx-3,y0+h*.5+3,6,9);E(x,'#c8862c',cx-7,y0+h*.7,3,2);E(x,'#e8e4dc',cx+7,y0+h*.62,2,1.5)}if(mot===1){E(x,'#fff2b0',cx,y0+h*.55,7,7);E(x,'#f6d27a',cx,y0+h*.55,5,5)}if(mot===2){x.strokeStyle='#5f8a3a';x.lineWidth=2;x.beginPath();x.arc(cx,y0+h*.52,7,0,7);x.stroke();[0,1,2,3,4].forEach(k=>{const a=k*1.26;dot(x,['#e8556a','#f2c94c','#c9a6d8','#f4f0e9','#e8556a'][k],cx+Math.cos(a)*7-1,y0+h*.52+Math.sin(a)*7-1,3,3)})}}
  Rr(x,'#6a5a46',cx-w/2-3,y0+h+1,w+6,3)};
 winA(70,14,22,56);winA(282,14,22,56);winA(176,8,34,48,1);
 // Altarbereich
 Rr(x,'#7a6a56',0,92,W,4);hdPut(x,0,96,W,144,(i,j)=>{const tx=Math.floor(i/16),ty=Math.floor((j-96)/16),ed=(i%16===0)||((j-96)%16===0);let f=((tx+ty)%2?.04:-.04)+(hdH(tx,ty,5)-.5)*.1+(hdNoise(i/8,j/8,4)-.5)*.06;if(ed)f-=.14;if(!putz&&hdH(i>>1,j>>1,11)>.9)f-=.12;return[196,186,166].map(v=>Math.max(0,Math.min(255,v*(1+f)|0)))});
 Rr(x,'#a89878',120,92,112,12);Rr(x,'#c8b898',120,92,112,3);Rr(x,'#8a7a62',120,103,112,2);Rr(x,'#b8a888',128,104,96,4);
 // Altar
 Rr(x,'#5a4030',148,72,56,22);Rr(x,'#f4f0e9',146,70,60,8);Rr(x,'#e8e0d0',146,77,60,2);Rr(x,'#c8a040',172,72,8,16);Rr(x,'#e8c060',174,72,2,16);
 [156,196].forEach(a=>{Rr(x,'#c8a040',a-2,64,4,6);Rr(x,'#f4f0e9',a-1,56,2,8);E(x,'#ffd877',a,54,1.5,2.5);E(x,'rgba(255,220,120,.35)',a,54,5,6)});
 // Kreuz
 Rr(x,'#5a3820',173,14,6,40);Rr(x,'#5a3820',164,24,24,6);Rr(x,'#8a5a34',174,15,2,38);Rr(x,'#8a5a34',165,25,22,2);
 // Kanzel
 Rr(x,'#3a2a1e',42,96,36,22);Rr(x,ban||putz?'#8a5a34':'#6a4a30',44,98,32,18);Rr(x,'#a8693a',44,98,32,3);Rr(x,'#6b4428',58,100,4,14);Rr(x,'#5a3820',40,94,40,4);
 // Orgel
 Rr(x,'#3a2a1e',268,30,64,70);Rr(x,org?'#8a5a34':'#5a4434',270,32,60,66);for(let k=0;k<9;k++){const h=24+Math.abs(4-k)*-3+18,px=273+k*6.4;const col=org?['#e8c060','#c8a040']:['#8a8a84','#6a6a66'];if(!org&&(k===2||k===6))continue;Rr(x,col[1],px,80-h,5,h);Rr(x,col[0],px+1,80-h,2,h);E(x,'#2a1d15',px+2.5,80-h*.3,1.5,1)}Rr(x,'#5a3820',268,80,64,4);Rr(x,org?'#f4f0e9':'#c8c0b0',276,88,48,4);for(let k=0;k<12;k++)Rr(x,'#2a1d15',277+k*4,88,1,4);
 if(!putz){x.strokeStyle='rgba(240,240,240,.7)';x.lineWidth=.6;[[300,34],[20,10],[330,6],[130,4]].forEach(([a,b])=>{x.beginPath();for(let k=0;k<6;k++){const an=k/6*Math.PI;x.moveTo(a,b);x.lineTo(a+Math.cos(an)*12,b+Math.sin(an)*12)}x.stroke();x.beginPath();x.arc(a,b,5,0,Math.PI);x.arc(a,b,9,0,Math.PI);x.stroke()})}
 // Teppich
 Rr(x,'#7a2a24',164,104,24,136);Rr(x,'#a83a30',166,104,20,136);for(let j=108;j<240;j+=10){Rr(x,'#c8a040',166,j,20,1)}Rr(x,'#c8a040',166,104,1,136);Rr(x,'#c8a040',185,104,1,136);
 // Bänke
 [118,143,168,193].forEach((y,ri)=>{[[34,154],[198,318]].forEach(([a,b],si)=>{const worn=!ban&&(ri+si)%2===1;Rr(x,'rgba(0,0,0,.18)',a+2,y+10,b-a,3);Rr(x,'#3a2418',a,y-6,b-a,16);Rr(x,ban?'#8a5a34':'#6e4c34',a+1,y-5,b-a-2,5);Rr(x,ban?'#b07a4a':'#8a6a4c',a+1,y-5,b-a-2,1);Rr(x,ban?'#a8693a':'#7a5a40',a+1,y+1,b-a-2,7);Rr(x,ban?'#c98a52':'#94745a',a+1,y+1,b-a-2,1);if(ban)for(let k=a+8;k<b-4;k+=18)Rr(x,'rgba(255,240,200,.25)',k,y-4,6,1);[a+2,b-4].forEach(px=>Rr(x,'#3a2418',px,y-8,3,18));if(worn){Rr(x,'#4a3020',a+30,y+2,1,6);Rr(x,'#4a3020',a+31,y+4,8,1)}})});
 // Kerzentisch
 Rr(x,'#3a2418',24,204,32,4);Rr(x,'#6b4428',26,206,28,12);Rr(x,'#8a5a34',24,202,32,3);for(let k=0;k<6;k++){Rr(x,'#f4f0e9',27+k*5,196-(k%2)*2,2,6+(k%2)*2)}
 // Spendenstock
 Rr(x,'#3a2418',304,198,16,22);Rr(x,'#6b4428',305,199,14,20);Rr(x,'#8a8a84',305,205,14,2);Rr(x,'#2a1d15',309,200,6,2);Rr(x,'#c8a040',310,211,4,4);
 // Renovierungstafel
 Rr(x,'#3a2418',326,122,18,34);Rr(x,'#f4e3c1',328,124,14,30);for(let k=0;k<7;k++){Rr(x,KRD(KRP[k].id)?'#5f8a3a':'#9a8a70',330,127+k*4,2,2);Rr(x,'#9a8a70',333,127+k*4,7,1)}
 // Tür
 Rr(x,'#5a3820',150,232,52,8);Rr(x,'#3a2418',150,232,2,8);Rr(x,'#3a2418',200,232,2,8);
 // Kronleuchter
 if(lic){Rr(x,'#3a2a1e',175,96,2,22);x.strokeStyle='#c8a040';x.lineWidth=1.5;x.beginPath();x.ellipse(176,124,20,4,0,0,7);x.stroke();for(let k=0;k<6;k++){const a=k/6*Math.PI*2,px=176+Math.cos(a)*20,py=124+Math.sin(a)*4;Rr(x,'#f4f0e9',px-1,py-6,2,5);E(x,'#ffd877',px,py-7,1.2,2);E(x,'rgba(255,220,120,.3)',px,py-7,5,5)}}
 // Lichtflecken der Fenster auf dem Boden
 if(fen){[[70,150],[282,150],[176,124]].forEach(([a,b],i)=>{for(let k=0;k<6;k++)Rr(x,['rgba(90,140,220,.12)','rgba(220,90,90,.12)','rgba(240,200,90,.14)','rgba(90,170,100,.12)'][(k+i)%4],a-14+k*5,b+k*3,8,4)})}
 if(!putz)hdPut(x,0,96,W,144,(i,j,d,k)=>hdH(i>>2,j>>2,13)>.86?[d[k]*.9|0,d[k+1]*.9|0,d[k+2]*.88|0]:null);
 return c}
// Pfarrerin in der Kirche zeichnen, Kerzenflackern
const _mlK=moreList;moreList=function(list){_mlK(list);if(scene!=='kirche')return;const now=performance.now();if(!isNight()){const L=VN.lange.lk;list.push({y:98,f:()=>{const h=(typeof HDON==='function'&&HDON())?human(L,0,'d'):human(L,0);X.drawImage(h,202,70)}})}
 list.push({y:240,f:()=>{for(let k=0;k<6;k++){if(G.kz===dayK()||k<2){const px=28+k*5,py=194-(k%2)*2;E(X,'#ffd877',px,py+Math.sin(now/120+k)*.4,1.2,2);E(X,'rgba(255,220,120,.25)',px,py,4,5)}}}})};
// Draußen: Kirchgarten
const _ortBgK=ortBg;ortBg=function(){const c=_ortBgK();if(KRD('kr_garten')&&ORTO()){const x=c.getContext('2d'),cx=typeof CHX!=='undefined'?CHX:859,S=season();for(let y=140;y<258;y+=12){[[cx-16,'#e8556a'],[cx+16,'#9a7ab8']].forEach(([a,col],i)=>{E(x,'rgba(0,0,0,.12)',a,y+4,6,2);E(x,S==='wi'?'#e6eef4':'#3d7a3a',a,y,6,5);E(x,S==='wi'?'#ffffff':'#5a9a4a',a-2,y-2,3,2);if(S!=='wi'&&S!=='he'){dot(x,col,a-3,y-3,2,2);dot(x,col,a+2,y-1,2,2);dot(x,col,a,y-4,2,2)}})}}return c};
const _solidsK2=solids;solids=function(s){const R=_solidsK2(s);if(s==='ort'&&KRD('kr_garten')){const cx=typeof CHX!=='undefined'?CHX:859;R.push([cx-22,134,cx-10,262],[cx+10,134,cx+22,262])}return R};
// Glocke: zur vollen Stunde, wenn erneuert
function sfxBell(){if(typeof SND==='undefined'||!SND.ac||!SND.on.s)return;const ac=SND.ac;[0,1.6,3.2].forEach(dt=>{const t=ac.currentTime+dt;[[1,.5],[2.0,.25],[2.4,.18],[3.0,.12],[4.2,.08]].forEach(([m,v])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=196*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.5,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+3.5/m+.8);o.connect(g);g.connect(SND.fx||ac.destination);o.start(t);o.stop(t+5)})})}
let BELLH=-1;setInterval(()=>{try{if(!KRD('kr_glocke')||!ORTO())return;const d=new Date();if(d.getMinutes()===0&&d.getHours()!==BELLH&&d.getHours()>=8&&d.getHours()<=20){BELLH=d.getHours();if(scene==='ort'||scene==='kirche')sfxBell()}}catch(e){}},20000);
// Hinweis an der Kirche, wenn Lange ein Projekt hat
const _talkK=talkLine;talkLine=function(p){if(p==='lange'&&!KRD('kr_putz')&&!krActive()&&Math.random()<.5)return'„Unsere Kirche ist in die Jahre gekommen. Schau dir mal die Liste neben dem Eingang an, vielleicht hast du ja Zeit.“';return _talkK(p)};frLine=talkLine;vqTalkLine=talkLine;
const _vqlK=DLG.vql;DLG.vql=()=>_vqlK()+(ORTO()?`<div class="vqb"><b>Kirche St. Franziskus</b><p class="mut">Renovierung: ${krDone()} von ${KRP.length} Projekten. Die Liste hängt in der Kirche neben dem Eingang.</p></div>`:'');
/* Kirchgarten: Hecke mit Torbogen statt einzelnem Schild */
function kgGate(x,S){const wi=S==='wi',y=310,L=832,R=950,g0=882,g1=910;
 const hedge=(a,b)=>{x.fillStyle='rgba(20,40,20,.25)';x.fillRect(a,y+6,b-a,3);for(let i=a;i<b;i+=6){E(x,wi?'#7a9a88':'#3d6a35',i+3,y,4.4,5.4);E(x,wi?'#9ab4a6':'#4f8a3e',i+2.4,y-1.6,3.2,3.4);dot(x,wi?'#f4f8fc':'#6aa84e',i+1,y-4,2,1)}if(wi)for(let i=a;i<b;i+=3)dot(x,'#f4f8fc',i,y-5,3,2);if(!wi&&S!=='he')for(let i=a+4;i<b;i+=11)dot(x,'#e8939e',i,y-2,2,2)};
 hedge(L,g0);hedge(g1,R);
 // Torbogen
 for(const a of[g0-1,g1-3]){Rr(x,'rgba(0,0,0,.2)',a,y+5,4,3);Rr(x,'#6b4428',a,y-26,4,32);Rr(x,'#8a5a34',a,y-26,1,32)}
 x.strokeStyle='#6b4428';x.lineWidth=3;x.beginPath();x.moveTo(g0+1,y-24);x.quadraticCurveTo((g0+g1)/2,y-38,g1-1,y-24);x.stroke();x.strokeStyle='#8a5a34';x.lineWidth=1;x.beginPath();x.moveTo(g0+1,y-25);x.quadraticCurveTo((g0+g1)/2,y-39,g1-1,y-25);x.stroke();
 if(!wi)[[g0+1,y-10],[g0,y-18],[g0+3,y-26],[g1-2,y-14],[g1-1,y-22],[g0+8,y-31],[g1-8,y-31]].forEach(([a,b],i)=>{E(x,'#3d6a35',a,b,2.6,2);dot(x,S==='he'?'#c8743c':'#d84a5a',a-1+(i%2),b-1,2,2)});
 const t='ST. FRANZISKUS',w=t.length*4+6,cx=(g0+g1)/2;Rr(x,'#3a2a1c',cx-.5,y-30,1,3);Rr(x,'#5a3820',cx-w/2,y-28,w,9);Rr(x,'#f4e3c1',cx-w/2+1,y-27,w-2,7);ptxt(x,t,cx-w/2+3,y-26,'#3a2a1c');if(wi)Rr(x,'#ffffff',cx-w/2,y-29,w,1);
 // Kiesweg durchs Tor
 for(let j=y+2;j<y+20;j+=2)for(let i=g0+4;i<g1-4;i+=3)dot(x,(i+j)%5?'#c8b898':'#a8977c',i+(j%4?1:0),j,2,1)}
const _solidsKG=solids;solids=function(s){const R=_solidsKG(s);if(s==='ort')R.push([832,304,882,314],[910,304,950,314]);return R};
