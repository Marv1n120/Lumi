/* ===== Erweiterung 11: Lindenweg mit Wohnhäusern, Ententeich, Leben im Dorf, Dorf-Aufgaben mit Folgen ===== */
MAPS2.ort.h=480;RB.ort=null;
const SH=[{x:92,w:'#ecdcb8',r:'#5a6a8a',sh:'#3d6a4a',p:'brandt',n:'Haus Brandt'},{x:272,w:'#f4d6c4',r:'#a8483a',sh:'#4f7fc0',p:'mia',n:'Familie Kaya'},{x:548,w:'#dfe8d0',r:'#6a4a3a',sh:'#9a5a8a',p:'petersen',n:'Haus Petersen'},{x:728,w:'#d8e2ec',r:'#3a4a5a',sh:'#c8862c',p:'okafor',n:'Haus Okafor'}];
for(let i=0;i<4;i++)MAPS2['hm'+i]={w:352,h:176,n:SH[i].n};
const PND=[410,380];
const VN={brandt:{n:'Herr Brandt',d:'Herrn Brandt',h:0,lk:{hair:'#d9d9d9',skin:'#e8b890',shirt:'#6a7a5a',pants:'#4a4a4a',old:1}},
mia:{n:'Mia',d:'Mia',h:1,lk:{hair:'#2a1d15',skin:'#d8a47a',shirt:'#e8939e',pants:'#3a3a50',fem:1,kid:1,dress:'#e8939e'}},
petersen:{n:'Frau Petersen',d:'Frau Petersen',h:2,lk:{hair:'#c8c8c8',skin:'#f0c8a0',shirt:'#7a5aa0',pants:'#3a3a50',fem:1,old:1,dress:'#7a5aa0'}},
okafor:{n:'Herr Okafor',d:'Herrn Okafor',h:3,lk:{hair:'#1a1210',skin:'#7a4a30',shirt:'#e8b13a',pants:'#2a2a40'}},
ahrens:{n:'Dr. Ahrens',d:'Dr. Ahrens',s:'arzt'},nolte:{n:'Herr Nolte',d:'Herrn Nolte',s:'pfote'},emma:{n:'Bäckerin Emma',d:'Bäckerin Emma',s:'baeck'},jonas:{n:'Gärtner Jonas',d:'Gärtner Jonas',s:'gaert'}};
const SHOPN={arzt:'ahrens',pfote:'nolte',baeck:'emma',gaert:'jonas'};
const VWO={arzt:'in der Tierarztpraxis',pfote:'im Pfotenladen',baeck:'in der Bäckerei',gaert:'in der Gärtnerei'};
const vqWo=p=>{const v=VN[p];return v.s?VWO[v.s]:'am Lindenweg, unten im '+ortN()};

