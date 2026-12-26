/* ===== Rätsel: Rätsel des Tages (auf etwas im Spiel tippen) und Antons Rätselpfad mit Zahlenschloss ===== */
const RZM=(a,v)=>o=>o.a===a&&(v==null||o.v===v);
const RZT=[
 {id:'brunnen',sc:'ort',m:RZM('o9','ftn'),t:'Ich habe Wasser, aber nie Durst. Ich habe Münzen, aber kaufe nichts. Wer an mir steht, wünscht sich etwas.',h:['Ich stehe im Dorf.','Leute werfen Geld in mich hinein.','Der Brunnen auf dem Dorfplatz.']},
 {id:'kirche',sc:'ort',m:RZM('enter','kirche'),t:'Ich habe einen Turm, aber keine Ritter. Ich rufe jeden Sonntag, aber ich habe keinen Mund.',h:['Ich bin ein Gebäude im Dorf, ganz rechts.','Meine Glocke läutet.','Die Kirche. Tipp auf ihre Tür.']},
 {id:'markt',sc:'ort',m:RZM('o9','m0'),t:'Heute Äpfel, morgen Eier, übermorgen Honig. Ich bin jeden Tag anders und stehe trotzdem immer am selben Platz.',h:['Ich bin im Dorf unter freiem Himmel.','Rosi verkauft hier.','Der Wochenmarkt. Tipp auf Rosis Stand.']},
 {id:'brett',sc:'ort',m:RZM('o9','brd'),t:'Ich habe viele Zettel, aber ich lese nie. Wer Arbeit sucht, schaut mich an.',h:['Ich hänge im Dorf.','Die Nachbarn suchen hier Hilfe.','Die Nachbarschaftstafel links am Dorfplatz.']},
 {id:'bahn',sc:'hm0',m:RZM('hmx','0'),t:'Ich fahre immer im Kreis und komme nie an. Meine Schienen sind kürzer als dein Arm.',h:['Ich wohne in einem Haus im Dorf.','Herr Brandt spielt mit mir.','Die Modelleisenbahn im Haus Brandt.']},
 {id:'klavier',sc:'hm3',m:RZM('hmx','3'),t:'Ich habe viele Tasten, aber ich öffne keine einzige Tür.',h:['Ich stehe in einem Wohnhaus im Dorf.','Man spielt Musik auf mir.','Das Klavier im Haus Okafor.']},
 {id:'kerzen',sc:'kirche',m:RZM('kerzeK'),t:'Je länger ich lebe, desto kleiner werde ich. Ich weine Wachs.',h:['Ich bin in einem stillen Gebäude.','Man zündet mich an.','Die Kerzen in der Kirche, unten links.']},
 {id:'steg',sc:'wiese',m:RZM('angeln'),t:'Ich habe Bretter, aber bin kein Haus. Ich stehe im Wasser, aber mein Bauch bleibt trocken. Wer auf mir sitzt, braucht Geduld.',h:['Ich bin auf der Wiese.','Hier beißen Fische an.','Der Angelsteg am Teich auf der Wiese.']},
 {id:'scheune',sc:'wiese',m:RZM('enter','museum'),t:'Früher war ich voll Heu, heute bin ich voll Geschichten.',h:['Ich stehe auf der Wiese hinterm Tierheim.','Ich bin rot und alt.','Die alte Scheune mit dem Dorfmuseum.']},
 {id:'gbuch',sc:'museum',m:RZM('gbook'),t:'Ich habe Seiten, aber keine Geschichte. Nur Namen, und alle waren schon mal da.',h:['Ich liege im Museum.','Besucher schreiben in mich hinein.','Das Gästebuch im Museum.']},
 {id:'hsitz',sc:'wald',m:RZM('hsitz'),t:'Ich stehe auf vier Beinen im Wald und laufe nie. Wer auf mich klettert, sieht die Rehe zuerst.',h:['Ich bin im Wald.','Jäger und Förster sitzen auf mir.','Der Hochsitz im Wald, rechts unten.'],need:()=>wlS().wald},
 {id:'stein',sc:'wald',m:RZM('w3','stein'),t:'Wir stehen im Kreis und halten uns nie an den Händen. Wir sind älter als jedes Haus im Dorf.',h:['Wir sind im Wald.','Wir sind aus Stein.','Der Steinkreis ganz unten rechts im Wald.'],need:()=>wlS().wald},
 {id:'post',sc:'hof',m:RZM('mail'),t:'Ich bekomme jeden Tag Briefe und schreibe selbst keinen einzigen.',h:['Ich bin vor deinem Tierheim.','Rechnungen landen bei mir.','Der Briefkasten vorm Tierheim.']},
 {id:'kuchen',sc:'hof',m:RZM('kst'),t:'Ich rieche nach Zimt und mache Taler aus Mehl.',h:['Ich stehe vor deinem Tierheim.','Hier wird gebacken und verkauft.','Der Kuchenstand vorm Tierheim.']},
 {id:'laptop',sc:'buero',m:RZM('laptop'),t:'Ich klappe auf wie ein Buch, aber ich habe kein Papier.',h:['Ich bin in deinem Tierheim.','Ich stehe im Büro.','Der Laptop auf dem Schreibtisch im Büro.']},
 {id:'schrank',sc:'zim',m:RZM('wardrobe'),t:'Ich bin voller Kleider und ziehe nie etwas an.',h:['Ich bin in deinem Zimmer.','Ich habe zwei Türen.','Der Kleiderschrank in deinem Zimmer.']},
 {id:'malerei',sc:'hoehle',m:RZM('wl','mal'),t:'Ich bin ein Bild ohne Rahmen. Meine Leinwand ist kalt und uralt.',h:['Ich bin unter der Erde.','Jemand hat mich vor sehr langer Zeit an die Wand gemalt.','Die Höhlenmalerei in der Höhle.'],need:()=>wlS().lamp},
 {id:'ofen',sc:'huette',m:RZM('wl','ofen'),t:'Ich fresse Holz und werde nie satt. Wenn ich satt wäre, würde ich sterben.',h:['Ich wohne im Wald, aber drinnen.','Ich mache warm.','Der Ofen in der Försterhütte.'],need:()=>wlS().key}];
