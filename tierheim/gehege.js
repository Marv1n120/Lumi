/* ===================================================================================
   GEHEGE IM DETAIL: alle Außengehege neu gezeichnet, mit Umrisslinien, Licht von links oben,
   Schlagschatten, Holzmaserung und viel Kleinkram.
   Betrifft: Hundeauslauf, Hasenstall, Igelgarten, Voliere, Teich und die vier Anlagen
   aus hof2.js (Hundewiese, Kleintieranlage, Obstwiese, Kennenlernwiese).
   =================================================================================== */
const GJC={};
/* Sprite mit automatischer 1-px-Umrisslinie (dunkel, je nach Material) */
function gjS(key,w,h,fn,ol){if(GJC[key])return GJC[key];const c=cv(w+2,h+2),x=c.getContext('2d');x.translate(1,1);fn(x);x.setTransform(1,0,0,1,0,0);
 if(ol!==null){const W=w+2,Hh=h+2,im=x.getImageData(0,0,W,Hh),d=im.data,o=new Uint8Array(W*Hh);
  for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){const k=(j*W+i)*4;if(d[k+3]>90)continue;if((i>0&&d[k-1]>90)||(i<W-1&&d[k+7]>90)||(j>0&&d[k-W*4+3]>90)||(j<Hh-1&&d[k+W*4+3]>90))o[j*W+i]=1}
  const oc=hx(ol||'#2e1c10');for(let p=0;p<o.length;p++)if(o[p]){d[p*4]=oc[0];d[p*4+1]=oc[1];d[p*4+2]=oc[2];d[p*4+3]=255}x.putImageData(im,0,0)}
 return GJC[key]=c}
/* Bodenschatten (weich, nach rechts unten) und Platzieren mit Fußpunkt */
function gjSh(x,cx,cy,rx,ry,a){x.save();x.fillStyle=`rgba(24,40,14,${a||.26})`;x.beginPath();x.ellipse(cx+2,cy,rx,ry,0,0,7);x.fill();x.fillStyle=`rgba(24,40,14,${(a||.26)*.5})`;x.beginPath();x.ellipse(cx+3,cy+.5,rx+2,ry+1,0,0,7);x.fill();x.restore()}
function gjP(x,s,cx,by,sh){if(sh!==0)gjSh(x,cx,by-1,s.width*.42*(sh||1),Math.max(2,s.width*.12*(sh||1)));x.drawImage(s,Math.round(cx-s.width/2),Math.round(by-s.height+1))}
const GW={l:'#d8a468',m:'#b47a44',d:'#8a5430',k:'#5e3418'};/* Holz */
function gjPlank(x,X0,Y0,w,h,P,vert){P=P||GW;Rr(x,P.m,X0,Y0,w,h);if(vert){for(let a=X0;a<X0+w;a+=4){Rr(x,P.d,a+3,Y0,1,h);Rr(x,P.l,a,Y0,1,h);for(let b=Y0+2;b<Y0+h;b+=5)dot(x,P.d,a+1+((a+b)%2),b)}}else{for(let b=Y0;b<Y0+h;b+=3){Rr(x,P.d,X0,b+2,w,1);Rr(x,P.l,X0,b,w,1);for(let a=X0+2;a<X0+w;a+=7)dot(x,P.d,a+((b/3|0)%2)*3,b+1)}}}
function gjShingle(x,X0,Y0,w,h,c){const[a,b,d,l]=c;Rr(x,b,X0,Y0,w,h);for(let j=0;j<h;j+=3){const off=(j/3%2)*3;for(let i=-3+off;i<w;i+=6){Rr(x,a,X0+Math.max(0,i),Y0+j,Math.min(5,w-i),1);dot(x,d,X0+Math.max(0,i+5),Y0+j,1,3)}Rr(x,d,X0,Y0+j+2,w,1)}Rr(x,l,X0,Y0,w,1)}
const GRF={red:['#d8604a','#b8442e','#7e2a1c','#f08a6a'],blue:['#6a86b0','#4e6a94','#34486a','#8aa6d0'],moss:['#7a8a4a','#5e6e38','#3e4a24','#9aaa5a'],grey:['#8a8a92','#6e6e76','#4a4a52','#aaaab2']};
const gjSn=(x,X0,Y0,w)=>{Rr(x,'#f4f8fc',X0,Y0,w,2);for(let i=X0;i<X0+w;i+=3)dot(x,'#dfe9f3',i,Y0+2)};

/* ---------- Kleinkram (Sprites) ---------- */
function gjHurdle(S){return gjS('hur'+S,20,14,x=>{for(const a of[0,17]){Rr(x,'#f4f0e9',a,1,3,13);Rr(x,'#c8c2b8',a+2,1,1,13);Rr(x,'#c8462c',a,4,3,2);Rr(x,'#c8462c',a,9,3,2);Rr(x,'#8a8a92',a-1,12,5,2)}for(let i=3;i<17;i++){Rr(x,Math.floor((i-3)/3)%2?'#f4f0e9':'#d8402c',i,5,1,3)}Rr(x,'rgba(255,255,255,.5)',3,5,14,1);if(S==='wi')Rr(x,'#f4f8fc',0,0,20,1)})}
function gjTunnel(S){return gjS('tun'+S,34,15,x=>{Rr(x,'#3a78c0',2,1,30,13);for(let i=4;i<32;i+=4){Rr(x,'#2a5a98',i,1,1,13);Rr(x,'#6aa4e0',i+1,1,1,13)}Rr(x,'#8ac0f0',3,2,28,2);Rr(x,'#1e4478',2,11,30,3);E(x,'#2a5a98',2,7.5,3,6.5);E(x,'#14203a',2,7.5,2,5);E(x,'#4a88d0',32,7.5,2.5,6.5);if(S==='wi')Rr(x,'#f4f8fc',4,0,26,2)})}
function gjWeave(S){return gjS('wv'+S,44,14,x=>{for(let i=0;i<6;i++){const a=2+i*8;Rr(x,'#8a8a92',a-1,12,4,2);Rr(x,i%2?'#e8b13a':'#3a78c0',a,0,2,12);Rr(x,i%2?'#f8d86a':'#6aa4e0',a,0,1,12);Rr(x,'#f4f0e9',a,3,2,1);Rr(x,'#f4f0e9',a,7,2,1)}})}
function gjAFrame(S){return gjS('af'+S,32,20,x=>{Pg(x,'#8a5430',[0,19,16,1,32,19]);Pg(x,'#e8b13a',[2,19,16,3,16,19]);Pg(x,'#3a78c0',[16,3,30,19,16,19]);for(let i=5;i<19;i+=3){Rr(x,'#c8922a',17-i*.85|0,i,3,1);Rr(x,'#2a5a98',15+i*.85|0,i,3,1)}Rr(x,'#5e3418',15,2,2,17);Pg(x,'rgba(255,255,255,.35)',[3,19,16,4,8,19]);if(S==='wi')Pg(x,'#f4f8fc',[9,10,16,3,23,10,16,6])})}
function gjTireJ(S){return gjS('tj'+S,22,26,x=>{Rr(x,'#8a5430',0,0,3,26);Rr(x,'#8a5430',19,0,3,26);Rr(x,'#d8a468',0,0,1,26);Rr(x,'#5e3418',0,0,22,3);Rr(x,'#d8a468',0,0,22,1);St(x,'#c8c2b8',1,[7,3,8,8]);St(x,'#c8c2b8',1,[15,3,14,8]);E(x,'#1e1e22',11,15,8,8);E(x,'#3a3a42',10,14,6.5,6.5);x.globalCompositeOperation='destination-out';E(x,'#000',11,15,4,4);x.globalCompositeOperation='source-over';dot(x,'#5a5a62',6,11,2,2);if(S==='wi')Rr(x,'#f4f8fc',0,-1,22,2)})}
function gjPool(S){const wi=S==='wi';return gjS('pl'+S,32,16,x=>{E(x,'#2a78c8',16,8,16,8);E(x,'#5aa8e8',16,7,15,7);E(x,wi?'#dfeef8':'#7ac8f4',16,8,12.5,5);E(x,wi?'#c8e0f0':'#4ab0e8',17,9,9,3);if(!wi){Rr(x,'#d8f4ff',9,6,6,1);Rr(x,'#d8f4ff',19,10,4,1);E(x,'#f2c94c',23,7,2,1.6);dot(x,'#c8462c',22,6)}else{dot(x,'#ffffff',8,5,8,1)}Rr(x,'#a8d8ff',6,2,20,1)},'#1a3a68')}
function gjDogH(S,rc){const wi=S==='wi';return gjS('dh'+S+rc,30,28,x=>{gjPlank(x,2,11,26,16,null,1);Rr(x,GW.k,2,26,26,1);Pg(x,GRF[rc][2],[0,13,15,1,30,13]);gjClipTri(x,[1,12,15,2,29,12],()=>gjShingle(x,1,2,28,11,GRF[rc]));Rr(x,GRF[rc][2],0,12,30,2);
 Rr(x,'#1a100a',10,16,10,11);E(x,'#1a100a',15,16,5,4);Rr(x,'#3a2414',11,17,2,10);Rr(x,'#f4e3c1',11,8,8,4);Rr(x,GW.d,11,8,8,1);dot(x,'#3a2a1c',13,10,4,1);if(wi){Pg(x,'#f4f8fc',[0,12,15,1,30,12,26,10,15,4,4,10])}})}
