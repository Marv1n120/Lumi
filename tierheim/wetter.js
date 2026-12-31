/* ===== Wetter, Kalender, Dorffeste, Geburtstage ===== */
function dNow(){const e=G.env||{};if(e.day&&e.day!=='auto'){const[m,d]=e.day.split('-').map(Number),n=new Date();return new Date(n.getFullYear(),m-1,d,n.getHours(),n.getMinutes())}return new Date()}
const mdOf=d=>(d.getMonth()+1)*100+d.getDate();
const doy=d=>Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);

/* ---------- Wetter ---------- */
const WXN={sonne:'Sonnig',wolken:'Bewölkt',regen:'Regen',gewitter:'Gewitter',nebel:'Nebel',schnee:'Schnee'};
const WXP={fr:[['sonne',40],['wolken',22],['regen',22],['nebel',10],['gewitter',6]],so:[['sonne',55],['wolken',16],['regen',13],['gewitter',16]],he:[['sonne',28],['wolken',26],['regen',26],['nebel',16],['gewitter',4]],wi:[['sonne',28],['wolken',28],['schnee',32],['nebel',12]]};
function wxNow(){const e=G.env||{};if(e.w&&e.w!=='auto')return e.w;if(G.loc&&G.loc!=='dorf'&&G.loc!=='strand'&&G.loc!=='stadt')return'sonne';const d=dNow(),b=Math.floor(d.getHours()/4),S=season();
 const r=rng(d.getFullYear()*4000+doy(d)*8+b+17),r0=r()+r();let P=WXP[S]||WXP.fr;if(b!==1)P=P.map(([k,w])=>[k,k==='nebel'?w*.4:w]);if(b===1)P=P.map(([k,w])=>[k,k==='nebel'?w*2.2:k==='gewitter'?w*.3:w]);
 const dw=rng(d.getFullYear()*4000+doy(d)*8+3)();if(dw<.35)P=P.map(([k,w])=>[k,k==='sonne'?w*2:w]);
 let t=r0/2*P.reduce((a,p)=>a+p[1],0);for(const[k,w]of P){if((t-=w)<0)return k}return P[0][0]}
const wxWet=w=>w==='regen'||w==='gewitter';
const OUTS=s=>s==='hof'||s==='ort'||s==='wald'||s==='wiese';
// Zeichnen
const WXR=[];let WXF=0,WXT=performance.now()+8000,WXC=0;
function wxDraw(dt){const w=wxNow();if(!OUTS(scene)||scene==='td'){WXR.length=0;return}const now=performance.now();
 const tint=w==='gewitter'?'rgba(40,46,70,.36)':w==='regen'?'rgba(70,82,104,.24)':w==='wolken'?'rgba(90,96,110,.12)':w==='schnee'?'rgba(200,210,230,.12)':w==='nebel'?'rgba(220,226,232,.16)':null;if(tint)Rr(X,tint,0,0,CW,CH);
 if(w==='wolken'||w==='regen'||w==='gewitter'){for(let i=0;i<4;i++){const cx=((now/90+i*CW*.37)%(CW+300))-150,cy=(i*97)%CH;const g=X.createRadialGradient(cx,cy,10,cx,cy,140);g.addColorStop(0,'rgba(20,24,40,.12)');g.addColorStop(1,'rgba(20,24,40,0)');X.fillStyle=g;X.fillRect(cx-140,cy-140,280,280)}}
 if(wxWet(w)){const n=Math.round(CW*CH/(w==='gewitter'?380:620));while(WXR.length<n)WXR.push({x:Math.random()*(CW+40),y:Math.random()*CH,v:220+Math.random()*120,s:0});
  X.strokeStyle='rgba(190,210,240,.55)';X.lineWidth=1;X.beginPath();for(const p of WXR){p.y+=p.v*dt;p.x-=p.v*dt*.18;if(p.y>CH||p.x<-10){if(Math.random()<.5)p.s=.25;p.sx=p.x;p.sy=Math.min(p.y,CH-2);p.y=-10-Math.random()*40;p.x=Math.random()*(CW+40)}X.moveTo(p.x,p.y);X.lineTo(p.x+2,p.y-8)}X.stroke();
  X.strokeStyle='rgba(210,225,245,.5)';for(const p of WXR){if(p.s>0){p.s-=dt;const k=1-p.s/.25;X.beginPath();X.ellipse(p.sx,p.sy,1+k*3,.5+k*1.2,0,0,7);X.stroke()}}}else WXR.length=0;
 if(w==='nebel'){for(let i=0;i<7;i++){const cx=((now/60+i*CW*.29)%(CW+400))-200,cy=CH*(.15+(i%4)*.24)+Math.sin(now/3000+i)*10;const g=X.createRadialGradient(cx,cy,20,cx,cy,190);g.addColorStop(0,'rgba(236,240,244,.42)');g.addColorStop(1,'rgba(236,240,244,0)');X.fillStyle=g;X.fillRect(cx-190,cy-190,380,380)}}
 if(w==='gewitter'){if(now>WXT){WXF=1;WXT=now+6000+Math.random()*9000;setTimeout(()=>sfxThunder(),400+Math.random()*1200)}if(WXF>0){X.fillStyle=`rgba(240,244,255,${WXF*.55})`;X.fillRect(0,0,CW,CH);if(WXF>.7){X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=2;X.beginPath();let x=CW*(.2+((WXT/7)%1)*.6),y=0;X.moveTo(x,y);while(y<CH*.45){x+=Math.random()*24-12;y+=14+Math.random()*10;X.lineTo(x,y)}X.stroke()}WXF=Math.max(0,WXF-dt*3.2)}}
 if(w==='schnee'&&scene!=='hof'){/* Hof hat eigene Flocken */const n=Math.round(CW*CH/900);while(WXR.length<n)WXR.push({x:Math.random()*CW,y:Math.random()*CH,v:14+Math.random()*14,p:Math.random()*6});for(const p of WXR){p.y+=p.v*dt;p.x+=Math.sin(now/900+p.p)*.3;if(p.y>CH){p.y=-4;p.x=Math.random()*CW}Rr(X,'#ffffff',p.x|0,p.y|0,p.v>22?2:1,p.v>22?2:1)}}}
