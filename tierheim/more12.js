/* ===== Erweiterung 12: Feiertagsgeschenke, nur genau am Tag ===== */
const HDAY=[
{k:'niko',n:'Nikolaus',d:[12,6],acc:'goldglocke',r:{taler:80,herz:20},c:['#c8462c','#f2c94c'],gr:'Schöne Grüße vom Nikolaus',t:'Heute Nacht stand ein Stiefel vor deinem Tor. Darin: etwas, das bimmelt.'},
{k:'heilig',n:'Heiligabend',d:[12,24],acc:'weihstern',r:{taler:200,herz:50,box:1},c:['#c8462c','#f2c94c'],gr:'Frohe Weihnachten',t:'Unter dem Baum vor deinem Tor liegt ein Paket mit goldener Schleife. Darauf steht dein Name.'},
{k:'silv',n:'Silvester',d:[12,31],acc:'zylinder',r:{taler:80,herz:20},c:['#2a2a40','#f2c94c'],gr:'Guten Rutsch',t:'Zum Jahresende hat dir jemand etwas Feines vor das Tor gestellt. Für den letzten Abend des Jahres.'},
{k:'valen',n:'Valentinstag',d:[2,14],acc:'rose',r:{taler:80,herz:30},c:['#e8556a','#f4f0e9'],gr:'Alles Liebe zum Valentinstag',t:'Ein Päckchen mit einem Herz darauf. Von wem, steht nicht drauf.'},
{k:'ostern',n:'Ostersonntag',e:0,acc:'goldohren',r:{taler:150,herz:40,box:1},c:['#8fc2e8','#f2e27a'],gr:'Frohe Ostern',t:'Der Osterhase war da! Hinter dem Tor liegt ein Nest, und darin glänzt etwas Goldenes.'},
{k:'hallo',n:'Halloween',d:[10,31],acc:'kuerbishut',r:{taler:80,herz:20},c:['#e07a2e','#2a2230'],gr:'Süßes oder Saures',t:'Ein Paket mit Fledermäusen drauf. Es raschelt.'}];
Object.assign(ACC,{goldglocke:{n:'Goldglöckchen',s:'n',r:'e',ev:'hday'},weihstern:{n:'Weihnachtsstern',s:'h',r:'l',ev:'hday'},zylinder:{n:'Silvester-Zylinder',s:'h',r:'e',ev:'hday'},rose:{n:'Rosenblüte',s:'h',r:'e',ev:'hday'},goldohren:{n:'Goldene Hasenohren',s:'h',r:'l',ev:'hday'},kuerbishut:{n:'Kürbismütze',s:'h',r:'e',ev:'hday'}});
const _accDraw12=accDraw;accDraw=function(x,k,p,fr){const[a,b]=p;
if(k==='goldglocke'){Rr(x,'#c8462c',a-3,b,7,1);E(x,'#f2c94c',a,b+2.5,1.8,1.8);dot(x,'#fff2b0',a-1,b+1,1,1);dot(x,'#8a5a1a',a,b+4,1,1);return}
if(k==='weihstern'){Pg(x,'#f2c94c',[a,b-8,a+1,b-5,a+4,b-5,a+2,b-3,a+3,b,a,b-2,a-3,b,a-2,b-3,a-4,b-5,a-1,b-5]);dot(x,'#fff2b0',a,b-5,1,2);dot(x,'#ffffff',a+(fr?3:-3),b-8,1,1);dot(x,'#ffffff',a+(fr?-4:4),b-2,1,1);return}
if(k==='zylinder'){Rr(x,'#2a2a40',a-3,b-1,7,1);Rr(x,'#2a2a40',a-2,b-6,5,5);Rr(x,'#f2c94c',a-2,b-3,5,1);dot(x,'#ffffff',a+(fr?2:-1),b-6,1,1);return}
if(k==='rose'){E(x,'#c8462c',a+2,b-2,2,2);dot(x,'#e8556a',a+2,b-3,1,1);dot(x,'#8a2a20',a+1,b-2,1,1);Rr(x,'#5aa84a',a,b-1,2,1);dot(x,'#5aa84a',a-1,b,1,1);return}
if(k==='goldohren'){Rr(x,'#f2c94c',a-3,b-7,2,7);Rr(x,'#f2c94c',a+2,b-7,2,7);dot(x,'#fff2b0',a-3,b-6,1,4);dot(x,'#fff2b0',a+2,b-6,1,4);dot(x,'#e8939e',a-2,b-5,1,3);dot(x,'#e8939e',a+3,b-5,1,3);dot(x,'#ffffff',a+(fr?4:-4),b-8,1,1);return}
if(k==='kuerbishut'){E(x,'#e07a2e',a,b-2,3.5,2.5);dot(x,'#c8601e',a-1,b-4,1,4);dot(x,'#c8601e',a+1,b-4,1,4);Rr(x,'#3d8445',a,b-6,1,2);dot(x,'#3d8445',a+1,b-6,1,1);return}
return _accDraw12(x,k,p,fr)};
function hdToday(){const d=window.__hdDate?new Date(window.__hdDate):new Date();return d}
function hdDateOf(h,y){if(h.e!=null){const e=easter(y);e.setDate(e.getDate()+h.e);return e}return new Date(y,h.d[0]-1,h.d[1])}
const sameDay=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
function hdNow(){const d=hdToday(),h=HDAY.find(h=>sameDay(hdDateOf(h,d.getFullYear()),d));return h?{...h,id:h.k+'-'+d.getFullYear()}:null}
function hdReady(){if(!G.pl||(G.intro!=null&&G.intro<3))return null;const h=hdNow();return h&&!(G.hd&&G.hd[h.id])?h:null}
function hdNext(){const d=hdToday();d.setHours(0,0,0,0);return HDAY.map(h=>{let t=hdDateOf(h,d.getFullYear());if(t<d)t=hdDateOf(h,d.getFullYear()+1);return{h,t}}).sort((a,b)=>a.t-b.t)}
const hdFmt=t=>t.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
const HDP=[196,236];
DLG.hday=()=>{const h=hdReady();if(!h){if(D&&D.hdg){const g=D.hdg;return`<h2>${esc(g.gr)}!</h2><div style="text-align:center"><img src="${accU(g.acc)}" alt="" style="width:96px;height:96px;image-rendering:pixelated"><div><b>${esc(ACC[g.acc].n)}</b> · <span class="r-${ACC[g.acc].r}">${RN[ACC[g.acc].r]}</span></div></div><p class="msg">Dazu: ${esc(g.rt)}.</p><p class="mut">${esc(ACC[g.acc].n)}: gibt es nur an ${esc(g.n)}. Es liegt in deiner Tasche. Tippe ein Tier an, um es ihm anzuziehen.</p>`}return''}
 return`<h2>${esc(h.gr)}, ${esc(G.pl.name)}!</h2><p>${esc(h.t)}</p><div style="text-align:center"><img src="${hdBoxU(h)}" alt="" style="width:96px;height:96px;image-rendering:pixelated"></div><p class="mut">Dieses Geschenk gibt es nur heute, an ${esc(h.n)}. Morgen ist es weg.</p><div class="btns"><button class="px grn" data-a="hdopen">Auspacken</button></div>`};
