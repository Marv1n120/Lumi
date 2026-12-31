/* ===================================================================================
   HAUSBAUKASTEN: eigenständige Gebäude im Stil der Dorfhäuser.
   Dachformen: sattel (Traufe vorn), giebel (Giebel vorn), kreuz, walm, mansarde, reet, scheune, pult
   Wände: putz, siding (Holzverkleidung waagerecht), brett (senkrecht), ziegel, stein, fw (Fachwerk)
   =================================================================================== */
function hxm(c,f){const n=parseInt(c.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;if(f>=1){r+=(255-r)*(f-1);g+=(255-g)*(f-1);b+=(255-b)*(f-1)}else{r*=f;g*=f;b*=f}return`rgb(${r|0},${g|0},${b|0})`}
function hClip(x,pts,fn){x.save();x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.closePath();x.clip();fn();x.restore()}
function hBox(pts){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<pts.length;i+=2){a=Math.min(a,pts[i]);c=Math.max(c,pts[i]);b=Math.min(b,pts[i+1]);d=Math.max(d,pts[i+1])}return[Math.floor(a),Math.floor(b),Math.ceil(c),Math.ceil(d)]}
/* Dachfläche mit Material */
function hRoof(x,pts,col,m,seed,S,dir){const[a,b,c,d]=hBox(pts),r=rng(seed||7),wi=S==='wi';
 hClip(x,pts,()=>{Rr(x,col,a,b,c-a,d-b);
  if(m==='reet'){for(let i=a;i<c;i++)for(let j=b;j<d;j+=2){const v=hdH(i,j>>1,seed||3);if(v<.25)dot(x,hxm(col,.78),i,j,1,2);else if(v>.85)dot(x,hxm(col,1.18),i,j,1,2)}for(let j=b+8;j<d;j+=9){Rr(x,hxm(col,.72),a,j,c-a,1);Rr(x,hxm(col,1.1),a,j+1,c-a,1)}Rr(x,hxm(col,.6),a,d-3,c-a,3)}
  else if(m==='blech'){for(let i=a;i<c;i+=5){Rr(x,hxm(col,1.15),i,b,1,d-b);Rr(x,hxm(col,.8),i+3,b,1,d-b)}}
  else{const rh=m==='schiefer'?4:5,tw=m==='schiefer'?6:7;for(let j=d-1,row=0;j>b-rh;j-=rh,row++){const off=row%2?tw/2:0;Rr(x,hxm(col,.62),a,j,c-a,1);Rr(x,hxm(col,1.16),a,j-rh+1,c-a,1);
   for(let i=a-off;i<c;i+=tw){Rr(x,hxm(col,.7),Math.round(i),j-rh+1,1,rh-1);const q=r();if(q<.18)Rr(x,hxm(col,.88),Math.round(i)+1,j-rh+2,tw-2,rh-3);else if(q>.9)Rr(x,hxm(col,1.1),Math.round(i)+1,j-rh+2,tw-2,rh-3);if(m!=='schiefer')dot(x,hxm(col,1.25),Math.round(i)+2,j-rh+2,tw-4,1)}}}
  // Licht von links oben
  if(dir!=null){x.fillStyle=dir<0?'rgba(255,255,255,.07)':'rgba(0,0,0,.12)';x.fillRect(a,b,c-a,d-b)}
  if(wi){for(let j=b;j<d;j+=1){const t=(j-b)/(d-b);if(t<.82)for(let i=a;i<c;i++){if(hdH(i,j,77)<.9-t*.25)dot(x,t>.7?'#dfe8f2':'#f4f8fc',i,j)}}}});
 // Kante
 x.strokeStyle=hxm(col,.5);x.lineWidth=1;x.beginPath();x.moveTo(pts[0]+.5,pts[1]+.5);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i]+.5,pts[i+1]+.5);x.closePath();x.stroke()}
