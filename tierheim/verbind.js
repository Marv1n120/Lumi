/* ===================================================================================
   VERBINDUNGEN zwischen den Orten, die erst über kleine Quests freigeschaltet werden.
   1. Linie 7 (Bus Dorf - Strand): Jemand hat den Keilriemen durchgeschnitten. Spurensuche (Riemenstück, Frau Yilmaz,
      Lotte mit dem Messer F.O., rote Mütze am Bach) führt zu Oles Enkel Finn. Entscheidung: Finn sagt es selbst oder du.
      Neuer Riemen über Anke (15 Taler, einen Spieltag warten), Ringschlüssel von Paul, Probefahrt mit Finn als Schaffner.
   2. Die alte Linde (Bahn zur Stadt): In Friedas Hochzeitslinde wohnen Wildbienen. Bienenkiste bei Paul (eine Nacht),
      nachts umsiedeln, Säge von Henrik, Schiene verbogen (Draisine am nächsten Spieltag), Paul baut aus dem Herz eine Bank.
   3. Die Lindenbahn (Kleinbahn ab dem Haltepunkt im Dorf): Opa Kalle war ihr Lokführer. Es fehlen ein
      Kettenrad (Pit, Radwerk in der Stadt), die Signallampe (Hafenmeister Jansen am Strand) und Kohle (40 Taler).
   Wer einen Ort schon einmal besucht hat, wird nie ausgesperrt (alte Spielstände bleiben spielbar).
   =================================================================================== */
