/* ===================================================================================
   HILDES GEHEIMNIS: die große Geschichte von Tante Hilde und Jakob (9 Kapitel)
   Kapitel beginnen mit einem Brief, dazwischen liegen echte Stunden. Tagebuch im Menü.
   Schritt-Arten: go (Gespräch, optional Wahl o, Preis cost, Geschenk need), find (Ort absuchen), wait (echte Zeit)
   =================================================================================== */
const HGC=[
{t:'Ein Brief von 1971',gap:10,
 brief:{from:'Frau Petersen',sub:'Etwas, das dir gehört',txt:'Hallo {P}, beim Aufräumen auf dem Dachboden habe ich die alte Posttasche meines Mannes gefunden. Konrad war hier vierzig Jahre lang Briefträger. Ganz unten lag ein Umschlag, nie zugestellt. Adressiert an: Hilde, Pflegestation in der Scheune. Ich habe ihn nicht geöffnet. Er gehört ins Tierheim. Komm doch vorbei, ich wohne am Lindenweg. Herzlich, deine Frau Petersen'},
 s:[
 {k:'go',p:'petersen',h:'Hol den alten Brief bei Frau Petersen ab.',ask:'Da bist du ja. Hier ist der Umschlag. Poststempel vom 16. August 1971. Mein Konrad hat ihn nie abgegeben. Ich weiß nicht, warum. Über diesen Sommer hat er nie gesprochen. Er ist an deine Tante, aber vielleicht solltest du ihn öffnen.',btn:'Den Brief öffnen',
  done:'Im Umschlag steckt ein Foto: ein Fuchswelpe mit Verband, schlafend auf einer Männerhand. Auf der Rückseite, in schräger Schrift: „H., ich war es nicht. Ich kann dir nicht sagen, wer. Aber ich komme wieder, wenn ich darf. Dein J.“ Frau Petersen schlägt die Hand vor den Mund. „Der Brand. Das war die Nacht nach dem Brand.“',
  log:'Ein Brief von 1971, nie zugestellt. „Ich war es nicht. Dein J.“ Was war er nicht?'},
 {k:'go',p:'petersen',h:'Frag Frau Petersen nach dem Brand.',ask:'Im August 1971 hat die alte Scheune hinterm Tierheim gebrannt. Das war die erste Pflegestation deiner Tante. Die Tiere kamen alle raus, Gott sei Dank. Aber danach war Hilde nie mehr dieselbe. Was willst du wissen?',
  o:[['Wer ist J.?','„J.? Ich glaube, das war der Junge vom Fotografen. Mehr weiß ich nicht mehr, Kind, ich war damals in der Stadt in der Lehre.“','wer'],['Wie kam es zu dem Brand?','„Es hieß, eine Petroleumlampe sei umgefallen. Und dass jemand sie hat brennen lassen. Wer, das hat man sich hinter vorgehaltener Hand erzählt.“','wie']],
  done:'„Schau dir die alte Scheune mal genau an. Und frag Pfarrerin Lange. Die Kirche führt seit zweihundert Jahren eine Chronik über alles, was im Dorf passiert.“',log:'Die erste Pflegestation von Hilde war die alte Scheune hinterm Tierheim. Sie hat im August 1971 gebrannt.'},
 {k:'find',sc:'museum',p:[46,86],lab:'Verkohlter Balken',h:'Sieh dir die alte Scheune hinter dem Tierheim genau an (über die Wiese).',
  t:'Ganz hinten in der Scheune ist ein Balken schwarz verkohlt. Darunter sind zwei Buchstaben ins Holz geschnitzt, umrahmt von einem Herz: H + J. Und eine Jahreszahl: 1969. Die Scheune hat das Feuer überlebt. Die beiden offenbar nicht.',log:'In der Scheune: ein verkohlter Balken, darunter „H + J, 1969“ in einem Herz.'},
 {k:'go',p:'lange',h:'Frag Pfarrerin Lange nach der Kirchenchronik.',ask:'Die Chronik von 1971? Warte, die steht im Schrank in der Sakristei … Hier: „14. August 1971. In der Nacht brennt die Scheune am Dorfrand, die Hilde B. als Pflegestation für verletzte Wildtiere nutzt. Alle Tiere gerettet. Bürgermeister Brandt macht den Lehrling des Fotografen, Jakob W., verantwortlich. Jakob W. verlässt das Dorf am folgenden Morgen.“ Keine Anzeige. Kein Urteil. Nur, dass er gegangen ist.',btn:'Jakob W.?',
  done:'Pfarrerin Lange schreibt dir den Namen auf einen Zettel. „Bürgermeister Brandt … das war der Vater von unserem Herrn Brandt. Frag Rosi auf dem Wochenmarkt. Die steht da seit fünfzig Jahren und vergisst kein Gesicht.“',
  log:'J. heißt Jakob. Lehrling beim Fotografen. Der damalige Bürgermeister, der Vater von Herrn Brandt, gab ihm die Schuld. Am Morgen danach war Jakob weg.',rew:{taler:40,herz:5}}]},

{t:'Was das Dorf weiß',gap:14,
 brief:{from:'Tante Hilde',sub:'Bitte',txt:'Liebe{R} {P}, Frau Petersen hat mich angerufen. Sie sagt, du hast einen alten Brief gefunden. Bitte tu mir einen Gefallen und lass die Vergangenheit ruhen. Manche Dinge sind gut, wie sie sind. Kümmer dich um die Tiere, das ist das Einzige, was zählt. Deine Hilde'},
 s:[
 {k:'go',p:'rosi',h:'Frag Marktfrau Rosi nach Jakob.',ask:'Jakob? Jakob Winter! Natürlich kenn ich den. Schlaksig, immer die Kamera um den Hals. Der hat jeden Fuchs im Wald fotografiert. Und deine Tante hat ihn angeschaut, als wäre er der Mond. Die zwei haben die Scheune zusammen aufgebaut, mit Förster Anton. Nach dem Brand hieß es, Jakob hätte die Lampe brennen lassen. Ich hab das nie geglaubt. Der Junge hatte Angst vor Feuer. Der hat nicht mal Kerzen angezündet.',btn:'Wer wusste mehr?',
  done:'Rosi senkt die Stimme. „Frag Emma. Ihre Mutter Elfriede hatte die Gärtnerei, die war Hildes beste Freundin. Wenn jemand was wusste, dann Elfriede.“',log:'Jakob Winter. Er hatte Angst vor Feuer, sagt Rosi. Warum sollte ausgerechnet er eine Lampe brennen lassen?'},
 {k:'go',p:'emma',h:'Frag Bäckerin Emma nach ihrer Mutter Elfriede.',ask:'Mama und Hilde? Unzertrennlich. Nach dem Brand hat Mama eine Rose gezüchtet und sie „Rosa Hilde“ genannt. Sie hat gesagt: „Damit Hilde etwas hat, das jedes Jahr wiederkommt.“ Weil Jakob nicht wiederkam. Oben auf dem Dachboden liegt noch Mamas Tagebuch von damals. Ich hab mich nie getraut, reinzuschauen.',btn:'Darf ich es lesen?',
  done:'Emma holt ein dünnes Heft mit gepressten Blumen auf dem Umschlag. Eine Seite ist eingeknickt: „15. August 1971. Jakob war heute früh bei mir, mit gepacktem Koffer. Er sagt, er nimmt die Schuld auf sich, für jemanden, der sonst alles verliert. Für wen, wollte er nicht sagen. Ich soll es Hilde nicht erzählen, sie würde ihn sonst aufhalten. Ich habe es versprochen. Gott verzeih mir.“ Zwei Seiten weiter: „Post von Jakob. Er wohnt am Meer, bei der Leuchtturmwärterin, und fotografiert Seehunde.“',
  log:'Jakob hat die Schuld für jemand anderen auf sich genommen. Elfriede wusste es und hat geschwiegen. Später wohnte er am Meer, beim Leuchtturm.'},
 {k:'go',p:'brandt',h:'Sprich mit Herrn Brandt. Sein Vater war damals Bürgermeister.',ask:'Du fragst im ganzen Dorf nach dem Brand, hab ich gehört. Lass das, {P}. Das ist über fünfzig Jahre her. Die Leute, die damals … die sind alt geworden. Lass die alten Geschichten ruhen.',
  o:[['Was wissen Sie darüber?','„Nichts. Ich weiß nichts.“ Er schaut weg. Seine Hände zittern, als er die Tasse abstellt. „Geh jetzt bitte.“','fragen'],['Ich lasse Sie in Ruhe.','„Danke.“ Er sagt es sehr leise. Als du gehst, hörst du, wie er hinter dir die Tür abschließt.','ruhe']],
  done:'Draußen schaust du noch einmal zurück. Herr Brandt steht am Fenster und sieht zur alten Scheune hinüber.',log:'Herr Brandt will nicht über den Brand reden. Er hat Angst. Wovor?',rew:{taler:40,herz:5}}]},

{t:'Am Leuchtturm',gap:12,req:()=>locM('strand').un,gh:'Die Spur führt ans Meer, zum Leuchtturm. Sobald dein Tierheim am Strand eröffnet ist, geht es weiter.',
 brief:{from:'Bäckerin Emma',sub:'Mamas Tagebuch',txt:'Hallo {P}, ich habe die ganze Nacht in Mamas Tagebuch gelesen. Jakob hat ihr aus dem Leuchtturm geschrieben, jahrelang, und immer nach Hilde gefragt. Mama hat ihm nie zurückgeschrieben, weil sie ihr Versprechen halten wollte. Ich glaube, das hat sie ihr Leben lang bedrückt. Bitte finde ihn. Für Mama. Deine Emma'},
 s:[
 {k:'go',p:'janssen',h:'Frag Frau Janssen am Leuchtturm nach Jakob Winter.',ask:'Jakob Winter … Den Namen hab ich lange nicht gehört. Er hat bei uns gewohnt, von 1972 bis 1975, in der Kammer unterm Leuchtturm. Ein stiller Junge. Jeden Abend hat er einen Brief geschrieben. Jeden Abend. Und jeden Morgen hat er ihn zur Post gebracht. Eine Antwort kam nie. Nicht eine.',btn:'Jeden Abend?',
  done:'Frau Janssen holt ein gerahmtes Foto vom Regal: der Leuchtturm im Sturm, von unten fotografiert, klein in der Ecke signiert mit J.W. „Das hat er mir zum Abschied geschenkt. In seiner Kammer hat er immer etwas in der Mauer versteckt, unten am Turm. Ich hab nie nachgesehen. Das gehört sich nicht.“',
  log:'Drei Jahre lang hat Jakob jeden Abend einen Brief geschrieben. Es kam nie eine Antwort. Wo sind diese Briefe?'},
 {k:'find',sc:'kueste',p:[902,128],lab:'Lockerer Stein',h:'Such unten am Leuchtturm nach Jakobs Versteck in der Mauer.',
  t:'In der Mauer unten am Leuchtturm wackelt ein Stein. Dahinter liegt eine rostige Blechdose. Darin: ein halbes Medaillon aus Silber, mit einem winzigen Foto von Hilde. Und ein Zettel: „Die andere Hälfte trägt sie. Ich kann diese hier nicht mehr tragen, solange sie mich für einen Lügner hält.“',log:'Hinter einem Stein am Leuchtturm: Jakobs halbes Medaillon. „Die andere Hälfte trägt sie.“',it:'med'},
 {k:'go',p:'hinnerk',h:'Frag Fischer Hinnerk. Er hat Jakob damals mit dem Kutter rausgefahren.',ask:'Der Fotojunge? Klar. Der wollte immer zu den Seehunden, egal bei welchem Wetter. Einmal, auf der Sandbank, hat er mir gesagt, dass er nicht nach Hause kann. „Ich hab jemandem etwas versprochen, Hinnerk. Wenn ich zurückgehe, muss ich lügen oder ihn verraten.“ Wen er meinte, hat er nie gesagt.',btn:'Wo ist er heute?',
  done:'Hinnerk kramt eine zerknitterte Karte aus seiner Ölzeugjacke: „Fotostudio Winter, Altstadt“. „Die hab ich fünfzig Jahre aufgehoben. Keine Ahnung, warum. Vielleicht für dich.“',log:'Jakob wollte niemanden verraten. Er hatte ein Fotostudio in der Altstadt. Die Spur führt in die Stadt.',rew:{taler:50,herz:6}}]},

{t:'Fotostudio Winter',gap:6,req:()=>locM('stadt').un,gh:'Die Spur führt in die Altstadt. Sobald dein Tierheim in der Stadt eröffnet ist, geht es weiter.',
 brief:{from:'Tante Hilde',sub:'Hör auf, bitte',txt:'{P}, ich habe gehört, du warst am Leuchtturm. Bitte hör auf. Ich habe ihm damals geschrieben, wochenlang, zwanzig Briefe. Kein einziger kam zurück. Er wollte nichts mehr von mir wissen. Das hat mir für ein ganzes Leben gereicht. Hilde'},
 s:[
 {k:'go',p:'lindqvist',h:'Frag Herrn Lindqvist im Antiquitätenladen nach dem Fotostudio Winter.',ask:'Fotostudio Winter? Das war gleich hier nebenan. Hat 2009 zugemacht. Jakob hat mir damals seine Kisten verkauft, alte Abzüge, Kameras, alles. Er sagte nur: „Ich kann das nicht mehr ansehen.“ Die Kiste steht seit Jahren hinten im Laden. Willst du reinschauen?',btn:'Ja, bitte',
  done:'In der Kiste liegen Hunderte Fotos. Füchse, Eulen, Seehunde. Und auf fast jedem zehnten, irgendwo am Rand: eine junge Frau in Gummistiefeln. Hilde. Lachend, schlafend im Heu, mit einem Igel in den Händen. Ganz unten ein zugeklebter Umschlag: „Für Hilde. Falls ich es nicht mehr kann.“ Herr Lindqvist sagt leise: „Nimm ihn mit. Der gehört nicht in eine Kiste.“',
  log:'Ein Umschlag: „Für Hilde. Falls ich es nicht mehr kann.“ Ich öffne ihn nicht. Er gehört ihr.',it:'umschlag'},
 {k:'go',p:'greta',h:'Frag Greta im Blumenladen in der Altstadt.',ask:'Jakob? Ein alter Herr mit Kamera um den Hals? Der kauft jeden Sommer eine Rose bei mir. Immer dieselbe Sorte: Rosa Hilde. Die Samen hat mir meine Schwester geschickt, das weißt du ja. Er sagt, er kennt die Frau, nach der sie benannt ist. Ich dachte immer, das sei ein Witz.',btn:'Wo finde ich ihn?',
  done:'„Er sitzt oft im Park, bei Herrn Kowalski am Taubenschlag. Die zwei füttern zusammen die Tauben und reden kein Wort. Männer.“',log:'Fünfzig Jahre lang kauft Jakob jeden Sommer eine Rosa Hilde.'},
 {k:'go',p:'kowalski',h:'Frag Herrn Kowalski im Park nach Jakob.',ask:'Der Jakob? Mein Bankfreund. Sitzt fast jeden Tag hier und erzählt meinen Tauben Geschichten. Heute ist er beim Arzt. Komm später wieder, er kommt bestimmt noch.',btn:'Ich warte',
  done:'„Weißt du, was er immer erzählt? Von einem Dorf mit einer Scheune voller Tiere, und von einem Mädchen in Gummistiefeln. Ich dachte immer, das sei ein Märchen.“',log:'Jakob sitzt jeden Tag im Park bei Herrn Kowalski. Heute nicht. Ich warte.'},
 {k:'wait',m:90,h:'Jakob kommt später in den Park.',f:'Im Park sitzt jetzt ein alter Herr mit einer Kamera neben Herrn Kowalski.'}]},

{t:'Der alte Fotograf',gap:12,
 s:[
 {k:'go',p:'jakob',h:'Sprich mit dem alten Herrn im Park.',ask:'Du kommst aus … dem Tierheim? Aus der Scheune am Dorfrand? Ich bin Jakob. Ja. Ich habe Hilde gekannt. Ich habe ihr geschrieben, jahrelang. Sie hat nie geantwortet. Irgendwann habe ich verstanden: Sie hat mir nicht verziehen.',
  o:[['Sie hat Ihre Briefe nie bekommen.','Er starrt dich an. „Nie … bekommen?“ Seine Stimme bricht. „Und ich dachte, all die Jahre …“ Er wischt sich mit dem Handrücken über die Augen.','wahr'],['Warum sind Sie damals gegangen?','„Weil ich es versprochen habe.“ Er sieht auf seine Hände. „Ein Junge hat in der Scheune heimlich geraucht. Sein Vater hätte ihn rausgeworfen. Ich habe gesagt, es war meine Lampe. Ich dachte, nach ein paar Wochen ist es vergessen.“ Er lacht leise. „Es wurden fünfundfünfzig Jahre.“','warum']],
  done:'Er schweigt eine Weile. Die Tauben picken um seine Schuhe.',log:'Jakob lebt. Er sitzt jeden Tag im Park. Er dachte fünfzig Jahre lang, Hilde hätte ihm nie verziehen.'},
 {k:'go',p:'jakob',h:'Gib Jakob sein Medaillon zurück.',ask:'Was hast du da? Ist das … mein Medaillon? Aus der Mauer am Leuchtturm?',btn:'Das gehört Ihnen',
  done:'Er hält es lange in der Hand. „Ich habe es dort gelassen, weil ich es nicht mehr tragen konnte. Danke.“ Dann fragt er leise: „Leben die Füchse noch? Im Wald hinter der Scheune? Anton und ich haben dort die erste Fuchsfamilie gepäppelt. Die Füchsin hieß Anni.“',log:'Jakob hat sein Medaillon zurück. Er fragt nach den Füchsen im Wald.'},
 {k:'go',p:'lena',h:'Leih dir bei Lena (Pfotenladen im Dorf) eine Kamera.',ask:'Du brauchst eine Kamera? Für ein Foto von den Füchsen im Wald? Für einen alten Fotografen, der seit fünfzig Jahren auf eine Frau wartet? Das ist das Romantischste, was ich je gehört hab. Nimm meine. Aber bring sie heil zurück!',btn:'Versprochen',
  done:'Lena drückt dir ihre Kamera in die Hand. „Morgens oder abends ist das Licht am schönsten. Und beweg dich langsam.“',log:'Lena leiht mir ihre Kamera. Jetzt brauche ich ein Foto von den Füchsen.'},
 {k:'find',sc:'wald',p:[488,96],lab:'Fuchsbau',h:'Fotografier die Füchse im Wald (hinten rechts am Fuchsbau).',
  t:'Leise schleichst du zum Fuchsbau. Da: eine Füchsin, und hinter ihr drei Welpen, die sich im Gras balgen. Klick. Die Füchsin sieht direkt in die Kamera, als wüsste sie, für wen das Foto ist.',log:'Das Fuchsfoto ist gemacht. Drei Welpen, eine Füchsin. Annis Urenkel?'},
 {k:'go',p:'lena',h:'Bring Lena ihre Kamera zurück.',ask:'Zeig mal! … Wow. Das ist das schönste Fuchsfoto, das ich je gesehen hab. Ich druck es dir aus. Für deinen Fotografen.',btn:'Danke, Lena',
  done:'Lena gibt dir einen Abzug, noch warm aus dem Drucker. „Und sag ihm, ich will irgendwann so fotografieren können wie er.“',log:'Lena hat das Foto ausgedruckt.'},
 {k:'go',p:'jakob',h:'Bring Jakob das Fuchsfoto.',ask:'Die Füchse? Du hast sie fotografiert?',btn:'Annis Urenkel',
  done:'Jakob hält das Foto mit beiden Händen. Dann weint er, ganz ohne Geräusch. „Ich möchte sie sehen. Hilde. Aber nicht, solange sie glaubt, ich hätte ihre Scheune angezündet. Und ich kann es ihr nicht sagen, ohne ihn zu verraten. Er lebt noch, in deinem Dorf. Ich habe es versprochen.“',
  log:'Jakob will Hilde sehen, aber er will sein Versprechen nicht brechen. Der Junge von damals lebt noch im Dorf. Ich habe einen Verdacht.',rew:{taler:60,herz:8}}]},

{t:'Die verlorenen Briefe',gap:14,
 brief:{from:'Frau Petersen',sub:'Bitte komm',txt:'{P}, ich finde keine Ruhe. Ich war noch einmal auf dem Dachboden. Da steht eine Kiste, auf dem Deckel steht in Konrads Handschrift: „Nicht zustellen“. Ich traue mich nicht, sie allein aufzumachen. Bitte komm. Frau Petersen'},
 s:[
 {k:'find',sc:'hm2',p:[300,74],lab:'Kiste vom Dachboden',h:'Öffne die Kiste bei Frau Petersen (Lindenweg).',
  t:'In der Kiste liegen Briefe. Dutzende. Zwei Stapel, mit Bindfaden verschnürt. Links: an Hilde, Absender Jakob Winter, erst Leuchtturm, dann Stadt. Rechts: an Jakob Winter, Absender Hilde. Kein einziger wurde je zugestellt. Obenauf ein Zettel in Konrads Schrift: „Auf Anweisung des Bürgermeisters. Gott vergib mir.“',log:'Die Briefe. Alle. Von beiden. Abgefangen auf Anweisung des Bürgermeisters.',it:'briefe'},
 {k:'go',p:'petersen',h:'Sprich mit Frau Petersen über die Briefe.',ask:'Der Bürgermeister. Das war der alte Brandt, der Vater von unserem Herrn Brandt. Konrad hat für ihn die Post abgefangen? Fünfzig Jahre hab ich mit diesem Mann am Frühstückstisch gesessen.',
  o:[['Sie konnten das nicht wissen.','„Nein. Aber ich hätte fragen können.“ Sie atmet tief durch. „Bring die Briefe zu Hilde. Alle. Sie gehören ihr. Und die anderen gehören Jakob.“','trost'],['Warum wollte der Bürgermeister das?','„Damit niemand fragt. Wenn Jakob und Hilde miteinander geredet hätten, wäre herausgekommen, wer wirklich in der Scheune war.“ Sie schaut aus dem Fenster, hinüber zum Haus von Herrn Brandt. „Oh nein. Der Junge.“','warum']],
  done:'Ihr seht beide zum Haus von Herrn Brandt hinüber. Hinter seinem Fenster brennt Licht.',log:'Der alte Bürgermeister wollte, dass niemand je darüber redet. Warum? Um seinen Sohn zu schützen?'},
 {k:'go',p:'brandt',h:'Sprich mit Herrn Brandt. Er weiß, was in der Nacht passiert ist.',ask:'Du hast die Briefe gefunden. Ich seh es dir an. … Setz dich. Ich war es. Ich war neunzehn. Ich hab in der Scheune heimlich geraucht, mit der Petroleumlampe zum Lesen. Ich bin eingeschlafen. Als ich aufgewacht bin, hat das Stroh gebrannt. Ich hab die Tiere rausgelassen und bin weggerannt. Jakob hat mich gesehen. Am nächsten Morgen hat er gesagt, es war seine Lampe. Mein Vater hat das gern geglaubt. Ich bin Lokführer geworden. Jakob ist gegangen. Und ich habe fünfundfünfzig Jahre den Mund gehalten.',
  o:[['Sie müssen es Hilde sagen.','„Ich weiß.“ Er nickt lange. „Hilf mir, den Brief zu schreiben. Ich krieg die ersten Worte nicht hin. Seit fünfzig Jahren nicht.“','mut'],['Warum erst jetzt?','„Weil ich feige war. Und weil es jeden Tag leichter war, zu schweigen, als zu reden.“ Er schaut auf seine alte Rettungsmedaille an der Wand. „Als ich 1979 den kleinen Ole aus der Strömung gezogen hab, dachte ich: Jetzt ist es gut. Aber so funktioniert das nicht.“ Er nimmt einen Stift. „Hilf mir mit dem Brief.“','warum']],
  done:'Ihr sitzt bis spät am Küchentisch. Am Ende liegt ein Brief da, drei Seiten in zittriger Schrift. Die erste Zeile lautet: „Liebe Hilde, es war nicht Jakob. Es war ich.“ Herr Brandt bringt ihn selbst zum Briefkasten. Diesmal kommt er an.',
  log:'Herr Brandt. Er war es. Jakob hat für ihn geschwiegen, und sein Vater hat die Briefe abfangen lassen. Heute hat er Hilde endlich die Wahrheit geschrieben.',rew:{taler:70,herz:10,ans:10}}]},

{t:'Hilde kommt',gap:8,
 brief:{from:'Tante Hilde',sub:'Ich komme',txt:'{P}, ich habe den Brief von Herrn Brandt bekommen. Ich habe ihn fünfmal gelesen. Frau Petersen hat mir von der Kiste erzählt. Ich komme ins Dorf. Morgen schon, ich halte es sonst nicht aus. Mach dir keine Mühe. Aber wenn du zufällig einen Apfelkuchen da hättest … den hat Elfriede immer gebacken. Hilde'},
 s:[
 {k:'wait',m:120,h:'Tante Hilde ist unterwegs ins Dorf. Back schon mal einen Apfelkuchen (Kochnische in deinem Zimmer).',f:'Ein Taxi hält vor dem Tierheim. Tante Hilde ist da!'},
 {k:'go',p:'hilde',h:'Begrüß Tante Hilde im Hof.',ask:'{P}! Lass dich ansehen. Und das hier … das ist meine kleine Scheune von damals? Mein Tierheim? Es ist so viel schöner, als ich es je hatte. Die Tiere sehen dich an, als wärst du ihr Zuhause.',btn:'Willkommen zu Hause',
  done:'Hilde geht langsam durch den Hof, streicht jedem Tier über den Kopf und flüstert ihm etwas zu. Dann setzt sie sich auf die Bank. „Riecht es hier nicht nach Apfelkuchen?“',log:'Tante Hilde ist da. Sie hat jedes Tier begrüßt.'},
 {k:'go',p:'hilde',h:'Bring Hilde einen Apfelkuchen (selbst gebacken in der Kochnische).',need:'apfelk',ask:'Elfriede hat jeden Sonntag einen gebacken. Mit Streuseln und viel zu viel Zimt.',btn:'Ein Stück Apfelkuchen',
  done:'Hilde isst langsam. „Fast wie bei Elfriede. Ein bisschen zu viel Zimt. Genau richtig.“ Dann legt sie die Gabel weg und atmet tief durch. „Gib mir die Briefe.“',log:'Hilde hat meinen Apfelkuchen gegessen. „Genau richtig.“'},
 {k:'go',p:'hilde',h:'Gib Hilde die Briefe aus der Kiste.',ask:'Ich will sie alle lesen. Jetzt. Bleibst du bei mir?',btn:'Die Briefe übergeben',
  done:'Hilde liest. Brief um Brief. Draußen wird es dunkel, die Tiere legen sich schlafen. Manchmal lacht sie, manchmal hält sie sich die Hand vor den Mund. „Er hat jeden Abend geschrieben. Jeden Abend. Und ich hab geglaubt, er hätte mich vergessen.“ Sie zieht ihre Hälfte des Medaillons unter dem Pullover hervor. Sie hat sie die ganze Zeit getragen.',log:'Hilde hat alle Briefe gelesen. Sie trägt ihre Hälfte des Medaillons immer noch.'},
 {k:'go',p:'hilde',h:'Gib Hilde den Umschlag aus Lindqvists Kiste.',ask:'Weißt du, wo er ist? Ob er … ob er überhaupt noch lebt?',
  o:[['Ja. In der Stadt. Er wartet.','„Er wartet.“ Sie lacht und weint gleichzeitig. „Fünfundfünfzig Jahre zu spät, und er wartet.“','ja'],['Willst du ihn sehen?','„Ich hab Angst, {P}. Ich bin eine alte Frau. Was, wenn er mich nicht mehr erkennt?“ Sie dreht das Medaillon in den Fingern. „Doch. Ja. Ich will.“','angst']],
  done:'Du gibst ihr den Umschlag: „Für Hilde. Falls ich es nicht mehr kann.“ Darin ist ein einziges Foto. Sie selbst, 1969, schlafend im Heu, einen Fuchswelpen im Arm. Darunter in Jakobs Schrift: „Das Schönste, was ich je fotografiert habe.“',
  log:'Hilde will Jakob sehen. Sie hat Angst, aber sie will.',rew:{taler:80,herz:12}}]},

{t:'Der Weg zurück',gap:10,
 brief:{from:'Herr Brandt',sub:'Eine Bitte',txt:'{P}, Hilde war gestern bei mir. Sie hat lange nichts gesagt. Dann hat sie mich umarmt. Ich habe nicht gewusst, dass man mit über siebzig noch so weinen kann. Jetzt muss ich es Jakob sagen. Aber zuerst soll er wissen, dass Hilde die Wahrheit kennt. Fährst du zu ihm? Ich habe Angst, dass er sonst nicht kommt. Brandt'},
 s:[
 {k:'go',p:'jakob',h:'Fahr in die Stadt und erzähl Jakob, dass Hilde die Wahrheit kennt.',ask:'Du bist wieder da. Ist etwas passiert?',btn:'Hilde weiß alles',
  done:'Jakob sitzt ganz still. „Sie weiß es? Von ihm selbst?“ Er schließt die Augen. „Dann bin ich frei.“ Nach einer Weile: „Ich habe Angst vor dem Bus, weißt du. Seit fünfzig Jahren bin ich nicht mehr in diese Richtung gefahren.“',log:'Jakob weiß jetzt, dass Hilde die Wahrheit kennt. „Dann bin ich frei.“'},
 {k:'go',p:'jakob',h:'Schenk Jakob eine Busfahrkarte ins Dorf.',cost:15,ask:'Eine Fahrkarte? Ins Dorf? … Gut. Gut. Aber ich fahre nicht ohne eine Rose.',btn:'Fahrkarte schenken',
  done:'Jakob steckt die Fahrkarte in die Brusttasche, direkt neben das Medaillon. Dann geht er in die Altstadt, zu Greta.',log:'Jakob fährt ins Dorf. Mit Fahrkarte und einer Rose.'},
 {k:'go',p:'greta',h:'Begleite Jakob zu Greta in den Blumenladen.',ask:'Eine Rosa Hilde? Für … für die echte Hilde? Heute?',btn:'Für die echte Hilde',
  done:'Greta schneidet die schönste Rose ab, die sie hat, und will kein Geld. „Grüß meine Schwester Emma. Und sag ihr, Mamas Rose kommt nach Hause.“',log:'Greta hat Jakob die schönste Rosa Hilde geschenkt.'},
 {k:'go',p:'kowalski',h:'Sag Herrn Kowalski Bescheid, dass sein Bankfreund wegfährt.',ask:'Mein Bankfreund fährt weg? Na endlich. Fünfzig Jahre hat er meinen Tauben von ihr erzählt. Die können das inzwischen auswendig.',btn:'Er kommt bestimmt wieder',
  done:'„Grüß sie von mir. Und von den Tauben.“ Herr Kowalski schaut lange auf die leere Bank.',log:'Herr Kowalski lässt grüßen. Von sich und von den Tauben.'},
 {k:'wait',m:60,h:'Jakob fährt mit dem Bus ins Dorf.',f:'Der Bus ist im Dorf angekommen. Jakob wartet in der alten Scheune.',rew:{taler:40,herz:6}}]},

{t:'In der Scheune',gap:0,
 s:[
 {k:'go',p:'hilde',h:'Sag Tante Hilde im Hof Bescheid: Jakob ist da.',ask:'Er ist da? In der Scheune? Jetzt? Ich … wie sehe ich aus? Sag nichts. Komm mit. Und lass mich bloß nicht stehen bleiben.',btn:'Komm, ich bring dich hin',
  done:'Ihr geht zusammen über die Wiese zur alten Scheune. Hilde hält deine Hand, ganz fest.',log:'Hilde und ich gehen zur Scheune.'},
 {k:'go',p:'jakob',h:'Geh mit Hilde in die alte Scheune.',ask:'(Jakob steht unter dem verkohlten Balken. In der Hand hält er eine Rose.)',btn:'Hilde ist hier',
  done:'Hilde bleibt in der Tür stehen. Jakob dreht sich um. Lange sagt niemand etwas. Dann hält Hilde ihre Hälfte des Medaillons hoch. Jakob seine. Sie passen zusammen. Natürlich passen sie. „Du bist alt geworden“, sagt Hilde. „Du nicht“, sagt Jakob. Dann lachen beide, so laut, dass draußen die Spatzen auffliegen. Später kommt Herr Brandt, mit gesenktem Kopf, und Jakob nimmt ihn einfach in den Arm. „Du warst neunzehn“, sagt er. „Ich auch.“',
  log:'Hilde und Jakob. Die zwei Hälften passen. Und Jakob hat Herrn Brandt verziehen.'},
 {k:'go',p:'hilde',h:'Sprich ein letztes Mal mit Hilde in der Scheune.',ask:'{P}. Ohne dich hätte ich das nie erfahren. Ich wäre gestorben und hätte geglaubt, er hätte mich vergessen. Jakob und ich bleiben jetzt eine Weile im Dorf. Emma hat uns die Wohnung über der Bäckerei angeboten. Und ich will, dass du etwas weißt: Dieses Tierheim war mein Traum. Jetzt ist es deins. Ganz offiziell.',btn:'Danke, Hilde',
  done:'Hilde gibt dir einen Umschlag mit der Urkunde, unterschrieben von ihr und von Pfarrerin Lange als Zeugin. Und eine alte Karteikarte mit Fettflecken: „Hildes Fuchsplätzchen“. Jakob drückt dir ein gerahmtes Foto in die Hand, das Lena heute gemacht hat: Hilde und Jakob vor der Scheune, Hand in Hand.',
  log:'Das Tierheim gehört jetzt offiziell mir. Hilde und Jakob bleiben im Dorf. Ende von Hildes Geheimnis. Oder ein Anfang.',rew:{taler:300,herz:40,ans:60,dk:'hjfoto'},fin:1}]}];