/* Wand mit Material */
function hWall(x,L,T,W,H,m,col,seed,o={}){const r=rng(seed||5);Rr(x,col,L,T,W,H);
 if(m==='siding'){for(let j=T+3;j<T+H;j+=4){Rr(x,hxm(col,.86),L,j,W,1);Rr(x,hxm(col,1.06),L,j+1,W,1)}}
 else if(m==='brett'){for(let i=L+2;i<L+W;i+=5){Rr(x,hxm(col,.8),i,T,1,H);Rr(x,hxm(col,1.1),i+1,T,1,H)}for(let k=0;k<W*H/30;k++)dot(x,hxm(col,.9),L+r()*W|0,T+r()*H|0,1,2)}
 else if(m==='ziegel'){Rr(x,hxm(col,.72),L,T,W,H);for(let j=T,row=0;j<T+H;j+=4,row++){for(let i=L-(row%2?4:0);i<L+W;i+=8){const q=r(),c2=q<.2?hxm(col,.9):q>.85?hxm(col,1.08):col;Rr(x,c2,Math.max(L,i),j,Math.min(7,L+W-Math.max(L,i),i+7-L),3);if(q>.95)dot(x,hxm(col,1.2),i+2,j,3,1)}}}
 else if(m==='stein'){Rr(x,hxm(col,.66),L,T,W,H);for(let j=T,row=0;j<T+H;row++){const h=4+(r()*3|0);let i=L-(r()*6|0);while(i<L+W){const w=6+(r()*8|0),a=Math.max(L,i),b=Math.min(L+W,i+w-1);if(b>a){const q=r();Rr(x,q<.3?hxm(col,.88):q>.8?hxm(col,1.1):col,a,j,b-a,h-1);Rr(x,hxm(col,1.18),a,j,b-a,1)}i+=w}j+=h}}
 else{for(let k=0;k<W*H/7;k++){const a=L+r()*W|0,b=T+r()*H|0;dot(x,r()<.5?hxm(col,.95):hxm(col,1.04),a,b,1,1)}}
 if(m==='fw'){const bc=o.bc||'#5a3a22',fl=o.fl||[];Rr(x,bc,L,T,2,H);Rr(x,bc,L+W-2,T,2,H);Rr(x,bc,L,T,W,2);fl.forEach(y=>Rr(x,bc,L,T+y,W,2));
  (o.posts||[]).forEach(p=>Rr(x,bc,L+p,T,2,H));(o.br||[]).forEach(([p,y0,y1,d])=>{x.strokeStyle=bc;x.lineWidth=2;x.beginPath();x.moveTo(L+p,T+y1);x.lineTo(L+p+d,T+y0);x.stroke()});
  for(let j=T;j<T+H;j+=3)for(let i=L;i<L+W;i+=3)if(hdH(i,j,seed)<.05)dot(x,'rgba(0,0,0,.06)',i,j,2,2)}
 // Sockel und Schatten unten
 Rr(x,'rgba(0,0,0,.10)',L,T,W,2);Rr(x,'rgba(0,0,0,.08)',L,T+H-10,W,10);Rr(x,'#8a8070',L-1,T+H-4,W+2,4);for(let i=L;i<L+W;i+=7)dot(x,'#6e6658',i,T+H-4,1,4);Rr(x,'#a89e8c',L-1,T+H-4,W+2,1)}
/* Fenster */
function hWin(x,X,Y,w,h,o={},S){const fc=o.fc||'#f4f0e6',dk='#3a2a20',gl=o.gl||'#a8d4ec';
 if(o.sh){Rr(x,hxm(o.sh,.7),X-6,Y-1,5,h+2);Rr(x,o.sh,X-6,Y,4,h);Rr(x,hxm(o.sh,.7),X+w+1,Y-1,5,h+2);Rr(x,o.sh,X+w+2,Y,4,h);for(let j=Y+2;j<Y+h-1;j+=3){Rr(x,hxm(o.sh,.75),X-5,j,2,1);Rr(x,hxm(o.sh,.75),X+w+3,j,2,1)}}
 if(o.t==='rund'){E(x,dk,X+w/2,Y+h/2,w/2+1,h/2+1);E(x,fc,X+w/2,Y+h/2,w/2,h/2);E(x,gl,X+w/2,Y+h/2,w/2-1.5,h/2-1.5);Rr(x,fc,X+w/2-.5,Y+1,1,h-2);Rr(x,fc,X+1,Y+h/2-.5,w-2,1);dot(x,'#fff',X+w/2-3,Y+h/2-3,2,1);return}
 if(o.t==='bogen'){E(x,dk,X+w/2,Y+w/2,w/2+1,w/2+1);E(x,fc,X+w/2,Y+w/2,w/2,w/2);E(x,gl,X+w/2,Y+w/2,w/2-1.5,w/2-1.5)}
 Rr(x,dk,X-1,Y+(o.t==='bogen'?w/2:0)-1,w+2,h-(o.t==='bogen'?w/2:0)+2);Rr(x,fc,X,Y+(o.t==='bogen'?w/2:0),w,h-(o.t==='bogen'?w/2:0));Rr(x,gl,X+1,Y+(o.t==='bogen'?w/2:1),w-2,h-(o.t==='bogen'?w/2:0)-2);
 // Spiegelung, Vorhang, Licht
 x.fillStyle='rgba(255,255,255,.55)';for(let k=0;k<3;k++)x.fillRect(X+2+k,Y+h-4-k*2,1,1);Rr(x,'rgba(255,255,255,.35)',X+1,Y+1,w-2,1);Rr(x,hxm(gl,.8),X+1,Y+h-3,w-2,1);
 if(o.cu){Rr(x,o.cu,X+1,Y+1,2,h-3);Rr(x,o.cu,X+w-3,Y+1,2,h-3)}
 // Sprossen
 const nx=o.nx!=null?o.nx:(w>16?2:1),ny=o.ny!=null?o.ny:1;for(let i=1;i<=nx;i++)if(i<nx+0&&nx>0)Rr(x,fc,X+Math.round(w*i/(nx)),Y+1,1,h-2);if(nx>=1)Rr(x,fc,X+Math.round(w/2)-0,Y+1,1,h-2);for(let j=1;j<=ny;j++)Rr(x,fc,X+1,Y+Math.round(h*j/(ny+1)),w-2,1);
 // Fensterbank, Blumenkasten
 Rr(x,'#c8c0b0',X-2,Y+h,w+4,2);Rr(x,'rgba(0,0,0,.18)',X-1,Y+h+2,w+2,1);
 if(o.box&&S!=='wi'){Rr(x,o.boxc||'#8a5a34',X-1,Y+h+2,w+2,4);Rr(x,'#6b4428',X-1,Y+h+5,w+2,1);const fl=['#e8556a','#f2c94c','#f4f0e9','#c9a6d8','#e8939e'];for(let i=X;i<X+w;i+=2){dot(x,'#3d7a34',i,Y+h,1,2);dot(x,fl[(i*7+Y)%fl.length],i,Y+h-1,1,1)}}}