const VB=()=>{const v=G.vb||(G.vb={bus:0,bahn:0,lb:{},v:2});if(!v.v){v.v=2;v.bus=v.bus>=3?8:0;v.bahn=v.bahn>=3?8:0}return v};
const vbClues=()=>{const v=VB();return v.bc||(v.bc={})};const VT=()=>{const v=VB();return v.tb||(v.tb={})};
const vbBusOk=()=>VB().bus>=8||locM('strand').seen;
const vbBahnOk=()=>VB().bahn>=8||locM('stadt').seen;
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
 /* ================= Geschichte 1: Linie 7 (zum Strand) ================= */
 /* 0 Ole fragen, 1 Spuren suchen, 2 Ole erkennt das Messer, 3 Finn gefunden, 4 Ole weiß es, 5 Riemen bestellt, 6 Riemen da, 7 Ringschlüssel, 8 fährt */
 const vbCn=()=>['c1','c2','c3','c4'].filter(k=>vbClues()[k]).length;
 wPerson(DW,'ole',{n:'Busfahrer Ole',sub:'Linie 7',x:VBBUS[0]+56,y:VBBUS[1]+6,dir:'l',lk:{hair:'#a8a8a8',skin:'#e8b890',shirt:'#2a4a70',pants:'#3a3a40',old:1},when:()=>!vbBusOk()&&!isNight(),
  lines:['Zwanzig Jahre fahr ich die Linie 7. Sowas ist mir noch nie passiert.','Ohne Bus kommt hier keiner zum Strand.','Am Freitag wäre meine letzte Fahrt gewesen. Dann Rente.'],
  b:()=>{const v=VB();
   if(v.bus===0)return[['Was ist passiert?',()=>{v.bus=1;vbSet();return'Ole zeigt in den offenen Motorraum: „Keilriemen ab. Aber schau dir die Kante an: glatt wie mit dem Messer. Der ist nicht gerissen, den hat einer durchgeschnitten!“ Er senkt die Stimme. „Wer macht denn sowas? Hör dich mal im Dorf um. Ich bleib beim Bus.“'}]];
   if(v.bus===1){const n=vbCn();return[[n<4?`Spuren besprechen (${n} von 4)`:'Alles erzählen, was ich weiß',()=>{const m=vbCn();if(m<4)return'Ole: „'+['Noch nichts? Schau mal hier am Straßenrand, vielleicht hat er was verloren.','Gut. Frag weiter die Nachbarn, die sehen alles. Frau Yilmaz im Schrebergarten ist immer früh auf.','Lotte findet immer alles. Frag sie mal.','Fast. Fehlt nur noch, wohin er gelaufen ist. Unten am Bach vielleicht?'][m]+'“';v.bus=2;vbSet();return'Du legst das Riemenstück, die rote Mütze und das Taschenmesser auf die Motorhaube. Ole nimmt das Messer, dreht es um. Auf dem Griff steht F.O. Er wird ganz blass. „Das hab ich Finn zum Geburtstag geschenkt. Meinem Enkel.“ Lange sagt er nichts. „Geh du zu ihm. Mich will er gerade bestimmt nicht sehen. Er sitzt immer unten am Angelsteg bei Kalle.“'}]]}
   if(v.bus===2)return[['Ich rede mit Finn',()=>'Ole: „Sei nicht zu streng mit ihm. Er ist erst zehn.“']];
   if(v.bus===3)return[['Ole erzählen, was Finn gesagt hat',()=>{v.bus=4;vbSet();return v.ch==='mut'?'Da steht Finn schon neben dir, die Mütze in der Hand. Er erzählt alles selbst. Ole hört zu, dann geht er in die Hocke und nimmt ihn in den Arm. „Du Dussel. Ich zieh doch nicht weg von dir.“ Dann steht er auf und räuspert sich. „So. Und jetzt kriegen wir die Kiste wieder flott. Anke vom Hof hat einen guten Draht zum Landhandel. Frag sie nach einem neuen Keilriemen.“':'Ole hört dir zu und nickt langsam. „Danke, dass du es mir gesagt hast.“ Dann ruft er Finn an. Du hörst nur seine Seite: „Nein, ich bin nicht böse. Ja. Ja, ich weiß. Ich hab dich auch lieb.“ Er wischt sich über die Augen. „So. Und jetzt kriegen wir die Kiste wieder flott. Frag Anke vom Hof nach einem neuen Keilriemen.“'}]];
   if(v.bus===4||v.bus===5)return[['Wie geht es weiter?',()=>v.bus===4?'Ole: „Anke unten am Hof Sommerfeld. Die bestellt dir das.“':'Ole: „Morgen kommt der Riemen? Dann sehen wir uns morgen!“']];
   if(v.bus===6)return[['Den neuen Keilriemen einbauen',()=>{v.bus=7;vbSet();return'Ole versucht, den Spanner zu lösen. Nichts zu machen, festgerostet. „Ich bräuchte einen großen Ringschlüssel. Schreiner Paul an der Hauptstraße hat so einen, der hat alles.“'}]];
   if(v.bus===7){if(!v.rs)return[['Wie geht es weiter?',()=>'Ole: „Der Ringschlüssel. Schreiner Paul an der Hauptstraße.“']];
    return[['Riemen einbauen und Probefahrt',()=>{v.bus=8;vbSet();return vbDone('Mit Pauls Ringschlüssel geht der Spanner auf. Ihr legt den Riemen ein, Ole startet, der Motor brummt. Da kommt Finn angerannt. Ole öffnet die Tür: „Einsteigen, Schaffner!“ Ihr fahrt zu dritt über die Dünenstraße, Finn darf die Haltestellen ansagen. Am Strand hält Ole an und sagt: „Ich hör nicht ganz auf. Am Wochenende fahr ich weiter, und Finn kommt mit.“ Finn strahlt. Die Linie 7 fährt wieder zum Strand! +30 Taler, +8 Herzen.',30,8)}]]}
   return[]}});
 /* Spuren in der Welt */
 const VBC1=[VBBUS[0]-60,VBBUS[1]+22],VBC4=[1096,664];
 wlSpr(DW,{x:VBC1[0],y:VBC1[1],t:'vbc1',key:'vbc1',cw:24,ch:14,if:()=>VB().bus===1&&!vbClues().c1,draw:(x,W,H)=>{St(x,'#1e1e24',2,[4,10,10,7,18,9]);St(x,'#4a4a52',1,[5,9,10,6,17,8]);Rr(x,'#f4f0e6',19,3,1,3);Rr(x,'#f4f0e6',18,4,3,1)}});
 DW.ob.push({rc:[VBC1[0]-12,VBC1[1]-10,VBC1[0]+12,VBC1[1]+4],lab:'Etwas Schwarzes im Gras',lp:[VBC1[0],VBC1[1]-16],ap:[VBC1[0],VBC1[1]+10],a:'wsp',v:'vbc1',if:()=>VB().bus===1&&!vbClues().c1});
 WPLC.vbc1={n:'Etwas Schwarzes im Gras',sub:'Am Straßenrand',t:'Ein Stück Gummiriemen, sauber abgeschnitten. Daneben kleine Turnschuh-Abdrücke im Matsch.',b:()=>vbClues().c1?[]:[['Einstecken',()=>{vbClues().c1=1;vbSet();return'Du steckst das Riemenstück ein. Die Abdrücke sind klein. Ein Kind? Vielleicht hat jemand aus der Nachbarschaft etwas gesehen.'}]]};
 wlSpr(DW,{x:VBC4[0],y:VBC4[1],t:'vbc4',key:'vbc4',cw:16,ch:14,if:()=>VB().bus===1&&!vbClues().c4,draw:(x,W,H)=>{E(x,'#c8341e',8,8,6,4);Rr(x,'#c8341e',2,8,12,2);E(x,'#e8556a',7,6,3,2);dot(x,'#f4f0e6',7,3,2,2)}});
 DW.ob.push({rc:[VBC4[0]-10,VBC4[1]-10,VBC4[0]+10,VBC4[1]+4],lab:'Rote Mütze',lp:[VBC4[0],VBC4[1]-16],ap:[VBC4[0],VBC4[1]-4],a:'wsp',v:'vbc4',if:()=>VB().bus===1&&!vbClues().c4});
 WPLC.vbc4={n:'Rote Mütze',sub:'Am Bach',t:'Eine rote Kindermütze mit Bommel liegt am Bachufer, gleich bei der Brücke. Als wäre jemand in Eile drübergerannt. Innen steht mit Filzstift: „Finn“.',b:()=>vbClues().c4?[]:[['Mitnehmen',()=>{vbClues().c4=1;vbSet();return'Finn also. Die Brücke führt rüber zum Angelsteg. Aber erst solltest du Ole alles erzählen.'}]]};
 wPerson(DW,'finn',{n:'Finn',sub:'Oles Enkel',x:520,y:770,dir:'u',lk:{hair:'#c8742c',skin:'#f0c8a0',shirt:'#4f7fc0',pants:'#2a3a5a',kid:1},when:()=>!isNight()&&VB().bus>=1&&VB().bus<=3&&!vbBusOk(),
  lines:['Ich angel hier nur. Lass mich.','Opa sagt, am Meer ist es schöner als hier. Find ich nicht.','Kalle hat mir den Palstek beigebracht.'],
  b:()=>{const v=VB();if(v.bus===1)return[['Fragen, was er heute früh gemacht hat',()=>'Finn schaut aufs Wasser. „Nix. Geangelt.“ Er dreht dir den Rücken zu.']];
   if(v.bus===2&&!v.fm)return[['Ihm das Messer zeigen',()=>{v.fm=1;vbSet();return'Finn sieht das Messer und fängt an zu weinen. „Am Freitag ist Opas letzte Fahrt. Dann hat er Rente und zieht ans Meer, zu Tante Inge. Ich dachte, wenn der Bus kaputt ist, kann er nicht weg.“ Er zieht die Nase hoch. „Sagst du es ihm?“'}]];
   if(v.bus===2)return[['„Erzähl es ihm selbst.“',()=>{v.bus=3;v.ch='mut';vbSet();return'Finn schluckt. Dann steht er auf. „Okay. Aber du kommst mit.“ Er wickelt die Angelschnur auf. Geh zurück zu Ole am Bus.'}],['„Ich sag es ihm.“',()=>{v.bus=3;v.ch='petz';vbSet();return'Finn nickt nur und starrt wieder aufs Wasser. „Er ist bestimmt sauer.“ Geh zurück zu Ole am Bus.'}]];
   if(v.bus===3)return[['Wie geht es dir?',()=>'Finn: „Komisch im Bauch.“']];return[]}});
 /* ================= Geschichte 2: Die alte Linde (zur Stadt) ================= */
 /* 0 Doris fragen, 1 Frieda, 2 vorbereiten (Kiste, Säge), 3 Bienen umgesiedelt, 4 gesägt, Schiene verbogen, 5 Schiene drin, 6 Bank fertig, 8 frei */
 wPerson(DW,'doris',{n:'Bahnarbeiterin Doris',sub:'Strecke zur Stadt',x:VBTREE[0]+4,y:VBTREE[1]-34,lk:{hair:'#c8742c',skin:'#f0c8a0',shirt:'#e8833a',pants:'#2a3a5a',fem:1},when:()=>!vbBahnOk()&&!isNight(),
  lines:['Der Sturm hat die alte Linde einfach umgeworfen.','Solange die hier liegt, fährt nichts zur Stadt.','Hörst du das Summen? Das kommt aus dem Stamm.'],
  b:()=>{const v=VB(),t=VT();
   if(v.bahn===0)return[['Kann ich helfen?',()=>{v.bahn=1;vbSet();return'Doris: „Gern. Eigentlich müsste die Linde nur zersägt werden. Aber im hohlen Stamm wohnt ein wildes Bienenvolk, und heute früh stand Frieda, die Imkerin, hier und hat geweint. Sie sagt, das ist die Hochzeitslinde vom Dorf. Red du mal mit ihr, an der Imkerei an der Bachstraße.“'}]];
   if(v.bahn===1)return[['Was sagt die Bahn?',()=>'Doris: „Die Bahn sagt: bis Freitag frei, sonst kommt der große Bagger. Und der fragt nicht nach Bienen.“']];
   if(v.bahn===2||v.bahn===3){const need=[];if(v.bahn===2)need.push('die Bienen umziehen (nachts, wenn alle zu Hause sind)');if(!t.saege)need.push('die große Zugsäge von Müller Henrik');return[[need.length?'Was fehlt noch?':'Die Linde zersägen',()=>{if(need.length)return'Doris: „Uns fehlt noch '+need.join(' und ')+'.“';v.bahn=4;t.d=clk().d;vbSet();return'Doris und du zersägt den Stamm. Das Stück mit dem geschnitzten Herz sägt ihr ganz vorsichtig heraus und legt es zur Seite. Dann rollt ihr die Linde von den Gleisen. Doris flucht leise: „Mist. Die Schiene ist verbogen. Ich ruf die Werkstatt in der Stadt an. Die schicken morgen ein neues Stück mit der Draisine.“'}]]}
   if(v.bahn===4)return[[clk().d>t.d?'Die neue Schiene einbauen':'Wann kommt die Schiene?',()=>{if(clk().d<=t.d)return'Doris: „Morgen früh. Schlaf eine Nacht drüber.“';v.bahn=5;vbSet();return'Die Draisine quietscht heran, darauf liegt ein glänzendes Stück Schiene. Ihr schraubt es fest, Schwelle für Schwelle. Doris prüft mit der Wasserwaage. „Passt. Fehlt nur noch was für das Herz-Stück. Das darf hier nicht verrotten. Frag mal Schreiner Paul, ob er was draus machen kann.“'}]];
   if(v.bahn===5)return[['Was wird aus dem Herz-Stück?',()=>'Doris: „Paul an der Hauptstraße. Der kann sowas.“']];
   if(v.bahn===6)return[['Die Strecke freigeben',()=>{v.bahn=8;vbSet();return vbDone('Am Abend kommt das halbe Dorf an die Gleise. Paul hat aus dem Herz-Stück eine Bank gemacht, die jetzt neben den Schienen steht. Frieda setzt sich als Erste darauf und streicht über das Herz. Dann pfeift Doris, und der erste Zug seit dem Sturm rollt langsam vorbei. Alle winken. Die Strecke zur Stadt ist frei! +35 Taler, +10 Herzen.',35,10)}]];return[]}});
 /* Die Linde selbst: nachts Bienen umsiedeln */
 DW.ob.push({rc:[VBTREE[0]-60,VBTREE[1]-30,VBTREE[0]+60,VBTREE[1]-4],lab:'Umgestürzte Linde',lp:[VBTREE[0]-40,VBTREE[1]-44],ap:[VBTREE[0]-40,VBTREE[1]-30],a:'wsp',v:'vblinde',if:()=>!vbBahnOk()&&VB().bahn<4});
 WPLC.vblinde={n:'Umgestürzte Linde',sub:'Auf den Gleisen',t:()=>{const v=VB();return'Ein riesiger alter Stamm, quer über den Gleisen. In die Rinde ist ein Herz geschnitzt: „F + W 1962“.'+(v.bahn<3&&season()!=='wi'?' Aus einem Astloch summt es.':'')},
  b:()=>{const v=VB(),t=VT();if(v.bahn!==2||!t.kiste)return[];return[['Die Bienen umsiedeln',()=>{if(!isNight())return'Tagsüber fliegen die Bienen. Wenn du jetzt die Kiste ansetzt, ist die Hälfte draußen. Komm nachts wieder, dann sind alle zu Hause.';v.bahn=3;vbSet();return'Im Mondlicht hältst du Pauls Bienenkiste ans Astloch, Frieda klopft sanft gegen den Stamm. Langsam brummt das Volk in die Kiste. Frieda klappt den Deckel zu und flüstert: „Willkommen im neuen Zuhause.“ Sie trägt die Kiste zur Imkerei. Jetzt fehlt nur noch die Säge.'}]]}};
 /* Summende Bienen um den Stamm */
 {const _a=DW.anim;DW.anim=(list,now)=>{_a&&_a(list,now);if(vbBahnOk()||VB().bahn>=3||season()==='wi'||isNight())return;list.push({y:3001,f:()=>{for(let k=0;k<7;k++){const t=now/700+k*.9,a=VBTREE[0]-30+Math.cos(t*1.3)*14+Math.sin(t*.7+k)*6,b=VBTREE[1]-30+Math.sin(t*1.7)*7;dot(X,'#1e1e24',a,b,2,2);dot(X,'#f2c94c',a,b,1,1);dot(X,'rgba(255,255,255,.7)',a,b-1,1,1)}}})}}
 /* Danach im Dorf: Bienenkiste bei Frieda, Lindenbank an den Gleisen */
 wlSpr(DW,{x:1524,y:600,t:'vbkiste',key:'vbkiste',cw:24,ch:26,if:()=>VB().bahn>=3,draw:(x,W,H,S)=>{const b=H-2;E(x,'rgba(0,0,0,.2)',12,b,10,2);Rr(x,'#5e3a20',5,b-6,2,6);Rr(x,'#5e3a20',17,b-6,2,6);Rr(x,'#2a1a0e',3,b-18,18,12);Rr(x,'#e8c86a',4,b-17,16,10);Rr(x,'#c8a04a',4,b-12,16,1);Rr(x,'#2a1a0e',9,b-8,6,2);Pg(x,'#8a3a2a',[1,b-17,23,b-17,12,b-23]);if(S==='wi')Pg(x,'#f4f8fc',[2,b-18,22,b-18,12,b-23])}});
 wlSpr(DW,{x:VBTREE[0]-20,y:VBTREE[1]-44,t:'vbbank',key:'vbbank',cw:44,ch:22,if:()=>VB().bahn>=8,draw:(x,W,H,S)=>{const b=H-3;Rr(x,'rgba(0,0,0,.2)',4,b,38,3);Rr(x,'#3a2414',4,b-10,36,10);Rr(x,'#8a5a34',5,b-9,34,6);Rr(x,'#b98250',5,b-9,34,1);for(let i=8;i<38;i+=6)Rr(x,'#6b4428',i,b-8,1,5);E(x,'#5e3a20',22,b-6,4,2.5);Rr(x,'#c8462c',20,b-7,1,1);Rr(x,'#c8462c',23,b-7,1,1);Rr(x,'#3a2414',6,b-3,3,4);Rr(x,'#3a2414',35,b-3,3,4);if(S==='wi')Rr(x,'#f4f8fc',5,b-10,34,2)}});
}
/* Leute im Dorf helfen */
vbAdd('yilmaz',()=>VB().bus===1&&!vbClues().c2?[['Nach dem Bus fragen',()=>{vbClues().c2=1;vbSet();return'Frau Yilmaz stützt sich auf die Harke: „Heute früh, da war es noch dunkel, rannte ein Junge hier vorbei. Rote Mütze, Schulranzen. Richtung Bach. Ich dachte noch: so früh schon zur Schule?“'}]]:[]);
vbAdd('lotte',()=>VB().bus===1&&!vbClues().c3?[['Nach dem Bus fragen',()=>{vbClues().c3=1;vbSet();return'Lotte zieht etwas aus der Schürze: „Das lag heute früh an der Bushaltestelle. Ein Taschenmesser. Hinten sind Buchstaben eingraviert, F.O.“ Sie gibt es dir. „Bring es dem Besitzer, ja?“'}]]:[]);
vbAdd('anke',()=>{const v=VB();if(vbBusOk())return[];if(v.bus===4)return[['Nach einem Keilriemen fragen',()=>{if(G.taler<15)return'Anke: „Ein Busriemen kostet beim Landhandel 15 Taler. Mein alter vom Traktor ist zu kurz.“';G.taler-=15;v.bus=5;v.bd=clk().d;vbSet();hud();return'Anke ruft beim Landhandel an. „Morgen früh kommt er mit dem Milchwagen. Fünfzehn Taler.“ Du zahlst. „Und grüß Finn. Der hilft mir manchmal beim Kälberfüttern.“'}]];
 if(v.bus===5)return[[clk().d>v.bd?'Den Keilriemen abholen':'Ist der Riemen schon da?',()=>{if(clk().d<=v.bd)return'Anke: „Morgen früh, mit dem Milchwagen.“';v.bus=6;vbSet();return'Anke reicht dir einen nagelneuen Keilriemen, noch in Folie. „Bring ihn zu Ole. Und sag ihm, er soll nicht zu viel arbeiten.“'}]];return[]});
