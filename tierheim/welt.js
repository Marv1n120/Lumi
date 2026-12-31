/* ===================================================================================
   WELT: größere, vielschichtige Karten (Dorf, Strand, Stadt)
   Bestehende Karten bleiben unverändert an ihrer Stelle, neue Gebiete kommen rechts und unten dazu.
   Werkzeuge: Klippen mit Treppen, Wasser, Brücken, Wege, Zäune, Bäume und Häuser zum Drumherumlaufen,
   Entdeckungen (Entdeckerbuch), Sammelstellen, Orte mit kleinen Dialogen, Tiere und Leute.
   =================================================================================== */
const WLD={};
function wExt(s,c){const m=MAPS2[s];c.ow=m.w;c.oh=m.h;m.w=c.w;m.h=c.h;c.s=s;c.sol=c.sol||[];c.ob=c.ob||[];c.spr=c.spr||[];c.spots=c.spots||[];c.fo=c.fo||[];c.lamps=c.lamps||[];WLD[s]=c;RB[s]=null;delete GR[s];return c}
const wS=()=>{const w=G.wx||(G.wx={d:{},f:{},m:{}});w.d=w.d||{};w.f=w.f||{};w.m=w.m||{};return w};
/* ---------- Hintergrund ---------- */
{const _rb=roomBg;roomBg=function(s){const c=WLD[s];if(!c)return _rb(s);const m=MAPS2[s];
 m.w=c.ow;m.h=c.oh;RB[s]=null;let inner=null;try{inner=_rb(s)}catch(e){console.error(e)}finally{m.w=c.w;m.h=c.h}
 const out=cv(c.w,c.h),x=out.getContext('2d'),S=season();
 if(!c.sol0)c.sol0=c.sol.slice();c.sol=c.sol0.slice();
 try{c.under(x,rng(911+s.length*7),S)}catch(e){console.error(e)}
 if(inner)x.drawImage(inner,0,0);
 try{c.post&&inner&&c.post(x,inner,rng(533),S)}catch(e){console.error(e)}
 try{c.over&&c.over(x,rng(377+s.length),S)}catch(e){console.error(e)}
 c._painted=1;delete GR[s];RB[s]=out;return out}}
