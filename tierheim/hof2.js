/* ===================================================================================
   HOF WÄCHST: größerer Hof (hinteres Grundstück rechts), verwilderte Flächen ohne Schilder,
   neue Gehege kommen über kleine Geschichten. Reihenfolge je Spielstand zufällig,
   am Ende kann man alle haben.
   Zustand je Standort in G.h2: ord (Reihenfolge), cur {k,st,v}, done, c (geräumte Stellen),
   z (Zone der neuen Anlagen), b (neue Anlagen gebaut), nx (frühester Start der nächsten
   Geschichte), kr (Kraft pro Spieltag), od (Ernte-Tag), slow (neuer Spielstand).
   =================================================================================== */
const HW2=880;MAPS2.hof.w=HW2;
if(LOCF.indexOf('h2')<0)LOCF.push('h2');
const H2OLD=['cg','dr','rab','hed','owl','pond'],H2NEW=['hw','kl','ob','bg'];
const H2ZONE=[[494,38,174,90],[690,38,164,90],[494,166,174,76],[690,166,164,76]];
const H2ZW=['im hinteren Grundstück, oben am großen Weg','ganz hinten im Grundstück, oben am Weg','im hinteren Grundstück, unten an der Straße','ganz hinten an der Straße'];
const H2OW={cg:'links neben dem Haus',dr:'rechts neben dem Haus',rab:'unten links am Zaun',hed:'unten zwischen Weg und Sandkasten',owl:'unten rechts, nah an der Straße',pond:'rechts unten neben dem Weg'};
const H2N={cg:'Katzen-Freigehege',dr:'Hundeauslauf',rab:'Hasenstall',hed:'Igelgarten',owl:'Vogelvoliere',pond:'Teich',hw:'Große Hundewiese',kl:'Kleintieranlage',ob:'Obstwiese und Futterbeet',bg:'Kennenlernwiese'};
const H2LV={cg:1,dr:1,rab:2,hed:3,owl:4,pond:3,hw:3,kl:2,ob:2,bg:3};
const H2K={cg:150,dr:150,rab:120,hed:200,owl:320,pond:250,hw:450,kl:380,ob:300,bg:350};
const H2FX={hw:'Hunde, die draußen sind, toben jetzt auf der großen Wiese und gewinnen dort schneller Vertrauen.',kl:'An schönen Tagen sind Meerschweinchen und Schildkröten draußen in der Anlage.',ob:'Jeden Morgen erntest du 3 Futter aus Beet und Obstwiese.',bg:'Eine Familie mehr kann gleichzeitig warten, und Familien kommen etwas öfter.'};
const L2=(hair,skin,shirt,pants,o)=>Object.assign({hair,skin,shirt,pants},o||{});
/* Geschichten: je Anlage zwei Fassungen. {O} = Ort, {K} = Kosten */
const H2S={
 cg:[{w:'Jannik',s:'Tischler aus dem Dorf',l:L2('#3a2a1c','#e8b890','#6e8a4a','#4a3a2a'),i:'Hallo! Ich bin Jannik, ich baue drüben im Dorf Möbel. Deine Katzen sitzen den ganzen Tag am Fenster und schauen sehnsüchtig nach draußen. Die Ecke {O} ist total zugewuchert. Räum sie frei, dann baue ich dir ein Freigehege mit Netz, Kletterbrett und Katzenhaus.',b:'Sauber! Für Holz und Netz brauche ich {K} Taler, die Arbeit schenke ich dir.',d:'Fertig. Schau mal, die erste Katze testet schon das Kletterbrett.'},
  {w:'Frau Okafor',s:'Katzenfreundin',l:L2('#1e140e','#8a5a3a','#c8462c','#3a3a50',{long:1}),i:'Meine alte Mimi war früher eine Streunerin. Ruhig geworden ist sie erst, als sie draußen in einem sicheren Gehege sitzen konnte. Die Fläche {O} wäre perfekt dafür, wenn man das Gestrüpp wegbekommt. Hilfst du mir?',b:'Wunderbar, alles frei. Mein Neffe baut Gehege. Für das Material reichen {K} Taler.',d:'Jetzt können deine Katzen Sonne tanken, ohne dass ihnen etwas passiert. Mimi wäre stolz.'}],
 dr:[{w:'Mona',s:'Trainerin der Hundeschule Pfotenglück',l:L2('#c8742c','#f0c8a0','#4f7fc0','#2a2a34',{long:1}),i:'Hunde brauchen Auslauf, sonst kauen sie dir die Türen an. {O} ist Platz, aber da wächst ja alles wild. Mach die Fläche frei, dann stellen wir einen Zaun und ein paar Hürden auf.',b:'Sehr gut. Zaun, Hürden, Tunnel und Reifen kosten zusammen {K} Taler.',d:'Da flitzt der Erste schon durch den Tunnel. Komm mal zum Training vorbei!'},
  {w:'Herr Brandt',s:'Rentner mit Dackel',l:L2('#d9d9d9','#f0c8a0','#8a6a48','#4a4a58'),i:'Ich gehe jeden Morgen mit meinem Dackel Fritz hier vorbei. Deine Hunde tun mir leid, die sitzen nur drinnen. {O} könnte man einen Auslauf machen, wenn das Unkraut weg ist. Ich helfe beim Zaun.',b:'Alles frei, prima. Für Zaunpfähle und Hürden brauchen wir {K} Taler.',d:'Fritz ist ganz neidisch. Schön, wie die Hunde jetzt rennen können.'}],
 rab:[{w:'Lotte',s:'Kind aus dem Dorf',l:L2('#e8b13a','#f4d2b0','#e8939e','#4f7fc0',{kid:1,long:1}),i:'Wir ziehen in eine Wohnung ohne Garten, und meine Kaninchen Knopf und Puschel dürfen nicht mit. Mama sagt, du hast keinen Stall. Aber {O} wäre doch Platz, wenn man das Gestrüpp wegmacht?',b:'Alles frei! Opa sagt, der Stall kostet {K} Taler. Er baut ihn heute noch.',d:'Der Stall ist so schön. Darf ich Knopf und Puschel manchmal besuchen?'},
  {w:'Bauer Hinrichs',s:'vom Hof am Dorfrand',l:L2('#6a4a2a','#e8b890','#4a6a3a','#3a3a40'),i:'Bei mir auf dem Feld hoppeln seit dem Frühjahr ausgesetzte Kaninchen herum. Die überleben den Winter nicht. {O} ist bei dir noch Platz, aber verwildert. Räum das frei, dann bringe ich Bretter.',b:'Gute Arbeit. Dach und Drahtgitter kosten {K} Taler.',d:'Der Stall steht. Die ersten Kaninchen bringe ich dir in den nächsten Tagen vorbei.'}],
 hed:[{w:'Frau Demir',s:'kümmert sich um Igel',l:L2('#2a1d15','#d8a878','#8a5a9a','#3a3a50',{long:1}),i:'Im Herbst finden die Leute ständig zu kleine Igel, die den Winter nicht schaffen. Meine Igelstation platzt aus allen Nähten. {O} hättest du ruhige Fläche. Räumst du sie frei?',b:'Sehr gut. Igelhäuser, Laub und ein Zaun kosten {K} Taler.',d:'Perfekt. Laub, Verstecke, Ruhe. Die Igel werden es lieben.'},
  {w:'Paul',s:'Junge aus der Nachbarschaft',l:L2('#5a3a22','#f0c8a0','#3d8445','#3a3a50',{kid:1}),i:'Ich hab im Laubhaufen einen Igel gefunden, der ist ganz dünn. Mein Papa sagt, wir können ihn nicht behalten. Kannst du einen Igelgarten bauen? {O} ist doch Platz, nur voll Gestrüpp.',b:'Wow, alles frei. Papa hilft beim Bauen. Das Material kostet {K} Taler.',d:'Der kleine Igel hat jetzt ein Haus. Ich komme ihn besuchen!'}],
 owl:[{w:'Herr Voss',s:'Vogelkundler',l:L2('#8a8a8a','#f0c8a0','#5a6a4a','#4a3a2a'),i:'Jedes Jahr finde ich verletzte Eulen und Käuze an der Landstraße. Sie brauchen eine hohe Voliere, um wieder fliegen zu lernen. {O} wäre Platz, aber erst muss das Dickicht weg.',b:'Ausgezeichnet. Holz und Netz für die Voliere kosten {K} Taler.',d:'Eine schöne Voliere. Hier lernen sie wieder fliegen.'},
  {w:'Ida',s:'Tochter der Försterin',l:L2('#c8742c','#f4d2b0','#6e8a4a','#4a3a2a',{kid:1,long:1}),i:'Mama hat einen jungen Kauz gefunden, der aus dem Nest gefallen ist. Er braucht eine Voliere. {O} ist bei dir noch Platz, oder? Da wächst nur alles wild.',b:'Toll! Mama sagt, die Voliere kostet {K} Taler. Sie baut sie mit dir.',d:'Der Kauz hat schon geblinzelt. Ich glaube, er mag es.'}],
 pond:[{w:'Kalle',s:'Angler vom Dorfteich',l:L2('#3a2a1c','#e8b890','#4a6a8a','#3a3a40'),i:'Ich hab aus einem verlassenen Gartenteich Goldfische gerettet, die sitzen jetzt in meiner Badewanne. {O} hättest du Platz für einen Teich, wenn das Gestrüpp weg ist.',b:'Alles frei. Folie, Steine und Pflanzen kosten {K} Taler. Graben tun wir zusammen.',d:'Da schwimmen sie. Meine Badewanne gehört wieder mir.'},
  {w:'Frau Nguyen',s:'Nachbarin',l:L2('#1e140e','#f0c8a0','#2e6c34','#3a3a50',{long:1}),i:'Der Teich in unserem alten Garten wird zugeschüttet. Die Seerosen und zwei Goldfische will ich retten. {O} wäre schön für einen kleinen Teich. Machst du den Platz frei?',b:'Sehr schön. Für Folie und Steine brauchen wir {K} Taler.',d:'Die Seerosen blühen schon fast. Danke, dass sie ein neues Zuhause haben.'}],
 hw:[{w:'Bea',s:'Hundesportlerin',l:L2('#1e140e','#e8b890','#c8462c','#2a2a34',{long:1}),i:'Der kleine Auslauf ist nett, aber für junge Hunde viel zu eng. Hinten auf deinem Grundstück, {O}, ist doch so viel Platz. Mach das frei, dann bauen wir eine richtige Hundewiese mit Parcours und Planschbecken.',b:'Riesig! Zaun, Rasen, Parcours und Becken kosten {K} Taler.',d:'Schau, wie sie rennen. So sehen glückliche Hunde aus.'},
  {w:'Herr Albrecht',s:'Landschaftsgärtner',l:L2('#6a4a2a','#d8a878','#4a6a3a','#5a4a3a'),i:'Ich habe Rollrasen übrig und zwei freie Tage. {O} wäre Platz für eine große Hundewiese. Aber so verwildert kann ich da nichts machen. Räumst du vor?',b:'Prima vorbereitet. Rasen, Zaun und Spielgeräte: {K} Taler.',d:'Der Rasen wächst schon an. Die Hunde finden ihn jetzt schon toll.'}],
 kl:[{w:'Frau Petrowa',s:'Biologielehrerin',l:L2('#c8a050','#f0c8a0','#8a5a9a','#3a3a50',{long:1}),i:'Meerschweinchen und Schildkröten brauchen Sonne, frisches Gras und Verstecke, nicht nur ein Zimmer. {O} könntest du eine Anlage bauen. Erst muss aber das Gestrüpp weg.',b:'Sehr gut. Mauer, Schutzhaus und Wärmelampe kosten {K} Taler.',d:'Eine richtige Kleintieranlage. Meine Klasse will unbedingt einen Ausflug hierher machen.'},
  {w:'Opa Heinz',s:'mit Schildkröte Kuno',l:L2('#f4f4f4','#f0c8a0','#8a6a48','#4a4a58'),i:'Mein Kuno ist über 60 Jahre alt, älter als mein Auto. Im Sommer will er draußen sein, in Sonne und Gras. {O} wäre Platz für eine Anlage, wenn du das Dickicht wegbekommst.',b:'Prima. Steine, Schutzhaus und Wärmelampe: {K} Taler.',d:'Kuno würde hier sofort einziehen. Vielleicht schenke ich ihn dir, wenn ich mal nicht mehr kann.'}],
 ob:[{w:'Anni',s:'Gärtnerin',l:L2('#c8742c','#f0c8a0','#6e8a4a','#5a4a3a',{long:1}),i:'Warum kaufst du Möhren und Äpfel, wenn du sie selbst anbauen kannst? {O} ist guter Boden, nur völlig zugewuchert. Räum frei, dann pflanzen wir Apfelbäume und Beete.',b:'Schöner Boden. Bäume, Saatgut und Beetkästen kosten {K} Taler.',d:'Bald gibt es jeden Morgen frisches Futter für deine Tiere.'},
  {w:'Sanne',s:'Erzieherin aus der Kita',l:L2('#5a3a22','#e8b890','#e8b13a','#3a3a50',{long:1}),i:'Unsere Kita-Kinder wollen unbedingt Beete pflegen und dabei Tiere sehen. {O} wäre ideal für eine Obstwiese mit Gemüsebeet. Machst du die Fläche frei?',b:'Die Kinder werden jubeln. Bäume und Beete kosten {K} Taler.',d:'Die Kinder haben schon Namen für die Apfelbäume. Einer heißt Keks.'}],
 bg:[{w:'Familie Kaya',s:'hat bei dir einen Hund gefunden',l:L2('#1e140e','#d8a878','#4f7fc0','#3a3a50'),i:'Wir haben damals lange am Tor gewartet, und der arme Hund hatte Angst vor uns. Gäbe es einen ruhigen Platz zum Kennenlernen, wäre das leichter. {O} wäre schön dafür, aber verwildert.',b:'Perfekt. Bänke, Pergola und Rosen kosten {K} Taler.',d:'Jetzt können Familien und Tiere sich in Ruhe kennenlernen. Das hätte uns damals geholfen.'},
  {w:'Pfarrerin Ruth',s:'aus der Dorfkirche',l:L2('#8a8a8a','#f0c8a0','#3a3a50','#2a2a34',{long:1}),i:'Im Gemeindegarten stehen alte Bänke und eine Pergola, die niemand braucht. Bei dir wären sie gut aufgehoben: ein Platz, wo Familien deine Tiere kennenlernen. {O} ginge das, wenn das Gestrüpp weg ist.',b:'Wunderbar. Transport, Rosen und neue Farbe kosten {K} Taler.',d:'Ein Ort zum Ankommen. Möge hier manche Freundschaft beginnen.'}]};