/* ---------- Die Aufgaben ---------- */
const VQ=[
{id:'brille',w:'brandt',t:'Wo ist meine Brille?',ask:'„Gut, dass du kommst. Ich finde meine Lesebrille nicht. Heute früh habe ich am Brunnen die Tauben gefüttert. Ohne Brille sehe ich nicht mal, was ich füttere. Schaust du am Brunnen nach?“',
 st:[{k:'find',sc:'ort',p:[250,212],h:'Such am Brunnen nach der Brille.',f:'Keine Brille, nur ein Brotbeutel mit Herrn Brandts Namen. Darin ein Zettel: „Brötchen bei Emma abholen“. Vielleicht weiß Emma mehr.'},
 {k:'go',w:'emma',h:'Frag Bäckerin Emma nach der Brille.',s:'„Die Brille? Die lag heute Morgen zwischen den Rosinenschnecken! Bring sie ihm. Und sag ihm, die Brötchen sind bezahlt.“'},
 {k:'go',w:'brandt',h:'Bring Herrn Brandt die Brille.',s:'„Zwischen den Rosinenschnecken? Das passt zu mir. Danke dir! Jetzt sehe ich endlich wieder die Vögel im Garten.“'}],rew:{taler:30,ans:5}},
{id:'vogel',w:'brandt',req:'brille',dl:20,t:'Ein Haus für die Meisen',ask:'„Jetzt, wo ich wieder sehe, merke ich: Im Garten ist es still geworden. Die Meisen finden kaum Futter. Ich würde ein Vogelhaus bauen, aber meine Hände zittern beim Sägen. Holst du mir Holz und Körner aus der Gärtnerei?“',
 st:[{k:'buy',w:'jonas',c:25,b:'Holz und Körner kaufen',h:'Kauf Holz und Körner bei Gärtner Jonas.',s:'„Für Herrn Brandt? Dann leg ich noch eine Handvoll Sonnenblumenkerne drauf. Die mögen Meisen am liebsten.“'},
 {k:'go',w:'brandt',h:'Bring Herrn Brandt Holz und Körner.',s:'„Wunderbar. Ich fange gleich an. Schau in einer halben Stunde wieder vorbei.“'},
 {k:'wait',m:30,h:'Herr Brandt baut das Vogelhaus.',f:'Herr Brandt winkt: Das Vogelhaus ist fertig.'},
 {k:'go',w:'brandt',h:'Schau bei Herrn Brandt vorbei.',s:'„Sieh mal! Eins hängt jetzt bei mir. Das zweite habe ich für dein Tierheim gebaut. Deine Tiere werden den Vögeln gern zuschauen.“'}],rew:{taler:20,dk:'vogelhaus'},
 post:{h:24,from:'Herr Brandt',sub:'Gäste im Garten',txt:'Hallo {P}, heute Morgen saßen sieben Meisen, zwei Rotkehlchen und ein frecher Spatz am Vogelhaus. Ich habe alles in mein Heft geschrieben. Anbei ein kleines Dankeschön.',rew:{herz:20}}},
{id:'gassi',w:'brandt',req:'vogel',dl:24,t:'Ein Begleiter für Herrn Brandt',ask:'„Seit meine Frau nicht mehr da ist, gehe ich allein spazieren. Das ist ein bisschen traurig. Darf ich mal mit einem deiner Hunde eine Runde drehen? Am liebsten mit einem, der dir schon vertraut.“',
 st:[{k:'ani',w:'brandt',sp:['dog'],mt:25,h:'Bring einen Hund zu Herrn Brandt (ab 25 Vertrauen).',s:'„Na, {an}, wollen wir? Ganz langsam, ich bin nicht mehr der Schnellste.“',tr:5},
 {k:'wait',m:20,h:'Herr Brandt ist mit {an} spazieren.',f:'Herr Brandt und {an} sind zurück.'},
 {k:'go',w:'brandt',h:'Hol {an} bei Herrn Brandt ab.',s:'„{an} hat an jeder Laterne geschnuppert. Ich glaube, wir sind jetzt Freunde. Wenn ich darf, komme ich öfter vorbei.“',tr:10}],rew:{taler:25,herz:15,ans:8}},
{id:'mia1',w:'mia',t:'Mia will Tierärztin werden',ask:'„Hallo! Ich werde später Tierärztin. Ganz sicher. Aber ich habe noch nie ein Tier abgehört. Bringst du mir eins? Ich bin auch ganz vorsichtig!“',
 st:[{k:'ani',w:'mia',sp:['cat','dog','rab','hed'],mt:20,h:'Bring Mia ein Tier zum Abhören (ab 20 Vertrauen).',s:'Mia hält ihr Spielzeug-Stethoskop an {an}. „Es macht bumbum! {an} ist kerngesund.“',tr:6},
 {k:'ch',w:'mia',h:'Mia hat noch eine Frage.',q:'„Was ist das Wichtigste, wenn man Tierärztin ist?“',o:[['Geduld','„Geduld. Das schreib ich mir auf.“'],['Leckerli in der Tasche','„Leckerli! Hab ich schon gekauft.“'],['Keine Angst vor Haaren','„Haare überall. Mama wird sich freuen.“']]}],rew:{herz:20,ans:5}},
{id:'mia2',w:'mia',req:'mia1',dl:4,t:'Ein Bild für die Praxis',ask:'„Ich habe {an@mia1} gemalt! Mit Buntstiften und Glitzer. Bringst du das Bild zu Dr. Ahrens? Vielleicht hängt sie es ins Wartezimmer.“',
 st:[{k:'go',w:'ahrens',h:'Bring Mias Bild zu Dr. Ahrens.',s:'„Das ist ja {an@mia1}! Sogar mit Glitzer. Das bekommt einen Ehrenplatz. Sag Mia, sie darf in den Ferien einen Tag in der Praxis zuschauen.“'},
 {k:'go',w:'mia',h:'Erzähl Mia, was Dr. Ahrens gesagt hat.',s:'Mia hüpft auf und ab. „Einen ganzen Tag? In echt? Ich muss sofort Mama Bescheid sagen!“'}],rew:{box:1,ans:5},
 post:{h:24,from:'Selin Kaya',sub:'Danke von Familie Kaya',txt:'Hallo {P}, Mia erzählt seit gestern von nichts anderem als von der Praxis und von {an@mia1}. Danke, dass du dir Zeit genommen hast. Ein kleiner Beitrag für dein Tierheim liegt bei.',rew:{taler:40}}},
{id:'chronik',w:'petersen',t:'Das Dorfblatt',ask:'„Ich schreibe jedes Jahr das Dorfblatt mit dem Jahresrückblick. Mir fehlen noch Stimmen! Frag doch Herrn Nolte, Gärtner Jonas und Herrn Okafor, was ihr schönster Moment in diesem Jahr war.“',
 st:[{k:'go',w:'nolte',h:'Frag Herrn Nolte nach seinem schönsten Moment.',s:'„Als ein kleiner Junge sein ganzes Sparschwein für ein Halsband ausgegeben hat. Für einen Hund aus deinem Tierheim. Da war ich gerührt.“'},
 {k:'go',w:'jonas',h:'Frag Gärtner Jonas nach seinem schönsten Moment.',s:'„Die Kürbisse im Herbst. Einer war so groß, wir haben ihn mit der Schubkarre zum Markt gerollt.“'},
 {k:'go',w:'okafor',h:'Frag Herrn Okafor nach seinem schönsten Moment.',s:'„Unser Konzert im Sommer, als es plötzlich zu regnen anfing und keiner gegangen ist. Alle haben im Regen getanzt.“'},
 {k:'go',w:'petersen',h:'Bring Frau Petersen die Antworten.',s:'„Herrlich! Das Sparschwein, die Schubkarre, der Regentanz. Das wird die beste Ausgabe seit Jahren.“'}],rew:{taler:35,ans:5},
 post:{h:24,from:'Dorfblatt',sub:'Das neue Dorfblatt ist da',txt:'Auf Seite 3: „Unser Tierheim: Hier hat jedes Tier einen Namen.“ Frau Petersen schreibt über dich, {P}, und über deine Tiere. Seitdem sprechen dich mehr Leute im Dorf an.',rew:{ans:15}}},
{id:'strick',w:'petersen',req:'chronik',dl:6,t:'Ein Schal für kalte Tage',ask:'„Ich stricke gerade für die Tiere im Tierheim. Kleine Schals für die kalten Tage. Hilfst du mir bei der Farbe?“',
 st:[{k:'ch',w:'petersen',h:'Such mit Frau Petersen die Farbe aus.',q:'„Welche Farbe soll es werden?“',o:[['Tannengrün','„Tannengrün, sehr elegant.“'],['Erdbeerrot','„Erdbeerrot, das leuchtet schön.“'],['Gestreift','„Gestreift! Mutig. Gefällt mir.“']]},
 {k:'pay',w:'petersen',r:'taler',n:15,b:'15 Taler für Wolle geben',h:'Gib Frau Petersen 15 Taler für Wolle.',s:'„Danke. Die Wolle hole ich gleich auf dem Markt. Komm in einer Stunde wieder.“'},
 {k:'wait',m:60,h:'Frau Petersen strickt.',f:'Frau Petersen hat fertig gestrickt.'},
 {k:'go',w:'petersen',h:'Hol den Schal bei Frau Petersen ab.',s:'„Bitte schön: ein Schal in {ch}. Zieh ihn einem deiner Tiere an, wenn es kalt wird.“'}],rew:{acc:'schal',herz:10}},
{id:'kater',w:'petersen',req:'strick',dl:20,t:'Moritz ist weg',ask:'„Mein Kater Moritz ist seit gestern Abend nicht nach Hause gekommen. Das macht er sonst nie. Er ist dick und orange und hört nicht auf seinen Namen. Hast du ihn gesehen?“',
 st:[{k:'go',w:'jonas',h:'Frag im Dorf herum. Gärtner Jonas ist immer früh wach.',s:'„Ein dicker oranger Kater? Heute Morgen lag einer in meinem Laden, mitten in den Kräutern. Schau mal hinten rechts.“'},
 {k:'find',sc:'in_gaert',p:[290,146],h:'Such Moritz in der Gärtnerei.',f:'Da liegt Moritz zwischen den Töpfen und schnurrt. Er riecht nach Minze. Du trägst ihn vorsichtig hinaus.'},
 {k:'go',w:'petersen',h:'Bring Moritz zu Frau Petersen.',s:'„Moritz! Du riechst ja wie ein Tee. Danke, {P}. Ohne dich hätte ich die ganze Nacht nicht geschlafen.“'}],rew:{taler:40,ans:8},
 post:{h:20,from:'Gärtner Jonas',sub:'Minze für Moritz',txt:'Hallo {P}, Frau Petersen war heute bei mir und hat einen Topf Katzenminze für Moritz gekauft. Jetzt bleibt er zuhause. Ich habe dir auch eine Pflanze fürs Tierheim zurückgelegt, sie liegt in deiner Tasche.',dk:'pflanze'}},
{id:'lied',w:'okafor',t:'Noten im Wind',ask:'„Die Dorfkapelle probt für das Fest, und der Wind hat mir zwei Notenblätter aus der Hand gerissen! Eins flog Richtung Markt, das andere über die Dächer, vielleicht bis zu deinem Tierheim.“',
 st:[{k:'find',sc:'ort',p:[478,268],h:'Such das erste Notenblatt am Markt.',f:'Ein Notenblatt klebt am Marktstand: „Polka für Pfoten, zweite Stimme“.'},
 {k:'find',sc:'hof',p:[96,290],h:'Such das zweite Notenblatt beim Tierheim.',f:'Im Hof hat sich ein Blatt im Zaun verfangen. Einer deiner Hunde hat schon daran geknabbert, aber man kann es noch lesen.'},
 {k:'go',w:'okafor',h:'Bring Herrn Okafor die Notenblätter.',s:'„Beide! Und mit Bissspuren, das ist jetzt Kunst. Danke dir!“'}],rew:{taler:35,ans:4}},
{id:'konzert',w:'okafor',req:'lied',dl:6,t:'Probe am Brunnen',ask:'„Heute proben wir am Brunnen, mit Publikum! Zwei Bitten: Frag Emma, ob sie etwas für die Musiker backt. Und bring einen Hund mit. Ein Hund, der mitheult, ist das beste Publikum.“',
 st:[{k:'go',w:'emma',h:'Frag Bäckerin Emma nach Kuchen für die Kapelle.',s:'„Für die Kapelle immer! Ein Blech Butterkuchen. Komm in einer Viertelstunde wieder.“'},
 {k:'wait',m:15,h:'Emmas Butterkuchen ist im Ofen.',f:'Emmas Butterkuchen ist fertig.'},
 {k:'go',w:'emma',h:'Hol den Butterkuchen bei Emma.',s:'„Vorsicht, noch warm. Grüß die Musiker von mir!“'},
 {k:'ani',w:'okafor',sp:['dog'],mt:15,h:'Bring Herrn Okafor den Kuchen und einen Hund.',s:'Die Kapelle spielt, {an} sitzt ganz vorne und heult bei jedem hohen Ton mit. Die Leute lachen und klatschen.',tr:12}],rew:{taler:30,herz:15,ans:6},
 post:{h:18,from:'Herr Okafor',sub:'Der Hut war voll',txt:'Hallo {P}, nach der Probe haben die Leute Geld in meinen Hut geworfen. „Für den singenden Hund“, haben sie gesagt. Das gehört {an@konzert} und dir.',rew:{taler:45}}},
{id:'leckerli',w:'nolte',t:'Der Geschmackstest',ask:'„Ich habe eine neue Leckerli-Sorte gemischt: Hafer, Apfel und ein Hauch Leberwurst. Bevor ich sie verkaufe, brauche ich ein ehrliches Urteil. Wer ist bei dir am wählerischsten?“',
 st:[{k:'ani',w:'nolte',sp:['cat','dog','rab','hed','owl'],mt:0,h:'Bring Herrn Nolte ein Tier zum Probieren.',s:'{an} schnuppert lange. Dann ist alles aufgefressen, und {an} schaut Herrn Nolte erwartungsvoll an.',tr:6},
 {k:'ch',w:'nolte',h:'Herr Nolte braucht einen Namen für die Sorte.',q:'„Wie soll die Sorte heißen?“',o:[['{an}-Happen','„{an}-Happen. Klingt nach einem Verkaufsschlager.“'],['Dorf-Knusper','„Dorf-Knusper. Bodenständig, gefällt mir.“'],['Leberwurst-Liebe','„Leberwurst-Liebe! Ehrlich ist ehrlich.“']]}],rew:{taler:20},
 post:{h:24,from:'Herr Nolte',sub:'Ausverkauft!',txt:'Hallo {P}, die „{ch@leckerli}“ waren an einem Tag ausverkauft! Ich habe dir 10 Leckerli aus der ersten Ladung beigelegt.',lk:10}},
{id:'rose',w:'jonas',t:'Die seltene Blüte',ask:'„Man erzählt sich, dass im Hof deines Tierheims eine Pflanze wächst, die es hier sonst nirgends gibt: eine weiße Christrose. Schaust du mal nach?“',
 st:[{k:'find',sc:'hof',p:[30,150],h:'Such die seltene Blüte im Hof.',f:'Unter dem Gebüsch leuchtet eine weiße Blüte. Tatsächlich, eine Christrose!'},
 {k:'ch',w:'jonas',h:'Erzähl Gärtner Jonas von der Blüte.',q:'„Du hast sie gefunden? Soll ich sie ausgraben und in der Gärtnerei vermehren? Oder lassen wir sie, wo sie ist?“',o:[['Ausgraben und vermehren','„Gut, ich hole sie vorsichtig. Aus den Samen ziehe ich neue, und du bekommst deinen Anteil.“'],['Stehen lassen','„Das gefällt mir. Manche Dinge gehören dahin, wo sie wachsen. Ich hab da so eine Idee.“']]}],rew:{taler:15},
 post:[{h:24,from:'Gärtner Jonas',sub:'Die ersten Ableger',txt:'Hallo {P}, die Christrosen-Ableger sind gut angewachsen und verkaufen sich prima. Hier ist dein Anteil.',rew:{taler:60}},
  {h:24,from:'Gärtner Jonas',sub:'Blumen für deinen Hof',txt:'Hallo {P}, weil du die Christrose hast stehen lassen, schenke ich dir einen Blumenkübel für deinen Hof. Stell ihn neben die Blüte, dann hat sie Gesellschaft. Er liegt in deiner Tasche.',dk:'kuebel',rew:{herz:15}}]},
{id:'plakat',w:'ahrens',t:'Impftag im Dorf',ask:'„Nächste Woche mache ich einen Impftag für alle Haustiere im Dorf. Hängst du drei Plakate für mich auf? Am Nachbarschaftsbrett, an der Bäckerei und an deinem Tierheim.“',
 st:[{k:'find',sc:'ort',p:[228,186],pl:1,h:'Häng ein Plakat ans Nachbarschaftsbrett.',f:'Das Plakat hängt. Eine Frau bleibt sofort stehen und liest es.'},
 {k:'find',sc:'ort',p:[392,132],pl:1,h:'Häng ein Plakat an die Bäckerei.',f:'Emma winkt durchs Schaufenster und zeigt den Daumen nach oben.'},
 {k:'find',sc:'hof',p:[446,262],pl:1,h:'Häng ein Plakat an dein Tierheim.',f:'Das dritte Plakat hängt am Ausgang zum Dorf.'},
 {k:'go',w:'ahrens',h:'Sag Dr. Ahrens Bescheid.',s:'„Perfekt. Und wenn Leute fragen, wo sie ein Tier herbekommen, schicke ich sie zu dir.“'}],rew:{taler:35},
 post:{h:24,from:'Dr. Ahrens',sub:'Der Impftag war ein Erfolg',txt:'Hallo {P}, 42 Tiere geimpft! Viele haben nach deinem Tierheim gefragt, und zwei Familien wollen bald vorbeikommen.',rew:{ans:15}}},
{id:'gustav',w:'emma',t:'Gustav, der Sauerteig',ask:'„Das ist Gustav, mein Sauerteig. Meine Oma hat ihn angesetzt, er ist älter als ich. Heute ist der Laden so voll, dass ich ihn vergesse. Er muss zweimal gefüttert werden: jetzt gleich und in einer Stunde. Machst du das?“',
 st:[{k:'find',sc:'in_baeck',p:[230,106],h:'Füttere Gustav (das Glas rechts an der Theke).',f:'Ein Löffel Mehl, ein Schluck Wasser, umrühren. Gustav blubbert zufrieden.'},
 {k:'wait',m:60,h:'Gustav ruht eine Stunde.',f:'Gustav hat wieder Hunger.'},
 {k:'find',sc:'in_baeck',p:[230,106],h:'Füttere Gustav ein zweites Mal.',f:'Gustav ist doppelt so groß wie vorhin und duftet nach Brot.'},
 {k:'go',w:'emma',h:'Sag Emma, dass Gustav versorgt ist.',s:'„Er lebt und er duftet! Daraus backe ich morgen etwas Besonderes.“'}],rew:{taler:30},
 post:{h:20,from:'Bäckerin Emma',sub:'Gustavs Brot',txt:'Hallo {P}, aus Gustav ist ein Brot geworden, von dem das halbe Dorf gegessen hat. Das Rezept bleibt geheim, aber der Erlös vom ersten Laib gehört dir.',rew:{taler:50,herz:10}}}];