function gjClipTri(x,p,f){x.save();x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.clip();f();x.restore()}
function gjTrough(S){return gjS('tr'+S,18,9,x=>{Rr(x,'#8a8a92',0,2,18,7);Rr(x,'#b8bcc4',0,2,18,1);Rr(x,S==='wi'?'#dfeef8':'#5ab0e0',2,3,14,3);Rr(x,'#a8e0f8',3,3,5,1);Rr(x,'#5a5a62',0,8,18,1);Rr(x,'#6a6a72',2,8,2,1);Rr(x,'#6a6a72',14,8,2,1)})}
function gjBall(c){return gjS('bl'+c,6,6,x=>{E(x,c,3,3,3,3);E(x,'#ffffff',2,2,1,1);Rr(x,'rgba(0,0,0,.2)',1,4,4,1)})}
function gjRope(){return gjS('rope',12,5,x=>{for(let i=1;i<11;i++)dot(x,i%2?'#c8462c':'#f4f0e9',i,2,1,2);E(x,'#e8b13a',1,2.5,1.6,2);E(x,'#e8b13a',11,2.5,1.6,2)})}
function gjHay(S){return gjS('hay'+S,18,12,x=>{Rr(x,'#d8b04a',0,2,18,10);Rr(x,'#f0d070',0,2,18,2);for(let i=1;i<18;i+=2)Rr(x,i%4?'#c09030':'#e8c860',i,4+(i%3),1,5);Rr(x,'#8a5430',5,2,1,10);Rr(x,'#8a5430',12,2,1,10);dot(x,'#f0d070',3,1);dot(x,'#f0d070',9,0);dot(x,'#f0d070',15,1);if(S==='wi')Rr(x,'#f4f8fc',0,1,18,2)})}
function gjLogs(S){return gjS('lg'+S,20,12,x=>{[[0,6],[7,6],[14,6],[3,1],[10,1]].forEach(([a,b])=>{Rr(x,'#7a4a26',a+2,b,4,5);E(x,'#c89a62',a+2,b+2.5,2.8,2.8);E(x,'#a8784a',a+2,b+2.5,1.6,1.6);dot(x,'#7a5430',a+2,b+2)});if(S==='wi')Rr(x,'#f4f8fc',3,0,14,1)})}
function gjLeaves(S){const P=S==='wi'?['#e8eef4','#d8e0ea','#f8fbfd']:S==='fr'?['#8a6a3a','#6a4a2a','#a88a4a']:['#c8742c','#a84a1c','#e8a83a'];return gjS('lv'+S,16,7,x=>{E(x,P[1],8,4,8,3);E(x,P[0],7,3,6,2.2);for(let i=0;i<9;i++)dot(x,P[i%3],2+i*1.5|0,1+(i*7)%4,2,1)},null)}
function gjMush(){return gjS('mu',8,6,x=>{Rr(x,'#f4f0e9',1,3,1,3);E(x,'#c8462c',1.5,2.5,2,1.6);dot(x,'#ffffff',1,2);Rr(x,'#f4f0e9',5,3,1,3);E(x,'#c8462c',5.5,2.5,1.8,1.4)})}
function gjHedgeH(S){return gjS('hh'+S,22,16,x=>{gjPlank(x,1,6,20,10,{l:'#c8a070',m:'#a8804a',d:'#7a5a30',k:'#5a3a20'});Pg(x,'#5a6a38',[-1,7,11,-1,23,7]);Pg(x,'#7a8a4a',[1,6,11,1,11,6]);for(let i=0;i<8;i++)dot(x,S==='wi'?'#f4f8fc':['#c8742c','#a84a1c','#e8a83a','#7a8a4a'][i%4],2+i*2.4|0,4+(i%3)-((i>3)?0:1),2,1);Rr(x,'#1a100a',7,10,7,6);E(x,'#1a100a',10.5,10,3.5,2.5);if(S==='wi')Pg(x,'#f4f8fc',[-1,7,11,-1,23,7,11,2])})}
function gjPot(S,c){return gjS('pt'+S+c,10,11,x=>{Pg(x,'#b8643a',[1,5,9,5,8,10,2,10]);Rr(x,'#d8845a',1,5,8,1);Rr(x,'#8a4a2a',2,9,6,1);if(S==='wi'){Rr(x,'#f4f8fc',2,4,6,1);return}E(x,'#3d8445',5,4,4,2.6);E(x,'#5aa84a',4,3,2.4,1.6);for(const[a,b]of[[3,2],[6,1],[7,3],[4,0]])dot(x,c,a,b,2,2)},'#3a1e10')}
function gjCan(){return gjS('can',12,9,x=>{Rr(x,'#5a9a7a',2,2,7,7);Rr(x,'#7ac09a',2,2,2,7);St(x,'#5a9a7a',1,[9,4,12,1]);St(x,'#3a7a5a',1,[3,1,6,-1,8,1])})}
function gjBarrow(){return gjS('bar',20,11,x=>{Pg(x,'#c8462c',[2,1,16,1,14,7,4,7]);Rr(x,'#e8604a',3,1,13,1);Rr(x,'#5a5a62',13,6,7,1);E(x,'#2a2a30',5,8,2.5,2.5);dot(x,'#8a8a92',5,8);Rr(x,'#5a5a62',9,7,1,3);dot(x,'#6a4a2a',4,0,10,1)})}
function gjBench(S){return gjS('bn'+S,26,12,x=>{Rr(x,GW.k,2,6,2,6);Rr(x,GW.k,22,6,2,6);Rr(x,GW.d,0,0,26,2);Rr(x,GW.l,0,0,26,1);Rr(x,GW.m,0,5,26,3);Rr(x,GW.l,0,5,26,1);Rr(x,GW.d,0,8,26,1);Rr(x,GW.k,3,2,1,3);Rr(x,GW.k,22,2,1,3);if(S==='wi')Rr(x,'#f4f8fc',0,4,26,1)})}
function gjTable(S){return gjS('tb'+S,26,14,x=>{Rr(x,GW.d,0,9,26,2);Rr(x,GW.l,0,9,26,1);Rr(x,GW.k,4,4,2,10);Rr(x,GW.k,20,4,2,10);Rr(x,GW.m,1,1,24,5);for(let i=1;i<24;i+=6)Rr(x,GW.d,1+i,1,1,5);Rr(x,GW.l,1,1,24,1);if(S==='wi')Rr(x,'#f4f8fc',1,0,24,2);else{Rr(x,'#f4f0e9',8,2,6,2);dot(x,'#c8462c',16,2,2,2)}})}
function gjStone(){return gjS('st',8,5,x=>{E(x,'#9a9aa0',4,2.5,4,2.5);E(x,'#c0c0c6',3.4,1.8,2.6,1.3)},'#4a4a52')}