/* ---------- Figuren: Hilde und Jakob ---------- */
knAdd('hilde',{loc:'dorf',sc:'hof',n:'Tante Hilde',role:'Deine Tante, Gründerin des Tierheims',pos:[300,196],dir:'d',lk:{hair:'#e8e4dc',skin:'#f0c8a0',shirt:'#5f8a3a',pants:'#5a4030',fem:1,old:1,dress:'#5f8a3a'},when:()=>!!hgPlace('hilde'),
 frl:[['Weißt du, was ich am meisten vermisst hab? Den Geruch von Heu am Morgen.','Ich hab jedem Tier hier schon einen Spitznamen gegeben. Sag es ihnen nicht.'],['Jakob schnarcht. Fünfundfünfzig Jahre hab ich das nicht gewusst. Man lernt nie aus.','Emma backt jeden Sonntag Apfelkuchen für uns. Mit zu viel Zimt. Wie früher.'],['Du bist das Beste, was diesem Tierheim passieren konnte. Und mir.','Wenn ich mal nicht mehr bin, sollst du wissen: Ich war glücklich. Am Ende ganz besonders.']],like:{fuchs:1,apfelk:1,blume:1,kekse:-1}});
knAdd('jakob',{loc:'stadt',sc:'city',n:'Jakob Winter',role:'Fotograf im Ruhestand',pos:[330,306],dir:'d',lk:{hair:'#d9d9d9',skin:'#e8b890',shirt:'#6a7a8a',pants:'#3a3a40',old:1},when:()=>!!hgPlace('jakob'),
 over:(x,y)=>{Rr(X,'#1e1e24',x-3,y-14,6,4);Rr(X,'#5a5a62',x-2,y-13,4,2);dot(X,'#bfe0f0',x,y-12)},
 frl:[['Ich hab meine alte Kamera wieder rausgeholt. Die mit Film. Lena will lernen, wie man entwickelt.','Hilde sagt, ich soll weniger fotografieren und mehr gucken. Sie hat recht. Wie immer.'],['Die Füchse im Wald kennen mich schon. Gestern hat mir einer die Schnürsenkel geklaut.','Kowalski schreibt mir Briefe. Echte. Mit Taubenfedern drin.'],['Danke. Ich sag es nicht oft genug. Danke.','Weißt du, was das Schönste ist? Dass ich keine Geheimnisse mehr habe.']],like:{suppe:1,fuchs:1,apfelk:1}});