const RZS=()=>{if(!G.rz)G.rz={};const R=G.rz;if(!R.p)R.p={s:0,h:0,ht:0};return R};
function rzDay(){const R=RZS(),k=tKey();if(!R.d||R.d.k!==k){const L=RZT.filter(q=>!q.need||q.need()),last=(R.last||[]);const C=L.filter(q=>!last.includes(q.id));const r=rng(hsh('rz'+k)),q=(C.length?C:L)[Math.floor(r()*(C.length?C:L).length)];R.d={k,id:q.id,h:0,ht:0,ok:0};R.last=[...last,q.id].slice(-8)}return R.d}
const rzQ=id=>RZT.find(q=>q.id===id);
const RZWAIT=90000;
function rzHints(st,H){const now=Date.now(),n=st.h,can=n<H.length&&(n===0||now-st.ht>=RZWAIT),left=n<H.length&&!can?Math.ceil((RZWAIT-(now-st.ht))/1000):0;
 return`${H.slice(0,n).map((t,i)=>`<p class="msg">Hinweis ${i+1}: ${esc(t)}</p>`).join('')}${n<H.length?`<div class="btns"><button class="px alt sm" data-a="rzh" data-v="${st===RZS().p?'p':'d'}"${can?'':' disabled'}>${can?`Hinweis ${n+1} zeigen`:`Nächster Hinweis in ${left} s`}</button></div>`:''}`}
