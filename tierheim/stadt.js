/* ===================================================================================
   STADT: Innenstadt mit Straßenbahn, Rathaus und Turmuhr, Park mit Brunnen und Taubenschlag
   =================================================================================== */
MAPS2.city={w:960,h:440,n:'Innenstadt'};
const CST=()=>{const k=G.cst||(G.cst={});k.pat=k.pat||[];k.wq=k.wq||{};k.book=k.book||{};k.tk=k.tk||{voli:0,nest:0};k.fd=k.fd||{d:'',l:[]};k.rz=k.rz||{s:0,h:0,ht:0};
 if(!k.code)k.code=[2+Math.floor(Math.random()*7),2+Math.floor(Math.random()*5),1+Math.floor(Math.random()*8)];
 if(!k.hn){const r=rng(hsh('hn'+k.code.join()));k.hn=[...Array(9)].map(()=>1+Math.floor(r()*9));k.hn[6]=k.code[0]}return k};
const CSP={
 taube:{n:'Stadttaube',tk:'voli',need:2,min:35,fc:1,f:['hat einen Faden um die Füße gewickelt, die Zehen sind schon ganz geschwollen','ist gegen eine Glasscheibe geflogen und sitzt benommen am Boden','hat einen verletzten Flügel und kann nicht mehr hochfliegen']},
 spatz:{n:'Haussperling',tk:'voli',need:2,min:30,fc:1,f:['ist aus dem Nest gefallen und noch zu klein zum Fliegen','hat sich in einem Netz am Balkon verfangen']},
 segler:{n:'Mauersegler',tk:'voli',need:3,min:50,fc:1,rare:1,f:['liegt flach auf dem Gehweg. Mauersegler können vom Boden aus nicht starten']},
 eichh:{n:'Eichhörnchen-Baby',tk:'nest',need:4,min:70,fc:1,f:['ist aus dem Kobel gefallen und fiept nach seiner Mutter']}};
Object.keys(CSP).forEach(k=>{const s=CSP[k];s.spr=f=>seaSpr(k,f);s.relA='cfly';s.relT='Freilassen';s.feedT=k==='eichh'?'Aufzuchtmilch geben':k==='segler'?'Insektenbrei geben':'Körner geben';s.fedT=k==='eichh'?['Das Kleine hält das Fläschchen mit beiden Pfoten fest.','Schmatz. Dann rollt es sich ein und schläft.']:['Es pickt vorsichtig, dann immer schneller.','Es frisst! Ein gutes Zeichen.']});
const CTK={voli:{n:'Voliere im Taubenschlag',cap:4},nest:{n:'Aufzuchtkiste',cap:2}};
STC.city={S:CST,sp:CSP,wqDone:'Frisches Stroh, sauberes Wasser. Gleich riecht es wieder nach Heu statt nach Taube.'};
function cityAdd(k){const S=CST(),t=CSP[k].tk;if(!S.tk[t])return'nobuilt';if(S.pat.filter(q=>CSP[q.k].tk===t).length>=CTK[t].cap)return'full';S.pat.push({id:'c'+Date.now()+Math.floor(Math.random()*999),k,at:Date.now(),fed:0,lf:0,til:Date.now()+CSP[k].min*60000});return'ok'}
function cFinds(){const S=CST(),d=dayK();if(S.fd.d===d)return S.fd.l;S.fd={d,l:[]};const r=rng(hsh('cfd'+d)),L=S.fd.l;let n=0;const add=(k,kind,x,y)=>L.push({id:'c'+(n++),k,kind,x:Math.round(x),y:Math.round(y)});
 for(let i=0;i<6;i++){const sp=pick([[40+r()*860,124+r()*10],[40+r()*860,206+r()*10],[120+r()*280,250+r()*150],[600+r()*120,250+r()*150]]);add('flasche','it',sp[0],sp[1])}
 if(S.tk.voli){const ok=Object.keys(CSP).filter(k=>S.tk[CSP[k].tk]&&(!CSP[k].rare||r()<.3));const m=1+(r()<.5?1:0);for(let i=0;i<m&&ok.length;i++){const k=ok[Math.floor(r()*ok.length)];const sp=pick([[60+r()*400,212],[640+r()*200,128],[150+r()*200,400],[880,380]]);add(k,'pat',sp[0],sp[1]);ok.splice(ok.indexOf(k),1)}}
 save();return L}
H.cfd=id=>{const L=cFinds(),f=L.find(q=>q.id===id);if(!f)return;if(f.kind==='it'){L.splice(L.indexOf(f),1);const I=kqInv();I[f.k]=(I[f.k]||0)+1;save();labels();toast(`Pfandflasche eingesammelt (${I[f.k]}). Pfand für Ronjas neues Board.`);return}openD('cpat',id)};
DLG.cpat=id=>{const f=cFinds().find(q=>q.id===id);if(!f)return'';const s=CSP[f.k],why=s.f[hsh(f.k+id+dayK())%s.f.length];return`<div class="dh"><img class="por" src="${up4(s.spr(0),'ks'+f.k)}" alt=""><div><h2>${esc(s.n)}</h2><div class="mut">braucht Hilfe</div></div></div><p>Ein${f.k==='taube'?'e':''} ${esc(s.n)} ${esc(why)}.</p><p class="mut">Im Taubenschlag im Park kannst du es aufpäppeln: ${s.need} Mal füttern, dann freilassen.</p><div class="btns"><button class="px grn" data-a="cpok" data-v="${id}">In den Taubenschlag bringen</button><button class="px alt" data-a="dclose">Später</button></div>${D.kmsg?`<p class="msg">${esc(D.kmsg)}</p>`:''}`};
H.cpok=id=>{const L=cFinds(),f=L.find(q=>q.id===id);if(!f)return;const r=cityAdd(f.k);if(r!=='ok'){D.kmsg=r==='full'?`Die ${CTK[CSP[f.k].tk].n} ist voll. Lass erst ein Tier frei.`:`Dafür fehlt noch die ${CTK[CSP[f.k].tk].n}. Herr Kowalski weiß Rat.`;renderD();return}L.splice(L.indexOf(f),1);save();labels();closeD();toast('Vorsichtig, in beiden Händen, trägst du es zum Taubenschlag.')};
const CFLY=[];
H.cfly=id=>{const S=CST(),q=stnPat(S,id);if(!q||!patReady(q,CSP))return;S.pat.splice(S.pat.indexOf(q),1);S.book[q.k]=(S.book[q.k]||0)+1;S.rel=(S.rel||0)+1;const r=vqRew({herz:q.k==='eichh'?10:5,ans:3,taler:12});CFLY.push({k:q.k,x:244,y:268,t:0});save();hud();labels();
 D.kmsg=(q.k==='eichh'?'Das Eichhörnchen flitzt den Baumstamm hoch, dreht sich auf einem Ast noch einmal um und verschwindet im Grün.':q.k==='segler'?'Du wirfst den Mauersegler sanft in die Luft. Er sackt kurz ab, dann fängt er sich und schießt kreischend über die Dächer.':'Es flattert, dreht eine Runde über den Brunnen und landet auf dem Rathausdach. Frei.')+` (${r})`;renderD()};
/* ---------- Figuren in der Stadt ---------- */
knAdd('kowalski',{loc:'stadt',sc:'city',n:'Herr Kowalski',role:'Taubenvater, Parkbank am Taubenschlag',pos:[300,306],lk:{hair:'#c8c8c8',skin:'#e8b890',shirt:'#6a5a4a',pants:'#3a3a40',old:1},
 over:(x,y,now)=>{if(Math.floor(now/900)%3===0){dot(X,'#e8d6a8',x+6,y-12,2,1);dot(X,'#e8d6a8',x+9,y-8)}},
 frl:[['Die Graue da heißt Gertrud. Sie ist die Chefin.','Tauben sind keine Ratten. Tauben sind Familienmenschen.'],['Früher hatte ich einen Schlag auf dem Dach. Mit Brieftauben. Die kamen aus Belgien zurück. Alleine!','Die Leute sehen Dreck. Ich sehe Gertrud, Otto, Fritzi, Kalle …'],['Sie sind ein anständiger Mensch. Das sage ich nicht oft.','Gertrud mag Sie. Das ist eine Ehre.']],like:{kuchen:1,blume:-1}});
knAdd('aylin',{loc:'stadt',sc:'city',n:'Aylin',role:'Café „Bohne“',pos:[166,128],lk:{hair:'#1a1210',skin:'#d8a47a',shirt:'#8a3a4a',pants:'#3a3a50',fem:1,long:1},when:()=>!isNight(),
 over:(x,y)=>{Rr(X,'#f4f0e9',x-4,y-16,8,10);Rr(X,'#d8c8b8',x-4,y-16,8,1)},
 frl:[['Kaffee? Ich hab immer Kaffee.','Mein Vater hat gesagt: Ein Café ist ein Wohnzimmer für alle.'],['Wenn du Hunger hast, sag Bescheid. Es bleibt immer Kuchen übrig. Immer.','Jules spielt jeden Abend vor meinem Fenster. Ich tu genervt. Bin ich nicht.'],['Du bist jetzt Stammgast. Das ist hier wie Familie.','Für dich gibt es immer einen Platz am Fenster.']],like:{blume:1,kuchen:-1}});