FRP.push('hilde','jakob');FEM.push('hilde');
PERS.hilde={t:'Warmherzig, stur, voller Geschichten. Hat ihr Leben den Tieren gewidmet.',w:[3,3,1,1,1,1],c:'hoeren',q:{strahlend:['Jakob hat mir heute Frühstück ans Bett gebracht. Mit Rose.'],gut:['Die Tiere sind so gut versorgt. Ich bin stolz auf dich.'],muede:['Ich hab die halbe Nacht in alten Briefen gelesen.'],gereizt:['Jakob hat schon wieder die Kamera auf dem Frühstückstisch liegen lassen.'],traurig:['Manchmal denke ich an die verlorenen Jahre.']},ok:'Sie lächelt und drückt deine Hand.',no:'„Ach, Kind.“'};
PERS.jakob={t:'Still, aufmerksam, sieht Schönheit in kleinen Dingen. War fünfzig Jahre allein.',w:[2,3,2,1,1,2],c:'hoeren',q:{strahlend:['Hilde hat heute über meinen Witz gelacht. Über einen alten.'],gut:['Das Licht heute ist wunderbar.'],muede:['Das Dorf ist lauter als ich dachte. Die Spatzen, die Kinder, das Leben.'],gereizt:['Ich habe meinen Lieblingsfilm verbrannt. Also, den Film. Die Rolle.'],traurig:['Ich denke an Anton. Er hätte das hier gern erlebt.']},ok:'Er nickt dir zu, ganz ruhig.',no:'„Lass mal.“'};
Object.assign(DEKO,{hjfoto:{n:'Foto: Hilde und Jakob',ev:'hg'}});
{const _dk=dkS;dkS=function(k,f){if(k!=='hjfoto')return _dk(k,f);const id='hg'+k+(f||0);if(DKC[id])return DKC[id];const c=cv(22,28),x=c.getContext('2d'),b=27;
 Rr(x,'#5a3a22',3,b-25,16,20);Rr(x,'#c9a040',4,b-24,14,18);Rr(x,'#e8dcc4',6,b-22,10,14);Rr(x,'#a8c8a0',6,b-14,10,6);Rr(x,'#8a6a4a',6,b-22,10,4);dot(x,'#e8e4dc',8,b-19,2,2);dot(x,'#d9d9d9',12,b-19,2,2);Rr(x,'#5f8a3a',8,b-17,2,4);Rr(x,'#6a7a8a',12,b-17,2,4);dot(x,'#e8604a',10,b-16,2,1);
 Rr(x,'#6b4428',9,b-5,4,5);Rr(x,'#5a3a22',6,b-1,10,1);return DKC[id]=c}}