/* ---------- Zäune ---------- */
function gjRail(x,X0,X1,Y,S,P){P=P||GW;for(const o of[0,5]){Rr(x,P.k,X0,Y+o+2,X1-X0,1);Rr(x,P.m,X0,Y+o,X1-X0,2);Rr(x,P.l,X0,Y+o,X1-X0,1)}Rr(x,'rgba(24,40,14,.22)',X0,Y+11,X1-X0,2);if(S==='wi')Rr(x,'#f4f8fc',X0,Y-1,X1-X0,1)}
function gjPost(x,a,Y,h,S,P){P=P||GW;Rr(x,'rgba(24,40,14,.25)',a+1,Y+h,5,2);Rr(x,P.k,a-1,Y-1,6,h+2);Rr(x,P.m,a,Y,4,h);Rr(x,P.l,a,Y,1,h);Rr(x,P.d,a+3,Y,1,h);Rr(x,P.l,a,Y,4,1);if(S==='wi')Rr(x,'#f4f8fc',a-1,Y-2,6,2)}
/* Holzzaun um ein Rechteck, Tor vorne (b) oder hinten (t) in der Mitte */
function gjFence(x,X0,Y0,W,Hh,S,gate,P){const X1=X0+W,Yb=Y0+Hh-10,gx=Math.round(X0+W/2-10),gy=gate==='t'?Y0:Yb;
 for(const Y of[Y0,Yb]){if(Y===gy){gjRail(x,X0,gx,Y,S,P);gjRail(x,gx+21,X1,Y,S,P)}else gjRail(x,X0,X1,Y,S,P)}
 for(const a of[X0,X1-4]){Rr(x,(P||GW).k,a,Y0+2,4,Hh-10);Rr(x,(P||GW).m,a+1,Y0+2,2,Hh-10);Rr(x,(P||GW).l,a+1,Y0+2,1,Hh-10)}
 for(const Y of[Y0,Yb])for(let a=X0;a<=X1-4;a+=16){if(Y===gy&&a>gx-6&&a<gx+24)continue;gjPost(x,a,Y-3,13,S,P)}
 gjPost(x,gx-3,gy-4,14,S,P);gjPost(x,gx+20,gy-4,14,S,P);
 // Tor: Bretter, Strebe, Scharniere, Riegel
 const gp=P||GW;Rr(x,gp.k,gx+2,gy+0,17,10);gjPlank(x,gx+3,gy+1,15,8,gp,1);St(x,gp.k,1,[gx+4,gy+8,gx+16,gy+1]);Rr(x,'#4a4a52',gx+2,gy+2,2,1);Rr(x,'#4a4a52',gx+2,gy+7,2,1);Rr(x,'#c8a64a',gx+16,gy+4,2,2);if(S==='wi')Rr(x,'#f4f8fc',gx+2,gy-1,17,1)}
/* Weidengeflecht (niedriger Zaun für Igel und Hasen) */
function gjWattle(x,X0,X1,Y,S){Rr(x,'rgba(24,40,14,.24)',X0,Y+9,X1-X0,2);Rr(x,'#5a3c20',X0,Y,X1-X0,9);for(let j=0;j<8;j+=2)for(let a=X0;a<X1;a++){const up=((a-X0+j*2)>>2)%2;dot(x,up?'#b8884a':'#8a6434',a,Y+j+(up?0:1))}Rr(x,'#d8a868',X0,Y,X1-X0,1);for(let a=X0;a<=X1;a+=8){Rr(x,'#4a2e16',a,Y-2,2,12);dot(x,'#8a6434',a,Y-2,2,1)}if(S==='wi')Rr(x,'#f4f8fc',X0,Y-1,X1-X0,2)}
function gjWattleV(x,X,Y0,Y1,S){Rr(x,'#5a3c20',X,Y0,3,Y1-Y0);for(let b=Y0;b<Y1;b++)dot(x,(b>>1)%2?'#b8884a':'#8a6434',X+((b>>1)%2),b,2,1);Rr(x,'#d8a868',X,Y0,1,Y1-Y0)}

/* ---------- Böden ---------- */
function gjGrass(x,X0,Y0,W,Hh,S,seed,worn){const P=S==='wi'?[[238,242,247],[226,232,240],[214,222,232]]:S==='he'?[[160,164,74],[146,150,64],[178,176,88]]:[[114,180,62],[100,164,54],[134,196,74]];
 hdPut(x,X0,Y0,W,Hh,(a,b)=>{const n=hdNoise(a/5,b/4,seed),h=hdH(a,b,seed+1);let c=n>.66?P[2]:n<.3?P[1]:P[0];if(worn){const w=worn(a,b);if(w>0){const Dt=S==='wi'?[218,212,204]:[196,164,110],Dd=S==='wi'?[204,198,190]:[170,138,88];c=h<w*.9?(hdH(a,b,seed+5)>.8?Dd:Dt):c}}return h>.985&&S!=='wi'?[c[0]+30,c[1]+30,c[2]+10]:c});
 const r=rng(seed);if(S!=='wi')for(let i=0;i<W*Hh/70;i++){const a=X0+r()*W|0,b=Y0+2+r()*(Hh-2)|0;if(worn&&worn(a,b)>.4)continue;dot(x,S==='he'?'#7a7a2a':'#4e8a30',a,b,1,2);dot(x,S==='he'?'#c8c06a':'#9ad462',a,b-1)}}
function gjInnerShade(x,X0,Y0,W,Hh){x.fillStyle='rgba(24,40,14,.18)';x.fillRect(X0,Y0,W,3);x.fillRect(X0,Y0,3,Hh);x.fillStyle='rgba(24,40,14,.09)';x.fillRect(X0,Y0+3,W,2);x.fillRect(X0+3,Y0,2,Hh)}