/* --- Antons Rätselpfad --- */
const RZP=[null,
 {sc:'ort',p:[97,246],r:15,sym:'Stern',t:'Ein Wächter aus Stein, der nie bellt und nie frisst. Er sitzt mitten im Dorf, seit Anton ein Junge war. Schau dorthin, wo er seinen Namen trägt.',h:['Gesucht ist eine Figur aus Stein im Dorf.','Sie zeigt ein Tier, das auch bei dir im Tierheim wohnt.','Das Hundedenkmal „Bello“ oben links am Dorfplatz. Tipp direkt auf den Sockel mit dem Namen.']},
 {sc:'wiese',p:[359,197],r:8,sym:'Eiche',t:'Wo Fische Geduld lehren und Bretter über Wasser liegen, ist ins letzte Brett etwas geschnitzt.',h:['Es ist auf der Wiese hinterm Tierheim.','Dort wird geangelt.','Der Holzsteg im Teich. Tipp auf das vordere Ende des Stegs.']},
 {sc:'wald',p:[146,452],r:14,sym:'Eule',t:'Wo Mauern stehen, die kein Dach mehr tragen, liegt ein Stein, der nicht dazugehört. Er ist rund, die anderen sind eckig.',h:['Es ist im Wald.','Dort stand früher ein Haus, heute sind nur noch Mauern übrig.','Die Ruine links im Wald. Der runde, bemooste Stein unten vor den Mauern.'],need:()=>wlS().wald},
 {sc:'huette',p:[262,112],r:14,sym:'Fuchs',t:'Wo Anton träumte, wenn der Wind ums Dach heulte, schau dorthin, wo sein Kopf lag.',h:['Es ist in Antons Försterhütte.','Es geht ums Schlafen.','Das Bett in der Hütte, oben am Kopfende.'],need:()=>wlS().key}];
const RZORD=['Eule','Fuchs','Eiche','Stern'];
function rzCode(){const R=RZS();if(!R.p.code){const r=Math.random;R.p.code=RZP.slice(1).map(()=>1+Math.floor(r()*9))}return R.p.code}
const rzSymD=sym=>rzCode()[RZP.findIndex(q=>q&&q.sym===sym)-1];
/* Startet, sobald Anton's Notizbuch gelesen ist */
setInterval(()=>{try{if(!G.pl||(G.intro!=null&&G.intro<3))return;const R=RZS();if(!R.p.s&&wlS().st>=1){R.p.s=1;R.p.ht=0;R.p.h=0;rzCode();
 letter({k:'letter',from:'Antons Notizbuch',sub:'Ein gefalteter Zettel',txt:'Zwischen den letzten Seiten von Antons Notizbuch steckt ein Zettel in krakeliger Schrift:\n\n„Wer das hier findet, hat Geduld. Ich habe etwas versteckt, das mir mehr bedeutet als Gold. Vier Zeichen führen dorthin. Das erste Rätsel:\n\n'+RZP[1].t+'“\n\nDie Rätsel findest du oben unter „Rätsel“.'});save();toast('Ein Zettel aus Antons Notizbuch: ein Rätsel!');rzBtn()}}catch(e){}},5000);
/* Versteckte Stellen sind unsichtbar, aber antippbar */
{const _obR=objs;objs=function(s){const O=_obR(s),R=RZS(),q=RZP[R.p.s];if(q&&R.p.s<5&&q.sc===s){const[x,y]=q.p;O.push({rc:[x-q.r,y-q.r,x+q.r,y+q.r],ap:nfree(s,x,y+14),lab:'',a:'rz',v:'p'})}return O}}
{const _acR=act;act=function(o){const R=RZS();if(o.a==='rz'){const q=RZP[R.p.s];if(!q)return;const d=rzCode()[R.p.s-1];R.p.f=(R.p.f||[]).concat(q.sym);R.p.s++;R.p.h=0;R.p.ht=0;G.ans+=2;save();hud();sfx&&sfx('coin');
  const nx=RZP[R.p.s];openD('rz','f:'+q.sym+':'+d+(nx?'':':end'));return}
 const d=rzDay();if(!d.ok&&o.v!=='rz'){const q=rzQ(d.id);if(q&&q.sc===scene&&q.m(o)){d.ok=1;const t=Math.max(10,40-d.h*10);G.taler+=t;G.ans+=2;save();hud();
  if(o.a==='enter'){toast(`Rätsel gelöst! +${t} Taler, +2 Ansehen.`);return _acR(o)}openD('rz','dok:'+t);return}}
 return _acR(o)}}