/* ---------- Zustand ---------- */
const hgS=()=>{const h=G.hg||(G.hg={c:0,s:0,on:0,na:0,w:0,log:[],ch:{},it:{},fin:0,st:0});h.log=h.log||[];h.ch=h.ch||{};h.it=h.it||{};return h};
function hgCur(){const h=hgS();if(h.fin||!h.on)return null;const C=HGC[h.c];if(!C)return null;return{C,st:C.s[h.s],c:h.c,s:h.s}}
function hgPlace(p){const h=hgS();if(isNight())return null;const ci=h.c,si=h.s,on=h.on&&!h.fin;
 const at=(c,s)=>ci>c||(ci===c&&si>=s);
 if(p==='hilde'){if(h.fin)return{sc:'hof',pos:[300,196]};
  if(on&&ci===8&&si>=1)return{sc:'museum',pos:[178,122]};if(on&&(ci===6&&si>=1||ci===7||ci===8))return{sc:'hof',pos:[300,196]};if(!on&&(ci===7||ci===8)&&!h.fin)return{sc:'hof',pos:[300,196]};return null}
 if(p==='jakob'){if(h.fin)return{sc:'hof',pos:[326,198]};
  if(on&&ci===8)return{sc:'museum',pos:[160,110]};if(on&&ci===7&&si>=4)return{sc:'museum',pos:[160,110]};
  if(at(3,4)&&(ci<7||(ci===7&&si<4)))return{sc:'city',pos:[330,306]};return null}
 return null}
