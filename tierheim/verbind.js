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
const VBTXT={
 bus0:'Der gelbe Bus der Linie 7 steht mit offener Motorklappe in der Haltebucht. Busfahrer Ole kratzt sich am Kopf: „Keilriemen gerissen. Ohne den fahr ich keinen Meter zum Strand.“',
 bus1:'Ole: „Frag mal Anke vom Hof Sommerfeld, unten an den Feldern. Die hat für ihren Traktor immer einen Keilriemen übrig.“',
 bus2:'Du hast Ankes alten Keilriemen dabei. Ole reibt sich die Hände.',
 bahn0:'Die Überlandlinie zur Stadt fährt nicht. Ein Zettel an der Haltestelle: „Sturmschaden! Eine Linde liegt am Waldrand quer über den Gleisen. Freiwillige mit Säge gesucht.“',
 bahn1:'Für einen ganzen Baum brauchst du eine richtig große Säge. Müller Henrik oben an der Windmühle hat eine.',
 bahn2:'Du hast Henriks Zugsäge dabei. Am Waldrand warten schon zwei Bahnarbeiter.'};
{const _d=DLG.bus;DLG.bus=()=>{let h=_d();const v=VB();const q=[];
 if(vbNeed('strand')){const s=v.bus;q.push(`<div class="vbq"><b>Linie 7 zum Strand</b><p>${esc(VBTXT['bus'+Math.min(s,2)])}</p>${s===0?'<button class="px grn" data-a="vbq" data-v="bus1">Ole helfen</button>':s===2?'<button class="px grn" data-a="vbq" data-v="bus3">Keilriemen einbauen</button>':''}</div>`)}
 if(vbNeed('stadt')){const s=v.bahn;q.push(`<div class="vbq"><b>Überlandlinie zur Stadt</b><p>${esc(VBTXT['bahn'+Math.min(s,2)])}</p>${s===0?'<button class="px grn" data-a="vbq" data-v="bahn1">Mithelfen</button>':s===2?'<button class="px grn" data-a="vbq" data-v="bahn3">Die Linde zersägen</button>':''}</div>`)}
 if(q.length)h=h.replace('<div class="alist">',q.join('')+'<div class="alist">');
 ['strand','stadt'].forEach(k=>{if(vbNeed(k))h=h.replace(`data-a="busgo" data-v="${k}"`,`data-a="busgo" data-v="${k}" disabled`)});
 return h}}
{const _g=H.busgo;H.busgo=k=>{if(vbNeed(k)){toast(k==='strand'?'Der Bus zum Strand ist noch kaputt.':'Die Strecke zur Stadt ist noch gesperrt.');return}_g(k)}}
H.vbq=v=>{const V=VB();let m='';
 if(v==='bus1'&&V.bus===0){V.bus=1;m='Ole: „Danke! Ich warte hier. Bring den Keilriemen einfach vorbei.“'}
 else if(v==='bus3'&&V.bus===2){V.bus=3;m=vbDone('Mit vereinten Kräften spannt ihr den Keilriemen. Der Motor springt an, Ole hupt zweimal. Die Linie 7 fährt wieder zum Strand! +20 Taler, +5 Herzen.',20,5)}
 else if(v==='bahn1'&&V.bahn===0){V.bahn=1;m='Du trägst dich auf der Liste ein. Jetzt brauchst du nur noch eine Säge.'}
 else if(v==='bahn3'&&V.bahn===2){V.bahn=3;m=vbDone('Hin und her, hin und her. Nach einer Stunde ist die Linde zersägt und von den Gleisen gerollt. Die Bahnarbeiter klatschen. Die Strecke zur Stadt ist frei! +25 Taler, +5 Herzen.',25,5)}
 save();if(D){D.kom=m;renderD()}if(m)toast(m.split('.')[0]+'.')};
{const _d=DLG.bus;DLG.bus=()=>{const h=_d();return D&&D.kom?h.replace('<div class="alist">',`<p class="msg">${esc(D.kom)}</p><div class="alist">`):h}}
/* Anke gibt den Keilriemen, Henrik die Säge */
vbAdd('anke',()=>VB().bus===1&&!vbBusOk()?[['Nach einem Keilriemen fragen',()=>{if(VB().bus!==1)return'';VB().bus=2;save();return'Anke kramt in der Scheune: „Hier, vom alten Traktor. Der hält noch ewig. Grüß Ole von mir!“ Du hast jetzt einen Keilriemen. Bring ihn zur Bushaltestelle am Tierheim.'}]]:[]);
vbAdd('henrik',()=>VB().bahn===1&&!vbBahnOk()?[['Nach der großen Säge fragen',()=>{if(VB().bahn!==1)return'';if(!wOnce('vbsack'))return'Henrik: „Erst die Säcke, dann die Säge. Komm morgen wieder.“';VB().bahn=2;save();return'Henrik: „Hilf mir erst, die Mehlsäcke hochzutragen.“ Zwölf Säcke später drückt er dir eine riesige Zugsäge in die Hand. Bring sie zur Bushaltestelle.'}]]:[]);
/* ---------- Lindenbahn ---------- */
const LBP=[['rad','Kettenrad','Pit vom Radwerk in der Stadt'],['lampe','Signallampe','Hafenmeister Jansen am Strand'],['kohle','Kohle','40 Taler, direkt hier am Haltepunkt']];
{const w=WPLC.bahn;if(w){w.t=()=>{const l=VB().lb;if(l.done)return'Die Lindenbahn ist wieder in Betrieb! Die kleine grüne Lok dampft, Opa Kalle winkt aus dem Führerstand. Von hier fährst du zum Strand und in die Stadt.';
 if(!l.st)return'Ein kleines grünes Wartehäuschen, ein Fahrplan von 1998 und Moos zwischen den Schienen. Hinter dem Häuschen steht unter einer Plane eine kleine Dampflok. Auf dem Schild: „Lindenbahn“.';
 return'Opa Kalle hat die Plane von der Lok gezogen. Es fehlt noch: '+LBP.filter(p=>!l[p[0]]).map(p=>p[1]+' ('+p[2]+')').join(', ')+'.'};
 w.b=()=>{const l=VB().lb;if(l.done)return[['Mit der Lindenbahn fahren',()=>{closeD();openD('lbahn');return''}]];if(!l.st)return[];
  const out=[];if(!l.kohle)out.push(['Kohle kaufen (40 Taler)',()=>{if(G.taler<40)return'Dafür reicht dein Geld nicht.';G.taler-=40;l.kohle=1;save();hud();return vbLbCheck('Ein Kohlenhändler kippt zwei Säcke in den Tender.')},G.taler>=40]);
  if(l.rad&&l.lampe&&l.kohle)out.push(['Die Lok anheizen',()=>vbLbCheck('')]);return out}}}
function vbLbCheck(m){const l=VB().lb;if(l.rad&&l.lampe&&l.kohle&&!l.done){l.done=1;LBT=performance.now();return vbDone((m?m+' ':'')+'Opa Kalle heizt an. Es zischt, es pfeift, und dann rollt die Lindenbahn zum ersten Mal seit Jahren aus dem Haltepunkt. Kalle hat Tränen in den Augen. Die Lindenbahn fährt jetzt zum Strand und in die Stadt! +50 Taler, +10 Herzen.',50,10)}save();return m}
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
const vbCss=document.createElement('style');vbCss.textContent='.vbq{border:1px solid rgba(0,0,0,.15);border-radius:8px;padding:8px 10px;margin:8px 0;background:rgba(242,201,76,.12)}.vbq p{margin:4px 0 8px}';document.head.appendChild(vbCss);
/* Spielstand-Reparatur: Tiere mit unbekanntem Fell bekommen ein gültiges (verhindert Abstürze beim Zeichnen) */
function vbFix(){try{(G.an||[]).forEach(a=>{const C=COATS[a.sp];if(C&&!C[a.c])a.c=Object.keys(C)[0]})}catch(e){}}
setInterval(vbFix,1500);
