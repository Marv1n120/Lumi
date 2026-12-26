/* ===== Rätselketten: feste Rätsel in der Welt, jede Kette schaltet die nächste frei.
   A Antons Rätselpfad (Notizbuch) -> Antons Kompass
   B Die Flaschenpost (Kompass zeigt zum Teich) -> Karte in 3 Teilen, Schaufel, Schatz im Hof -> Goldenes Halsband, Turmschlüssel
   C Der Glockenturm (Turmschlüssel) -> Glocke, Fernrohr
   Belohnungen gibt es nur hier (ev:'rz'). ===== */
const RZS=()=>{if(!G.rz)G.rz={};const R=G.rz;if(!R.p)R.p={s:0,h:0,ht:0};if(!R.b)R.b={s:0,h:0,ht:0};if(!R.c)R.c={s:0};return R};
const RZWAIT=90000;
function rzHints(k,H){const st=RZS()[k],now=Date.now(),n=st.h||0,can=n<H.length&&(n===0||now-st.ht>=RZWAIT),left=n<H.length&&!can?Math.ceil((RZWAIT-(now-st.ht))/1000):0;
 return`${H.slice(0,n).map((t,i)=>`<p class="msg">Hinweis ${i+1}: ${esc(t)}</p>`).join('')}${n<H.length?`<div class="btns"><button class="px alt sm" data-a="rzh" data-v="${k}"${can?'':' disabled'}>${can?(n?'Noch ein Hinweis':'Hinweis zeigen'):`Nächster Hinweis in ${left} s`}</button></div>`:''}`}
H.rzh=k=>{const st=RZS()[k];if(!st)return;if(st.h>0&&Date.now()-st.ht<RZWAIT)return;st.h=(st.h||0)+1;st.ht=Date.now();save();renderD()};
const rzNext=k=>{const st=RZS()[k];st.s++;st.h=0;st.ht=0};
/* Belohnungen, die es nur hier gibt */
Object.assign(DEKO,{kompass:{n:'Antons Kompass',ev:'rz'},fernrohr:{n:'Messing-Fernrohr',ev:'rz',out:1}});
Object.assign(ACC,{goldhb:{n:'Goldenes Halsband',s:'n',r:'l',ev:'rz'}});
{const _raR=rollAcc;rollAcc=function(){for(let i=0;i<20;i++){const k=_raR();if(!ACC[k]||ACC[k].ev!=='rz')return k}return _raR()}}
{const _adR=accDraw;accDraw=function(x,k,p,fr){if(k==='goldhb'){const[a,b]=p;if(fr){Rr(x,'#b8862c',a-3,b,7,1);Rr(x,'#f2c94c',a-3,b,7,1);dot(x,'#fff1c2',a-2,b);dot(x,'#3f8fd0',a,b+1);dot(x,'#f2c94c',a,b+2)}else{Rr(x,'#f2c94c',a-1,b-1,2,4);dot(x,'#fff1c2',a,b-1);dot(x,'#3f8fd0',a,b+3)}return}return _adR(x,k,p,fr)}}
{const _dkR=dkS;dkS=function(k,f){if(k!=='kompass'&&k!=='fernrohr')return _dkR(k,f);const id='rz'+k+(f||0);if(DKC[id])return DKC[id];const c=cv(24,30),x=c.getContext('2d'),b=29;
 if(k==='kompass'){Rr(x,'#5a3820',7,b-8,10,8);Rr(x,'#7a4e2c',6,b-9,12,2);E(x,'#8a6a2a',12,b-15,6,5);E(x,'#d8b048',12,b-15,5,4);E(x,'#f4ecd0',12,b-15,4,3);Pg(x,'#c8462c',[12,b-18,13,b-15,11,b-15]);Pg(x,'#2a2a30',[12,b-12,13,b-15,11,b-15]);dot(x,'#fff1c2',10,b-17)}
 else{Rr(x,'#5a3820',11,b-12,2,12);Pg(x,'#5a3820',[12,b-4,5,b,7,b]);Pg(x,'#5a3820',[12,b-4,19,b,17,b]);x.save();x.translate(12,b-13);x.rotate(-.45);Rr(x,'#b8862c',-9,-2,16,4);Rr(x,'#e8c060',-9,-2,16,1);Rr(x,'#8a6420',-11,-3,3,6);Rr(x,'#2a2a30',7,-2,2,4);x.restore()}
 return DKC[id]=c}}