const sfx=typeof snd==='function'?(k=>{try{snd(k)}catch(e){}}):null;
/* Der runde Stein an der Ruine (nur sichtbar, solange er gesucht wird) */
{const _mlR=moreList;moreList=function(list){_mlR(list);const R=RZS();if(scene==='wald'&&R.p.s===3)list.push({y:457,f:()=>{E(X,'rgba(0,0,0,.3)',146,457,9,3);E(X,'#6f6f68',146,451,8,7);E(X,'#8d8d84',144,449,5,4);E(X,'#a8a89e',142,447,2,2);E(X,'#4f7a3a',145,445,6,2);Rr(X,'#3f6a2e',140,446,3,2);Rr(X,'#5f8a44',148,444,3,1);Rr(X,'#4a4a44',146,452,3,1);Rr(X,'#4a4a44',145,453,1,1)}})}}
/* Dialog */
DLG.rz=v=>{const R=RZS(),d=rzDay(),q=rzQ(d.id);v=v||'';
 if(v.startsWith('dok:'))return`<h2>Rätsel gelöst!</h2><p>Richtig: ${esc(q.h[2].replace(/\.$/,''))}.</p><p class="msg">+${v.slice(4)} Taler, +2 Ansehen</p><p class="mut">Morgen gibt es ein neues Rätsel.</p><div class="btns"><button class="px grn" data-a="dclose">Weiter</button></div>`;
 if(v.startsWith('f:')){const[,sym,dg,end]=v.split(':');const nx=RZP[R.p.s];return`<h2>Gefunden!</h2><p>${{Stern:'In den Sockel ist ein kleiner Stern geritzt',Eiche:'Ins letzte Brett ist ein Eichenblatt geschnitzt',Eule:'Unter dem Moos ist eine Eule in den Stein gekratzt',Fuchs:'Hinter dem Kopfende ist ein Fuchs ins Holz geschnitzt'}[sym]}. Daneben steht die Zahl <b>${dg}</b>.</p>${end?`<p>Darunter klebt ein letzter Zettel: „Die alte Kiste in der Höhle hat ein Geheimfach. Ordne die Zahlen nach ihren Zeichen: erst wer nachts wacht, dann wer im Bau schläft, dann wer hundert Jahre steht, zuletzt wer am Himmel funkelt.“</p>`:`<p>Daneben ein neuer Zettel:</p><p class="msg">„${esc(nx.t)}“</p>`}<p class="mut">+2 Ansehen. Alles steht oben unter „Rätsel“.</p><div class="btns"><button class="px grn" data-a="dclose">Weiter</button></div>`}
 let h=`<h2>Rätsel</h2><h3 style="margin:6px 0 2px">Rätsel des Tages</h3>`;
 if(d.ok)h+=`<p class="mut">Gelöst! Morgen kommt ein neues.</p>`;
 else h+=`<p class="msg">„${esc(q.t)}“</p><p class="mut">Was bin ich? Geh hin und tipp darauf. Ohne Hinweis gibt es 40 Taler, jeder Hinweis kostet 10.</p>${rzHints(d,q.h)}`;
 const p=R.p;if(p.s>=1){h+=`<h3 style="margin:12px 0 2px">Antons Rätselpfad</h3>`;
  const fs=(p.f||[]).map(s=>`${s} = ${rzSymD(s)}`).join(' · ');if(fs)h+=`<p class="mut">Gefundene Zeichen: ${fs}</p>`;
  if(p.s<=4){const z=RZP[p.s];h+=`<p class="msg">„${esc(z.t)}“</p>${z.need&&!z.need()?'<p class="mut">Dahin kommst du noch nicht. Erledige erst die Aufgaben der Leute im Dorf.</p>':''}${rzHints(p,z.h)}`}
  else if(p.s===5)h+=`<p class="msg">„Ordne die Zahlen nach ihren Zeichen: erst wer nachts wacht, dann wer im Bau schläft, dann wer hundert Jahre steht, zuletzt wer am Himmel funkelt.“</p><p class="mut">Das Zahlenschloss ist an der alten Kiste in der Höhle.</p>${rzHints(p,['Jedes Zeichen ist ein Tier oder ein Ding aus der Natur. Wer wacht nachts?','Nachts wacht die Eule, im Bau schläft der Fuchs. Die Eiche steht hundert Jahre.',`Reihenfolge Eule, Fuchs, Eiche, Stern. Der Code ist ${RZORD.map(rzSymD).join(' ')}.`])}`;
  else h+=`<p class="mut">Gelöst. Antons Kompass gehört jetzt dir.</p>`}
 else h+=`<p class="mut" style="margin-top:10px">In Antons alter Försterhütte im Wald wartet noch mehr. Lies dort sein Notizbuch.</p>`;
 return h};
