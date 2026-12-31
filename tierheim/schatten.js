/* ===================================================================================
   SCHATTEN: Häuser, Bäume, Laternen, Leute und Tiere werfen echte Schatten auf den Boden.
   Richtung und Länge hängen von der Spieluhr ab (morgens nach links, mittags kurz, abends nach rechts).
   Der Schatten ist die Silhouette des Sprites, gestaucht und geschert, weich und halbdurchsichtig.
   =================================================================================== */
const SHDW=new WeakMap();
function shSil(cn){let s=SHDW.get(cn);if(s)return s;const w=cn.width,h=cn.height;s=cv(w,h);const x=s.getContext('2d');try{x.drawImage(cn,0,0);const d=x.getImageData(0,0,w,h),a=d.data;
 // Nur deckende Pixel zählen (eingebaute Bodenschatten fallen weg)
 for(let i=0;i<a.length;i+=4){const o=a[i+3]>150?255:0;a[i]=a[i+1]=a[i+2]=0;a[i+3]=o}
 // untere Zeilen (Bodenschatten-Ellipse) leeren
 x.putImageData(d,0,0);let bot=h-1;for(;bot>0;bot--){let f=0;for(let i=0;i<w;i++)if(a[(bot*w+i)*4+3]){f=1;break}if(f)break}s.__bot=bot}catch(e){s.__bot=h-1}const s2=cv(w+4,h+4),y=s2.getContext('2d');y.filter='blur(1.2px)';y.drawImage(s,2,2);s2.__bot=s.__bot;SHDW.set(cn,s2);return s2}
function shSun(){let h=8;try{h=(clk().m||0)/60}catch(e){}if(h<6||h>=21)return null;const t=(h-13.5)/7.5;/* -1 morgens .. 1 abends */
 const len=.38+Math.abs(t)*.42,kx=t*1.05,al=.26-Math.abs(t)*.06;return{kx,sy:len,al:Math.max(.12,al)}}
function shDraw(cn,bx,by,ax,cut,sun){const s=shSil(cn),h=cn.height;X.save();X.globalAlpha=sun.al;X.translate(bx,by);X.transform(1,0,-sun.kx,sun.sy,0,0);
 // gespiegelt nach oben: Sprite-Unterkante liegt auf dem Boden, Spitze zeigt weg vom Betrachter
 X.drawImage(s,0,0,cn.width+4,h-cut+3,-ax-2,-(h-cut)-2,cn.width+4,h-cut+3);X.restore()}
const SHTY={bush:1,tree:1,fir:1,bau:1,house:1,apfel:1,mill:1,vw:1,mf:1,pav:1,bh:1,lamp:1,vbbus:1};
{const _ml=moreList;moreList=function(list){_ml(list);const c=WLD[scene];if(!c||typeof G==='undefined'||G.shOff)return;const sun=shSun();if(!sun)return;
 const vx0=cam.x-160,vx1=cam.x+CW+160,vy0=cam.y-40,vy1=cam.y+CH+200;
 list.push({y:-99999,f:()=>{try{
  c.spr.forEach(p=>{if(!(SHTY[p.t]||p.shadow))return;if(p.x<vx0||p.x>vx1||p.y<vy0||p.y>vy1)return;if(p.if&&!p.if())return;const cn=sprCanvas(p);if(!cn)return;const w=cn.width,h=cn.height;
   const off=p.t==='house'?2:p.t==='bau'?10:3;const cut=p.t==='bau'?12:4;const ax=p.ax!=null?p.ax:w/2;shDraw(cn,Math.round(p.x),Math.round(p.y-h+off+h-cut),ax,cut,sun)});
 }catch(e){}}})}}

/* ===================================================================================
   SCHATTEN ÜBERALL
   - Alle Figuren und Tiere (Spieler, Leute, Besucher, Haustiere, Wildtiere) und Waldbäume
     bekommen beim Zeichnen ihren Schatten: draußen von der Sonne, nachts von nahen Laternen,
     drinnen weich von der Deckenlampe (kurz, nach rechts unten).
   - Möbel und Gegenstände (prop) in Räumen und im Hof bekommen beim Aufbau des Hintergrunds
     einen festen weichen Schatten (auch verschobene Möbel).
   =================================================================================== */