/* ---------- Zustand ---------- */
function h2(){if(!G.h2){const ord=H2OLD.concat(H2NEW);for(let i=ord.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]]}
 const B=G.built||{};G.h2={ord,cur:null,done:{},c:{},z:{},b:{},nx:Date.now()+90000,kr:{d:-1,n:0},od:-1,slow:!B.cg&&!B.dr&&!B.rab&&(G.ans||0)<2?1:0};H2OLD.forEach(k=>{if(B[k])G.h2.done[k]=1})}return G.h2}
const h2B=k=>H2OLD.includes(k)?!!(G.built&&G.built[k]):!!(G.h2&&G.h2.b&&G.h2.b[k]);
function h2Rect(k){if(H2OLD.includes(k))return PLOT[k];const z=(G.h2&&G.h2.z||{})[k];return z==null?null:H2ZONE[z]}
function h2Where(k){if(H2OLD.includes(k))return H2OW[k];const z=(G.h2.z||{})[k];return z==null?'':H2ZW[z]}
function h2Area(){['hw','kl','ob','bg'].forEach(k=>{const R=h2Rect(k);if(R)AREA[k]=[R[0]+12,R[1]+16,R[0]+R[2]-12,R[1]+R[3]-10]})}
const h2Se=()=>{const s=season();return G.loc==='strand'&&s==='wi'?'he':s};