function hgSync(p){const pl=hgPlace(p),o=KNPC[p];if(!o)return pl;if(pl){o.sc=pl.sc;o.pos=pl.pos;o.loc=pl.sc==='city'?'stadt':'dorf'}else o.sc='-';return pl}
/* ---------- Ablauf ---------- */
function hgStartOk(){return G&&G.pl&&ORTO()&&(G.intro==null||G.intro>=3)&&((G.gs&&G.gs.ad>=1)||(G.slept||0)>=1||G.an.length>=3)}
function hgTick(){if(!G||!G.pl)return;const h=hgS(),now=Date.now();if(h.fin){hgEpi();return}
 if(!h.st){if(!hgStartOk())return;h.st=now;h.na=now+3*60000;save()}
 if(!h.on){if(now<h.na)return hgPill();const C=HGC[h.c];if(!C)return;if(C.req&&!C.req()){h.gate=1;return hgPill()}h.gate=0;h.on=1;h.s=0;
  if(C.brief)letter({k:'letter',from:C.brief.from,sub:C.brief.sub,txt:hgT(C.brief.txt)});hgLog(`Kapitel ${h.c+1}: ${C.t}`,1);hgEnter();save();setTimeout(()=>toast(`Hildes Geheimnis, Kapitel ${h.c+1}: ${C.t}`),C.brief?2600:300);hgRefresh();return}
 const cur=hgCur();if(cur&&cur.st.k==='wait'&&h.w&&now>=h.w){toast(hgT(cur.st.f));hgAdv();hgRefresh()}hgPill()}