const _envScreenW=envScreen;envScreen=function(dt){_envScreenW(dt);try{wxDraw(dt)}catch(e){}};
// Geräusche
let WXS=null;
function wxSound(){if(typeof SND==='undefined'||!SND.ac||!SND.on.s)return wxStop();const w=wxNow(),wet=wxWet(w),out=OUTS(scene),v=wet?(out?(w==='gewitter'?.13:.08):.025):0;
 if(!WXS&&v>0){const ac=SND.ac,len=ac.sampleRate*2,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource();s.buffer=b;s.loop=true;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1600;f.Q.value=.6;const g=ac.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(ac.destination);s.start();WXS={s,g,f}}
 if(WXS){WXS.g.gain.setTargetAtTime(v,SND.ac.currentTime,.8);WXS.f.frequency.setTargetAtTime(out?1600:700,SND.ac.currentTime,.5);if(v===0)setTimeout(()=>{if(WXS&&WXS.g.gain.value<.002)wxStop()},4000)}}
function wxStop(){if(WXS){try{WXS.s.stop()}catch(e){}WXS=null}}
function sfxThunder(){if(typeof SND==='undefined'||!SND.ac||!SND.on.s||!OUTS(scene))return;const ac=SND.ac,t=ac.currentTime,len=ac.sampleRate*3,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<len;i++){l=l*.985+(Math.random()*2-1)*.15;d[i]=l*Math.pow(1-i/len,1.6)*(1+.6*Math.sin(i/2600))}
 const s=ac.createBufferSource();s.buffer=b;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(120,t+2.5);const g=ac.createGain();g.gain.value=.9;s.connect(f);f.connect(g);g.connect(SND.fx||ac.destination);s.start(t)}
// Spielwirkung
let WXL=null,WXW={};
function wxTick(){if(typeof G==='undefined'||!G||!G.pl||(G.intro!=null&&G.intro<3))return;const w=wxNow();wxSound();wxPill(w);
 if(WXL!==null&&w!==WXL){const was=WXL;WXL=w;WXW={};
  if(w==='gewitter'){toast('Ein Gewitter zieht auf! Hol deine Tiere rein, draußen haben sie Angst.');if(G.flap)G.an.filter(a=>a.sp==='dog'&&ent(a).out).forEach(a=>{const e=ent(a);if(e.st!=='door')doorGo(a,e)})}
  else if(w==='regen'&&G.an.some(a=>(a.sp==='cat'||a.sp==='dog')&&ent(a).out))toast('Es fängt an zu regnen. Hol die Tiere aus dem Garten rein.');
  else if(w==='nebel'&&!REV&&scene==='hof'&&Math.random()<.6)revStart('nebel');
  else if(wxWet(was)&&!wxWet(w)&&!isNight()&&!REV&&Math.random()<.5)revStart('regen');
  return}WXL=w}