const VQI={};VQ.forEach(q=>VQI[q.id]=q);
const VQGAP=90*60000,VQMAX=2;

/* ---------- Zustand ---------- */
function vqS(){if(!G.vq)G.vq={o:[],a:{},d:{},m:{},ev:[],nx:0};return G.vq}
const vqMem=id=>vqS().m[id]||(vqS().m[id]={});
function vt(s,id){const P=(G.pl&&G.pl.name)||'du';const m=id?vqMem(id):{};return String(s).replace(/\{P\}/g,P).replace(/\{an@(\w+)\}/g,(_,q)=>vqMem(q).an||'dein Tier').replace(/\{ch@(\w+)\}/g,(_,q)=>vqMem(q).chl||'neuen Leckerli').replace(/\{an\}/g,m.an||'dein Tier').replace(/\{ch\}/g,m.chl||'')}
const vqStep=id=>{const a=vqS().a[id];return a?VQI[id].st[a.s]:null};
const vqOpen=p=>vqS().o.some(id=>VQI[id].w===p)||Object.keys(vqS().a).some(id=>VQI[id].w===p);
function vqTick(){if(typeof G==='undefined'||!G||!G.pl||!ORTO())return;const S=vqS(),now=Date.now();let ch=0;
 for(const id in S.a){const a=S.a[id],st=VQI[id].st[a.s];if(st&&st.k==='wait'&&a.w&&now>=a.w){toast('Dorf: '+vt(st.f,id));vqAdv(id);ch=1}}
 for(let i=S.ev.length-1;i>=0;i--){const e=S.ev[i];if(now>=e.at){S.ev.splice(i,1);vqPost(e);ch=1}}
 if(S.o.length+Object.keys(S.a).length<VQMAX&&now>=S.nx){const L=VQ.filter(q=>!S.d[q.id]&&!S.o.includes(q.id)&&!S.a[q.id]&&(!q.req||(S.d[q.req]&&now>=S.d[q.req]+(q.dl||0)*3600000))&&!vqOpen(q.w));
  if(L.length){const fu=L.filter(q=>q.req),first=!Object.keys(S.d).length&&!S.o.length&&!Object.keys(S.a).length&&L.find(q=>q.id==='brille'),q=first||(fu.length&&Math.random()<.6?pick(fu):pick(L));S.o.push(q.id);S.nx=now+VQGAP;ch=1;toast(`Im ${ortN()}: ${VN[q.w].n} bittet dich um Hilfe.`)}}
 if(ch){save();if(scene==='ort'||scene==='hof'||scene.startsWith('in_')||scene.startsWith('hm'))labels()}vqPill()}
function vqAdv(id){const S=vqS(),a=S.a[id];a.s++;const st=VQI[id].st[a.s];if(!st)return vqDone(id);if(st.k==='wait')a.w=Date.now()+st.m*60000;return''}
function vqRew(r){if(!r)return'';const mu=mult(),t=[];if(r.taler){const v=Math.round(r.taler*mu);G.taler+=v;t.push(v+' Taler')}if(r.herz){G.herz+=r.herz;t.push(r.herz+' Herzen')}if(r.futter){G.futter+=r.futter;t.push(r.futter+' Futter')}if(r.box){G.box=(G.box||0)+r.box;t.push('eine Lumi-Box')}if(r.ans){const o=lv(G.ans);G.ans+=r.ans;lvlCheck(o);t.push(r.ans+' Ansehen')}if(r.dk&&DEKO[r.dk]){G.dinv=G.dinv||{};G.dinv[r.dk]=(G.dinv[r.dk]||0)+1;t.push(DEKO[r.dk].n+' (in der Tasche)')}if(r.acc&&ACC[r.acc]){G.inv=G.inv||{};G.inv[r.acc]=(G.inv[r.acc]||0)+1;t.push(ACC[r.acc].n+' (in der Tasche)')}if(r.lk){G.it9.lk+=r.lk;t.push(r.lk+' Leckerli')}hud();return t.join(', ')}
function vqDone(id){const S=vqS(),q=VQI[id];delete S.a[id];S.d[id]=Date.now();const r=vqRew(q.rew);if(q.post){const ci=vqMem(id).ch||0;S.ev.push({at:Date.now()+(Array.isArray(q.post)?q.post[ci]:q.post).h*3600000,id,ci})}S.nx=Math.min(S.nx,Date.now()+20*60000);save();setTimeout(vqTick,50);return`Aufgabe geschafft: ${q.t}.${r?' Belohnung: '+r+'.':''}`}
function vqPost(e){const q=VQI[e.id];if(!q||!q.post)return;const p=Array.isArray(q.post)?q.post[e.ci||0]:q.post;const r=vqRew({...(p.rew||{}),dk:p.dk,lk:p.lk});letter({k:'letter',from:p.from,sub:p.sub,txt:vt(p.txt,e.id)+(r?` Beigelegt: ${r}.`:'')})}
// Jemanden ansprechen: offene Gesprächs-Schritte erledigen
function vqMeet(p){const S=vqS(),out=[];for(const id of Object.keys(S.a)){let st=vqStep(id),n=0;while(st&&st.k==='go'&&st.w===p&&n++<4){out.push(vt(st.s,id));if(st.tr){const an=A(vqMem(id).aid);if(an){an.trust=Math.min(100,an.trust+st.tr);out.push(`${an.name}: +${st.tr} Vertrauen.`)}}const d=vqAdv(id);if(d){out.push(d);break}st=vqStep(id)}}if(out.length){save();labels()}return out}
// Was eine Person gerade von dir will (Markierung)
function vqNeed(p){const S=vqS();if(S.o.some(id=>VQI[id].w===p))return'!';for(const id in S.a){const st=vqStep(id);if(st&&st.w===p&&st.k!=='wait'&&st.k!=='find')return'?'}return''}
function vqFinds(sc){const S=vqS(),L=[];for(const id in S.a){const st=vqStep(id);if(st&&st.k==='find'&&st.sc===sc)L.push({id,st})}return L}
function nfree(sc,x,y){const g=grid(sc);if(freeAt(g,x,y))return[x,y];let b=null,bd=1e9;for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++)if(!g.b[j*g.w+i]){const px=i*CS+CS/2,py=j*CS+CS/2,d=(px-x)**2+(py-y)**2;if(d<bd){bd=d;b=[px,py]}}return b||[x,y]}