const SHOUT={hof:1,ort:1,wiese:1,wald:1,kueste:1,city:1,altstadt:1,kanal:1};
const shOut=()=>!!(SHOUT[scene]||(typeof WLD!=='undefined'&&WLD[scene]));
const SHIN={kx:.3,sy:.32,al:.2};
function shFor(fx,fy){if(!shOut())return SHIN;const s=shSun();if(s)return s;
 const L=(typeof LIGHTS!=='undefined'&&LIGHTS[scene])||[];let best=null,bd=1e9;for(const l of L){const d=Math.hypot(fx-l[0],fy-(l[1]+20));const R=(l[2]||30)*1.8;if(d<R&&d<bd){bd=d;best=[l,R]}}
 if(!best)return null;const[l,R]=best,dx=fx-l[0],dy=fy-(l[1]+20),n=Math.max(1,Math.hypot(dx,dy)),f=.5+.6*(bd/R);return{kx:dx/n*f,sy:Math.abs(dy/n)<.2?(dy<0?.2:-.2):-dy/n*f,al:.3*(1-bd/R)+.06}}
function shTag(fn,k){return function(){const c=fn.apply(this,arguments);if(c&&typeof c==='object'&&'width' in c)c.__sk=k;return c}}
if(typeof human==='function')human=shTag(human,'ch');if(typeof playerS==='function')playerS=shTag(playerS,'ch');if(typeof aSpr==='function')aSpr=shTag(aSpr,'an');
if(typeof aSprA==='function')aSprA=shTag(aSprA,'an');if(typeof wSpr==='function')wSpr=shTag(wSpr,'an');if(typeof wSprite==='function')wSprite=shTag(wSprite,'ob');
function shCast(img,dx,dy,dw,dh,sun){const s=shSil(img),sx=dw/img.width,sy0=dh/img.height,bot=(s.__bot!=null?s.__bot:img.height-1)+1;const fx=dx+dw/2,fy=dy+bot*sy0;
 X.save();X.globalAlpha=Math.min(.5,sun.al*(img.__sk==='ob'?1:1.8));X.translate(Math.round(fx),Math.round(fy));X.transform(1,0,-sun.kx,sun.sy,0,0);X.scale(sx,sy0);X.drawImage(s,0,0,img.width+4,bot+2,-img.width/2-2,-bot-1,img.width+4,bot+2);X.restore()}
{const _di=CanvasRenderingContext2D.prototype.drawImage;let busyS=0;
 CanvasRenderingContext2D.prototype.drawImage=function(img,a,b,c,d){
  try{if(!busyS&&img&&img.__sk&&typeof X!=='undefined'&&this===X&&(arguments.length===3||arguments.length===5)&&scene!=='td'&&!(typeof G!=='undefined'&&G&&G.shOff)){
   const w=arguments.length===5?c:img.width,h=arguments.length===5?d:img.height;const sun=shFor(a+w/2,b+h);if(sun){busyS=1;try{shCast(img,a,b,w,h,sun)}finally{busyS=0}}}
  // Möbel und Gegenstände beim Aufbau von Hintergründen
  else if(!busyS&&img&&img.__pn&&typeof X!=='undefined'&&this!==X&&this.canvas.width>=300&&arguments.length===3&&!SHNO[img.__pn]&&!(typeof G!=='undefined'&&G&&G.shOff)){
   let x0=a,y0=b,skip=0;if(typeof FREC!=='undefined'&&FREC&&this.canvas===FREC.c&&!FURX.includes(img.__pn)&&(FREC.s!=='hof'||FURH.includes(img.__pn))){const n=img.__pn,i=FREC.n[n]||0,k=n+'#'+i,o=furPos(FREC.s)[k];if(o){x0=o.x;y0=o.y}if(typeof BM!=='undefined'&&BM&&BM.fk===k&&BM.fs===FREC.s)skip=1}
   if(!skip){const s=shSil(img),bot=(s.__bot!=null?s.__bot:img.height-1)+1,out=FREC&&FREC.s==='hof'||this.canvas===(typeof RB!=='undefined'&&RB.hof),sn=out?{kx:.45,sy:.38,al:.22}:SHIN;
    busyS=1;try{this.save();this.globalAlpha=sn.al;this.translate(Math.round(x0+img.width/2),Math.round(y0+bot));this.transform(1,0,-sn.kx,sn.sy,0,0);_di.call(this,s,0,0,img.width+4,bot+2,-img.width/2-2,-bot-1,img.width+4,bot+2);this.restore()}finally{busyS=0}}}}catch(e){busyS=0}
  return _di.apply(this,arguments)}}
const SHNO={bowl:1,bowlW:1,rug:1,mouse:1,ball:1,bone:1,board:0};