function hgEnter(){const h=hgS(),c=hgCur();if(c&&c.st.k==='wait')h.w=Date.now()+c.st.m*60000}
function hgAdv(choice){const h=hgS(),c=hgCur();if(!c)return'';const st=c.st;let r='';if(st.log)hgLog(hgT(st.log));if(st.it)h.it[st.it]=1;if(st.rew)r=vqRew(st.rew);
 h.s++;if(h.s>=c.C.s.length){h.on=0;h.s=0;h.c++;h.na=Date.now()+(c.C.gap||0)*3600000;if(st.fin||h.c>=HGC.length){h.fin=Date.now();KOS().rz.fuchs=1;hgLog('Ende',1)}}
 else hgEnter();save();hud();try{labels()}catch(e){}hgPill();return r}
function hgLog(t,head){hgS().log.push({t,h:head?1:0,d:Date.now()})}
const hgT=s=>vt(String(s).replace(/\{R\}/g,G.pl&&G.pl.g==='w'?'':'r'));
/* ---------- Gespräche ---------- */
function hgFor(p){const c=hgCur();return c&&c.st.k==='go'&&c.st.p===p?c:null}
function hgHtml(p){const c=hgFor(p);const m=D&&D.hgm&&D.hgp===p?`<p class="msg hgmsg">${D.hgm}</p>`:'';if(!c)return m;const st=c.st;
 const need=st.need?((G.gift&&G.gift[st.need])||0):1,cost=st.cost||0,ok=need>0&&G.taler>=cost;
 return m+`<div class="kq hg"><b>Hildes Geheimnis</b> <span class="mut">Kapitel ${c.c+1}: ${esc(c.C.t)}</span><p>${/^\(/.test(st.ask)?'<i>'+esc(hgT(st.ask))+'</i>':'„'+esc(hgT(st.ask))+'“'}</p>
 <div class="btns">${st.o?st.o.map((o,i)=>`<button class="px grn" data-a="hggo" data-v="${p}|${i}">${esc(hgT(o[0]))}</button>`).join(''):`<button class="px grn" data-a="hggo" data-v="${p}|-1"${ok?'':' disabled'}>${esc(st.btn||'Weiter')}${cost?` <small>${cost} Taler</small>`:''}</button>`}</div>
 ${st.need&&!need?`<p class="mut">Dafür brauchst du: ${esc(REZ[st.need].n)}. Kochen kannst du in der Kochnische in deinem Zimmer.</p>`:''}</div>`}