/* ---------- Wildnis: Stellen zum Freiräumen ---------- */
const H2DB={};
const h2DK=k=>H2NEW.includes(k)?(h2().z[k]==null?null:'z'+h2().z[k]):k;
function h2Debris(k){const R=k[0]==='z'&&k.length===2?H2ZONE[+k[1]]:h2Rect(k);if(!R)return[];const key=k+R.join(',');if(H2DB[key])return H2DB[key];
 let s=0;for(const ch of key)s=(s*31+ch.charCodeAt(0))|0;const r=rng(Math.abs(s)+7),L=[];
 const n=Math.max(4,Math.min(9,Math.round(R[2]*R[3]/1500))),east=k[0]==='z';
 const T=east?['dorn','dorn','stein','stumpf','gras','holz','reifen','fass','gras']:['dorn','gras','stein','stumpf','holz','gras'];
 let g=0;while(L.length<n&&g++<400){const x=R[0]+10+r()*(R[2]-20)|0,y=R[1]+16+r()*(R[3]-22)|0;if(L.some(q=>Math.hypot(q.x-x,q.y-y)<20))continue;L.push({x,y,t:T[Math.floor(r()*T.length)]})}
 return H2DB[key]=L}
function h2Left(k){const dk=h2DK(k);if(!dk)return[];const c=(h2().c[dk]||[]);return h2Debris(dk).filter((d,i)=>!c.includes(i))}

/* Sprites der Stellen (je Jahreszeit) */
const H2SP={};
function h2Spr(t,S){const k=t+S;if(H2SP[k])return H2SP[k];const wi=S==='wi',he=S==='he';let c;
 if(t==='dorn'){c=cv(22,16);const x=c.getContext('2d');E(x,'rgba(0,0,0,.2)',11,14,10,2.5);
  const P=wi?['#5a4a3a','#6e5a44','#7a6650']:he?['#4a3a1c','#7a5a24','#9a7a34']:['#1e3a1c','#2e5a28','#4a7a34'];
  [[7,9,7,5],[14,8,7,6],[11,6,6,4]].forEach(([a,b,rx,ry])=>E(x,P[0],a,b,rx+1,ry+1));[[7,9,7,5],[14,8,7,6],[11,6,6,4]].forEach(([a,b,rx,ry])=>E(x,P[1],a,b,rx,ry));
  [[6,6],[13,5],[10,4],[16,7]].forEach(([a,b])=>E(x,P[2],a,b,2.5,1.6));
  St(x,'#5a3a20',1,[2,12,6,6,9,3]);St(x,'#5a3a20',1,[20,12,17,6,19,2]);[[4,8],[8,4],[18,5],[19,9]].forEach(([a,b])=>dot(x,'#8a6a48',a,b));
  if(!wi)[[5,9],[9,10],[15,10],[17,8],[12,8]].forEach(([a,b],i)=>dot(x,he?'#3a1a3a':i%2?'#7a1a2a':'#2a1a2a',a,b,2,2));else{Rr(x,'#f4f8fc',3,3,16,2);dot(x,'#f4f8fc',6,2,6,1)}}
 else if(t==='stein'){c=cv(16,12);const x=c.getContext('2d');E(x,'rgba(0,0,0,.22)',8,10,8,2.2);E(x,'#5a5e66',8,7,7,4.6);E(x,'#8a8e96',7,6,6,3.8);E(x,'#a8acb4',6,4.6,3.6,2);dot(x,'#c8ccd4',5,3,2,1);E(x,'#6a6e76',12,8,3,2.4);
  if(!wi){dot(x,'#5a8a34',3,8,2,1);dot(x,'#4a7a2c',11,5,2,1)}else{E(x,'#f4f8fc',7,3.4,5,1.6)}}
 else if(t==='stumpf'){c=cv(16,14);const x=c.getContext('2d');E(x,'rgba(0,0,0,.22)',8,12,8,2.2);Pg(x,'#5a3a20',[1,12,3,8,3,4,13,4,13,8,15,12]);Rr(x,'#6b4428',3,4,10,8);Rr(x,'#8a5a34',3,4,2,8);Rr(x,'#4e2e18',11,4,2,8);E(x,'#c8a070',8,4,5,2.2);E(x,'#a8804a',8,4,3,1.3);dot(x,'#8a6438',8,4);
  if(wi)E(x,'#f4f8fc',8,3.4,5,1.6);else{dot(x,'#5a8a34',2,11,2,1);dot(x,'#e8d8a8',12,9,1,1)}}
 else if(t==='gras'){c=cv(16,16);const x=c.getContext('2d');E(x,'rgba(0,0,0,.15)',8,14,7,2);const C=wi?['#a8946a','#c8b48a']:he?['#a88a3a','#c8aa54']:['#4a7a2c','#7aa844'];
  for(let i=0;i<14;i++){const a=2+i,h=6+((i*7)%6);St(x,C[i%2],1,[a,14,a+((i%3)-1)*2,14-h])}if(!wi&&!he){dot(x,'#d8d070',4,4,1,2);dot(x,'#d8d070',11,3,1,2)}if(wi)Rr(x,'#f4f8fc',3,6,10,1)}
 else if(t==='holz'){c=cv(22,11);const x=c.getContext('2d');E(x,'rgba(0,0,0,.2)',11,9,11,2.2);[[1,5,19,'#7a6a58'],[3,2,17,'#8a7a66'],[0,7,20,'#6a5a48']].forEach(([a,b,w,col])=>{Rr(x,col,a,b,w,3);Rr(x,shade(col,1.2),a,b,w,1);dot(x,'#3a3030',a+3,b+1);dot(x,'#3a3030',a+w-4,b+1)});if(!wi){dot(x,'#4a7a2c',2,9,3,1);dot(x,'#4a7a2c',16,9,2,1)}else Rr(x,'#f4f8fc',3,2,17,1)}
 else if(t==='reifen'){c=cv(16,10);const x=c.getContext('2d');E(x,'rgba(0,0,0,.2)',8,8,8,2);E(x,'#1e1e22',8,5,7,4);E(x,'#34343a',8,4.4,6,3.2);x.globalCompositeOperation='destination-out';E(x,'#000',8,5,3,1.6);x.globalCompositeOperation='source-over';dot(x,'#4a4a52',4,3,3,1);if(!wi)dot(x,'#4a7a2c',7,5,2,1);else dot(x,'#f4f8fc',5,1,6,1)}
 else{c=cv(12,15);const x=c.getContext('2d');E(x,'rgba(0,0,0,.2)',6,13,6,2);Rr(x,'#8a4a24',2,2,8,11);Rr(x,'#a85a2a',3,2,2,11);Rr(x,'#5a2e14',2,4,8,1);Rr(x,'#5a2e14',2,10,8,1);E(x,'#6a3a1c',6,2,4,1.4);dot(x,'#c87a3a',7,6);dot(x,'#4a2a14',4,8);if(wi)E(x,'#f4f8fc',6,1.6,4,1.2)}
 return H2SP[k]=c}

/* Verwilderter Boden (ins Hintergrundbild) */
function h2Wild(x,R,S,seed){const[X,Y,W,Hh]=R,wi=S==='wi',he=S==='he';
 const P=wi?[[234,239,245],[224,230,238],[212,208,198]]:he?[[160,158,78],[146,144,68],[176,168,88]]:S==='fr'?[[112,170,70],[100,156,62],[128,182,80]]:[[106,164,62],[94,150,54],[122,176,72]];
 const inn=(a,b)=>{const e=Math.min(a-X,X+W-a,b-Y,Y+Hh-b),n=hdNoise(a/14,b/10,seed)*.7+hdNoise(a/5,b/5,seed+9)*.3;return e+(n-.5)*34};
 hdPut(x,X-10,Y-10,W+20,Hh+20,(a,b)=>{const v=inn(a,b);if(v<2)return null;const f=Math.min(1,(v-2)/10);if(f<.7&&hdH(a,b,seed+2)>f+.15)return null;const n=hdNoise(a/4,b/3,seed+3),h=hdH(a,b,seed);return h>.96?P[2]:n>.64?P[2]:n<.34?P[1]:P[0]});
 const r=rng(seed*13+1),B=wi?['#8a7a5a','#b8a888','#d8ccb0']:he?['#7a6a28','#a88a3a','#d0b45c']:['#3e7428','#5e9a38','#94cc58'];
 const tuft=(a,b,n,h)=>{for(let i=0;i<n;i++){const dx=i-(n>>1),hh=h-Math.abs(dx)+(r()*2|0);St(x,i%3===0?B[0]:B[1],1,[a+dx,b,a+dx+(dx>0?1:dx<0?-1:0),b-hh]);dot(x,B[2],a+dx+(dx>0?1:dx<0?-1:0),b-hh)}if(!wi&&r()<.25)dot(x,he?'#e8d08a':'#e8e0a0',a,b-h-1,1,2)};
 for(let i=0;i<W*Hh/60;i++){const a=X+r()*W|0,b=Y+r()*Hh|0;if(inn(a,b)<8)continue;tuft(a,b,3+(r()*4|0),3+(r()*4|0))}
 if(!wi)for(let i=0;i<W*Hh/320;i++){const a=X+6+r()*(W-12)|0,b=Y+8+r()*(Hh-12)|0;if(inn(a,b)<8)continue;const c=pick(he?['#c8743c','#e8c45a']:['#f4f0e9','#e8d84a','#c9a6d8','#e8939e','#7aa8e0']);dot(x,'#3e7428',a,b+1,1,2);dot(x,c,a,b,1,1)}
 else for(let i=0;i<W*Hh/140;i++){const a=X+r()*W|0,b=Y+r()*Hh|0;if(inn(a,b)<6)continue;dot(x,'#f8fbfd',a,b,2,1)}}
