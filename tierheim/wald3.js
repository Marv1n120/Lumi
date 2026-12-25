/* ===== Wald mit Stimmung: dunkler Waldboden, Blätterdach, Nebel, Lichtstrahlen, fallendes Laub,
   leuchtende Pilze, Ruine, verlassene Försterhütte, Steinkreis, Raben, Wurzeln, Spinnweben ===== */
const W3={HUT:[560,150],RU:[140,440],SK:[1110,790]};
const W3GLOW=[[470,360],[650,250],[160,520],[930,480],[1210,420],[700,820],[380,700],[1010,700],[85,300],[880,130],[300,860],[1180,860]];
/* Plätze freimachen und den Wald dichter machen */
(()=>{const clr=[[W3.HUT,78],[W3.RU,88],[W3.SK,70]];const away=(x,y)=>clr.every(([c,r])=>Math.hypot(x-c[0],y-c[1])>r);
 for(let i=WT.length-1;i>=0;i--)if(!away(WT[i][0],WT[i][1]))WT.splice(i,1);for(let i=WX.length-1;i>=0;i--)if(!away(WX[i].x,WX[i].y))WX.splice(i,1);
 const r=rng(5511);let n=0,add=0;const all=()=>WT.map(q=>[q[0],q[1]]).concat(WX.map(q=>[q.x,q.y]));let A=all();
 while(add<90&&n++<12000){const x=14+r()*1252|0,y=40+r()*830|0;
  if(!away(x,y)||dPoly(x,y,WD.P1)<28||dPoly(x,y,WD.P2)<28||dPoly(x,y,WD.BR)<22||inEl(x,y,WD.PO,1.3)||inEl(x,y,WD.C1)||inEl(x,y,WD.C2,1.1))continue;
  if(Math.hypot(x-280,y-102)<40||Math.hypot(x-640,y-880)<60||Math.hypot(x-WD.HS[0],y-WD.HS[1])<34||Math.hypot(x-WCAVE.x,y-WCAVE.y)<60)continue;
  if(x>=915){const b=cliffB(x),h=cliffH(x);if(y>b-h-8&&y<b+22)continue}
  if(A.some(q=>(q[0]-x)**2+(q[1]-y)**2<32*32))continue;
  const z=r();if(z<.45)WT.push([x,y,z<.22?0:1]);else WX.push({x,y,k:z<.62?'fichte':z<.74?'birke':z<.84?'tot':'busch'});A.push([x,y]);add++}})();