H.hggo=v=>{const[p,i]=v.split('|'),c=hgFor(p);if(!c)return;const st=c.st,h=hgS();
 if(st.need){if(!(G.gift&&G.gift[st.need]>0))return;G.gift[st.need]--}if(st.cost){if(G.taler<st.cost)return;G.taler-=st.cost}
 let t='';if(st.o){const o=st.o[Number(i)];if(!o)return;h.ch[c.c+'.'+c.s]=o[2];t=hgT(o[1])+' '}
 t+=hgT(st.done);try{frAdd(p,6,1)}catch(e){}const r=hgAdv();const nx=hgCur();
 if(D){D.hgp=p;D.hgm=esc(t)+(r?`<br><span class="mut">Belohnung: ${esc(r)}.</span>`:'')+(nx?`<br><b>Als Nächstes:</b> ${esc(hgHint())}`:hgS().fin?'<br><b>Hildes Geheimnis ist gelüftet.</b>':`<br><span class="mut">Kapitel ${hgS().c} ist abgeschlossen. Das nächste beginnt mit einem Brief.</span>`);renderD()}};
{const _kn=DLG.kn;DLG.kn=p=>{const h=_kn(p);const k=hgHtml(p);if(!k)return h;return h.replace(/(<\/div><\/div><\/div>)/,'$1'+k)}}
{const _fp=frPart;frPart=function(p){const h=_fp(p);if(KNPC[p])return h;return hgHtml(p)+h}}
{const _fa=DLG.frapp;DLG.frapp=p=>{const h=_fa(p);if(!h||h.includes('data-a="hggo"'))return h;return h+hgHtml(p)}}
{const _vn=vqNeed;vqNeed=function(p){return hgFor(p)?'!':_vn(p)}}
/* ---------- Orte absuchen ---------- */
{const _o=objs;objs=function(s){const O=_o(s);const c=hgCur();if(c&&c.st.k==='find'&&c.st.sc===s){const[x,y]=c.st.p;O.push({rc:[x-12,y-14,x+12,y+8],ap:nfree(s,x,y+14),lab:c.st.lab,lp:[x,y-30],a:'hgf',v:''})}
 ['hilde','jakob'].forEach(p=>{const pl=hgSync(p);if(pl&&pl.sc===s){const[x,y]=pl.pos;O.push({rc:[x-10,y-28,x+10,y+2],ap:nfree(s,x,y+10),lab:VN[p].n,lp:[x,y-36],a:'kn',v:p})}});
 return O}}
{const _a=act;act=function(o){if(o&&o.a==='hgf'){const c=hgCur();if(!c||c.st.k!=='find'||c.st.sc!==scene)return;const t=hgT(c.st.t);hgAdv();openD('hgmsg','');if(D){D.hgt=t;renderD()}return}return _a(o)}}
DLG.hgmsg=()=>{const nx=hgCur();return`<h2>Hildes Geheimnis</h2><div class="letter"><p>${esc(D.hgt||'')}</p></div>${nx?`<p><b>Als Nächstes:</b> ${esc(hgHint())}</p>`:''}<div class="btns"><button class="px alt" data-a="hgbuch">Tagebuch</button></div>`};
{const _ml=moreList;moreList=function(list){_ml(list);const now=performance.now();
 ['hilde','jakob'].forEach(p=>{const pl=hgSync(p);if(pl&&pl.sc===scene){knDraw(list,p,now);if(hgFor(p)){const[x,y]=pl.pos;list.push({y:y+1,f:()=>bub(x,y-31,'!',Math.round(Math.sin(now/220)*1.5))})}}});
 for(const p in KNPC){if(p==='hilde'||p==='jakob'||!hgFor(p)||KNPC[p].sc!==scene||!knHere(p))continue;const[x,y]=knPos(p);list.push({y:y+1,f:()=>bub(x,y-31,'!',Math.round(Math.sin(now/220)*1.5))})}
 const c=hgCur();if(c&&c.st.k==='find'&&c.st.sc===scene){const[x,y]=c.st.p,b=Math.sin(now/220)*2.5;list.push({y:9998,f:()=>{const t=y-26+b;Pg(X,'#3a2414',[x-6,t-1,x+6,t-1,x,t+8]);Pg(X,'#f2c94c',[x-4,t,x+4,t,x,t+6]);for(let i=0;i<3;i++){const a=now/400+i*2.1;dot(X,'#fff2b0',Math.round(x+Math.cos(a)*9),Math.round(y-4+Math.sin(a)*4),1,1)}}})}}}