/* ---------- Neue Anlagen zeichnen ---------- */
function h2Fence(x,X,Y,W,Hh,S,gate,col){const c=col||'#f4f0e9',d=shade(c,.78),wi=S==='wi';Rr(x,'rgba(20,36,16,.2)',X+2,Y+Hh+1,W,2);
 const gx=X+W/2-9|0,rail=(y)=>{Rr(x,d,X,y+1,W,1);Rr(x,c,X,y,W,1)};
 // hinten und Seiten
 const by=gate==='t'?Y+Hh-8:Y;rail(by+2);rail(by+6);for(let a=X;a<=X+W;a+=10){Rr(x,d,a,by-3,3,12);Rr(x,c,a,by-4,2,12)}
 for(const a of[X,X+W]){Rr(x,d,a,Y,2,Hh);Rr(x,c,a,Y,1,Hh);for(let b=Y;b<Y+Hh;b+=10)Rr(x,c,a-1,b,3,2)}
 // vorne mit Tor
 const fy=gate==='t'?Y:Y+Hh-8;if(gate!=='t'){for(let a=X;a<=X+W;a+=5){if(a>gx-2&&a<gx+20)continue;Rr(x,d,a,fy-3,3,11);Rr(x,c,a,fy-4,2,11);dot(x,c,a,fy-5,2,1)}Rr(x,d,X,fy+1,gx-X,1);Rr(x,c,X,fy,gx-X,1);Rr(x,d,gx+18,fy+1,X+W-gx-18,1);Rr(x,c,gx+18,fy,X+W-gx-18,1);Rr(x,d,X,fy+5,gx-X,1);Rr(x,d,gx+18,fy+5,X+W-gx-18,1)}
 Rr(x,'#5a3a20',gx-2,fy-6,3,14);Rr(x,'#5a3a20',gx+18,fy-6,3,14);Rr(x,'#8a5a34',gx+1,fy-2,16,2);Rr(x,'#8a5a34',gx+1,fy+3,16,2);St(x,'#8a5a34',1,[gx+2,fy+4,gx+16,fy-1]);
 if(wi){Rr(x,'#f4f8fc',X,by+1,W,1);Rr(x,'#f4f8fc',X,fy-1,W,1)}}
function h2Board(x,X,Y,t){const w=t.length*4+6;Rr(x,'#3a2414',X,Y,w+2,10);Rr(x,'#8a5a34',X+1,Y+1,w,8);Rr(x,'#a8693a',X+1,Y+1,w,1);ptxt(x,t,X+4,Y+2,'#fbefd2');Rr(x,'#3a2414',X+3,Y+10,2,5);Rr(x,'#3a2414',X+w-3,Y+10,2,5)}
function h2Lawn(x,X,Y,W,Hh,S,seed,stripe){const P=S==='wi'?[[240,244,248],[228,234,242]]:S==='he'?[[156,164,74],[142,150,64]]:[[112,180,62],[98,164,54]];
 hdPut(x,X,Y,W,Hh,(a,b)=>{const st=stripe?(Math.floor((a-X)/12)%2):0,n=hdNoise(a/4,b/4,seed);const c=P[st];const f=n>.72?1.08:n<.28?.93:1;return[c[0]*f|0,c[1]*f|0,c[2]*f|0]})}