/* ---------- Kollision ---------- */
{const _so=solids;solids=function(s){const c=WLD[s];if(!c)return _so(s);if(!c._painted){try{roomBg(s)}catch(e){console.error(e)}}let R=_so(s);if(c.cut)R=R.filter(r=>!c.cut(r));R=R.concat(c.sol);if(c.solF)R=R.concat(c.solF());c.spr.forEach(p=>{if(p.sol)R.push(p.sol)});return R}}
/* ---------- Objekte ---------- */
{const _o=objs;objs=function(s){const O=_o(s);const c=WLD[s];if(!c)return O;
 c.ob.forEach(o=>{if(!o.if||o.if())O.push({rc:o.rc,ap:o.ap||nfree(s,(o.rc[0]+o.rc[2])/2,o.rc[3]+8),lab:typeof o.lab==='function'?o.lab():o.lab,lp:o.lp||[(o.rc[0]+o.rc[2])/2,o.rc[1]-6],a:o.a,v:o.v})});
 const W=wS(),dk=dayK();c.fo.forEach((f,i)=>{if(W.f[s+i]===dk||!foOk(f))return;O.push({rc:[f.x-8,f.y-10,f.x+8,f.y+4],ap:nfree(s,f.x,f.y+8),lab:'',a:'wfo',v:s+'|'+i})});
 return O}}
{const _sp=spawnFor;spawnFor=function(to,from){const c=WLD[to];if(c&&c.spawn){const p=c.spawn(from);if(p)return p}return _sp(to,from)}}
/* ---------- Tiefe: Bäume, Häuser, Laternen werden mit dem Spieler sortiert ---------- */
function wlSpr(c,p){c.spr.push(p);return p}
function wTree(c,x,y,big){return wlSpr(c,{x,y,t:'tree',v:big?1:0,sol:[x-5,y-5,x+5,y+1]})}
function wFir(c,x,y,big){return wlSpr(c,{x,y,t:'fir',v:big?1:0,sol:[x-5,y-5,x+5,y+1]})}
function wBush(c,x,y){return wlSpr(c,{x,y,t:'bush',sol:[x-9,y-5,x+9,y+1]})}
function wLamp(c,x,y){c.lamps.push([x,y-30,34]);return wlSpr(c,{x,y,t:'lamp',sol:[x-2,y-3,x+2,y+1]})}
function wHouse(c,o){/* o: x,y (Mitte unten), w,h (Wand), rf (Dachfarbe), wl (Wandfarbe), n */const d=o.dp||26;o.t='house';o.sol=[o.x-o.w/2,o.y-d,o.x+o.w/2,o.y];c.lamps.push([o.x,o.y-20,30]);return wlSpr(c,o)}
const WLSC={};
function sprCanvas(p){const S=season(),k=p.t+'|'+S+'|'+(p.v||0)+'|'+(p.key||JSON.stringify([p.w,p.h,p.rf,p.wl,p.n,p.k]));if(WLSC[k])return WLSC[k];let cnv=null;
 if(p.t==='tree')cnv=treeN(p.v);
 else if(p.t==='fir'){const W=p.v?34:28,H=p.v?56:46;cnv=firHD(S,W,H)}
 else if(p.t==='bush'){try{cnv=bushHD(S==='wi'?'wi':S==='he'?'he':'so',24,16)()}catch(e){cnv=cv(24,16)}}
 else if(p.t==='lamp'){cnv=cv(14,42);const x=cnv.getContext('2d'),a=7,b=40;E(x,'rgba(0,0,0,.18)',a,b,5,1.5);Rr(x,'#2a2a30',a-1,b-26,3,26);Rr(x,'#3a3a44',a-1,b-26,1,26);Rr(x,'#2a2a30',a-4,b-1,9,2);Rr(x,'#2a2a30',a-3,b-33,7,7);Rr(x,'#ffe08a',a-2,b-32,5,5);Rr(x,'#fff4c0',a-2,b-32,2,2);Rr(x,'#2a2a30',a-.5,b-32,1,5);Pg(x,'#2a2a30',[a-4,b-33,a+5,b-33,a+.5,b-38]);if(S==='wi')Rr(x,'#f4f8fc',a-3,b-37,7,2);else if(S==='so'){Rr(x,'#3d7a34',a-3,b-20,7,3);dot(x,'#e8556a',a-2,b-21,2,1);dot(x,'#f2c94c',a+1,b-21,2,1)}}
 else if(p.t==='house')cnv=houseC(p,S);
 else if(p.t==='bau')cnv=hausC(HBAU[p.k],S);
 else if(p.draw){const W=p.cw||40,H=p.ch||40;cnv=cv(W,H);p.draw(cnv.getContext('2d'),W,H,S)}
 return WLSC[k]=cnv}
function houseC(o,S){const W=o.w+16,rh=Math.round(o.w*.42),H=o.h+rh+8,c=cv(W,H),x=c.getContext('2d'),wi=S==='wi',L=8,T=rh+2,B=H-2;
 Rr(x,'rgba(0,0,0,.2)',L+2,B-3,o.w,4);Rr(x,o.wl||'#efe2c8',L,T,o.w,o.h);Rr(x,'rgba(0,0,0,.08)',L,B-8,o.w,6);
 if(o.fw){for(let i=L+6;i<L+o.w-4;i+=16){Rr(x,'#6b4428',i,T,2,o.h)}Rr(x,'#6b4428',L,T+o.h/2,o.w,2)}
 if(o.br){for(let j=T+3;j<B;j+=5)for(let i=L+((j/5|0)%2?0:4);i<L+o.w;i+=9)Rr(x,'rgba(120,40,30,.25)',i,j,7,1)}
 const rf=o.rf||'#b5483a';Pg(x,'rgba(0,0,0,.25)',[L-6,T+2,L+o.w+6,T+2,L+o.w-6,0,L+6,0]);Pg(x,rf,[L-6,T,L+o.w+6,T,L+o.w-6,1,L+6,1]);
 for(let j=4;j<T;j+=5)Rr(x,'rgba(0,0,0,.13)',L+6-(j/T)*-0,j,o.w-0,1);for(let i=L+2;i<L+o.w;i+=8)Rr(x,'rgba(255,255,255,.08)',i,2,1,T-3);
 if(wi){Pg(x,'#f4f8fc',[L-4,T-3,L+o.w+4,T-3,L+o.w-6,1,L+6,1]);for(let i=L-4;i<L+o.w+4;i+=6)dot(x,'#dfe8f2',i,T-1,4,2)}
 if(o.ch!==0)Rr(x,'#7a4a3a',L+o.w*.72,-2+Math.max(0,4),7,10);
 const dx=L+(o.dx!=null?o.dx:o.w/2)-6;Rr(x,'#4a2c18',dx,B-19,12,17);Rr(x,o.dc||'#7a4a2a',dx+1,B-18,10,16);dot(x,'#f2c94c',dx+8,B-10,1,2);Rr(x,'#5a5a5a',dx-2,B-2,16,2);
 const nw=Math.max(1,Math.floor((o.w-20)/22));for(let i=0;i<=nw;i++){const wx=L+6+i*((o.w-24)/Math.max(1,nw));if(Math.abs(wx+5-(dx+6))<12)continue;Rr(x,'#4a2c18',wx,T+8,12,11);Rr(x,'#bfe0f0',wx+1,T+9,10,9);Rr(x,'#4a2c18',wx+5,T+8,2,11);Rr(x,'#4a2c18',wx,T+13,12,1);if(o.h>40){Rr(x,'#4a2c18',wx,T+26,12,11);Rr(x,'#bfe0f0',wx+1,T+27,10,9);Rr(x,'#4a2c18',wx+5,T+26,2,11)}Rr(x,S==='wi'?'#f4f8fc':'#3d7a34',wx-1,T+19,14,3);if(S!=='wi')[1,5,9].forEach(a=>dot(x,['#e8556a','#f2c94c','#c9a6d8'][a%3],wx+a,T+18,2,2))}
 if(o.n){const tw=o.n.length*4+8;Rr(x,'#5a3820',L+o.w/2-tw/2,T+1,tw,8);Rr(x,'#f4e3c1',L+o.w/2-tw/2+1,T+2,tw-2,6)}
 if(o.extra)o.extra(x,L,T,o.w,o.h,B,S);return c}