setInterval(wxTick,3000);setTimeout(wxTick,1200);
setInterval(()=>{if(typeof G==='undefined'||!G||!G.pl)return;const w=wxNow();if(!wxWet(w))return;const L=G.an.filter(a=>(a.sp==='cat'||a.sp==='dog')&&ent(a).out&&!a.kr);if(!L.length)return;
 const shel=a=>(a.sp==='cat'&&G.built.cg)||(a.sp==='dog'&&G.built.dr);let hit=[];L.forEach(a=>{const d=w==='gewitter'?(shel(a)?1:3):(shel(a)?0:1);if(d){a.trust=Math.max(0,a.trust-d);hit.push(a.name)}});
 if(hit.length&&!WXW.t){WXW.t=1;toast(`${hit.join(', ')} ${hit.length>1?'sind':'ist'} draußen im ${w==='gewitter'?'Gewitter und ängstlich':'Regen und wird nass'}. Tier antippen und reinholen.`)}if(hit.length)save()},60000);
const _doorGoW=doorGo;doorGo=function(a,e){const w=wxNow();if(!e.out&&(wxWet(w)||w==='schnee'&&a.sp==='cat'))return;return _doorGoW(a,e)};
const _careW=H.care;H.care=v=>{const a=A(D&&D.v),t0=a?a.trust:0;_careW(v);if(a&&v==='pet'&&wxNow()==='gewitter'&&a.trust>t0){a.trust=Math.min(100,a.trust+2);save();if(D){D.msg=(D.msg?D.msg+' ':'')+`${a.name} zittert und kuschelt sich an dich. Trösten hilft: +2 Vertrauen.`;renderD()}}};
function wxPill(w){const hd=document.querySelector('#hud');if(!hd)return;let e=document.querySelector('#wxp');if(!e){e=document.createElement('span');e.id='wxp';hd.appendChild(e)}e.hidden=!(G.pl&&!(G.intro!=null&&G.intro<3));const c=calToday();e.textContent=WXN[w]+(c.length?' · '+c[0].short:'')}

/* ---------- Kalender ---------- */
const DFEST=[
 {k:'bluete',n:'Blütenfest',d:'04-25',e:'04-26',short:'Blütenfest',txt:'Auf dem Platz binden alle Blumenkränze. Gärtner Jonas kürt den schönsten.'},
 {k:'hund',n:'Hundeschau',d:'07-15',e:'07-16',short:'Hundeschau',txt:'Am Brunnen zeigen die Leute ihre Hunde. Wer hat den freundlichsten, schönsten, klügsten?'},
 {k:'ernte',n:'Erntemarkt',d:'09-20',e:'09-21',short:'Erntemarkt',txt:'Stände mit Äpfeln, Kürbissen und Gemüse. Wer das Gewicht des Riesenkürbisses errät, gewinnt.'},
 {k:'segen',n:'Tiersegnung',d:'10-04',e:'10-04',short:'Tiersegnung',txt:'Am Tag des heiligen Franziskus segnet Pfarrerin Lange die Tiere des Dorfes.'},
 {k:'laterne',n:'Laternenumzug',d:'11-11',e:'11-11',short:'Laternenumzug',txt:'Am Abend ziehen alle mit Laternen durchs Dorf. Hunde dürfen mit.'}];
const BDAY={brandt:'03-14',mia:'06-02',petersen:'10-21',okafor:'05-09',ahrens:'09-03',nolte:'11-26',emma:'02-08',jonas:'04-17',lange:'12-03'};
const GIFTN={blume:'Blumensträuße',kuchen:'Rosinenschnecken',lk:'Leckerli'};
const md2=s=>{const[m,d]=s.split('-').map(Number);return m*100+d};
function calEvents(y,m){const out=[];DFEST.forEach(f=>{const a=md2(f.d),b=md2(f.e);for(let x=a;x<=b;x++)if(Math.floor(x/100)===m)out.push({day:x%100,t:f.n,k:'fest',f,short:f.short})});
 for(const p in BDAY){const v=md2(BDAY[p]);if(Math.floor(v/100)===m){const L=LIKE[p]||{},fav=Object.keys(L).filter(k=>L[k]>0).map(k=>GIFTN[k]);out.push({day:v%100,t:`${VN[p].n} hat Geburtstag`,k:'bday',p,fav,short:`${VN[p].n.replace(/^(Herr|Frau|Dr\.|Bäckerin|Gärtner|Pfarrerin) /,'')} hat Geburtstag`})}}
 if(typeof FESTS!=='undefined')FESTS.forEach(f=>{if(f.from){const a=f.from[0]*100+f.from[1],b=f.to[0]*100+f.to[1];if(f.from[0]===m)out.push({day:f.from[1],t:f.n+(a!==b?` (bis ${f.to[1]}.${f.to[0]}.)`:''),k:'fest2',short:f.n})}else if(f.e&&typeof easter==='function'){const E=easter(y);if(E.getMonth()+1===m)out.push({day:E.getDate(),t:f.n,k:'fest2',short:f.n})}});
 return out.sort((a,b)=>a.day-b.day)}