/* ---------- Hintergrund nachbearbeiten ---------- */
{const _wb3=waldBg;waldBg=function(){const c=_wb3(),x=c.getContext('2d'),m=MAPS2.wald,S=season(),wi=S==='wi',r=rng(8086);
 // Farbstimmung: tiefes Moosgrün, kühle Schatten, Wege etwas heller
 const pm=cv(m.w,m.h),px=pm.getContext('2d');px.strokeStyle='#000';px.lineCap='round';px.lineJoin='round';for(const[L,w]of[[WD.P1,18],[WD.P2,16]]){px.lineWidth=w;px.beginPath();px.moveTo(L[0][0],L[0][1]);for(let i=1;i<L.length;i++){const p=L[i-1],q=L[i];px.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}px.lineTo(L[L.length-1][0],L[L.length-1][1]);px.stroke()}const PM=px.getImageData(0,0,m.w,m.h).data;
 hdPut(x,0,0,m.w,m.h,(i,j,d,k)=>{let R=d[k],G=d[k+1],B=d[k+2];const n=hdNoise(i/70,j/70,6),n2=hdNoise(i/14,j/14,2);
  const onP=PM[k+3]>100;let f=wi?.86+n*.1:.66+n*.16+(n2-.5)*.08;if(onP)f+=.1;
  const sh=hdNoise(i/34+3,j/26,9);if(sh>.62)f*=.82;
  if(wi)return[R*f*.96,G*f*.98,B*f*1.02];return[R*f*.92,G*f*1.0,B*f*1.06]});
 // Wurzeln um die alte Eiche
 if(!wi)for(const[a,b,dx,dy]of[[280,102,-26,8],[280,102,24,10],[280,102,-12,14],[280,102,14,15],[280,102,-34,2]]){St(x,'#3e2614',3,[a,b,a+dx*.5,b+dy*.6,a+dx,b+dy]);St(x,'#5e3c22',1,[a,b-1,a+dx*.5,b+dy*.6-1])}
 // Moos und dunkles Laub in Flecken
 if(!wi)for(let i=0;i<260;i++){const a=r()*m.w|0,b=30+r()*(m.h-30)|0;if(dPoly(a,b,WD.P1)<10||dPoly(a,b,WD.P2)<10||dPoly(a,b,WD.BR)<10)continue;E(x,S==='he'?pick(['#6a3a18','#7a4a1c','#4e2a14']):pick(['#1f3a1c','#2a4a22','#263e1e']),a,b,2+r()*4,1+r()*1.6)}
 // Ruine: alte Kapellenmauern mit Bogen, Efeu
 {const[a,b]=W3.RU,stone=(X0,Y0,W,H,top)=>{hdPut(x,X0,Y0,W,H,(i,j)=>{const row=Math.floor((j-Y0)/5),off=(row%2)*4,e=(j-Y0)%5===0||((i-X0+off)%9===0);const v=.58+(hdH(Math.floor((i-X0+off)/9),row,7)-.5)*.2+(hdNoise(i/5,j/5,4)-.5)*.2;if(top&&j-Y0<1)return[150,148,140];return e?[58,58,56]:[120*v+40,118*v+40,112*v+38]})};
  x.fillStyle='rgba(0,0,0,.28)';x.fillRect(a-60,b+2,124,6);
  stone(a-60,b-34,22,36,1);stone(a-38,b-18,16,20,1);stone(a+34,b-44,26,46,1);stone(a+18,b-14,16,16,1);
  // Bogen
  stone(a-24,b-58,8,60,1);stone(a+14,b-58,8,60,1);x.strokeStyle='#5a5a56';x.lineWidth=6;x.beginPath();x.arc(a-1,b-56,15,Math.PI,0);x.stroke();x.strokeStyle='#8a8882';x.lineWidth=3;x.beginPath();x.arc(a-1,b-56,15,Math.PI,0);x.stroke();
  // Trümmer
  for(const[p,q,w]of[[a-10,b+8,5],[a+4,b+10,4],[a+28,b+6,6],[a-44,b+9,4],[a+60,b+4,5]]){E(x,'#5a5a56',p,q+1,w,w*.6);E(x,'#8a8882',p,q,w,w*.6)}
  if(!wi){for(let k=0;k<70;k++){const p=a-60+r()*124|0,q=b-56+r()*58|0;if(r()<.6)E(x,pick(['#2e5a26','#3e7030','#24481e']),p,q,1.6,1.2)}St(x,'#2e5a26',1,[a-22,b-58,a-26,b-30,a-20,b])}
  else{Rr(x,'#f2f6fa',a-60,b-35,22,2);Rr(x,'#f2f6fa',a+34,b-45,26,2);Rr(x,'#f2f6fa',a-38,b-19,16,2)}
  // Spinnweben im Bogen
  x.strokeStyle='rgba(230,230,240,.5)';x.lineWidth=.6;const wx=a+10,wy=b-46;for(let k=0;k<6;k++){const an=Math.PI*.5+k*.25;x.beginPath();x.moveTo(wx,wy);x.lineTo(wx-Math.cos(an)*14,wy+Math.sin(an)*14);x.stroke()}for(const rr of[4,8,12]){x.beginPath();x.arc(wx,wy,rr,Math.PI*.5,Math.PI*1.75);x.stroke()}}
 // Verlassene Försterhütte
 {const[a,b]=W3.HUT;x.fillStyle='rgba(0,0,0,.3)';x.fillRect(a-38,b-2,80,7);
  hdPut(x,a-34,b-40,68,40,(i,j)=>{const pl=Math.floor((i-(a-34))/6),e=(i-(a-34))%6===0;const v=.5+(hdH(pl,3,2)-.5)*.3+(hdNoise(i/3,j/9,5)-.5)*.25;return e?[40,28,20]:[90*v+30,64*v+20,44*v+14]});
  Rr(x,'#1a120c',a-6,b-26,14,26);Rr(x,'#5a3c24',a+4,b-26,4,26);Rr(x,'#2a1d15',a-24,b-30,14,11);Rr(x,'#1a1420',a-23,b-29,12,9);St(x,'#c8d8e0',.8,[a-23,b-29,a-15,b-22]);St(x,'#c8d8e0',.6,[a-19,b-29,a-12,b-21]);Rr(x,'#4a3020',a-25,b-31,16,2);Rr(x,'#4a3020',a-25,b-20,16,2);
  Rr(x,'#2a1d15',a+16,b-30,12,10);Rr(x,'#3a3022',a+16,b-30,12,10);St(x,'#6a4a2a',2,[a+15,b-29,a+29,b-21]);St(x,'#6a4a2a',2,[a+15,b-21,a+29,b-29]);
  // Dach mit Moos, eingesunken
  hdPut(x,a-42,b-66,84,30,(i,j)=>{const t=(j-(b-66))/30,hw=8+t*34+Math.sin(i/7)*1;if(Math.abs(i-a)>hw)return null;const row=Math.floor((j-(b-66))/4),e=(j-(b-66))%4===0;const mo=hdNoise(i/6,j/4,3)>.55;if(wi&&hdNoise(i/8,j/3,2)>.35)return[236,242,248];if(e)return[36,28,22];if(mo)return[62,96,48];return[88,70,52].map(v=>v*(.8+hdH(i>>2,row,4)*.4))});
  Rr(x,'#3a2a20',a+18,b-72,6,12);Rr(x,'#4a3a2e',a+17,b-73,8,2);
  // Holzstapel, umgekippter Eimer, Axt im Klotz
  for(let k=0;k<3;k++)for(let q=0;q<4-k;q++){E(x,'#6e4022',a+44+q*6+k*3,b-4-k*5,3,2.6);E(x,'#c98a52',a+44+q*6+k*3,b-4-k*5,1.8,1.6)}
  E(x,'#5a5a5e',a-42,b-2,4,2.4);Rr(x,'#7a7a80',a-46,b-6,7,5);Rr(x,'#6e4022',a-58,b-8,10,8);E(x,'#c98a52',a-53,b-8,5,2);St(x,'#5a3a22',1.4,[a-53,b-9,a-48,b-16]);Rr(x,'#9a9aa0',a-50,b-18,4,3)}
 // Steinkreis
 {const[a,b]=W3.SK;if(!wi)hdPut(x,a-50,b-30,100,60,(i,j,d,k)=>{const q=((i-a)/46)**2+((j-b)/26)**2;if(q>1)return null;return[d[k]*.92,d[k+1]*1.02,d[k+2]*.96]});
  for(let k=0;k<7;k++){const an=k/7*Math.PI*2-Math.PI/2,p=a+Math.cos(an)*38,q=b+Math.sin(an)*20,h=14+(k*5)%8;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(p+2,q+1,6,2.4,0,0,7);x.fill();
   hdPut(x,p-5,q-h,10,h,(i,j)=>{const t=(i-(p-5))/10,top=(j-(q-h))/h;if(top<.18&&Math.abs(t-.5)>.32+top)return null;const v=.5+(hdNoise(i/3,j/4,k)-.5)*.4-t*.18;return t<.12||t>.9?[50,52,50]:[110*v+40,112*v+40,106*v+40]});
   if(!wi)E(x,'#3e6a30',p-2,q-h*.4,2,3);else Rr(x,'#f2f6fa',p-4,q-h,8,2)}
  E(x,'#4a4a48',a,b+1,10,5);E(x,'#7a7a74',a,b,10,5);E(x,'#9a9a92',a-2,b-1,6,2.6);St(x,'#5a5a56',.8,[a-5,b,a,b-2,a+5,b])}
 return c}}