const WTXT={};function wTxtC(t){if(WTXT[t])return WTXT[t];const c=cv(t.length*5+8,9),x=c.getContext('2d');x.fillStyle='#3a2414';x.font='7px monospace';x.fillText(t,4,7);return WTXT[t]=c}
{const _ml=moreList;moreList=function(list){_ml(list);const c=WLD[scene];if(!c)return;const now=performance.now();
 const vx0=cam.x-60,vx1=cam.x+CW+60,vy0=cam.y-40,vy1=cam.y+CH+90;
 c.spr.forEach(p=>{if(p.x<vx0||p.x>vx1||p.y<vy0||p.y>vy1)return;if(p.if&&!p.if())return;const cn=sprCanvas(p);if(!cn)return;const w=cn.width,h=cn.height;
  list.push({y:p.y+(p.yo||0),f:()=>{const behind=(p.t==='tree'||p.t==='fir'||p.t==='house'||p.t==='bau'||p.fade)&&P.y<p.y-2&&P.y>p.y-h+6&&Math.abs(P.x-p.x)<w/2-2;if(behind)X.globalAlpha=.55;X.drawImage(cn,Math.round(p.x-(p.ax!=null?p.ax:w/2)),Math.round(p.y-h+(p.t==='house'?2:p.t==='bau'?10:3)));X.globalAlpha=1;if(p.t==='house'&&p.n&&p.lbl!==0){}}})});
 if(c.anim)try{c.anim(list,now)}catch(e){console.error(e)}
 const W=wS(),dk=dayK();c.fo.forEach((f,i)=>{if(W.f[scene+i]===dk||!foOk(f))return;if(f.x<vx0||f.x>vx1||f.y<vy0||f.y>vy1)return;list.push({y:f.y,f:()=>{foDraw(f,now)}})})}}