vbAdd('paul',()=>{const v=VB(),t=VT();const out=[];
 if(v.bus===7&&!v.rs)out.push(['Nach einem Ringschlüssel fragen',()=>{v.rs=1;vbSet();return'Paul sucht in seiner Werkstatt: „Ringschlüssel, 24er. Hier. Und bring ihn mir wieder, das ist mein Lieblingsschlüssel.“'}]);
 if(v.bahn===2&&!t.kiste){if(!t.kb)out.push(['Eine Bienenkiste bauen lassen',()=>{t.kb=clk().d;vbSet();return'Paul nickt: „Eine Bienenkiste für Friedas Wildbienen? Mach ich gern. Gib mir eine Nacht.“'}]);
  else out.push([clk().d>t.kb?'Die Bienenkiste abholen':'Ist die Kiste fertig?',()=>{if(clk().d<=t.kb)return'Paul hobelt noch: „Morgen. Gut Ding will Weile haben.“';t.kiste=1;vbSet();return'Paul hat die Kiste aus hellem Lindenholz gebaut, mit einem kleinen Flugloch. „Nachts umsiedeln, wenn alle Bienen zu Hause sind. Sonst steht morgen die Hälfte draußen.“'}])}
 if(v.bahn===5)out.push(['Aus dem Herz-Stück etwas bauen',()=>{v.bahn=6;vbSet();return'Paul streicht über das geschnitzte Herz. „F und W. Frieda und Wilhelm. Ich war auf der Hochzeit, da war ich sieben.“ Er arbeitet den ganzen Nachmittag. Am Ende steht da eine Bank aus Lindenholz, in der Lehne das Herz. „Sag Doris, sie kann sie aufstellen.“'}]);
 return out});