H.rzh=v=>{const R=RZS(),st=v==='p'?R.p:rzDay(),now=Date.now();if(st.h>0&&now-st.ht<RZWAIT)return;if(v!=='p'&&st.ok)return;st.h++;st.ht=now;save();renderD()};
/* Zahlenschloss an der alten Kiste */
{const _dR=DLG.wl;DLG.wl=v=>{let h=_dR(v);const R=RZS();if(v!=='kiste'||R.p.s!==5)return h;const L=R.p.lk||(R.p.lk=[0,0,0,0]);
 return(h||'')+`<h3 style="margin:10px 0 4px">Geheimfach</h3><p class="mut">An der Seite der Kiste ist ein kleines Zahlenschloss mit vier Rädchen. Tipp auf ein Rädchen, um es weiterzudrehen.</p><div class="btns" style="justify-content:center">${L.map((n,i)=>`<button class="px alt" style="min-width:44px;font-size:20px" data-a="rzl" data-v="${i}">${n}</button>`).join('')}</div><div class="btns"><button class="px grn" data-a="rzo">Öffnen</button></div>${R.p.lm?`<p class="msg">${esc(R.p.lm)}</p>`:''}`}}
H.rzl=v=>{const L=RZS().p.lk;L[+v]=(L[+v]+1)%10;RZS().p.lm='';save();renderD()};
H.rzo=()=>{const R=RZS(),c=RZORD.map(rzSymD);if(R.p.lk.join('')!==c.join('')){R.p.lm='Klack. Das Schloss bleibt zu.';save();renderD();return}
 R.p.s=6;R.p.lm='';G.taler+=200;G.ans+=15;G.box=(G.box||0)+1;save();hud();
 letter({k:'letter',from:'Anton',sub:'Für den, der Geduld hat',txt:'Im Geheimfach liegt ein alter Messingkompass, eingewickelt in ein Tuch, dazu ein Brief:\n\n„Diesen Kompass hat mir dein Großvater geschenkt, als wir zwei Jungs waren und uns im Wald verlaufen haben. Er zeigt nicht nach Norden, sagte er, sondern nach Hause. Pass gut auf ihn und auf die Tiere auf. Anton“\n\nIn der Kiste liegen außerdem 200 Taler und eine Lumi-Box.'});
 if(D)closeD();openD('rz','');toast('Das Geheimfach springt auf! +200 Taler, +15 Ansehen, eine Lumi-Box.')};
/* Knopf „Rätsel“ neben „Ziele“ */
function rzBtn(){const hx=$('#hx');if(!hx)return;let b=$('#rzb');if(!b){b=document.createElement('button');b.id='rzb';b.dataset.a='rzopen';b.innerHTML='Rätsel<i></i>';hx.after(b)}
 const on=!hx.hidden&&hx.style.display!=='none';b.hidden=!on;b.style.display=on?'':'none';try{const d=rzDay();b.classList.toggle('dot',!d.ok)}catch(e){}}
(function(){const st=document.createElement('style');st.textContent='#rzb{pointer-events:auto;align-self:flex-start;font:inherit;font-size:13px;line-height:1;color:#fbefd2;background:rgba(43,29,20,.72);border:2px solid rgba(201,138,82,.85);padding:3px 9px;cursor:pointer;position:relative;margin-top:4px}#rzb i{position:absolute;right:-4px;top:-4px;width:8px;height:8px;border-radius:50%;background:#f2c94c;display:none}#rzb.dot i{display:block}';document.head.appendChild(st)})();
H.rzopen=()=>openD('rz','');
{const _ckR=clkShow;clkShow=function(){_ckR();try{rzBtn()}catch(e){}}}
setInterval(()=>{try{rzBtn();if(D&&D.k==='rz'&&!D.v)renderD()}catch(e){}},1000);