knAdd('jules',{loc:'stadt',sc:'city',n:'Jules',role:'Straßenmusiker am Brunnen',pos:[548,368],dir:'d',lk:{hair:'#6a4a2a',skin:'#f0c8a0',shirt:'#3a6a8a',pants:'#5a4a3a',long:1},when:()=>!isNight(),
 under:(x,y)=>{Rr(X,'#2a1d15',x+8,y-4,14,6);Rr(X,'#7a2a3a',x+9,y-3,12,4);for(let i=0;i<3;i++)E(X,'#f2c94c',x+11+i*3,y-2,1.2,1)},
 over:(x,y,now)=>{E(X,'#b8862c',x-1,y-11,5,4);E(X,'#8a5a1a',x-1,y-11,2,2);St(X,'#6b4428',2,[x+2,y-13,x+9,y-19]);const n=Math.floor(now/400)%4;if(n<2){X.fillStyle='#2a1d15';X.fillRect(x-12+n*3,y-30-n*2,1,4);X.fillRect(x-12+n*3,y-27-n*2,2,2)}},
 frl:[['Musik ist das Einzige, das ich habe. Und meine Gitarre. Und meine Socken.','Die Akustik am Brunnen ist die beste der Stadt. Probier mal.'],['Ich spiel seit sieben Jahren hier. Hab schon drei Bürgermeister überlebt.','Manchmal spiel ich nur für die Tauben. Die klatschen nicht, aber sie bleiben.'],['Ich schreib ein Lied über dich. Es heißt „Die mit den Tieren“.','Du bist mein liebstes Publikum.']],like:{kuchen:1,lk:-1}});
knAdd('ronja',{loc:'stadt',sc:'city',n:'Ronja',role:'Skaterin, vierzehn',pos:()=>{const t=performance.now()/1000;return[836+Math.round(Math.sin(t*1.3)*28),322]},lk:{hair:'#c8462c',skin:'#f0c8a0',shirt:'#2a2a30',pants:'#5a6a8a',fem:1},when:()=>!isNight()&&phase()!=='morgen',
 under:(x,y)=>{Rr(X,'#3a2a1a',x-7,y-1,14,2);Rr(X,'#e8833a',x-7,y-2,14,1);E(X,'#f4f0e9',x-5,y+1,1.2,1.2);E(X,'#f4f0e9',x+5,y+1,1.2,1.2)},
 frl:[['Was? Ich bin nicht unfreundlich. Ich bin ehrlich.','Erwachsene verstehen Skaten nicht. Du vielleicht. Mal sehen.'],['Ich spray nur Tiere. Füchse, Tauben, einmal einen Wal. Legal, auf den freigegebenen Wänden.','Mein Traum: eine ganze Hauswand voller Tiere.'],['Okay, du bist echt in Ordnung.','Wenn ich berühmt bin, mal ich dein Tierheim. Kostenlos.']],like:{lk:1,blume:-1}});
/* ---------- Aufgaben in der Stadt ---------- */
kq('kowalski',[
 {id:'k1',typ:'pay',t:'Körner für Gertrud',pay:15,ask:'Was wollen Sie? Mich auch verscheuchen? … Ach so. Sie sind vom Tierheim. Hm. Gertrud hat Hunger, und meine Rente ist erst am Ersten. Fünfzehn Taler für einen Sack Körner. Wenn Sie wollen.',hint:'Bezahl 15 Taler für Körner.',done:'Er streut die Körner aus. Dreißig Tauben landen gleichzeitig. Herr Kowalski lächelt. Zum ersten Mal.',rew:{herz:3}},
 {id:'k2',typ:'pay',t:'Der alte Taubenschlag',pay:120,ask:'Sehen Sie den Taubenschlag da? Den hab ich vor zwanzig Jahren gebaut. Für verletzte Vögel. Dann kam der Sturm. Mit hundertzwanzig Talern für Holz und Draht bau ich ihn wieder auf. Dann können wir verletzte Tiere pflegen. Sie und ich.',hint:'Bezahl 120 Taler für Holz und Draht.',done:'Drei Tage lang hämmert und sägt Herr Kowalski. Dann steht der Taubenschlag wieder, mit frischem Stroh und einer Voliere. Die erste Patientin zieht sofort ein: eine Taube mit einem Faden um die Füße.',rew:{ans:8},fin:()=>{const S=CST();S.tk.voli=1;cityAdd('taube');S.fd.d=''}},
 {id:'k3',typ:'cond',t:'Drei zurück in die Freiheit',ask:'Wenn drei Vögel wieder fliegen, bau ich eine Aufzuchtkiste. Für die ganz Kleinen. Eichhörnchen fallen im Frühjahr ständig aus den Bäumen.',hint:'Pflege drei Tiere gesund und lass sie frei.',ok:()=>(CST().rel||0)>=3,pg:()=>`Freigelassen: ${Math.min(3,CST().rel||0)} von 3`,done:'Die Aufzuchtkiste steht im Schlag, mit Wärmflasche und Wollsocke. Herr Kowalski nennt sie „das Kinderzimmer“.',rew:{taler:40,ans:4},fin:()=>{CST().tk.nest=1;CST().fd.d=''}},
 {id:'k4',typ:'find',t:'Otto ist weg',sc:'city',p:[920,92],ff:'Ganz hinten im Hinterhof, zwischen den Mülltonnen, sitzt eine Taube mit grünem Ring am Bein. Otto. Er gurrt empört, als hätte er auf dich gewartet.',ask:'Otto ist nicht zurückgekommen. Seit drei Tagen. Er hat einen grünen Ring. Er versteckt sich gern in dunklen Ecken, der Feigling. Vielleicht im Hinterhof ganz rechts?',hint:'Such Otto im Hinterhof ganz rechts.',done:'Herr Kowalski hält Otto an die Wange. Er sagt lange nichts. Dann: „Danke. Wirklich.“',rew:{herz:8,ans:5}}]);
kq('aylin',[
 {id:'a1',typ:'find',t:'Die Milchkanne',sc:'city',p:[424,126],ff:'Neben der Bäckerei steht eine große Milchkanne. Auf dem Deckel klebt ein Zettel: „Für Aylin, nicht trinken!“',ask:'Die Bäckerei hat meine Milch angenommen, und ich hab keine Hand frei. Holst du sie mir? Steht bestimmt vor der Bäckerei. Bitte, bitte, bitte.',hint:'Hol die Milchkanne vor der Bäckerei.',done:'„Du rettest mir den Tag! Hier, ein Stück Pistazienkuchen. Und Geld für die Tiere. Keine Widerrede.“',rew:{taler:30,herz:3}},
 {id:'a2',typ:'pay',t:'Adoptionstag im Café',pay:60,ask:'Ich hab eine Idee! Ein Adoptionstag im Café. Du druckst Plakate, ich mach Kuchen, und die Leute lernen deine Tiere kennen. Sechzig Taler für den Druck. Ich häng sie überall auf.',hint:'Bezahl 60 Taler für Plakate.',done:'Überall in der Stadt hängen Plakate mit deinen Tieren. Heute kommen mehr Familien als sonst.',rew:{ans:8},fin:()=>{CST().adop=dayK()}},
 {id:'a3',typ:'find',t:'Minka ist ausgebüxt',sc:'city',p:[916,70],when:()=>isNight(),ff:'Zwei grüne Augen leuchten aus einem Karton im Hinterhof. Minka, die Cafékatze. Sie lässt sich hochheben und schnurrt sofort.',ask:'Minka, meine Cafékatze, ist nicht nach Hause gekommen. Sie geht nachts immer in den Hinterhof, auf Mäusejagd. Schaust du heute Nacht nach?',hint:'Such Minka nachts im Hinterhof ganz rechts.',done:'Aylin drückt Minka so fest, dass die Katze protestiert. „Nie wieder. Ab jetzt schläfst du drinnen.“',rew:{herz:8,ans:3}}]);
kq('jules',[
 {id:'u1',typ:'pay',t:'Ein Lied für die Tiere',pay:5,ask:'Hey! Ich spiel heute nur Lieder über Tiere. Hund, Katze, Taube, alles. Fünf Taler in den Koffer, und du darfst dir eins wünschen.',hint:'Wirf 5 Taler in Jules’ Gitarrenkoffer.',done:'Jules spielt „Der Hund vom Hinterhof“. Zwei Kinder tanzen, eine Taube landet auf seinem Kopf. Er spielt einfach weiter.',rew:{herz:3}},
 {id:'u2',typ:'find',t:'Bass ist weg',sc:'city',p:[162,402],ff:'Unter einer Hecke im Park liegt ein großer, zotteliger Hund und kaut glücklich an einem Ast. Bass. Er wedelt, als er seinen Namen hört.',ask:'Bass ist weg! Mein Hund! Groß, zottelig, sieht aus wie ein Wischmopp. Er war gerade noch da. Er buddelt gern unter Hecken, unten links im Park.',hint:'Such Bass unten links im Park.',done:'Jules umarmt Bass, Bass leckt Jules ab. Dann spielt Jules ein Lied für dich. Es heißt „Die mit den Tieren“.',rew:{herz:10,ans:3}},
 {id:'u3',typ:'pay',t:'Benefizkonzert',pay:100,ask:'Ich will ein Konzert für dein Tierheim spielen. Richtig, mit Bühne im Park. Die Bühne kostet hundert. Aber wenn die Leute kommen, kommt das doppelt zurück. Versprochen.',hint:'Bezahl 100 Taler für die Bühne.',done:'Am Abend steht halb die Stadt im Park. Jules spielt zwei Stunden. Am Ende geht ein Hut herum, und er ist voll.',rew:{ans:15,herz:10,taler:180},fin:()=>{CST().konz=1;RB.city=null}}]);