/* ---------- A: Antons Rätselpfad ---------- */
const RZP=[null,
 {sc:'ort',p:[97,246],r:15,sym:'Stern',t:'Ein Wächter aus Stein, der nie bellt und nie frisst. Er sitzt mitten im Dorf, seit Anton ein Junge war. Schau dorthin, wo er seinen Namen trägt.',h:['Gesucht ist eine Figur aus Stein im Dorf.','Sie zeigt ein Tier, das auch bei dir im Tierheim wohnt.','Das Hundedenkmal „Bello“ oben links am Dorfplatz. Tipp direkt auf den Sockel mit dem Namen.']},
 {sc:'wiese',p:[359,197],r:8,sym:'Eiche',t:'Wo Fische Geduld lehren und Bretter über Wasser liegen, ist ins letzte Brett etwas geschnitzt.',h:['Es ist auf der Wiese hinterm Tierheim.','Dort wird geangelt.','Der Holzsteg im Teich. Tipp einfach auf den Steg.']},
 {sc:'wald',p:[146,452],r:14,sym:'Eule',t:'Wo Mauern stehen, die kein Dach mehr tragen, liegt ein Stein, der nicht dazugehört. Er ist rund, die anderen sind eckig.',h:['Es ist im Wald.','Dort stand früher ein Haus, heute sind nur noch Mauern übrig.','Die Ruine links im Wald. Der runde, bemooste Stein unten vor den Mauern.'],need:()=>wlS().wald},
 {sc:'huette',p:[262,112],r:14,sym:'Fuchs',t:'Wo Anton träumte, wenn der Wind ums Dach heulte, schau dorthin, wo sein Kopf lag.',h:['Es ist in Antons Försterhütte.','Es geht ums Schlafen.','Das Bett in der Hütte, oben am Kopfende.'],need:()=>wlS().key}];
const RZORD=['Eule','Fuchs','Eiche','Stern'];
function rzCode(){const R=RZS();if(!R.p.code)R.p.code=RZP.slice(1).map(()=>1+Math.floor(Math.random()*9));return R.p.code}
const rzSymD=sym=>rzCode()[RZP.findIndex(q=>q&&q.sym===sym)-1];
const RZLK=['Jedes Zeichen ist ein Tier oder etwas aus der Natur. Wer ist nachts wach?','Nachts wacht die Eule, im Bau schläft der Fuchs, hundert Jahre steht die Eiche.',()=>`Reihenfolge Eule, Fuchs, Eiche, Stern. Der Code ist ${RZORD.map(rzSymD).join(' ')}.`];
/* ---------- B: Die Flaschenpost ---------- */
const RZB=[null,
 {sc:'wiese',p:[318,262],r:12,lab:'Etwas im Schilf',t:'Die Nadel von Antons Kompass zeigt nicht nach Norden. Sie zittert und zeigt beharrlich zum Teich auf der Wiese.',h:['Geh mit dem Kompass zur Wiese hinterm Tierheim.','Am Teich wächst Schilf. Da glitzert etwas.','Unten links am Teichufer im Schilf liegt eine Flasche. Tipp darauf.']},
 {sc:'museum',m:o=>o.a==='hfoto',t:'Den zweiten Teil hütet das älteste Gesicht im Dorf. Es hängt an der Wand, aber es lebt nicht mehr.',h:['Gesucht ist ein Bild.','Alte Sachen aus dem Dorf stehen in der alten Scheune.','Das alte Foto im Dorfmuseum, an der Wand in der Mitte. Schau hinter den Rahmen.']},
 {sc:'hoehle',m:o=>o.a==='wl'&&o.v==='bau',t:'Der dritte Teil liegt, wo ein Fuchs schlief, bevor er einen Namen bekam.',h:['Es geht um Funke, den Fuchs.','Bevor er zu dir kam, wohnte er unter der Erde.','Die Felsspalte in der Höhle, wo der Fuchs seinen Bau hatte.'],need:()=>wlS().lamp},
 {sc:'hof',p:[96,214],r:12,lab:'',t:'Die drei Teile ergeben eine Karte von deinem eigenen Hof. Links, zwischen dem Busch und dem Schild zum Hinterhof, ist ein Kreuz gemalt. Daneben: „Grab, wo die Erde weich ist.“',h:['Der Schatz liegt vor deinem eigenen Tierheim.','Links im Hof ist ein Fleck, an dem die Erde aufgewühlt aussieht. Ohne Schaufel geht es nicht.','Kauf bei Gärtner Jonas eine Schaufel und tipp auf den dunklen Erdfleck links im Hof.']}];