/* ---------- Licht bei Nacht ---------- */
{const _iv=setInterval(()=>{for(const s in WLD){const c=WLD[s];if(c._lit)continue;LIGHTS[s]=(LIGHTS[s]||[]).concat(c.lamps);c._lit=1}},500);setTimeout(()=>clearInterval(_iv),8000)}
/* ---------- Gelände-Maler (für den Hintergrund) ---------- */
function wMask(W,H,fn){const m=cv(W,H),x=m.getContext('2d');x.fillStyle='#000';x.strokeStyle='#000';x.lineCap='round';x.lineJoin='round';fn(x);return x.getImageData(0,0,W,H).data}
function wLine(x,pts,w){x.lineWidth=w;x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i];x.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}const l=pts[pts.length-1];x.lineTo(l[0],l[1]);x.stroke()}
function wPoly(x,pts){x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);x.closePath();x.fill()}
function wPaint(x,fn,mat){const W=x.canvas.width,H=x.canvas.height;paintMask(x,W,H,wMask(W,H,fn),mat)}
const SAND=(i,j,ed)=>{const n=hdNoise(i/7,j/5,11);if(ed)return[200,178,130];return n<.3?[226,206,160]:n>.72?[240,224,186]:[234,216,172]};
const WETSAND=(i,j,ed)=>{const n=hdNoise(i/6,j/4,12);return n<.4?[186,168,128]:[198,180,138]};
const SEA=(i,j,ed)=>{if(ed)return[220,236,240];const n=hdNoise(i/14,j/5,21),s=hdH(i,j,31);return s>.992?[230,244,250]:n<.32?[52,112,150]:n>.7?[96,160,190]:[72,136,172]};
const ROCKF=(i,j,ed)=>{const n=hdNoise(i/5,j/3,41),b=(j%7===0)?-18:0;const v=n<.35?118:n>.7?150:134;return[v+b,v-8+b,v-22+b]};
const DIRTW=(i,j,ed)=>season()==='wi'?SNOWD(i,j,ed):DIRT(i,j,ed);
const ASPH=(i,j,ed)=>{if(ed)return[150,150,150];const n=hdH(i,j,51);return n<.1?[96,98,104]:[112,114,120]};
const PLAZA=(i,j,ed)=>{if(ed)return[150,140,120];const a=((i>>3)+(j>>3))%2;const n=hdH(i,j,61)*10|0;return a?[200-n,190-n,172-n]:[186-n,176-n,158-n]};
/* Klippe: erhöhte Fläche (Rechteck), Felswand unten (fh hoch), Seitenkanten. Treppen sind Lücken in der Wand. */
function wCliff(c,x,X,Y,W,H,o={}){const fh=o.fh||22,st=o.stairs||[];const S=season(),wi=S==='wi';
 // Schatten auf dem Boden unter der Wand
 x.fillStyle='rgba(0,0,0,.22)';x.fillRect(X,Y+H+fh,W,6);x.fillStyle='rgba(0,0,0,.1)';x.fillRect(X,Y+H+fh+6,W,5);
 // Wand unten
 hdPut(x,X,Y+H,W,fh,(i,j)=>{for(const s of st)if(i>=s[0]&&i<s[0]+s[1])return null;const t=(j-(Y+H))/fh;const v=ROCKF(i,j);const rows=((j-Y-H)%9<1)?.8:1,col=((i+((j-Y-H)/9|0)*7)%13<1)?.82:1;const sh=(1.05-t*.45)*rows*col;return[v[0]*sh,v[1]*sh,v[2]*sh]});
 // Grasrand oben mit Überhang
 const lip=wi?'#f4f8fc':S==='he'?'#a4ac56':'#6aa84a',lip2=wi?'#dde6ef':S==='he'?'#76803a':'#4f8a36';x.fillStyle=lip2;x.fillRect(X,Y+H-1,W,4);x.fillStyle=lip;x.fillRect(X,Y+H-3,W,3);for(let i=X;i<X+W;i+=3){if(st.some(s=>i>=s[0]&&i<s[0]+s[1]))continue;const d=(i*7)%5;x.fillStyle=lip2;x.fillRect(i,Y+H+2,2,d)}
 // Kante oben leicht abgedunkelt (Fläche wirkt erhöht)
 x.fillStyle='rgba(255,255,255,.06)';x.fillRect(X,Y,W,H);
 // Seiten
 if(!o.noL){hdPut(x,X-6,Y,6,H+fh,(i,j)=>{const v=ROCKF(i,j);const f=j<Y+H?.85:.75;return[v[0]*f,v[1]*f,v[2]*f]});x.fillStyle=lip;x.fillRect(X-6,Y,2,H)}
 if(!o.noR){hdPut(x,X+W,Y,6,H+fh,(i,j)=>{const v=ROCKF(i,j);const f=j<Y+H?.72:.62;return[v[0]*f,v[1]*f,v[2]*f]});x.fillStyle=lip;x.fillRect(X+W+4,Y,2,H)}
 // Treppen
 st.forEach(([sx,sw])=>{for(let k=0;k<fh;k+=5){const f=1-k/fh*.25;Rr(x,`rgb(${154*f|0},${143*f|0},${128*f|0})`,sx,Y+H+k,sw,5);Rr(x,'#c8bca8',sx,Y+H+k,sw,1);Rr(x,'rgba(0,0,0,.2)',sx,Y+H+k+4,sw,1);if(wi)Rr(x,'#f4f8fc',sx+2,Y+H+k,sw-4,1)}Rr(x,'#6b6258',sx-3,Y+H-4,3,fh+4);Rr(x,'#6b6258',sx+sw,Y+H-4,3,fh+4);Rr(x,'#8a8278',sx-3,Y+H-4,3,1);Rr(x,'#8a8278',sx+sw,Y+H-4,3,1)});
 // Kollision
 let a=X;const parts=[];const ss=st.slice().sort((p,q)=>p[0]-q[0]);ss.forEach(([sx,sw])=>{if(sx>a)parts.push([a,sx]);a=sx+sw});if(a<X+W)parts.push([a,X+W]);
 parts.forEach(([p,q])=>c.sol.push([p,Y+H-2,q,Y+H+fh]));if(!o.noL)c.sol.push([X-7,Y,X,Y+H+fh]);if(!o.noR)c.sol.push([X+W,Y,X+W+7,Y+H+fh]);
 ss.forEach(([sx,sw])=>{c.sol.push([sx-3,Y+H,sx,Y+H+fh]);c.sol.push([sx+sw,Y+H,sx+sw+3,Y+H+fh])})}