/* ---------- Hundeauslauf (vorne) ---------- */
function gjDogRun(x,p){const[X0,Y0,W,Hh]=p,S=h2Se(),r=rng(77);
 gjGrass(x,X0+2,Y0+4,W-4,Hh-12,S,81,(a,b)=>{const u=(a-X0-W/2)/(W/2-18),v=(b-Y0-Hh/2)/(Hh/2-18),d=Math.abs(Math.sqrt(u*u+v*v)-1);return d<.13?1-d*5:0});
 gjInnerShade(x,X0+2,Y0+4,W-4,Hh-12);
 const s=n=>n;gjP(x,gjDogH(S,'red'),X0+W-22,Y0+34);gjP(x,gjTrough(S),X0+W-44,Y0+30);
 gjP(x,gjHurdle(S),X0+30,Y0+34);gjP(x,gjHurdle(S),X0+W/2+4,Y0+Hh-30);gjP(x,gjTunnel(S),X0+30,Y0+Hh-22);gjP(x,gjTireJ(S),X0+W/2-8,Y0+40);
 if(S!=='wi'){gjP(x,gjBall('#e8b13a'),X0+W/2+26,Y0+Hh-40,.5);gjP(x,gjRope(),X0+58,Y0+58,.5)}
 gjP(x,gjBench(S),X0+W-26,Y0+Hh-16);
 gjFence(x,X0,Y0,W,Hh,S,'b');h2Board(x,X0+W/2+14,Y0+Hh-14,'AUSLAUF')}

/* ---------- Hasenstall, Igelgarten, Voliere ---------- */
function gjHutch(S){const wi=S==='wi';return gjS('hu'+S,42,36,x=>{for(const a of[3,36])Rr(x,GW.k,a,26,3,10);gjPlank(x,1,12,40,15,null,1);Rr(x,GW.k,1,26,40,2);
 Rr(x,'#2a1e14',20,14,19,11);for(let a=20;a<39;a+=3)Rr(x,'#c8ccd0',a,14,1,11);for(let b=14;b<25;b+=3)Rr(x,'#c8ccd0',20,b,19,1);Rr(x,GW.d,19,13,1,13);
 Rr(x,GW.k,4,15,12,10);gjPlank(x,5,16,10,8,{l:'#e8b478',m:'#c88a4a',d:'#9a6030',k:'#6a3a1a'},1);Rr(x,'#c8a64a',13,19,2,2);
 Pg(x,GRF.red[2],[-1,13,21,0,43,13]);gjClipTri(x,[0,12,21,1,42,12],()=>gjShingle(x,0,1,42,12,GRF.red));Rr(x,GRF.red[2],-1,12,44,2);
 Pg(x,GW.m,[6,26,12,26,22,36,16,36]);for(let i=0;i<4;i++)Rr(x,GW.d,9+i*3,28+i*2,4,1);
 Rr(x,'#5ab0e0',37,16,2,6);Rr(x,'#a8e0f8',37,16,1,3);if(wi)Pg(x,'#f4f8fc',[-1,12,21,0,43,12,38,10,21,3,4,10])})}
function gjRab(x,X0,Y0,W,Hh){const S=h2Se(),wi=S==='wi';
 gjGrass(x,X0+2,Y0+2,W-4,Hh-4,S,91,(a,b)=>((a-X0-W*.3)/10)**2+((b-Y0-Hh+14)/6)**2<1?1:0);gjInnerShade(x,X0+3,Y0+4,W-6,Hh-6);
 // Buddelecke mit Sand
 hdPut(x,X0+W-24,Y0+Hh-22,20,14,(a,b)=>{const d=((a-X0-W+14)/10)**2+((b-Y0-Hh+15)/6)**2+hdNoise(a/3,b/3,5)*.4;return d<1.1?(hdH(a,b,6)>.82?[204,178,120]:[224,200,142]):null});
 gjP(x,gjHutch(S),X0+W/2,Y0+34);gjP(x,gjHay(S),X0+12,Y0+Hh-10);
 if(!wi){[[X0+W/2-4,Y0+Hh-12],[X0+W/2+2,Y0+Hh-16]].forEach(([a,b])=>{Rr(x,'#e07a2e',a,b,2,4);dot(x,'#f0a050',a,b);dot(x,'#5f9a3a',a-1,b-2,2,2);dot(x,'#7ac048',a+1,b-3)});gjP(x,gjPot(S,'#e8939e'),X0+W-8,Y0+14,.6)}
 gjP(x,gjTrough(S),X0+W-14,Y0+Hh-30,.6);
 gjWattle(x,X0,X0+W,Y0+2,S);gjWattleV(x,X0,Y0+2,Y0+Hh-4,S);gjWattleV(x,X0+W-3,Y0+2,Y0+Hh-4,S);gjWattle(x,X0,X0+W,Y0+Hh-10,S)}
function gjHed(x,X0,Y0,W,Hh){const S=h2Se(),wi=S==='wi';
 gjGrass(x,X0+2,Y0+2,W-4,Hh-4,S,101,null);gjInnerShade(x,X0+3,Y0+4,W-6,Hh-6);
 // Laubteppich
 hdPut(x,X0+4,Y0+6,W-8,Hh-14,(a,b)=>{const n=hdNoise(a/6,b/4,12);if(n<.58)return null;const h=hdH(a,b,13);return wi?(h>.5?[232,238,244]:[220,228,236]):S==='so'?(h>.6?[122,138,58]:[104,120,50]):(h>.66?[200,116,44]:h>.33?[168,74,28]:[224,168,58])});
 gjP(x,gjHedgeH(S),X0+24,Y0+26);gjP(x,gjHedgeH(S),X0+W-30,Y0+Hh-14);gjP(x,gjLogs(S),X0+W/2,Y0+24);gjP(x,gjLeaves(S),X0+W/2-12,Y0+Hh-14,.6);gjP(x,gjLeaves(S),X0+16,Y0+Hh-12,.6);
 if(!wi){gjP(x,gjMush(),X0+W/2+14,Y0+28,0);gjP(x,gjMush(),X0+12,Y0+20,0)}
 {const a=X0+W-22,b=Y0+16;E(x,'#5a5a62',a,b,5,2.4);E(x,wi?'#dfeef8':'#5ab0e0',a,b,4,1.6)}
 gjWattle(x,X0,X0+W,Y0+2,S);gjWattleV(x,X0,Y0+2,Y0+Hh-4,S);gjWattleV(x,X0+W-3,Y0+2,Y0+Hh-4,S);gjWattle(x,X0,X0+W,Y0+Hh-10,S)}
