/* ===== Mehr Abwechslung bei neuen Tieren, und Leute geben Tiere ab (mit Grund) ===== */
const ABG={
 all:[['Frau Kessler','Ich ziehe ins Pflegeheim, dort darf ich keine Tiere halten.'],['Herr Yilmaz','Meine Frau ist allergisch geworden. Es bricht mir das Herz.'],['Familie Brehm','Wir ziehen in eine Mietwohnung, Haustiere sind dort verboten.'],
  ['Herr Lorenz','Ich gehe für ein Jahr ins Ausland und habe niemanden, der aufpasst.'],['Frau Albers','Die Tierarztrechnungen kann ich mir einfach nicht mehr leisten.'],['Familie Schuster','Wir haben ein Baby bekommen und schaffen es zeitlich nicht mehr.'],
  ['Herr Brockmann','Ich arbeite jetzt Schicht und bin kaum noch zu Hause.'],['Frau Wendt','Meine Mutter ist gestorben. Das Tier war ihres, ich kann es nicht behalten.']],
 cat:[['Frau Ostermann','Sie verträgt sich nicht mit unserer neuen Katze. Die beiden streiten nur.'],['Herr Pohl','Sie markiert überall in der Wohnung. Wir wissen nicht weiter.']],
 dog:[['Herr Dreyer','Er ist viel größer geworden als gedacht. Er braucht einen Garten.'],['Frau Rademacher','Er ist zu wild für meine Kinder. Er braucht jemanden mit Erfahrung.'],['Herr Kamp','Ich kann wegen meiner Hüfte nicht mehr lange Gassi gehen.']],
 rab:[['Familie Thiel','Die Kinder wollten unbedingt einen Hasen. Jetzt kümmert sich keiner mehr.'],['Herr Wolters','Ein Geschenk zu Ostern. Wir hatten keine Ahnung, wie viel Arbeit das ist.']],
 gp:[['Familie Krüger','Die Kinder haben die Lust verloren. Ein Meerschweinchen allein ist auch traurig.']],
 tur:[['Herr Bruns','Die gehörte schon meinem Opa. Sie wird älter als ich, ich schaffe es nicht mehr.']],
 rep:[['Herr Janssen','Das Terrarium ist zu klein geworden und ein großes kann ich nicht bezahlen.']]};