/* Wasser als Linie (Bach/Fluss) mit Kollision, Brücken sind Lücken */
function wRiverSol(c,pts,w,gaps){for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[p,q]=pts[i+1],n=Math.ceil(Math.hypot(p-a,q-b)/6);for(let k=0;k<=n;k++){const x0=a+(p-a)*k/n,y0=b+(q-b)*k/n;if(gaps.some(g=>x0>g[0]-2&&x0<g[2]+2&&y0>g[1]-4&&y0<g[3]+4))continue;c.sol.push([x0-4,y0-w/2+2,x0+4,y0+w/2-2])}}}
function wBridge(x,X,Y,W,H,stone){if(stone){Rr(x,'rgba(0,0,0,.25)',X+2,Y+H,W,4);Rr(x,'#9a9488',X,Y,W,H);for(let i=X;i<X+W;i+=8)for(let j=Y;j<Y+H;j+=5)Rr(x,(i+j)%3?'#b0aa9c':'#a49e90',i+((j/5|0)%2)*4,j,7,4);Rr(x,'#7a746a',X,Y,W,3);Rr(x,'#7a746a',X,Y+H-3,W,3);Rr(x,'#c8c2b4',X,Y,W,1)}
 else{Rr(x,'rgba(0,0,0,.25)',X+2,Y+H,W,3);for(let i=X;i<X+W;i+=5){Rr(x,'#8a5a34',i,Y,4,H);Rr(x,'#a8693a',i,Y,4,1);Rr(x,'#5a3820',i+4,Y,1,H)}Rr(x,'#5a3820',X,Y-2,W,3);Rr(x,'#5a3820',X,Y+H-1,W,3);for(let i=X;i<=X+W;i+=W/4)Rr(x,'#4a2c18',i-1,Y-6,3,8)}}