/* ---------- Dialoge ---------- */
const VPC={};function vqPor(p){if(VPC[p])return VPC[p];const v=VN[p],lk=v.lk||INK[v.s].lk,h=human(lk,0),c=cv(54,66),x=c.getContext('2d');x.imageSmoothingEnabled=false;Rr(x,'#f4e3c1',0,0,54,66);x.drawImage(h,0,0,h.width,h.height,0,-6,54,84);return VPC[p]=c.toDataURL()}
const VTALK={brandt:[['„Früher bin ich Lokomotiven gefahren. Heute fahren sie bei mir im Wohnzimmer im Kreis.“'],['„Vögel füttert man nicht mit Brot. Merk dir das.“'],['„Heute waren schon drei Meisen am Vogelhaus!“','vogel'],['„Gestern war ich wieder mit {an@gassi} unterwegs. In Gedanken jedenfalls.“','gassi']],
mia:[['„Wusstest du, dass Igel über 5000 Stacheln haben? Hab ich nachgelesen.“'],['„Wenn ich groß bin, habe ich zehn Hunde. Mindestens.“'],['„Himmel und Hölle? Ich bin schon bei der Sieben!“'],['„Mein Bild hängt bei Dr. Ahrens. Im echten Wartezimmer!“','mia2']],
petersen:[['„Im Dorf passiert mehr, als man denkt. Ich schreibe alles auf.“'],['„Zwei rechts, zwei links … Ach, jetzt hab ich mich verzählt.“'],['„Moritz schläft jetzt nur noch auf der Katzenminze.“','kater']],
okafor:[['„Hörst du das? Der Brunnen plätschert in F-Dur.“'],['„Die Dorfkapelle sucht immer Leute. Kannst du Tuba?“'],['„Die Leute fragen immer noch nach dem singenden Hund.“','konzert']]};
function vqTalkLine(p){const S=vqS(),L=(VTALK[p]||[]).filter(l=>!l[1]||S.d[l[1]]);const done=L.filter(l=>l[1]);const pool=done.length&&Math.random()<.5?done:L;return pool.length?vt(pick(pool)[0]):''}
function vqPart(p,talk){const S=vqS(),h=[];(D&&D.vqm||[]).forEach(m=>h.push(`<p class="msg">${esc(m)}</p>`));
 S.o.filter(id=>VQI[id].w===p).forEach(id=>{const q=VQI[id];h.push(`<div class="vqb"><b>${esc(q.t)}</b><p>${esc(vt(q.ask))}</p><div class="btns"><button class="px grn" data-a="vqok" data-v="${id}">Mach ich</button><button class="px alt" data-a="vqlater">Später</button></div></div>`)});
 for(const id in S.a){const st=vqStep(id),q=VQI[id];if(!st||st.w!==p)continue;
  if(st.k==='buy'||st.k==='pay'){const c=st.k==='buy'?st.c:st.n,has=st.k==='pay'&&st.r!=='taler'?G[st.r]:G.taler;h.push(`<div class="vqb"><b>${esc(q.t)}</b><p class="mut">${esc(vt(st.h,id))}</p><div class="btns"><button class="px grn" data-a="vqpay" data-v="${id}"${has<c?' disabled':''}>${esc(st.b||'Geben')} <small>${c} ${st.r==='herz'?'Herzen':st.r==='futter'?'Futter':'Taler'}</small></button></div></div>`)}
  if(st.k==='ani'){const L=G.an.filter(a=>st.sp.includes(a.sp)&&a.trust>=st.mt&&!a.kr);h.push(`<div class="vqb"><b>${esc(q.t)}</b><p class="mut">${esc(vt(st.h,id))}</p>${L.length?`<div class="alist">${L.map(a=>`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b><br><span class="mut">Vertrauen ${Math.round(a.trust)}</span></span><button class="px" data-a="vqani" data-v="${id}|${a.id}">Mitnehmen</button></div>`).join('')}</div>`:`<p class="mut">Gerade passt keins deiner Tiere${st.mt?` (es braucht ${st.mt} Vertrauen und muss gesund sein)`:''}. Kümmere dich um sie und komm dann wieder.</p>`}</div>`)}
  if(st.k==='ch')h.push(`<div class="vqb"><b>${esc(q.t)}</b><p>${esc(vt(st.q,id))}</p><div class="btns">${st.o.map((o,i)=>`<button class="px" data-a="vqch" data-v="${id}|${i}">${esc(vt(o[0],id))}</button>`).join('')}</div></div>`)}
 if(talk&&!h.length){const l=vqTalkLine(p);if(l)h.push(`<p>${esc(l)}</p>`)}return h.join('')}
DLG.vq=p=>{const v=VN[p];if(!v)return'';return`<div class="dh"><img class="por" src="${vqPor(p)}" alt=""><div><h2>${esc(v.n)}</h2><div class="mut">${esc(SH[v.h]?SH[v.h].n+', Lindenweg':'')}</div></div></div>${vqPart(p,1)}`};
const _o9_11=DLG.o9;DLG.o9=k=>{const h=_o9_11(k),p=SHOPN[k];if(!p||!h)return h;const q=vqPart(p,0);return q?`<div class="vqtop"><div class="dh"><img class="por" src="${vqPor(p)}" alt=""><div><h2>${esc(VN[p].n)}</h2></div></div>${q}</div>`+h:h};
H.vqok=id=>{const S=vqS();if(!S.o.includes(id))return;S.o=S.o.filter(x=>x!==id);S.a[id]={s:0,t0:Date.now()};const st=VQI[id].st[0];if(st.k==='wait')S.a[id].w=Date.now()+st.m*60000;save();D.vqm=[`Angenommen: ${VQI[id].t}. ${vt(st.h,id)}`];if(st.k==='go'&&st.w===VQI[id].w)D.vqm=D.vqm.concat(vqMeet(st.w));renderD();labels();vqPill()};
H.vqlater=()=>closeD();
H.vqpay=id=>{const st=vqStep(id);if(!st)return;const c=st.k==='buy'?st.c:st.n,r=st.k==='pay'?st.r:'taler';if(G[r]<c)return;G[r]-=c;hud();D.vqm=[vt(st.s,id)];const d=vqAdv(id);if(d)D.vqm.push(d);save();const nx=vqStep(id);if(nx&&nx.k==='go'&&nx.w===st.w)D.vqm=D.vqm.concat(vqMeet(st.w));renderD();labels();vqPill()};
H.vqani=v=>{const[id,aid]=v.split('|'),st=vqStep(id),a=A(Number(aid));if(!st||!a)return;const m=vqMem(id);m.an=a.name;m.aid=a.id;a.trust=Math.min(100,a.trust+(st.tr||0));a.lc=Date.now();D.vqm=[vt(st.s,id)+(st.tr?` ${a.name}: +${st.tr} Vertrauen.`:'')];const d=vqAdv(id);if(d)D.vqm.push(d);save();hud();renderD();labels();vqPill()};
H.vqch=v=>{const[id,i]=v.split('|'),st=vqStep(id);if(!st)return;const o=st.o[Number(i)],m=vqMem(id);m.ch=Number(i);m.chl=vt(o[0],id);D.vqm=[vt(o[1],id)];const d=vqAdv(id);if(d)D.vqm.push(d);save();const nx=vqStep(id);if(nx&&nx.k==='go'&&nx.w===st.w)D.vqm=D.vqm.concat(vqMeet(st.w));renderD();labels();vqPill()};
function vqFind(id){const st=vqStep(id);if(!st||st.k!=='find'||st.sc!==scene)return;const m=[vt(st.f,id)],d=vqAdv(id);if(d)m.push(d);save();openD('vqm');D.vqm=m;renderD();labels();vqPill()}
DLG.vqm=()=>`<h2>Dorf-Aufgabe</h2>${(D.vqm||[]).map(m=>`<p class="msg">${esc(m)}</p>`).join('')}<div class="btns"><button class="px alt" data-a="vql">Alle Aufgaben</button></div>`;
// Aufgabenbuch
function vqHint(id){const a=vqS().a[id],st=vqStep(id);if(!st)return'';let t=vt(st.h,id);if(st.k==='wait')t+=` Noch ${cdTxt(Math.max(0,a.w-Date.now()))}.`;if(st.w&&st.k!=='wait')t+=` (${VN[st.w].n}, ${vqWo(st.w)})`;return t}
DLG.vql=()=>{const S=vqS(),A2=Object.keys(S.a),n=Object.keys(S.d).length;return`<h2>Aufgaben im ${ortN()}</h2>${A2.length?`<div class="alist">${A2.map(id=>`<div class="arow"><img src="${vqPor(VQI[id].w)}" alt=""><span><b>${esc(VQI[id].t)}</b><br><span class="mut">${esc(vqHint(id))}</span></span></div>`).join('')}</div>`:'<p class="mut">Gerade hast du keine Aufgabe angenommen.</p>'}
${S.o.length?`<b>Wartet auf dich</b><div class="alist">${S.o.map(id=>`<div class="arow"><img src="${vqPor(VQI[id].w)}" alt=""><span><b>${esc(VN[VQI[id].w].n)}</b><br><span class="mut">braucht Hilfe. Zu finden ${esc(vqWo(VQI[id].w))}. Über dem Kopf steht ein Ausrufezeichen.</span></span></div>`).join('')}</div>`:''}
<p class="mut">Erledigt: ${n} von ${VQ.length}. Ab und zu bittet dich jemand Neues um Hilfe. Manches, was du tust, hat ein paar Tage später noch Folgen.</p>`};
H.vql=()=>openD('vql');
function vqPill(){const hd=$('#hud');if(!hd)return;let e=$('#vqp');if(!e){e=document.createElement('button');e.id='vqp';e.dataset.a='vql';hd.appendChild(e)}const gp=$('#gp');if(gp&&e.previousElementSibling!==gp)gp.after(e);const S=G&&G.vq;if(!S||!G.pl||!ORTO()||(G.intro!=null&&G.intro<3)){e.hidden=true;return}const A2=Object.keys(S.a);let t='';if(A2.length){const id=A2.find(i=>{const s=vqStep(i);return s&&s.k!=='wait'})||A2[0];t=vqHint(id).replace(/ \(.*\)$/,'')}else if(S.o.length)t=`${VN[VQI[S.o[0]].w].n} braucht Hilfe`;e.hidden=!t;e.textContent='Dorf: '+t}
(()=>{const st=document.createElement('style');st.textContent=`#vqp{display:block;margin-top:3px;font:inherit;font-size:12px;background:rgba(42,29,21,.82);color:#fbefd2;border:2px solid #7fb069;padding:1px 8px;cursor:pointer;max-width:60vw;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#vqp[hidden]{display:none}.vqb{border:2px solid #d8c08a;background:#fbf3e0;padding:6px 8px;margin:6px 0}.vqb p{margin:4px 0}.vqtop{border-bottom:2px dashed #d8c08a;margin-bottom:8px;padding-bottom:4px}`;document.head.appendChild(st)})();
const _menu11=DLG.menu;DLG.menu=v=>{const h=_menu11(v);return ORTO()?h.replace('<button class="px" data-a="env">','<button class="px" data-a="vql">Aufgaben im Dorf</button><button class="px" data-a="env">'):h};
setInterval(vqTick,5000);setTimeout(vqTick,1500);