vbAdd('frieda',()=>{const v=VB();if(v.bahn===1)return[['Nach der Linde fragen',()=>{v.bahn=2;vbSet();return'Frieda hat rote Augen. „Unter der Linde hat Wilhelm mich gefragt, ob ich ihn heirate. 1962. Das Herz hat er selbst geschnitzt.“ Sie putzt sich die Nase. „Und jetzt wohnen da wilde Bienen drin. Wenn die einfach zersägt wird, sind sie verloren.“ Sie überlegt. „Man könnte sie umsiedeln. In eine Bienenkiste, nachts, wenn alle zu Hause sind. Schreiner Paul kann so eine bauen. Und Doris braucht sowieso Henriks große Säge.“'}]];
 if(v.bahn===2)return[['Was brauchen wir?',()=>'Frieda: „Eine Bienenkiste von Paul. Dann nachts zur Linde. Ich komme mit.“']];
 if(v.bahn>=3&&v.tb)return[['Wie geht es den Wildbienen?',()=>{if(!wOnce('vbhonig'))return'Frieda: „Die summen, als wäre nichts gewesen.“';try{if(typeof KOS==='function'&&ZUT.honig){KOS().z.honig=(KOS().z.honig||0)+1;save()}}catch(e){}return'Frieda strahlt. „Sie haben die neue Kiste angenommen.“ Sie gibt dir ein kleines Glas Lindenhonig. (+1 Honig)'}]];return[]});