/* ---------- C: Der Glockenturm ---------- */
const TDOOR=[28,82];
/* Kette A startet, sobald Antons Notizbuch gelesen ist; Kette B mit dem Kompass */
setInterval(()=>{try{if(!G.pl||(G.intro!=null&&G.intro<3))return;const R=RZS();if(R.p.s>=6&&!R.b.s){R.b.s=1;G.dinv.kompass=(G.dinv.kompass||0)+1;save()}delete R.d;if(!R.p.s&&wlS().st>=1){R.p.s=1;rzCode();
 letter({k:'letter',from:'Antons Notizbuch',sub:'Ein gefalteter Zettel',txt:'Zwischen den letzten Seiten von Antons Notizbuch steckt ein Zettel in krakeliger Schrift:\n\n„Wer das hier findet, hat Geduld. Ich habe etwas versteckt, das mir mehr bedeutet als Gold. Vier Zeichen führen dorthin. Das erste Rätsel:\n\n'+RZP[1].t+'“\n\nDeine Spuren stehen oben unter „Spuren“.'});save();toast('Ein Zettel aus Antons Notizbuch: ein Rätsel!');rzBtn()}}catch(e){}},5000);
/* Unsichtbare Stellen (A) und sichtbare Fundstücke (B) */
{const _obR=objs;objs=function(s){const O=_obR(s),R=RZS();const q=RZP[R.p.s];if(q&&R.p.s<5&&q.sc===s){const[x,y]=q.p;O.push({rc:q.sym==='Eiche'?[346,178,372,220]:[x-q.r,y-q.r,x+q.r,y+q.r],ap:q.sym==='Eiche'?[359,206]:nfree(s,x,y+14),lab:'',a:'rz',v:'p'})}
 const b=RZB[R.b.s];if(b&&b.p&&b.sc===s){const[x,y]=b.p;O.push({rc:[x-b.r,y-b.r,x+b.r,y+b.r],ap:nfree(s,x,y+14),lab:b.lab,lp:[x,y-16],a:'rz',v:'b'})}
 if(s==='kirche'){const[x,y]=TDOOR;O.push({rc:[x-9,y-18,x+9,y+14],ap:nfree(s,x,y+28),lab:'Alte Turmtür',lp:[x,y-24],a:'rz',v:'c'})}return O}}
{const _acR=act;act=function(o){const R=RZS();
 if(o.a==='rz'&&o.v==='p'){const q=RZP[R.p.s];if(!q)return;R.p.f=(R.p.f||[]).concat(q.sym);const d=rzCode()[R.p.s-1];rzNext('p');G.ans+=2;save();hud();openD('rz','f:'+q.sym+':'+d+(RZP[R.p.s]?'':':end'));return}
 if(o.a==='rz'&&o.v==='b'){const b=RZB[R.b.s];if(!b)return;if(R.b.s===4&&!R.sh){openD('rz','noshovel');return}rzNext('b');if(R.b.s===5){rzTreasure();return}G.ans+=2;save();hud();openD('rz','b'+R.b.s);return}
 if(o.a==='rz'&&o.v==='c'){openD('rz','turm');return}
 const b=RZB[R.b.s];if(b&&b.m&&b.sc===scene&&b.m(o)&&(!b.need||b.need())){rzNext('b');G.ans+=2;save();hud();openD('rz','b'+R.b.s);return}
 return _acR(o)}}