function h2Draw(x,k,R,S){const[X,Y,W,Hh]=R,r=rng(k.length*97+X),wi=S==='wi',top=Y>150;const gate=top?'t':'b';
 if(k==='hw'){h2Lawn(x,X+1,Y+1,W-2,Hh-2,S,41,1);
  // Pfad aus Rindenmulch im Kreis
  x.strokeStyle=wi?'#d8d0c8':'#a8804a';x.lineWidth=5;x.beginPath();x.ellipse(X+W/2,Y+Hh/2+3,W/2-20,Hh/2-16,0,0,7);x.stroke();x.strokeStyle=wi?'#e8e4de':'#c8a06a';x.lineWidth=1;x.beginPath();x.ellipse(X+W/2,Y+Hh/2+2,W/2-20,Hh/2-16,0,0,7);x.stroke();
  // Hürden
  for(let i=0;i<3;i++){const a=X+26+i*22,b=Y+26+(i%2)*4;Rr(x,'#f4f0e9',a,b,2,10);Rr(x,'#f4f0e9',a+12,b,2,10);Rr(x,'#c8462c',a,b+3,14,2);Rr(x,'#f4f0e9',a+4,b+3,3,2);Rr(x,'#c8462c',a,b+7,14,1);E(x,'rgba(0,0,0,.18)',a+7,b+11,8,1.5)}
  // Slalom
  for(let i=0;i<6;i++){const a=X+W-70+i*9,b=Y+Hh-30;Rr(x,i%2?'#e8b13a':'#4f7fc0',a,b-10,2,11);dot(x,'#2a2a30',a,b,2,1);E(x,'rgba(0,0,0,.16)',a+2,b+1,3,1)}
  // A-Wand
  {const a=X+W-64,b=Y+30;Pg(x,'#5a3a20',[a,b+14,a+14,b,a+28,b+14]);Pg(x,'#e8b13a',[a+2,b+13,a+14,b+2,a+14,b+13]);Pg(x,'#4f7fc0',[a+14,b+2,a+26,b+13,a+14,b+13]);for(let i=3;i<13;i+=3){dot(x,'#8a5a34',a+14-i,b+13-i+1,2,1);dot(x,'#8a5a34',a+13+i,b+13-i+1,2,1)}E(x,'rgba(0,0,0,.18)',a+15,b+15,14,2)}
  // Tunnel
  {const a=X+24,b=Y+Hh-22;E(x,'rgba(0,0,0,.18)',a+14,b+6,16,3);Rr(x,'#3a7ac0',a,b-6,28,11);for(let i=a+2;i<a+28;i+=4)Rr(x,'#5a9ad8',i,b-6,1,11);E(x,'#1e3a60',a+1,b-1,3,5);E(x,'#2a5a90',a+27,b-1,3,5)}
  // Planschbecken
  {const a=X+W/2+2,b=Y+Hh/2+4;E(x,'rgba(0,0,0,.15)',a+1,b+3,15,6);E(x,'#e8e4de',a,b,14,7);E(x,wi?'#cfe6f2':'#5ab0e0',a,b,12,5.5);if(!wi){dot(x,'#a8e0f8',a-6,b-3,5,1);dot(x,'#a8e0f8',a+2,b+1,4,1)}}
  // Hundehütte
  {const a=X+W-34,b=Y+Hh-34;E(x,'rgba(0,0,0,.2)',a+12,b+18,14,3);Rr(x,'#8a5a34',a,b+4,24,14);for(let i=b+6;i<b+18;i+=3)Rr(x,'#6e4022',a,i,24,1);Pg(x,'#a8362a',[a-3,b+5,a+12,b-6,a+27,b+5]);Pg(x,'#c8462c',[a-1,b+4,a+12,b-4,a+12,b+4]);Rr(x,'#2a1a10',a+8,b+9,8,9);E(x,'#2a1a10',a+12,b+9,4,3);if(wi)Pg(x,'#f4f8fc',[a-2,b+4,a+12,b-5,a+26,b+4,a+12,b-2])}
  gTree(x,X+14,Y+30,.8,S,r);x.drawImage(prop('bowlW'),X+W/2-24,Y+Hh-18)}
 else if(k==='kl'){h2Lawn(x,X+1,Y+1,W-2,Hh-2,S,52,0);
  // Sandfläche, Teichlein, Kleeinseln
  hdPut(x,X+10,Y+Hh-30,50,22,(a,b)=>{const d=((a-X-35)/25)**2+((b-Y-Hh+19)/11)**2+hdNoise(a/4,b/4,9)*.5;return d<1.2?(hdH(a,b,4)>.8?[220,196,140]:[232,210,156]):null});
  {const a=X+W-44,b=Y+30;E(x,'#7a8a6a',a,b,18,9);E(x,wi?'#cfe6f2':'#4f9fd1',a,b,16,7.5);E(x,wi?'#b5d6e8':'#3f86bc',a+2,b+1,10,4);if(!wi){E(x,'#5f9a3a',a-6,b+2,3,1.6);dot(x,'#a8e0f8',a-8,b-3,5,1)}for(let i=0;i<10;i++){const g=i/10*6.28;dot(x,'#8b8f99',Math.round(a+Math.cos(g)*18)-1,Math.round(b+Math.sin(g)*9)-1,3,2)}}
  // Schutzhaus mit Wärmelampe
  {const a=X+14,b=Y+20;E(x,'rgba(0,0,0,.2)',a+16,b+22,17,3);Rr(x,'#c8a070',a,b+6,32,16);for(let i=a+2;i<a+32;i+=5)Rr(x,'#a8804a',i,b+6,1,16);Pg(x,'#6a5a4a',[a-3,b+7,a+16,b-5,a+35,b+7]);Pg(x,'#8a7a6a',[a-1,b+6,a+16,b-3,a+16,b+6]);Rr(x,'#3a2414',a+12,b+12,9,10);E(x,'#3a2414',a+16,b+12,4,3);Rr(x,'#f2c94c',a+4,b+10,5,4);Rr(x,'#e8861a',a+5,b+11,3,2);if(wi)Pg(x,'#f4f8fc',[a-2,b+6,a+16,b-4,a+34,b+6,a+16,b-1])}
  // Holztunnel, Heuraufe, Steinmauer
  {const a=X+W/2-6,b=Y+Hh/2;E(x,'rgba(0,0,0,.18)',a+8,b+5,10,2);Rr(x,'#8a5a34',a,b-3,16,8);E(x,'#c8a070',a,b+1,2,4);E(x,'#3a2414',a,b+1,1.4,2.6);E(x,'#c8a070',a+16,b+1,2,4)}
  hayD(x,X+W-30,Y+Hh-26,16);
  if(!wi)for(let i=0;i<8;i++){const a=X+20+r()*(W-40)|0,b=Y+20+r()*(Hh-30)|0;E(x,'#4a8c2e',a,b,3,2);dot(x,'#f4f0e9',a,b-1)}
  // niedrige Steinmauer statt Zaun (Kleintiere kommen nicht drüber)
  const wall=(a,b,w,h)=>{Rr(x,'#6a6a70',a,b,w,h);for(let i=a;i<a+w;i+=6)for(let j=b;j<b+h;j+=3)Rr(x,((i+j)/3|0)%2?'#a8a8ae':'#98989e',i+((j-b)/3%2?3:0),j,5,2);Rr(x,'#c8c8cc',a,b,w,1);if(wi)Rr(x,'#f4f8fc',a,b-1,w,2)};
  const gx=X+W/2-9|0;wall(X,Y,W,5);wall(X,Y,4,Hh);wall(X+W-4,Y,4,Hh);const fy=top?Y:Y+Hh-5;wall(X,fy,gx-X,5);wall(gx+18,fy,X+W-gx-18,5);Rr(x,'#8a5a34',gx+1,fy+1,16,3);Rr(x,'#5a3a20',gx,fy-2,2,8);Rr(x,'#5a3a20',gx+17,fy-2,2,8);Rr(x,'rgba(20,36,16,.2)',X+2,Y+Hh,W,2);
  h2Board(x,gx+24,top?Y-12:Y+Hh-18,'KLEINTIERE');return}
 else if(k==='ob'){hdPut(x,X+1,Y+1,W-2,Hh-2,(a,b)=>{const n=hdNoise(a/5,b/5,61);return S==='wi'?[236,240,246]:S==='he'?(n>.6?[168,164,80]:[150,150,70]):(n>.6?[120,176,66]:[104,160,56])});
  // Beete
  const bw=Math.min(54,W/2-20);for(let i=0;i<3;i++){const a=X+12,b=Y+14+i*((Hh-24)/3)|0;Rr(x,'#5a3a20',a-1,b-1,bw+2,10);Rr(x,wi?'#d8d0c8':'#6a4430',a,b,bw,8);for(let j=a+3;j<a+bw-2;j+=5){if(wi){dot(x,'#f4f8fc',j,b+2,3,2);continue}if(i===0){St(x,'#5a9a3a',1,[j,b+5,j-1,b+1]);St(x,'#5a9a3a',1,[j+1,b+5,j+2,b+1]);dot(x,'#e8861a',j,b+6,2,1)}else if(i===1){E(x,S==='he'?'#8aa844':'#7ac048',j+1,b+4,2.4,2);dot(x,'#a8e070',j,b+3)}else{E(x,'#4a8a3a',j+1,b+4,2,2);dot(x,S==='so'?'#c8462c':'#e8b13a',j+1,b+3)}}}
  // Obstbäume
  const tx=X+bw+34;for(let i=0;i<3;i++){const a=tx+i*((W-bw-50)/3)|0,b=Y+(i%2?Hh-22:Hh/2+2)|0;gTree(x,a,b,.78,S,r);if(S==='so'||S==='he')for(let j=0;j<7;j++)dot(x,S==='he'?'#d8482c':'#e85a3a',a-9+r()*18|0,b-30+r()*12|0,2,2);if(S==='fr')for(let j=0;j<9;j++)dot(x,'#f8e4ee',a-10+r()*20|0,b-32+r()*14|0,2,1)}
  // Schuppen, Kompost, Vogelscheuche
  {const a=X+W-34,b=Y+10;E(x,'rgba(0,0,0,.2)',a+14,b+22,15,3);gPlank(x,a,b+6,28,16,'#7a5a3a',r);Pg(x,'#4a4a52',[a-3,b+7,a+14,b-3,a+31,b+7]);Rr(x,'#3a2414',a+10,b+11,8,11);dot(x,'#c8a070',a+16,b+16);if(wi)Pg(x,'#f4f8fc',[a-2,b+6,a+14,b-2,a+30,b+6,a+14,b])}
  {const a=X+bw+18,b=Y+Hh-16;Rr(x,'#5a3a20',a,b,14,10);for(let i=b+2;i<b+10;i+=3)Rr(x,'#7a5a3a',a,i,14,1);dot(x,wi?'#f4f8fc':'#4a6a2a',a+2,b-1,10,2)}
  {const a=X+bw+20,b=Y+20;Rr(x,'#6b4428',a,b,2,18);Rr(x,'#6b4428',a-6,b+6,14,2);Rr(x,'#c8462c',a-3,b+5,8,8);E(x,'#f0c8a0',a+1,b+2,3,3);Pg(x,'#c8a050',[a-4,b,a+1,b-5,a+6,b])}
  if(!wi)x.drawImage(prop('flowers'),X+W-58,Y+Hh-18)}
 else if(k==='bg'){h2Lawn(x,X+1,Y+1,W-2,Hh-2,S,73,0);
  // Kiesplatz in der Mitte
  gGravel(x,(a,b)=>((a-X-W/2)/(W/2-26))**2+((b-Y-Hh/2-2)/(Hh/2-14))**2<1,X+20,Y+10,W-40,Hh-16,S,r);
  // Pergola mit Rosen
  {const a=X+14,b=Y+14;for(const q of[a,a+30])for(const p of[b,b+24]){Rr(x,'#f4f0e9',q,p-10,3,16);Rr(x,'#c8c2b8',q+2,p-10,1,16)}for(let i=0;i<5;i++)Rr(x,'#f4f0e9',a-2+i*8,b-12,2,30);Rr(x,'#e8e2d8',a-3,b-12,38,2);Rr(x,'#e8e2d8',a-3,b+12,38,2);
   if(!wi)for(let i=0;i<30;i++){const q=a-2+r()*38|0,p=b-13+r()*28|0;dot(x,r()<.3?(S==='he'?'#c8743c':'#e85a7a'):'#3d8445',q,p,2,r()<.5?2:1)}}
  // Picknicktische
  const tb=(a,b)=>{E(x,'rgba(0,0,0,.18)',a+11,b+9,14,3);Rr(x,'#8a5a34',a,b,22,5);Rr(x,'#a8693a',a,b,22,1);Rr(x,'#6e4022',a-2,b+6,26,2);Rr(x,'#6e4022',a+3,b+5,2,5);Rr(x,'#6e4022',a+17,b+5,2,5);if(wi)Rr(x,'#f4f8fc',a,b-1,22,2)};
  tb(X+W/2-14,Y+Hh/2-4);tb(X+W-44,Y+Hh-24);
  // Spielkiste, Bank, Blumenkübel
  {const a=X+W-40,b=Y+18;Rr(x,'#4f7fc0',a,b,14,9);Rr(x,'#3a6aa8',a,b,14,2);dot(x,'#e8b13a',a+2,b-2,3,3);E(x,'#c8462c',a+11,b-1,2.5,2.5)}
  gBench(x,X+20,Y+Hh-8,26,wi);
  for(const a of[X+W/2-34,X+W/2+26]){Rr(x,'#a8693a',a,Y+Hh-16,9,7);Rr(x,'#8a5a34',a,Y+Hh-16,9,2);if(!wi){E(x,'#3d8445',a+4,Y+Hh-18,5,3);dot(x,'#e85a7a',a+2,Y+Hh-20,2,2);dot(x,'#f2c94c',a+5,Y+Hh-21,2,2)}}}
 h2Fence(x,X,Y,W,Hh,S,gate,k==='ob'?'#c8a070':k==='bg'?'#f4f0e9':'#f4f0e9');
 h2Board(x,X+W/2+12,gate==='t'?Y-14:Y+Hh-16,{hw:'HUNDEWIESE',ob:'OBSTWIESE',bg:'KENNENLERNEN'}[k]||'')}