/* Tür */
function hDoor(x,X,Y,o={},S){const w=o.w||12,h=o.h||18,c=o.c||'#4f7f5a',dk='#3a2418';
 if(o.t==='scheune'){Rr(x,dk,X-1,Y-1,w+2,h+1);Rr(x,c,X,Y,w,h);for(let i=X+2;i<X+w;i+=4)Rr(x,hxm(c,.8),i,Y,1,h);St(x,'#f4f0e6',1.5,[X+1,Y+1,X+w/2-1,Y+h-1]);St(x,'#f4f0e6',1.5,[X+w/2-1,Y+1,X+1,Y+h-1]);St(x,'#f4f0e6',1.5,[X+w/2+1,Y+1,X+w-1,Y+h-1]);St(x,'#f4f0e6',1.5,[X+w-1,Y+1,X+w/2+1,Y+h-1]);Rr(x,'#f4f0e6',X,Y,w,1.5);Rr(x,'#f4f0e6',X+w/2-.5,Y,1,h);Rr(x,'#f4f0e6',X,Y+h-2,w,1.5);return}
 if(o.t==='tor'){Rr(x,dk,X-1,Y-1,w+2,h+1);Rr(x,'#d8d4cc',X,Y,w,h);for(let j=Y+3;j<Y+h;j+=4){Rr(x,'#b8b4ac',X,j,w,1);Rr(x,'#f0ece4',X,j+1,w,1)}Rr(x,'#8a8680',X+w/2-3,Y+h-6,6,1);return}
 if(o.t==='bogen'){E(x,dk,X+w/2,Y+w/2,w/2+1,w/2+1);E(x,c,X+w/2,Y+w/2,w/2,w/2)}
 Rr(x,dk,X-1,Y+(o.t==='bogen'?w/2:-1),w+2,h-(o.t==='bogen'?w/2:-1));Rr(x,c,X,Y+(o.t==='bogen'?w/2:0),w,h-(o.t==='bogen'?w/2:0));
 if(o.t==='doppel'){Rr(x,dk,X+w/2-.5,Y,1,h);Rr(x,hxm(c,1.2),X+2,Y+3,w/2-4,h-8);Rr(x,hxm(c,1.2),X+w/2+2,Y+3,w/2-4,h-8);Rr(x,'#bfe0f0',X+2,Y+3,w/2-4,5);Rr(x,'#bfe0f0',X+w/2+2,Y+3,w/2-4,5)}
 else{Rr(x,hxm(c,1.15),X+2,Y+(o.t==='bogen'?4:2),w-4,1);Rr(x,'#bfe0f0',X+3,Y+(o.t==='bogen'?3:3),w-6,4);Rr(x,hxm(c,.85),X+2,Y+9,w-4,4);Rr(x,hxm(c,.85),X+2,Y+14,w-4,2);Rr(x,hxm(c,1.12),X+2,Y+9,w-4,1)}
 dot(x,'#f2c94c',X+w-3,Y+h/2+1,1,2);Rr(x,'#9a9488',X-3,Y+h,w+6,2);Rr(x,'#b8b2a4',X-3,Y+h,w+6,1);
 if(o.lamp){Rr(x,'#2a2a30',X+w+3,Y+1,3,5);Rr(x,'#ffe08a',X+w+4,Y+2,1,3)}if(o.nr){Rr(x,'#2a4a70',X-6,Y+2,4,4);dot(x,'#fff',X-5,Y+3,2,2)}}