function calToday(){const d=dNow();return calEvents(d.getFullYear(),d.getMonth()+1).filter(e=>e.day===d.getDate())}
function festToday(){const d=dNow(),v=mdOf(d);return DFEST.find(f=>v>=md2(f.d)&&v<=md2(f.e))||null}
const bdayOf=p=>BDAY[p]&&md2(BDAY[p])===mdOf(dNow());
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
DLG.cal=()=>{const n=dNow();if(D.cm==null){D.cm=n.getMonth()+1;D.cy=n.getFullYear()}const m=D.cm,y=D.cy,E=calEvents(y,m),first=(new Date(y,m-1,1).getDay()+6)%7,days=new Date(y,m,0).getDate(),today=n.getMonth()+1===m&&n.getFullYear()===y?n.getDate():0;
 let g='';for(let i=0;i<first;i++)g+='<i></i>';for(let d=1;d<=days;d++){const ev=E.filter(e=>e.day===d);g+=`<i class="${d===today?'td ':''}${ev.some(e=>e.k==='bday')?'bd ':''}${ev.some(e=>e.k!=='bday')?'fs':''}">${d}</i>`}
 return`<h2>Dorfkalender</h2><div class="calh"><button class="px alt" data-a="calm" data-v="-1">&lt;</button><b>${MON[m-1]} ${y}</b><button class="px alt" data-a="calm" data-v="1">&gt;</button></div><div class="calg"><b>Mo</b><b>Di</b><b>Mi</b><b>Do</b><b>Fr</b><b>Sa</b><b>So</b>${g}</div>
 <div class="alist">${E.length?E.map(e=>`<div class="arow"><span><b>${e.day}. ${esc(e.t)}</b>${e.k==='bday'?`<br><span class="mut">${e.fav.length?'Freut sich über '+e.fav.join(' und '):'Freut sich über jede Kleinigkeit'}. Ein Geschenk am Geburtstag zählt dreifach.</span>`:e.f?`<br><span class="mut">${esc(e.f.txt)}</span>`:''}</span></div>`).join(''):'<p class="mut">In diesem Monat ist nichts eingetragen.</p>'}</div>
 <p class="mut"><span class="calk fs"></span> Fest · <span class="calk bd"></span> Geburtstag</p>`};
H.calm=v=>{D.cm+=Number(v);if(D.cm<1){D.cm=12;D.cy--}if(D.cm>12){D.cm=1;D.cy++}renderD()};H.cal=()=>openD('cal');
const _menuW=DLG.menu;DLG.menu=v=>{const h=_menuW(v);return ORTO()?h.replace('<button class="px" data-a="env">','<button class="px" data-a="cal">Kalender</button><button class="px" data-a="env">'):h};
const _o9W=DLG.o9;DLG.o9=k=>{const h=_o9W(k);return k==='brd'&&h?h.replace(/(<h2>[^<]*<\/h2>)/,'$1<div class="btns"><button class="px grn" data-a="cal">Dorfkalender ansehen</button></div>'):h};

/* ---------- Geburtstage ---------- */
const _frgiftW=H.frgift;H.frgift=v=>{const[p,k]=v.split('|'),f=frGet(p),had=f.g===dayK();_frgiftW(v);if(!had&&f.g===dayK()&&bdayOf(p)){const l=(LIKE[p]||{})[k]||0;frAdd(p,l>0?16:l<0?2:8,2);G.cal=G.cal||{};G.cal.bd=G.cal.bd||{};G.cal.bd[p+dNow().getFullYear()]=1;save();if(D){D.frm=(l>0?'„Zu meinem Geburtstag! Und genau das Richtige. Du bist ein Schatz!“':l<0?'„Du hast an meinen Geburtstag gedacht. Das ist das Wichtigste.“':'„Du hast an meinen Geburtstag gedacht! Danke!“')+' (Geburtstagsgeschenk zählt dreifach)';renderD()}}};
const _talkW=talkLine;talkLine=function(p){if(bdayOf(p)&&Math.random()<.6)return pick(['„Heute ist mein Geburtstag! Schön, dass du vorbeischaust.“','„Ich habe heute Geburtstag. Ein bisschen Kuchen ist auch noch da.“','„Wieder ein Jahr älter. Fühlt sich aber gut an.“']);return _talkW(p)};frLine=talkLine;vqTalkLine=talkLine;
const _objsW=objs;objs=function(s){const O=_objsW(s);O.forEach(o=>{if(o.a==='vq'&&bdayOf(o.v))o.lab+=' · Geburtstag';if(o.a==='enter'&&/^in_/.test(o.v)){const p=SHOPN[o.v.slice(3)];if(p&&bdayOf(p))o.lab+=' · Geburtstag'}});
 if(s==='ort'&&festToday()&&!isNight()&&ORTO()){const f=festToday(),[x,y]=FBOOTH;O.push({rc:[x-24,y-34,x+24,y+6],ap:[x,y+12],lab:f.n,lp:[x,y-42],a:'dfest',v:f.k})}return O};
