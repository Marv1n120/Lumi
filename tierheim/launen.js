/* ===== Persönlichkeiten und Tageslaunen =====
   Jede Figur hat einen Charakter und jeden Tag eine eigene Laune (mit Grund, passend zum Wetter und zur Freundschaft).
   Schlecht gelaunte Leute sind kurz angebunden; man kann zuhören oder aufheitern, was wirkt, hängt vom Charakter ab. */
const LAUNE={strahlend:{n:'strahlend',v:2},gut:{n:'gut gelaunt',v:1},normal:{n:'ausgeglichen',v:0},muede:{n:'müde',v:-1},gereizt:{n:'gereizt',v:-1},traurig:{n:'bedrückt',v:-1}};
const LORDER=['strahlend','gut','normal','muede','gereizt','traurig'];
/* t: Charakter, w: Gewichte der Launen, sw/rw: mag Sonne/Regen, c: was hilft (hoeren | witz), q: Sätze je Laune, ok/no: Reaktion aufs Aufmuntern */
const PERS={
 brandt:{t:'Alter Brummbär mit weichem Kern. Redet wenig, merkt sich alles.',w:[1,3,4,3,3,1],sw:1,c:'hoeren',
  q:{strahlend:['Die Meisen sind heute zum ersten Mal ans Küchenfenster gekommen. Alle vier.'],gut:['Heute tun die Knie mal nicht weh. Das muss man feiern.'],muede:['Schlecht geschlafen. Der Wind hat am Fensterladen gerüttelt.'],gereizt:['Irgendwer hat schon wieder sein Fahrrad vor meine Pforte gestellt. Jedes Mal!','Die Zeitung kam nass an. Wieder.'],traurig:['Heute wäre unser Hochzeitstag gewesen. Fünfzig Jahre.']},
  ok:'Er schweigt eine Weile, dann nickt er. „Danke, dass du einfach da bist.“',no:'„Witze? Lass mal, Kind.“'},
 mia:{t:'Wirbelwind. Liebt Igel, Glitzer und laute Lieder.',w:[4,4,2,1,1,1],sw:1,c:'witz',
  q:{strahlend:['Ich hab heute einen Igel gesehen! Einen echten! Er hat geschnauft!'],gut:['Wir haben in der Schule Kekse gebacken. Willst du einen? Oh, ich hab alle gegessen.'],muede:['Ich durfte gestern bis neun aufbleiben. Jetzt bin ich soooo müde.'],gereizt:['Tobi hat meinen Stift kaputt gemacht. Den Glitzerstift!'],traurig:['Meine Freundin Lea zieht weg. Ganz weit. Nach Bayern.']},
  ok:'Du erzählst den Witz mit dem Pinguin im Kühlschrank. Mia kichert, bis sie Schluckauf bekommt.',no:'„Ich will nicht reden. Ich will lachen!“'},
 petersen:{t:'Feine Dame, neugierig, kennt jedes Gerücht im Dorf. Backt aus Prinzip zu viel.',w:[2,4,3,2,2,1],sw:0,c:'hoeren',
  q:{strahlend:['Stell dir vor, mein Enkel kommt am Wochenende! Ich backe drei Kuchen. Mindestens.'],gut:['Hast du schon gehört? Herr Nolte hat eine neue Brille. Rot! In seinem Alter!'],muede:['Ich habe die halbe Nacht Kreuzworträtsel gemacht. Ein Wort fehlt mir noch.'],gereizt:['Der Regen hat meine Geranien plattgedrückt. Alle!','Niemand erzählt mir mehr etwas. Unerhört.'],traurig:['Mein alter Kater Moritz fehlt mir heute besonders.']},
  ok:'Sie erzählt dir alles über Moritz, eine halbe Stunde lang. Danach lächelt sie wieder.',no:'„Lustig ist das nicht, junger Mensch.“'},
 okafor:{t:'Ruhiger Ingenieur, repariert alles, liebt Pläne und Jazz.',w:[2,4,4,2,1,1],c:'witz',
  q:{strahlend:['Die alte Pumpe im Keller läuft wieder. Mit einem Teil aus einer Kaffeemaschine!'],gut:['Heute Abend läuft Jazz im Radio. Ich freu mich den ganzen Tag drauf.'],muede:['Ich habe bis drei Uhr an einem Zahnrad gefeilt. Es passt immer noch nicht.'],gereizt:['Mein Werkzeugkoffer ist weg. Ich weiß genau, dass er hier stand.'],traurig:['Meine Schwester in Lagos hat Geburtstag, und ich bin nicht da.']},
  ok:'Du erzählst ihm von der Schraube, die zu locker war. Er lacht laut. „Gut, gut. Der war schlecht. Aber gut.“',no:'„Ich will gerade nicht drüber reden.“'},
 tobi:{t:'Will Fußballprofi werden. Ehrgeizig, schnell beleidigt, schnell wieder gut.',w:[3,4,2,1,2,1],sw:1,c:'witz',
  q:{strahlend:['Ich hab heute drei Tore geschossen! Drei! Ben nur eins.'],gut:['Morgen ist Training. Ich zähl schon die Stunden.'],muede:['Wir hatten Sport UND Schwimmen. Meine Beine sind Pudding.'],gereizt:['Ben sagt, mein Schuss war Glück. War er NICHT.'],traurig:['Ich wurde im Spiel ausgewechselt. Nach fünf Minuten.']},
  ok:'Du machst einen Fallrückzieher nach und landest im Gras. Tobi lacht sich kaputt.',no:'„Zuhören? Ich will nicht reden, ich will spielen.“'},
 lena:{t:'Fotografin, verträumt, sieht in allem ein Motiv. Vergisst ständig ihre Jacke.',w:[3,3,3,2,1,2],sw:1,c:'hoeren',
  q:{strahlend:['Das Licht heute! Ich habe schon zweihundert Fotos gemacht.'],gut:['Ich hab ein neues Objektiv. Gebraucht, aber es ist perfekt.'],muede:['Ich war um fünf Uhr wach für den Sonnenaufgang. Er kam nicht. Wolken.'],gereizt:['Die Speicherkarte ist voll. Und ich hab keine zweite.'],traurig:['Eine Zeitung hat meine Bilder abgelehnt. Schon wieder.']},
  ok:'Du schaust dir ihre Bilder an, alle. Sie strahlt. „Du siehst wirklich hin. Das machen nicht viele.“',no:'„Lustig. Ja. Ha.“'},
 rosi:{t:'Laute Marktfrau mit großem Herz. Feilscht aus Spaß, verschenkt heimlich Äpfel.',w:[3,4,2,2,2,0],c:'witz',
  q:{strahlend:['Heute geht alles weg wie warme Semmeln! Na, wie frische Äpfel.'],gut:['Na, mein Schatz? Heute ein Apfel extra, weil ich dich mag.'],muede:['Um vier aufgestanden, um fünf am Stand. Frag nicht.'],gereizt:['Die Möhren sind krumm, sagt einer. KRUMM! Das ist Natur!'],traurig:[]},
  ok:'Du feilschst zum Spaß mit ihr um einen Apfel. Sie lacht so laut, dass die Tauben auffliegen.',no:'„Ach, hör auf, mich zu bemitleiden. Mir geht’s prima. Fast.“'},
 lange:{t:'Pfarrerin, warmherzig, trockener Humor, spielt heimlich Schlagzeug.',w:[2,5,4,2,1,1],c:'hoeren',
  q:{strahlend:['Der Chor hat heute zum ersten Mal richtig getroffen. Alle Töne. Ein Wunder.'],gut:['Ich habe gestern Schlagzeug geübt. Sag es keinem.'],muede:['Drei Taufen, eine Beerdigung, ein Gemeindefest. In einer Woche.'],gereizt:['Jemand hat Kaugummi unter die Kirchenbank geklebt. In einer Kirche!'],traurig:['Heute war die Beerdigung von Frau Albers. Sie hat immer in der ersten Reihe gesessen.']},
  ok:'Ihr sitzt eine Weile still nebeneinander. „Danke. Manchmal muss auch ich zuhören lassen.“',no:'„Ein Witz? Den hab ich schon in der Predigt verwendet.“'},
 ahrens:{t:'Tierarzt, pragmatisch, wortkarg, nennt alle Tiere „Patient“.',w:[1,3,5,3,2,1],c:'hoeren',
  q:{strahlend:['Der Dackel von gestern ist wieder auf den Beinen. Alle vier.'],gut:['Heute nur Impfungen. Ein guter Tag.'],muede:['Nachtdienst. Eine Kuh mit Bauchweh. Fragen Sie nicht.'],gereizt:['Jemand hat seinen Hund mit Schokolade gefüttert. Schon wieder.'],traurig:['Ich musste heute einen alten Patienten gehen lassen.']},
  ok:'Er erzählt kurz, du hörst zu. „Danke. Das gehört eben auch dazu.“',no:'„Sehr witzig. Der Nächste, bitte.“'},
 nolte:{t:'Pfotenladen-Besitzer, Sammler von Quietscheentchen, liebt Wortspiele.',w:[3,4,3,1,1,1],c:'witz',
  q:{strahlend:['Ich hab ein Quietscheentchen aus Finnland bekommen! Mit Mütze!'],gut:['Was macht ein Hund im Kino? Er schaut einen Pfotofilm. Hehe.'],muede:['Inventur. Ich habe 412 Leckerli-Tüten gezählt. Zweimal.'],gereizt:['Die Lieferung ist schon wieder zu spät. Ich bin auf hundertachtzig.'],traurig:['Mein Lieblingsentchen hat ein Loch. Es quietscht nicht mehr.']},
  ok:'Du erzählst ein Wortspiel über Katzen. Er quietscht vor Lachen, lauter als jede Ente.',no:'„Zuhören ist gut. Aber Lachen ist besser.“'},
 emma:{t:'Bäckerin, Frühaufsteherin, perfektionistisch, singt beim Kneten.',w:[3,4,3,3,1,0],c:'hoeren',
  q:{strahlend:['Die Zimtschnecken heute! Die besten, die ich je gebacken habe.'],gut:['Ich hab ein neues Rezept ausprobiert. Mit Kardamom.'],muede:['Seit drei Uhr auf den Beinen. Wie jeden Tag. Aber heute merke ich es.'],gereizt:['Der Ofen heizt nicht richtig. Alles zu blass!'],traurig:[]},
  ok:'Du hörst zu, wie sie vom Ofen erzählt. Sie lacht. „Ach, morgen klappt es wieder.“',no:'„Ich hab keine Zeit für Witze, der Teig geht!“'},
 jonas:{t:'Gärtner, ruhig, spricht mit seinen Pflanzen. Hasst Schnecken.',w:[2,4,4,2,1,1],rw:1,c:'witz',
  q:{strahlend:['Die Sonnenblumen sind über zwei Meter! Ich hab nachgemessen. Zweimal.'],gut:['Regen ist gut. Die Pflanzen sagen Danke.'],muede:['Ich hab die ganze Nacht Schnecken abgesammelt. Mit Taschenlampe.'],gereizt:['Die Schnecken. Schon wieder. Ich sag nichts mehr.'],traurig:['Der Frost hat meine Rosen erwischt.']},
  ok:'Du fragst, ob er mit den Schnecken auch redet. Er grinst. „Nur Strenges.“',no:'„Reden hilft da nicht. Schneckenkorn auch nicht.“'},
 /* Küste */
 hinnerk:{t:'Fischer, wortkarg, mag Sturm lieber als Sonne. Sagt „Moin“ zu jeder Tageszeit.',w:[1,2,4,2,3,1],rw:1,c:'hoeren',
  q:{strahlend:['Moin. Volle Netze heute. Und kein Müll drin. Das ist selten.'],gut:['Moin. Gutes Wetter. Zu gut. Aber gut.'],muede:['Um drei raus. Um drei. Moin.'],gereizt:['Wieder Plastik im Netz. Mehr Plastik als Fisch.','Die Touristen füttern die Möwen mit Pommes. Und dann wundern sie sich.'],traurig:['Mein Vater ist mit diesem Kutter rausgefahren. Vierzig Jahre. Heute vor zehn Jahren war seine letzte Fahrt.']},
  ok:'Ihr schaut eine Weile zusammen aufs Wasser. Er brummt. „Bist ’ne Gute.“',no:'„Witze. Hm.“ Er dreht sich zum Netz.'},
 lotte:{t:'Rettungsschwimmerin, sportlich, laut, lacht über alles. Kann nicht stillsitzen.',w:[4,4,2,1,2,0],sw:1,c:'witz',
  q:{strahlend:['Ich bin heute schon zweimal zur Boje und zurück! Vor dem Frühstück!'],gut:['Herrliches Wasser heute! Komm doch mit rein!'],muede:['Nachtschwimmen mit dem Verein. War die Idee von mir. Blöde Idee.'],gereizt:['Jemand ist bei roter Flagge rein. Bei ROTER Flagge!'],traurig:[]},
  ok:'Du machst einen Witz über Quallen. Lotte lacht so, dass sie fast vom Turm fällt.',no:'„Zuhören? Ich will lieber was machen!“'},
 janssen:{t:'Leuchtturmwärterin, verträumt, erzählt Seemannsgarn. Spricht mit dem Leuchtturm.',w:[2,4,3,2,1,2],c:'hoeren',
  q:{strahlend:['Heute Nacht hat ein Schiff mit dem Horn gegrüßt. Dreimal. Das macht man nur bei Freunden.'],gut:['Der Turm und ich hatten eine ruhige Nacht. Er knarzt, ich strick.'],muede:['Nebel. Die ganze Nacht Wache am Horn.'],gereizt:['Die Möwen haben wieder das Geländer vollgemacht. Alles.'],traurig:['Kapitän Brodersen fehlt mir. Er hat mir jedes Jahr eine Muschel mitgebracht.']},
  ok:'Sie erzählt dir von Brodersen und seiner Muschelsammlung. Am Ende lacht sie. „So ein Sturkopf war das.“',no:'„Ach, Kindchen. Heute ist mir nicht nach Spaß.“'},
 okko:{t:'Kioskbesitzer, Plaudertasche, weiß alles über alle. Optimist bis zur Schmerzgrenze.',w:[4,4,2,1,1,0],c:'witz',
  q:{strahlend:['Rekord! Zweihundert Fischbrötchen bis Mittag! Ich glaub, ich mach ’ne zweite Theke auf!'],gut:['Moin moin! Hast du schon gehört? Lotte hat einen Hai gesehen. Na gut, einen Hering.'],muede:['Ich hab bis Mitternacht Zwiebeln geschnitten. Die Augen tränen noch.'],gereizt:['Eine Möwe hat mir ein ganzes Fischbrötchen aus der Hand geklaut! Aus der HAND!'],traurig:[]},
  ok:'Du erzählst ihm von der Möwe mit der Sonnenbrille. Er lacht und schenkt dir eine Gurke.',no:'„Ach was, mir geht’s gut! Fast immer!“'},
 finn:{t:'Acht Jahre alt, Muschelforscher, will Meeresbiologe werden. Fragt ununterbrochen.',w:[4,4,2,1,1,1],sw:1,c:'witz',
  q:{strahlend:['Ich hab einen Seestern gesehen! Wusstest du, dass die ihren Magen rausstülpen können?'],gut:['Weißt du, wie alt Muscheln werden? Manche über hundert Jahre!'],muede:['Ich musste so früh aufstehen. Die Flut wartet ja nicht.'],gereizt:['Ein großer Junge hat meine Sandburg kaputtgetreten. Mit Absicht!'],traurig:['Meine Lieblingsmuschel ist ins Meer gefallen.']},
  ok:'Du tust so, als wärst du eine Krabbe, und läufst seitwärts. Finn lacht und macht mit.',no:'„Ich will nicht reden. Ich bin sauer.“'},
 /* Stadt */
 kowalski:{t:'Taubenvater, misstrauisch gegenüber Fremden, liebevoll zu Vögeln. Hat für jede Taube einen Namen.',w:[1,3,3,2,3,2],c:'hoeren',
  q:{strahlend:['Gertrud hat Junge! Zwei Stück! Haben Sie das gesehen?'],gut:['Heute haben mir die Leute keine bösen Blicke zugeworfen. Ein guter Tag.'],muede:['Ich war die halbe Nacht wach. Ein Marder am Schlag.'],gereizt:['Wieder einer mit „Ratten der Lüfte“. Die sollen mal einen Tag Taube sein.'],traurig:['Otto ist nicht zurückgekommen. Seit drei Tagen.']},
  ok:'Du hörst dir die Namen aller Tauben an. Alle zweiundvierzig. Er lächelt zum ersten Mal.',no:'„Lachen Sie mich etwa aus?“'},
 aylin:{t:'Café-Besitzerin, energisch, herzlich, immer drei Sachen gleichzeitig. Kann nicht Nein sagen.',w:[3,4,2,2,2,1],c:'witz',
  q:{strahlend:['Der Laden war heute voll! Bis auf den letzten Stuhl!'],gut:['Probier mal den neuen Kuchen. Pistazie! Nein, nimm zwei.'],muede:['Die Espressomaschine und ich haben beide die Nacht durchgemacht.'],gereizt:['Der Lieferant hat Hafermilch vergessen. Wieder. Ich kann das nicht mehr.'],traurig:['Mein Vater hat das Café vor zwanzig Jahren eröffnet. Heute ist sein Todestag.']},
  ok:'Du erzählst, wie dein Hund einmal den Kuchen vom Tisch geklaut hat. Aylin lacht Tränen.',no:'„Lieb gemeint, aber ich hab gerade keine Zeit für Gefühle.“'},
 jules:{t:'Straßenmusiker, entspannt, immer pleite, immer optimistisch. Glaubt an das Gute im Menschen.',w:[3,4,3,2,0,1],sw:1,c:'hoeren',
  q:{strahlend:['Ein Kind hat heute zu meinem Lied getanzt. Mehr Gage brauch ich nicht.'],gut:['Die Akustik am Brunnen ist heute perfekt. Hörst du?'],muede:['Gestern bis Mitternacht gespielt. Für drei Leute. Aber die waren toll.'],gereizt:[],traurig:['Eine Saite ist gerissen. Die letzte, die ich hatte.']},
  ok:'Du hörst ihm einfach zu, ein ganzes Lied lang. Danach spielt er noch eins. „Für dich.“',no:'„Danke. Aber ich bin eher so der stille Typ heute.“'},
 ronja:{t:'Vierzehn, Skaterin, frech, superschlau, sprayt Tiere an Wände. Mag keine Erwachsenen. Außer dir, vielleicht.',w:[2,3,3,2,3,1],c:'witz',
  q:{strahlend:['Ich hab den Kickflip geschafft! Sauber gelandet!'],gut:['Na? Hast du schon meine Tauben am Bahnhof gesehen? Hab ich gesprayt. Legal.'],muede:['Mathe-Klausur. Bis zwei gelernt. Frag nicht.'],gereizt:['Der Hausmeister hat mein Bild übermalt. In GRAU. Grau!','Erwachsene. Einfach nur Erwachsene.'],traurig:['Mein Board ist gebrochen. Hab zwei Jahre drauf gespart.']},
  ok:'Du versuchst einen Trick auf ihrem Board und fällst fast. Ronja lacht. „Okay, du bist cool. Ein bisschen.“',no:'„Zuhören? Bist du jetzt meine Schulpsychologin?“'}
};
function lauDay(){try{return(G.clk?Math.floor(G.clk.m/1440):0)+'|'+dayK()}catch(e){return dayK()}}
function launeOf(p){const P=PERS[p];if(!P)return'normal';G.lau=G.lau||{};const o=G.lau[p];if(o&&o.d===lauDay()&&o.m)return o.m;
 const r=rng(hsh('lau'+p+lauDay()));const w=P.w.slice();LORDER.forEach((k,i)=>{if(!(P.q[k]||[]).length&&k!=='normal')w[i]=0});
 let wx='sonne';try{wx=wxNow()}catch(e){}const wet=wx==='regen'||wx==='gewitter'||wx==='schnee';
 if(P.sw&&!wet){w[0]+=2;w[1]+=1}if(P.sw&&wet){w[3]+=1;w[4]+=1}if(P.rw&&wet){w[1]+=2}
 let f=null;try{f=frGet(p)}catch(e){}if(f&&f.m>=1){w[0]+=1;w[1]+=1}if(f&&f.m<=-1){w[4]+=1}
 const tot=w.reduce((a,b)=>a+b,0);let x=r()*tot,m='normal';for(let i=0;i<6;i++){x-=w[i];if(x<0){m=LORDER[i];break}}
 return m}