kq('ronja',[
 {id:'r1',typ:'cond',t:'Kunst oder Schmiererei',ask:'Die Seitenwand vom Café ist grau und hässlich. Ich würd da Tiere draufsprühen. Legal! Aber Aylin muss es erlauben, und Erwachsene hören nicht auf mich. Fragst du sie?',hint:'Frag Aylin, ob Ronja die Café-Wand bemalen darf.',ok:()=>!!CST().wall,pg:()=>CST().wall?'Aylin hat Ja gesagt!':'Aylin weiß noch nichts davon.',done:'Zwei Tage später leuchtet an der Café-Wand ein riesiges Bild: ein Fuchs, eine Taube, ein Hund und eine Katze, die zusammen Kaffee trinken. Die Leute bleiben stehen.',rew:{ans:6,herz:4},fin:()=>{CST().mural=1;RB.city=null}},
 {id:'r2',typ:'cond',t:'Die Turmuhr',ask:'Ich hab beim Rathaus einen Zettel gefunden. Uralt. Da steht: „Die Turmuhr hütet, was die Stadt vergessen hat.“ Und dann drei Rätsel. Ich krieg’s nicht raus. Du vielleicht?',hint:'Der Zettel: „Das Haus mit dem grünen Balkon trägt die erste Zahl. Wer auf dem Denkmal sitzt, ist die zweite. Die Linie, die durch die Stadt rollt, die dritte. Dann öffnet sich die Tür unter der Turmuhr.“',ok:()=>CST().rz.s>=1,pg:()=>CST().rz.s?'Die Tür unter der Turmuhr ist offen!':czHint(),extra:()=>CST().rz.s?'':`<button class="px" data-a="czh">Tipp</button>`,done:'Ronja pfeift. „Krass. Du bist ja ein richtiger Detektiv.“',rew:{ans:12,herz:6}},
 {id:'r3',typ:'col',t:'Ein neues Board',its:[['flasche',8]],ask:'Mein Board ist gebrochen. Zwei Jahre gespart. Ich sammel jetzt Pfandflaschen. Hilfst du? Acht Stück, dann hab ich’s zusammen.',hint:'Sammle Pfandflaschen in der Stadt.',done:'Ronja steht auf ihrem neuen Board und grinst. „Erster Trick ist für dich.“ Sie macht einen Kickflip und landet sauber.',rew:{herz:8,ans:3}}]);
const CZH=['Schau dir die Häuser rechts vom Rathaus an. Eins hat einen grünen Balkon. Die Hausnummer steht auf dem Schild neben der Tür.','Auf dem Denkmal mitten im Brunnen sitzen immer Tauben. Zähl sie.','Die Straßenbahn fährt alle halbe Minute vorbei. Vorn steht ihre Linie.','Die Tür ist unten am Rathaus, unter der Turmuhr.'];
function czHint(){const z=CST().rz;return z.h?CZH.slice(0,z.h).map((t,i)=>`Tipp ${i+1}: ${t}`).join(' '):''}
H.czh=()=>{const z=CST().rz;if(z.h>=CZH.length)return;if(z.h&&Date.now()-z.ht<60000){D.kmsg='Den nächsten Tipp gibt’s gleich. Erst mal selbst probieren!';renderD();return}z.h++;z.ht=Date.now();save();renderD()};
/* Aylin erlaubt die Wand */
KNPC.aylin.extra=()=>{const q=kqCur('ronja');return q&&q.id==='r1'&&kqS('ronja').a&&!CST().wall?`<div class="btns"><button class="px" data-a="cwall">Darf Ronja die Seitenwand bemalen?</button></div>`:''};
H.cwall=()=>{CST().wall=1;save();D.kmsg='„Ronja? Die Kleine mit den roten Haaren? … Ach, warum nicht. Aber Tiere! Und keine Schimpfwörter!“';renderD()};
/* Adoptionstag: ein Besucher mehr */
{const _ax=window.adX;window.adX=()=>(_ax?_ax():0)+(G.loc==='stadt'&&G.cst&&G.cst.adop===dayK()?1:0)}
/* Turmuhr-Tür */
DLG.cclock=()=>{const z=CST().rz;if(z.s)return`<h2>Die Tür unter der Turmuhr</h2><p>Die kleine Kammer ist leer. Nur das Uhrwerk tickt.</p>`;const v=z.v||(z.v=[0,0,0]);return`<h2>Die Tür unter der Turmuhr</h2><p>Eine kleine, eiserne Tür mit drei Zahlenrädern. Dahinter hört man das Uhrwerk ticken.</p><div class="btns" style="justify-content:center">${v.map((d,i)=>`<button class="px" data-a="ccz" data-v="${i}" style="min-width:52px;font-size:22px">${d}</button>`).join('')}</div><p class="mut">Tipp auf ein Rad, um es weiterzudrehen.</p><div class="btns"><button class="px grn" data-a="cco">Öffnen</button></div>${D.kmsg?`<p class="msg">${esc(D.kmsg)}</p>`:''}`};
H.ccz=i=>{const v=CST().rz.v;v[i]=(v[i]+1)%10;D.kmsg=null;renderD()};
H.cco=()=>{const S=CST(),z=S.rz;if(z.v.join()!==S.code.join()){D.kmsg='Die Räder klicken, aber die Tür bleibt zu.';renderD();return}z.s=1;G.dinv.stadtuhr=(G.dinv.stadtuhr||0)+1;G.inv.schieber=1;G.taler+=200;save();hud();D.kmsg=null;
 openD('kmsg','Die Tür schwingt auf. In der Kammer liegt eine verstaubte Kiste: ein kleines Modell der Turmuhr, das wirklich tickt, eine Schiebermütze in Tiergröße und 200 Taler, „für die Tiere der Stadt“, steht auf einem Zettel. Datum: vor hundert Jahren. Erzähl es Ronja.')};