/* Schornstein */
function hChim(x,X,Y,h,S){Rr(x,'rgba(0,0,0,.2)',X+6,Y+2,2,h-2);Rr(x,'#8a3a2a',X,Y,7,h);for(let j=Y+2;j<Y+h;j+=3)for(let i=X+((j/3|0)%2?0:2);i<X+7;i+=4)Rr(x,'#6a2a1e',i,j,1,1);for(let j=Y+3;j<Y+h;j+=3)Rr(x,'#a8483a',X,j,7,1);Rr(x,'#4a4a4a',X-1,Y-2,9,3);Rr(x,'#6a6a6a',X-1,Y-2,9,1);if(S==='wi')Rr(x,'#f4f8fc',X-1,Y-4,9,2)}
/* Gaube */
function hDormer(x,cx,B,S,rc,wc,m){const w=16,h=11;Rr(x,'rgba(0,0,0,.25)',cx-w/2-1,B-h+3,w+2,h-1);Rr(x,wc||'#f4f0e6',cx-w/2+1,B-h,w-2,h);hWin(x,cx-4,B-h+3,8,7,{nx:1,ny:0},S);hRoof(x,[cx-w/2-2,B-h+1,cx+w/2+2,B-h+1,cx,B-h-8],rc,m||'ziegel',cx,S);Rr(x,'#f4f0e6',cx-w/2-2,B-h,w+4,1)}
/* Efeu */
function hIvy(x,X,Y0,Y1,r,S){if(S==='wi')return;const c1=S==='he'?'#a4502a':'#2f6234',c2=S==='he'?'#d0802a':'#5a9a44';for(let j=Y1;j>Y0;j-=2){const a=X+Math.round(Math.sin(j/5)*2);dot(x,c1,a,j,2,2);dot(x,c2,a,j,1,1);if(r()<.5){dot(x,c1,a-3,j-1,2,2);dot(x,c2,a-3,j-1,1,1)}if(r()<.3)dot(x,c1,a+3,j+1,2,2)}}
/* Regenrinne */
function hGutter(x,L,T,W,H,side){Rr(x,'#8a8f9a',L-3,T-1,W+6,2);dot(x,'#c8ced8',L-3,T-1,W+6,1);const px=side<0?L-3:L+W;Rr(x,'#7a7f8a',px,T,3,H);dot(x,'#b8bec8',px,T,1,H);for(let j=T+6;j<T+H;j+=12)Rr(x,'#5a5f6a',px-1,j,5,1);Rr(x,'#7a7f8a',px+(side<0?-2:0),T+H-3,5,3)}
/* ---------------- Gebäude ---------------- */
const HAUSC={};
function hausC(o,S){S=S||season();const k=(o.id||JSON.stringify(o).length)+S;if(HAUSC[k])return HAUSC[k];const r=rng(o.seed||31);
 const w=o.w,h=o.h,rh=o.rh||Math.round(w*.42),ax=o.anx?o.anx.w:0,pad=14,W=w+pad*2+ax,top=o.top||12,Hc=top+rh+h+10,c=cv(W,Hc),x=c.getContext('2d');
 const L=pad+(o.anx&&o.anx.side<0?ax:0),T=top+rh,B=T+h;o._L=L;o._T=T;o._B=B;
 // Schatten
 x.fillStyle='rgba(20,30,10,.22)';x.fillRect(L-3,B,w+6+(o.anx&&o.anx.side>0?ax:0),4);x.fillStyle='rgba(20,30,10,.11)';x.fillRect(L-5,B+4,w+10,3);
 // Anbau
 if(o.anx){const a=o.anx,aL=a.side>0?L+w:L-ax,aT=B-a.h;hWall(x,aL,aT,ax,a.h,a.m||'brett',a.c||'#8a6a4a',o.seed+3);hRoof(x,a.side>0?[aL-1,aT,aL+ax+3,aT,aL+ax+3,aT-6,aL-1,aT-12]:[aL-3,aT,aL+ax+1,aT,aL+ax+1,aT-12,aL-3,aT-6],a.rc||'#5a5a5a',a.rm||'blech',o.seed+4,S,0);
  if(a.door)hDoor(x,aL+ax/2-(a.door.w||12)/2,B-(a.door.h||18)-2,a.door,S);if(a.win)hWin(x,aL+ax/2-5,aT+6,10,8,{nx:1},S)}
 const wc=o.wc||'#efe2c8',rc=o.rc||'#a8483a',rm=o.rm||'ziegel';
 // Dach hinten (für Satteldach/Walm etc.)
 const rt=o.roof||'sattel';
 const ov=5;
 if(rt==='sattel'){hWall(x,L,T,w,h,o.wm||'putz',wc,o.seed,o);hRoof(x,[L-ov,T+1,L+w+ov,T+1,L+w-10,T-rh,L+10,T-rh],rc,rm,o.seed,S,-1)}
 else if(rt==='walm'){hWall(x,L,T,w,h,o.wm||'putz',wc,o.seed,o);hRoof(x,[L-ov,T+1,L+w+ov,T+1,L+w-rh*.9,T-rh,L+rh*.9,T-rh],rc,rm,o.seed,S,-1)}
 else if(rt==='giebel'){hRoof(x,[L-ov-2,T+2,L+w+ov+2,T+2,L+w/2,T-rh-2],rc,rm,o.seed,S,null);hWall(x,L,T,w,h,o.wm||'putz',wc,o.seed,o);const gi=6;hClip(x,[L+gi,T+1,L+w-gi,T+1,L+w/2,T-rh+gi+2],()=>{hWall(x,L,T-rh,w,rh+2,o.gm||o.wm||'siding',o.gc||wc,o.seed+9,{})});St(x,o.tc||'#f4f0e6',2,[L+gi-1,T,L+w/2,T-rh+gi+1]);St(x,o.tc||'#f4f0e6',2,[L+w/2,T-rh+gi+1,L+w-gi+1,T]);Rr(x,o.tc||'#f4f0e6',L-1,T,w+2,2)}
 else if(rt==='kreuz'){const gw=o.gw||Math.round(w*.45),gx=L+w-gw;hWall(x,L,T,w,h,o.wm||'putz',wc,o.seed,o);hRoof(x,[L-ov,T+1,gx+4,T+1,gx+4,T-rh*.7,L+10,T-rh*.7],rc,rm,o.seed,S,-1);hRoof(x,[gx-4,T+2,L+w+ov+1,T+2,gx+gw/2,T-rh-2],rc,rm,o.seed+1,S,1);hClip(x,[gx+3,T+1,L+w-3,T+1,gx+gw/2,T-rh+6],()=>hWall(x,gx,T-rh,gw,rh+2,o.gm||'siding',o.gc||wc,o.seed+9,{}));St(x,o.tc||'#f4f0e6',2,[gx+2,T,gx+gw/2,T-rh+5]);St(x,o.tc||'#f4f0e6',2,[gx+gw/2,T-rh+5,L+w-2,T])}
 else if(rt==='mansarde'){hWall(x,L,T,w,h,o.wm||'putz',wc,o.seed,o);const m1=Math.round(rh*.65);hRoof(x,[L-ov,T+1,L+w+ov,T+1,L+w-2,T-m1,L+2,T-m1],rc,rm,o.seed,S,-1);hRoof(x,[L+1,T-m1+1,L+w-1,T-m1+1,L+w-18,T-rh,L+18,T-rh],hxm(rc,.9),rm,o.seed+2,S,0);Rr(x,'#e8e0d0',L,T-m1,w,2)}
 else if(rt==='reet'){hWall(x,L,T,w,h,o.wm||'fw',wc,o.seed,o);hRoof(x,[L-ov-3,T+3,L+w+ov+3,T+3,L+w-4,T-rh*.55,L+w-22,T-rh,L+22,T-rh,L+4,T-rh*.55],rc,'reet',o.seed,S,null);Rr(x,hxm(rc,.55),L-ov-3,T+1,w+2*ov+6,3);Rr(x,'#5a3a22',L+w/2-1,T-rh-3,2,4)}
 else if(rt==='scheune'){hWall(x,L,T,w,h,o.wm||'brett',wc,o.seed,o);const k1=rh*.45;hRoof(x,[L-ov,T+1,L+w+ov,T+1,L+w-4,T-k1,L+4,T-k1],rc,rm,o.seed,S,-1);hRoof(x,[L+3,T-k1+1,L+w-3,T-k1+1,L+w-22,T-rh,L+22,T-rh],hxm(rc,1.08),rm,o.seed+2,S,0)}
 else if(rt==='pult'){hWall(x,L,T,w,h,o.wm||'brett',wc,o.seed,o);hRoof(x,[L-ov,T+1,L+w+ov,T+1,L+w+ov,T-rh*.4,L-ov,T-rh],rc,rm,o.seed,S,-1)}
 // Gauben, Schornstein
 (o.dorm||[]).forEach(dx=>hDormer(x,L+dx,T-4,S,rc,o.dwc||'#f4f0e6',rm==='reet'?'ziegel':rm));
 (o.chim||[]).forEach(([dx,dy])=>hChim(x,L+dx,T-rh+(dy||0),Math.max(10,rh*.45),S));
 // Dachfenster im Giebel
 (o.gwin||[]).forEach(g=>hWin(x,L+g.x,T-g.y,g.w||9,g.h||9,{...g},S));
 // Erker
 if(o.erk){const e=o.erk,eL=L+e.x,eT=T+e.y;Rr(x,'rgba(0,0,0,.2)',eL-1,eT,e.w+3,e.h+2);hWall(x,eL,eT,e.w,e.h,e.m||'putz',e.c||hxm(wc,1.05),o.seed+5,{});Rr(x,hxm(e.c||wc,.85),eL,eT,2,e.h);Rr(x,hxm(e.c||wc,.75),eL+e.w-2,eT,2,e.h);hWin(x,eL+3,eT+4,e.w-6,e.h-12,{nx:2,ny:1,box:1,cu:e.cu},S);hRoof(x,[eL-2,eT+1,eL+e.w+2,eT+1,eL+e.w-2,eT-6,eL+2,eT-6],o.erc||rc,'blech',o.seed+6,S,-1)}
 // Fenster
 (o.win||[]).forEach(f=>hWin(x,L+f.x,T+f.y,f.w||12,f.h||12,f,S));
 // Tür
 if(o.door){const d=o.door;hDoor(x,L+d.x,B-(d.h||18)-2,d,S)}
 // Vordach / Veranda
 if(o.porch){const p=o.porch,pL=L+p.x0,pR=L+p.x1,pT=B-(p.h||24);hRoof(x,[pL-3,pT+1,pR+3,pT+1,pR,pT-6,pL,pT-6],p.rc||rc,p.rm||'blech',o.seed+8,S,-1);[pL,pR-3].concat(p.mid?[(pL+pR)/2-1]:[]).forEach(a=>{Rr(x,p.pc||'#f4f0e6',a,pT+1,3,B-pT-1);Rr(x,'rgba(0,0,0,.15)',a+2,pT+1,1,B-pT-1)});if(p.rail){Rr(x,p.pc||'#f4f0e6',pL,B-8,(pR-pL)/2-7,2);Rr(x,p.pc||'#f4f0e6',(pL+pR)/2+7,B-8,(pR-pL)/2-7,2);for(let i=pL;i<pR;i+=4)if(Math.abs(i-(pL+pR)/2)>8)Rr(x,p.pc||'#f4f0e6',i,B-8,1,7)}Rr(x,'#9a8f80',pL-2,B-2,pR-pL+4,3)}
 // Balkon
 if(o.balk){const b=o.balk;Rr(x,'rgba(0,0,0,.2)',L+b.x0,T+b.y+1,b.x1-b.x0,3);Rr(x,'#7a6a5a',L+b.x0,T+b.y-1,b.x1-b.x0,2);for(let i=L+b.x0;i<L+b.x1;i+=3)Rr(x,b.c||'#f4f0e6',i,T+b.y-9,1,8);Rr(x,b.c||'#f4f0e6',L+b.x0,T+b.y-10,b.x1-b.x0,2);if(S!=='wi')for(let i=L+b.x0+2;i<L+b.x1-2;i+=5)dot(x,['#e8556a','#f2c94c','#f4f0e9'][(i/5|0)%3],i,T+b.y-11,2,2)}
 // Rinne, Efeu, Schild
 if(o.gut!==0&&rt!=='reet'&&rt!=='giebel'&&rt!=='scheune')hGutter(x,L,T,w,h,o.gut||1);
 if(o.ivy)o.ivy.forEach(([a,y0])=>hIvy(x,L+a,T+(y0||4),B-3,r,S));
 if(o.sign){const t=o.sign,tw=t.length*4+10,sx=L+(o.signx!=null?o.signx:w/2)-tw/2,sy=T+(o.signy!=null?o.signy:2);Rr(x,'rgba(0,0,0,.25)',sx+1,sy+1,tw,9);Rr(x,o.signc||'#5a3820',sx,sy,tw,9);Rr(x,o.signb||'#f4e3c1',sx+1,sy+1,tw-2,7);const tc=wTxtC(t);x.drawImage(tc,sx+1,sy)}
 if(o.extra)o.extra(x,L,T,w,h,B,S,r);
 return HAUSC[k]=c}
