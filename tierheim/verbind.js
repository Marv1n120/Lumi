/* ===================================================================================
   VERBINDUNGEN zwischen den Orten, die erst über kleine Quests freigeschaltet werden.
   1. Linie 7 (Bus Dorf - Strand): Der Keilriemen ist gerissen. Bäuerin Anke hat einen alten vom Traktor.
   2. Überlandlinie zur Stadt: Eine umgestürzte Linde liegt auf den Gleisen. Müller Henrik leiht die große Säge.
   3. Die Lindenbahn (Kleinbahn ab dem Haltepunkt im Dorf): Opa Kalle war ihr Lokführer. Es fehlen ein
      Kettenrad (Pit, Radwerk in der Stadt), die Signallampe (Hafenmeister Jansen am Strand) und Kohle (40 Taler).
   Wer einen Ort schon einmal besucht hat, wird nie ausgesperrt (alte Spielstände bleiben spielbar).
   =================================================================================== */
const VB=()=>G.vb||(G.vb={bus:0,bahn:0,lb:{}});
const vbBusOk=()=>VB().bus>=3||locM('strand').seen;
const vbBahnOk=()=>VB().bahn>=3||locM('stadt').seen;
const vbLbOk=()=>{const l=VB().lb;return!!l.done};
const vbNeed=k=>k==='strand'?!vbBusOk():k==='stadt'?!vbBahnOk():false;
/* Zusätzliche Knöpfe an bestehende Personen und Orte hängen */
function vbAdd(id,fn){const w=WPLC[id];if(!w)return;const ob=w.b;w.b=()=>[...((typeof ob==='function'?ob():ob)||[]),...(fn()||[])]}
function vbDone(msg,taler,herz){if(taler)G.taler+=taler;if(herz)G.herz+=herz;save();hud();return msg}
/* ---------- Bus ---------- */
/* An der Haltestelle steht nur, dass es nicht fährt. Die Quests findet man draußen in der Welt. */
{const _d=DLG.bus;DLG.bus=()=>{let h=_d();['strand','stadt'].forEach(k=>{if(vbNeed(k))h=h.replace(`<button class="px grn" data-a="busgo" data-v="${k}">Einsteigen</button>`,'<span class="mut">Fährt zur Zeit nicht.</span>')});return h}}
{const _g=H.busgo;H.busgo=k=>{if(vbNeed(k)){toast('Diese Linie fährt zur Zeit nicht.');return}_g(k)}}
function vbSet(){save();delete GR.ort;if(scene==='ort')labels()}
/* Der kaputte Bus auf der Dorfstraße, Busfahrer Ole daneben */
const VBBUS=[1258,286],VBTREE=[1140,1016];let VBTC=null;
if(typeof DW!=='undefined'){
 wlSpr(DW,{x:VBBUS[0],y:VBBUS[1],t:'vbbus',key:'vbbus',cw:96,ch:48,if:()=>!vbBusOk(),draw:(x,W,H,S)=>{const b=H-4,a=12;Rr(x,'rgba(0,0,0,.25)',a+3,b,74,4);Rr(x,'#1e1e24',a-1,b-25,74,25);Rr(x,'#f2c94c',a,b-24,72,23);Rr(x,'#2a4a70',a,b-8,72,4);Rr(x,'#d8a830',a,b-24,72,2);for(let i=0;i<4;i++){Rr(x,'#2a3a4a',a+16+i*13,b-19,10,9);Rr(x,'rgba(255,255,255,.3)',a+17+i*13,b-18,2,7)}Rr(x,'#2a3a4a',a+2,b-19,10,16);
  Pg(x,'#d8a830',[a+62,b-24,a+80,b-34,a+82,b-31,a+66,b-22]);Rr(x,'#3a3a40',a+60,b-22,12,10);for(let i=0;i<3;i++)Rr(x,'#5a5a64',a+62,b-20+i*3,8,1);
  for(const wx of[a+12,a+58]){E(x,'#1e1e24',wx,b,5,4);E(x,'#8a8a92',wx,b,2.5,2)}Rr(x,'#1e1e24',a+4,b-28,26,5);Rr(x,'#f2e27a',a+5,b-27,24,3);x.fillStyle='#1e1e24';x.font='4px monospace';x.fillText('LINIE 7',a+7,b-24.5)}});
 const vbTreeDraw=(x,W,H,S)=>{const b=H-6;E(x,'rgba(0,0,0,.25)',W/2,b+2,62,6);
  x.save();x.translate(W/2,b-8);x.rotate(-.08);Rr(x,'#5a3a20',-60,-6,96,12);Rr(x,'#7a5030',-60,-6,96,3);for(let i=-56;i<34;i+=7)Rr(x,'#4a2c18',i,-2+(i%3),4,1);Rr(x,'#c8a070',-62,-6,3,12);E(x,'#e0c08a',-61,0,2,5);x.restore();
  const wi=S==='wi',lc=wi?['#6a4a30','#e8eef4']:S==='he'?['#c8742c','#a8502a']:['#3d7a3a','#5a9a4a'];for(let k=0;k<26;k++){const ang=k*2.39,rr=6+(k*7)%22;E(x,lc[k%2],W/2+50+Math.cos(ang)*rr,b-14+Math.sin(ang)*rr*.6,7,5)}
  Rr(x,'#5a3a20',W/2-80,b-16,8,14);Pg(x,'#c8a070',[W/2-80,b-16,W/2-76,b-22,W/2-72,b-16])};
 {const _a=DW.anim;DW.anim=(list,now)=>{_a&&_a(list,now);if(vbBahnOk())return;const S=season();if(!VBTC||VBTC.S!==S){VBTC=cv(170,64);VBTC.S=S;vbTreeDraw(VBTC.getContext('2d'),170,64,S)}list.push({y:3000,f:()=>X.drawImage(VBTC,VBTREE[0]-85,VBTREE[1]-58)})}}
 DW.solF=(o=>()=>[...(o?o():[]),...(vbBusOk()?[]:[[VBBUS[0]-36,VBBUS[1]-10,VBBUS[0]+40,VBBUS[1]]]),...(vbBahnOk()?[]:[[VBTREE[0]-70,VBTREE[1]-24,VBTREE[0]+74,VBTREE[1]-4]])])(DW.solF);
 wPerson(DW,'ole',{n:'Busfahrer Ole',sub:'Linie 7',x:VBBUS[0]+56,y:VBBUS[1]+6,dir:'l',lk:{hair:'#6a4a2a',skin:'#e8b890',shirt:'#2a4a70',pants:'#3a3a40'},when:()=>!vbBusOk()&&!isNight(),
  lines:['Keilriemen gerissen. Mitten auf der Dorfstraße.','Ohne Bus kommt hier keiner zum Strand.','Zwanzig Jahre fahr ich die Linie 7. Sowas ist mir noch nie passiert.'],
  b:()=>{const v=VB();if(v.bus===0)return[['Was ist passiert?',()=>{v.bus=1;vbSet();return'Ole wischt sich die Hände an der Hose ab: „Keilriemen gerissen. Ohne den fahr ich keinen Meter zum Strand. Frag mal Anke vom Hof Sommerfeld unten an den Feldern. Die hat für ihren Traktor immer einen übrig.“'}]];
   if(v.bus===1)return[['Ich frag Anke',()=>'Ole: „Danke dir! Ich warte hier. Wo soll ich auch hin.“']];
   if(v.bus===2)return[['Keilriemen einbauen',()=>{v.bus=3;vbSet();return vbDone('Ihr spannt Ankes Keilriemen zusammen ein. Der Motor springt an, Ole hupt zweimal. Die Linie 7 fährt wieder zum Strand! +20 Taler, +5 Herzen.',20,5)}]];return[]}});
 wPerson(DW,'doris',{n:'Bahnarbeiterin Doris',sub:'Strecke zur Stadt',x:VBTREE[0]+4,y:VBTREE[1]-34,lk:{hair:'#c8742c',skin:'#f0c8a0',shirt:'#e8833a',pants:'#2a3a5a',fem:1},when:()=>!vbBahnOk()&&!isNight(),
  lines:['Der Sturm hat die alte Linde einfach umgeworfen.','Solange die hier liegt, fährt nichts zur Stadt.','Mit meiner kleinen Säge sitze ich hier bis Ostern.'],
  b:()=>{const v=VB();if(v.bahn===0)return[['Kann ich helfen?',()=>{v.bahn=1;vbSet();return'Doris stützt sich auf ihre Schaufel: „Gern! Aber für den Stamm brauchen wir eine richtig große Zugsäge. Müller Henrik oben an der Windmühle hat eine.“'}]];
   if(v.bahn===1)return[['Ich hol die Säge',()=>'Doris: „Super. Ich halte so lange die Stellung.“']];
   if(v.bahn===2)return[['Die Linde zersägen',()=>{v.bahn=3;vbSet();return vbDone('Hin und her, hin und her. Nach einer Stunde ist die Linde zersägt und von den Gleisen gerollt. Doris klatscht. Die Strecke zur Stadt ist frei! +25 Taler, +5 Herzen.',25,5)}]];return[]}});
}
/* Anke gibt den Keilriemen, Henrik die Säge */
vbAdd('anke',()=>VB().bus===1&&!vbBusOk()?[['Nach einem Keilriemen fragen',()=>{if(VB().bus!==1)return'';VB().bus=2;vbSet();return'Anke kramt in der Scheune: „Hier, vom alten Traktor. Der hält noch ewig. Grüß Ole von mir!“ Bring ihn zu Ole auf der Dorfstraße.'}]]:[]);
vbAdd('henrik',()=>VB().bahn===1&&!vbBahnOk()?[['Nach der großen Säge fragen',()=>{if(VB().bahn!==1)return'';if(!wOnce('vbsack'))return'Henrik: „Erst die Säcke, dann die Säge. Komm morgen wieder.“';VB().bahn=2;vbSet();return'Henrik: „Hilf mir erst, die Mehlsäcke hochzutragen.“ Zwölf Säcke später drückt er dir eine riesige Zugsäge in die Hand. Bring sie zu Doris an die Gleise.'}]]:[]);
/* ---------- Lindenbahn ---------- */
const LBP=[['rad','Kettenrad','Pit vom Radwerk in der Stadt'],['lampe','Signallampe','Hafenmeister Jansen am Strand'],['kohle','Kohle','40 Taler, direkt hier am Haltepunkt']];
{const w=WPLC.bahn;if(w){w.t=()=>{const l=VB().lb;if(l.done)return'Die Lindenbahn ist wieder in Betrieb! Die kleine grüne Lok dampft, Opa Kalle winkt aus dem Führerstand. Von hier fährst du zum Strand und in die Stadt.';
 if(!l.st)return'Ein kleines grünes Wartehäuschen, ein Fahrplan von 1998 und Moos zwischen den Schienen. Hinter dem Häuschen steht unter einer Plane eine kleine Dampflok. Auf dem Schild: „Lindenbahn“.';
 return'Opa Kalle hat die Plane von der Lok gezogen. Es fehlt noch: '+LBP.filter(p=>!l[p[0]]).map(p=>p[1]+' ('+p[2]+')').join(', ')+'.'};
 w.b=()=>{const l=VB().lb;if(l.done)return[['Mit der Lindenbahn fahren',()=>{closeD();openD('lbahn');return''}]];if(!l.st)return[];
  const out=[];if(!l.kohle)out.push(['Kohle kaufen (40 Taler)',()=>{if(G.taler<40)return'Dafür reicht dein Geld nicht.';G.taler-=40;l.kohle=1;save();hud();return vbLbCheck('Ein Kohlenhändler kippt zwei Säcke in den Tender.')},G.taler>=40]);
  if(l.rad&&l.lampe&&l.kohle)out.push(['Die Lok anheizen',()=>vbLbCheck('')]);return out}}}