Object.assign(DEKO,{stadtuhr:{n:'Turmuhr-Modell',ev:'kz'}});
Object.assign(ACC,{schieber:{n:'Schiebermütze',s:'h',r:'l',ev:'kz'}});
{const _ad=accDraw;accDraw=function(x,k,p,fr){if(k==='schieber'){const[a,b]=p;Rr(x,'#6a5a4a',a-3,b-3,7,3);Rr(x,'#8a7a6a',a-3,b-3,7,1);Rr(x,'#5a4a3a',a+2,b-1,4,1);return}return _ad(x,k,p,fr)}}
{const _dk=dkS;dkS=function(k,f){if(k!=='stadtuhr')return _dk(k,f);const id='kzu'+(f||0);if(DKC[id])return DKC[id];const c=cv(24,30),x=c.getContext('2d'),b=29;Rr(x,'#6b4428',5,b-4,14,4);Rr(x,'#c8b898',7,b-22,10,18);Pg(x,'#a8483a',[5,b-22,19,b-22,12,b-29]);E(x,'#f4f0e9',12,b-15,4,4);E(x,'#2a1d15',12,b-15,4,4);E(x,'#f4f0e9',12,b-15,3,3);Rr(x,'#2a1d15',12,b-17,1,2);Rr(x,'#2a1d15',12,b-15,2,1);return DKC[id]=c}}
/* ---------- Szene: Hintergrund ---------- */
const CWIN=[];
const CBEDS=[[150,252,60,10],[700,252,60,10],[388,276,40,8],[532,276,40,8]];
const CBUSH=[[30,238],[190,238],[330,238],[436,238],[526,238],[590,238],[840,238],[930,238]];
const CTREE=[[80,270],[150,420],[360,410],[640,262],[700,420],[900,262],[600,410]];
function cBg(){const S=CST(),se=season(),wi=se==='wi',k='c'+se+(S.mural||0)+(S.konz||0)+S.tk.voli+S.tk.nest;if(RB.city&&RB.city.k===k)return RB.city;const c=cv(960,440),x=c.getContext('2d'),r=rng(911);c.k=k;RB.city=c;CWIN.length=0;
 const win=(a,b,w,h,o)=>{gWin(x,a,b,w,h,o);CWIN.push([a,b,w,h])};
 /* ---------- Park ---------- */
 const GP=wi?['#b8c8d8','#e2eaf2','#d0dce8','#ffffff']:se==='he'?['#6a7a2a','#8a9a3e','#a0ac4a','#c8c46a']:['#3f7a32','#5a9a3e','#6eae48','#9ccc5e'];
 gGrass(x,0,228,960,212,GP,r,wi?null:se==='he'?['#e8833a','#c8462c']:['#f4f0e9','#f2c94c','#e89ab0','#8a8ae8']);
 const ins=(a,b)=>(b>=316&&b<342)||(a>=470&&a<492&&b>=228)||(((a-480)/86)**2+((b-330)/50)**2<1);gGravel(x,ins,0,228,960,212,se,r);
 /* Brunnen */
 gE(x,'rgba(0,0,0,.22)',484,340,60,20);gE(x,'#4a4640',480,333,58,21);gE(x,'#9a958c',480,332,57,20);gE(x,'#b8b2a8',480,330,56,18);for(let a=0;a<6.283;a+=.33){const px=480+Math.cos(a)*56,py=331+Math.sin(a)*19;Rr(x,'#7a766e',Math.round(px),Math.round(py)-1,1,3)}
 gE(x,'#6a665e',480,333,50,15);const wc=wi?['#b8c8d8','#d8e4ee','#eef4fa']:['#2a6a98','#3f86bc','#6ab0dc'];gE(x,wc[0],480,334,49,14);gE(x,wc[1],480,333,46,12);gE(x,wc[2],472,329,26,5);for(let i=0;i<14;i++)Rr(x,'rgba(255,255,255,.5)',454+Math.floor(r()*50),326+Math.floor(r()*14),3,1);
 gE(x,'#4a4640',480,330,13,6);gE(x,'#a8a49c',480,329,12,5);gE(x,wc[1],480,329,9,3);Rr(x,'#3a3630',473,296,14,32);gAshlar(x,474,296,12,32,'#b0aa9c',rng(3));Rr(x,'#8a867e',471,294,18,3);Rr(x,'#c8c4bc',471,294,18,1);
 /* Denkmal: Herr mit Hut und Spazierstock, grüne Patina */
 const pa='#4f7a68',pd='#365848',pl='#7aa894';Rr(x,pd,474,276,5,18);Rr(x,pd,481,276,5,18);Rr(x,pa,475,276,3,17);Rr(x,pa,482,276,3,17);Rr(x,pd,472,258,16,20);Rr(x,pa,473,259,13,18);Rr(x,pl,473,259,2,16);Rr(x,pd,468,262,4,12);Rr(x,pa,469,262,2,11);Rr(x,pd,488,260,6,3);Rr(x,pd,493,260,2,20);gE(x,pd,480,253,5,5);gE(x,pa,479,252,4,4);dot(x,pl,477,250,2,2);Rr(x,pd,473,246,14,2);Rr(x,pd,476,240,8,6);Rr(x,pa,477,241,5,4);
 /* Beete, Büsche, Bäume */
 CBEDS.forEach(([a,b,w,h])=>gBed(x,a,b,w,h,se,r));
 /* Taubenschlag */
 const op=S.tk.voli;gE(x,'rgba(0,0,0,.22)',250,304,20,4);Rr(x,'#2a1a0e',243,262,8,42);Rr(x,'#6b4428',244,262,6,42);Rr(x,'#8a5a34',244,262,1,42);Pg(x,'#5e3a20',[238,304,247,296,256,304]);
 Rr(x,'#2a1a0e',221,234,48,32);gPlank(x,222,235,46,30,op?'#e8dcc4':'#9a9080',r);for(let i=0;i<3;i++){const a=228+i*13;Rr(x,'#2a1a0e',a-1,243,9,10);gE(x,'#2a1a0e',a+3.5,243,4.5,4);Rr(x,'#120a06',a,244,7,9);gE(x,'#120a06',a+3.5,244,3.5,3);Rr(x,'#8a5a34',a-2,253,11,2);Rr(x,'#c08c5a',a-2,253,11,1)}
 Pg(x,'#2a1a0e',[216,237,274,237,245,216]);gClip(x,0,0,960,440,()=>{x.save();x.beginPath();x.moveTo(218,236);x.lineTo(272,236);x.lineTo(245,218);x.closePath();x.clip();gRoof(x,216,216,58,21,op?'#a8483a':'#6a5a4a',r,wi)});Rr(x,'#2a1a0e',243,210,4,8);Pg(x,op?'#c8a04a':'#6a6a60',[245,204,249,210,241,210]);
 if(!op){St(x,'#3a2a1a',2,[224,238,266,262]);Rr(x,'#7a6a5a',226,250,36,3);dot(x,'#1e1e24',236,236,6,4)}
 if(op){Rr(x,'#2a1a0e',269,247,26,20);Rr(x,'#e8dcc4',270,248,24,18);Rr(x,'rgba(160,200,220,.18)',271,249,22,16);for(let i=0;i<7;i++)Rr(x,'#7a7a82',270+i*4,248,1,18);for(let i=0;i<5;i++)Rr(x,'#7a7a82',270,248+i*4,24,1);Rr(x,'#8a5a34',269,266,26,2);Rr(x,'#e8c26a',272,262,20,3);for(let i=0;i<8;i++)dot(x,'#c8a04a',273+i*2,262)}
 if(S.tk.nest){Rr(x,'#2a1a0e',201,284,18,14);gPlank(x,202,285,16,12,'#a8774a',r,1);Rr(x,'#f4e3c1',204,284,12,3);dot(x,'#c8462c',208,283,4,2)}
 /* Spielplatz */
 Rr(x,'rgba(0,0,0,.2)',702,388,70,3);Rr(x,'#2a1a0e',699,345,72,43);gN(x,702,348,66,37,wi?'#eef2f6':'#e6d29c',.12,r,.6);for(let i=0;i<3;i++){Rr(x,'#8a5a34',699,345+i*0,72,3);}Rr(x,'#8a5a34',699,345,72,3);Rr(x,'#a8774a',699,345,72,1);Rr(x,'#8a5a34',699,385,72,3);Rr(x,'#8a5a34',699,345,3,43);Rr(x,'#8a5a34',768,345,3,43);
 if(!wi){gE(x,'#c8b07a',720,364,8,4);gE(x,'#d8c08a',718,362,6,3);Rr(x,'#c8462c',716,360,6,5);Rr(x,'#e8604a',716,360,6,1);Rr(x,'#3f8fd0',742,368,8,6);Rr(x,'#6ab0dc',742,368,8,1);St(x,'#2a2a30',1,[742,368,746,364,750,368]);Rr(x,'#f2c94c',752,358,2,8);Pg(x,'#f2c94c',[748,358,758,358,753,354])}
 [[780,360],[808,360]].forEach(([a,b])=>{Rr(x,'#1e1e24',a-1,b-28,3,28);Rr(x,'#3f8fd0',a,b-28,1,28)});Rr(x,'#1e1e24',779,334,32,3);Rr(x,'#3f8fd0',779,334,32,1);St(x,'#5a5a62',1,[790,337,790,350]);St(x,'#5a5a62',1,[798,337,798,350]);Rr(x,'#c8462c',788,350,12,2);
 /* Halfpipe */
 Rr(x,'rgba(0,0,0,.22)',800,337,92,5);Rr(x,'#5a6068',798,308,94,30);gN(x,800,310,90,26,'#a8b0b8',.08,r,.3);for(let i=0;i<6;i++)Rr(x,'rgba(255,255,255,.1)',800,312+i*4,90,1);Rr(x,'#d8dce0',800,309,90,2);Rr(x,'#8a929a',800,311,90,1);
 Pg(x,'#5a6068',[798,308,790,338,798,338]);Pg(x,'#5a6068',[892,308,900,338,892,338]);if(!wi){x.fillStyle='#e8506a';x.font='bold 8px monospace';x.fillText('RONJA',820,327);St(x,'#3f8fd0',2,[808,330,816,318]);St(x,'#f2c94c',2,[866,322,880,316])}
 /* Bühne */
 if(S.konz){Rr(x,'rgba(0,0,0,.25)',602,264,70,4);Rr(x,'#2a1a0e',599,239,72,26);gPlank(x,600,240,70,24,'#8a5a34',r,1);Rr(x,'#1e1e24',603,214,2,26);Rr(x,'#1e1e24',665,214,2,26);Rr(x,'#1e1e24',603,214,64,2);for(let i=0;i<7;i++){const cc=pick(['#e8833a','#f2c94c','#c8462c','#3f8fd0','#8fd07a']);St(x,'#1e1e24',1,[605+i*9,216,609+i*9,219]);gE(x,cc,609+i*9,221,2,3);dot(x,gS(cc,.4),608+i*9,220)}Rr(x,'#1e1e24',612,246,6,10);Rr(x,'#1e1e24',652,246,6,10)}
 /* Bänke, Laternen, Mülleimer im Park */
 [[290,300],[640,300],[380,380],[560,392]].forEach(([a,b])=>gBench(x,a,b,28,wi));
 gLamp(x,452,312,wi);gLamp(x,508,312,wi);gLamp(x,180,312,wi);gLamp(x,760,312,wi);gBin(x,520,306,'#3a5a3a');gBin(x,330,312,'#3a5a3a');
 /* Zaun und Tor */
 CBUSH.forEach(([a,b])=>gBush(x,a,b,14,8,se,r,se==='fr'?'#e89ab0':null));
 gFence(x,0,226,460,wi);gFence(x,502,226,458,wi);gPillar(x,450,232,16,wi);gPillar(x,494,232,16,wi);
 CTREE.forEach(([a,b],i)=>gTree(x,a,b+2,1.15,se,r,i%2));
 /* ---------- Gehweg unten ---------- */
 gPav(x,0,196,960,30,wi?'#d8dce2':'#bcb6ac',r,12,8);gCurb(x,0,194,960,'#d4d0c8');
 [[100,214],[420,214],[800,214]].forEach(([a,b])=>{Rr(x,'#2a2a30',a-9,b-4,18,8);Rr(x,'#3a3a42',a-8,b-3,16,6);for(let i=0;i<5;i++)Rr(x,'#1e1e24',a-7+i*3,b-3,1,6);gTree(x,a,b+1,.8,se,r)});
 /* Haltestelle */
 Rr(x,'rgba(0,0,0,.2)',642,214,50,3);Rr(x,'#1e1e24',641,198,2,16);Rr(x,'#1e1e24',689,198,2,16);Rr(x,'rgba(180,220,240,.35)',643,199,46,13);Rr(x,'rgba(255,255,255,.4)',645,200,2,11);Rr(x,'#2a2a30',640,196,52,3);Rr(x,'#3a3a42',640,196,52,1);Rr(x,'#5e3a20',648,208,30,2);
 Rr(x,'#1e1e24',696,190,2,24);gE(x,'#1e1e24',697,188,6,6);gE(x,'#3d8445',697,188,5,5);gE(x,'#f2c94c',697,188,3,3);x.fillStyle='#1e1e24';x.font='bold 5px monospace';x.fillText('H',695,190);
 /* ---------- Straße mit Straßenbahngleisen ---------- */
 gN(x,0,142,960,54,'#4e4e56',.12,r,.5);for(let i=0;i<30;i++){const a=Math.floor(r()*940),b=146+Math.floor(r()*44);St(x,'#3e3e46',1,[a,b,a+4+r()*8,b+r()*3])}
 gCob(x,0,150,960,38,wi?'#9aa0a8':'#7e7a74',r,5);Rr(x,'#3a3a40',0,150,960,1);Rr(x,'#3a3a40',0,187,960,1);
 [155,163,174,182].forEach(y=>{Rr(x,'#2a2a30',0,y,960,2);Rr(x,'#b8bcc4',0,y,960,1);for(let a=0;a<960;a+=40)Rr(x,'#e8ecf0',a+Math.floor(r()*30),y,4,1)});
 [[278,322],[718,762]].forEach(([a,b])=>{for(let X0=a;X0<b;X0+=8){Rr(x,'#e8e6e0',X0,143,5,51);for(let i=0;i<18;i++)dot(x,'#a8a6a0',X0+Math.floor(r()*5),143+Math.floor(r()*51))}});
 gE(x,'#3a3a40',400,192,0,0);Rr(x,'#2a2a30',380,190,12,4);for(let i=0;i<4;i++)Rr(x,'#1e1e24',381+i*3,191,1,2);
 if(wi){for(let a=0;a<960;a+=2){const s=1+Math.floor(r()*3);Rr(x,'#eef4fa',a,142,2,s);Rr(x,'#eef4fa',a,196-s,2,s)}}
 /* ---------- Gehweg oben ---------- */
 gPav(x,0,108,960,34,wi?'#d8dce2':'#c4beb4',r,12,8);gCurb(x,0,139,960,'#d4d0c8');
 /* ---------- Häuserzeile ---------- */
 Rr(x,'#2a2228',0,0,960,108);
 const roofs=[[0,110,'#8a3a2a'],[110,110,'#5a4a5a'],[220,80,'#8a3a2a'],[300,80,'#5a6a4a'],[380,80,'#7a4a2a'],[700,100,'#4a5a6a'],[800,100,'#8a3a2a']];
 roofs.forEach(([a,w,rc])=>{gRoof(x,a,0,w,16,rc,r,wi)});
 [[30,'#9a4a3a'],[180,'#9a4a3a'],[262,'#8a5a4a'],[740,'#9a4a3a'],[868,'#8a5a4a']].forEach(([a,c2])=>gChim(x,a,2,8,10,c2,wi));
 const cor=(a,w,y,c2)=>{Rr(x,gS(c2,-.35),a,y,w,4);Rr(x,gS(c2,.1),a,y,w,2);Rr(x,'#fbf8f2',a,y,w,1);Rr(x,'rgba(0,0,0,.18)',a,y+4,w,2)};
 const sock=(a,w,c2)=>{gAshlar(x,a,98,w,10,c2||'#a8a090',r)};
 const pipe=a=>{Rr(x,'#5a5a62',a,16,3,92);Rr(x,'#8a8a92',a,16,1,92);for(let y=24;y<108;y+=18)Rr(x,'#3a3a42',a-1,y,5,2);Rr(x,'#5a5a62',a-1,104,5,4)};
 // Haus 0: Backstein
 gBrick(x,0,16,110,92,'#a8503a',r);cor(0,110,44,'#c8bca8');cor(0,110,76,'#c8bca8');sock(0,110);
 for(let fl=0;fl<2;fl++)for(let i=0;i<3;i++)win(14+i*34,22+fl*32,14,18,{cur:['#f4f0e9','#e8c8a8','#c8d8e8'][(i+fl)%3],box:fl?'#e8506a':null,arch:!fl});
 win(70,84,14,12,{cur:'#f4f0e9'});gDoor(x,40,82,16,26,'#5a3a20',{tr:1,lamp:1});
 if(S.mural){gClip(x,2,18,106,26,()=>{});Rr(x,'#2a2228',2,46,104,28);Rr(x,'#f4ecdc',3,47,102,26);gE(x,'#e8833a',20,64,10,7);Pg(x,'#e8833a',[12,58,15,50,19,58]);Pg(x,'#e8833a',[21,58,25,50,28,58]);Rr(x,'#f4f0e9',16,66,8,3);dot(x,'#1e1e24',16,61,2,2);dot(x,'#1e1e24',23,61,2,2);dot(x,'#1e1e24',19,65,2,1);Pg(x,'#e8833a',[28,66,38,60,34,70]);
  gE(x,'#8a8a96',52,64,8,6);gE(x,'#6a7a8a',58,57,4,4);dot(x,'#5a9a7a',55,60,3,1);dot(x,'#e8833a',61,57,2,1);dot(x,'#1e1e24',58,56);gE(x,'#a8693a',82,64,9,6);gE(x,'#8a5a34',90,57,5,4);Rr(x,'#8a5a34',86,52,2,4);Rr(x,'#8a5a34',92,52,2,4);dot(x,'#1e1e24',91,56);Pg(x,'#a8693a',[74,62,68,56,72,66]);
  Rr(x,'#f4f0e9',38,66,8,6);Rr(x,'#8a5a34',39,67,6,3);dot(x,'#f4f0e9',45,68,2,2);Rr(x,'#3f8fd0',3,71,102,2);x.fillStyle='#c8462c';x.font='bold 6px monospace';x.fillText('ALLE AN EINEN TISCH',8,53)}
 pipe(107);
 // Haus 1: Café Bohne
 gWall(x,110,16,110,64,'#efe4cc',r);cor(110,110,44,'#d8c8a8');for(let fl=0;fl<2;fl++)for(let i=0;i<3;i++)win(122+i*34,22+fl*32,14,16,{sh:'#3d6a4a',box:'#e8506a'});
 Rr(x,'#14201a',110,78,110,30);gPlank(x,111,80,108,28,'#2f4a3a',r);Rr(x,'#c8a04a',110,78,110,2);
 [[114,48],[190,22]].forEach(([a,w])=>{Rr(x,'#14201a',a-1,85,w+2,18);Rr(x,'#e8c890',a,86,w,16);Rr(x,'#f8e0a8',a,86,w,4);Rr(x,'#c8a070',a,98,w,4);Rr(x,'#14201a',a,97,w,1);for(let i=0;i<w/8;i++){Rr(x,'#f4f0e9',a+3+i*8,92,4,5);Rr(x,'#8a5a34',a+4,93,2,1)}gE(x,'#c88a3a',a+w-6,95,3,2);gE(x,'#e8b8c0',a+5,95,3,2);dot(x,'rgba(255,255,255,.6)',a+1,87,1,8)});
 gDoor(x,168,84,18,24,'#3d6a4a',{st:'#2f4a3a'});gAwn(x,110,72,110,'#8a3a4a','#f4ecdc',8);Rr(x,'#14201a',136,58,50,10);Rr(x,'#2f4a3a',137,59,48,8);x.fillStyle='#e8c26a';x.font='bold 7px monospace';x.fillText('BOHNE',147,66);gE(x,'#6a3a1a',140,63,2,2);gE(x,'#6a3a1a',182,63,2,2);
 /* Café-Tische mit Schirmen */
 [[124,128],[206,128]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.2)',a-8,b+1,18,3);Rr(x,'#1e1e24',a,b-8,1,9);gE(x,'#1e1e24',a,b-8,6,2);gE(x,'#f4f0e9',a,b-9,5,1.5);Rr(x,'#c8462c',a-1,b-11,2,2);Rr(x,'#1e1e24',a-9,b-6,1,7);Rr(x,'#1e1e24',a+9,b-6,1,7);Rr(x,'#8a3a4a',a-11,b-7,4,2);Rr(x,'#8a3a4a',a+8,b-7,4,2);Rr(x,'#3a2a2a',a,b-28,1,20);Pg(x,'#8a3a4a',[a-13,b-26,a+14,b-26,a,b-34]);for(let i=0;i<5;i++)gE(x,i%2?'#8a3a4a':'#f4ecdc',a-11+i*5.5,b-26,2.8,1.5)});
 Pg(x,'#1e1e24',[188,124,196,124,194,136,190,136]);Rr(x,'#2a3a2e',189,125,6,9);x.fillStyle='#f4f0e9';x.font='4px monospace';x.fillText('KUCH',189,129);x.fillText('EN',190,133);
 pipe(218);
 // Haus 2: Tierarzt
 gWall(x,220,16,80,92,'#f4f0ea',r);cor(220,80,44,'#d8d0c4');cor(220,80,76,'#d8d0c4');sock(220,80);
 for(let fl=0;fl<2;fl++)for(let i=0;i<2;i++)win(232+i*42,22+fl*32,14,16,{sh:'#4f7fc0',cur:'#f4f0e9'});win(282,84,12,12,{plant:1});
 gDoor(x,248,82,22,26,'#4f7fc0',{tr:1});Rr(x,'#1e1e24',276,62,10,1);Rr(x,'#1e1e24',284,62,1,4);Rr(x,'#1e1e24',275,65,22,14);Rr(x,'#f4f0e9',276,66,20,12);Rr(x,'#3d8445',284,67,4,10);Rr(x,'#3d8445',281,70,10,4);Rr(x,'#5aa86a',284,67,1,10);
 // Haus 3: Pfotenpalast
 gWall(x,300,16,80,92,'#f2d478',r);cor(300,80,44,'#d8b850');sock(300,80,'#a89870');for(let i=0;i<2;i++){win(312+i*40,22,14,16,{cur:'#e8506a'});win(312+i*40,50,14,16,{box:'#f4f0e9'})}
 Rr(x,'#1e1e24',303,83,24,20);Rr(x,'#bfe0f0',304,84,22,18);Rr(x,'#e8f4fa',304,84,22,3);gE(x,'#c8462c',309,98,3,3);gE(x,'#e86a5a',308,97,1,1);Rr(x,'#f4f0e9',314,97,8,2);gE(x,'#f4f0e9',314,98,2,2);gE(x,'#f4f0e9',322,98,2,2);Rr(x,'#3f8fd0',316,88,6,6);Rr(x,'#6ab0dc',316,88,6,1);dot(x,'rgba(255,255,255,.6)',305,85,1,14);
 gDoor(x,330,82,20,26,'#8a5a34',{tr:1});gAwn(x,300,74,80,'#c8462c','#f4f0e9',7);Rr(x,'#1e1e24',306,63,68,10);Rr(x,'#c8462c',307,64,66,8);x.fillStyle='#fff';x.font='bold 6px monospace';x.fillText('PFOTENPALAST',309,70);
 // Haus 4: Backstube
 gBrick(x,380,16,80,92,'#b8784a',r);cor(380,80,44,'#d8c8a8');sock(380,80);for(let i=0;i<2;i++){win(392+i*40,22,14,16,{cur:'#f4f0e9',arch:1});win(392+i*40,50,14,16,{box:'#f2c94c'})}
 Rr(x,'#1e1e24',435,83,22,20);Rr(x,'#e8c890',436,84,20,18);Rr(x,'#5e3a20',436,92,20,2);Rr(x,'#5e3a20',436,99,20,2);for(let i=0;i<4;i++){gE(x,'#b8783a',439+i*5,90,2,1.5);gE(x,'#d89a4a',439+i*5,89,1,1)}for(let i=0;i<3;i++){gE(x,'#8a5a2a',440+i*6,97,2.5,1.5);dot(x,'#f4e3c1',439+i*6,96,2,1)}dot(x,'rgba(255,255,255,.6)',437,85,1,14);
 gDoor(x,410,82,20,26,'#6b4428',{tr:1});gAwn(x,380,74,80,'#8a5a34','#f4ecdc',7);Rr(x,'#1e1e24',386,63,68,10);Rr(x,'#e8c26a',387,64,66,8);x.fillStyle='#5a3a2a';x.font='bold 6px monospace';x.fillText('BACKSTUBE',395,70);
 Rr(x,'#1e1e24',384,80,1,6);St(x,'#b8783a',2,[381,88,385,92]);St(x,'#b8783a',2,[389,88,385,92]);gE(x,'#b8783a',385,88,4,3);gE(x,'#e8c890',385,88,2,1.5);
 pipe(458);
 // Haus 5: Rathaus
 gAshlar(x,460,8,240,100,'#d8c8a8',r);Rr(x,'#3a3a44',460,0,240,8);gRoof(x,460,0,240,10,'#4a4a58',r,wi,1);cor(460,240,42,'#e8dcc4');cor(460,240,74,'#e8dcc4');Rr(x,'#a89878',460,98,240,10);gAshlar(x,460,98,240,10,'#a89878',r);
 for(let X0=468;X0<700;X0+=32){if(X0>548&&X0<608)continue;Rr(x,'#c8b898',X0-4,10,3,88);Rr(x,'#e8dcc4',X0-4,10,1,88);win(X0,52,14,18,{arch:1,cur:'#8a3a3a'});win(X0,82,14,12,{})}
 Rr(x,'#3a3230',556,0,48,108);gAshlar(x,558,0,44,108,'#cebe9e',r);Rr(x,'#e8dcc4',558,0,1,108);
 gE(x,'#5a4a3a',580,24,15,15);gE(x,'#c8a04a',580,24,14,14);gE(x,'#f4f0e9',580,24,12,12);gE(x,'#e8e2d4',581,25,10,10);for(let i=0;i<12;i++){const a=i*Math.PI/6,l=i%3?1:2;Rr(x,'#2a1d15',Math.round(580+Math.cos(a)*10),Math.round(24+Math.sin(a)*10),l,l)}Rr(x,'#2a1d15',579,16,2,9);Rr(x,'#2a1d15',580,23,7,2);dot(x,'#c8a04a',580,24,1,1);
 gE(x,'#2a1d15',580,72,14,14);Rr(x,'#2a1d15',566,72,28,36);gE(x,'#7a5030',580,72,12,12);Rr(x,'#7a5030',568,72,24,36);for(const a of[569,581])for(const b of[74,90]){Rr(x,'#5a3a20',a,b,10,13);Rr(x,'#8a6a40',a+1,b+1,9,12);Rr(x,'#7a5030',a+1,b+1,8,11)}Rr(x,'#3a2410',579,62,2,46);dot(x,'#f2c94c',576,88,2,2);dot(x,'#f2c94c',583,88,2,2);gE(x,'#5a7e9e',580,68,9,5);Rr(x,'#2a1d15',580,63,1,10);
 Rr(x,'#8a867e',560,106,40,2);Rr(x,'#b8b4ac',556,104,48,2);Rr(x,'#c8c4bc',556,104,48,1);
 [[476,'#c8462c'],[684,'#c8462c']].forEach(([a,cc])=>{Rr(x,'#1e1e24',a,46,1,4);Rr(x,'#1e1e24',a-6,48,8,1);Rr(x,cc,a-6,49,7,22);Rr(x,'#f2c94c',a-6,56,7,4);Rr(x,'#f4f0e9',a-6,49,1,22);Pg(x,cc,[a-6,71,a+1,71,a-2.5,75])});
 x.fillStyle='#5a4a3a';x.font='bold 7px monospace';x.fillText('RATHAUS',486,36);x.fillText('RATHAUS',616,36);
 // Haus 6: hellblau mit grünem Balkon (Rätsel)
 gWall(x,700,16,100,92,'#cfdeea',r);cor(700,100,44,'#b8c8d8');cor(700,100,76,'#b8c8d8');sock(700,100);
 for(let i=0;i<3;i++){win(712+i*30,22,12,16,{sh:'#3d6a4a'});win(712+i*30,50,12,18,{cur:'#f4f0e9',plant:i===1})}win(784,82,12,14,{cur:'#f4ecdc'});
 Rr(x,'#1e3a24',712,68,60,3);Rr(x,'#3d8445',712,68,60,2);Rr(x,'#5aa86a',712,68,60,1);for(let i=0;i<=12;i++)Rr(x,'#2d6a35',712+i*5,58,1,10);Rr(x,'#3d8445',712,56,60,2);Rr(x,'#6ac07a',712,56,60,1);Rr(x,'rgba(0,0,0,.2)',713,71,58,3);for(let i=0;i<4;i++){gE(x,'#3d7a3d',718+i*16,56,3,3);dot(x,'#e8506a',717+i*16,53,2,2)}
 gDoor(x,758,82,16,26,'#3d6a4a',{tr:1,lamp:1});
 // Haus 7: rosa mit Läden
 gWall(x,800,16,100,92,'#ecc0b0',r);cor(800,100,44,'#d8a898');cor(800,100,76,'#d8a898');sock(800,100);for(let fl=0;fl<2;fl++)for(let i=0;i<3;i++)win(812+i*30,22+fl*30,12,16,{sh:'#5a4a6a',box:fl?'#8a6ad8':null});win(818,84,12,12,{cur:'#f4f0e9'});
 gDoor(x,860,82,16,26,'#5a4a6a',{tr:1});pipe(798);pipe(898);
 /* Hinterhof */
 Rr(x,'#1e1a1e',900,0,60,108);gBrick(x,942,16,18,92,'#8a4a3a',r);gRoof(x,942,0,18,16,'#8a3a2a',r,wi);gBrick(x,900,0,42,30,'#7a4434',r);gE(x,'#120e12',921,34,22,10);Rr(x,'#120e12',899,34,44,74);gCob(x,902,40,38,68,'#5a565a',r,4);Rr(x,'rgba(0,0,0,.35)',902,40,38,20);
 for(let i=0;i<34;i++){const a=900+Math.floor(r()*6),b=30+Math.floor(r()*70);gE(x,pick(['#2e6c34','#4b8c3c','#1d4a2c']),a,b,2,2)}
 Rr(x,'#1e1e24',905,70,14,18);Rr(x,'#3a6a3a',906,71,12,17);Rr(x,'#4a8a4a',906,71,2,17);Rr(x,'#1e1e24',904,68,16,3);Rr(x,'#1e1e24',922,74,14,14);Rr(x,'#5a5a62',923,75,12,13);Rr(x,'#7a7a82',923,75,2,13);Rr(x,'#1e1e24',921,72,16,3);Rr(x,'#c8a878',905,94,15,11);Rr(x,'#a8885a',905,94,15,2);St(x,'#8a6a40',1,[906,96,919,104]);gE(x,'#c8c4bc',930,100,3,1.5);
 /* Hausnummern */
 const HNP=[[30,88],[211,88],[292,88],[358,88],[432,62],[540,88],[748,88],[850,88]];S.hn.forEach((n,i)=>{if(i>7)return;const[a,b]=HNP[i];Rr(x,'#1e2a40',a-1,b-1,7,9);Rr(x,'#2a4a70',a-1,b-1,7,1);Rr(x,'#f4f0e9',a,b,5,7);digit(x,n,a+1,b+1,'#2a4a70')});
 /* Straßenmöbel oben */
 [60,340,640,880].forEach(a=>gLamp(x,a,114,wi));gMail(x,296,120);gBin(x,236,118,'#c8462c');gBin(x,700,118,'#3a5a3a');
 Rr(x,'rgba(0,0,0,.22)',466,134,18,4);Rr(x,'#1e1e24',465,111,16,25);Rr(x,'#3a5a4a',466,112,14,24);gE(x,'#1e1e24',473,111,8,3);gE(x,'#3a5a4a',473,110,7,2);Rr(x,S.konz?'#f2c94c':'#e8e0d0',467,115,12,9);Rr(x,'#e89ab0',467,125,12,8);Rr(x,'#8ac0e0',473,115,6,7);if(S.konz){Rr(x,'#c8462c',468,117,10,2);Rr(x,'#2a1d15',470,121,6,1)}else{Rr(x,'#5a5a62',468,117,4,4)}Rr(x,'#2a1d15',468,127,8,1);Rr(x,'#2a1d15',468,129,6,1);
 [[598,'#c8462c'],[612,'#3f8fd0'],[626,'#3d8445']].forEach(([a,cc])=>gBike(x,a,136,cc));Rr(x,'#5a5a62',594,128,48,1);
 if(wi){for(let i=0;i<260;i++)dot(x,'#f4f8fc',Math.floor(r()*960),108+Math.floor(r()*30),2,1);for(let i=0;i<160;i++)dot(x,'#f4f8fc',Math.floor(r()*960),198+Math.floor(r()*24),2,1)}
 return c}