/* ---------- Hindernisse, Objekte ---------- */
{const _sol3=solids;solids=function(s){const R=_sol3(s);if(s!=='wald')return R;const[a,b]=W3.RU;R.push([a-60,b-14,a-38,b+2],[a-38,b-6,a-22,b+2],[a+34,b-14,a+60,b+2],[a+18,b-6,a+34,b+2],[a-24,b-6,a-16,b+2],[a+14,b-6,a+22,b+2]);
 const[h,k]=W3.HUT;R.push([h-34,k-12,h+34,k+1],[h+40,k-10,h+68,k+1],[h-58,k-8,h-38,k+1]);
 const[p,q]=W3.SK;for(let i=0;i<7;i++){const an=i/7*Math.PI*2-Math.PI/2,x=p+Math.cos(an)*38,y=q+Math.sin(an)*20;R.push([x-5,y-4,x+5,y+1])}R.push([p-9,q-4,p+9,q+4]);return R}}
{const _obj3=objs;objs=function(s){const O=_obj3(s);if(s!=='wald'||!NOPEN())return O;const[a,b]=W3.RU,[h,k]=W3.HUT,[p,q]=W3.SK;
 O.push({rc:[a-26,b-60,a+24,b+2],ap:[a-1,b+12],lab:'Ruine',lp:[a,b-70],a:'w3',v:'ruine'},{rc:[h-34,k-70,h+34,k],ap:[h+1,k+12],lab:'Alte Hütte',lp:[h,k-80],a:'w3',v:'huette'},{rc:[p-12,q-8,p+12,q+6],ap:[p,q+30],lab:'Steinkreis',lp:[p,q-34],a:'w3',v:'stein'});return O}}
{const _act3=act;act=function(o){if(o&&o.a==='w3'){openD('w3',o.v);return}return _act3(o)}}
DLG.w3=v=>{const N=natS(),d=dayK(),ph=phase(),nt=ph==='nacht'||ph==='abend';N.w3=N.w3||{};const done=N.w3[v]===d;let h='',b='';
 if(v==='ruine'){h=`<h2>Alte Ruine</h2><p>Mauern aus grauem Stein, halb vom Efeu verschluckt. Hier stand einmal eine kleine Waldkapelle. Im Bogen hängt ein Spinnennetz, ${nt?'und irgendwo ruft ein Kauz.':'in dem Tautropfen glitzern.'}</p>`;b='Zwischen den Steinen suchen'}
 if(v==='huette'){h=`<h2>Alte Försterhütte</h2><p>Die Tür hängt schief in den Angeln, das Fenster ist zersprungen. Drinnen riecht es nach altem Holz und Pfeifentabak. Auf dem Tisch liegt ein vergilbtes Notizbuch mit Zeichnungen von Rehen und Füchsen.</p>${N.w3.hb?'<p class="mut">Auf der ersten Seite steht in schnörkeliger Schrift: „Für Hilde, die jedes verletzte Tier nach Hause trägt.“</p>':''}`;b='Umsehen'}
 if(v==='stein'){h=`<h2>Steinkreis</h2><p>Sieben moosige Steine stehen im Kreis, so alt, dass niemand im Dorf weiß, wer sie aufgestellt hat. ${nt?'Im Dunkeln scheinen sie ganz schwach zu leuchten. Es ist sehr still.':'Die Vögel singen hier leiser als im übrigen Wald.'}</p>`;b=nt?'Einen Wunsch flüstern':'Kurz innehalten'}
 return h+(D&&D.msg?`<p class="msg">${D.msg}</p>`:'')+`<p class="mut">${done?'Heute warst du schon hier. Morgen vielleicht wieder.':'Einmal am Tag kannst du hier etwas finden.'}</p><div class="btns"><button class="px grn" data-a="w3go" data-v="${v}"${done?' disabled':''}>${b}</button></div>`};