function rzTreasure(){const R=RZS();G.inv.goldhb=1;G.taler+=150;G.ans+=10;R.c.s=1;save();hud();
 letter({k:'letter',from:'Die Schatzkiste',sub:'Was in der Kiste lag',txt:'Unter einer Handbreit Erde stößt die Schaufel auf Holz. Eine kleine Kiste, mit Wachs versiegelt. Darin:\n\n• ein goldenes Halsband mit einem blauen Stein und der Gravur „Bello“\n• 150 Taler in alten Münzen\n• ein schwerer eiserner Schlüssel mit einem Kreuz am Griff\n\nDas Halsband kannst du einem Tier anlegen (Tasche). Und der Schlüssel? Pfarrerin Lange erzählt, dass die Tür zum Glockenturm seit vierzig Jahren verschlossen ist.'});
 openD('rz','schatz')}
/* Gärtner Jonas verkauft eine Schaufel, sobald man sie braucht */
{const _o9R=DLG.o9;DLG.o9=k=>{let h=_o9R(k);const R=RZS();if(k!=='gaert'||!h||R.b.s<4||R.sh)return h;return`<div class="vqb"><b>Eine Schaufel?</b><p class="mut">„Für den Garten oder für eine Schatzsuche? Schau mich nicht so an, ich sag’s keinem.“</p><div class="btns"><button class="px grn" data-a="rzsh"${G.taler<30?' disabled':''}>Schaufel kaufen <small>30 Taler</small></button></div></div>`+h}}
H.rzsh=()=>{const R=RZS();if(R.sh||G.taler<30)return;G.taler-=30;R.sh=1;save();hud();renderD();toast('Du hast jetzt eine Schaufel.')};
/* Zeichnungen: runder Stein (A3), Flasche im Schilf (B1), Erdfleck (B4), Turmtür */
{const _mlR=moreList;moreList=function(list){_mlR(list);const R=RZS();
 if(scene==='wald'&&R.p.s===3)list.push({y:457,f:()=>{E(X,'rgba(0,0,0,.3)',146,457,9,3);E(X,'#6f6f68',146,451,8,7);E(X,'#8d8d84',144,449,5,4);E(X,'#a8a89e',142,447,2,2);E(X,'#4f7a3a',145,445,6,2);Rr(X,'#3f6a2e',140,446,3,2);Rr(X,'#5f8a44',148,444,3,1);Rr(X,'#4a4a44',146,452,3,1)}});
 if(scene==='wiese'&&R.b.s===1)list.push({y:264,f:()=>{const t=performance.now()/1000;for(let i=0;i<7;i++){const a=306+i*4,h=10+(i*5)%7;Rr(X,'#6a7a3a',a,264-h,1,h);if(i%2)Rr(X,'#7a4a24',a-1,264-h-3,2,4)}E(X,'rgba(0,0,0,.2)',318,264,6,2);Rr(X,'#3f7a5a',314,258,8,5);Rr(X,'#5a9a7a',315,258,6,1);Rr(X,'#c8a070',322,259,2,3);Rr(X,'#f4ecd0',316,259,4,2);if(Math.sin(t*3)>.6){dot(X,'#ffffff',316,257);dot(X,'#ffffff',317,256)}}});
 if(scene==='hof'&&R.b.s===4)list.push({y:216,f:()=>{E(X,'#6a4a30',96,214,10,4);E(X,'#7a5838',95,213,7,3);dot(X,'#4a3020',92,214);dot(X,'#4a3020',99,215);Rr(X,'#8a6a48',101,211,1,1)}});
 if(scene==='kirche'){const[x,y]=TDOOR;list.push({y:y-30,f:()=>{Rr(X,'#6a6a62',x-10,y-20,20,34);Rr(X,'#4a3020',x-8,y-16,16,30);X.fillStyle='#4a3020';X.beginPath();X.arc(x,y-16,8,Math.PI,0);X.fill();for(let i=-6;i<8;i+=4)Rr(X,'#5a3a24',x+i,y-20,1,34);Rr(X,'#2a2a30',x-8,y-6,16,2);Rr(X,'#2a2a30',x-8,y+6,16,2);E(X,'#b8862c',x+5,y+1,1.5,1.5);if(R.c.s>=2){Rr(X,'#1a1210',x-6,y-12,12,26)}}})}}}
