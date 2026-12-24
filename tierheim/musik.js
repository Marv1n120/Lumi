/* ===== Hintergrundmusik aus Dateien (musik/*.mp3, echte Instrumente) mit sanftem Überblenden ===== */
/* Ruhig tagsüber im Wechsel, düster nachts, bei Nebel und im Wald. Ohne Dateien (offline beim ersten Mal): alte erzeugte Musik. */
const MUSF={1:'1-morgen',2:'2-teestunde',3:'3-regen',4:'4-abendlicht',5:'5-nebel',6:'6-scheune',7:'7-mitternacht'};
const MUSN={1:'Morgen im Tierheim',2:'Teestunde bei Tante Hilde',3:'Regen am Fenster',4:'Abendlicht',5:'Nebel im Wald',6:'Die alte Scheune',7:'Mitternacht'};
const MZ={el:[],cur:0,id:0,url:{},ok:null,t:0,vol:.55,unl:false};
const MZSIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
function mzMood(){if(window.MUS_FORCE)return window.MUS_FORCE;const ph=typeof phase==='function'?phase():'tag',w=typeof wxNow==='function'?wxNow():'sonne';
 if(w==='nebel')return[5,7];
 if(ph==='nacht')return scene==='wald'?[5,7]:[7,5,6];
 if(scene==='wald'&&ph==='abend')return[5,6];
 if(scene==='museum')return[6,2,4];
 if(w==='regen'||w==='gewitter')return[3,1];
 if(ph==='abend')return[4,2,1];
 const L=[1,2,4,3],d=Math.floor(Date.now()/864e5)%4;return L.slice(d).concat(L.slice(0,d))}
function mzEl(i){if(MZ.el[i])return MZ.el[i];const a=new Audio();a.setAttribute('playsinline','');a.preload='auto';
 try{const s=SND.ac.createMediaElementSource(a),g=SND.ac.createGain();g.gain.value=0;s.connect(g);g.connect(SND.ac.destination);a._g=g}catch(e){a.volume=0}
 a.addEventListener('ended',()=>{if(MZ.el[MZ.cur]===a)mzNext(true)});return MZ.el[i]=a}
function mzGain(a,v,sec){if(a._g){const t=SND.ac.currentTime;a._g.gain.cancelScheduledValues(t);a._g.gain.setValueAtTime(a._g.gain.value,t);a._g.gain.linearRampToValueAtTime(v,t+sec)}else a.volume=Math.max(0,Math.min(1,v))}
/* Datei einmal holen und als Blob abspielen (Safari mag keine Teilabrufe aus dem Offline-Speicher) */
async function mzUrl(id){if(MZ.url[id])return MZ.url[id];const r=await fetch('musik/'+MUSF[id]+'.mp3');if(!r.ok)throw new Error('Musik fehlt');return MZ.url[id]=URL.createObjectURL(await r.blob())}
async function mzPlay(id,man){if(!SND.on.m||!SND.ac)return;MZ.t=Date.now();MZ.man=!!man;let u;try{u=await mzUrl(id)}catch(e){MZ.ok=false;return mzFallback()}
 if(!SND.on.m)return;MZ.ok=true;const old=MZ.el[MZ.cur],ni=old&&!old.paused?1-MZ.cur:MZ.cur,a=mzEl(ni);
 if(old&&old!==a&&!old.paused){mzGain(old,0,3);setTimeout(()=>{if(MZ.el[MZ.cur]!==old)old.pause()},3200)}
 a.src=u;a.currentTime=0;mzGain(a,0,.01);MZ.cur=ni;MZ.id=id;try{await a.play()}catch(e){return}mzGain(a,mzVol(),3);
 // nächstes Stück schon vorladen
 const L=mzMood(),nx=L.find(k=>k!==id);if(nx)mzUrl(nx).catch(()=>{})}
function mzVol(){return MZ.vol*(typeof INDOOR==='function'&&INDOOR(scene)?.8:1)}
function mzNext(force){const L=mzMood();let i=L.indexOf(MZ.id);const nx=L[(i+1)%L.length];if(nx===MZ.id&&!force)return;mzPlay(nx||L[0])}
function mzTick(){if(!SND.on.m||MZ.ok===false)return;const a=MZ.el[MZ.cur];if(!MZ.id||!a||a.paused&&!document.hidden){if(Date.now()-MZ.t>4000)mzPlay(mzMood()[0]);return}
 // Stimmung gewechselt (Nacht, Nebel, Wald): sanft umblenden, höchstens alle 20 Sekunden
 if(!MZ.man&&mzMood().indexOf(MZ.id)<0&&Date.now()-MZ.t>20000)mzPlay(mzMood()[0]);else mzGain(a,mzVol(),1.5)}
/* Beim ersten Antippen beide Abspieler freischalten (iPhone/iPad verlangen eine Berührung) */
function mzUnlock(){if(MZ.unl||!sndInit())return;MZ.unl=true;for(const i of[0,1]){const a=mzEl(i);if(!a.src||a.src===location.href){a.src=MZSIL;const p=a.play();if(p)p.then(()=>{if(!MZ.id||MZ.el[MZ.cur]!==a)a.pause()}).catch(()=>{})}}}
const _musStart0=musStart,_musStop0=musStop;
function mzFallback(){if(SND.on.m&&!MZ.fb){MZ.fb=1;clearInterval(SND.tm);SND.tm=null;_musStart0()}}
musStart=function(){if(!sndInit()||!SND.on.m)return;if(MZ.ok===false)return _musStart0();mzUnlock();if(!SND.tm)SND.tm=setInterval(mzTick,6000);if(!MZ.id||MZ.el[MZ.cur]&&MZ.el[MZ.cur].paused)mzPlay(mzMood()[0])};
musStop=function(){MZ.el.forEach(a=>{if(a){mzGain(a,0,.4);setTimeout(()=>a.pause(),450)}});MZ.id=0;_musStop0()};
['pointerdown','touchend'].forEach(ev=>document.addEventListener(ev,()=>{if(SND.on.m)mzUnlock()},{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{const a=MZ.el[MZ.cur];if(!a||!MZ.id)return;if(document.hidden)a.pause();else if(SND.on.m)a.play().catch(()=>{})});
/* Einstellungen: welches Stück läuft, nächstes Stück, Quellenangabe */
{const _envMZ=DLG.env;DLG.env=v=>{const h=_envMZ(v);const now=MZ.id&&SND.on.m?`<p class="mut">Es läuft: ${esc(MUSN[MZ.id])}</p>`:'';
 return h.replace('data-a="mus">','data-a="mutg">').replace('<div class="btns"><button class="px alt sm" data-a="sndp"',now+`<div class="btns"><button class="px alt sm" data-a="mznx"${SND.on.m?'':' disabled'}>Nächstes Stück</button></div><div class="btns"><button class="px alt sm" data-a="sndp"`)+`<p class="mut" style="font-size:12px">Musik mit Aufnahmen echter Instrumente: tonejs-instruments von Nicholas Brosowsky, Lizenz CC BY 3.0.</p>`}}
H.mznx=()=>{mzUnlock();const L=mzMood(),all=[...new Set(L.concat([1,2,3,4,5,6,7]))];const i=all.indexOf(MZ.id);mzPlay(all[(i+1)%all.length],1);setTimeout(renderD,400)};
/* Musik an/aus: eigener Name, weil natur.js 'mus' für das Museum belegt */
H.mutg=()=>{SND.on.m=!SND.on.m;localStorage.setItem('th-mus',SND.on.m?'1':'0');if(SND.on.m){sndInit();mzUnlock();musStart()}else musStop();renderD()};