function gjOwl(x,X0,Y0,W,Hh){const S=h2Se(),wi=S==='wi',T=Y0+10,B=Y0+Hh-4;
 gjSh(x,X0+W/2+4,B+2,W/2+4,4,.3);
 // Rückwand innen, Boden
 gjPlank(x,X0+3,T+6,W-6,B-T-22,{l:'#a87a4a',m:'#8a5e34',d:'#6a4424',k:'#4a2e16'},1);Rr(x,'rgba(0,0,0,.25)',X0+3,T+6,W-6,3);
 hdPut(x,X0+3,B-16,W-6,16,(a,b)=>{const h=hdH(a,b,21);return wi?(h>.7?[226,230,236]:[236,240,246]):(h>.8?[150,118,76]:h>.4?[176,142,96]:[194,160,110])});
 // Ast mit Sitzstangen, Nistkasten
 St(x,'#5e3418',3,[X0+10,B-2,X0+14,B-24,X0+22,B-40,X0+24,T+14]);St(x,'#8a5430',1,[X0+9,B-2,X0+13,B-24,X0+21,B-40]);St(x,'#5e3418',2,[X0+14,B-24,X0+W-10,B-30]);St(x,'#5e3418',2,[X0+22,B-40,X0+8,B-46]);
 if(!wi&&S!=='he')[[X0+W-12,B-31],[X0+9,B-47],[X0+25,T+13]].forEach(([a,b])=>{E(x,'#3d8445',a,b,3,2);dot(x,'#5aa84a',a-1,b-1,2,1)});
 {const a=X0+W-18,b=T+10;Rr(x,GW.k,a-1,b-1,12,14);gjPlank(x,a,b,10,12,null,1);Rr(x,'#1a100a',a+3,b+4,4,4);E(x,'#1a100a',a+5,b+6,2,2);Rr(x,GW.k,a-2,b-2,14,2)}
 gjP(x,gjTrough(S),X0+W/2+6,B-2,.5);
 // Dach mit Überstand (von oben sichtbar)
 Rr(x,GRF.moss[2],X0-2,Y0,W+4,T-Y0+6);gjShingle(x,X0-1,Y0+1,W+2,T-Y0+3,GRF.moss);Rr(x,GRF.moss[2],X0-2,T+4,W+4,2);if(wi)gjSn(x,X0-1,Y0,W+2);
 // Pfosten und Gitter vorne
 for(const a of[X0,X0+W/2-2|0,X0+W-4])gjPost(x,a,T+4,B-T-3,S,{l:'#a8784a',m:'#7a5230',d:'#5a3a20',k:'#3a2414'});
 Rr(x,'#5a3a20',X0,B-3,W,3);Rr(x,'#7a5230',X0,B-3,W,1);Rr(x,'#5a3a20',X0,T+4,W,2);
 x.save();x.globalAlpha=.42;for(let a=X0+2;a<X0+W-2;a+=3)Rr(x,'#e8ecf0',a,T+6,1,B-T-9);for(let b=T+6;b<B-3;b+=3)Rr(x,'#e8ecf0',X0+2,b,W-4,1);x.restore();
 // Tür
 {const a=X0+W/2+4,b=B-24;Rr(x,'#3a2414',a-1,b-1,14,22);Rr(x,'#7a5230',a,b,12,20);x.save();x.globalAlpha=.5;for(let i=a+1;i<a+12;i+=2)Rr(x,'#e8ecf0',i,b+2,1,16);x.restore();Rr(x,'#c8a64a',a+9,b+9,2,2)}
 h2Board(x,X0+2,B-14,'VOLIERE')}

/* ---------- Teich ---------- */
function gjPond(x,X0,Y0,S){const wi=S==='wi',cx=X0+50,cy=Y0+28,r=rng(55);
 // Ufer: Sand und Kies, dann Wasser mit Tiefe
 hdPut(x,X0-4,Y0-4,108,64,(a,b)=>{const u=(a-cx)/50,v=(b-cy)/28,d=Math.sqrt(u*u+v*v)+hdNoise(a/6,b/6,31)*.12-.06;if(d>1.04)return null;
  if(d>.9)return wi?[222,226,232]:(hdH(a,b,3)>.7?[178,164,132]:[200,184,148]);
  if(wi)return d>.8?[200,222,236]:(hdH(a,b,4)>.97?[250,252,255]:d<.45?[170,204,226]:[186,214,232]);
  if(d>.82)return[86,150,176];const t=1-d/.82;return[Math.round(70-t*34),Math.round(140-t*44),Math.round(178-t*20)]});
 // Steine rundherum
 for(let i=0;i<22;i++){const g=i/22*6.283+r()*.1,a=Math.round(cx+Math.cos(g)*47),b=Math.round(cy+Math.sin(g)*25.5);const s=gjStone();x.drawImage(s,a-5,b-3)}
 if(!wi){
  // Lichtreflexe, Seerosen mit Blüten, Schilf, Rohrkolben
  Rr(x,'#c8ecf8',cx-24,cy-10,10,1);Rr(x,'#c8ecf8',cx+6,cy+8,7,1);Rr(x,'#a8dcf0',cx-10,cy-4,5,1);
  [[cx-22,cy+6],[cx+22,cy-8],[cx+26,cy+10],[cx-4,cy-12]].forEach(([a,b],i)=>{E(x,'#2e6c34',a,b,4.4,2.6);E(x,'#5aa84a',a-.5,b-.5,3.6,2);Pg(x,'#5aa84a',[a,b,a+4,b-1,a+4,b+1]);if(i%2===0){dot(x,'#f8e4ee',a-1,b-2,3,2);dot(x,'#e8939e',a,b-2);dot(x,'#f2c94c',a,b-1)}});
  for(const a of[X0+8,X0+12,X0+16,X0+86,X0+90])for(let k=0;k<3;k++){const h=10+((a+k)%5);St(x,S==='he'?'#a8803a':'#4e8a30',1,[a+k*2,Y0+18,a+k*2+(k-1),Y0+18-h]);if(k===1){Rr(x,'#6a3a1c',a+k*2,Y0+18-h-4,2,5)}}}
 else{Rr(x,'#ffffff',cx-20,cy-8,14,1);Rr(x,'#ffffff',cx+4,cy+6,10,1);St(x,'#b8c8d8',1,[cx-10,cy-2,cx-4,cy+3,cx+2,cy+1])}}

/* ---------- Neue Anlagen (ersetzen die Zeichnung aus hof2.js) ---------- */
function gjTreeFruit(x,cx,by,S,r,c){gTree(x,cx,by,.78,S,r);if(S==='so'||S==='he')for(let j=0;j<9;j++){const a=cx-10+r()*20|0,b=by-31+r()*13|0;dot(x,'#5a1a10',a+1,b+1);dot(x,c||'#e0402a',a,b,2,2);dot(x,'#ffb0a0',a,b)}if(S==='fr')for(let j=0;j<12;j++)dot(x,r()<.5?'#f8e4ee':'#ffffff',cx-11+r()*22|0,by-33+r()*15|0,2,1)}
function gjShed(S){return gjS('sh'+S,30,28,x=>{gjPlank(x,1,10,28,17,{l:'#9a7a5a',m:'#7a5a3a',d:'#5a3e24',k:'#3a2414'},1);Pg(x,GRF.grey[2],[-1,12,15,0,31,12]);gjClipTri(x,[0,11,15,1,30,11],()=>gjShingle(x,0,1,30,11,GRF.grey));Rr(x,GRF.grey[2],-1,11,32,2);Rr(x,'#2a1a10',11,15,9,12);Rr(x,'#5a3e24',12,16,7,11);dot(x,'#c8a64a',17,21,1,1);Rr(x,'#f4f0e9',22,15,5,5);Rr(x,'#5a90b8',23,16,3,3);if(S==='wi')Pg(x,'#f4f8fc',[-1,11,15,0,31,11,27,9,15,3,3,9])})}
function gjScare(S){return gjS('sc'+S,16,26,x=>{Rr(x,GW.k,7,6,2,20);Rr(x,GW.d,1,11,14,2);Pg(x,'#4f7fc0',[3,10,13,10,12,20,4,20]);Rr(x,'#3a6aa8',3,14,10,1);dot(x,'#e8b13a',5,16,2,2);E(x,'#f0d8a8',8,6,3,3);Pg(x,'#c8a050',[2,5,8,0,14,5]);Rr(x,'#a8803a',2,4,12,2);dot(x,'#2a1a10',7,6);dot(x,'#2a1a10',9,6);for(const a of[1,14])Rr(x,'#e8c860',a,12,1,3)})}
function gjBedV(x,a,b,w,kind,S){Rr(x,GW.k,a-1,b-1,w+2,11);Rr(x,GW.m,a,b,w,9);Rr(x,GW.l,a,b,w,1);Rr(x,S==='wi'?'#e8eef4':'#5a3a24',a+1,b+2,w-2,6);if(S!=='wi')for(let j=a+2;j<a+w-3;j+=5){if(j+3>a+w)break;for(let i=0;i<w;i+=40){}
 if(kind===0){St(x,'#4a8a30',1,[j+1,b+6,j,b+1]);St(x,'#6ab048',1,[j+2,b+6,j+3,b+1]);dot(x,'#e8761a',j+1,b+6,2,2)}
 else if(kind===1){E(x,S==='he'?'#8aa844':'#5aa83a',j+2,b+5,2.6,2.2);E(x,S==='he'?'#aac064':'#8ad06a',j+1.5,b+4.5,1.6,1.2)}
 else{E(x,'#3d8445',j+2,b+5,2.4,2.2);dot(x,S==='so'?'#d8402c':'#e8b13a',j+2,b+4,2,2);dot(x,'#ffffff',j+2,b+4)}}else for(let j=a+2;j<a+w-2;j+=4)dot(x,'#ffffff',j,b+3,2,1)}