/* Dialoge */
const RZFT={Stern:'In den Sockel ist ein kleiner Stern geritzt',Eiche:'Ins letzte Brett ist ein Eichenblatt geschnitzt',Eule:'Unter dem Moos ist eine Eule in den Stein gekratzt',Fuchs:'Hinter dem Kopfende ist ein Fuchs ins Holz geschnitzt'};
DLG.rz=v=>{const R=RZS();v=v||'';
 if(v.startsWith('f:')){const[,sym,dg,end]=v.split(':');const nx=RZP[R.p.s];return`<h2>Gefunden!</h2><p>${RZFT[sym]}. Daneben steht die Zahl <b>${dg}</b>.</p>${end?`<p>Darunter klebt ein letzter Zettel:</p><p class="msg">„Die alte Kiste in der Höhle hat ein Geheimfach. Ordne die Zahlen nach ihren Zeichen: erst wer nachts wacht, dann wer im Bau schläft, dann wer hundert Jahre steht, zuletzt wer am Himmel funkelt.“</p>`:`<p>Daneben steckt ein neuer Zettel:</p><p class="msg">„${esc(nx.t)}“</p>`}<p class="mut">+2 Ansehen. Alles steht oben unter „Spuren“.</p><div class="btns"><button class="px grn" data-a="dclose">Weiter</button></div>`}
 if(v==='b2')return`<h2>Eine Flaschenpost!</h2><p>Im Schilf steckt eine grüne Flasche mit Korken. Drinnen ein zusammengerolltes Stück Papier: ein Drittel einer Karte, die Ränder zerrissen. Man erkennt ein Haus mit einem Zaun und ein halbes Kreuz.</p><p>Auf der Rückseite, in Antons Schrift:</p><p class="msg">„${esc(RZB[2].t)}“</p><div class="btns"><button class="px grn" data-a="dclose">Weiter</button></div>`;
 if(v==='b3')return`<h2>Hinter dem Rahmen</h2><p>Du hebst das alte Foto vorsichtig an. Dahinter klemmt ein gefaltetes Papier: der zweite Teil der Karte! Er passt genau an den ersten.</p><p class="msg">„${esc(RZB[3].t)}“</p><div class="btns"><button class="px grn" data-a="dclose">Weiter</button></div>`;
 if(v==='b4')return`<h2>Im alten Fuchsbau</h2><p>Unter dem Stroh in der Felsspalte liegt eine Blechdose. Darin: der letzte Teil der Karte.</p><p class="msg">${esc(RZB[4].t)}</p><p class="mut">${R.sh?'Deine Schaufel hast du schon.':'Ohne Schaufel wird das nichts. Gärtner Jonas hat bestimmt eine.'}</p><div class="btns"><button class="px grn" data-a="dclose">Weiter</button></div>`;
 if(v==='noshovel')return`<h2>Weiche Erde</h2><p>Hier ist die Erde aufgewühlt, genau wie auf der Karte. Mit bloßen Händen kommst du aber nicht weit.</p><p class="mut">Gärtner Jonas im Dorf verkauft dir bestimmt eine Schaufel.</p><div class="btns"><button class="px grn" data-a="dclose">OK</button></div>`;
 if(v==='schatz')return`<h2>Der Schatz!</h2><p>Die Schaufel stößt auf eine kleine versiegelte Kiste. Darin liegen ein <b>goldenes Halsband</b> mit der Gravur „Bello“, <b>150 Taler</b> in alten Münzen und ein schwerer <b>eiserner Schlüssel</b> mit einem Kreuz am Griff.</p><p class="mut">Das Halsband gibt es nur hier. Du kannst es einem Tier anlegen. Und der Schlüssel? Die Kirche hat eine alte Turmtür …</p><div class="btns"><button class="px grn" data-a="dclose">Weiter</button></div>`;
 if(v==='turm'){if(!R.c.s)return`<h2>Alte Turmtür</h2><p>Eine schwere Eichentür mit Eisenbeschlägen. Abgeschlossen.</p><p class="mut">Pfarrerin Lange: „Die führt zum Glockenturm. Den Schlüssel hat seit vierzig Jahren niemand mehr gesehen. Man sagt, der alte Förster hätte ihn zuletzt gehabt.“</p>`;
  if(R.c.s===1)return`<h2>Alte Turmtür</h2><p>Der eiserne Schlüssel passt. Mit einem lauten Knarren dreht er sich im Schloss.</p><p>Eine enge Wendeltreppe führt nach oben. Ganz oben hängt die alte Glocke, daneben auf dem Sims liegt ein <b>Fernrohr aus Messing</b>, eingewickelt in Öltuch. Auf einem Zettel steht: „Von hier oben sieht man das ganze Tal. Für den, der nach mir kommt. A.“</p><div class="btns"><button class="px grn" data-a="rzturm">Glocke läuten und Fernrohr mitnehmen</button></div>`;
  return`<h2>Glockenturm</h2><p>Von hier oben siehst du das ganze Dorf, dein Tierheim, die Wiese und den Wald bis zur Felswand. Irgendwo bellt ein Hund.</p><p class="mut">Das Fernrohr liegt jetzt in deinem Deko-Lager.</p>`}
 /* Übersicht „Spuren“ */
 let h=`<h2>Spuren</h2>`,any=0;const p=R.p;
 if(p.s>=1){any=1;h+=`<h3 style="margin:8px 0 2px">Antons Rätselpfad</h3>`;const fs=(p.f||[]).map(s=>`${s} = ${rzSymD(s)}`).join(' · ');if(fs)h+=`<p class="mut">Gefundene Zeichen: ${fs}</p>`;
  if(p.s<=4){const z=RZP[p.s];h+=`<p class="msg">„${esc(z.t)}“</p>${z.need&&!z.need()?'<p class="mut">Dahin kommst du noch nicht. Hilf erst den Leuten im Dorf.</p>':''}${rzHints('p',z.h)}`}
  else if(p.s===5)h+=`<p class="msg">„Ordne die Zahlen nach ihren Zeichen: erst wer nachts wacht, dann wer im Bau schläft, dann wer hundert Jahre steht, zuletzt wer am Himmel funkelt.“</p><p class="mut">Das Zahlenschloss ist an der alten Kiste in der Höhle.</p>${rzHints('p',RZLK.map(f=>typeof f==='function'?f():f))}`;
  else h+=`<p class="mut">Gelöst: Antons Kompass.</p>`}
 const b=R.b;if(b.s>=1){any=1;h+=`<h3 style="margin:10px 0 2px">Die Flaschenpost</h3>`;if(b.s<=4){const z=RZB[b.s];h+=`<p class="mut">Kartenteile: ${b.s-1} von 3</p><p class="msg">„${esc(z.t)}“</p>${z.need&&!z.need()?'<p class="mut">Dahin kommst du noch nicht.</p>':''}${rzHints('b',z.h)}`}else h+=`<p class="mut">Gelöst: Goldenes Halsband und ein eiserner Schlüssel.</p>`}
 if(R.c.s>=1){any=1;h+=`<h3 style="margin:10px 0 2px">Der Glockenturm</h3>`+(R.c.s===1?`<p class="msg">Ein eiserner Schlüssel mit einem Kreuz am Griff. Pfarrerin Lange sagt, die Tür zum Glockenturm ist seit vierzig Jahren verschlossen.</p>${rzHints('c',['Ein Kreuz am Schlüssel passt zu einem bestimmten Gebäude.','Die Kirche im Dorf hat eine alte Tür, die nirgends hinzuführen scheint.','Die alte Turmtür in der Kirche, links oben an der Wand.'])}`:`<p class="mut">Gelöst: Messing-Fernrohr.</p>`)}
 if(!any)h+=`<p class="mut">Noch keine Spuren. Halte die Augen offen.</p>`;return h};