/* ---------------- Gebäude im Dorf ---------------- */
const HBAU={
 wagner:{id:'wagner',seed:41,w:92,h:62,rh:40,roof:'sattel',rc:'#a8483a',wm:'fw',wc:'#f2e8d4',fl:[30],posts:[30,62],br:[[2,32,60,12],[90,32,60,-12],[2,2,28,10],[90,2,28,-10]],bc:'#5a3a22',
  win:[{x:12,y:7,w:12,h:13,sh:'#3d6a4a',box:1},{x:40,y:7,w:12,h:13,box:1,cu:'#f4e3d4'},{x:70,y:7,w:12,h:13,sh:'#3d6a4a',box:1},{x:12,y:37,w:12,h:12,sh:'#3d6a4a'},{x:70,y:37,w:12,h:12,sh:'#3d6a4a'}],
  door:{x:40,w:13,h:20,t:'bogen',c:'#6b4428',lamp:1,nr:1},chim:[[66,4]],dorm:[46],ivy:[[1,30]],gut:1,
  anx:{side:1,w:34,h:34,m:'brett',c:'#8a6440',rc:'#6a6a6a',rm:'blech',door:{t:'doppel',w:20,h:22,c:'#7a5a3a'}},extra:(x,L,T,w,h,B,S)=>{const tc=wTxtC('HOLZ'),sx=L+w+17-tc.width/2,sy=B-34;Rr(x,'#5a3820',sx-1,sy-1,tc.width+2,10);Rr(x,'#f4e3c1',sx,sy,tc.width,8);x.drawImage(tc,sx,sy)}},
 reuter:{id:'reuter',seed:53,w:84,h:64,rh:30,roof:'walm',rc:'#4a5060',rm:'schiefer',wm:'ziegel',wc:'#a85a42',
  win:[{x:8,y:8,w:13,h:14,fc:'#f4f0e6',box:1},{x:63,y:8,w:13,h:14,box:1},{x:35,y:8,w:14,h:14,cu:'#e8d0b0'},{x:8,y:38,w:13,h:14}],
  erk:{x:52,y:32,w:28,h:30},erc:'#5a6070',door:{x:30,w:13,h:20,c:'#2a4a70',lamp:1,nr:1},porch:{x0:26,x1:48,h:26,rc:'#4a5060',pc:'#f4f0e6'},dorm:[42],chim:[[10,6],[66,6]],gut:-1},
 behrendt:{id:'behrendt',seed:67,w:74,h:50,rh:44,roof:'giebel',rc:'#3a3a40',rm:'schiefer',wm:'brett',wc:'#9a3a2a',gm:'brett',gc:'#9a3a2a',tc:'#f4f0e6',
  win:[{x:8,y:8,w:13,h:14,fc:'#f4f0e6'},{x:53,y:8,w:13,h:14,fc:'#f4f0e6'}],gwin:[{x:32,y:26,w:10,h:10,t:'rund'}],door:{x:31,w:12,h:19,c:'#f4f0e6',nr:1},
  porch:{x0:2,x1:72,h:22,rc:'#3a3a40',pc:'#f4f0e6',rail:1,mid:1},extra:(x,L,T,w,h,B)=>{Rr(x,'#f4f0e6',L,T,2,h);Rr(x,'#f4f0e6',L+w-2,T,2,h)}},
 kita:{id:'kita',seed:79,w:124,h:44,rh:34,roof:'walm',rc:'#c8742c',rm:'ziegel',wm:'putz',wc:'#f2dc8a',
  win:[{x:8,y:10,w:18,h:16,fc:'#e8556a'},{x:32,y:10,w:18,h:16,fc:'#4f7fc0'},{x:76,y:10,w:18,h:16,fc:'#5fa444'},{x:100,y:10,w:18,h:16,fc:'#c9a6d8'}],
  dorm:[30,94],door:{x:54,w:16,h:20,t:'doppel',c:'#4f7fc0'},porch:{x0:50,x1:74,h:25,rc:'#c8462c',rm:'blech',pc:'#f2c94c'},sign:'KITA PUSTEBLUME',signy:-12,signc:'#4f7fc0',
  extra:(x,L,T,w,h,B,S,r)=>{const C=['#e8556a','#4f7fc0','#5fa444','#f2c94c','#c9a6d8'];for(let i=0;i<14;i++){const a=L+6+r()*(w-12),b=T+32+r()*6;if(a>L+48&&a<L+76)continue;const c=C[i%5];dot(x,c,a,b,3,3);dot(x,c,a-1,b-2,1,2);dot(x,c,a+1,b-2,1,2);dot(x,c,a+3,b-1,1,2)}for(let i=0;i<5;i++){const a=L+10+i*24;E(x,C[i],a,T-1,3,3);Rr(x,'#5a3820',a,T-1,1,6)}}},
 verein:{id:'verein',seed:83,w:92,h:34,rh:22,roof:'pult',rc:'#4a4a50',rm:'blech',wm:'brett',wc:'#4f7a52',
  win:[{x:8,y:8,w:24,h:12,fc:'#f4f0e6',nx:3},{x:60,y:8,w:24,h:12,fc:'#f4f0e6',nx:3}],door:{x:40,w:13,h:19,c:'#f4f0e6'},sign:'SPORTVEREIN',signy:-16,signc:'#2a4a2a',
  extra:(x,L,T,w,h,B,S)=>{for(let i=0;i<w;i+=6)Pg(x,i%12?'#f4f0e6':'#c8462c',[L+i,T+1,L+i+6,T+1,L+i+6,T+5,L+i+3,T+7,L+i,T+5]);Rr(x,'#6b4428',L+w+3,B-12,2,12);Rr(x,'#6b4428',L+w+12,B-12,2,12);Rr(x,'#8a5a34',L+w+1,B-13,16,3)}},
 hof:{id:'hof',seed:97,w:132,h:46,rh:44,roof:'reet',rc:'#9a8858',wm:'fw',wc:'#f4ead2',fl:[22],posts:[22,44,88,110],br:[[2,2,20,18],[130,2,20,-18],[46,2,20,18],[86,2,20,-18]],bc:'#4a2c18',
  win:[{x:6,y:25,w:12,h:12,sh:'#3d6a4a',box:1},{x:28,y:25,w:12,h:12,sh:'#3d6a4a',box:1},{x:92,y:25,w:12,h:12,sh:'#3d6a4a',box:1},{x:114,y:25,w:12,h:12,sh:'#3d6a4a',box:1},{x:28,y:5,w:10,h:10},{x:94,y:5,w:10,h:10}],
  door:{x:56,w:20,h:22,t:'doppel',c:'#3d6a4a',lamp:1},sign:'HOF SOMMERFELD',signy:-8,
  extra:(x,L,T,w,h,B,S)=>{Rr(x,'#5a3a22',L+w/2-14,T-30,28,2);St(x,'#5a3a22',2,[L+w/2-12,T-30,L+w/2,T-36]);St(x,'#5a3a22',2,[L+w/2+12,T-30,L+w/2,T-36])}},
 scheune:{id:'scheune',seed:101,w:88,h:46,rh:42,roof:'scheune',rc:'#5a4a40',rm:'schiefer',wm:'brett',wc:'#a83a2a',
  door:{x:28,w:32,h:34,t:'scheune',c:'#8a2a20'},gut:0,
  extra:(x,L,T,w,h,B,S)=>{Rr(x,'#f4f0e6',L,T,2,h);Rr(x,'#f4f0e6',L+w-2,T,2,h);Rr(x,'#3a2418',L+w/2-7,T-20,14,12);Rr(x,'#c8a040',L+w/2-6,T-14,12,6);for(let i=0;i<6;i++)Rr(x,'#e0c060',L+w/2-6+i*2,T-15+(i%2),1,4);Rr(x,'#f4f0e6',L+w/2-8,T-21,16,1);Rr(x,'#5a3820',L+w/2-1,T-24,2,4);Rr(x,'#3a2418',L+w/2-2,T-25,4,1)}},
 kapelle:{id:'kapelle',seed:113,w:44,h:38,rh:40,roof:'giebel',rc:'#4a4a52',rm:'schiefer',wm:'stein',wc:'#a8a49a',gm:'stein',gc:'#a8a49a',tc:'#8a8680',
  door:{x:15,w:14,h:22,t:'bogen',c:'#6b4428'},win:[{x:4,y:6,w:7,h:14,t:'bogen',gl:'#c9a6d8'},{x:33,y:6,w:7,h:14,t:'bogen',gl:'#e8a33a'}],gwin:[{x:18,y:22,w:8,h:8,t:'rund',gl:'#e8556a'}],gut:0,
  extra:(x,L,T,w,h,B,S)=>{const cx=L+w/2,ty=T-40-14;Rr(x,'#8a8680',cx-5,ty,10,14);Rr(x,'#3a3a40',cx-3,ty+3,6,7);Rr(x,'#c9a040',cx-2,ty+6,4,3);Pg(x,'#4a4a52',[cx-7,ty,cx+7,ty,cx,ty-10]);Rr(x,'#c9a040',cx,ty-16,1,7);Rr(x,'#c9a040',cx-2,ty-14,5,1)},top:28},
 imkerei:{id:'imkerei',seed:127,w:56,h:30,rh:22,roof:'pult',rc:'#6a5a3a',rm:'blech',wm:'brett',wc:'#e0b84a',win:[{x:6,y:6,w:12,h:10,fc:'#6b4428'}],door:{x:34,w:12,h:18,c:'#6b4428'},sign:'IMKEREI',signy:-14,gut:0,
  extra:(x,L,T,w,h,B,S)=>{for(let i=0;i<3;i++){const a=L+w+4+i*0,b=B-6-i*8;Rr(x,'#e8c86a',L+w+2,b-6,12,6);Rr(x,'#c9a040',L+w+2,b-3,12,1);Rr(x,'#8a5a34',L+w+1,b-7,14,2)}}},
 kalle:{id:'kalle',seed:139,w:58,h:36,rh:28,roof:'sattel',rc:'#5a6a7a',rm:'schiefer',wm:'stein',wc:'#b8b0a0',win:[{x:6,y:8,w:11,h:11,sh:'#4f7fc0',box:1},{x:42,y:8,w:11,h:11,sh:'#4f7fc0',box:1}],door:{x:23,w:12,h:19,c:'#4f7fc0',nr:1},chim:[[44,2]],ivy:[[2,6]],
  extra:(x,L,T,w,h,B,S)=>{Rr(x,'#6b4428',L+w+3,B-16,2,16);Rr(x,'#c8462c',L+w+1,B-17,8,5);for(let i=0;i<4;i++)Rr(x,'#e8e0c8',L+w+6+i*2,B-12+i,1,6)}},
 laube1:{id:'laube1',seed:151,w:30,h:20,rh:16,roof:'giebel',rc:'#7a4a2a',rm:'ziegel',wm:'brett',wc:'#5f8a3a',gm:'brett',gc:'#5f8a3a',door:{x:9,w:11,h:16,c:'#f4f0e6'},gut:0,top:4},
 laube2:{id:'laube2',seed:163,w:32,h:20,rh:12,roof:'pult',rc:'#4a4a50',rm:'blech',wm:'brett',wc:'#4f7fc0',win:[{x:3,y:5,w:8,h:7}],door:{x:16,w:10,h:16,c:'#f2c94c'},gut:0,top:4},
 laube3:{id:'laube3',seed:177,w:30,h:20,rh:14,roof:'sattel',rc:'#a8483a',wm:'putz',wc:'#f4f0e6',win:[{x:18,y:4,w:8,h:7,sh:'#3d6a4a'}],door:{x:4,w:10,h:16,c:'#3d6a4a'},gut:0,top:4},
 laube4:{id:'laube4',seed:181,w:28,h:20,rh:18,roof:'giebel',rc:'#c8742c',rm:'ziegel',wm:'brett',wc:'#c9a6d8',gm:'brett',gc:'#e8d8f0',door:{x:9,w:10,h:16,c:'#6a4a8a'},gut:0,top:4}};