H.hdopen=()=>{const h=hdReady();if(!h)return;G.hd=G.hd||{};G.hd[h.id]=Date.now();G.inv[h.acc]=(G.inv[h.acc]||0)+1;const r=h.r,t=[];if(r.taler){G.taler+=r.taler;t.push(r.taler+' Taler')}if(r.herz){G.herz+=r.herz;t.push(r.herz+' Herzen')}if(r.box){G.box=(G.box||0)+r.box;t.push('eine Lumi-Box')}save();hud();labels();D.hdg={...h,rt:t.join(', ')};renderD()};
const HBC={};function hdBox(h,f){const id=h.k+f;if(HBC[id])return HBC[id];const c=cv(24,24),x=c.getContext('2d'),[a,b]=h.c;E(x,'rgba(0,0,0,.2)',12,22,10,2);Rr(x,a,3,9,18,13);Rr(x,shade(a,-.2),3,19,18,3);Rr(x,shade(a,.15),2,7,20,4);Rr(x,b,10,7,4,15);Rr(x,b,2,8,20,2);E(x,b,8,5,4,2.5);E(x,b,16,5,4,2.5);Rr(x,shade(b,-.2),11,4,2,3);if(f){dot(x,'#ffffff',4,6,1,1);dot(x,'#fff6c2',20,12,1,1)}else{dot(x,'#fff6c2',19,4,1,1);dot(x,'#ffffff',3,14,1,1)}return HBC[id]=c}
function hdBoxU(h){const c=hdBox(h,0),o=cv(96,96),y=o.getContext('2d');y.imageSmoothingEnabled=false;y.drawImage(c,0,0,96,96);return o.toDataURL()}
const _objs12=objs;objs=function(s){const O=_objs12(s);const h=hdReady();if(s==='hof'&&h)O.push({rc:[HDP[0]-12,HDP[1]-22,HDP[0]+12,HDP[1]+2],ap:[HDP[0],HDP[1]+8],lab:h.n+': Geschenk',lp:[HDP[0],HDP[1]-28],a:'hday',v:''});return O};
const _act12=act;act=function(o){if(o.a==='hday'){openD('hday');return}return _act12(o)};
const _ml12=moreList;moreList=function(list){_ml12(list);const h=scene==='hof'&&hdReady();if(!h)return;const now=performance.now(),f=Math.floor(now/400)%2,bb=Math.round(Math.sin(now/300));list.push({y:HDP[1],f:()=>{if(isNight()){X.globalAlpha=.3;E(X,'#fff2b0',HDP[0],HDP[1]-8,16,12);X.globalAlpha=1}X.drawImage(hdBox(h,f),HDP[0]-12,HDP[1]-22+bb)}})};
// Beim Öffnen des Spiels am Feiertag einmal von selbst zeigen
let hdShown='';setInterval(()=>{const h=hdReady();if(!h||hdShown===h.id||D||scene!=='hof'||busy)return;hdShown=h.id;openD('hday')},3000);
setInterval(()=>{if(scene==='hof')labels()},60000);
// Ziele: Kalender der Feiertagsgeschenke
const _goals12=DLG.goals;DLG.goals=()=>{const h=_goals12(),y=hdToday().getFullYear();return h+`<h2 style="margin-top:12px">Feiertagsgeschenke</h2><p class="mut">Nur wer genau an dem Tag ins Spiel schaut, bekommt das Geschenk. Nachholen geht nicht.</p><div class="alist">${hdNext().map(({h:q,t})=>{const id=q.k+'-'+t.getFullYear(),now=hdNow(),today=now&&now.k===q.k,got=G.hd&&G.hd[id];return`<div class="arow"><img src="${accU(q.acc)}" alt="" style="width:40px;height:40px"><span><b>${esc(q.n)}</b> · <span class="r-${ACC[q.acc].r}">${RN[ACC[q.acc].r]}</span><br><span class="mut">${esc(ACC[q.acc].n)} · ${today?(got?'heute schon ausgepackt':'heute! Geschenk am Tor'):esc(hdFmt(t))}</span></span></div>`}).join('')}</div>`};