H.rzturm=()=>{const R=RZS();if(R.c.s!==1)return;R.c.s=2;G.dinv.fernrohr=(G.dinv.fernrohr||0)+1;G.herz+=15;G.ans+=10;save();hud();sndRing();renderD();toast('Die Glocke läutet über das ganze Dorf. +15 Herzen, +10 Ansehen. Das Fernrohr liegt im Deko-Lager.')};
function sndRing(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A||!window.__rzac)window.__rzac=new A();const c=window.__rzac,t=c.currentTime;[0,1.1,2.2].forEach(d=>{[220,440,661].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.setValueAtTime(.12/(i+1),t+d);g.gain.exponentialRampToValueAtTime(.0001,t+d+1.6);o.connect(g).connect(c.destination);o.start(t+d);o.stop(t+d+1.7)})})}catch(e){}}
/* Zahlenschloss an der alten Kiste (A) -> Kompass, startet B */
{const _dR=DLG.wl;DLG.wl=v=>{let h=_dR(v);const R=RZS();if(v!=='kiste'||R.p.s!==5)return h;const L=R.p.lk||(R.p.lk=[0,0,0,0]);
 return(h||'')+`<h3 style="margin:10px 0 4px">Geheimfach</h3><p class="mut">An der Seite der Kiste ist ein kleines Zahlenschloss mit vier Rädchen. Tipp auf ein Rädchen, um es weiterzudrehen.</p><div class="btns" style="justify-content:center">${L.map((n,i)=>`<button class="px alt" style="min-width:44px;font-size:20px" data-a="rzl" data-v="${i}">${n}</button>`).join('')}</div><div class="btns"><button class="px grn" data-a="rzo">Öffnen</button></div>${R.p.lm?`<p class="msg">${esc(R.p.lm)}</p>`:''}`}}