const FUNDV={hed:[['Herr Brandt','Ich hab ihn im Laubhaufen gefunden. Viel zu klein für den Winter.'],['Emma','Der lag mitten auf der Straße! Kannst du ihm helfen?']],
 owl:[['Herr Petersen','Sie saß auf meinem Dachboden und kann kaum fliegen.'],['Gärtner Jonas','Die hat sich im Netz über meinen Beeten verheddert.']]};
{const _spV=spawnStray;spawnStray=function(){if(G.stray)return;const H0=G.sth||(G.sth=[]),_t=toast;let msg='';toast=m=>{msg=m};
 try{for(let k=0;k<7;k++){G.stray=null;_spV();const s=G.stray;if(!s)break;const sps=['cat','dog','rab','hed','owl','gp','tur','rep'].filter(q=>G.built[q]&&resid(q).length<(G.cap[q]||0));
  const last2=H0.slice(-2).map(h=>h[0]),sameSp=sps.length>1&&last2.length===2&&last2.every(q=>q===s.sp),sameC=H0.slice(-4).some(h=>h[0]===s.sp&&h[1]===s.c)&&Object.keys(COATS[s.sp]).length>2;
  if(k<6&&(sameSp||sameC))continue;break}}finally{toast=_t}
 const s=G.stray;if(!s){if(msg)toast(msg);return}H0.push([s.sp,s.c]);if(H0.length>8)H0.shift();
 if(!COATS[s.sp][s.c].x&&Math.random()<.4){const F=FUNDV[s.sp],L=F||[...(ABG[s.sp]||[]),...(['cat','dog','rab'].includes(s.sp)?ABG.all:[])];if(L.length){const [w,why]=pick(L);s.ab={w,why,f:F?1:0};
  if(!F){s.col=1;if(!s.name)s.name=pick(NAMES[s.sp]||['Bobby']);s.trust=Math.max(s.trust||0,25)}save();toast(F?`${w} bringt ${s.name?s.name:'ein'+(s.sp==='owl'?'e Eule':'en Igel')} ans Tor.`:`${w} möchte ${s.name} bei dir abgeben.`);return}}
 save();if(msg)toast(msg)}}
{const _dsV=DLG.stray;DLG.stray=()=>{let h=_dsV();const s=G.stray;if(!h||!s||!s.ab)return h;const a=s.ab;
 h=h.replace(/<h2>[^<]*<\/h2>/,`<h2>${a.f?(s.name?esc(s.name):'Ein '+SPN[s.sp])+' wurde gefunden':esc(s.name)+' wird abgegeben'}</h2><div class="mut" style="margin:2px 0 4px"><b>${esc(a.w)}:</b> „${esc(a.why)}“</div>`);
 return a.f?h:h+`<p class="mut">${esc(s.name)} kennt schon Menschen und vertraut dir schneller. ${esc(a.w)} gibt eine kleine Spende dazu, wenn du aufnimmst.</p>`}}
{const _tkV=H.take;H.take=v=>{const s=G.stray;_tkV(v);if(s&&s.ab&&!s.ab.f&&G.stray!==s){G.taler+=20;save();hud();setTimeout(()=>toast(`${s.ab.w} bedankt sich und spendet 20 Taler.`),900)}}}
/* Schritte der Dorfleute passend zum Tempo (nicht trippeln) */
{const _hwfV=hwf;hwf=function(n,mv){if(!mv||n===P)return _hwfV(n,mv);if(n._ho==null)n._ho=Math.random()*4;return 1+Math.floor(performance.now()/210+n._ho)%4}}
/* ===== Nachtwache: Tippen zuverlässig =====
   Die Leiste unten wird während einer Welle ständig neu gebaut. Ein Tipp (Finger runter, Finger hoch) ging verloren,
   wenn der Knopf dazwischen ersetzt wurde. Jetzt wird nicht neu gebaut, solange der Finger liegt. */
let TRD=0;
{const el=document.getElementById('tray');if(el){
 el.addEventListener('pointerdown',()=>{TRD=1;clearTimeout(TRD.t)},true);
 const up=()=>{setTimeout(()=>{if(TRD){TRD=0;try{tray()}catch(e){}}},80)};['pointerup','pointercancel'].forEach(k=>el.addEventListener(k,up,true));
 /* Sicherheit: nie länger als 1,5 s eingefroren */
 setInterval(()=>{if(TRD&&++TRD>6){TRD=0;try{tray()}catch(e){}}},250)}}
{const _trV=tray;tray=function(){if(TRD)return;return _trV()}}
/* Tiere auf dem Feld: Tippen aufs Bild zählt, auch wenn es knapp daneben ist. Platz setzen: nächstes freies Feld in Reichweite. */
{const _tdV=tdTap;tdTap=function(x,y){if(!N||N.aim)return _tdV(x,y);
 let best=null,bd=14;N.tw.forEach(t=>{const d=Math.hypot(x-t.x,y-(t.y-7));if(d<bd){bd=d;best=t}});
 if(best&&(!N.pick||bd<9)){N.pick=null;N.sel=best.id;tray();return}
 if(N.pick){const a=Math.floor(x/T),c=Math.floor(y/T);if(!canPlace(a,c)){let bc=null,b2=11;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const aa=a+i,cc=c+j;if(!canPlace(aa,cc))continue;const d=Math.hypot(x-(aa*T+8),y-(cc*T+8));if(d<b2){b2=d;bc=[aa,cc]}}if(bc)return _tdV(bc[0]*T+8,bc[1]*T+8)}}
 return _tdV(x,y)}}