function gjPergola(x,a,b,S,r){const wi=S==='wi';for(const q of[a,a+32])for(const p of[b+4,b+26]){gjPost(x,q,p-14,16,S,{l:'#ffffff',m:'#ece6dc',d:'#c8c0b4',k:'#8a8478'})}
 for(let i=0;i<6;i++){Rr(x,'#8a8478',a-3+i*7,b-11,3,30);Rr(x,'#f4f0e9',a-2+i*7,b-11,1,30)}Rr(x,'#8a8478',a-4,b-12,42,3);Rr(x,'#f4f0e9',a-4,b-12,42,1);Rr(x,'#8a8478',a-4,b+12,42,3);Rr(x,'#f4f0e9',a-4,b+12,42,1);
 if(!wi)for(let i=0;i<46;i++){const q=a-3+r()*42|0,p=b-13+r()*28|0;if(r()<.62){dot(x,'#2e6c34',q,p,2,2);dot(x,'#4a9a44',q,p)}else{dot(x,'#7a1a2a',q+1,p+1);dot(x,S==='he'?'#d8743c':'#e85a7a',q,p,2,2);dot(x,'#ffc0d0',q,p)}}}
function gjLanterns(x,X0,X1,Y,S){x.strokeStyle='#3a3a40';x.lineWidth=1;x.beginPath();x.moveTo(X0,Y);x.quadraticCurveTo((X0+X1)/2,Y+8,X1,Y);x.stroke();for(let i=1;i<8;i++){const t=i/8,a=Math.round(X0+(X1-X0)*t),b=Math.round(Y+8*4*t*(1-t));Rr(x,'#3a3a40',a,b,1,2);Rr(x,['#f2c94c','#e8939e','#8ac0f0'][i%3],a-1,b+2,3,3);dot(x,'#ffffff',a-1,b+2)}}
h2Draw=function(x,k,R,S){const[X,Y,W,Hh]=R,r=rng(k.length*97+X),wi=S==='wi',top=Y>150,gate=top?'t':'b';
 if(k==='hw'){gjGrass(x,X+2,Y+2,W-4,Hh-4,S,141,(a,b)=>{const u=(a-X-W/2)/(W/2-22),v=(b-Y-Hh/2-2)/(Hh/2-16),d=Math.abs(Math.sqrt(u*u+v*v)-1);return d<.11?1-d*6:0});
  // Mähstreifen
  x.save();x.globalAlpha=.07;for(let a=X+4;a<X+W-4;a+=14)Rr(x,'#ffffff',a,Y+4,7,Hh-8);x.restore();gjInnerShade(x,X+2,Y+2,W-4,Hh-4);
  gTree(x,X+16,Y+34,.82,S,r);gjP(x,gjHurdle(S),X+34,Y+30);gjP(x,gjHurdle(S),X+58,Y+34);gjP(x,gjHurdle(S),X+82,Y+30);
  gjP(x,gjWeave(S),X+W-44,Y+Hh-22);gjP(x,gjAFrame(S),X+W-52,Y+34);gjP(x,gjTunnel(S),X+38,Y+Hh-16);gjP(x,gjPool(S),X+W/2+4,Y+Hh/2+12,.9);
  gjP(x,gjDogH(S,'blue'),X+W-20,Y+Hh-18);gjP(x,gjTireJ(S),X+W/2-16,Y+Hh/2+6);gjP(x,gjTrough(S),X+18,Y+Hh-12,.6);if(!wi){gjP(x,gjBall('#c8462c'),X+W/2+30,Y+26,.5);gjP(x,gjRope(),X+64,Y+Hh-30,.5)}}
 else if(k==='kl'){gjGrass(x,X+2,Y+2,W-4,Hh-4,S,152,null);
  hdPut(x,X+10,Y+Hh-32,56,26,(a,b)=>{const d=((a-X-38)/27)**2+((b-Y-Hh+19)/12)**2+hdNoise(a/4,b/4,9)*.5;return d<1.2?(hdH(a,b,4)>.82?[208,184,128]:[230,208,152]):null});
  {const a=X+W-46,b=Y+32;hdPut(x,a-22,b-12,44,24,(i,j)=>{const d=((i-a)/20)**2+((j-b)/10)**2+hdNoise(i/4,j/4,19)*.15;if(d>1.05)return null;if(d>.82)return wi?[216,222,230]:[150,140,118];return wi?[192,216,232]:d<.4?[52,118,160]:[70,140,178]});for(let i=0;i<14;i++){const g=i/14*6.283;x.drawImage(gjStone(),Math.round(a+Math.cos(g)*20)-5,Math.round(b+Math.sin(g)*10)-3)}if(!wi){E(x,'#2e6c34',a-6,b+2,3,1.8);E(x,'#5aa84a',a-6,b+1.6,2.4,1.2);Rr(x,'#c8ecf8',a+2,b-3,5,1)}}
  gjP(x,gjHutch(S),X+34,Y+38);gjP(x,gjHay(S),X+W-26,Y+Hh-12);gjP(x,gjLogs(S),X+W/2+4,Y+Hh/2+6);
  {const a=X+W/2-22,b=Y+Hh/2;Rr(x,GW.k,a-1,b-5,18,9);Rr(x,GW.d,a,b-4,16,7);Rr(x,GW.m,a,b-4,16,2);E(x,'#1a100a',a,b-1,2,3);E(x,GW.l,a+16,b-1,2,3.4);E(x,GW.d,a+16,b-1,1,2)}
  if(!wi)for(let i=0;i<10;i++){const a=X+16+r()*(W-32)|0,b=Y+14+r()*(Hh-24)|0;E(x,'#3d8445',a,b,2.6,1.8);dot(x,'#5aa84a',a-1,b-1,2,1);dot(x,'#f4f0e9',a,b-2)}
  const wall=(a,b,w,h)=>{Rr(x,'rgba(24,40,14,.22)',a+1,b+h,w,2);Rr(x,'#4a4a52',a,b,w,h);for(let j=b;j<b+h-1;j+=3)for(let i=a+((j-b)/3%2?0:3);i<a+w-1;i+=6)Rr(x,hdH(i,j,7)>.5?'#b8b8c0':'#a0a0a8',i,j+1,Math.min(5,a+w-1-i),2);Rr(x,'#d0d0d8',a,b,w,1);if(wi)Rr(x,'#f4f8fc',a,b-1,w,2)};
  const gx=X+W/2-10|0;wall(X,Y,W,6);wall(X,Y,5,Hh);wall(X+W-5,Y,5,Hh);const fy=top?Y:Y+Hh-6;wall(X,fy,gx-X,6);wall(gx+21,fy,X+W-gx-21,6);Rr(x,GW.k,gx,fy+1,21,4);Rr(x,GW.m,gx+1,fy+2,19,2);
  h2Board(x,gx+26,top?Y-12:Y+Hh-18,'KLEINTIERE');return}
 else if(k==='ob'){gjGrass(x,X+2,Y+2,W-4,Hh-4,S,163,(a,b)=>Math.abs(a-X-66)<3&&b>Y+10?1:0);
  const bw=Math.min(52,W/2-24),rows=3,gap=(Hh-20)/rows;for(let i=0;i<rows;i++)gjBedV(x,X+10,Y+12+i*gap|0,bw,i,S);
  const tx=X+bw+40;gjTreeFruit(x,tx,Y+Hh/2+4,S,r,'#e0402a');gjTreeFruit(x,tx+34,Y+Hh-14,S,r,'#e8b13a');gjTreeFruit(x,tx+56,Y+Hh/2-2,S,r,'#d8402c');
  gjP(x,gjShed(S),X+W-20,Y+36);gjP(x,gjScare(S),X+bw+18,Y+Hh-10,.7);gjP(x,gjBarrow(),X+bw+22,Y+24,.7);gjP(x,gjCan(),X+bw+6,Y+Hh-8,.5);
  {const a=X+W-46,b=Y+Hh-18;Rr(x,GW.k,a-1,b-1,16,12);gjPlank(x,a,b,14,10,null,0);Rr(x,wi?'#f4f8fc':'#4a3a24',a+1,b-2,12,3);if(!wi){dot(x,'#c8462c',a+3,b-3,2,1);dot(x,'#5aa84a',a+8,b-3,2,1)}}
  if(!wi)gjP(x,gjPot(S,'#f2c94c'),X+W-12,Y+Hh-10,.6)}
 else if(k==='bg'){gjGrass(x,X+2,Y+2,W-4,Hh-4,S,174,null);gjInnerShade(x,X+2,Y+2,W-4,Hh-4);
  gGravel(x,(a,b)=>((a-X-W/2-6)/(W/2-30))**2+((b-Y-Hh/2-3)/(Hh/2-14))**2<1,X+20,Y+8,W-40,Hh-14,S,r);
  // Trittsteine zum Tor
  for(let i=0;i<3;i++){const a=X+W/2-3,b=top?Y+8+i*5:Y+Hh-12-i*5;E(x,'#8a8a92',a+3,b+1,4,2);E(x,'#c0c0c6',a+2,b,3,1.4)}
  gjPergola(x,X+16,Y+22,S,r);gjP(x,gjTable(S),X+W/2+2,Y+Hh/2+6);gjP(x,gjTable(S),X+W-34,Y+Hh-10);gjP(x,gjBench(S),X+W/2-30,Y+Hh-8);gjP(x,gjBench(S),X+W-30,Y+26);
  for(const a of[X+W/2-40,X+W/2+36])gjP(x,gjPot(S,'#e85a7a'),a,Y+Hh-6,.6);gjP(x,gjPot(S,'#f2c94c'),X+W-12,Y+Hh/2,.6);
  if(!wi){gjP(x,gjBall('#4f7fc0'),X+W/2+20,Y+Hh/2+14,.5);gjP(x,gjRope(),X+W/2-16,Y+Hh/2+14,.4)}
  gjLanterns(x,X+14,X+W-14,Y+8,S)}
 gjFence(x,X,Y,W,Hh,S,gate,k==='ob'?{l:'#e0b884',m:'#c0925a',d:'#946638',k:'#5e3a1c'}:k==='bg'?{l:'#ffffff',m:'#ece6dc',d:'#c8c0b4',k:'#8a8478'}:null);
 h2Board(x,X+W/2+14,gate==='t'?Y-14:Y+Hh-14,{hw:'HUNDEWIESE',ob:'OBSTWIESE',bg:'KENNENLERNEN'}[k]||'')};