function calMorning(){if(!G||!G.pl||!ORTO()||(G.intro!=null&&G.intro<3))return;G.cal=G.cal||{};const k=dNow().toDateString();if(G.cal.m===k)return;G.cal.m=k;const t=[];
 for(const p in BDAY)if(bdayOf(p)){const L=LIKE[p]||{},fav=Object.keys(L).filter(q=>L[q]>0).map(q=>GIFTN[q]);t.push(`Heute hat ${VN[p].n} Geburtstag! ${fav.length?'Über '+fav.join(' oder ')+' würde '+(['mia','petersen','ahrens','emma','lange'].includes(p)?'sie':'er')+' sich besonders freuen.':''}`)}
 const f=festToday();if(f)t.push(`Heute ist ${f.n} auf dem Dorfplatz! ${f.txt}`);if(t.length){letter({k:'letter',from:'Dorfkalender',sub:f?f.n:'Geburtstag im Dorf',txt:t.join(' ')});toast(f?`Heute: ${f.n} im Dorf!`:'Heute hat jemand im Dorf Geburtstag.')}save()}
setInterval(calMorning,15000);setTimeout(calMorning,2600);

/* ---------- Dorffeste ---------- */
const FBOOTH=[340,160];
const _resPosW=resPos;resPos=function(p){if(festToday()&&!isNight()&&ORTO()){const i=['brandt','mia','petersen','okafor'].indexOf(p);if(i>=0)return[[232,250],[252,252],[318,250],[220,182]][i]}return _resPosW(p)};
function festSt(k){G.cal=G.cal||{};const id=k+'-'+dNow().getFullYear();return G.cal[id]||(G.cal[id]={})}
function festDecoW(now){const f=festToday();if(!f||scene!=='ort'||isNight()&&f.k!=='laterne')return[];const L=[];const S=season();
 // Wimpelketten
 L.push({y:150,f:()=>{[[204,152,356,152],[204,152,204,262],[356,152,356,262]].forEach(([a,b,c,d])=>{const n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/9));X.strokeStyle='#5a3820';X.lineWidth=1;X.beginPath();for(let i=0;i<=n;i++){const t=i/n,x=a+(c-a)*t,y=b+(d-b)*t-24+Math.sin(t*Math.PI)*6*(a===c?0:1);i?X.lineTo(x,y):X.moveTo(x,y)}X.stroke();for(let i=0;i<n;i++){const t=(i+.5)/n,x=a+(c-a)*t,y=b+(d-b)*t-24+Math.sin(t*Math.PI)*6*(a===c?0:1);const col=f.k==='laterne'?'#f2c94c':['#c8462c','#f2c94c','#4f7fc0','#5f8a3a','#e8939e'][i%5];if(f.k==='laterne'){E(X,'rgba(255,220,120,.35)',x,y+3,4,4);Rr(X,col,x-1.5,y,3,4);Rr(X,'#e8604a',x-1.5,y+1,3,1)}else Pg(X,col,[x-3,y,x+3,y,x,y+5])}})}});
 // Stand
 const[x,y]=FBOOTH;L.push({y,f:()=>{const col={bluete:'#e8939e',hund:'#4f7fc0',ernte:'#c8862c',segen:'#f4f0e9',laterne:'#7a5aa0'}[f.k];E(X,'rgba(0,0,0,.18)',x,y+1,26,4);Rr(X,'#6b4428',x-22,y-26,3,27);Rr(X,'#6b4428',x+19,y-26,3,27);Rr(X,'#8a5a34',x-24,y-12,48,12);Rr(X,'#a8693a',x-24,y-12,48,2);
  for(let i=0;i<8;i++)Rr(X,i%2?col:'#f4f0e9',x-26+i*6.5,y-34,6.5,8);for(let i=0;i<8;i++)Pg(X,i%2?col:'#f4f0e9',[x-26+i*6.5,y-26,x-19.5+i*6.5,y-26,x-22.75+i*6.5,y-22]);
  if(f.k==='ernte'){E(X,'#d9731e',x-10,y-15,7,5);E(X,'#e88a2e',x-12,y-16,3,3);Rr(X,'#3d6a2a',x-10,y-21,2,2);E(X,'#c8462c',x+6,y-14,3,3);E(X,'#c8462c',x+11,y-14,3,3);E(X,'#7fa83a',x+9,y-17,3,3);E(X,'#d9731e',x+30,y-4,11,8);E(X,'#e88a2e',x+27,y-7,4,4);Rr(X,'#3d6a2a',x+29,y-13,3,3)}
  if(f.k==='bluete'){[-14,-6,2,10].forEach((o,i)=>{Rr(X,'#3d8445',x+o,y-18,1,6);E(X,['#e8556a','#f2c94c','#c9a6d8','#f4f0e9'][i],x+o,y-19,3,2.4)})}
  if(f.k==='hund'){Rr(X,'#f2c94c',x-6,y-20,12,8);Rr(X,'#d4a830',x-3,y-12,6,2);Rr(X,'#f2c94c',x-4,y-25,8,5);E(X,'#c8462c',x+13,y-16,3,3);Rr(X,'#c8462c',x+12,y-14,1,4);Rr(X,'#c8462c',x+14,y-14,1,4)}
  if(f.k==='segen'){Rr(X,'#f4f0e9',x-1,y-24,2,10);Rr(X,'#f4f0e9',x-4,y-21,8,2);Rr(X,'#f2c94c',x-12,y-16,2,4);E(X,'rgba(255,220,120,.6)',x-11,y-17,2,2);Rr(X,'#f2c94c',x+10,y-16,2,4);E(X,'rgba(255,220,120,.6)',x+11,y-17,2,2)}
  if(f.k==='laterne'){[-14,-4,6,14].forEach((o,i)=>{E(X,'rgba(255,220,120,.4)',x+o,y-17,4,4);Rr(X,['#c8462c','#f2c94c','#4f7fc0','#5f8a3a'][i],x+o-2,y-19,4,5)})}}});
 return L}