/* ---------- Lindenweg zeichnen ---------- */
function laneHouse(x,R,i){const X0=R.x-48,W=96,Y0=314,S=season(),wy=344;Rr(x,'rgba(0,0,0,.16)',X0+4,404,W,5);Rr(x,R.w,X0,wy,W,62);for(let j=wy+4;j<406;j+=5)Rr(x,'rgba(0,0,0,.05)',X0,j,W,1);Rr(x,shade(R.w,-.25),X0,400,W,6);
 roofT(x,X0,Y0,W,30,R.r,6);const cx=X0+W-26;Rr(x,'#8a4a3a',cx,Y0-8,9,16);Rr(x,'#6a3a2a',cx-1,Y0-9,11,2);if(S==='wi')Rr(x,'#ffffff',cx-1,Y0-11,11,2);
 win(x,X0+10,356,14,14,R.sh,1);win(x,X0+W-24,356,14,14,R.sh,1);
 Rr(x,'#5a3820',R.x-10,372,20,34);Rr(x,shade(R.sh,-.15),R.x-8,374,16,32);Rr(x,shade(R.sh,-.3),R.x-6,377,12,10);Rr(x,shade(R.sh,-.3),R.x-6,390,12,12);dot(x,'#f2c94c',R.x+4,390,2,2);Rr(x,'#9a9488',R.x-13,404,26,3);
 Rr(x,'#5a3820',R.x-11,364,22,6);Rr(x,'#f4e3c1',R.x-10,365,20,4);for(let k=0;k<5;k++)dot(x,'#5a3820',R.x-7+k*3,366,2,2);
 Rr(x,'#2a2a30',R.x+12,376,3,5);Rr(x,'#ffe08a',R.x+12.5,377,2,3);
 if(S==='wi'){x.strokeStyle='#2f6b3a';x.lineWidth=2;x.beginPath();x.arc(R.x,382,3.5,0,7);x.stroke();dot(x,'#c8462c',R.x-1,385,3,2)}
 // Beete an der Hauswand
 [[X0+4,R.x-14],[R.x+14,X0+W-4]].forEach(([a,b])=>{Rr(x,'#6b4428',a,401,b-a,4);if(S==='wi')Rr(x,'#ffffff',a,400,b-a,2);else for(let k=a+1;k<b-1;k+=4){E(x,'#3d8445',k+1,400,2.2,2);dot(x,['#e8556a','#f2c94c','#c9a6d8','#f4f0e9'][(k+i)%4],k,398,2,2)}});
 // Garten: Weg, Zaun, Briefkasten
 for(let j=407;j<436;j+=4)Rr(x,'#d6c39a',R.x-6+(j%8?1:0),j,12,3);
 picket(x,X0-4,R.x-12,422);picket(x,R.x+13,X0+W+6,422);Rr(x,'#8a5a34',R.x-14,418,3,16);Rr(x,'#8a5a34',R.x+11,418,3,16);
 Rr(x,'#3a3a40',R.x+20,424,2,12);Rr(x,R.sh,R.x+16,418,10,7);Rr(x,shade(R.sh,-.2),R.x+16,424,10,1);Rr(x,'#c8462c',R.x+26,418,1,4);
 if(i===0){Rr(x,'#6b4428',X0+14,406,2,16);Rr(x,'#c98a52',X0+9,402,12,6);Pg(x,'#5a6a8a',[X0+7,403,X0+23,403,X0+15,397]);dot(x,'#e8c26a',X0+11,408,8,1)}
 if(i===1){E(x,'#c8462c',X0+20,415,3,3);dot(x,'#f4f0e9',X0+19,414,1,1);[[0,'#f2b8cc'],[1,'#a8d0f0'],[2,'#f2e27a'],[3,'#f2b8cc'],[4,'#c9e8a8']].forEach(([k,c])=>{x.strokeStyle=c;x.lineWidth=1;x.strokeRect(R.x+30+(k%2)*9,442+Math.floor(k/2)*5.5,8,5)});ptxt(x,'7',R.x+48,443,'#f4f0e9');x.strokeStyle='#5a5a6a';x.lineWidth=1.5;x.beginPath();x.arc(X0+W-12,429,4,0,7);x.arc(X0+W+1,429,4,0,7);x.stroke();Rr(x,'#c8462c',X0+W-12,425,12,2)}
 if(i===2){Rr(x,'#6b4428',X0+8,404,2,16);Rr(x,'#6b4428',X0+38,404,2,16);x.strokeStyle='#8a8f9a';x.lineWidth=1;x.beginPath();x.moveTo(X0+9,406);x.quadraticCurveTo(X0+24,410,X0+39,406);x.stroke();[[12,'#c8462c'],[19,'#7a5aa0'],[26,'#3d8445'],[32,'#f2c94c']].forEach(([o,c])=>{Rr(x,c,X0+o,407,5,6);Rr(x,shade(c,-.2),X0+o,409,5,1)})}
 if(i===3){E(x,'#4a5a6a',X0+W-14,414,6,3);Rr(x,'#4a5a6a',X0+W-20,404,12,10);Rr(x,'#6a7a8a',X0+W-20,404,12,2);Rr(x,'#3a4a5a',X0+W-20,409,12,1);[0,3,6].forEach(o=>Rr(x,'#c8c8d0',X0+12+o,358+o%2,1,6+o/3))}}
function bushRow(x,a,b,y,r){const S=season();for(let i=a;i<b;i+=9){const c=S==='wi'?'#e6eef4':S==='he'?'#8e8a3a':'#3d7a3a';E(x,'rgba(0,0,0,.12)',i+4,y+6,6,2);E(x,c,i+4,y,6,6);E(x,S==='wi'?'#ffffff':S==='he'?'#b8a44a':'#5a9a4a',i+2,y-2,3,2.5);if(S!=='wi'&&r()<.25)dot(x,S==='fr'?'#f2b8cc':'#e8556a',i+5,y-1,2,2)}}
function bigTree(x,a,b){const S=season();E(x,'rgba(0,0,0,.18)',a,b+1,18,5);Rr(x,'#5a3820',a-4,b-26,8,26);Rr(x,'#6b4428',a-2,b-26,3,26);const g=S==='wi'?['#3a5a46','#4a6a56','#ffffff']:S==='he'?['#c8702e','#e09a3a','#a8562a']:['#3d7a3a','#5a9a4a','#2f6a32'];E(x,g[0],a,b-40,24,18);E(x,g[1],a-8,b-46,12,9);E(x,g[0],a+10,b-34,12,9);E(x,g[2],a+6,b-50,8,5);if(S==='wi'){E(x,'#ffffff',a-6,b-54,12,4);E(x,'#ffffff',a+12,b-42,7,3)}}
const _ortBg11=ortBg;ortBg=function(){const c=_ortBg11(),x=c.getContext('2d'),m=MAPS2.ort,r=rng(1107),S=season();
 grassFill(x,4,300,m.w-8,m.h-300,r,GSA());Rr(x,'#8f8676',0,298,m.w,3);Rr(x,'#b8ae9a',0,300,m.w,2);
 const sand='#dcc79a',se='#c4ad7c';if(typeof lanePaths==='function'&&HDON())lanePaths(x,r);else{Rr(x,sand,0,440,m.w,20);Rr(x,se,0,440,m.w,1);Rr(x,se,0,459,m.w,1);[[168,192],[628,652]].forEach(([a,b])=>{Rr(x,sand,a,302,b-a,140);Rr(x,se,a,302,1,138);Rr(x,se,b-1,302,1,138)});
 for(let i=0;i<120;i++){const px=r()*m.w|0,py=441+r()*18|0;dot(x,r()<.5?se:'#e8d6ac',px,py,2,1)}}if(S==='wi')for(let i=0;i<m.w;i+=7)dot(x,'#ffffff',i+(r()*4|0),441+(r()*17|0),3,1);
 // Teich
 E(x,'#8a8f7a',PND[0],PND[1],48,23);const w=S==='wi';E(x,w?'#cfe6f2':'#4f8ac0',PND[0],PND[1],44,20);E(x,w?'#e6f4fa':'#6aa4d8',PND[0]-10,PND[1]-6,20,6);if(w){x.strokeStyle='#ffffff';x.lineWidth=1;x.beginPath();x.moveTo(PND[0]-20,PND[1]+4);x.lineTo(PND[0]+6,PND[1]-2);x.lineTo(PND[0]+22,PND[1]+6);x.stroke()}
 for(let k=0;k<14;k++){const t=k/14*Math.PI*2,px=PND[0]+Math.cos(t)*47,py=PND[1]+Math.sin(t)*22;E(x,'#a8a090',px,py,4,2.5);E(x,'#c4bcaa',px-1,py-1,2,1)}
 if(!w)[[-40,-6],[-36,4],[38,8],[42,-2]].forEach(([a,b])=>{for(let q=0;q<3;q++)Rr(x,'#5a7a3a',PND[0]+a+q*2,PND[1]+b-8-q%2*2,1,8+q%2*2);Rr(x,'#6b4428',PND[0]+a+2,PND[1]+b-10,2,3)});if(!w){E(x,'#5a9a4a',PND[0]+14,PND[1]+6,5,2);E(x,'#5a9a4a',PND[0]-18,PND[1]+10,4,1.6);dot(x,'#f2b8cc',PND[0]+13,PND[1]+5,2,1)}
 // Dorflinde und Bank
 bigTree(x,354,360);const bx=470,by=412;E(x,'rgba(0,0,0,.15)',bx,by+1,13,2);Rr(x,'#6b4428',bx-10,by-6,2,6);Rr(x,'#6b4428',bx+8,by-6,2,6);Rr(x,'#a8693a',bx-12,by-8,24,3);Rr(x,'#c98a52',bx-12,by-8,24,1);Rr(x,'#8a5a34',bx-12,by-15,24,2);Rr(x,'#8a5a34',bx-12,by-12,24,2);
 // Häuser
 SH.forEach((R,i)=>laneHouse(x,R,i));
 // Ränder: Bäume links/rechts, Hecke unten
 tree(x,22,396);tree(x,808,396);bushRow(x,4,m.w-4,468,r);
 // Laternen am Weg
 [[204,436],[616,436]].forEach(([a,b])=>{Rr(x,'#2a2a30',a-1,b-26,3,26);Rr(x,'#2a2a30',a-4,b-1,9,2);Rr(x,'#ffe08a',a-3,b-32,7,6);Rr(x,'#2a2a30',a-.5,b-32,1,6);Pg(x,'#2a2a30',[a-4,b-32,a+5,b-32,a+.5,b-36]);if(S==='wi')Rr(x,'#c8462c',a-3,b-22,7,3)});
 // Blumen im Gras
 if(S!=='wi')for(let i=0;i<40;i++){const px=4+r()*(m.w-8)|0,py=306+r()*130|0;if(SH.some(R=>Math.abs(px-R.x)<56&&py>306&&py<436)||Math.hypot((px-PND[0])/52,(py-PND[1])/27)<1||(px>160&&px<200)||(px>620&&px<660))continue;dot(x,['#f4f0e9','#f2e27a','#e8939e','#c9a6d8'][i%4],px,py,2,2);dot(x,'#3d8445',px,py+2,1,2)}
 Rr(x,'#5a3820',0,300,4,m.h-300);Rr(x,'#5a3820',m.w-4,300,4,m.h-300);
 return c};