/* ---------- Einhängen in das Hofbild ---------- */
{const _an=annex;annex=function(x,r,sp,X0,Y0,W,Hh){if(G.built[sp]&&x===(HB&&HB.getContext('2d'))){if(sp==='rab')return gjRab(x,X0,Y0,W,Hh);if(sp==='hed')return gjHed(x,X0,Y0,W,Hh);if(sp==='owl')return gjOwl(x,X0,Y0,W,Hh)}return _an.apply(this,arguments)}}
pond=function(x,X0,Y0,S){return gjPond(x,X0,Y0,S)};
{const EMPTY=cv(1,1),SKIP=new Set(['hurdle','tunnel','tire']);const _hb=hofBg;hofBg=function(){const wf=woodFence,pr=prop;let inDr=0;
 woodFence=function(x,X0,Y0,X1,Y1,gap){if(G.built.dr&&X0===PLOT.dr[0]&&Y0===PLOT.dr[1]&&HB&&x===HB.getContext('2d')){inDr=1;return gjDogRun(x,PLOT.dr)}return wf.apply(this,arguments)};
 prop=function(n){if(inDr&&SKIP.has(n))return EMPTY;return pr(n)};
 try{return _hb.apply(this,arguments)}finally{woodFence=wf;prop=pr}}}