vbAdd('henrik',()=>{const v=VB(),t=VT();if(vbBahnOk()||v.bahn<2||v.bahn>3||t.saege)return[];return[['Nach der großen Säge fragen',()=>{if(!wOnce('vbsack'))return'Henrik: „Erst die Säcke, dann die Säge. Komm morgen wieder.“';t.saege=1;vbSet();return'Henrik: „Hilf mir erst, die Mehlsäcke hochzutragen.“ Zwölf Säcke später drückt er dir eine riesige Zugsäge in die Hand. „Für die Hochzeitslinde? Dann sägt mit Gefühl.“ Bring sie zu Doris an die Gleise.'}]]});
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
/* Ziele: wo die beiden Geschichten gerade stehen */
function vbHint(){const v=VB(),t=VT(),L=[];
 if(!vbBusOk()){const H=['Busfahrer Ole steht mit dem kaputten Bus auf der Dorfstraße. Sprich ihn an.','Finde heraus, wer den Keilriemen durchgeschnitten hat ('+['c1','c2','c3','c4'].filter(k=>vbClues()[k]).length+' von 4 Spuren). Schau am Straßenrand, frag Frau Yilmaz und Lotte, such am Bach.','Sprich mit Finn am Angelsteg.','Erzähl Ole, was Finn gesagt hat.','Frag Bäuerin Anke nach einem neuen Keilriemen (15 Taler).','Der Keilriemen kommt morgen bei Anke an.','Bring den Keilriemen zu Ole.',v.rs?'Bau mit Ole den Riemen ein.':'Hol bei Schreiner Paul einen Ringschlüssel.'];L.push(['Linie 7 (Bus zum Strand)',H[Math.min(v.bus,7)]])}
 if(!vbBahnOk()){let h;if(v.bahn===0)h='Auf den Gleisen im Süden liegt eine umgestürzte Linde. Sprich mit Doris.';else if(v.bahn===1)h='Sprich mit Imkerin Frieda an der Bachstraße.';else if(v.bahn===2)h=(!t.kiste?(t.kb?'Hol die Bienenkiste bei Paul ab (ab dem nächsten Tag).':'Lass Schreiner Paul eine Bienenkiste bauen.'):'Siedle nachts die Bienen um (an der Linde).')+(t.saege?'':' Hol die große Säge bei Müller Henrik.');else if(v.bahn===3)h=t.saege?'Zersäge mit Doris die Linde.':'Hol die große Säge bei Müller Henrik.';else if(v.bahn===4)h='Die neue Schiene kommt morgen. Dann zu Doris.';else if(v.bahn===5)h='Frag Schreiner Paul, was er aus dem Herz-Stück machen kann.';else h='Sag Doris, dass die Bank fertig ist.';L.push(['Die alte Linde (Bahn zur Stadt)',h])}
 return L}
{const _wh=wkHtml;wkHtml=function(){let h=_wh();const L=vbHint();if(L.length)h+=`<h2 style="margin-top:12px">Geschichten im Dorf</h2>`+L.map(([n,t])=>`<p><b>${esc(n)}</b><br>${esc(t)}</p>`).join('');return h}}