/* ---------- Hintergrund: Hof nach rechts erweitert ---------- */
function h2GP(S){return{fr:['#80bc56','#6caa48','#5e9a40','#9ad470'],so:GDAY,he:['#9aa64e','#86903f','#6f7a34','#b0b45e'],wi:['#eef3f8','#dde6ef','#cdd8e4','#ffffff']}[S]}
function h2East(x){const S=h2Se(),r=rng(23),GP=h2GP(S),TR={fr:'treeSp',so:'tree',he:'treeA',wi:'treeW'}[S],op=typeof NOPEN==='function'&&NOPEN();h2();h2Area();
 if(S==='fr'||S==='so')flowersRnd(x,r,480,40,HW2-500,200,S==='fr'?22:12);if(S==='he')for(let i=0;i<360;i++)dot(x,pick(['#c8743c','#d9a040','#a8551e','#e8c45a']),470+r()*(HW2-480)|0,24+r()*226|0,2,1);
 // großer Weg bis nach hinten
 cobble(x,r,452,140,HW2-452-(op?0:26),10);Rr(x,'#8a7a62',452,139,HW2-452-(op?0:26),1);Rr(x,'#8a7a62',452,150,HW2-452-(op?0:26),1);
 if(S==='wi')for(let i=0;i<200;i++)dot(x,'#f4f8fc',452+r()*(HW2-470)|0,140+r()*10|0,3,2);
 // Flächen: verwildert oder gebaut (Wege zu gebauten Anlagen)
 const G2=h2();
 h2Wild(x,[488,34,HW2-510,100],S,41);h2Wild(x,[488,162,HW2-510,84],S,47);
 H2ZONE.forEach((R,i)=>{const k=H2NEW.find(q=>G2.z[q]===i);if(k&&h2B(k)){grassFill(x,R[0]-10,R[1]-10,R[2]+20,R[3]+20,r,GP);h2Draw(x,k,R,S)}});
H2NEW.forEach(k=>{const R=h2Rect(k);if(R&&h2B(k)){const gx=R[0]+R[2]/2-8|0,top=R[1]>150;gGravel(x,()=>true,gx,top?150:R[1]+R[3],16,top?R[1]-150:140-R[1]-R[3],S,r)}});

 // Bäume: oben, rechts, ein paar dazwischen
 for(let i=470;i<HW2+10;i+=22)x.drawImage(prop(TR),i,-28+(i%3)*2);
 for(let j=18;j<236;j+=30){if(op&&j+12>92&&j+12<160)continue;x.drawImage(prop(TR),HW2-18,j+12)}
 [[672,70],[672,196],[478,206]].forEach(([a,b])=>x.drawImage(prop({fr:'bush',so:'bush',he:'bushA',wi:'bushW'}[S]),a,b));
 // Gehweg, Straße, Zaun: aus dem vorderen Teil übernehmen (gleiche Pflaster- und Zaunoptik)
 for(let X0=480;X0<HW2;X0+=140)x.drawImage(x.canvas,262,252,140,68,X0,252,140,68);
 x.drawImage(prop('lamp'),640,236);x.drawImage(prop('lamp'),820,236);
 // Standort-Farben (Strand, Stadt) wie im vorderen Teil
 if(G.loc!=='dorf'&&typeof LSKIN!=='undefined'&&LSKIN[G.loc]){const im=x.getImageData(466,0,HW2-466,320),d=im.data,M=new Map(),T2=LSKIN[G.loc].map(hx);(G.loc==='strand'?GRASS.concat(SNOW):GRASS).forEach(P=>P.forEach((c,i)=>{const v=hx(c);M.set((v[0]<<16)|(v[1]<<8)|v[2],T2[i])}));for(let i=0;i<d.length;i+=4){const t=M.get((d[i]<<16)|(d[i+1]<<8)|d[i+2]);if(t){d[i]=t[0];d[i+1]=t[1];d[i+2]=t[2]}}x.putImageData(im,466,0)}}
/* Bauplätze vorne: verwildert statt gestrichelt mit Schild */
{const _pl=plot;plot=function(x,p){if(!HB||x!==HB.getContext('2d'))return _pl.apply(this,arguments);h2Wild(x,p,h2Se(),p[0]+p[1])}}
{const _an=annex;annex=function(x,r,sp,X0,Y0,W,Hh){if(!G.built[sp])return h2Wild(x,[X0,Y0,W,Hh],h2Se(),X0+Y0);return _an.apply(this,arguments)}}
{const TREES=new Set();const _hb=hofBg;hofBg=function(){if(!HB||HB.width!==HW2)HB=cv(HW2,320);if(!TREES.size)['tree','treeSp','treeA','treeW'].forEach(n=>TREES.add(prop(n)));
 const x=HB.getContext('2d');x.drawImage=function(im,a){if(arguments.length===3&&a===462&&TREES.has(im))return;return CanvasRenderingContext2D.prototype.drawImage.apply(this,arguments)};
 const gf=grassFill;grassFill=function(c,X0,Y0,W,Hh){if(c===x&&X0===0&&Y0===0&&W===480&&Hh===320){const A=[...arguments];A[3]=HW2;return gf.apply(this,A)}return gf.apply(this,arguments)};
 let res;try{res=_hb.apply(this,arguments)}finally{delete x.drawImage;grassFill=gf}
 try{h2East(x)}catch(e){console.error(e)}delete GR.hof;return res}}