/* ---------- Hinweis, Leiste, Tagebuch ---------- */
function hgWhere(p){if(p==='hilde'||p==='jakob'){const pl=hgPlace(p);if(!pl)return isNight()?'nachts nicht unterwegs, komm morgen früh wieder':'gerade nicht da';return pl.sc==='hof'?'im Hof vom Tierheim im Dorf':pl.sc==='museum'?'in der alten Scheune hinter dem Tierheim':'Stadt, Park am Taubenschlag'}
 if(p==='lange')return'in der Kirche im Dorf';if(p==='rosi')return'am Wochenmarkt im Dorf';if(p==='lena')return'im Pfotenladen im Dorf';if(KNPC[p])return PLOC(p);return vqWo(p)}
const HGSC={museum:'alte Scheune hinter dem Tierheim',kueste:'Strandpromenade, am Leuchtturm',wald:'im Wald',hm2:'bei Frau Petersen, Lindenweg'};
function hgHint(){const h=hgS();if(h.fin)return'Die Geschichte ist abgeschlossen.';if(!h.st)return'';if(!h.on){const C=HGC[h.c];if(h.gate&&C&&C.gh)return C.gh;const ms=Math.max(0,h.na-Date.now());return ms>60000?`Warte auf Post. Das nächste Kapitel beginnt in ${cdTxt(ms)}.`:'Gleich kommt ein Brief.'}
 const c=hgCur();if(!c)return'';const st=c.st;if(st.k==='wait')return`${hgT(st.h)} Noch ${cdTxt(Math.max(0,h.w-Date.now()))}.`;if(st.k==='find')return`${hgT(st.h)}`;return`${hgT(st.h)} (${hgWhere(st.p)})`}
function hgPill(){try{const hd=$('#hud');if(!hd)return;let e=$('#hgp');const h=G&&G.hg;if(!h||!h.st||h.fin||(!h.on&&!h.gate&&h.na-Date.now()>60000&&!h.log.length)){if(e)e.hidden=true;return}
 if(!e){e=document.createElement('button');e.id='hgp';e.dataset.a='hgbuch';hd.appendChild(e)}e.hidden=false;e.textContent='Hilde: '+hgHint()}catch(x){}}
function hgRefresh(){try{labels()}catch(e){}hgPill()}
DLG.hgbuch=()=>{const h=hgS();if(!h.st)return'<h2>Hildes Geheimnis</h2><p class="mut">Noch ist nichts passiert. Kümmer dich erst einmal um deine Tiere.</p>';
 let out='',open=0;h.log.forEach(l=>{if(l.h){if(open)out+='</div>';out+=l.t==='Ende'?'<p class="hgend">Ende</p>':`<h3>${esc(l.t)}</h3><div class="hgl">`;open=l.t!=='Ende'}else out+=`<p>${esc(l.t)}</p>`});if(open)out+='</div>';
 return`<h2>Tagebuch: Hildes Geheimnis</h2>${h.fin?'':`<p class="hgnow"><b>Als Nächstes:</b> ${esc(hgHint())}</p>`}${out||'<p class="mut">Noch keine Einträge.</p>'}<p class="mut">Kapitel ${Math.min(h.c+1,HGC.length)} von ${HGC.length}.</p>`};
H.hgbuch=()=>{if(D)closeD();openD('hgbuch','')};
{const _m=DLG.menu;DLG.menu=v=>{const h=_m(v);return G.hg&&G.hg.st?h.replace('<button class="px" data-a="env">','<button class="px" data-a="hgbuch">Tagebuch: Hildes Geheimnis</button><button class="px" data-a="env">'):h}}
/* ---------- Nachklang ---------- */
const HGEPI=[[20,'Tante Hilde und Jakob','Grüße vom Leuchtturm','Liebe{R} {P}, wir waren am Meer. Frau Janssen hat uns die Kammer unterm Leuchtturm gezeigt. Jakob hat die ganze Zeit meine Hand gehalten, als hätte er Angst, ich verschwinde wieder. Fischer Hinnerk hat uns zu den Seehunden gefahren. Es waren vierzehn. Jakob hat einen Film vollgemacht. Alles Liebe, Hilde und Jakob',{herz:10}],
 [60,'Lena','Fotounterricht','Hi {P}! Jakob bringt mir bei, wie man Filme entwickelt. In Emmas Keller ist jetzt eine Dunkelkammer. Es riecht nach Essig und Brötchen. Mein erstes Foto: Herr Brandt und Jakob beim Schach. Herr Brandt verliert jedes Mal und lacht trotzdem. Lena',{taler:30}],
 [120,'Frau Petersen','Konrad','Liebe{R} {P}, ich habe Konrads Grab besucht und ihm alles erzählt. Ich glaube, er wollte all die Jahre, dass jemand die Kiste findet. Sonst hätte er sie verbrannt. Hilde hat mir einen Strauß Rosa Hilde vorbeigebracht. Wir trinken jetzt jeden Donnerstag Kaffee zusammen. Deine Frau Petersen',{herz:8}]];
function hgEpi(){const h=hgS(),now=Date.now();h.ep=h.ep||0;while(h.ep<HGEPI.length&&now>=h.fin+HGEPI[h.ep][0]*3600000){const[,from,sub,txt,rw]=HGEPI[h.ep];const r=vqRew(rw);letter({k:'letter',from,sub,txt:hgT(txt)+(r?` Beigelegt: ${r}.`:'')});h.ep++;save()}}
{const st=document.createElement('style');st.textContent=`.kq.hg{background:rgba(201,160,64,.16);border:1px solid #c9a040}.hgmsg{border-left-color:#c9a040}
#hgp{display:block;margin:4px 0 0 0;max-width:min(78vw,420px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:#2e1c10;color:#f2d98a;border:2px solid #c9a040;font:inherit;font-size:12px;padding:2px 8px;cursor:pointer;text-align:left}
.hgnow{background:rgba(201,160,64,.16);border:1px solid #c9a040;padding:6px 8px}.hgl p{margin:4px 0 8px;padding-left:10px;border-left:2px solid #c9a040}.hgend{text-align:center;font-weight:bold;letter-spacing:2px}`;document.head.appendChild(st)}
setInterval(()=>{try{hgTick()}catch(e){console.error(e)}},15000);setTimeout(()=>{try{hgTick()}catch(e){console.error(e)}},2000);