const _solids11=solids;solids=function(s){if(s==='ort'){const R=_solids11(s).filter(r=>!(r[1]>=290&&r[3]<=301));R.push([0,300,4,480],[816,300,820,480],[0,462,820,480]);SH.forEach(H2=>{const X0=H2.x-48;R.push([X0-2,306,X0+98,405],[X0-6,423,H2.x-13,433],[H2.x+13,423,X0+102,433],[H2.x+16,418,H2.x+26,426])});R.push([PND[0]-46,PND[1]-18,PND[0]+46,PND[1]+20],[336,344,360,362],[458,404,482,412],[16,390,28,398],[802,390,814,398]);return R}
 if(/^hm\d$/.test(s))return hmSol(Number(s[2]));return _solids11(s)};
LIGHTS.ort=LIGHTS.ort.concat([[204,404,34],[616,404,34]]);SH.forEach(R=>LIGHTS.ort.push([R.x-31,363,22],[R.x+31,363,22],[R.x,384,20]));

/* ---------- Häuser von innen ---------- */
const HMW=[['#e8dcc0','#dccca8'],['#f4dcd0','#ecc8b8'],['#dfe8d4','#cddcc0'],['#d8e0ec','#c4d0e0']];
function hmSol(i){const R=[[0,0,352,72],[0,0,6,176],[346,0,352,176],[0,170,156,176],[196,170,352,176],[6,72,74,96],[96,108,150,130]];if(i===0)R.push([232,98,332,132],[282,72,346,90]);if(i===1)R.push([270,72,340,98],[290,130,330,150]);if(i===2)R.push([262,96,302,124],[282,72,346,90]);if(i===3)R.push([250,72,340,104],[300,130,330,150]);return R}
function hmBg(s){const i=Number(s[2]),c=RB[s]||(RB[s]=cv(352,176)),x=c.getContext('2d'),r=rng(500+i),[w1,w2]=HMW[i];x.clearRect(0,0,352,176);
 Rr(x,w1,0,0,352,72);for(let a=0;a<352;a+=12)for(let b=4;b<60;b+=12)dot(x,w2,a+(b/12%2)*6,b,3,3);Rr(x,'#8a5a34',0,62,352,8);Rr(x,'#6b4428',0,70,352,2);
 for(let j=72;j<176;j+=7){Rr(x,j/7%2?'#c8985e':'#bc8c54',0,j,352,7);Rr(x,'#a8783e',0,j,352,1);for(let a=(j*13)%40;a<352;a+=40)Rr(x,'#a8783e',a,j,1,7)}
 win(x,150,14,22,22);win(x,180,14,22,22);Rr(x,'#c8462c',146,12,4,28);Rr(x,'#c8462c',202,12,4,28);Rr(x,'#e8604a',146,12,60,3);
 // Küche
 Rr(x,'#e8e4dc',6,40,68,32);Rr(x,'#8a5a34',6,72,68,22);Rr(x,'#a8693a',6,72,68,3);Rr(x,'#3a3a40',12,74,20,6);E(x,'#2a2a30',17,76,3,1.5);E(x,'#2a2a30',27,76,3,1.5);Rr(x,'#bfe0f0',42,44,20,14);Rr(x,'#5a3820',42,44,20,1);Rr(x,'#c8462c',46,66,8,6);Rr(x,'#e8e4dc',58,64,10,8);for(let k=0;k<4;k++)Rr(x,'#6b4428',12+k*14,84,10,1);
 // Teppich, Tisch, Stühle
 E(x,['#a84a3a','#4f7fc0','#7a5aa0','#c8862c'][i],176,138,60,22);E(x,'#f4e3c1',176,138,52,18);E(x,['#c8604a','#6a9ad8','#9a7ab8','#e8a64a'][i],176,138,44,14);
 Rr(x,'rgba(0,0,0,.15)',98,128,54,4);Rr(x,'#8a5a34',96,108,54,18);Rr(x,'#a8693a',96,108,54,3);Rr(x,'#6b4428',98,124,3,6);Rr(x,'#6b4428',145,124,3,6);Rr(x,'#f4f0e9',112,106,22,4);E(x,'#f4f0e9',123,106,5,2);Rr(x,'#6b4428',84,112,8,14);Rr(x,'#6b4428',154,112,8,14);
 // Tür
 Rr(x,'#6b4428',156,170,40,6);Rr(x,'#8a5a34',158,166,36,4);Rr(x,'#5f8a3a',160,160,32,6);Rr(x,'#7fa85a',160,160,32,1);
 // Pflanze, Uhr, Bilder
 Pg(x,'#b5603a',[12,146,26,146,24,160,14,160]);E(x,'#3d8445',19,140,9,8);E(x,'#5a9a4a',15,136,4,4);Rr(x,'#5a3820',100,16,20,26);E(x,'#f4f0e9',110,24,6,6);Rr(x,'#2a1d15',110,20,1,4);Rr(x,'#2a1d15',110,24,3,1);Rr(x,'#5a3820',226,20,28,20);Rr(x,'#bfe0f0',228,22,24,16);E(x,'#5a9a4a',240,34,10,4);
 if(i===0){Rr(x,'#5a3820',282,20,64,50);for(let k=0;k<3;k++){Rr(x,'#6b4428',284,34+k*14,60,2);for(let q=0;q<9;q++)Rr(x,['#8a3a2a','#3a5a8a','#5a7a3a','#c8a64a'][(q+k)%4],286+q*6.5,24+k*14,5,10)}
  Rr(x,'rgba(0,0,0,.15)',234,130,100,4);Rr(x,'#6b4428',232,98,100,32);Rr(x,'#5a8a4a',234,100,96,26);x.strokeStyle='#8a8f9a';x.lineWidth=2;x.beginPath();x.ellipse(282,113,40,9,0,0,7);x.stroke();Rr(x,'#c8462c',256,104,6,5);Rr(x,'#f4f0e9',300,103,8,6);Pg(x,'#5a6a8a',[298,103,310,103,304,98]);E(x,'#3d7a3a',246,118,3,3);E(x,'#3d7a3a',318,108,3,3);
  Rr(x,'#c8a64a',70,22,1,10);x.strokeStyle='#c8a64a';x.lineWidth=1;x.beginPath();x.arc(70,40,8,Math.PI,0);x.stroke();for(let k=0;k<5;k++)Rr(x,'#c8a64a',62+k*4,40,1,10);Rr(x,'#c8a64a',61,50,18,2)}
 if(i===1){Rr(x,'#e8556a',272,72,66,24);Rr(x,'#f4f0e9',272,72,66,4);Rr(x,'#c8a06a',276,80,58,16);[[290,32,'#f2b8cc'],[306,28,'#a8d0f0'],[322,34,'#f2e27a'],[262,36,'#c9e8a8']].forEach(([a,b,cc])=>{Rr(x,'#f4f0e9',a,b,12,10);dot(x,cc,a+2,b+2,8,6);dot(x,'#3a2a1c',a+4,b+4,1,1)});Rr(x,'#4f7fc0',292,132,36,16);Rr(x,'#6a9ad8',292,132,36,3);E(x,'#c8462c',300,128,4,4);Rr(x,'#f2c94c',312,124,8,8);Rr(x,'#5f8a3a',318,128,6,4)}
 if(i===2){Rr(x,'#7a5aa0',262,96,40,24);Rr(x,'#9a7ab8',264,98,36,8);Rr(x,'#5a3a80',262,92,40,8);Rr(x,'#5a3a80',260,96,4,24);Rr(x,'#5a3a80',300,96,4,24);Pg(x,'#c98a52',[308,118,326,118,324,128,310,128]);E(x,'#c8462c',313,116,4,3);E(x,'#3d8445',320,115,4,3);Rr(x,'#8a5a34',282,72,64,18);Rr(x,'#a8693a',282,72,64,2);Rr(x,'#3a3a40',296,62,22,12);Rr(x,'#e8e4dc',300,64,14,6);Rr(x,'#f4f0e9',324,64,14,10);for(let k=0;k<3;k++)Rr(x,'#c9a6d8',326,66+k*3,10,1)}
 if(i===3){Rr(x,'#2a1d15',250,72,90,30);Rr(x,'#3a2a22',252,74,86,24);Rr(x,'#f4f0e9',252,92,86,6);for(let k=0;k<22;k++)Rr(x,'#2a1d15',254+k*4,92,1,6);for(let k=0;k<15;k++)if(k%7!==2&&k%7!==6)Rr(x,'#2a1d15',256+k*5.6,92,2,3);Rr(x,'#f4f0e9',284,78,22,10);Rr(x,'#2a1d15',290,80,10,1);Rr(x,'#2a1d15',290,83,10,1);
  Rr(x,'#c8a64a',290,30,20,4);E(x,'#c8a64a',312,32,4,5);Rr(x,'#c8a64a',296,34,2,4);Rr(x,'#c8a64a',301,34,2,4);Rr(x,'#5a3820',300,130,30,20);Rr(x,'#2a2a30',302,128,26,6);E(x,'#1a1210',315,131,10,2.5);E(x,'#c8462c',315,131,3,1)}
 return c}