function wFence(c,x,X1,Y,X2,col,solid=true){for(let i=X1;i<=X2;i+=8){Rr(x,'rgba(0,0,0,.15)',i,Y+1,3,2);Rr(x,col||'#8a5a34',i,Y-10,3,11);Rr(x,'#c98a52',i,Y-10,3,1)}Rr(x,col||'#8a5a34',X1,Y-8,X2-X1+3,2);Rr(x,col||'#8a5a34',X1,Y-4,X2-X1+3,2);if(season()==='wi')Rr(x,'#f4f8fc',X1,Y-11,X2-X1+3,2);if(solid)c.sol.push([X1,Y-4,X2+3,Y+1])}
function wFenceV(c,x,X,Y1,Y2,col){for(let j=Y1;j<=Y2;j+=6){Rr(x,col||'#8a5a34',X,j-8,3,9)}Rr(x,col||'#8a5a34',X+1,Y1-6,1,Y2-Y1+6);c.sol.push([X-1,Y1-4,X+4,Y2+1])}
function wField(x,X,Y,W,H,crop){const S=season();Rr(x,'#6e4a2c',X,Y,W,H);for(let j=Y+3;j<Y+H-2;j+=7){Rr(x,'#5a3a20',X+2,j,W-4,3);Rr(x,'#8a6440',X+2,j+3,W-4,1);if(S==='wi'){Rr(x,'#eef3f8',X+2,j-1,W-4,2);continue}for(let i=X+5;i<X+W-4;i+=7){if(crop==='sonne'&&S!=='fr'){Rr(x,'#4f8a36',i,j-12,1,12);E(x,'#f2c94c',i,j-13,3,3);E(x,'#6b4428',i,j-13,1.2,1.2)}else if(crop==='kuerbis'&&S==='he'){E(x,'#3d7a34',i,j-1,3,2);E(x,'#e07a2e',i+2,j,3,2.4)}else if(crop==='korn'){Rr(x,S==='so'||S==='he'?'#e0c06a':'#7ab456',i,j-6,1,6);dot(x,S==='so'||S==='he'?'#f2d98a':'#9fd070',i-1,j-7,3,2)}else{E(x,'#3d7a34',i,j-1,2.6,2);dot(x,'#5fa444',i-1,j-3,2,2)}}}}
function wSign(x,a,b,t,d){signW(x,a,b,t,d||1)}
function wRock(x,a,b,s){s=s||1;E(x,'rgba(0,0,0,.2)',a,b+1,7*s,2.5*s);E(x,'#8a8f98',a,b-2*s,7*s,5*s);E(x,'#a8adb6',a-1,b-3.5*s,4*s,2.5*s);if(season()==='wi')E(x,'#f4f8fc',a,b-5*s,5*s,1.5*s)}
function wReeds(x,a,b){if(season()==='wi')return;for(let k=0;k<6;k++){Rr(x,'#5f7a34',a+k*2-6,b-8-(k%3)*2,1,8+(k%3)*2);if(k%2)Rr(x,'#6b4428',a+k*2-6,b-11-(k%3)*2,2,4)}}
function wBench(x,a,b){Rr(x,'rgba(0,0,0,.18)',a-12,b,24,2);Rr(x,'#6b4428',a-10,b-6,2,6);Rr(x,'#6b4428',a+8,b-6,2,6);Rr(x,'#a8693a',a-12,b-8,24,3);Rr(x,'#8a5a34',a-12,b-14,24,2);Rr(x,'#8a5a34',a-12,b-11,24,1)}
function wFlowerBed(x,r,X,Y,W,H){Rr(x,'#6e4a2c',X,Y,W,H);Rr(x,'#8a6440',X,Y,W,1);if(season()!=='wi')flowersRnd(x,r,X+2,Y+2,W-4,H-3,Math.round(W*H/18))}
/* ---------- Sammelstellen (jeden Tag neu) ---------- */
const FOK={apfel:['Äpfel','aepfel','#c8462c'],beere:['Beeren','beeren','#8a2a5a'],pilz:['Pilze',null,'#c8462c'],muschel:['eine Muschel',null,'#f4e3c1'],bern:['Bernstein',null,'#e8a33a'],kraut:['Wildkräuter',null,'#5fa444'],blume:['einen Blumenstrauß',null,'#e8556a'],kork:['einen Kronkorken',null,'#c8c8c8'],ei:['Eier','eier','#f4f0e6'],kart:['Kartoffeln','kartoffeln','#c8a06a'],kuerb:['einen Kürbis','kuerbis','#e07a2e'],honig:['Honig','honig','#e8b13a'],holz:['Treibholz',null,'#a8875a'],glas:['Seeglas',null,'#7ad0c0'],muenze:['eine alte Münze',null,'#e8c86a'],zapfen:['Tannenzapfen',null,'#8a5a34']};
function foOk(f){const S=season();if(f.s&&!f.s.includes(S))return false;if(f.night===0&&isNight())return false;return true}
function foDraw(f,now){const[a,b]=[f.x,f.y],k=FOK[f.k],col=k?k[2]:'#fff',S=season();E(X,'rgba(0,0,0,.18)',a,b+1,5,1.6);
 if(f.k==='apfel'){E(X,'#c8462c',a,b-3,3,3);dot(X,'#3d7a34',a,b-7,2,2)}else if(f.k==='beere'){[[-2,0],[2,0],[0,-2]].forEach(([p,q])=>E(X,'#7a2050',a+p,b-3+q,1.8,1.8));dot(X,'#3d7a34',a-1,b-7,3,2)}
 else if(f.k==='pilz'){Rr(X,'#efe4c8',a-1,b-4,2,4);E(X,'#c8462c',a,b-5,4,2.4);dot(X,'#fff',a-2,b-6)}else if(f.k==='muschel'){E(X,'#f4e3c1',a,b-2,4,3);for(let i=-2;i<=2;i+=2)Rr(X,'#c8a080',a+i,b-4,1,4)}
 else{E(X,col,a,b-2,3,2.4);dot(X,'rgba(255,255,255,.8)',a-1,b-3)}
 if(Math.floor(now/300+f.x)%7===0)dot(X,'#fff8c0',a+4,b-8,1,1)}