H.w3go=v=>{const N=natS(),d=dayK();N.w3=N.w3||{};if(N.w3[v]===d)return;N.w3[v]=d;const r=Math.random(),nt=['abend','nacht'].includes(phase());let msg='';
 if(v==='ruine'){if(r<.5){const k=artPick('w'),neu=artGet(k);save();hud();D=null;openD('fund',k);if(D)D.neu=neu;renderD();return}const t=rint(5,14);G.taler+=t;msg=`Unter einem losen Stein liegen ${t} alte Münzen. Sie sind noch gültig, die Bank im Dorf tauscht sie dir um.`}
 if(v==='huette'){if(!N.w3.hb){N.w3.hb=1;G.herz+=5;msg='Im Notizbuch steckt ein Foto: eine junge Frau mit einem Fuchswelpen im Arm. Das ist Tante Hilde! +5 Herzen.';RB.museum=null}else if(r<.5){const k=pick(['pilz','nuss','zapfen'].filter(k=>NATI[k]));N.inv[k]=(N.inv[k]||0)+2;msg=`In einem Korb neben dem Ofen liegen noch 2 ${NATI[k].n}.`}else{const o=lv(G.ans);G.ans+=1;lvlCheck(o);msg='Du kehrst ein bisschen und machst die Tür wieder ordentlich zu. Der alte Förster hätte sich gefreut. +1 Ansehen.'}}
 if(v==='stein'){if(nt){G.herz+=3;msg='Du flüsterst einen Wunsch für deine Tiere. Ein warmer Windhauch geht durch den Kreis. +3 Herzen.'}else{const o=lv(G.ans);G.ans+=1;lvlCheck(o);msg='Du setzt dich kurz auf den flachen Stein in der Mitte und atmest durch. Danach fühlst du dich ganz ruhig. +1 Ansehen.'}}
 save();hud();D.msg=msg;renderD()};
