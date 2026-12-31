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
 x.putImageData(d,0,0)}catch(e){}const s2=cv(w+4,h+4),y=s2.getContext('2d');y.filter='blur(1.2px)';y.drawImage(s,2,2);SHDW.set(cn,s2);return s2}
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
  // Leute
  for(const id in WPL){const o=WPL[id];if(o.sc!==scene||(o.when&&!o.when()))continue;if(o.x<vx0||o.x>vx1)continue;try{const hc=hum(o.lk,0,'d');shDraw(hc,o.x,o.y-1,9,1,sun)}catch(e){}}
  // Spieler: weiche, längliche Form in Sonnenrichtung
  X.save();X.globalAlpha=sun.al*.9;X.fillStyle='#000';X.translate(P.x,P.y);X.transform(1,0,-sun.kx,sun.sy,0,0);X.beginPath();X.ellipse(0,-12,5,12,0,0,7);X.fill();X.restore();
 }catch(e){}}})}}