H.wfo=v=>{const[s,i]=v.split('|'),c=WLD[s],f=c&&c.fo[Number(i)];if(!f)return;const W=wS(),dk=dayK();if(W.f[s+i]===dk)return;W.f[s+i]=dk;const k=FOK[f.k];let t='';
 const n=f.n||1+(Math.random()<.4?1:0);if(k[1]&&typeof KOS==='function'){const S=KOS();S.z[k[1]]=(S.z[k[1]]||0)+n;t=`Gefunden: ${k[0]} (${n}). Liegt jetzt in deinem Vorrat zum Kochen.`}
 else if(f.k==='blume'){G.gift=G.gift||{};G.gift.blume=(G.gift.blume||0)+1;t='Gefunden: '+k[0]+'. Zum Verschenken.'}
 else{const v={zapfen:2,pilz:4,muschel:3,bern:14,kraut:3,kork:1,holz:3,glas:6,muenze:20}[f.k]||3;G.taler+=v;t=`Gefunden: ${k[0]}. ${v} Taler wert, gleich verkauft.`}
 W.m.fo=(W.m.fo||0)+1;save();hud();toast(t);try{labels()}catch(e){}};
{const _a=act;act=function(o){if(o&&o.a==='wfo'){H.wfo(o.v);return}if(o&&o.a==='wsp'){openD('wsp',o.v);return}return _a(o)}}
/* ---------- Orte mit kleinen Dialogen ---------- */
const WPLC={};
DLG.wsp=id=>{const w=WPLC[id];if(!w)return'';const t=typeof w.t==='function'?w.t():w.t;const bt=(typeof w.b==='function'?w.b():w.b)||[];
 return`<div class="dh">${w.por?`<img class="por" src="${w.por()}" alt="">`:''}<div><h2>${esc(w.n)}</h2>${w.sub?`<div class="mut">${esc(w.sub)}</div>`:''}</div></div><p>${t}</p>${D.wm?`<p class="msg">${D.wm}</p>`:''}${bt.length?`<div class="btns">${bt.map((b,i)=>`<button class="px${i?' alt':' grn'}" data-a="wspb" data-v="${id}|${i}"${b[2]===false?' disabled':''}>${esc(b[0])}</button>`).join('')}</div>`:''}`};
H.wspb=v=>{const[id,i]=v.split('|'),w=WPLC[id];const bt=(typeof w.b==='function'?w.b():w.b)||[];const b=bt[Number(i)];if(!b||b[2]===false)return;const r=b[1]();if(D){if(typeof r==='string')D.wm=r;renderD()}};
const wOnce=(k)=>{const W=wS();if(W.m[k]===dayK())return false;W.m[k]=dayK();return true};
const wDone=(k)=>wS().m[k]===dayK();
/* Leute (zum Ansprechen) */
const WPL={};
function wPerson(c,id,o){/* o: n, sub, lk, x, y, lines[], when() */WPL[id]=o;o.sc=c.s;
 c.ob.push({rc:[o.x-9,o.y-26,o.x+9,o.y+2],lab:o.n,lp:[o.x,o.y-34],a:'wsp',v:id,if:()=>!o.when||o.when()});
 WPLC[id]=WPLC[id]||{n:o.n,sub:o.sub,por:()=>{try{const h=human(o.lk,0);const cc=cv(40,40),x=cc.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(h,0,0,h.width,Math.min(h.height,20),4,2,32,32);return cc.toDataURL()}catch(e){return''}},t:()=>{const L=o.lines;return esc('„'+L[(hsh(dayK()+id)+(o._k||0))%L.length]+'“')},b:o.b};
}
{const _ml=moreList;moreList=function(list){_ml(list);for(const id in WPL){const o=WPL[id];if(o.sc!==scene||(o.when&&!o.when()))continue;const now=performance.now(),near=Math.abs(P.x-o.x)<70&&Math.abs(P.y-o.y)<50,dir=near?(Math.abs(P.x-o.x)>Math.abs(P.y-o.y)?(P.x<o.x?'l':'r'):(P.y<o.y?'u':'d')):(o.dir||'d');
 list.push({y:o.y,f:()=>{X.fillStyle='rgba(0,0,0,.22)';X.fillRect(o.x-5,o.y-1,10,2);const h=hum(o.lk,o.anim?Math.floor(now/400)%2:0,dir);X.drawImage(h,Math.round(o.x-9),Math.round(o.y-27));if(o.over)o.over(o.x,o.y,now)}})}}}