/* ---------- Hindernisse, Objekte, Ausgang ---------- */
{const _s=solids;solids=function(s){let R=_s(s);if(s!=='hof')return R;R=R.filter(q=>!(q[0]===468&&q[2]===480));
 const op=typeof NOPEN==='function'&&NOPEN();R.push([480,0,HW2,24],[480,250,HW2,266],[480,294,HW2,320],[638,262,652,270],[818,262,832,270]);
 if(op)R.push([HW2-12,0,HW2,128],[HW2-12,162,HW2,250]);else R.push([HW2-12,0,HW2,250],[HW2-38,138,HW2,152]);
 H2NEW.forEach(k=>{const Rc=h2Rect(k);if(Rc&&h2B(k))R.push([Rc[0]-2,Rc[1]-4,Rc[0]+Rc[2]+2,Rc[1]+Rc[3]+2])});return R}}
{const _sp=spawnFor;spawnFor=function(to,from){if(to==='hof'&&from==='wiese')return[HW2-24,145];return _sp(to,from)}}
{const _o=objs;objs=function(s){let O=_o(s);if(s!=='hof')return O;const G2=h2();
 O=O.filter(o=>!(H2OLD.includes(o.v)&&['encl','build','room','pond'].includes(o.a)&&!G.built[o.v]));
 O.forEach(o=>{if(o.a==='enter'&&o.v==='wiese'){o.rc=[HW2-16,128,HW2,162];o.ap=[HW2-8,145];o.lp=[HW2-24,124]}});
 H2NEW.forEach(k=>{const R=h2Rect(k);if(R&&h2B(k))O.push({rc:[R[0],R[1],R[0]+R[2],R[1]+R[3]],ap:[R[0]+R[2]/2,R[1]>150?R[1]-8:R[1]+R[3]+8],lab:H2N[k],lp:[R[0]+R[2]/2,R[1]+6],a:'h2i',v:k})});
 const c=G2.cur;if(c){const p=h2Pos();O.push({rc:[p[0]-10,p[1]-28,p[0]+10,p[1]+3],ap:[p[0],p[1]+6],lab:c.st===1?null:H2S[c.k][c.v].w,lp:[p[0],p[1]-34],a:'h2p',v:''});
  if(c.st===1){const dk=h2DK(c.k),L=h2Debris(dk),cl=G2.c[dk]||[];L.forEach((d,i)=>{if(!cl.includes(i))O.push({rc:[d.x-11,d.y-14,d.x+11,d.y+3],ap:[d.x,d.y+7],lab:null,lp:null,a:'h2c',v:i})})}}
 return O}}
if(typeof SGN!=='undefined'&&SGN.hof)SGN.hof=(f=>()=>f().map(s=>s[0]===446&&s[2]==='WIESE'?[HW2-34,s[1],s[2],s[3]]:s))(SGN.hof);
if(typeof LIGHTS!=='undefined'&&LIGHTS.hof)LIGHTS.hof.push([645,240,42],[825,240,42]);

/* Position der Person: erst am Tor, dann an der Fläche */
function h2Pos(){const c=h2().cur;if(!c||c.st===0)return[236,242];const R=h2Rect(c.k);if(!R)return[236,242];const top=R[1]>150||c.k==='hed';return[Math.round(R[0]+R[2]/2+(c.k==='pond'?-30:0)),top?R[1]-6:Math.min(246,R[1]+R[3]+10)]}

/* ---------- Ablauf ---------- */
function h2Fmt(t,k){return t.replace('{O}',h2Where(k)).replace('{K}',H2K[k])}
function h2Next(){const G2=h2();for(const k of G2.ord){if(G2.done[k]||h2B(k))continue;if(lv(G.ans)<H2LV[k])continue;return k}return null}
function h2Start(k){const G2=h2();if(H2NEW.includes(k)&&G2.z[k]==null){const used=Object.values(G2.z),free=[0,1,2,3].filter(i=>!used.includes(i));G2.z[k]=free[Math.floor(Math.random()*free.length)];h2Area();HB=null;if(scene==='hof')hofBg()}
 G2.cur={k,st:0,v:Math.random()<.5?0:1};save();if(scene==='hof')labels();toast(`Am Tor wartet ${H2S[k][G2.cur.v].w} und möchte mit dir sprechen.`)}
function h2Tick(){try{if(!G||!G.pl||scene==='td')return;if(G.intro!=null&&G.intro<3)return;const G2=h2();
 const c=G2.cur;if(c&&h2B(c.k)){G2.done[c.k]=1;G2.cur=null;G2.nx=Date.now()+4*60000;save();if(scene==='hof')labels();return}
 H2OLD.forEach(k=>{if(G.built[k])G2.done[k]=1});
 if(!c&&Date.now()>=G2.nx){const k=h2Next();if(k)h2Start(k)}
 // Obstwiese: jeden Morgen Futter
 if(h2B('ob')){const d=clk().d;if(G2.od!==d&&clk().m>=6*60){const first=G2.od<0;G2.od=d;if(!first){G.futter=(G.futter||0)+3;if(typeof hud==='function')hud();toast('Aus Beet und Obstwiese: 3 Futter geerntet.')}save()}}}catch(e){console.error(e)}}
setInterval(h2Tick,2000);
function h2Kraft(){const G2=h2(),d=clk().d;if(G2.kr.d!==d)G2.kr={d,n:0};return 12-G2.kr.n}
function h2Clear(i){const G2=h2(),c=G2.cur;if(!c||c.st!==1)return;const dk=h2DK(c.k),L=h2Debris(dk),d=L[i];if(!d)return;const cl=G2.c[dk]||(G2.c[dk]=[]);if(cl.includes(i))return;
 if(h2Kraft()<=0){toast('Für heute bist du zu müde zum Schuften. Morgen geht es weiter.');return}
 G2.kr.n++;cl.push(i);const t=d.t,g=t==='reifen'||t==='fass'?3:t==='holz'?2:1;G.taler+=g;h2Puff(d);if(typeof sfxCoin==='function')sfxCoin();
 const W={dorn:'Dornen gerodet',gras:'Gras gemäht',stein:'Stein weggerollt',stumpf:'Wurzel ausgegraben',holz:'Altholz verkauft',reifen:'Alten Reifen entsorgt',fass:'Rostiges Fass entsorgt'}[t];
 const left=L.length-cl.length;if(!left){c.st=2;toast(`Alles frei! Sprich mit ${H2S[c.k][c.v].w}.`)}else toast(`${W}. +${g} Taler. Noch ${left} Stellen.`);
 save();hud();labels()}
const H2P=[];function h2Puff(d){const col={dorn:['#2e5a28','#4a7a34','#8a6a48'],gras:['#7aa844','#c8aa54'],stein:['#8a8e96','#c8ccd4'],stumpf:['#8a5a34','#c8a070'],holz:['#8a7a66','#6a5a48'],reifen:['#34343a','#8a8e96'],fass:['#a85a2a','#5a2e14']}[d.t];for(let i=0;i<14;i++)H2P.push({x:d.x,y:d.y-4,vx:(Math.random()-.5)*60,vy:-20-Math.random()*40,t:0,c:pick(col)})}

/* ---------- Zeichnen im Spiel: Stellen, Person, Funken ---------- */
{const _m=moreList;moreList=function(list){_m(list);if(scene!=='hof')return;const G2=h2(),S=h2Se(),now=performance.now(),c=G2.cur;
 const keys=H2OLD.filter(k=>!h2B(k)).concat([0,1,2,3].filter(i=>!H2NEW.some(q=>G2.z[q]===i&&h2B(q))).map(i=>'z'+i));const adk=c&&c.st===1?h2DK(c.k):null;
 keys.forEach(k=>{const cl=G2.c[k]||[],act=adk===k;
  h2Debris(k).forEach((d,i)=>{if(cl.includes(i))return;const sp=h2Spr(d.t,S);list.push({y:d.y,f:()=>{X.drawImage(sp,Math.round(d.x-sp.width/2),Math.round(d.y-sp.height+2));
   if(act){const ph=(now/400+i*1.7)%6.28,a=.5+Math.sin(ph)*.5;X.globalAlpha=a;const sx=Math.round(d.x+Math.cos(ph)*6),sy=Math.round(d.y-sp.height-3+Math.sin(ph*1.3)*2);Rr(X,'#fff6c2',sx-1,sy,3,1);Rr(X,'#fff6c2',sx,sy-1,1,3);X.globalAlpha=1}}})})});
 if(c&&c.st!==1){const p=h2Pos(),sv=H2S[c.k][c.v],b=Math.floor(now/250)%2;list.push({y:p[1],f:()=>{X.fillStyle='rgba(0,0,0,.22)';X.fillRect(p[0]-6,p[1]-1,12,2);const h=human(sv.l,0);X.drawImage(h,Math.round(p[0]-9),Math.round(p[1]-27));
  const by=Math.round(p[1]-40+b);Rr(X,'#2a1d15',p[0]-4,by-1,9,12);Rr(X,'#f2c94c',p[0]-3,by,7,10);Rr(X,'#2a1d15',p[0]-1,by+1,3,5);Rr(X,'#2a1d15',p[0]-1,by+7,3,2)}})}
 if(H2P.length)list.push({y:99999,f:()=>{for(let i=H2P.length-1;i>=0;i--){const q=H2P[i];q.t+=1/60;q.x+=q.vx/60;q.y+=q.vy/60;q.vy+=120/60;if(q.t>.7){H2P.splice(i,1);continue}X.globalAlpha=1-q.t/.7;Rr(X,q.c,Math.round(q.x),Math.round(q.y),2,2)}X.globalAlpha=1}})}}