const _roomBg11=roomBg;roomBg=function(s){return s&&/^hm\d$/.test(s)?hmBg(s):_roomBg11(s)};
for(let i=0;i<4;i++)LIGHTS['hm'+i]=[[176,100,120],[176,30,50]];
const _spawnFor11=spawnFor;spawnFor=function(to,from){if(/^hm\d$/.test(to||''))return[176,150];if(to==='ort'&&/^hm\d$/.test(from||''))return[SH[Number(from[2])].x,414];return _spawnFor11(to,from)};
const vqOut=()=>!isNight();function npcHere(p,s){return s==='ort'?vqOut():!vqOut()}
function resPos(p){const v=VN[p],R=SH[v.h];if(p==='mia')return[R.x+38,452];return[R.x-24,418]}
const _objs11=objs;objs=function(s){if(s&&/^hm\d$/.test(s)){const i=Number(s[2]),p=SH[i].p,O=[];if(npcHere(p,s))O.push({rc:[166,72,186,104],ap:[176,114],lab:(vqNeed(p)?vqNeed(p)+' ':'')+VN[p].n,lp:[176,64],a:'vq',v:p});const fx=HMX[i];O.push({rc:fx.rc,ap:fx.ap,lab:fx.n(),lp:fx.lp,a:'hmx',v:String(i)});O.push({rc:[150,160,202,176],ap:[176,166],lab:'Raus',lp:[176,156],a:'enter',v:'ort'});vqFinds(s).forEach(f=>O.push(vqFO(s,f)));return O}
 const O=_objs11(s);
 if(s==='ort'){O.forEach(o=>{if(o.a==='enter'&&/^in_/.test(o.v)){const n=vqNeed(SHOPN[o.v.slice(3)]);if(n)o.lab=n+' '+o.lab}});SH.forEach((R,i)=>{const p=R.p,n=vqNeed(p);O.push({rc:[R.x-48,306,R.x+48,404],ap:[R.x,414],lab:(npcHere(p,'hm'+i)&&n?n+' ':'')+R.n,lp:[R.x,334],a:'enter',v:'hm'+i});if(npcHere(p,'ort')){const[px,py]=resPos(p);O.push({rc:[px-9,py-28,px+9,py+2],ap:[px,py+3],lab:(n?n+' ':'')+VN[p].n,lp:[px,py-36],a:'vq',v:p})}})}
 if(s&&s.startsWith('in_')){const p=SHOPN[s.slice(3)],n=vqNeed(p);O.forEach(o=>{if(o.a==='o9'&&n)o.lab=n+' '+o.lab})}
 if(s==='hof'&&ORTO()){const S=vqS(),any=S.o.length||Object.keys(S.a).some(id=>{const st=vqStep(id);return st&&st.k!=='wait'&&!(st.k==='find'&&st.sc==='hof')});if(any)O.forEach(o=>{if(o.a==='enter'&&o.v==='ort'&&!/!/.test(o.lab))o.lab+=' · !'})}
 vqFinds(s).forEach(f=>O.push(vqFO(s,f)));return O};
function vqFO(s,f){const[x,y]=f.st.p,ap=nfree(s,x,y+8);return{rc:[x-10,y-14,x+10,y+6],ap,lab:f.st.pl?'Plakat aufhängen':'Etwas glitzert',lp:[x,y-20],a:'vqf',v:f.id}}
const HMX=[{n:()=>'Modelleisenbahn',rc:[232,96,332,132],ap:[282,140],lp:[282,90]},{n:()=>vqOut()?'Selin Kaya':'Selin Kaya',rc:[40,80,64,110],ap:[52,112],lp:[52,72]},{n:()=>'Moritz',rc:[196,124,224,146],ap:[210,154],lp:[210,118]},{n:()=>'Klavier',rc:[250,72,340,104],ap:[296,112],lp:[296,66]}];
const HMXT=[['„Tschuff, tschuff.“ Ein kleiner Zug fährt seine Runden. Auf einem winzigen Schild steht „Lindenweg Hbf“.','Im Käfig am Fenster schimpft der Wellensittich Paul: „Brandt! Brandt!“'],['„Hallo! Mia ist draußen, wie immer. Wenn du sie suchst: einfach der Kreide nach.“','„Mia schläft schon. Zum Glück, sonst würde sie dir jetzt alles über Igel erzählen.“'],['Moritz liegt auf dem Teppich und blinzelt dich an. Er sieht nicht so aus, als würde er sich heute noch bewegen.','Moritz schnurrt so laut, dass die Teetassen klirren.'],['Auf dem Notenständer liegt „Polka für Pfoten“. Du drückst eine Taste. Von irgendwo ruft jemand: „Das war ein Cis!“','Eine alte Platte liegt auf dem Plattenspieler: „Blasmusik am Brunnen, Folge 3“.']];
DLG.hmx=v=>{const i=Number(v);if(i===2&&moritzGone())return`<h2>Moritz</h2><p>Das Körbchen ist leer. Frau Petersen hat eine Decke hineingelegt, falls er zurückkommt.</p>`;const T=HMXT[i];return`<h2>${esc(HMX[i].n())}</h2><p>${esc(i===1?T[vqOut()?0:1]:pick(T))}</p>`};
const moritzGone=()=>{const a=vqS().a.kater;return!!a&&a.s<2};
const _act11=act;act=function(o){if(o.a==='vq'){const t=vqMeet(o.v);openD('vq',o.v);if(D){D.vqm=t;renderD()}return}if(o.a==='vqf'){vqFind(o.v);return}if(o.a==='hmx'){openD('hmx',o.v);return}if(o.a==='o9'&&SHOPN[o.v]){const t=vqMeet(SHOPN[o.v]);openD('o9',o.v);if(D&&t.length){D.vqm=t;renderD()}return}return _act11(o)};
const _cl11=closeD;closeD=function(){if(D)D.vqm=null;return _cl11.apply(this,arguments)};