/* ---------- Entdeckungen ---------- */
function wSpot(c,id,x,y,n,txt){c.spots.push({id,x,y,n,txt});}
function wAllSpots(){const L=[];for(const s in WLD)WLD[s].spots.forEach(p=>L.push({...p,s}));return L}
const WAREA={ort:'Dorf',kueste:'Strand',city:'Stadt'};
setInterval(()=>{try{const c=WLD[scene];if(!c||!G||!G.pl)return;const W=wS();for(const p of c.spots){if(W.d[p.id])continue;if(Math.hypot(P.x-p.x,P.y-p.y)<46){W.d[p.id]=Date.now();G.herz+=2;const n=Object.keys(W.d).length,tot=wAllSpots().length;let extra='';
  if(n%5===0){const t=20+n*2;G.taler+=t;extra=` Entdeckerbonus: ${t} Taler!`}if(n===tot){G.box=(G.box||0)+2;extra+=' Alles entdeckt! Zwei Lumi-Boxen.'}
  save();hud();toast(`Entdeckt: ${p.n} (${n} von ${tot}). +2 Herzen.${extra}`);wPop(p);break}}}catch(e){}},400);
function wPop(p){const el=document.createElement('div');el.className='wpop';el.innerHTML=`<b>${esc(p.n)}</b><span>${esc(p.txt||'')}</span>`;document.body.appendChild(el);setTimeout(()=>el.classList.add('on'),30);setTimeout(()=>{el.classList.remove('on');setTimeout(()=>el.remove(),600)},4200)}
DLG.wbuch=()=>{const W=wS(),L=wAllSpots(),by={};L.forEach(p=>{(by[p.s]=by[p.s]||[]).push(p)});const n=L.filter(p=>W.d[p.id]).length;
 return`<h2>Entdeckerbuch</h2><p class="mut">${n} von ${L.length} Orten entdeckt. Für alle fünf neuen Orte gibt es einen Bonus. Unentdeckte Orte stehen als Hinweis da.</p>`+Object.keys(by).map(s=>{const A=by[s],k=A.filter(p=>W.d[p.id]).length;const un=locM(s==='ort'?'dorf':s==='kueste'?'strand':'stadt').un;
  return`<h3>${WAREA[s]||s} <span class="mut">${k} / ${A.length}</span></h3>${!un?'<p class="mut">Noch nicht freigeschaltet.</p>':`<div class="wbl">${A.map(p=>W.d[p.id]?`<div class="wb on"><b>${esc(p.n)}</b><span>${esc(p.txt||'')}</span></div>`:`<div class="wb"><b>???</b><span>${esc(p.hint||'Irgendwo '+(p.y>(WLD[s].oh||0)?'unten':'rechts')+' im '+(WAREA[s]||''))}</span></div>`).join('')}</div>`}`}).join('')};
H.wbuch=()=>{if(D)closeD();openD('wbuch','')};
{const _m=DLG.menu;DLG.menu=v=>{const h=_m(v);return h.replace('<button class="px" data-a="env">','<button class="px" data-a="wbuch">Entdeckerbuch</button><button class="px" data-a="env">')}}
/* ---------- kleine Tiere ---------- */
function wDuck(x,y,now,ph){const b=Math.sin(now/500+ph);X.fillStyle='rgba(255,255,255,.35)';X.fillRect(Math.round(x-5),Math.round(y+2),10,1);E(X,'#e8e0c8',x,y,4,2.4);E(X,'#3a7a4a',x+3,y-2,2,2);dot(X,'#e8a33a',x+5,y-2+(b>0?0:1),2,1)}
function wButterfly(x,y,now,ph,col){const f=Math.floor(now/120+ph)%2;dot(X,col,x-(f?2:1),y,f?2:1,2);dot(X,col,x+1,y,f?2:1,2);dot(X,'#2a2a2a',x,y,1,2)}
function wGull(x,y,now,ph){const f=Math.floor(now/200+ph)%2;St(X,'#f4f4f4',1.4,f?[x-5,y,x-2,y-2,x,y]:[x-5,y-2,x-2,y,x,y]);St(X,'#f4f4f4',1.4,f?[x,y,x+2,y-2,x+5,y]:[x,y,x+2,y,x+5,y-2])}
{const st=document.createElement('style');st.textContent=`.wpop{position:fixed;left:50%;top:18%;transform:translate(-50%,-10px);opacity:0;transition:.5s;background:#2e1c10;color:#f2d98a;border:2px solid #c9a040;padding:6px 14px;z-index:60;text-align:center;pointer-events:none;max-width:80vw}.wpop b{display:block;font-size:15px;letter-spacing:1px}.wpop span{font-size:12px;color:#f4e3c1}.wpop.on{opacity:1;transform:translate(-50%,0)}
.wbl{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:8px}.wb{border:1px solid rgba(0,0,0,.2);padding:4px 6px;font-size:12px;opacity:.6}.wb b{display:block}.wb.on{opacity:1;background:rgba(201,160,64,.14);border-color:#c9a040}`;document.head.appendChild(st)}