function launeQ(p){const P=PERS[p],m=launeOf(p),L=P&&P.q[m];if(!L||!L.length)return'';const r=rng(hsh('lq'+p+lauDay()));return L[Math.floor(r()*L.length)]}
const lauBad=p=>LAUNE[launeOf(p)].v<0;
const lauCheered=p=>{const o=G.lau&&G.lau[p];return!!(o&&o.d===lauDay()&&o.c)};
function moodPart(p){const P=PERS[p];if(!P)return'';const m=launeOf(p),q=launeQ(p),ch=lauCheered(p),bad=LAUNE[m].v<0;
 return`<div class="lau"><div class="lauh"><span class="lauic lau-${m}"></span><b>Heute ${LAUNE[m].n}</b>${ch?' <span class="mut">(aufgemuntert)</span>':''}</div>${q?`<p class="lauq">„${esc(q)}“</p>`:''}<p class="mut laut">${esc(P.t)}</p>${bad&&!ch?`<div class="btns"><button class="px" data-a="lauc" data-v="${p}|hoeren">Zuhören</button><button class="px" data-a="lauc" data-v="${p}|witz">Aufheitern</button></div>`:''}${D&&D.lmsg?`<p class="msg">${esc(D.lmsg)}</p>`:''}</div>`}
H.lauc=v=>{const[p,how]=v.split('|'),P=PERS[p];if(!P||lauCheered(p))return;G.lau=G.lau||{};const good=how===P.c;
 if(good){G.lau[p]={d:lauDay(),m:'gut',c:1};try{frAdd(p,5,1)}catch(e){}G.herz+=2;D.lmsg=P.ok+' +2 Herzen.'}
 else{G.lau[p]={d:lauDay(),m:launeOf(p),c:1};try{frAdd(p,1,0)}catch(e){}D.lmsg=P.no+' Vielleicht hätte es andersherum besser geklappt.'}
 save();hud();renderD()};
{const st=document.createElement('style');st.textContent=`.lau{border-top:2px solid rgba(0,0,0,.12);margin-top:8px;padding-top:6px}.lauh{display:flex;align-items:center;gap:6px;font-size:14px}.lauq{margin:4px 0;font-style:italic}.laut{font-size:12px;margin:2px 0 4px}
.lauic{width:14px;height:14px;display:inline-block;image-rendering:pixelated;border-radius:2px}.lau-strahlend{background:#f2c94c;box-shadow:0 0 0 2px #f6dc8a}.lau-gut{background:#8fd07a}.lau-normal{background:#c8b898}.lau-muede{background:#9aa6c0}.lau-gereizt{background:#e07a5f}.lau-traurig{background:#6a86b0}`;document.head.appendChild(st)}
/* Anzeige in allen Gesprächen mit Freundschaftsteil */
{const _frP=frPart;frPart=function(p){return _frP(p)+moodPart(p)}}
{const _cl=closeD;closeD=function(){if(D)D.lmsg=null;return _cl.apply(this,arguments)}}
/* Plaudern hängt von der Laune ab */
const LBRUSH=['„Heute nicht, ja?“','„Hm. Ein andermal.“','„Ich bin gerade nicht so gesprächig.“'];
{const wrap=k=>{const _o=H[k];H[k]=p=>{if(PERS[p]&&lauBad(p)&&!lauCheered(p)){const f=frGet(p);if(f.t===dayK())return;f.t=dayK();frAdd(p,1,0);frSeen&&frSeen(p);save();if(D){D.frm=pick(LBRUSH)+' Vielleicht hilft Zuhören oder Aufheitern.';renderD()}return}
  _o(p);if(PERS[p]&&launeOf(p)==='strahlend'&&D){const r=rng(hsh('lg'+p+lauDay()))();if(r<.35){const t=5+Math.floor(r*30);G.taler+=t;hud();D.frm=(D.frm||'')+` Gut gelaunt steckt ${VN[p]?VN[p].n:'sie'} dir ${t} Taler für die Tiere zu.`;save();renderD()}}}};wrap('frtalk');wrap('frok')}