const _mlW=moreList;moreList=function(list){_mlW(list);try{festDecoW(performance.now()).forEach(i=>list.push(i))}catch(e){}};
DLG.dfest=k=>{const f=DFEST.find(q=>q.k===k),st=festSt(k);if(!f)return'';let b='';
 if(k==='bluete'){const C=[['Rosen','#e8556a'],['Margeriten','#f4f0e9'],['Lavendel','#9a7ab8'],['Sonnenblumen','#f2c94c'],['Kornblumen','#4f7fc0'],['Mohn','#c8462c']],sel=D.fl||(D.fl=[]);
  b=st.done?`<p class="msg">${esc(st.res)}</p>`:`<p>Wähle drei Blumen für deinen Kranz.</p><div class="btns">${C.map(([n,c],i)=>`<button class="px ${sel.includes(i)?'grn':'alt'}" data-a="flsel" data-v="${i}"><span class="fdot" style="background:${c}"></span> ${n}</button>`).join('')}</div><div class="btns"><button class="px grn" data-a="flok"${sel.length===3?'':' disabled'}>Kranz Gärtner Jonas zeigen</button></div>`}
 if(k==='hund'){const L=G.an.filter(a=>a.sp==='dog'&&!a.kr);b=st.done?`<p class="msg">${esc(st.res)}</p>`:L.length?`<p>Welchen Hund stellst du vor? Vertrauen, Tricks und etwas Schickes zum Anziehen machen Eindruck.</p><div class="alist">${L.map(a=>`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b><br><span class="mut">Vertrauen ${Math.round(a.trust)}${a.trk&&a.trk.n?` · ${a.trk.n} Tricks`:''}</span></span><button class="px" data-a="hdshow" data-v="${a.id}">Vorstellen</button></div>`).join('')}</div>`:'<p class="mut">Du hast gerade keinen gesunden Hund. Schau trotzdem zu, es gibt Würstchen.</p>'}
 if(k==='ernte'){const W=st.w||(st.w=rint(148,236));b=(st.done?`<p class="msg">${esc(st.res)}</p>`:`<p>Der Riesenkürbis von Gärtner Jonas. Wie schwer ist er?</p><div class="btns">${(st.o||(st.o=[W-38,W-14,W+9,W+31].map(v=>Math.round(v/2)*2).sort(()=>Math.random()-.5))).map(v=>`<button class="px" data-a="kbg" data-v="${v}">${v} kg</button>`).join('')}</div>`)+`<div class="vqb"><b>Gemüsestand</b><p class="mut">Eine Kiste Möhren und Äpfel für deine Tiere.</p><div class="btns"><button class="px" data-a="kbox2"${G.taler<12?' disabled':''}>Kiste kaufen <small>12 Taler, 10 Futter</small></button></div></div>`}
 if(k==='segen')b=st.done?`<p class="msg">${esc(st.res)}</p>`:`<p>Pfarrerin Lange segnet alle Tiere, die du mitbringst. Das stärkt die Bindung.</p><div class="btns"><button class="px grn" data-a="sgn">Alle Tiere segnen lassen</button></div>`;
 if(k==='laterne'){const L=G.an.filter(a=>a.sp==='dog'&&!a.kr);b=st.done?`<p class="msg">${esc(st.res)}</p>`:phase()!=='abend'&&phase()!=='nacht'?'<p class="mut">Der Umzug beginnt am Abend. Komm später wieder.</p>':`<p>Alle haben ihre Laternen an. Gehst du mit?</p><div class="btns"><button class="px grn" data-a="lzug" data-v="">Allein mitlaufen</button>${L.slice(0,3).map(a=>`<button class="px" data-a="lzug" data-v="${a.id}">Mit ${esc(a.name)}</button>`).join('')}</div>`}
 return`<h2>${f.n}</h2><p class="mut">${esc(f.txt)}</p>${D.msg?`<p class="msg">${esc(D.msg)}</p>`:''}${b}`};
