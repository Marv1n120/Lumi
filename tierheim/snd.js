/* ===== Ton: gemütliche Musik, Münzklingen, Türklacken (alles mit WebAudio erzeugt, keine Dateien) ===== */
const SND={ac:null,mus:null,rev:null,on:{m:localStorage.getItem('th-mus')!=='0',s:localStorage.getItem('th-sfx')!=='0'},next:0,step:0,tm:null,last:null};
function sndInit(){if(SND.ac){if(SND.ac.state==='suspended')SND.ac.resume();return SND.ac}const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;const ac=SND.ac=new C();
 // kleiner Hall aus Rauschen
 const len=ac.sampleRate*2.2,b=ac.createBuffer(2,len,ac.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
 SND.rev=ac.createConvolver();SND.rev.buffer=b;const rg=ac.createGain();rg.gain.value=.32;SND.rev.connect(rg);rg.connect(ac.destination);
 SND.mus=ac.createGain();SND.mus.gain.value=0;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;SND.mus.connect(lp);lp.connect(ac.destination);lp.connect(SND.rev);SND.lp=lp;
 SND.fx=ac.createGain();SND.fx.gain.value=.9;SND.fx.connect(ac.destination);SND.fx.connect(SND.rev);
 return ac}
const NF=n=>440*Math.pow(2,(n-69)/12);
// ein gezupfter Ton (Harfe/Gitarre), ein weicher Ton (Melodie), ein Bass
function pluck(t,n,v,dur,dest){const ac=SND.ac,o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();o.type='triangle';o2.type='sine';o.frequency.value=NF(n);o2.frequency.value=NF(n+12);
 f.type='lowpass';f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(700,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
 const g2=ac.createGain();g2.gain.value=.25;o.connect(f);o2.connect(g2);g2.connect(f);f.connect(g);g.connect(dest);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05)}
function soft(t,n,v,dur,dest){const ac=SND.ac,o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain();o.type='sine';o.frequency.value=NF(n);l.frequency.value=5;lg.gain.value=NF(n)*.004;l.connect(lg);lg.connect(o.frequency);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.06);g.gain.setValueAtTime(v*.8,t+dur*.6);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(dest);o.start(t);l.start(t);o.stop(t+dur+.05);l.stop(t+dur+.05)}
function bass(t,n,v,dur,dest){const ac=SND.ac,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=NF(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.05)}
// Akkorde in F-Dur: F, Dm, Bb, C, F, Am, Bb, C (zwei Takte je Akkord im Wechsel)
const MCH=[[53,57,60,65],[50,53,57,62],[46,50,53,58],[48,52,55,60],[53,57,60,65],[45,48,52,57],[46,50,53,58],[48,52,55,60]];
const MPENT=[65,67,69,72,74,77,79,81];
function musPhrase(seed){let s=seed;const r=()=>(s=(s*9301+49297)%233280)/233280;const out=[];let p=3;for(let i=0;i<8;i++){p=Math.max(0,Math.min(7,p+Math.round((r()-.5)*3)));out.push(r()<.28?null:MPENT[p])}return out}
function musTick(){const ac=SND.ac;if(!ac||!SND.on.m)return;const night=typeof phase==='function'&&phase()==='nacht',bpm=night?66:80,e=60/bpm/2;
 if(SND.next<ac.currentTime)SND.next=ac.currentTime+.05;
 while(SND.next<ac.currentTime+.4){const st=SND.step,bar=Math.floor(st/8)%MCH.length,b8=st%8,ch=MCH[bar],t=SND.next;
  // gezupfte Begleitung (Arpeggio)
  const arp=[0,1,2,3,2,1,2,3][b8];pluck(t,ch[arp]+12,night?.05:.07,1.4,SND.mus);
  if(b8===0||b8===4)bass(t,ch[0]-12,night?.08:.11,e*3.6,SND.mus);
  // Melodie: neue kleine Phrase alle zwei Takte, ab und zu Pause
  const cyc=Math.floor(st/16);if(cyc%4!==3&&b8%2===0){const ph=musPhrase(cyc*7+3),nt=ph[(st%16)/2];if(nt&&!(night&&b8%4))soft(t,nt,night?.035:.05,e*2.6,SND.mus)}
  SND.next+=e;SND.step++}}
function musStart(){if(!sndInit())return;if(!SND.on.m)return;SND.mus.gain.cancelScheduledValues(SND.ac.currentTime);SND.mus.gain.setTargetAtTime(.55,SND.ac.currentTime,.8);if(!SND.tm)SND.tm=setInterval(musTick,120)}
function musStop(){if(!SND.ac)return;SND.mus.gain.setTargetAtTime(0,SND.ac.currentTime,.3);clearInterval(SND.tm);SND.tm=null}
// Geräusche
function sfxCoin(){if(!SND.on.s||!sndInit())return;const ac=SND.ac,t=ac.currentTime+.01;[[88,0],[95,.07]].forEach(([n,d])=>{const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();o.type='square';o2.type='sine';o.frequency.value=NF(n);o2.frequency.value=NF(n+12);
  const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=5200;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.07,t+d+.004);g.gain.exponentialRampToValueAtTime(.0005,t+d+.38);
  const g2=ac.createGain();g2.gain.value=.6;o.connect(f);o2.connect(g2);g2.connect(f);f.connect(g);g.connect(SND.fx);o.start(t+d);o2.start(t+d);o.stop(t+d+.4);o2.stop(t+d+.4)})}