/* ---------- Szene einhängen ---------- */
{const _rb=roomBg;roomBg=function(s){if(s==='city')return cBg();return _rb(s)}}
LIGHTS.city=[[60,86,44],[340,86,44],[640,86,44],[880,86,44],[580,22,40],[150,96,36],[480,300,40]];
{const _sol=solids;solids=function(s){if(s!=='city')return _sol(s);const R=[[0,0,900,108],[942,0,960,108],[900,0,942,28],[0,142,278,196],[322,142,718,196],[762,142,960,196],[94,206,106,216],[414,206,426,216],[794,206,806,216],[464,112,482,136],
  [0,222,460,230],[502,222,960,230],[426,316,534,348],[220,234,270,304],[268,246,296,268],[798,308,892,338],[700,346,770,388],[116,118,132,130],[198,118,214,130],[640,198,692,212],[592,126,646,138],[234,108,246,118],[294,104,306,120],[698,108,710,118]];CTREE.forEach(([a,b])=>R.push([a-4,b-6,a+4,b+3]));CBEDS.forEach(([a,b,w,h])=>R.push([a,b,a+w,b+h]));CBUSH.forEach(([a,b])=>R.push([a-12,228,a+12,b+6]));return R}}
{const _sp=spawnFor;spawnFor=function(to,from){if(to==='city'){if(from==='in_arzt')return[259,120];if(from==='in_pfote')return[340,120];if(from==='in_baeck')return[420,120];return[20,124]}if(to==='hof'&&from==='city')return _sp('hof','ort');return _sp(to,from)}}
{const _en=enter;enter=function(to,pos){if(to==='ort'&&G.loc==='stadt')to='city';const r=_en(to,pos);try{if(to==='city')cFinds()}catch(e){}return r}}
{const _ob=objs;objs=function(s){let O=_ob(s);if(s==='hof'&&G.loc==='stadt')O=O.map(o=>o.a==='enter'&&o.v==='ort'?{...o,lab:'In die Innenstadt'}:o);
 if(s==='city'){const S=CST();O.push({rc:[0,110,16,140],ap:[12,124],lab:'Zum Tierheim',lp:[40,104],a:'enter',v:'hof'},{rc:[110,80,220,108],ap:[178,120],lab:'Café Bohne',lp:[166,72],a:'kn',v:'aylin'},{rc:[246,76,272,108],ap:[259,120],lab:'Tierarzt',lp:[259,60],a:'enter',v:'in_arzt'},{rc:[328,76,352,108],ap:[340,120],lab:'Pfotenpalast',lp:[340,60],a:'enter',v:'in_pfote'},{rc:[408,76,432,108],ap:[420,120],lab:'Backstube',lp:[420,60],a:'enter',v:'in_baeck'},
  {rc:[566,52,594,108],ap:[580,120],lab:'Turmuhr',lp:[580,44],a:'cclock',v:''},{rc:[220,222,270,304],ap:[246,312],lab:S.tk.voli?'Taubenschlag':'Taubenschlag · kaputt',lp:[246,214],a:'cstn',v:''},{rc:[464,268,496,300],ap:[460,356],lab:'',a:'cstat',v:''});
  ['kowalski','jules','ronja'].forEach(p=>{if(!knHere(p))return;const[x,y]=knPos(p);O.push({rc:[x-10,y-28,x+10,y+2],ap:nfree('city',x,y+8),lab:VN[p].n,lp:[x,y-36],a:'kn',v:p})});
  cFinds().forEach(f=>O.push({rc:[f.x-8,f.y-12,f.x+8,f.y+4],ap:nfree('city',f.x,f.y+8),lab:'',a:'cfd',v:f.id}));
  kqFinds('city').forEach(([p,q])=>O.push({rc:[q.p[0]-12,q.p[1]-16,q.p[0]+12,q.p[1]+6],ap:nfree('city',q.p[0],q.p[1]+10),lab:'',a:'kqf',v:p}))}
 return O}}
{const _ac=act;act=function(o){if(o.a==='cfd'){H.cfd(o.v);return}if(o.a==='cclock'){openD('cclock');return}if(o.a==='cstn'){if(!CST().tk.voli){toast('Der alte Taubenschlag ist kaputt, das Dach eingedrückt. Herr Kowalski auf der Bank daneben schaut ihn traurig an.');return}openD('ctank');return}
 if(o.a==='cstat'){toast(`Ein bronzener Herr mit Hut, grün vom Alter. Auf ihm sitzen ${CST().code[1]===1?'eine Taube':'ein paar Tauben'} und schauen dich an.`);return}return _ac(o)}}