/* ---------- Stimmung über allem: Blätterdach, Lichtstrahlen, Nebel, Laub, leuchtende Pilze ---------- */
let W3C=null,W3K='';
function w3Canopy(){const m=MAPS2.wald,S=season(),key=S;if(W3C&&W3K===key)return W3C;W3K=key;const c=W3C||(W3C=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(77177);x.clearRect(0,0,m.w,m.h);
 const P={fr:['#0e2214','#16321c','#204426'],so:['#0c1e12','#14301a','#1c4022'],he:['#2a1608','#3e220c','#563012'],wi:['#1a2622','#26363a','#3a4a4c']}[S];
 // Blätterdach an den Rändern
 const blob=(a,b,rr,al)=>{x.globalAlpha=al;x.fillStyle=P[0];x.beginPath();x.arc(a,b,rr,0,7);x.fill();x.fillStyle=P[1];x.beginPath();x.arc(a-rr*.2,b-rr*.25,rr*.72,0,7);x.fill();x.fillStyle=P[2];for(let k=0;k<5;k++){x.beginPath();x.arc(a+(r()-.5)*rr,b+(r()-.5)*rr,rr*.18,0,7);x.fill()}if(S==='wi'){x.fillStyle='#e8f0f6';x.beginPath();x.arc(a-rr*.3,b-rr*.45,rr*.3,0,7);x.fill()}};
 for(let i=-20;i<m.w+20;i+=26)blob(i+(r()-.5)*10,-6+r()*16,22+r()*12,.96);
 for(let j=20;j<m.h;j+=28){blob(-10+r()*12,j,20+r()*12,.95);blob(m.w+10-r()*12,j,20+r()*12,.95)}
 for(let i=-20;i<m.w+20;i+=30){if(Math.abs(i-640)<46)continue;blob(i,m.h+8-r()*8,20+r()*10,.95)}
 // Schattenflecken vom Blätterdach (gesprenkelt)
 x.globalAlpha=1;for(let i=0;i<220;i++){const a=r()*m.w,b=r()*m.h,rr=18+r()*46,g=x.createRadialGradient(a,b,0,a,b,rr);g.addColorStop(0,'rgba(4,14,10,.2)');g.addColorStop(1,'rgba(4,14,10,0)');x.fillStyle=g;x.fillRect(a-rr,b-rr,rr*2,rr*2)}
 // Vignette: Ränder dunkler
 const vg=x.createRadialGradient(m.w/2,m.h/2,Math.min(m.w,m.h)*.3,m.w/2,m.h/2,Math.max(m.w,m.h)*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(2,10,8,.42)');x.fillStyle=vg;x.fillRect(0,0,m.w,m.h);
 return c}
const W3L=[];let W3T=0;
{const _env3=envOver;envOver=function(now,dt){if(scene!=='wald')return _env3(now,dt);const m=MAPS2.wald,ph=phase(),S=season(),t=now/1000;
 // grünlicher Grundton
 X.save();X.globalCompositeOperation='multiply';X.fillStyle={fr:'#aec4b4',so:'#a8bcb0',he:'#c4b49c',wi:'#c4d0d8'}[S];X.fillRect(0,0,m.w,m.h);X.restore();X.fillStyle=S==='wi'?'rgba(20,40,60,.08)':'rgba(8,30,24,.1)';X.fillRect(0,0,m.w,m.h);
 // Lichtstrahlen durch das Blätterdach (tagsüber, morgens)
 if(ph==='tag'||ph==='morgen'){X.save();X.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const bx=120+i*170+Math.sin(t*.1+i)*20,al=.06+.04*Math.sin(t*.4+i*1.3);const g=X.createLinearGradient(bx,0,bx+260,m.h);g.addColorStop(0,`rgba(255,240,190,${al})`);g.addColorStop(.6,`rgba(255,230,170,${al*.6})`);g.addColorStop(1,'rgba(255,230,170,0)');X.fillStyle=g;X.beginPath();X.moveTo(bx,0);X.lineTo(bx+34,0);X.lineTo(bx+330,m.h);X.lineTo(bx+250,m.h);X.closePath();X.fill()}
  // Staub im Licht
  for(let i=0;i<40;i++){const a=(i*131+t*6)%m.w,b=(i*277+Math.sin(t*.5+i)*30+t*3)%m.h;X.fillStyle='rgba(255,246,210,'+(.25+.25*Math.sin(t+i))+')';X.fillRect(a|0,b|0,1,1)}X.restore()}
 // Nebelbänke, nachts und abends dichter, im Winter heller
 const fogA=ph==='nacht'?.2:ph==='abend'||ph==='morgen'?.17:.08;X.save();for(let i=0;i<9;i++){const a=((i*233+t*(6+i%3*3))%(m.w+400))-200,b=120+(i*97)%(m.h-160)+Math.sin(t*.2+i)*16,rx=180+(i%3)*60,ry=34+(i%2)*14;
  const g=X.createRadialGradient(a,b,0,a,b,rx);const c=S==='wi'?'230,238,246':'200,214,210';g.addColorStop(0,`rgba(${c},${fogA})`);g.addColorStop(1,`rgba(${c},0)`);X.fillStyle=g;X.save();X.translate(a,b);X.scale(1,ry/rx);X.translate(-a,-b);X.beginPath();X.arc(a,b,rx,0,7);X.fill();X.restore()}X.restore();
 // fallendes Laub (Herbst und Sommer wenig), Schnee im Winter macht das Wetter
 if(S!=='wi'){W3T+=dt;const want=S==='he'?36:10;while(W3L.length<want)W3L.push({x:Math.random()*m.w,y:-10-Math.random()*m.h,v:12+Math.random()*14,p:Math.random()*6,c:S==='he'?pick(['#c8743c','#a8551e','#d9a040','#8a4420']):pick(['#3f7a2e','#5f9a40','#6a8a3a'])});
  W3L.forEach(l=>{l.y+=l.v*dt;l.x+=Math.sin(t*1.3+l.p)*10*dt;if(l.y>m.h+10){l.y=-10;l.x=Math.random()*m.w}const w=Math.abs(Math.sin(t*3+l.p))*2+1;X.fillStyle=l.c;X.fillRect(Math.round(l.x),Math.round(l.y),Math.round(w),2)})}
 X.drawImage(w3Canopy(),0,0);
 _env3(now,dt);
 // leuchtende Pilze und Steinkreis (über der Dunkelheit)
 if(ph==='abend'||ph==='nacht'){X.save();X.globalCompositeOperation='lighter';W3GLOW.forEach(([a,b],i)=>{const p=.6+.4*Math.sin(t*1.5+i);const g=X.createRadialGradient(a,b,0,a,b,20);g.addColorStop(0,`rgba(90,230,210,${.35*p})`);g.addColorStop(1,'rgba(90,230,210,0)');X.fillStyle=g;X.fillRect(a-20,b-20,40,40);
   for(let k=0;k<4;k++){const px=a-6+k*4,py=b+(k%2)*2;X.fillStyle=`rgba(150,255,235,${.8*p})`;X.fillRect(px,py-3,2,2);X.fillStyle=`rgba(80,180,170,${.6*p})`;X.fillRect(px,py-1,1,2)}});
  if(ph==='nacht'){const[a,b]=W3.SK,p=.5+.5*Math.sin(t*.8);for(let k=0;k<7;k++){const an=k/7*Math.PI*2-Math.PI/2,sx=a+Math.cos(an)*38,sy=b+Math.sin(an)*20-8;const g=X.createRadialGradient(sx,sy,0,sx,sy,14);g.addColorStop(0,`rgba(150,170,255,${.25*p})`);g.addColorStop(1,'rgba(150,170,255,0)');X.fillStyle=g;X.fillRect(sx-14,sy-14,28,28)}}
  // Glühwürmchen über allem
  for(let i=0;i<30;i++){const a=40+((i*197)%1200)+Math.sin(t*.8+i)*24,b=60+((i*113)%780)+Math.cos(t*.7+i*2)*16,on=(Math.sin(t*2.5+i*1.7)+1)/2;X.fillStyle=`rgba(246,242,154,${on})`;X.fillRect(a|0,b|0,1,1);const g=X.createRadialGradient(a,b,0,a,b,5);g.addColorStop(0,`rgba(246,242,154,${on*.35})`);g.addColorStop(1,'rgba(246,242,154,0)');X.fillStyle=g;X.fillRect(a-5,b-5,10,10)}
  // Augen im Dunkeln, ab und zu
  if(ph==='nacht'){const k=Math.floor(t/7)%5,bl=(t%7)<4&&((t*10|0)%37)!==0;if(bl){const[a,b]=[[90,600],[1230,300],[470,60],[1240,760],[40,180]][k];X.fillStyle='rgba(255,220,120,.85)';X.fillRect(a,b,2,1);X.fillRect(a+4,b,2,1)}}
  X.restore()}}}
/* Raben auf der Ruine: fliegen auf, wenn man nahe kommt */
const W3R=[{x:W3.RU[0]-48,y:W3.RU[1]-36,f:0},{x:W3.RU[0]+46,y:W3.RU[1]-46,f:0},{x:W3.RU[0]+2,y:W3.RU[1]-74,f:0}];
{const _ml3=moreList;moreList=function(list){_ml3(list);if(scene!=='wald')return;const now=performance.now(),t=now/1000;
 W3R.forEach((q,i)=>{const d=Math.hypot(P.x-q.x,P.y-q.y-40);if(d<60&&!q.fl){q.fl=1;q.vx=(i%2?1:-1)*40;q.vy=-30}if(q.fl){q.x+=q.vx/60;q.y+=q.vy/60;q.vy-=.4;if(q.y<-40){q.fl=0;q.x=q.ox??q.x;q.y=q.oy??q.y}}if(q.ox==null){q.ox=q.x;q.oy=q.y}
  if(!q.fl&&q.y!==q.oy&&d>140){q.x=q.ox;q.y=q.oy}
  list.push({y:q.fl?999:W3.RU[1]+3,f:()=>{const fx=Math.round(q.x),fy=Math.round(q.y);X.fillStyle='#14121a';if(q.fl){const w=(Math.floor(now/90)%2)?-3:1;X.fillRect(fx-2,fy,5,2);X.fillRect(fx-5,fy+w,3,1);X.fillRect(fx+3,fy+w,3,1)}else{X.fillRect(fx-2,fy-4,5,4);X.fillRect(fx+2,fy-6,3,3);X.fillStyle='#4a4a3a';X.fillRect(fx+5,fy-5,2,1);X.fillStyle='#14121a';X.fillRect(fx-4,fy-3,2,1);if((now/1500+i|0)%4===0){X.fillStyle='#e8e0c0';X.fillRect(fx+3,fy-5,1,1)}}}})});
 // Spinnweben zwischen manchen Bäumen
 WX.forEach((q,i)=>{if(i%9!==4||q.k==='busch'||q.k==='beere')return;list.push({y:q.y+1,f:()=>{X.strokeStyle='rgba(220,224,232,.35)';X.lineWidth=.5;const a=q.x+4,b=q.y-14;for(let k=0;k<5;k++){X.beginPath();X.moveTo(a,b);X.lineTo(a+Math.cos(k*.4)*9,b+Math.sin(k*.4)*9);X.stroke()}X.beginPath();X.arc(a,b,4,0,1.6);X.stroke();X.beginPath();X.arc(a,b,7,0,1.6);X.stroke()}})})}}
LIGHTS.wald.push(...W3GLOW.map(([a,b])=>[a,b,24]));
RB.wald=null;
