/* ===== Dorfaufgaben mit dem echten Leben: ein Schritt geht nur weiter, wenn du den Tag in Lumi schaffst ===== */
const LQF={wa:'dein Trinkziel',pr:'dein Eiweißziel',tr:'ein Training oder einen Spaziergang',lg:'dein Essen'};
const LQ=[
{id:'lu_wasser',w:'ahrens',lu:1,t:'Die große Trinkwette',ask:'„Weißt du, was ich in der Praxis am häufigsten sehe? Kopfweh, Müdigkeit, schlechte Laune. Und fast immer heißt die Ursache: zu wenig getrunken. Ich selbst bin der Schlimmste. Wollen wir wetten, wer heute sein Trinkziel schafft?“',
 st:[{k:'lumi',f:'wa',h:'Schaff in Lumi heute dein Trinkziel.',d:'Geschafft! Dein Trinkziel ist voll. Zeit, es Dr. Ahrens zu erzählen.'},
 {k:'go',w:'ahrens',h:'Erzähl Dr. Ahrens, dass du es geschafft hast.',s:'„Du hast es geschafft? Ich bin bei der Hälfte. Na gut, Wettschulden sind Ehrenschulden. Hier, für deine Tiere, und eine Flasche Holundersaft für dich.“'}],rew:{taler:40,herz:5}},
{id:'lu_bohnen',w:'jonas',lu:1,t:'Bohnen, Linsen, Kraft',ask:'„Meine Bohnen und Linsen sind dieses Jahr riesig geworden. Die stecken voller Eiweiß, sagt man. Ich wette, die bringen dich durch den ganzen Tag. Iss heute mal so, dass du dein Eiweißziel schaffst, und erzähl mir, ob es stimmt.“',
 st:[{k:'lumi',f:'pr',h:'Schaff in Lumi heute dein Eiweißziel.',d:'Eiweißziel geschafft! Gärtner Jonas will bestimmt wissen, wie es war.'},
 {k:'go',w:'jonas',h:'Erzähl Gärtner Jonas davon.',s:'„Und? Hab ich zu viel versprochen? Nimm einen Sack Bohnen mit. Und für deine Kaninchen habe ich frischen Löwenzahn gepflückt.“'}],rew:{futter:25,ans:4}},
{id:'lu_tobi',w:'tobi',lu:1,t:'Training mit Tobi',ask:'„Ich will in die Fußballmannschaft, aber ich bin immer als Erster müde. Mama sagt, man muss jeden Tag ein bisschen üben. Trainierst du heute auch? Dann machen wir es zusammen, jeder bei sich, und morgen erzählen wir.“',
 st:[{k:'lumi',f:'tr',h:'Trainier heute oder geh spazieren und trag es in Lumi ein.',d:'Training erledigt! Tobi wartet bestimmt schon.'},
 {k:'go',w:'tobi',h:'Erzähl Tobi von deinem Training.',s:'„Echt? Ich bin heute zehn Runden um den Brunnen gelaufen! Wir sind ein gutes Team. Hier, das habe ich für dich gemalt: du und ich und alle Hunde.“'}],rew:{herz:6,ans:3}},
{id:'lu_emma',w:'emma',lu:1,t:'Emmas Rezeptbuch',ask:'„Ich schreibe ein Rezeptbuch fürs Dorf. Ehrliches Essen, nichts Kompliziertes. Dafür will ich wissen, was die Leute wirklich so essen. Schreibst du heute auf, was du isst? Dann erzählst du mir, was dir geschmeckt hat.“',
 st:[{k:'lumi',f:'lg',h:'Trag heute dein Essen in Lumi ein (mindestens zwei Mahlzeiten).',d:'Dein Essen ist eingetragen. Emma wartet auf deinen Bericht.'},
 {k:'go',w:'emma',h:'Erzähl Bäckerin Emma, was du gegessen hast.',s:'„Das kommt ins Buch, Seite zwölf! Danke dir. Nimm ein frisches Vollkornbrot mit, das erste aus dem neuen Ofen.“'}],rew:{taler:30,box:1}},
{id:'lu_spazier',w:'petersen',lu:1,req:'lu_tobi',dl:24,t:'Ein Spaziergang für zwei',ask:'„Seit mein Mann nicht mehr da ist, gehe ich kaum noch raus. Tobi hat mir erzählt, dass du jeden Tag trainierst. Vielleicht gehst du heute eine Runde, und ich gehe auch eine. Jeder für sich, aber trotzdem zusammen.“',
 st:[{k:'lumi',f:'tr',h:'Geh heute spazieren oder trainier und trag es in Lumi ein.',d:'Erledigt! Frau Petersen freut sich bestimmt, davon zu hören.'},
 {k:'go',w:'petersen',h:'Erzähl Frau Petersen von deiner Runde.',s:'„Ich war bis zur alten Linde und zurück! Das erste Mal seit Monaten. Danke, dass du mich mitgenommen hast, auch wenn du gar nicht dabei warst.“'}],rew:{herz:8,ans:4}}];
if(INLUMI){LQ.forEach(q=>{if(VN[q.w]&&!VQI[q.id]){VQ.push(q);VQI[q.id]=q}})}
/* Lumi-Schritte prüfen */
function lqTick(){try{if(!INLUMI||!G||!G.pl)return;const L=lumiDay();if(!L)return;const S=vqS();let ch=0;
 for(const id in S.a){const st=vqStep(id);if(st&&st.k==='lumi'&&L[st.f]){toast('Dorf: '+st.d);vqAdv(id);ch=1}}
 if(ch){save();try{labels()}catch(e){}if(typeof vqPill==='function')vqPill()}}catch(e){}}
{const _vtL=vqTick;vqTick=function(){_vtL();lqTick()}}
{const _psQ=postSync;postSync=function(){_psQ();lqTick()}}
setTimeout(lqTick,3000);setInterval(lqTick,15000);
/* Hinweis im Aufgabenbuch */
{const _vhL=vqHint;vqHint=function(id){const st=vqStep(id);if(st&&st.k==='lumi')return vt(st.h,id)+' (zählt, sobald Lumi es für heute anzeigt)';return _vhL(id)}}