setTimeout(()=>{try{HB=null;if(scene==='hof')hofBg()}catch(e){console.error(e)}},300);
/* Keine Schilder: AUSBAU-Pfosten und Namensschilder an den Gehegen entfallen (Gehege erklären sich selbst) */
extSign=function(){};h2Board=function(){};
/* ---------- Gestrüpp und Gerümpel auf dem verwilderten Land, neu mit Umriss und Licht ---------- */
function gjWithSh(key,s,rx,ry){if(GJC[key+'_s'])return GJC[key+'_s'];const c=cv(s.width+4,s.height+2),x=c.getContext('2d');gjSh(x,s.width/2+1,s.height-1,rx||s.width*.42,ry||Math.max(2,s.width*.13),.3);x.drawImage(s,0,0);return GJC[key+'_s']=c}
{const _h2s=h2Spr;h2Spr=function(t,S){const wi=S==='wi',he=S==='he',fr=S==='fr';let s;
 if(t==='dorn'){const L=wi?['#6a5a48','#85705a','#a08a70','#3e3024']:he?['#7a4a1c','#a8682a','#d09040','#4a2a10']:['#2e5a28','#3e7a34','#62a044','#1a3a18'];
  s=gjS('dn'+S,24,18,x=>{[[5,17,3,10],[12,17,11,2],[19,17,21,8],[9,17,6,5],[16,17,17,4]].forEach(([a,b,c,d])=>St(x,'#4a2e18',1,[a,b,c,d]));
   const bl=[[6,11,6,5],[17,10,6,6],[12,7,7,5],[10,13,7,4],[18,14,5,3]];bl.forEach(([a,b,rx,ry])=>E(x,L[0],a,b,rx,ry));bl.forEach(([a,b,rx,ry])=>E(x,L[1],a-1,b-1,rx-1.6,ry-1.6));bl.forEach(([a,b,rx,ry])=>E(x,L[2],a-2,b-2,rx*.4,ry*.35));
   for(let i=0;i<22;i++){const a=2+(i*7)%20,b=3+(i*5)%12;dot(x,i%3?L[3]:L[2],a,b)}
   if(!wi&&!he){for(const[a,b]of[[5,10],[10,12],[15,8],[19,12],[12,6],[8,7]]){dot(x,'#2a0e1a',a+1,b+1);dot(x,fr?'#f8f0f4':'#5a1a4a',a,b,2,2);dot(x,fr?'#ffffff':'#a8508a',a,b)}}
   else if(he){for(const[a,b]of[[6,9],[14,11],[18,8]])dot(x,'#c8402c',a,b,2,2)}
   if(wi){Pg(x,'#f4f8fc',[2,9,6,5,12,3,18,5,22,10,18,8,12,6,6,8]);dot(x,'#ffffff',10,4,4,1)}},'#1a1a10')}
 else if(t==='stein'){s=gjS('sn'+S,18,12,x=>{Pg(x,'#5e626a',[1,11,2,6,5,3,10,1,14,3,17,7,17,11]);Pg(x,'#8a8e96',[2,9,3,6,6,3,10,2,13,4,14,8,10,10]);Pg(x,'#b0b4bc',[4,6,7,3,10,3,8,6]);dot(x,'#d8dce2',7,3,2,1);St(x,'#4a4e56',1,[9,5,11,8,10,10]);Pg(x,'#6e727a',[12,11,13,8,17,8,17,11]);Rr(x,'#9a9ea6',13,8,3,1);
   if(!wi){for(const[a,b]of[[3,10],[5,10],[14,7]])dot(x,'#5a8a34',a,b,2,1);dot(x,'#8ab848',4,9)}else{Pg(x,'#f4f8fc',[3,6,6,3,10,2,13,4,10,4,6,5]);dot(x,'#f4f8fc',13,8,3,1)}},'#2a2c32')}
 else if(t==='stumpf'){s=gjS('sf'+S,18,16,x=>{Pg(x,'#5a3418',[0,15,2,12,3,6,15,6,16,12,18,15,13,13,9,15,5,13]);Rr(x,'#7a4a26',3,6,12,8);Rr(x,'#9a6436',3,6,3,8);Rr(x,'#5a3418',12,6,3,8);for(let a=5;a<14;a+=3)Rr(x,'#5a3418',a,8,1,5);
   E(x,'#c89a62',9,6,6,2.6);E(x,'#a87a48',9,6,4.2,1.8);E(x,'#c89a62',9,6,2.6,1.1);dot(x,'#7a5430',9,6);St(x,'#7a5430',1,[9,6,12,5]);
   if(wi)E(x,'#f4f8fc',9,5.4,6,1.8);else{for(const[a,b]of[[1,14],[16,14],[4,12]])dot(x,'#4e8a30',a,b,2,2);if(!he){dot(x,'#c8462c',14,11,2,1);dot(x,'#f4f0e9',14,12)}else{dot(x,'#c8742c',2,12,2,1)}}},'#2a1608')}
 else if(t==='gras'){const C=wi?['#a8946a','#c8b48a','#8a7656']:he?['#a88a3a','#c8aa54','#7a6424']:['#3e7a2c','#6aa844','#2e5a20'];
  s=gjS('gr'+S,18,16,x=>{for(let i=0;i<18;i++){const a=1+i,h=6+((i*7)%8),lean=((i*5)%5)-2;St(x,C[i%3===0?2:i%2],1,[a,15,a+lean,15-h]);dot(x,C[1],a+lean,15-h)}
   if(!wi&&!he){for(const[a,b,c]of[[4,3,'#f2c94c'],[12,2,'#f4f0e9'],[15,5,'#c8a0e0']]){dot(x,c,a,b,2,2);dot(x,'#ffffff',a,b)}}if(he)for(const a of[3,9,14])Rr(x,'#e8c870',a,1,1,3);if(wi){Rr(x,'#f4f8fc',2,7,14,1);dot(x,'#f4f8fc',5,4,6,1)}},null)}
 else if(t==='holz'){s=gjS('hz'+S,24,12,x=>{const B=[[1,7,21],[3,4,18],[0,9,22]];for(const[a,b,w]of[[2,5,20],[0,8,22],[4,2,17]]){Rr(x,'#7a6452',a,b,w,3);Rr(x,'#a08a74',a,b,w,1);Rr(x,'#5a4838',a,b+2,w,1);for(let i=a+2;i<a+w-1;i+=4)dot(x,'#6a5442',i,b+1);dot(x,'#2a2020',a+2,b+1);dot(x,'#2a2020',a+w-3,b+1);dot(x,'#c8c2b8',a+w-3,b)}
   St(x,'#8a8a92',1,[19,2,21,0]);if(!wi){dot(x,'#4e8a30',1,10,3,2);dot(x,'#6aa844',19,10,2,1);dot(x,'#4e8a30',10,1,2,1)}else{Rr(x,'#f4f8fc',4,1,17,1);Rr(x,'#f4f8fc',2,4,19,1)}},'#2a1e14')}
 else if(t==='reifen'){s=gjS('rf'+S,18,12,x=>{E(x,'#1a1a1e',9,6,8.5,5.5);E(x,'#3a3a42',9,5.4,7.6,4.4);for(let i=0;i<12;i++){const g=i/12*6.283;dot(x,'#24242a',Math.round(9+Math.cos(g)*7),Math.round(5.6+Math.sin(g)*4.2))}E(x,'#2a2a30',9,6.4,4,2.4);x.globalCompositeOperation='destination-out';E(x,'#000',9,6.6,3,1.6);x.globalCompositeOperation='source-over';
   Rr(x,'#5a5a64',3,3,5,1);dot(x,'#6a6a74',13,3,2,1);if(!wi){E(x,'#3e7a2c',9,7,2.6,1.2);for(const a of[7,9,11])St(x,'#6aa844',1,[a,8,a+(a-9)/2,3]);}else{Pg(x,'#f4f8fc',[2,4,6,1,12,1,16,4,12,3,6,3])}},'#0e0e10')}
 else{s=gjS('fs'+S,14,16,x=>{Rr(x,'#8a4a24',1,2,12,13);for(let a=1;a<13;a+=3){Rr(x,'#a85a2a',a,2,1,13);Rr(x,'#6a3418',a+2,2,1,13)}Rr(x,'#c8742c',3,2,2,13);Rr(x,'#4a4a52',1,4,12,2);Rr(x,'#7a7a84',1,4,12,1);Rr(x,'#4a4a52',1,11,12,2);Rr(x,'#7a7a84',1,11,12,1);E(x,'#6a3a1c',7,2,6,1.6);E(x,'#4a2a14',7,2,4,1);
   dot(x,'#a85a2a',9,8,2,2);dot(x,'#5a2e14',4,7,1,2);if(!wi){dot(x,'#4e8a30',1,14,3,2);dot(x,'#6aa844',11,14,2,1)}else{E(x,'#f4f8fc',7,1.4,6,1.2)}},'#2a1408')}
 if(!s)return _h2s(t,S);return gjWithSh(t+S,s)}}