H.flsel=v=>{const i=Number(v),s=D.fl;if(s.includes(i))s.splice(s.indexOf(i),1);else if(s.length<3)s.push(i);renderD()};
H.flok=()=>{const st=festSt('bluete');if(st.done||D.fl.length!==3)return;const s=D.fl,warm=s.filter(i=>[0,3,5].includes(i)).length,sc=(warm===0||warm===3?30:18)+(s.includes(1)?14:0)+rint(0,30);const pl=sc>=52?1:sc>=40?2:3,rw=[0,{taler:60,herz:10},{taler:35,herz:6},{taler:15,herz:3}][pl];const r=vqRew(rw);frAdd('jonas',6,1);
 st.done=1;st.res=`Jonas betrachtet deinen Kranz. ${pl===1?'„Das ist er! Der schönste Kranz des Jahres.“ Platz 1!':pl===2?'„Wunderschön, wirklich.“ Platz 2.':'„Sehr fröhlich!“ Platz 3.'} Belohnung: ${r}.`;D.fl=[];save();renderD()};
H.hdshow=v=>{const st=festSt('hund'),a=A(Number(v));if(st.done||!a)return;const sc=a.trust*.55+(a.trk?a.trk.n*12:0)+(a.acc&&Object.keys(a.acc).length?12:0)+rint(0,22),R=[['Fritz von Herrn Nolte',rint(50,74)],['Bella vom Bauernhof',rint(40,70)],['Lord Wuff aus der Stadt',rint(45,78)]],pl=1+R.filter(r=>r[1]>sc).length;
 const rw=[0,{taler:120,ans:8,herz:10},{taler:70,ans:5,herz:6},{taler:40,ans:3,herz:4},{herz:4}][pl];const r=vqRew(rw);a.trust=Math.min(100,a.trust+6);frAdd('nolte',5,1);st.done=1;
 st.res=`${a.name} läuft stolz eine Runde um den Brunnen${a.trk&&a.trk.n?' und zeigt „'+TRK.dog[a.trk.n-1]+'“':''}. Die Leute klatschen. Die Jury: ${R.map(q=>q[0]).join(', ')} und ${a.name}. ${pl===1?a.name+' gewinnt die Hundeschau!':pl<=3?'Platz '+pl+' für '+a.name+'.':'Diesmal reicht es nicht für das Treppchen, aber alle lieben '+a.name+'.'} Belohnung: ${r}. ${a.name}: +6 Vertrauen.`;save();renderD()};