function noiseHit(t,freq,q,v,dur){const ac=SND.ac,n=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=n;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;g.gain.value=v;s.connect(f);f.connect(g);g.connect(SND.fx);s.start(t)}
function sfxDoor(){if(!SND.on.s||!sndInit())return;const ac=SND.ac,t=ac.currentTime+.01;
 noiseHit(t,2400,4,.5,.03);noiseHit(t+.012,900,2,.35,.05);
 const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(70,t+.12);g.gain.setValueAtTime(.22,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g);g.connect(SND.fx);o.start(t);o.stop(t+.16);
 noiseHit(t+.26,3200,6,.22,.02)}
// Kontostand beobachten: steigt er, klingeln Münzen
(()=>{let last=null;setInterval(()=>{if(typeof G!=='object'||!G)return;const v=G.taler|0;if(last!=null&&v>last&&!document.hidden)sfxCoin();last=v},200)})();
// Ton erst nach der ersten Berührung (iPhone/iPad verlangen das)
['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,()=>{sndInit();if(SND.on.m&&!SND.tm)musStart()},{passive:true}));
document.addEventListener('visibilitychange',()=>{if(!SND.ac)return;if(document.hidden)SND.ac.suspend();else{SND.ac.resume()}});
// Türen: Klacken und kurz aufgehende Tür, bevor man hineingeht
const INDOOR=s=>/^(in_|hm\d|flur$|cat$|dog$|buero$|zim$|kirche$|museum$|klein$|ost$|wg$)/.test(s||'');
let DOORA=null;
const _actS=act;act=function(o){if(o&&o.a==='enter'&&INDOOR(o.v)!==INDOOR(scene))sfxDoor();
 if(o&&o.a==='enter'&&!INDOOR(scene)&&INDOOR(o.v)&&typeof HDON==='function'&&HDON()&&o.ap&&!DOORA){DOORA={x:o.ap[0],y:o.ap[1]-8,t:performance.now(),s:scene};if(P){P.path=[];P.mv=0}setTimeout(()=>{DOORA=null;_actS(o)},330);return}
 if(o&&o.a==='enter'&&INDOOR(scene)&&!INDOOR(o.v)){/* Klacken reicht beim Hinausgehen */}
 return _actS(o)};
const _mlS=moreList;moreList=function(list){_mlS(list);if(!DOORA||DOORA.s!==scene)return;const k=Math.min(1,(performance.now()-DOORA.t)/260),x0=Math.round(DOORA.x),y0=Math.round(DOORA.y);
 list.push({y:y0-1,f:()=>{const w=14,h=24;Rr(X,'#1a120c',x0-w/2,y0-h,w,h);const g=X.createLinearGradient(0,y0-h,0,y0);g.addColorStop(0,'rgba(255,200,120,.15)');g.addColorStop(1,'rgba(255,200,120,.55)');X.fillStyle=g;X.fillRect(x0-w/2,y0-h,w,h);
  const lw=Math.max(2,Math.round(w*(1-k*.85)));Rr(X,'#5a3820',x0-w/2,y0-h,lw,h);Rr(X,'#8a5a34',x0-w/2,y0-h,Math.max(1,lw-1),h);Rr(X,'#f2c94c',x0-w/2+lw-2,y0-h*.45,1,2)}})};
// Einstellungen: Musik und Geräusche, mit Probehören
const _envS=DLG.env;DLG.env=v=>_envS(v)+`<h3 style="margin:12px 0 6px">Ton</h3><div class="btns"><button class="px${SND.on.m?' grn':' alt'}" data-a="mus">Musik: ${SND.on.m?'an':'aus'}</button><button class="px${SND.on.s?' grn':' alt'}" data-a="sfxt">Geräusche: ${SND.on.s?'an':'aus'}</button></div><div class="btns"><button class="px alt sm" data-a="sndp" data-v="coin">Münzen anhören</button><button class="px alt sm" data-a="sndp" data-v="door">Tür anhören</button></div>`;
H.mus=()=>{SND.on.m=!SND.on.m;localStorage.setItem('th-mus',SND.on.m?'1':'0');if(SND.on.m)musStart();else musStop();renderD()};
H.sfxt=()=>{SND.on.s=!SND.on.s;localStorage.setItem('th-sfx',SND.on.s?'1':'0');renderD()};
H.sndp=v=>{const o=SND.on.s;SND.on.s=true;sndInit();if(v==='coin')sfxCoin();else sfxDoor();SND.on.s=o};