/* Laune über den Köpfen im Dorf */
function lauIcon(m,x,y,now){const b=Math.round(Math.sin(now/300)*1);y+=b;
 if(m==='strahlend'){E(X,'#f2c94c',x,y,3,3);for(let i=0;i<8;i++){const a=i*Math.PI/4+now/900;dot(X,'#f2c94c',Math.round(x+Math.cos(a)*5),Math.round(y+Math.sin(a)*5))}}
 else if(m==='gereizt'){Pg(X,'#2a1d15',[x-4,y-4,x+1,y-1,x-1,y,x+4,y+4,x,y+1,x+1,y]);Pg(X,'#e07a5f',[x-3,y-3,x+1,y-1,x-1,y,x+3,y+3,x,y+1,x+1,y])}
 else if(m==='traurig'){E(X,'#8a9ab0',x,y,5,3);E(X,'#a8b6c8',x-2,y-1,3,2);dot(X,'#5aa8d8',x-2,y+4);dot(X,'#5aa8d8',x+1,y+6)}
 else if(m==='muede'){X.fillStyle='#4a5a7a';X.font='7px monospace';X.fillText('z',x-3,y+2);X.fillText('z',x+1,y-2)}}
{const _ml=moreList;moreList=function(list){_ml(list);try{if(scene!=='ort'||(typeof nFest==='function'&&nFest()))return;const now=performance.now();
 Object.keys(PERS).forEach(p=>{if(!VN[p]||!npcHere(p,'ort'))return;const m=launeOf(p);if(m==='gut'||m==='normal')return;if(vqNeed(p))return;let pos=null;try{pos=resPos(p)}catch(e){}if(!pos)return;
  if(p==='tobi'&&typeof tobiFB==='function'&&tobiFB())pos=FBA;list.push({y:999,f:()=>lauIcon(m,pos[0]+8,pos[1]-34,now)})})}catch(e){}}}