/* ---------- Leben: Bewohner, Enten, Rauch, Musik, Markierungen ---------- */
function bub(x0,y0,ch,b){const y=y0+b;Rr(X,'#2a1d15',x0-5,y-11,11,12);Rr(X,ch==='!'?'#f2c94c':'#8fd07a',x0-4,y-10,9,10);Pg(X,'#2a1d15',[x0-2,y+1,x0+2,y+1,x0,y+4]);if(ch==='!'){Rr(X,'#2a1d15',x0-.5,y-8,2,5);Rr(X,'#2a1d15',x0-.5,y-2,2,1.5)}else{Rr(X,'#2a1d15',x0-2,y-8,4,1.5);Rr(X,'#2a1d15',x0+1,y-7,1.5,2);Rr(X,'#2a1d15',x0-.5,y-5,2,1.5);Rr(X,'#2a1d15',x0-.5,y-2,2,1.5)}}
function spark(x0,y0,now,pl){const t=now/300;if(pl){Rr(X,'#2a1d15',x0-5,y0-12,11,13);Rr(X,'#f4f0e9',x0-4,y0-11,9,11);Rr(X,'#3a9a5a',x0-2,y0-9,5,2);Rr(X,'#9a9488',x0-3,y0-5,7,1);Rr(X,'#9a9488',x0-3,y0-3,5,1)}for(let k=0;k<3;k++){const a=t+k*2.1,r=4+Math.sin(t*1.3+k)*2,px=x0+Math.cos(a)*r,py=y0-4+Math.sin(a)*r*.6;if(Math.sin(t*2+k)>-.3){dot(X,'#fff6c2',px-1,py,3,1);dot(X,'#fff6c2',px,py-1,1,3)}}}
const DK11={t:0};
const _ml11=moreList;moreList=function(list){_ml11(list);const now=performance.now(),b=Math.round(Math.sin(now/220)*1.5);
 vqFinds(scene).forEach(f=>{const[x,y]=f.st.p;list.push({y:y,f:()=>spark(x,y,now,f.st.pl)})});
 if(scene==='ort'){const S=season(),out=vqOut();
  SH.forEach((R,i)=>{const p=R.p,n=vqNeed(p);if(npcHere(p,'ort')){const[px,py]=resPos(p),hop=p==='mia'?Math.abs(Math.round(Math.sin(now/260)*3)):0;list.push({y:py,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(px-5,py-1,10,2);const h=human(VN[p].lk,p==='mia'?(Math.floor(now/260)%2):0);X.drawImage(h,Math.round(px-9),Math.round(py-27-hop));if(n)bub(px,py-31-hop,n,b)}})}else if(n&&npcHere(p,'hm'+i))list.push({y:500,f:()=>bub(R.x,368,n,b)});
   if(i===3&&out&&phase()!=='morgen'&&Math.floor(now/4000)%3!==2){for(let k=0;k<3;k++){const t=((now/1000)+k*.9)%2.7,nx=R.x+36+Math.sin(t*3)*4+k*3,ny=352-t*12;list.push({y:0,f:()=>{X.globalAlpha=Math.max(0,1-t/2.7);Rr(X,'#2a1d15',nx,ny,1,5);E(X,'#2a1d15',nx-1,ny+5,1.6,1.2);Rr(X,'#2a1d15',nx,ny,3,1);X.globalAlpha=1}})}}});
  for(const k in SHOPN){const n=vqNeed(SHOPN[k]);if(n)list.push({y:500,f:()=>bub(OB[k].x,72,n,b)})}
  // Rauch aus den Schornsteinen
  const ch=SH.map(R=>[R.x+48-26+4,304]).concat(Object.keys(OB).map(k=>typeof SHC==='function'&&SHC(k)||[OB[k].x+52-30+4,0]));{const ph=phase(),pr=ph==='nacht'?.75:ph==='abend'?.7:ph==='morgen'?.55:(S==='wi'||S==='he')?.4:.15,sl=Math.floor(Date.now()/1200000);list.push({y:0,f:()=>{ch.forEach(([cx,cy],j)=>{if(hdH(j+1,sl,7)>pr)return;for(let k=0;k<5;k++){const t=((now/1000)*.6+k*.7+j*.37)%3.5;X.globalAlpha=.5*(1-t/3.5);E(X,ph==='nacht'?'#c8cad8':'#e8e8ec',cx+Math.sin(t*2+j)*3+t*2,cy-t*10,2+t*1.2,1.8+t);}});X.globalAlpha=1}})}
  // Enten auf dem Teich
  if(S!=='wi')for(let k=0;k<3;k++){const t=now/9000*(k%2?1:-1)+k*2.1,dx=PND[0]+Math.cos(t)*(28-k*6),dy=PND[1]+Math.sin(t)*(10-k*2),fl=Math.sin(t)*(k%2?1:-1)>0;list.push({y:dy,f:()=>{E(X,'rgba(255,255,255,.35)',dx,dy+2,6,1.5);E(X,k?'#8a6a4a':'#f4f0e9',dx,dy,4,2.5);const hx=dx+(fl?-3:3);E(X,k===1?'#2f6a3a':k?'#8a6a4a':'#f4f0e9',hx,dy-3,2,2);dot(X,'#e8a23a',hx+(fl?-3:2),dy-3,2,1);dot(X,'#2a1d15',hx+(fl?-1:0),dy-4,1,1)}})}
  // Moritz auf dem Zaun
  if(out&&!moritzGone()){const R=SH[2];list.push({y:424,f:()=>{const c=Object.keys(COATS.cat).find(q=>q==='rot')||Object.keys(COATS.cat)[0],sp=aSpr('cat',c,'sit',0,0);X.drawImage(sp,Math.round(R.x+30-sp.width/2),Math.round(423-sp.height+2))}})}
 }
 if(scene&&scene.startsWith('in_')){const p=SHOPN[scene.slice(3)],n=vqNeed(p);if(n)list.push({y:500,f:()=>bub(176,36,n,b)});if(scene==='in_baeck')list.push({y:93,f:()=>{Rr(X,'#c8d8e0',226,78,12,14);Rr(X,'#e8f2f6',227,79,3,12);Rr(X,'#f4ead0',227,84,10,7);Rr(X,'#8a5a34',225,76,14,3);const bb=Math.floor(now/500)%3;dot(X,'#ffffff',229+bb*2,85-bb,1,1)}})}
 if(scene&&/^hm\d$/.test(scene)){const i=Number(scene[2]),p=SH[i].p;
  if(npcHere(p,scene)){const n=vqNeed(p);list.push({y:100,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(171,99,10,2);X.drawImage(human(VN[p].lk,0),167,73);if(n)bub(176,42,n,b)}})}
  if(i===1)list.push({y:100,f:()=>X.drawImage(human({hair:'#2a1d15',skin:'#d8a47a',shirt:'#4f7f3a',pants:'#3a3a50',fem:1,dress:'#4f7f3a'},0),43,74)});
  if(i===0){const t=now/1400;list.push({y:150,f:()=>{for(let k=0;k<3;k++){const a=t-k*.18,tx=321+Math.cos(a)*15,ty=118+Math.sin(a)*24;Rr(X,k?'#3a5a8a':'#c8462c',tx-3,ty-4,6,4);Rr(X,'#2a2a30',tx-3,ty,6,1)}if(Math.floor(now/600)%2)E(X,'#f4f0e9',321+Math.cos(t)*15,118+Math.sin(t)*24-7,2,1.5)}})}
  if(i===2&&!moritzGone())list.push({y:147,f:()=>{const c=Object.keys(COATS.cat).find(q=>q==='rot')||Object.keys(COATS.cat)[0],sp=aSpr('cat',c,isNight()?'sleep':'sit',0,0);X.drawImage(sp,Math.round(316-sp.width/2),Math.round(147-sp.height))}})}
};
// Leute auf dem Lindenweg
const LW=[{l:{hair:'#7a3a1a',skin:'#f0c8a0',shirt:'#f2c94c',pants:'#2a3a6a',fem:1,dress:'#2a3a6a'},x:60,y:450,d:1,v:22,bag:1},{l:{hair:'#3a2a22',skin:'#c88a62',shirt:'#5a6a8a',pants:'#3a3a50'},x:700,y:452,d:-1,v:20,dog:1}];
const _ml11b=moreList;moreList=function(list){_ml11b(list);if(scene!=='ort'||isNight())return;const now=performance.now(),dt=Math.min(.1,(now-(DK11.t||now))/1000);DK11.t=now;
 LW.forEach(n=>{if(n.p>0)n.p-=dt;else{n.x+=n.d*n.v*dt;if(n.x>790||n.x<30){n.d*=-1;n.p=3+Math.random()*4}}const fr=n.p>0?0:Math.floor(now/250)%2;list.push({y:n.y,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(n.x-5,n.y-1,10,2);let h=HDON()?human(n.l,n.p>0?0:hwf(n,1),n.p>0?'d':(n.d<0?'l':'r')):human(n.l,fr);if(n.d<0&&!HDON())h=flipC(h);X.drawImage(h,Math.round(n.x-9),Math.round(n.y-27));if(n.bag){Rr(X,'#c8a64a',n.x+(n.d>0?-7:4),n.y-14,5,6);Rr(X,'#f4f0e9',n.x+(n.d>0?-6:5),n.y-15,3,1)}
  if(n.dog){const c=Object.keys(COATS.dog)[0],sp=aSpr('dog',c,n.p>0?'sit':(fr?'walk1':'walk0'),n.d<0,1),dx=n.x+n.d*18;X.drawImage(sp,Math.round(dx-sp.width/2),Math.round(n.y-sp.height+1));X.strokeStyle='#c8462c';X.lineWidth=1;X.beginPath();X.moveTo(n.x+n.d*4,n.y-12);X.quadraticCurveTo(n.x+n.d*10,n.y-4,dx,n.y-8);X.stroke()}}})})};
// Nachts: Licht-Ebene so groß wie die Karte
const _envOver11=envOver;envOver=function(now,dt){const m=MAPS2[scene];if(m&&(OV.width<m.w||OV.height<m.h)){OV.width=Math.max(OV.width,m.w);OV.height=Math.max(OV.height,m.h)}if(OV.width>480||OV.height>320){OX.globalCompositeOperation='source-over';OX.clearRect(0,0,OV.width,OV.height)}if(scene==='ort')return ortNight(now);return _envOver11(now,dt)};
function ortNight(now){const P2=phase();if(P2==='tag')return;const m=MAPS2.ort;OX.globalCompositeOperation='source-over';OX.fillStyle=P2==='nacht'?'rgba(14,20,62,.52)':P2==='abend'?'rgba(150,60,40,.2)':'rgba(255,190,120,.12)';OX.fillRect(0,0,m.w,m.h);
 if(P2!=='morgen'){OX.globalCompositeOperation='destination-out';LIGHTS.ort.forEach(([a,b,rr])=>{const g=OX.createRadialGradient(a,b,2,a,b,rr*(P2==='nacht'?1:.7));g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(1,'rgba(0,0,0,0)');OX.fillStyle=g;OX.beginPath();OX.arc(a,b,rr,0,7);OX.fill()});OX.globalCompositeOperation='source-over'}
 X.drawImage(OV,0,0,m.w,m.h,0,0,m.w,m.h);if(P2==='morgen')return;
 const W=[];SH.forEach((R,i)=>W.push(...(typeof LHW==='function'&&LHW(i)||[[R.x-38,356,14,14],[R.x+24,356,14,14]])));WHS.forEach((R,i)=>W.push(...(typeof HSW==='function'&&HSW(i)||[[R.x-30,68,12,12],[R.x+18,68,12,12],[R.x-30,94,12,12],[R.x+18,94,12,12]])));for(const k in OB)W.push(...(typeof SHW==='function'&&SHW(k)||[[OB[k].x-44,52,12,14],[OB[k].x+32,52,12,14]]));
 W.forEach(([a,b,w,h],i)=>{if(P2==='nacht'&&(i*7)%5===0)return;Rr(X,'#ffd877',a,b,w,h);Rr(X,'#fff2b0',a+1,b+1,w/2-1,h/2-1);Rr(X,'#4a3020',a+w/2-.5,b,1,h);Rr(X,'#4a3020',a,b+h/2-.5,w,1)});
 OLAMP.map(([a,b])=>[a,b-29]).concat([[204,404],[616,404]]).forEach(([a,b])=>Rr(X,'#fff2b0',a-2,b-2,5,5))}
const _hud11=hud;hud=function(){_hud11();vqPill()};