DLG.ctank=()=>{const S=CST();let h='<h2>Taubenschlag</h2>';['voli','nest'].forEach(t=>{const T=CTK[t];if(!S.tk[t]){h+=`<p class="mut">${esc(T.n)}: noch nicht gebaut.</p>`;return}const L=S.pat.filter(q=>CSP[q.k].tk===t),w=wqV(S,t);
  h+=`<h3 style="margin:8px 0 2px">${esc(T.n)}</h3><p class="mut">${L.length} von ${T.cap} Plätzen. Sauberkeit: <b style="color:${w<35?'#c8462c':w<65?'#b8862c':'#3d8445'}">${w} %</b>${w<35?' (zu schmutzig, die Tiere fressen nicht)':''}</p>${L.map(q=>patHtml(S,CSP,q,t,'city')).join('')}<div class="btns"><button class="px" data-a="kwq" data-v="city|${t}"${w>=95?' disabled':''}>Saubermachen</button></div>`});
 return h+`${D.kmsg?`<p class="msg">${esc(D.kmsg)}</p>`:''}<div class="btns"><button class="px alt" data-a="cbook">Stadtbuch</button></div>`};
H.cbook=()=>{openD('cbook')};DLG.cbook=()=>bookHtml(CST(),CSP,'Stadtbuch');
/* ---------- Dynamische Ebene in der Stadt ---------- */
const CPG=[...Array(12)].map((_,i)=>({hx:400+Math.random()*180,hy:360+Math.random()*50,x:0,y:0,fl:0,t:0,id:i}));CPG.forEach(g=>{g.x=g.hx;g.y=g.hy});
const CWALK=[{lk:{hair:'#2a1d15',skin:'#d8a47a',shirt:'#c8462c',pants:'#2a2a30',fem:1,long:1},p:[[20,124],[940,128]],sp:22,t:0},{lk:{hair:'#c8a050',skin:'#f0c8a0',shirt:'#3a5a8a',pants:'#4a4a52'},p:[[940,206],[20,210]],sp:26,t:20},{lk:{hair:'#5a3a2a',skin:'#8a5a3a',shirt:'#e8c26a',pants:'#3a3a50'},p:[[480,232],[480,430],[100,330],[860,330]],sp:18,t:5},{lk:{hair:'#d9d9d9',skin:'#f0c8a0',shirt:'#5a7a5a',pants:'#4a4a4a',old:1},p:[[120,330],[440,330]],sp:9,t:3}];
const CCAR=['#c8462c','#3f8fd0','#f2c94c','#3d8445','#e8e0d0'];
{const _ml=moreList;moreList=function(list){_ml(list);if(scene!=='city')return;const now=performance.now(),S=CST(),HD=typeof HDON==='function'&&HDON(),nt=isNight();
 /* Straßenbahn: alle 30 Sekunden, Linie = code[2] */
 const tt=(now/1000)%30;if(tt<9){const tx=-220+tt*(1200/9);list.push({y:170,f:()=>{Rr(X,'rgba(0,0,0,.25)',tx+4,176,210,6);Rr(X,'#e8e0d0',tx,146,210,30);Rr(X,'#c8462c',tx,166,210,6);Rr(X,'#f2c94c',tx,146,210,3);for(let i=0;i<8;i++){Rr(X,'#2a3a4a',tx+12+i*24,152,16,11);Rr(X,'rgba(255,255,255,.25)',tx+13+i*24,153,4,9)}Rr(X,'#2a3a4a',tx+198,150,10,16);Rr(X,'#2a1d15',tx+196,147,12,9);Rr(X,'#f2c94c',tx+197,148,10,7);digit(X,S.code[2],tx+201,149,'#2a1d15');Rr(X,'#2a2a30',tx+90,138,30,2);St(X,'#2a2a30',1,[tx+105,138,tx+105,128]);if(nt){Rr(X,'#fff6c0',tx+206,168,4,3)}}})}
 /* Autos */
 const ct=(now/1000)%14;if(ct<5){const cx=1000-ct*240,c2=CCAR[Math.floor(now/14000)%CCAR.length];list.push({y:192,f:()=>{Rr(X,'rgba(0,0,0,.25)',cx+2,192,34,4);Rr(X,c2,cx,180,34,12);Rr(X,c2,cx+6,174,20,8);Rr(X,'#8ac0e0',cx+8,175,7,6);Rr(X,'#8ac0e0',cx+17,175,7,6);E(X,'#2a2a30',cx+8,192,3,3);E(X,'#2a2a30',cx+26,192,3,3);if(nt)Rr(X,'#fff6c0',cx,184,2,3)}})}
 /* Tauben im Park: fliegen auf, wenn man kommt */
 CPG.forEach(g=>{const d=Math.hypot(P.x-g.x,P.y-g.y);if(!g.fl&&d<28){g.fl=1;g.t=0;g.vx=(g.x-P.x)/d*60;g.vy=-40}if(g.fl){g.t+=1/60;g.x+=g.vx/60;g.y+=g.vy/60;if(g.t>1.6){g.fl=0;g.x=g.hx+(Math.random()-.5)*40;g.y=g.hy}}else if(Math.random()<.01){g.x+=(Math.random()-.5)*6}
  const s=seaSpr('taube',g.fl?Math.floor(now/90)%2:Math.floor(now/600+g.id)%2);list.push({y:g.fl?9000:g.y,f:()=>{if(!g.fl)E(X,'rgba(0,0,0,.15)',g.x,g.y,4,1.4);X.save();if(g.fl?g.vx<0:g.id%2){X.translate(Math.round(g.x),0);X.scale(-1,1);X.drawImage(s,-8,Math.round(g.y-10),16,11)}else X.drawImage(s,Math.round(g.x-8),Math.round(g.y-10),16,11);X.restore()}})});
 /* Tauben auf dem Denkmal (Rätsel) */
 list.push({y:301,f:()=>{const n=S.code[1],ps=[[470,282],[488,280],[475,272],[484,292],[468,294],[492,292],[480,266]];for(let i=0;i<n;i++){const[a,b]=ps[i];X.drawImage(seaSpr('taube',Math.floor(now/900+i)%2),a-6,b-8,12,8)}}});
 /* Brunnenwasser */
 list.push({y:331,f:()=>{for(let k=0;k<6;k++){const a=now/300+k;dot(X,'#e8f4fc',Math.round(480+Math.cos(a)*6),Math.round(322-((now/60+k*20)%16)),1,2)}for(let k=0;k<3;k++){const r2=((now/40+k*20)%46);X.strokeStyle=`rgba(255,255,255,${.4-r2/120})`;X.lineWidth=1;X.beginPath();X.ellipse(480,334,r2,r2*.3,0,0,7);X.stroke()}}});
 /* Leute */
 CWALK.forEach((w,i)=>{if(nt&&i>1)return;const[x,y,dx,dy]=walkPos(w,now);list.push({y,f:()=>{X.fillStyle='rgba(0,0,0,.2)';X.fillRect(x-5,y-1,10,2);const h=HD?human(w.lk,1+Math.floor(now/170+i)%4,dirOf(dx,dy)):human(w.lk,Math.floor(now/200)%2);X.drawImage(h,Math.round(x-9),Math.round(y-27))}})});
 /* Figuren */
 ['aylin','kowalski','jules','ronja'].forEach(p=>{if(knHere(p))knDraw(list,p,now)});
 /* Fenster nachts */
 if(nt||phase()==='abend')list.push({y:-100,f:()=>{const r=rng(7);CWIN.forEach(([a,b,w,h])=>{if(r()<.55){Rr(X,'rgba(255,214,130,.6)',a,b,w,h);Rr(X,'rgba(255,240,190,.5)',a+1,b+1,w-2,2)}})}});
 /* Funde */
 cfHere('city').forEach(f=>list.push({y:f.y,f:()=>{if(f.kind==='pat'){const s=seaSpr(f.k,Math.floor(now/400)%2);E(X,'rgba(0,0,0,.18)',f.x,f.y,7,2);X.drawImage(s,f.x-10,f.y-12);bub(f.x,f.y-14,'!',Math.round(Math.sin(now/220)*1.5))}else{Rr(X,'#3a7a4a',f.x-2,f.y-8,4,7);Rr(X,'#5aa06a',f.x-1,f.y-7,1,5);Rr(X,'#2a5a3a',f.x-1,f.y-10,2,2);sparkle(f.x,f.y-6,now)}}}));
 /* Taubenschlag: Patienten sitzen auf dem Brett */
 S.pat.forEach((q,i)=>{const t=CSP[q.k].tk,a=t==='nest'?280-i*8:230+i*10,b=t==='nest'?258:258;list.push({y:305,f:()=>{X.drawImage(seaSpr(q.k,Math.floor(now/500+i)%2),a-8,b-10,16,11);if(patReady(q,CSP))bub(a,b-12,'?',Math.round(Math.sin(now/220)*1.5))}})});
 for(let i=CFLY.length-1;i>=0;i--){const f=CFLY[i];f.t+=1/60;if(f.t>3){CFLY.splice(i,1);continue}list.push({y:9500,f:()=>{X.globalAlpha=Math.max(0,1-f.t/3);X.drawImage(seaSpr(f.k,Math.floor(now/90)%2),Math.round(f.x+f.t*80),Math.round(f.y-f.t*50));X.globalAlpha=1}})}
 /* Aufgabenziele */
 kqFinds('city').forEach(([p,q])=>list.push({y:9800,f:()=>{kArrow(q.p[0],q.p[1],now);sparkle(q.p[0],q.p[1]-4,now);if(q.id==='k4')X.drawImage(seaSpr('taube',0),q.p[0]-8,q.p[1]-10,16,11);if(q.id==='a3'){dot(X,'#8fd07a',q.p[0]-3,q.p[1]-6,2,1);dot(X,'#8fd07a',q.p[0]+1,q.p[1]-6,2,1)}if(q.id==='a1'){Rr(X,'#c8c8d0',q.p[0]-4,q.p[1]-12,8,12);Rr(X,'#a8a8b0',q.p[0]-5,q.p[1]-13,10,2)}if(q.id==='u2'){E(X,'#8a7a6a',q.p[0],q.p[1]-5,9,5);E(X,'#a8987a',q.p[0]+7,q.p[1]-8,4,4);dot(X,'#1a1a1a',q.p[0]+8,q.p[1]-9)}}}))}}