H.rzl=v=>{const L=RZS().p.lk;L[+v]=(L[+v]+1)%10;RZS().p.lm='';save();renderD()};
H.rzo=()=>{const R=RZS(),c=RZORD.map(rzSymD);if(R.p.lk.join('')!==c.join('')){R.p.lm='Klack. Das Schloss bleibt zu.';save();renderD();return}
 R.p.s=6;R.p.lm='';G.taler+=100;G.ans+=15;G.dinv.kompass=(G.dinv.kompass||0)+1;R.b.s=1;R.b.h=0;R.b.ht=0;save();hud();
 letter({k:'letter',from:'Anton',sub:'Für den, der Geduld hat',txt:'Im Geheimfach liegt ein alter Messingkompass, eingewickelt in ein Tuch, dazu ein Brief:\n\n„Diesen Kompass hat mir dein Großvater geschenkt, als wir zwei Jungs waren und uns im Wald verlaufen haben. Er zeigt nicht nach Norden, sagte er, sondern dahin, wo noch etwas auf dich wartet. Pass gut auf ihn und auf die Tiere auf. Anton“\n\nAußerdem liegen 100 Taler im Fach. Der Kompass steht jetzt in deinem Deko-Lager. Seine Nadel zittert und zeigt zur Wiese …'});
 if(D)closeD();openD('rz','');toast('Das Geheimfach springt auf! Antons Kompass, +100 Taler, +15 Ansehen.')};
/* Knopf „Spuren“ unter „Ziele“: nur sichtbar, wenn es Spuren gibt */
function rzAct(){const R=RZS();return(R.p.s>=1&&R.p.s<=5)||(R.b.s>=1&&R.b.s<=4)||R.c.s===1}
function rzSeen(){const R=RZS();return R.p.s>=1}
function rzBtn(){const hx=$('#hx');if(!hx)return;let b=$('#rzb');if(!b){b=document.createElement('button');b.id='rzb';b.dataset.a='rzopen';b.innerHTML='Spuren<i></i>';hx.after(b)}
 const on=!hx.hidden&&hx.style.display!=='none'&&rzSeen();b.hidden=!on;b.style.display=on?'':'none';b.classList.toggle('dot',rzAct())}
(function(){const st=document.createElement('style');st.textContent='#rzb{pointer-events:auto;align-self:flex-start;font:inherit;font-size:13px;line-height:1;color:#fbefd2;background:rgba(43,29,20,.72);border:2px solid rgba(201,138,82,.85);padding:3px 9px;cursor:pointer;position:relative;margin-top:4px}#rzb i{position:absolute;right:-4px;top:-4px;width:8px;height:8px;border-radius:50%;background:#f2c94c;display:none}#rzb.dot i{display:block}';document.head.appendChild(st)})();
H.rzopen=()=>openD('rz','');
{const _ckR=clkShow;clkShow=function(){_ckR();try{rzBtn()}catch(e){}}}
setInterval(()=>{try{rzBtn();if(D&&D.k==='rz'&&!D.v)renderD()}catch(e){}},1000);