H.kbg=v=>{const st=festSt('ernte');if(st.done)return;const g=Number(v),d=Math.abs(g-st.w),best=st.o.every(o=>Math.abs(o-st.w)>=d);const r=vqRew(best?{taler:60,futter:15}:{futter:5});frAdd('jonas',4,1);st.done=1;st.res=`Der Kürbis wiegt ${st.w} kg. ${best?'Du lagst am nächsten und gewinnst!':'Knapp daneben, aber es gibt einen Trostpreis.'} Belohnung: ${r}.`;save();renderD()};
H.kbox2=()=>{if(G.taler<12)return;G.taler-=12;G.futter+=10;save();hud();D.msg='Eine Kiste Möhren und Äpfel. +10 Futter.';renderD()};
H.sgn=()=>{const st=festSt('segen');if(st.done)return;G.an.forEach(a=>a.trust=Math.min(100,a.trust+8));const r=vqRew({herz:12,ans:4});frAdd('lange',10,2);st.done=1;st.res=`Pfarrerin Lange segnet jedes Tier mit Namen. ${G.an.length>1?'Alle sind':'Es ist'} erstaunlich ruhig dabei. Alle Tiere: +8 Vertrauen. Belohnung: ${r}.`;save();renderD()};
H.lzug=v=>{const st=festSt('laterne');if(st.done)return;const a=v?A(Number(v)):null;if(a)a.trust=Math.min(100,a.trust+10);const first=!(G.cal&&G.cal.lz);G.cal.lz=1;const r=vqRew(first?{herz:15,dk:'laterne'}:{herz:15});['brandt','mia','petersen','okafor'].forEach(p=>frAdd(p,3,1));st.done=1;
 st.res=`Ihr zieht singend durch das Dorf, vorbei an der Kirche und den Lindenweg entlang. Mia trägt eine Laterne in Hundeform.${a?' '+a.name+' läuft brav neben dir und bekommt am Ende ein Würstchen (+10 Vertrauen).':''} Belohnung: ${r}.`;save();renderD()};
const _clW=closeD;closeD=function(){if(D){D.fl=null}return _clW.apply(this,arguments)};

/* ---------- Ausprobieren in den Einstellungen ---------- */
const _envW=DLG.env;DLG.env=v=>{let h=_envW(v);const e=G.env||{},row=(k,opts,cur)=>`<div class="btns">${opts.map(([v2,l])=>`<button class="px ${cur===v2?'grn':'alt'}" data-a="envset" data-v="${k}:${v2}">${l}</button>`).join('')}</div>`;
 const add=`<b>Wetter</b> <span class="mut">(jetzt: ${WXN[wxNow()]})</span>${row('w',[['auto','Echt'],['sonne','Sonne'],['wolken','Wolken'],['regen','Regen'],['gewitter','Gewitter'],['nebel','Nebel'],['schnee','Schnee']],e.w||'auto')}<b>Tag</b> <span class="mut">(zum Ausprobieren von Festen)</span>${row('day',[['auto','Echt'],['04-25','Blütenfest'],['07-15','Hundeschau'],['09-20','Erntemarkt'],['10-04','Tiersegnung'],['11-11','Laternenumzug'],['03-14','Geburtstag Herr Brandt']],e.day||'auto')}`;
 return h.replace('<b>Jahreszeit</b>',add+'<b>Jahreszeit</b>')};
const _envsetW=H.envset;H.envset=v=>{const[k,val]=v.split(':');if(k==='w'||k==='day'){G.env=G.env||{};G.env[k]=val;if(k==='day'){if(val==='auto')delete window.__festDate;else{const[m,d]=val.split('-').map(Number);window.__festDate=new Date(new Date().getFullYear(),m-1,d).toISOString()}if(G.cal)G.cal.m=null;setTimeout(calMorning,200)}save();wxTick();labels();renderD();return}return _envsetW(v)};
if(G.env&&G.env.day&&G.env.day!=='auto'){const[m,d]=G.env.day.split('-').map(Number);window.__festDate=new Date(new Date().getFullYear(),m-1,d).toISOString()}

(()=>{const st=document.createElement('style');st.textContent=`#wxp{display:inline-block;margin-left:4px;font-size:11px;background:rgba(42,29,21,.82);color:#fbefd2;border:2px solid #8ab4d8;padding:0 6px;vertical-align:top}#wxp[hidden]{display:none}.calh{display:flex;align-items:center;justify-content:space-between;margin:4px 0}.calg{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center;font-size:12px;margin-bottom:6px}.calg b{font-size:11px;color:#8a7a60}.calg i{font-style:normal;padding:3px 0;background:#fbf3e0;border:1px solid #e8dcc0}.calg i.td{border:2px solid #2a1d15;font-weight:bold}.calg i.fs{background:#f2d27a}.calg i.bd{background:#f2b8cc}.calg i.fs.bd{background:linear-gradient(135deg,#f2d27a 50%,#f2b8cc 50%)}.calk{display:inline-block;width:10px;height:10px;border:1px solid #2a1d15;vertical-align:middle}.calk.fs{background:#f2d27a}.calk.bd{background:#f2b8cc}.fdot{display:inline-block;width:9px;height:9px;border:1px solid #2a1d15;vertical-align:middle}`;document.head.appendChild(st)})();