/* ---------- Dialoge ---------- */
{const _a=act;act=function(o){if(o&&o.a==='h2c'){h2Clear(o.v);return}if(o&&o.a==='h2p'){openD('h2p');return}if(o&&o.a==='h2i'){openD('h2i',o.v);return}return _a(o)}}
DLG.h2p=()=>{const G2=h2(),c=G2.cur;if(!c)return'<p>Hier ist gerade niemand.</p>';const sv=H2S[c.k][c.v],N=H2N[c.k];
 const head=`<h2>${sv.w}</h2><p class="mut">${sv.s}</p>`;
 if(c.st===0)return head+`<p>„${h2Fmt(sv.i,c.k)}“</p><p class="mut">Wenn du zusagst: Räum die Fläche frei (Gestrüpp, Steine, Holz antippen). Danach wird dort gebaut: ${N}.</p><div class="btns"><button class="px grn" data-a="h2go">Ich helfe dir</button><button class="px" data-a="dclose">Später</button></div>`;
 if(c.st===1){const l=h2Left(c.k).length;return head+`<p>„Noch ${l} Stellen, dann ist die Fläche ${h2Where(c.k)} frei. Tipp einfach auf Gestrüpp, Steine und altes Holz.“</p><p class="mut">Kraft heute: noch ${Math.max(0,h2Kraft())} von 12.</p><div class="btns"><button class="px" data-a="dclose">Weiter</button></div>`}
 const L=lv(G.ans),k=H2K[c.k],okL=L>=H2LV[c.k],okT=G.taler>=k;
 return head+`<p>„${h2Fmt(sv.b,c.k)}“</p>${!okL?`<p class="msg">Erst ab Stufe ${H2LV[c.k]}. Vermittle Tiere, um aufzusteigen.</p>`:!okT?`<p class="msg">Dir fehlen noch ${k-G.taler} Taler.</p>`:''}${D.msg?`<p class="msg">${D.msg}</p>`:''}<div class="btns"><button class="px grn" data-a="h2bau"${okL&&okT?'':' disabled'}>Bauen <small>${k} Taler</small></button><button class="px" data-a="dclose">Später</button></div>`};
DLG.h2done=()=>{const d=D.h2d||{};return`<h2>${d.n||''}</h2><p>„${d.t||''}“</p>${d.fx?`<p class="mut">${d.fx}</p>`:''}<div class="btns"><button class="px grn" data-a="dclose">Schön</button></div>`};
DLG.h2i=k=>`<h2>${H2N[k]}</h2><p>${H2FX[k]||''}</p>${k==='kl'?`<p class="mut">${G.an.filter(a=>a.sp==='gp'||a.sp==='tur').length?'Bei Regen, nachts und im Winter sind sie drinnen.':'Noch wohnen hier keine Meerschweinchen oder Schildkröten.'}</p>`:''}<div class="btns"><button class="px" data-a="dclose">Schließen</button></div>`;
H.h2go=()=>{const c=h2().cur;if(!c||c.st!==0)return;c.st=1;save();closeD();labels();toast(`Räum die Fläche ${h2Where(c.k)} frei. Die Stellen funkeln.`)};
H.h2bau=()=>{const G2=h2(),c=G2.cur;if(!c||c.st!==2)return;const k=H2K[c.k];if(G.taler<k||lv(G.ans)<H2LV[c.k])return;G.taler-=k;
 if(H2OLD.includes(c.k)){G.built[c.k]=1;if(c.k==='pond'){G.fish=G.fish||[];G.fish.push('gold','gold')}}else G2.b[c.k]=1;
 const sv=H2S[c.k][c.v];G2.done[c.k]=1;const n=H2N[c.k];G2.cur=null;G2.nx=Date.now()+(G2.slow?12:7)*60000;if(typeof repAdd==='function')repAdd(4);
 h2Area();HB=null;hofBg();delete GR.hof;save();hud();labels();if(typeof sfxCoin==='function')sfxCoin();
 openD('h2done');D.h2d={n,t:sv.d,fx:H2FX[c.k]||''};renderD()};

/* Ziele: was gerade auf dem Hof ansteht */
{const _g=DLG.goals;DLG.goals=function(){let h=_g.apply(this,arguments);const G2=h2(),c=G2.cur;if(!c)return h;const sv=H2S[c.k][c.v];
 const s=c.st===0?`${sv.w} wartet am Tor.`:c.st===1?`Fläche ${h2Where(c.k)} freiräumen: noch ${h2Left(c.k).length} Stellen.`:`Mit ${sv.w} ${H2N[c.k]} bauen (${H2K[c.k]} Taler).`;
 return h+`<h2 style="margin-top:12px">Auf dem Hof</h2><div class="alist"><div class="arow"><span><b>${H2N[c.k]}</b><br><span class="mut">${s}</span></span></div></div>`}}

/* ---------- Wirkung der neuen Anlagen ---------- */
{const _ao=areaOf;areaOf=function(a,e){if(a.sp==='dog'&&e&&e.out&&h2B('hw')&&AREA.hw&&sceneOf(a,e)==='hof')return AREA.hw;return _ao(a,e)}}
if(typeof xWhere==='function'){const _xw=xWhere;xWhere=function(a){if((a.sp==='gp'||a.sp==='tur')&&h2B('kl')&&AREA.kl&&xOut()&&!(a.sp==='tur'&&season()==='wi'))return['hof',AREA.kl];return _xw(a)}}
{const _u=updAnimals;updAnimals=function(dt){_u(dt);if(!h2B('hw')||isNight()||!AREA.hw)return;const R=AREA.hw;G.an.forEach(a=>{if(a.sp!=='dog')return;const e=ENT[a.id];if(!e||!e.out)return;if(e.x<R[0]-4||e.x>R[2]+4||e.y<R[1]-4||e.y>R[3]+4)return;e.h2t=(e.h2t||0)+dt;if(e.h2t>35){e.h2t=0;if(a.trust<100){a.trust++;hearts(a,1)}}})}}
{const _ax=window.adX;window.adX=()=>(_ax?_ax():0)+(G&&G.h2&&h2B('bg')?1:0)}
{const _ag=window.adG;window.adG=()=>(_ag?_ag():1)*(G&&G.h2&&h2B('bg')?.85:1)*(G&&G.h2&&G.h2.slow&&Object.keys(G.h2.done).length<3?1.4:1)}
/* Strand- und Stadtfarben kennen auch die neuen Graspaletten */
if(typeof GRASS!=='undefined'){const a=GSA;['fr','so','he'].forEach(s=>{const _s=season;season=()=>s;try{GRASS.push(a().slice())}finally{season=_s}})}
setTimeout(()=>{try{h2();h2Area();HB=null;if(scene==='hof'){hofBg();labels()}}catch(e){console.error(e)}},200);

/* ---------- Kamera weiter raus: mehr von der Welt sichtbar, Pixel bleiben scharf ----------
   Maßstab in ganzen Bildschirmpunkten (Gerätepixeln) je Spielpixel; Ziel etwa 290 Spielpixel
   auf der kurzen Seite (Handy), 330 auf dem Tablet. Kleine Räume füllen trotzdem den Bildschirm. */
{const _lay=layout;layout=function(){_lay();if(scene==='td')return;const st=$('#stage'),W=st.clientWidth,Hh=st.clientHeight,dpr=window.devicePixelRatio||1,m=Math.min(W,Hh),mp=MAPS2[scene];if(!W||!Hh)return;
 let sd=Math.max(2,Math.round(m*dpr/(m<500?290:330)));sd=Math.max(1,Math.round(sd*(typeof ZM==='number'?ZM:1)));let s=sd/dpr;
 if(mp){const need=Math.min(W/mp.w,Hh/mp.h);if(s<need)s=Math.ceil(need*dpr)/dpr}
 SC=s;CW=Math.ceil(W/s);CH=Math.ceil(Hh/s);if(cvs.width!==CW||cvs.height!==CH){cvs.width=CW;cvs.height=CH}cvs.style.width=CW*s+'px';cvs.style.height=CH*s+'px';X.imageSmoothingEnabled=false;camSnap()}}
setTimeout(()=>{try{layout();labels()}catch(e){}},250);