function vbLbCheck(m){const l=VB().lb;if(l.rad&&l.lampe&&l.kohle&&!l.done){if(!vbBahnOk()){save();return(m?m+' ':'')+'Kalle: „Alles da! Aber solange die Linde auf den Gleisen liegt, kommen wir nicht raus.“'}l.done=1;LBT=performance.now();return vbDone((m?m+' ':'')+'Opa Kalle heizt an. Es zischt, es pfeift, und dann rollt die Lindenbahn zum ersten Mal seit Jahren aus dem Haltepunkt. Kalle hat Tränen in den Augen. Die Lindenbahn fährt jetzt zum Strand und in die Stadt! +50 Taler, +10 Herzen.',50,10)}save();return m}
vbAdd('kalle',()=>{const l=VB().lb;if(l.st)return[];return[['Nach der Lindenbahn fragen',()=>{l.st=1;save();return'Kalle wird ganz still. „Die Lindenbahn… Vierzig Jahre bin ich die gefahren. Die Lok steht noch am Haltepunkt. Es fehlen nur ein Kettenrad, die Signallampe und Kohle. Wenn du mir hilfst, fahren wir wieder.“ Schau dir den Haltepunkt an der Bahnlinie an.'}]]});
vbAdd('pit',()=>{const l=VB().lb;if(!l.st||l.rad)return[];return[['Nach einem Kettenrad fragen',()=>{l.rad=1;save();return vbLbCheck('Pit wühlt in einer Kiste: „Ein Kettenrad für eine Dampflok? Wahnsinn. Hier, das passt. Grüß den alten Lokführer!“')}]]});
vbAdd('jansen',()=>{const l=VB().lb;if(!l.st||l.lampe)return[];return[['Nach der Signallampe fragen',()=>{l.lampe=1;save();return vbLbCheck('Jansen holt eine alte rote Laterne vom Dachboden: „Die hing früher am Bahnhof. Ich hab sie aufgehoben, falls die Bahn mal wieder fährt.“')}]]});
/* Fahrt mit der Lindenbahn */
let LBT=0,LBR=null;
DLG.lbahn=()=>`<h2>Lindenbahn</h2><p class="mut">Die kleine Dampflok schnauft. Opa Kalle ruft: „Alles einsteigen!“</p><div class="alist">${LORD.filter(k=>k!=='dorf'&&k!==G.loc).map(k=>{const o=locM(k);return`<div class="arow"><span><b>${esc(LNAME[k])}</b><br><span class="mut">${o.un?esc(o.thn||LOCD[k].t):'Noch gesperrt. Schließe erst die Ziele im vorigen Tierheim ab.'}</span></span>${o.un?`<button class="px grn" data-a="lbgo" data-v="${k}">Einsteigen</button>`:''}</div>`}).join('')}</div>`;
H.lbgo=k=>{if(!locM(k).un||LBR)return;closeD();LBR={k,t:performance.now()};LBT=performance.now();busy=1;setTimeout(()=>{busy=0;LBR=null;travel(k)},3200)};
/* Zug fährt im Dorf über die Gleise: nach Freischaltung alle 40 Sekunden, bei eigener Fahrt sofort */
if(typeof DW!=='undefined'){const _a=DW.anim;DW.anim=(list,now)=>{_a&&_a(list,now);if(!vbLbOk())return;
 let t=LBR?(now-LBR.t)/3200:((now/1000)%40)/12;if(t>1)return;
 const x0=LBR?(t<.4?1700-t/.4*1390:t<.6?310:310-(t-.6)/.4*700):1700-t*2000,y=RAIL+4;
 const cars=[['lok','#2f5a3a'],['w','#8a2a2a'],['w','#8a2a2a']];
 cars.forEach(([k,c],i)=>{const a=x0+i*46;if(a<-60||a>1660)return;list.push({y:y+1,f:()=>{Rr(X,'rgba(0,0,0,.25)',a+2,y-2,42,5);
  if(k==='lok'){Rr(X,'#1e1e24',a,y-22,42,20);Rr(X,c,a+1,y-21,26,18);Rr(X,'#1e1e24',a+4,y-30,6,9);Rr(X,'#3a3a40',a+27,y-28,14,26);Rr(X,'#bfe0f0',a+30,y-25,8,6);Rr(X,'#c8a040',a+1,y-12,26,2);dot(X,'#ffe08a',a,y-16,2,3);
   for(let s=0;s<4;s++){const tt=((now/600)+s/4)%1;E(X,`rgba(230,230,230,${.6*(1-tt)})`,a+7+tt*30,y-34-tt*20,3+tt*6,2+tt*4)}}
  else{Rr(X,'#1e1e24',a,y-20,42,18);Rr(X,c,a+1,y-19,40,16);Rr(X,'#f4f0e6',a+1,y-19,40,2);for(let w=0;w<3;w++)Rr(X,'#bfe0f0',a+4+w*13,y-15,9,6)}
  for(const wx of[a+8,a+32]){E(X,'#1e1e24',wx,y-1,4,3);E(X,'#8a8a92',wx,y-1,2,1.5)}}})})}}
/* Haltepunkt-Schild bekommt Licht, wenn die Bahn fährt; Entdeckerbuch-Eintrag */
const vbCss=document.createElement('style');vbCss.textContent='';document.head.appendChild(vbCss);
/* Spielstand-Reparatur: Tiere mit unbekanntem Fell bekommen ein gültiges (verhindert Abstürze beim Zeichnen) */
function vbFix(){try{(G.an||[]).forEach(a=>{const C=COATS[a.sp];if(C&&!C[a.c])a.c=Object.keys(C)[0]})}catch(e){}}
setInterval(vbFix,1500);
