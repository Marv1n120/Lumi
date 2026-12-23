/* ===== Grafik-Probe: detailreichere Pixelgrafik (Hof zuerst). Ein/aus: Einstellungen › Neue Grafik, localStorage th-hd ===== */
const HDON=()=>{try{return localStorage.getItem('th-hd')!=='0'}catch(e){return true}};
const hxa=c=>{c=c.replace('#','');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]};
const mixC=(a,b,t)=>{const A=hxa(a),B=hxa(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const hdH=(i,j,s)=>{const v=Math.sin(i*127.1+j*311.7+s*74.7)*43758.5453;return v-Math.floor(v)};
function hdNoise(x,y,s){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);const a=hdH(i,j,s),b=hdH(i+1,j,s),c=hdH(i,j+1,s),d=hdH(i+1,j+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];const bay=(x,y)=>BAY[(y&3)*4+(x&3)]/16;
function hdPut(x,X,Y,W,H,fn){X=Math.max(0,X|0);Y=Math.max(0,Y|0);W=Math.min(W|0,x.canvas.width-X);H=Math.min(H|0,x.canvas.height-Y);if(W<=0||H<=0)return;const im=x.getImageData(X,Y,W,H),d=im.data;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const c=fn(X+i,Y+j,d,(j*W+i)*4);if(c){const k=(j*W+i)*4;d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255}}x.putImageData(im,X,Y)}
/* ---------- Gras ---------- */
function grassTones(P){const w=P[0]==='#eef3f8';if(w)return{t:['#c9d6e6','#dbe4f0','#eaf0f7','#f7fafd','#ffffff'].map(hxa),bl:'#b8c8dc',hi:'#ffffff',w:1};
 const b=P[0];return{t:[mixC(b,'#1f4a2a',.42),mixC(b,'#2a5a30',.22),b,mixC(b,'#d8f0a0',.18),mixC(b,'#f4ffc0',.34)].map(hxa),bl:mixC(b,'#173a22',.55),hi:mixC(b,'#f6ffd0',.45),w:0}}
function grassHD(x,X,Y,W,H,r,P){const T=grassTones(P),s=(X*7+Y*3)%97;
 hdPut(x,X,Y,W,H,(a,b)=>{let v=hdNoise(a/46,b/38,s)*.55+hdNoise(a/15,b/12,s+3)*.3+hdNoise(a/5,b/4,s+7)*.15;let k=Math.floor(v*5.2-.6+bay(a,b)*.9);k=Math.max(0,Math.min(4,k));if(!T.w&&hdH(a,b,s+11)<.07)k=Math.max(0,k-1);return T.t[k]});
 if(T.w){for(let i=0;i<W*H/70;i++){const a=X+r()*W|0,b=Y+r()*H|0;dot(x,'#ffffff',a,b);dot(x,'#d4e2f2',a+1,b+1)}for(let i=0;i<W*H/900;i++){const a=X+r()*W|0,b=Y+r()*H|0;dot(x,'#c2d2e6',a,b,2,1);dot(x,'#aebfd6',a+1,b+1,1,1)}return}
 const D=T.bl,L=T.hi,M=mixC(P[0],'#2a5a30',.1);
 const tuft=(a,b,k)=>{const sh=[[[0,0,D],[0,-1,M],[0,-2,L],[-1,-1,D],[-2,-2,M],[-2,-3,L],[1,-1,D],[2,-2,M],[2,-3,L]],[[0,0,D],[-1,0,D],[-1,-1,M],[-1,-2,L],[1,-1,M],[1,-2,M],[2,-3,L],[0,-2,M],[0,-3,L]],[[0,0,D],[0,-1,M],[1,-2,L],[-1,-1,M],[-1,-2,L]]][k];sh.forEach(([i,j,c])=>dot(x,c,a+i,b+j))};
 for(let i=0;i<W*H/55;i++){const a=X+2+r()*(W-4)|0,b=Y+3+r()*(H-3)|0;if(hdNoise(a/20,b/20,s+5)<.35&&r()<.6)continue;tuft(a,b,r()<.15?1:r()<.5?2:0)}
 for(let i=0;i<W*H/2600;i++){const a=X+r()*W|0,b=Y+r()*H|0;dot(x,'#8a8478',a,b,2,1);dot(x,'#c8c0b0',a,b);dot(x,'#5e5a52',a,b+1,2,1)}
 for(let i=0;i<W*H/1800;i++){const a=X+3+r()*(W-6)|0,b=Y+3+r()*(H-6)|0;[[0,-1],[-1,0],[1,0],[0,1]].forEach(([u,v])=>dot(x,'#5f9a3c',a+u,b+v));dot(x,'#3f7a2c',a,b)}}
/* ---------- Pflaster ---------- */
function cobbleHD(x,r,X,Y,W,H){const S=season();Rr(x,'#6e6252',X,Y,W,H);const base=['#b8a98e','#c4b597','#ad9e84','#cbbd9f','#b2a690'];
 for(let j=Y;j<Y+H;j+=6){const off=((j-Y)/6)%2?4:0;let i=X-off;while(i<X+W){const w=6+(r()*4|0),a=Math.max(X,i+1),b2=Math.min(X+W,i+w),h=Math.min(5,Y+H-j-1);if(b2-a>=2&&h>=2){const c=base[r()*base.length|0];Rr(x,c,a,j+1,b2-a,h);Rr(x,mixC(c,'#fff4dc',.35),a,j+1,b2-a-1,1);Rr(x,mixC(c,'#fff4dc',.2),a,j+2,1,h-2);Rr(x,mixC(c,'#4a3e30',.25),a,j+h,b2-a,1);Rr(x,mixC(c,'#4a3e30',.18),b2-1,j+1,1,h);if(r()<.25)dot(x,mixC(c,'#4a3e30',.3),a+1+(r()*(b2-a-2)|0),j+2+(r()*(h-2)|0));if(S!=='wi'&&r()<.12)dot(x,'#6f8a3e',b2,j+h)}i+=w}}
 if(S!=='wi'){const t=(a,b)=>{dot(x,'#4f8a38',a,b);dot(x,'#7fb85a',a,b-1)};for(let i=X;i<X+W;i+=2+(r()*3|0)){if(r()<.5)t(i,Y);if(r()<.5)t(i,Y+H)}for(let j=Y;j<Y+H;j+=2+(r()*3|0)){if(r()<.5)t(X,j);if(r()<.5)t(X+W-1,j)}}}
/* ---------- Bäume und Büsche ---------- */
const TPAL={so:['#16331f','#2b5a30','#3d7a38','#5a9a44','#86c25a','#b8e07a'],fr:['#16331f','#2f6234','#45843c','#64a64c','#90cc64','#c4e98a'],he:['#3a1a0e','#7a3018','#b0501e','#d47a28','#eca63a','#f8d070'],wi:['#1a2e28','#2e4a3e','#40604e','#567a62','#e8f0f8','#ffffff']};
function clumps(W,H,cx,cy,R,n,seed){const L=[];const r=rng(seed);L.push([cx,cy,R*.62]);for(let i=0;i<n;i++){const a=r()*Math.PI*2,d=R*(.35+r()*.45);L.push([cx+Math.cos(a)*d*1.05,cy+Math.sin(a)*d*.8,R*(.34+r()*.18)])}return L}
function leafCanvas(W,H,L,pal,opt){const c=cv(W,H),x=c.getContext('2d'),im=x.createImageData(W,H),d=im.data,P=pal.map(hxa),inC=(i,j)=>L.some(([a,b,rr])=>(i-a)**2+(j-b)**2<=rr*rr);
 const M=new Uint8Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(inC(i+.5,j+.5))M[j*W+i]=1;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){if(!M[j*W+i])continue;let best=L[0],bd=1e9;const pi=i+.5,pj=j+.5;for(const q of L){const dd=((pi-q[0])**2+(pj-q[1])**2)/(q[2]*q[2]);if(dd<=1){const z=-q[1]-Math.sqrt(1-dd)*q[2]*.6;if(z<bd){bd=z;best=q}}}
  const[a,b,rr]=best,dx=(i-a)/rr,dy=(j-b)/rr,lit=-(dx*.62+dy*.78);let k=Math.floor(2.2+lit*2.2+bay(i,j)*.8);if(opt&&opt.snow&&dy<-.25)k=dy<-.55?5:4;else k=Math.max(1,Math.min(opt&&opt.snow?3:5,k));
  const edge=!M[j*W+i-1]||!M[j*W+i+1]||!M[(j-1)*W+i]||!M[(j+1)*W+i]||i===0||j===0||i===W-1||j===H-1;if(edge)k=0;else{const below=L.some(q=>q!==best&&q[1]<b&&((i-q[0])**2+(j-q[1])**2)<=(q[2]+1)**2&&((i-q[0])**2+(j-q[1])**2)>(q[2]-1)**2&&j>q[1]);if(below&&k>1)k=1}
  const o=(j*W+i)*4,C=P[k];d[o]=C[0];d[o+1]=C[1];d[o+2]=C[2];d[o+3]=255}
 x.putImageData(im,0,0);return c}
function treeHD(S,W,H){return()=>{const c=cv(W,H),x=c.getContext('2d'),pal=TPAL[S],cx=W/2;
 x.fillStyle='rgba(20,40,20,.28)';x.beginPath();x.ellipse(cx,H-3,W*.34,3.2,0,0,7);x.fill();
 const tw=6,tx=cx-tw/2;Rr(x,'#3a2414',tx-1,H*.52,tw+2,H*.46);Rr(x,'#6b4428',tx,H*.52,tw,H*.46);Rr(x,'#8a5a34',tx+1,H*.52,2,H*.46);Rr(x,'#4f3018',tx+tw-2,H*.52,2,H*.46);for(let j=H*.56|0;j<H-4;j+=4)dot(x,'#4f3018',tx+2+(j%3),j,1,2);Pg(x,'#5a3820',[tx-3,H-3,tx,H-9,tx,H-3]);Pg(x,'#5a3820',[tx+tw+3,H-3,tx+tw,H-9,tx+tw,H-3]);Rr(x,'#3a2414',tx-3,H-3,tw+6,1);
 const L=clumps(W,H,cx,H*.36,W*.44,7,W*13+H+S.length);x.drawImage(leafCanvas(W,Math.ceil(H*.8),L,pal,{snow:S==='wi'}),0,0);
 const r=rng(W+H);if(S==='fr')for(let i=0;i<22;i++){const a=4+r()*(W-8)|0,b=3+r()*(H*.6)|0;const px=x.getImageData(a,b,1,1).data;if(px[3]&&px[1]>60){dot(x,'#f4b8cc',a,b);dot(x,'#fde4ec',a,b-1)}}
 if(S==='so')for(let i=0;i<5;i++){const a=6+r()*(W-12)|0,b=6+r()*(H*.5)|0;const px=x.getImageData(a,b,1,1).data;if(px[3]&&px[1]>90){dot(x,'#d8402c',a,b);dot(x,'#ff8a70',a,b-1)}}
 if(S==='he')for(let i=0;i<10;i++){const a=r()*W|0,b=H-6+r()*5|0;dot(x,pick(['#d47a28','#b0501e','#eca63a']),a,b,2,1)}
 return c}}
function bushHD(S,W,H){return()=>{const c=cv(W,H),x=c.getContext('2d'),pal=TPAL[S==='wi'?'wi':S==='he'?'he':'so'];x.fillStyle='rgba(20,40,20,.25)';x.beginPath();x.ellipse(W/2,H-2,W*.42,2.2,0,0,7);x.fill();
 const L=[[W*.3,H*.58,H*.42],[W*.7,H*.58,H*.42],[W*.5,H*.42,H*.44],[W*.18,H*.7,H*.28],[W*.82,H*.7,H*.28]];x.drawImage(leafCanvas(W,H-1,L,pal,{snow:S==='wi'}),0,0);
 if(S!=='wi'&&S!=='he'){const r=rng(W*3+H);for(let i=0;i<4;i++){const a=4+r()*(W-8)|0,b=3+r()*(H-8)|0;const cc=pick(['#f2c94c','#e8556a','#f6ead2']);dot(x,cc,a,b);dot(x,mixC(cc,'#000000',.3),a,b+1)}}return c}}
/* ---------- Haus ---------- */
function houseHD(x,X,Y){const W=144,RH=50,WH=54,TOP=Y+RH,r=rng(77);
 // Dachziegel: Rundungen und Schattierung
 for(let i=0;i<RH;i++){const ins=Math.round((RH-i)/RH*24),a=X-6+ins,b=X+W+6-ins,row=Math.floor(i/6),m=i%6;const skip=k=>(i>=7&&i<=33&&((k>=X+26&&k<=X+50)||(k>=X+W-50&&k<=X+W-26)))||(i<14&&k>=X+W-36&&k<=X+W-18);for(let k=a+((row%2)?4:0);k<b-7;k+=8){if(skip(k)||skip(k+7))continue;if(m===4)dot(x,'#8f3528',k+1,Y+i,6,1);if(m===1)dot(x,'#e07a60',k+2,Y+i,3,1);if(m===0)dot(x,'#a63e30',k,Y+i,1,1)}}
 Rr(x,'rgba(60,20,10,.35)',X-6,TOP,W+12,3);Rr(x,'rgba(60,20,10,.18)',X,TOP+3,W,2);
 // Putz mit Struktur
 hdPut(x,X,TOP+4,W,WH-4,(a,b,d,o)=>{const c=[d[o],d[o+1],d[o+2]];if(Math.abs(c[0]-242)>6||Math.abs(c[1]-228)>8||Math.abs(c[2]-196)>10)return null;const v=hdNoise(a/6,b/5,9)*.7+hdNoise(a/2,b/2,4)*.3;const t=v+bay(a,b)*.25;return t>.82?[248,238,212]:t<.38?[228,212,178]:null});
 // Holzmaserung der Balken
 hdPut(x,X,TOP,W,WH,(a,b,d,o)=>{const c=[d[o],d[o+1],d[o+2]];if(c[0]===110&&c[1]===64&&c[2]===34){return hdH(a,b>>1,3)<.18?[88,48,24]:hdH(a>>1,b,5)<.08?[132,84,48]:null}return null});
 // Vorhänge und Spiegelung in den Fenstern
 for(const wx of[X+28,X+W-44]){Rr(x,'#f4e3d4',wx,TOP+8,3,14);Rr(x,'#f4e3d4',wx+11,TOP+8,3,14);dot(x,'#e0c8b4',wx+2,TOP+8,1,14);dot(x,'#e0c8b4',wx+11,TOP+8,1,14);Rr(x,'#5a90b8',wx+3,TOP+18,8,4);dot(x,'#ffffff',wx+4,TOP+9,1,3);dot(x,'#ffffff',wx+5,TOP+9,1,1);Rr(x,'rgba(0,0,0,.18)',wx-2,TOP+28,18,2)}
 // Efeu an der Ecke
 const iv=(a,b)=>{dot(x,'#2f6234',a,b,2,2);dot(x,'#5a9a44',a,b,1,1);dot(x,'#86c25a',a+1,b,1,1)};for(let j=TOP+WH-2;j>TOP+6;j-=2){const a=X+W-3+Math.round(Math.sin(j/5)*2);iv(a,j);if(r()<.45)iv(a-3,j-1);if(r()<.25)iv(a-5,j+1)}for(let j=TOP+WH-2;j>TOP+24;j-=2){const a=X+1+Math.round(Math.sin(j/4)*1.5);iv(a,j);if(r()<.4)iv(a+3,j)}
 // Regenrinne, Fallrohr, Sockel und Schlagschatten
 Rr(x,'#8a8f9a',X-6,TOP-1,W+12,2);dot(x,'#c8ced8',X-6,TOP-1,W+12,1);Rr(x,'#7a7f8a',X+W+2,TOP,3,WH);dot(x,'#b8bec8',X+W+2,TOP,1,WH);for(let j=TOP+6;j<TOP+WH;j+=12)Rr(x,'#5a5f6a',X+W+1,j,5,1);
 Rr(x,'#8a8070',X-2,TOP+WH-3,W+4,4);for(let i=X;i<X+W;i+=7)dot(x,'#6e6658',i,TOP+WH-3,1,4);dot(x,'#a89e8c',X-2,TOP+WH-3,W+4,1);Rr(x,'rgba(20,30,10,.28)',X-4,TOP+WH+1,W+10,3);Rr(x,'rgba(20,30,10,.14)',X-6,TOP+WH+4,W+14,2)}
/* ---------- Zaun, Gehweg, Straße ---------- */
function picketHD(x,X0,X1,Y){Rr(x,'rgba(20,40,20,.22)',X0,Y+11,X1-X0,2);for(let X=X0;X<X1;X++){dot(x,'#b8b0a2',X,Y+3,1,2);dot(x,'#e8e2d8',X,Y+3);dot(x,'#b8b0a2',X,Y+8,1,2);dot(x,'#e8e2d8',X,Y+8)}for(let X=X0;X<X1;X+=5){Rr(x,'#8a8070',X-1,Y,5,12);Rr(x,'#f4f0e9',X,Y,3,11);dot(x,'#ffffff',X,Y,1,10);dot(x,'#cfc6b6',X+2,Y+1,1,10);dot(x,'#8a8070',X,Y-1);dot(x,'#8a8070',X+2,Y-1);dot(x,'#f4f0e9',X+1,Y-1);dot(x,'#8a8070',X+1,Y-2)}}
function streetHD(x,S){const r=rng(5);
 // Gehweg aus Platten
 Rr(x,'#9a9ea8',0,266,480,28);for(let j=266;j<292;j+=13)for(let i=((j-266)/13%2)*8;i<480;i+=16){Rr(x,'#b4b8c0',i+1,j+1,14,11);dot(x,'#c8ccd4',i+1,j+1,14,1);dot(x,'#c8ccd4',i+1,j+1,1,11);dot(x,'#9ca0aa',i+1,j+11,14,1);dot(x,'#a4a8b2',i+14,j+1,1,11);if(r()<.18){let a=i+3+(r()*8|0),b=j+3;for(let k=0;k<5;k++){dot(x,'#8a8e98',a,b);a+=r()<.5?1:0;b++}}if(r()<.1)dot(x,'#a8acb6',i+4+(r()*8|0),j+4+(r()*5|0),2,1)}
 Rr(x,'#d4d6dc',0,292,480,2);Rr(x,'#7a7e88',0,293,480,1);
 // Asphalt
 hdPut(x,0,294,480,26,(a,b)=>{const v=hdNoise(a/3,b/3,21)*.6+hdNoise(a/14,b/9,8)*.4+bay(a,b)*.25;return v>.78?[124,128,136]:v<.36?[92,96,104]:[108,112,120]});Rr(x,'rgba(0,0,0,.22)',0,294,480,2);
 for(let i=6;i<480;i+=28){Rr(x,'#e9e6de',i,306,14,2);for(let k=0;k<3;k++)dot(x,'#a8a8a8',i+(r()*14|0),306+(r()*2|0))}
 if(S==='wi'){for(let i=0;i<120;i++)dot(x,'#eef2f8',r()*480|0,294+r()*26|0,3,1);for(let i=0;i<480;i+=2)dot(x,'#f4f8fc',i,266,2,2)}}
/* ---------- Einhängen ---------- */
const HDO={grassFill,cobble,houseExt,picket};
grassFill=function(x,X,Y,W,H,r,P){if(HDON())return grassHD(x,X,Y,W,H,r,P);return HDO.grassFill.apply(this,arguments)};
cobble=function(x,r,X,Y,W,H){if(HDON())return cobbleHD(x,r,X,Y,W,H);return HDO.cobble.apply(this,arguments)};
houseExt=function(x,X,Y){const v=HDO.houseExt.apply(this,arguments);if(HDON())houseHD(x,X,Y);return v};
picket=function(x,X0,X1,Y){if(!HDON())return HDO.picket.apply(this,arguments);if(x.canvas===HB&&Y===254&&X0===0)streetHD(x,season());return picketHD(x,X0,X1,Y)};
const HDP0={};['tree','treeSp','treeA','treeW','bush','bushA','bushW'].forEach(k=>{if(PROPS[k])HDP0[k]=PROPS[k]});
const HDP1={tree:treeHD('so',40,46),treeSp:treeHD('fr',40,46),treeA:treeHD('he',40,46),treeW:treeHD('wi',40,46),bush:bushHD('so',24,16),bushA:bushHD('he',24,16),bushW:bushHD('wi',24,16)};
function hdApply(){const on=HDON();Object.keys(HDP0).forEach(k=>{PROPS[k]=on?HDP1[k]:HDP0[k];delete PR[k]});if(HB)hofBg();Object.keys(RB).forEach(k=>RB[k]=null);try{if(typeof furClear==='function')furClear()}catch(e){}}
hdApply();
H.hdtog=()=>{localStorage.setItem('th-hd',HDON()?'0':'1');hdApply();if(scene==='hof')hofBg();else enter(scene);labels();if(D)renderD();toast(HDON()?'Neue Grafik ist an.':'Alte Grafik ist wieder an.')};
const _env14=DLG.env;DLG.env=v=>_env14(v)+`<div class="btns"><button class="px${HDON()?' grn':' alt'}" data-a="hdtog">Neue Grafik: ${HDON()?'an':'aus'}</button></div>`;
/* ---------- Dorf: Gras mit Wegen statt Pflasterfläche, dichte Bäume (Grafik-Stufe 2) ---------- */
function pathShape(x,fn){x.beginPath();fn(x)}
function cobbleIn(x,r,shape,X,Y,W,H){const cw=x.canvas.width,ch=x.canvas.height,t=cv(cw,ch),tx=t.getContext('2d'),mk=cv(cw,ch),mx=mk.getContext('2d');cobbleHD(tx,r,X,Y,W,H);mx.fillStyle='#000';pathShape(mx,shape);mx.fill();
 const M=mx.getImageData(0,0,cw,ch).data,T=tx.getImageData(0,0,cw,ch).data,im=x.getImageData(0,0,cw,ch),d=im.data,In=(i,j)=>i>=0&&j>=0&&i<cw&&j<ch&&M[(j*cw+i)*4+3]>127;
 for(let j=Y;j<Math.min(ch,Y+H);j++)for(let i=X;i<Math.min(cw,X+W);i++){const k=(j*cw+i)*4;if(In(i,j)){const e=!In(i-1,j)||!In(i+1,j)||!In(i,j-1)||!In(i,j+1);if(e){d[k]=92;d[k+1]=80;d[k+2]=60}else{const e2=!In(i,j-2)||!In(i-2,j)||!In(i+2,j);const f=e2?.86:1;d[k]=T[k]*f;d[k+1]=T[k+1]*f;d[k+2]=T[k+2]*f}d[k+3]=255}else if(In(i,j-1)){d[k]=d[k]*.72;d[k+1]=d[k+1]*.72;d[k+2]=d[k+2]*.72}}
 x.putImageData(im,0,0)}
function grassLip(x,r,X0,X1,Y){const S=season();if(S==='wi')return;const g=GSA();for(let i=X0;i<X1;i+=2){if(r()<.55)dot(x,r()<.5?g[2]:g[1],i,Y+(r()*2|0),1,1+(r()*2|0))}}
const ORTD=[]; // Deko auf den Grasinseln: [art,x,y]
function ortGround(x,r){const S=season(),sh=q=>{
  q.rect(0,128,960,34);q.rect(0,150,34,64);q.rect(0,252,960,46);
  q.moveTo(386,190);q.ellipse(280,190,106,62,0,0,7);q.moveTo(152,190);q.ellipse(130,190,22,12,0,0,7);
  q.roundRect?q.roundRect(552,134,272,124,10):q.rect(552,134,272,124);
  q.moveTo(127,238);q.ellipse(95,238,32,22,0,0,7);q.roundRect?q.roundRect(394,218,88,40,8):q.rect(394,218,88,40);q.moveTo(527,178);q.ellipse(505,178,22,16,0,0,7)};
 cobbleIn(x,r,sh,0,118,960,182);grassLip(x,r,0,960,161);grassLip(x,r,0,960,251);
 // Beete und Hecken auf den Grasinseln
 const bed=(a,b,w)=>{Rr(x,'#5a3820',a-1,b-1,w+2,10);Rr(x,'#6b4428',a,b,w,8);Rr(x,'#4a2e18',a,b+6,w,2);if(S==='wi'){Rr(x,'#eef3f8',a,b,w,3);return}const F=S==='he'?['#d96a1e','#e8a33a','#b04a2a']:['#e8556a','#f2c94c','#f4f0e9','#c9a6d8','#f2b8cc'];for(let i=a+2;i<a+w-2;i+=3){Rr(x,'#3d7a3a',i,b-2,2,4);dot(x,F[(i*7)%F.length],i,b-4,2,2);dot(x,'#5a9a4a',i+1,b,1,2)}};
 bed(30,226,40);bed(500,226,40);bed(842,182,44);
 const hedge=(a,b,w)=>{for(let i=a;i<a+w;i+=7){E(x,'rgba(0,0,0,.14)',i+4,b+5,6,2);E(x,S==='wi'?'#dfe8f0':'#2f6a32',i+4,b,6,6);E(x,S==='wi'?'#ffffff':S==='he'?'#9a9a3a':'#4a8a40',i+3,b-2,4,3);if(S==='so'&&(i*13)%5===0)dot(x,'#e8556a',i+5,b-1,2,2)}};
 hedge(388,180,40);hedge(916,226,40)}
const ORTT=[[836,236],[938,196]];const ORTTB=[[836,236],[938,196]];
function lanePaths(x,r){const sh=q=>{q.rect(0,440,960,20);q.rect(168,300,24,142);q.rect(628,300,24,142)};cobbleIn(x,r,sh,0,300,960,160);grassLip(x,r,0,960,459)}
const TRH={},TRB={};
const _tree0=tree,_big0=bigTree;
tree=function(x,a,b){if(!HDON())return _tree0(x,a,b);const S=season(),k=S;const c=TRH[k]||(TRH[k]=treeHD(S,36,42)());x.drawImage(c,Math.round(a-18),Math.round(b-40))};
bigTree=function(x,a,b){if(!HDON())return _big0(x,a,b);const S=season();const c=TRB[S]||(TRB[S]=treeHD(S,58,68)());x.drawImage(c,Math.round(a-29),Math.round(b-66))};
function bigTreeS(x,a,b){const S=season();const c=TRM[S]||(TRM[S]=treeHD(S,52,60)());x.drawImage(c,Math.round(a-26),Math.round(b-58))}const TRM={};
const _ortBgHD=ortBg;ortBg=function(){const c=_ortBgHD();if(HDON()){const x=c.getContext('2d');ORTTB.forEach(([a,b])=>{if(season()==='wi'&&a===836)return;bigTreeS(x,a,b)})}return c};
const _solHD=solids;solids=function(s){const R=_solHD(s);if(s==='ort'&&HDON())ORTT.forEach(([a,b])=>R.push([a-6,b-5,a+6,b+2]));return R};
/* ---------- Bäume, Stufe 2: runde buschige Krone, Blattstruktur, kurzer kräftiger Stamm ---------- */
const TPAL2={so:['#10261a','#1d4426','#2c6230','#3f8238','#5fa444','#8cc85a','#bfe484'],fr:['#10261a','#21482a','#336a34','#4b8c3e','#6cae4c','#98d066','#c8ea8e'],he:['#2e140a','#5e2614','#8e3c18','#b85a1e','#d8822a','#eeaa40','#f8d070'],wi:['#122420','#203a32','#2e4e42','#406654','#5a806a','#e4eef6','#ffffff']};
function treeHD2(S,W,H){return()=>{const c=cv(W,H),x=c.getContext('2d'),P=TPAL2[S].map(hxa),cx=W/2,cy=H*.38,rx=W*.47,ry=H*.35,r=rng(W*31+H*7+S.length);
 // Schatten am Boden
 x.fillStyle='rgba(16,40,16,.3)';x.beginPath();x.ellipse(cx,H-3,W*.36,3.4,0,0,7);x.fill();
 // Stamm mit Wurzeln
 const tw=Math.max(5,Math.round(W*.16)),tx=Math.round(cx-tw/2),t0=Math.round(H*.56);Rr(x,'#2e1c10',tx-1,t0,tw+2,H-3-t0);Rr(x,'#6b4428',tx,t0,tw,H-4-t0);Rr(x,'#8a5a34',tx+1,t0,Math.max(1,tw*.3|0),H-4-t0);Rr(x,'#4a2e18',tx+tw-2,t0,2,H-4-t0);for(let j=t0+3;j<H-6;j+=3)dot(x,'#4a2e18',tx+2+((j*7)%Math.max(1,tw-3)),j,1,2);
 Pg(x,'#4a2e18',[tx-4,H-3,tx,H-10,tx+2,H-3]);Pg(x,'#4a2e18',[tx+tw+4,H-3,tx+tw,H-10,tx+tw-2,H-3]);Pg(x,'#6b4428',[tx-2,H-4,tx,H-9,tx+1,H-4]);Rr(x,'#2e1c10',tx-4,H-3,tw+8,1);
 // Büschel: Rand-Lappen plus innere
 const L=[[cx,cy+ry*.1,Math.min(rx,ry)*.62]],n=6+Math.round(W/12);for(let i=0;i<n;i++){const a=i/n*Math.PI*2+r()*.5,rr=W*(.18+r()*.08);L.push([cx+Math.cos(a)*(rx-rr*.95),cy+Math.sin(a)*(ry-rr*.9),rr])}for(let i=0;i<2+W/20;i++){const a=-Math.PI/2+(r()-.5)*2.4,d=.2+r()*.35;L.push([cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,W*(.16+r()*.06)])}
 const im=x.getImageData(0,0,W,H),d=im.data,top=new Int16Array(W*H).fill(-1);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){let b=-1,bz=1e9;for(let q=0;q<L.length;q++){const[a,bb,rr]=L[q],dd=((i+.5-a)**2+(j+.5-bb)**2)/(rr*rr);if(dd<=1){const z=-bb-Math.sqrt(1-dd)*rr*.7;if(z<bz){bz=z;b=q}}}top[j*W+i]=b}
 const IN=(i,j)=>i>=0&&j>=0&&i<W&&j<H&&top[j*W+i]>=0,hh=(i,j)=>{const v=Math.sin(i*12.9898+j*78.233+W)*43758.55;return v-Math.floor(v)};
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=top[j*W+i];if(q<0)continue;const o=(j*W+i)*4;let k;
  if(!IN(i-1,j)||!IN(i+1,j)||!IN(i,j-1)||!IN(i,j+1))k=0;else{
   const[a,b,rr]=L[q],ldx=(i-a)/rr,ldy=(j-b)/rr,gdx=(i-cx)/rx,gdy=(j-cy)/ry;let lit=-(ldx*.55+ldy*.8)*.55-(gdx*.45+gdy*.75)*.6;
   const cell=hh(i/3|0,j/3|0),lx=i%3,ly=j%3,leaf=(cell<.5?(lx===ly||lx===ly+1):(lx+ly===2||lx+ly===3))&&cell>.12;
   k=Math.round(2.7+lit*2.6+bay(i,j)*.5);if(leaf)k+=lit>-.1?1:-1;
   const up=j>0?top[(j-1)*W+i]:-1,up2=j>1?top[(j-2)*W+i]:-1;if(up>=0&&up!==q&&L[up][1]<b)k=1;else if(up2>=0&&up2!==q&&L[up2][1]<b)k=Math.min(k,2); // Kante zwischen Büscheln
   if(gdy>.55)k-=1;k=Math.max(1,Math.min(6,k));if(S==='wi'){k=Math.min(k,4);if(ldy<-.35&&gdy<.3)k=ldy<-.6?6:5}}
  const C=P[k];d[o]=C[0];d[o+1]=C[1];d[o+2]=C[2];d[o+3]=255}
 x.putImageData(im,0,0);
 if(S==='fr')for(let i=0;i<W*.5;i++){const a=r()*W|0,b=r()*H*.75|0;if(IN(a,b)&&IN(a,b+1)&&top[b*W+a]>=0){dot(x,'#f4b8cc',a,b);dot(x,'#fde4ec',a,b-1)}}
 if(S==='so')for(let i=0;i<W/10;i++){const a=r()*W|0,b=r()*H*.6|0;if(IN(a,b)&&IN(a+1,b+1)){dot(x,'#c8301c',a,b,2,2);dot(x,'#ff8a70',a,b)}}
 if(S==='he')for(let i=0;i<W/4;i++)dot(x,pick(['#d47a28','#b0501e','#eca63a']),r()*W|0,H-6+r()*5|0,2,1);
 return c}}
treeHD=treeHD2;['tree','treeSp','treeA','treeW'].forEach((k,i)=>{HDP1[k]=treeHD2(['so','fr','he','wi'][i],40,46)});for(const o of [TRH,TRB,TRM])for(const k in o)delete o[k];hdApply();
/* ---------- Häuser, Stufe 2: Schindeldach, Fenster mit Glanz, Holzwände, Konturen ---------- */
const _roofT0=roofT,_win0=win;
const cl=v=>Math.max(0,Math.min(255,v|0));
roofT=function(x,X0,Y0,W,Hh,c,ov){if(!HDON())return _roofT0(x,X0,Y0,W,Hh,c,ov);const C=hxa(c),D=hxa(shade(c,-.55)),seed=X0*7+Y0*13;
 const inT=(i,j)=>{if(j<Y0||j>=Y0+Hh)return false;const t=(j+.5-Y0)/Hh,a=X0+14-(14+ov)*t,b=X0+W-14+(14+ov)*t;return i+.5>=a&&i+.5<=b};
 hdPut(x,X0-ov-1,Y0-1,W+2*ov+3,Hh+5,(i,j)=>{
  if(!inT(i,j)){ // Schatten unter der Traufe
   if(j>=Y0+Hh&&j<Y0+Hh+3&&i>=X0&&i<X0+W)return null;return null}
  if(!inT(i-1,j)||!inT(i+1,j)||!inT(i,j-1))return D;
  const t=(j-Y0)/Hh,a=X0+14-(14+ov)*t,b=X0+W-14+(14+ov)*t,u=(i-a)/(b-a);
  if(j>=Y0+Hh-2){const f=j===Y0+Hh-1?-.45:-.3;return hxa(shade(c,f))}
  if(j<Y0+2)return hxa(shade(c,j===Y0?.28:.12));
  const row=Math.floor((j-Y0-2)/5),ry=(j-Y0-2)%5,off=row%2?4:0,col=Math.floor((i-X0+off+40)/8),rx=(i-X0+off+40)%8,h=hdH(row,col,seed);
  let f=(h-.5)*.12-t*.1+(u<.12?.1:u>.88?-.16:0);
  if(ry===4)f-=.38;else if(rx===0)f-=.24;else if(ry===0)f+=.12;else if(rx===1&&ry<3)f+=.08;
  if(ry===3&&(rx===7||rx===1))f-=.2;
  const tt=f<0?0:255,p=Math.abs(f);return[cl(C[0]+(tt-C[0])*p),cl(C[1]+(tt-C[1])*p),cl(C[2]+(tt-C[2])*p)]});
 x.fillStyle='rgba(30,18,10,.28)';x.fillRect(X0,Y0+Hh,W,3);x.fillStyle='rgba(30,18,10,.12)';x.fillRect(X0,Y0+Hh+3,W,2);
 if(season()==='wi'){Pg(x,'#ffffff',[X0+14,Y0,X0+W-14,Y0,X0+W-12,Y0+4,X0+12,Y0+4]);Pg(x,'#dfe8f2',[X0+12,Y0+4,X0+W-12,Y0+4,X0+W-12,Y0+5,X0+12,Y0+5]);for(let i=X0-ov;i<X0+W+ov;i+=5)dot(x,'#ffffff',i,Y0+Hh-2,4,2)}};
win=function(x,a,b,w,h,sh,box){if(!HDON())return _win0(x,a,b,w,h,sh,box);a=Math.round(a);b=Math.round(b);
 if(sh){for(const sx of [a-6,a+w+1]){Rr(x,'#2e1c10',sx,b-1,5,h+2);Rr(x,sh,sx+1,b,3,h);for(let j=b+1;j<b+h-1;j+=2)Rr(x,shade(sh,-.28),sx+1,j,3,1);Rr(x,shade(sh,.25),sx+1,b,1,h)}}
 Rr(x,'#2e1c10',a-2,b-2,w+4,h+4);Rr(x,'#f2e8d6',a-1,b-1,w+2,h+2);
 hdPut(x,a,b,w,h,(i,j)=>{const u=(j-b)/h,d=(i-a)+(j-b);if((d%9===3||d%9===4)&&u<.85)return[214,236,246];return u<.35?[74,108,150]:u<.7?[100,142,182]:[132,176,210]});
 Rr(x,'#f2e8d6',a+Math.floor(w/2)-1,b,2,h);Rr(x,'#f2e8d6',a,b+Math.floor(h/2)-1,w,1);Rr(x,'rgba(0,0,0,.25)',a,b,w,1);
 Rr(x,'#2e1c10',a-3,b+h+1,w+6,3);Rr(x,'#c8b294',a-2,b+h+1,w+4,1);
 if(box){Rr(x,'#2e1c10',a-3,b+h+2,w+6,5);Rr(x,'#8a5a34',a-2,b+h+3,w+4,3);Rr(x,'#a8703e',a-2,b+h+3,w+4,1);if(season()==='wi')Rr(x,'#ffffff',a-2,b+h+1,w+4,2);else for(let i=0;i<w+2;i+=2){dot(x,'#2f6a32',a-1+i,b+h,2,3);if(i%4===0)dot(x,['#e8556a','#f2c94c','#f4f0e9','#c9a6d8'][(i/4|0)%4],a-1+i,b+h-1,2,2)}}};
function wallHD(x,X,Y,W,H,col){const C=hxa(col),near=(d,k)=>Math.abs(d[k]-C[0])+Math.abs(d[k+1]-C[1])+Math.abs(d[k+2]-C[2])<34;
 hdPut(x,X,Y,W,H,(i,j,d,k)=>{if(!near(d,k))return null;const row=(j-Y)%4,u=(i-X)/W;let f=(hdNoise(i/5,j/2,3)-.5)*.06;if(row===3)f-=.13;else if(row===0)f+=.07;if(u<.04)f-=.12;else if(u>.95)f-=.18;if(j-Y<3)f-=.2;
  const tt=f<0?0:255,p=Math.abs(f);return[cl(C[0]+(tt-C[0])*p),cl(C[1]+(tt-C[1])*p),cl(C[2]+(tt-C[2])*p)]});
 Rr(x,'#2e1c10',X-1,Y,1,H);Rr(x,'#2e1c10',X+W,Y,1,H)}
function baseHD(x,X,Y,W){Rr(x,'#2e1c10',X-1,Y-1,W+2,1);for(let i=X;i<X+W;i+=7){const h=hdH(i,Y,4);Rr(x,'#5e5a54',i,Y,7,5);Rr(x,h<.5?'#8e8880':'#a09a90',i+1,Y,5,4);Rr(x,'#b8b2a8',i+1,Y,5,1)}}
const _lane0=laneHouse,_res0=resHouse,_shop0=shopFront;
laneHouse=function(x,R,i){_lane0(x,R,i);if(!HDON())return;wallHD(x,R.x-48,346,96,54,R.w);baseHD(x,R.x-48,400,96);};
resHouse=function(x,R,i){_res0(x,R,i);if(!HDON())return;wallHD(x,R.x-38,62,76,52,R.w);baseHD(x,R.x-38,112,76)};
shopFront=function(x,k,B){_shop0(x,k,B);if(!HDON())return;wallHD(x,B.x-52,46,104,68,B.w);baseHD(x,B.x-52,113,104)};
/* ---------- Lindenweg: vier Häuser mit eigener Form ---------- */
const inPoly=(P,px,py)=>{let c=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const xi=P[i],yi=P[i+1],xj=P[j],yj=P[j+1];if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))c=!c}return c};
const tone=(C,f)=>{const t=f<0?0:255,p=Math.min(1,Math.abs(f));return[cl(C[0]+(t-C[0])*p),cl(C[1]+(t-C[1])*p),cl(C[2]+(t-C[2])*p)]};
function polyBox(P){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<P.length;i+=2){a=Math.min(a,P[i]);c=Math.max(c,P[i]);b=Math.min(b,P[i+1]);d=Math.max(d,P[i+1])}return[Math.floor(a)-1,Math.floor(b)-1,Math.ceil(c-a)+3,Math.ceil(d-b)+3]}
function roofPoly(x,P,col,o){o=o||{};const C=hxa(col),D=hxa(shade(col,-.6)),[bx,by,bw,bh]=polyBox(P),IN=(i,j)=>inPoly(P,i+.5,j+.5),sp=o.split,seed=bx*3+by;
 hdPut(x,bx,by,bw,bh,(i,j)=>{if(!IN(i,j))return null;if(!IN(i-1,j)||!IN(i+1,j)||!IN(i,j-1)||!IN(i,j+1))return D;
  if(!IN(i,j+2))return tone(C,-.42);if(!IN(i,j+3))return tone(C,-.28);
  const row=Math.floor((j+40)/4),ry=(j+40)%4,off=row%2?3:0,cc=Math.floor((i+off+60)/6),rx=(i+off+60)%6,h=hdH(row,cc,seed);
  let f=(h-.5)*.14;if(sp!=null)f+=i<sp?.08:-.16;if(o.side)f-=.1;
  if(ry===3)f-=.36;else if(rx===0)f-=.22;else if(ry===0)f+=.13;
  if(sp!=null&&Math.abs(i+.5-sp)<1)f=.25;
  return tone(C,f)});
 if(season()==='wi'){x.save();x.beginPath();x.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)x.lineTo(P[i],P[i+1]);x.closePath();x.clip();x.fillStyle='rgba(255,255,255,.78)';x.fillRect(bx,by,bw,Math.max(4,bh*.45));x.restore()}}
function wallBox(x,X,Y,W,H,col,st,P){const C=hxa(col),IN=P?(i,j)=>inPoly(P,i+.5,j+.5):(i,j)=>i>=X&&i<X+W&&j>=Y&&j<Y+H;const[bx,by,bw,bh]=P?polyBox(P):[X,Y,W,H];
 hdPut(x,bx,by,bw,bh,(i,j)=>{if(!IN(i,j))return null;if(!IN(i-1,j)||!IN(i+1,j))return[46,28,16];let f=(hdNoise(i/4,j/3,9)-.5)*.07;const u=(i-bx)/bw;
  if(st==='h'){const r=(j+400)%4;if(r===3)f-=.16;else if(r===0)f+=.08}
  else if(st==='v'){const r=(i+500)%5;if(r===4)f-=.24;else if(r===0)f+=.1;if((j*7+Math.floor(i/5)*13)%23===0)f-=.1}
  else if(st==='stone'){const row=Math.floor((j+400)/5),ry=(j+400)%5,cc=Math.floor((i+500+(row%2)*4)/8),rx=(i+500+(row%2)*4)%8;f+=(hdH(row,cc,2)-.5)*.22;if(ry===4||rx===7)f=-.38;else if(ry===0||rx===0)f+=.1}
  else if(st==='brick'){const row=Math.floor((j+400)/3),ry=(j+400)%3,cc=Math.floor((i+500+(row%2)*3)/6),rx=(i+500+(row%2)*3)%6;f+=(hdH(row,cc,5)-.5)*.16;if(ry===2||rx===5)f=.28}
  if(u<.05)f-=.1;else if(u>.94)f-=.16;if(P?!IN(i,j-3):j<Y+3)f-=.22;return tone(C,f)})}
function doorHD(x,cx,bot,col,w,h){w=w||14;h=h||24;const a=Math.round(cx-w/2),t=bot-h;Rr(x,'#2e1c10',a-2,t-2,w+4,h+2);Rr(x,'#c8b294',a-1,t-1,w+2,1);Rr(x,col,a,t,w,h);Rr(x,shade(col,.18),a,t,1,h);Rr(x,shade(col,-.3),a+w-1,t,1,h);
 Rr(x,shade(col,-.22),a+2,t+3,w-4,7);Rr(x,shade(col,-.22),a+2,t+13,w-4,8);Rr(x,shade(col,.1),a+2,t+3,w-4,1);Rr(x,shade(col,.1),a+2,t+13,w-4,1);Rr(x,'#bfe0f0',a+3,t+4,w-6,4);dot(x,'#f2c94c',a+w-4,t+13,2,2);Rr(x,'#8e8880',a-4,bot,w+8,2);Rr(x,'#6e6a64',a-4,bot+2,w+8,1)}
function roundWin(x,cx,cy,r){E(x,'#2e1c10',cx,cy,r+1.5,r+1.5);E(x,'#f2e8d6',cx,cy,r+.5,r+.5);E(x,'#6a9ac8',cx,cy,r-.5,r-.5);E(x,'#a8d0ea',cx-1,cy-1,r*.45,r*.45);Rr(x,'#f2e8d6',cx-.5,cy-r,1,2*r);Rr(x,'#f2e8d6',cx-r,cy-.5,2*r,1)}
function chimHD(x,a,top,bot,col){Rr(x,'#2e1c10',a-1,top-1,10,bot-top+1);wallBox(x,a,top,8,bot-top,col||'#9a5a44','brick');Rr(x,'#2e1c10',a-2,top-2,12,3);Rr(x,'#6e6a64',a-1,top-1,10,1);if(season()==='wi')Rr(x,'#ffffff',a-2,top-4,12,2)}
function bedHD(x,a,b,w,i){Rr(x,'#2e1c10',a-1,b-1,w+2,6);Rr(x,'#6b4428',a,b,w,4);if(season()==='wi'){Rr(x,'#ffffff',a,b-1,w,2);return}for(let k=a+1;k<a+w-1;k+=3){Rr(x,'#2f6a32',k,b-3,2,4);dot(x,['#e8556a','#f2c94c','#c9a6d8','#f4f0e9','#f2b8cc'][(k+i)%5],k,b-5,2,2)}}
function porchHD(x,a,w,top,col){Rr(x,'#2e1c10',a-1,top-1,w+2,5);Rr(x,col,a,top,w,3);Rr(x,shade(col,.2),a,top,w,1);[a+1,a+w-4].forEach(p=>{Rr(x,'#2e1c10',p-1,top+3,5,404-top-3);Rr(x,'#f2e8d6',p,top+3,3,404-top-3);Rr(x,'#c8b294',p+2,top+3,1,404-top-3)});Rr(x,'#8a5a34',a-2,401,w+4,3);Rr(x,'#a8703e',a-2,401,w+4,1)}
const LHD=[
 (x,R,i)=>{const X0=R.x-48,c=R.x; // Giebelhaus mit Veranda
  Rr(x,'rgba(0,0,0,.16)',X0+14,404,76,5);wallBox(x,X0+12,348,72,56,R.w,'v');
  roofPoly(x,[X0+2,352,c,300,X0+94,352,X0+84,352,c,312,X0+12,352],R.r,{split:c});wallBox(x,0,0,0,0,R.w,'v',[X0+11,353,c,310,X0+85,353]);
  chimHD(x,R.x+22,304,322);roundWin(x,c,334,5);
  win(x,R.x-30,360,12,14,R.sh,0);win(x,R.x+18,360,12,14,R.sh,0);porchHD(x,R.x-22,44,378,shade(R.r,-.1));doorHD(x,c,404,shade(R.sh,-.15));bedHD(x,X0+14,400,16,i);bedHD(x,X0+66,400,16,i+2)},
 (x,R,i)=>{const X0=R.x-48,c=R.x; // Winkelhaus mit Anbau
  Rr(x,'rgba(0,0,0,.16)',X0+4,404,94,5);wallBox(x,X0+2,348,58,56,R.w,'h');roofPoly(x,[X0-3,352,X0+62,352,X0+54,318,X0+10,318],R.r,{});
  chimHD(x,R.x+22,304,330);wallBox(x,X0+56,350,40,54,R.w,'h');roofPoly(x,[X0+51,356,X0+76,310,X0+101,356,X0+93,356,X0+76,322,X0+59,356],R.r,{split:X0+76});wallBox(x,0,0,0,0,R.w,'h',[X0+58,357,X0+76,320,X0+94,357]);win(x,X0+72,339,8,8);
  win(x,X0+10,362,12,14,R.sh,1);win(x,X0+64,362,24,16,null,1);doorHD(x,c,404,R.sh);bedHD(x,X0+4,400,20,i)},
 (x,R,i)=>{const X0=R.x-48,c=R.x; // Cottage mit tiefem Dach und Gauben
  Rr(x,'rgba(0,0,0,.16)',X0+4,404,94,5);wallBox(x,X0+2,370,92,34,R.w,'stone');chimHD(x,R.x+22,304,330,'#8e8880');
  roofPoly(x,[X0-6,376,X0+102,376,X0+82,314,X0+14,314],R.r,{});
  [c-26,c+2].forEach(d=>{wallBox(x,d-8,338,16,16,R.w,'h');win(x,d-4,343,8,8);roofPoly(x,[d-12,341,d,327,d+12,341,d+9,341,d,331,d-9,341],shade(R.r,-.05),{split:d});wallBox(x,0,0,0,0,R.w,'h',[d-9,342,d,330,d+9,342])});
  win(x,R.x-38,382,12,12,R.sh,1);win(x,R.x+26,382,12,12,R.sh,1);doorHD(x,c,404,R.sh,14,22);bedHD(x,X0+20,400,14,i);bedHD(x,X0+62,400,14,i+1)},
 (x,R,i)=>{const X0=R.x-48,c=R.x; // schmales zweistöckiges Haus mit Schuppen
  Rr(x,'rgba(0,0,0,.16)',X0+8,404,90,5);wallBox(x,X0+70,372,26,32,'#9a7a56','v');roofPoly(x,[X0+66,374,X0+100,374,X0+100,364,X0+70,358],'#6a6a72',{side:1});
  Rr(x,'#2e1c10',X0+77,382,14,22);Rr(x,'#7a5a38',X0+78,383,12,21);x.strokeStyle='#4a3020';x.lineWidth=1;x.beginPath();x.moveTo(X0+78,383);x.lineTo(X0+90,404);x.moveTo(X0+90,383);x.lineTo(X0+78,404);x.stroke();
  wallBox(x,X0+8,328,62,76,R.w,'brick');roofPoly(x,[X0+2,332,X0+76,332,X0+64,304,X0+14,304],R.r,{});chimHD(x,R.x+22,304,372);
  win(x,R.x-34,338,12,14,R.sh,1);win(x,R.x+6,338,12,14,R.sh,1);Rr(x,'#2e1c10',X0+8,358,62,1);win(x,R.x-34,370,12,14,R.sh,0);doorHD(x,c+2,404,R.sh);bedHD(x,X0+10,400,18,i)}];
const LLIGHT=[[[-24,367],[24,367],[0,334]],[[-30,369],[28,370],[28,343]],[[-32,388],[32,388],[-26,347],[2,347]],[[-28,345],[12,345],[-28,377]]];
laneHouse=function(x,R,i){if(!HDON())return _lane0(x,R,i);const X0=R.x-48,sv=x.getImageData(X0-6,300,110,101);_lane0(x,R,i);x.putImageData(sv,X0-6,300);LHD[i](x,R,i);
 if(i===0){Rr(x,'#6b4428',X0+4,406,2,16);Rr(x,'#c98a52',X0-1,402,12,6);Pg(x,'#5a6a8a',[X0-3,403,X0+13,403,X0+5,397]);dot(x,'#e8c26a',X0+1,408,8,1)}};
(function(){if(!LIGHTS.ort)return;const old=new Set();SH.forEach(R=>{old.add((R.x-31)+','+363);old.add((R.x+31)+','+363);old.add(R.x+','+384)});const keep=LIGHTS.ort.filter(l=>!old.has(l[0]+','+l[1]));const add=[];SH.forEach((R,i)=>LLIGHT[i].forEach(([a,b])=>add.push([R.x+a,b,18])));const L0=LIGHTS.ort.slice();LIGHTS.ort=keep.concat(add);LIGHTS.ort.__old=L0;
 const _hdA=hdApply;hdApply=function(){_hdA();LIGHTS.ort=HDON()?keep.concat(add):L0}})();

/* Platz geordnet: Tafel als Infoecke am Dorfeingang, Brunnen allein in der Mitte */
if(HDON()){BRD[0]=130;BRD[1]=172;RB.ort=null}
/* Ordnung im Dorf: keine Bäume auf der Straße oder vor Ladenschildern, Wegweiser neben die Wege */
if(HDON()){TREES.splice(0);RB.ort=null}
{const _sgo=SGN.ort;SGN.ort=()=>HDON()?[[52,206,'TIERHEIM',-1],[200,286,'LINDENWEG',1],[620,286,'LINDENWEG',-1]]:_sgo()}
{const _ob=ortBg;ortBg=function(){const c=_ob();if(HDON()){const x=c.getContext('2d'),S=season();for(const k in OB){const a=OB[k].x+70;if(a>560)continue; // Pflanzkübel in der Lücke zwischen den Läden
 Rr(x,'rgba(0,0,0,.18)',a-7,114,14,3);Rr(x,'#2e1c10',a-6,104,12,11);Rr(x,'#9a5a3a',a-5,105,10,9);Rr(x,'#b8704a',a-5,105,10,2);if(S==='wi'){E(x,'#2f5a3a',a,99,6,6);E(x,'#ffffff',a,96,5,3)}else{E(x,'#1d4426',a,98,7,7);E(x,S==='he'?'#b0602a':'#3f8238',a-1,97,5,5);E(x,S==='he'?'#d8822a':'#5fa444',a-2,95,3,3);if(S!=='he')dot(x,['#e8556a','#f2c94c','#f4f0e9','#c9a6d8'][(a/7|0)%4],a+2,97,2,2)}}}return c}}
/* Läden innen: sauberer Rahmen statt gezackter Bodenkante */
{const _ib=inBg;inBg=function(s){const c=_ib(s);if(HDON()&&c&&c.getContext){const x=c.getContext('2d'),W=c.width,H=c.height;[[0,0,9,H],[W-9,0,9,H],[0,H-4,W,4]].forEach(([a,b,w,h])=>Rr(x,'#3a2414',a,b,w,h));[[3,'#5a3820'],[7,'#6b4428'],[W-8,'#6b4428'],[W-4,'#5a3820']].forEach(([a,c])=>Rr(x,c,a,0,1,H-4));Rr(x,'#2a1a0e',8,0,1,H-4);Rr(x,'#2a1a0e',W-9,0,1,H-4);Rr(x,'#5a3820',0,H-4,W,1)}return c}}
/* ===== Läden und Wohnhäuser mit eigenen Formen (nur HD) ===== */
function awnHD(x,a,w,y,col){const n=Math.max(3,Math.round(w/7)),s=w/n;Rr(x,'#2e1c10',a-1,y-1,w+2,2);for(let i=0;i<n;i++){const c=i%2?'#f4f0e9':col;Pg(x,c,[a+i*s,y,a+(i+1)*s,y,a+(i+1)*s,y+5,a+i*s+s/2,y+7,a+i*s,y+5]);Rr(x,shade(c,-.18),a+i*s,y+4,s,1)}Rr(x,shade(col,.2),a,y,w,1)}
function shopWin(x,a,y,w,h,k,arch){Rr(x,'#2e1c10',a-2,y-2,w+4,h+4);if(arch){E(x,'#2e1c10',a+w/2,y,w/2+2,w/3+2);E(x,'#8ab8d6',a+w/2,y,w/2,w/3)}Rr(x,'#8ab8d6',a,y,w,h);for(let j=0;j<h;j++)Rr(x,'rgba(255,255,255,'+(.22*(1-j/h)).toFixed(3)+')',a,y+j,w,1);Pg(x,'rgba(255,255,255,.28)',[a+3,y+h,a+8,y,a+12,y,a+7,y+h]);
 Rr(x,'#6b4428',a,y+h-4,w,4);Rr(x,'#8a5a34',a,y+h-4,w,1);const it=SHI[k];for(let i=0;i<Math.floor((w-2)/9);i++)it(x,a+5+i*9,y+h-4,i);Rr(x,'#c8b294',a-2,y+h+2,w+4,2)}
const SHI={arzt:(x,a,b,i)=>{if(i%2){Rr(x,'#f4f4f4',a-3,b-9,7,9);Rr(x,'#3a9a5a',a-1,b-7,3,1);Rr(x,'#3a9a5a',a,b-8,1,3)}else{E(x,'#5a9a4a',a,b-5,3,4);Rr(x,'#b5603a',a-2,b-3,5,3)}},
 pfote:(x,a,b,i)=>{[()=>{Rr(x,'#c8462c',a-3,b-9,6,9);Rr(x,'#f4f0e9',a-2,b-7,4,2)},()=>{Rr(x,'#4f7fc0',a-3,b-11,6,11);E(x,'#f4f0e9',a,b-6,1.5,1.5)},()=>{E(x,'#f2c94c',a,b-3,3,3)},()=>{Rr(x,'#f4f0e9',a-4,b-3,8,2);E(x,'#f4f0e9',a-4,b-2,1.5,1.5);E(x,'#f4f0e9',a+4,b-2,1.5,1.5)}][i%4]()},
 baeck:(x,a,b,i)=>{[()=>{E(x,'#a8693a',a,b-3,4,3);E(x,'#c98a52',a,b-4,3,1)},()=>{E(x,'#d9a05a',a,b-4,4,4);dot(x,'#f4e3c1',a-1,b-6,2,1)},()=>{E(x,'#f4e3c1',a,b-2,4,2);E(x,'#f2b8cc',a,b-4,3,2);dot(x,'#c8462c',a,b-7,1,1)},()=>{E(x,'#c98a52',a,b-5,4,5);E(x,'#a8693a',a,b-5,2,3)}][i%4]()},
 gaert:(x,a,b,i)=>{Pg(x,'#b5603a',[a-3,b,a+3,b,a+2,b-5,a-2,b-5]);E(x,'#3d8445',a,b-8,4,4);dot(x,['#e8556a','#f2c94c','#c9a6d8','#f4f0e9'][i%4],a-1,b-11,3,2)}};
function hangSign(x,a,k){Rr(x,'#2a2a30',a-1,58,9,1);Rr(x,'#2a2a30',a+6,58,1,4);Rr(x,'#5a3820',a,62,13,12);Rr(x,'#f4e3c1',a+1,63,11,10);const ix=a+6.5,iy=68;
 if(k==='arzt'){Rr(x,'#3a9a5a',ix-3,iy-1,6,2);Rr(x,'#3a9a5a',ix-1,iy-3,2,6)}if(k==='pfote'){E(x,'#b5483a',ix,iy+1,2,1.6);[-2,0,2].forEach(o=>dot(x,'#b5483a',ix+o-.5,iy-2,1,1))}if(k==='baeck'){E(x,'#c98a52',ix,iy,4,2)}if(k==='gaert'){Rr(x,'#3d8445',ix-.5,iy-1,1,4);dot(x,'#e8556a',ix-1.5,iy-3,3,2)}}
function seasonDeco(x,a,w,y){const S=season();if(S==='wi')for(let i=0;i<=w/7;i++)dot(x,['#ffe08a','#ff9a5a','#9ad0ff','#f2b8cc'][i%4],a+i*7,y+Math.sin(i/(w/7)*Math.PI)*4,2,2);if(S==='so')for(let i=0;i<w/8;i++)Pg(x,['#c8462c','#f2c94c','#4f7fc0','#5f8a3a'][i%4],[a+i*8,y,a+i*8+6,y,a+i*8+3,y+5])}
function potHD(x,a,b,S){Pg(x,'#2e1c10',[a-6,b-9,a+6,b-9,a+5,b,a-5,b]);Pg(x,'#b5603a',[a-5,b-8,a+5,b-8,a+4,b-1,a-4,b-1]);Rr(x,'#d0805a',a-5,b-8,10,1);if(S==='wi'){E(x,'#ffffff',a,b-10,5,2);return}E(x,'#1d4426',a,b-12,6,5);E(x,S==='he'?'#c0702a':'#3f8238',a-1,b-13,4,3);if(S!=='he')[[-3,-14,'#e8556a'],[2,-15,'#f2c94c'],[3,-11,'#f4f0e9']].forEach(([p,q,c])=>dot(x,c,a+p,b+q,2,2))}
const SHD={
 arzt:(x,B)=>{const c=B.x,X0=c-52;Rr(x,'rgba(0,0,0,.16)',X0+6,116,98,5);wallBox(x,X0+4,40,96,76,'#e8eef0','p');Rr(x,'#c8d0d4',X0+4,80,96,2);
  chimHD(x,c+22,4,24,'#8e8880');roofPoly(x,[X0-2,44,X0+106,44,X0+90,12,X0+14,12],B.r,{});seasonDeco(x,X0+4,96,45);
  win(x,c-44,52,12,14,'#4f8a6a',1);win(x,c+32,52,12,14,'#4f8a6a',1);E(x,'#2e1c10',c,59,8,8);E(x,'#f4f4f4',c,59,7,7);Rr(x,'#3a9a5a',c-5,57,10,4);Rr(x,'#3a9a5a',c-2,54,4,10);
  shopWin(x,X0+9,86,26,22,'arzt');shopWin(x,X0+69,86,26,22,'arzt');
  Rr(x,'#2e1c10',c-12,84,24,32);[c-10,c+1].forEach(a=>{Rr(x,'#9ac4dc',a,86,9,30);Rr(x,'#c8e4f2',a,86,9,2);Rr(x,'#e8eef0',a+(a<c?8:0),86,1,30)});Rr(x,'#8e8880',c-16,116,32,2);
  Rr(x,'#2e1c10',c-21,75,42,8);Rr(x,B.r,c-20,76,40,6);Rr(x,shade(B.r,.25),c-20,76,40,1);ptxt(x,'PRAXIS',c-12,77,'#f4f4f4');[c-19,c+16].forEach(a=>{Rr(x,'#2e1c10',a-1,83,5,33);Rr(x,'#e8eef0',a,83,3,33)});
  hangSign(x,X0+107,'arzt')},
 pfote:(x,B)=>{const c=B.x,X0=c-52,L=c-38,R=c+38,S=season();Rr(x,'rgba(0,0,0,.16)',X0+2,116,104,5);
  wallBox(x,X0+2,86,14,30,'#a8784e','v');roofPoly(x,[X0-1,88,L+1,78,L+1,86,X0-1,92],'#6a6a72',{side:1});Rr(x,'#2e1c10',X0+5,94,8,8);Rr(x,'#8ab8d6',X0+6,95,6,6);E(x,'#e8a23a',X0+9,100,3,1.5);
  const P=[L,116,L,52];for(let k=1;k<=4;k++)P.push(L+7*k,61-9*k+9-9,L+7*k,52-9*k);const top=16;const Q=[];for(let i=P.length-2;i>=0;i-=2)Q.push(2*c-P[i],P[i+1]);const PP=P.concat(Q);wallBox(x,0,0,0,0,'#c47a5c','brick',PP);for(let s=0;s<4;s++){const a=L+s*7,b=52-s*9;Rr(x,'#e8dcc8',a-1,b-1,9,2);Rr(x,'#e8dcc8',2*c-a-8,b-1,9,2)}Rr(x,'#e8dcc8',L+27,top-1,R-L-54,2);
  Rr(x,'#e8dcc8',L,82,R-L,3);roundWin(x,c,34,5);win(x,c-24,52,12,14,'#4f7fc0',0);win(x,c+12,52,12,14,'#4f7fc0',0);
  shopWin(x,L+4,90,22,20,'pfote',1);shopWin(x,R-26,90,22,20,'pfote',1);awnHD(x,L+2,26,85,B.r);awnHD(x,R-28,26,85,B.r);
  doorHD(x,c,116,'#4f7fc0',14,26);hangSign(x,X0+107,'pfote');if(S==='wi')seasonDeco(x,L,R-L,48)},
 baeck:(x,B)=>{const c=B.x,X0=c-52,t='#5a3820';Rr(x,'rgba(0,0,0,.16)',X0+4,116,100,5);wallBox(x,X0+2,46,100,70,B.w,'p');
  Rr(x,t,X0+2,46,100,3);Rr(x,t,X0+2,80,100,3);[0,22,40,58,76,97].forEach(o=>Rr(x,t,X0+2+o,46,3,36));x.strokeStyle=t;x.lineWidth=2;x.beginPath();[[5,49,22,80],[22,49,5,80],[81,49,97,80],[97,49,81,80]].forEach(([a,b,cc,d])=>{x.moveTo(X0+2+a,b);x.lineTo(X0+2+cc,d)});x.stroke();
  chimHD(x,c+22,2,24);roofPoly(x,[X0-4,50,X0+108,50,X0+98,26,X0+6,26],B.r,{});roofPoly(x,[X0+6,27,X0+98,27,X0+84,12,X0+20,12],shade(B.r,.12),{});
  [c-26,c+14].forEach(d=>{wallBox(x,d-1,30,14,14,B.w,'p');win(x,d+2,33,8,8);roofPoly(x,[d-4,32,d+6,23,d+16,32],shade(B.r,-.05),{split:d+6})});seasonDeco(x,X0+2,100,48);
  win(x,c-44,52,12,14,'#8a5a34',1);win(x,c+32,52,12,14,'#8a5a34',1);
  [[X0+6,36],[X0+62,36]].forEach(([a,w])=>{Pg(x,'#2e1c10',[a-2,112,a+w+2,112,a+w-1,86,a+1,86]);shopWin(x,a+2,90,w-4,18,'baeck');roofPoly(x,[a-3,88,a+w+3,88,a+w-2,82,a+2,82],'#4f8a7a',{})});
  Rr(x,'#2e1c10',c-10,82,20,34);E(x,'#2e1c10',c,84,10,6);Rr(x,'#8a5a34',c-8,86,16,30);E(x,'#8a5a34',c,86,8,4);Rr(x,'#6b4428',c-6,90,5,10);Rr(x,'#6b4428',c+1,90,5,10);dot(x,'#f2c94c',c+4,102,2,2);Rr(x,'#9a9488',c-13,114,26,3);
  Rr(x,'#2a2a30',c-1,68,2,8);x.strokeStyle='#d99a3a';x.lineWidth=2;x.beginPath();x.ellipse(c-3,72,3,3,0,0,7);x.ellipse(c+3,72,3,3,0,0,7);x.stroke();
  hangSign(x,X0+107,'baeck')},
 gaert:(x,B)=>{const c=B.x,X0=c-52,m=X0+36,S=season();Rr(x,'rgba(0,0,0,.16)',X0+2,116,104,5);
  wallBox(x,X0+4,58,64,58,'#b8cfa4','v');roofPoly(x,[X0-2,60,m,18,X0+74,60,X0+66,60,m,28,X0+6,60],B.r,{split:m});wallBox(x,0,0,0,0,'#b8cfa4','v',[X0+5,61,m,26,X0+67,61]);
  Rr(x,'#2e1c10',m-7,38,14,16);Rr(x,'#8a5a34',m-6,39,12,15);Rr(x,'#5a3820',m,39,1,15);chimHD(x,X0+56,28,48,'#8e8880');
  win(x,X0+12,64,12,14,'#5a7a3a',1);win(x,X0+48,64,12,14,'#5a7a3a',1);shopWin(x,X0+10,88,26,20,'gaert');doorHD(x,c,116,'#5a7a3a',14,26);Rr(x,'#c8b294',c-18,112,8,1);
  const G0=X0+70,G1=X0+104;Rr(x,'#2e1c10',G0,74,G1-G0,42);for(let j=76;j<114;j++)Rr(x,'rgba(190,226,236,'+(.85-.25*(j-76)/38).toFixed(3)+')',G0+1,j,G1-G0-2,1);
  Pg(x,'#2e1c10',[G0-1,76,(G0+G1)/2,60,G1+1,76]);Pg(x,'#cfe8f0',[G0+1,75,(G0+G1)/2,62,G1-1,75]);Pg(x,'rgba(255,255,255,.5)',[G0+4,74,(G0+G1)/2-2,64,(G0+G1)/2,64,G0+8,74]);
  for(let a=G0+8;a<G1;a+=8)Rr(x,'#e8eef0',a,76,1,40);Rr(x,'#e8eef0',G0,94,G1-G0,1);Rr(x,'#e8eef0',G0,76,G1-G0,1);Rr(x,'#e8eef0',(G0+G1)/2,62,1,14);
  if(S!=='wi')for(let a=G0+4;a<G1-2;a+=6){E(x,'#3d8445',a,108,3,5);E(x,'#5a9a4a',a-1,106,2,2);if(S!=='he')dot(x,['#e8556a','#f2c94c','#c9a6d8'][(a/6|0)%3],a,103,2,2)}else Rr(x,'#ffffff',G0+2,62,G1-G0-4,2);
  Rr(x,'#6b4428',G0+2,110,G1-G0-4,4);Rr(x,'#8a5a34',G0+2,110,G1-G0-4,1);potHD(x,X0+3,116,S);seasonDeco(x,X0+4,64,59);hangSign(x,X0+107,'gaert')}};
const HSD2=[
 (x,R,i)=>{const c=R.x;Rr(x,'rgba(0,0,0,.16)',c-33,116,70,5);wallBox(x,c-34,62,68,54,R.w,'h');roofPoly(x,[c-40,66,c,24,c+40,66,c+31,66,c,34,c-31,66],R.r,{split:c});wallBox(x,0,0,0,0,R.w,'h',[c-31,67,c,32,c+31,67]);roundWin(x,c,50,5);chimHD(x,c+16,26,46)},
 (x,R,i)=>{const c=R.x;Rr(x,'rgba(0,0,0,.16)',c-35,116,72,5);wallBox(x,c-36,58,72,58,R.w,'h');chimHD(x,c-26,26,44);roofPoly(x,[c-42,62,c+42,62,c+26,28,c-26,28],R.r,{});wallBox(x,c-8,38,16,18,R.w,'h');win(x,c-4,42,8,9);roofPoly(x,[c-12,41,c,29,c+12,41,c+9,41,c,33,c-9,41],shade(R.r,-.05),{split:c})},
 (x,R,i)=>{const c=R.x;Rr(x,'rgba(0,0,0,.16)',c-33,116,70,5);wallBox(x,c-34,88,68,28,R.w,'stone');wallBox(x,c-34,60,68,29,R.w,'p');Rr(x,'#5a3820',c-34,87,68,2);
  chimHD(x,c+18,24,44,'#8e8880');roofPoly(x,[c-40,64,c+40,64,c+30,44,c+16,30,c-16,30,c-30,44],R.r,{});Rr(x,shade(R.r,-.3),c-30,44,60,1);[c-14,c+6].forEach(d=>{win(x,d,46,8,9)})}];
const _shopHD0=shopFront;shopFront=function(x,k,B){if(!HDON()||!SHD[k])return _shopHD0(x,k,B);SHD[k](x,B)};
const _resHD0=resHouse;resHouse=function(x,R,i){if(!HDON()||!HSD2[i])return _resHD0(x,R,i);HSD2[i](x,R,i);
 win(x,R.x-30,68,12,12,R.sh,1);win(x,R.x+18,68,12,12,R.sh,1);win(x,R.x-30,94,12,12,R.sh);win(x,R.x+18,94,12,12,R.sh);doorHD(x,R.x,116,shade(R.sh,-.1),14,26);
 Rr(x,'#f4e3c1',R.x-4,82,8,6);Rr(x,'#5a3820',R.x-4,82,8,1);ptxt(x,String(i+1),R.x-1,83,'#2a1d15');
 Rr(x,'#3a3a40',R.x+40,100,2,16);Rr(x,'#2e1c10',R.x+37,94,8,7);Rr(x,R.sh,R.x+38,95,6,5);bedHD(x,R.x-34,112,14,i);bedHD(x,R.x+20,112,14,i+1);
 if(season()==='wi'){x.strokeStyle='#2f6b3a';x.lineWidth=2;x.beginPath();x.arc(R.x,96,3.5,0,7);x.stroke()}};
function SHW(k){if(!HDON())return null;const c=OB[k].x;return k==='pfote'?[[c-24,52,12,14],[c+12,52,12,14]]:k==='gaert'?[[c-40,64,12,14],[c-4,64,12,14]]:null}
function SHC(k){if(!HDON())return null;const c=OB[k].x;return k==='gaert'?[c-52+60,26]:k==='pfote'?[-99,-99]:[c+26,2]}
/* ===== Läden innen: jeder Laden eigen eingerichtet (nur HD) ===== */
function inFrame(x,W,H){[[0,0,9,H],[W-9,0,9,H],[0,H-4,W,4]].forEach(([a,b,w,h])=>Rr(x,'#3a2414',a,b,w,h));[[3,'#5a3820'],[7,'#6b4428'],[W-8,'#6b4428'],[W-4,'#5a3820']].forEach(([a,c])=>Rr(x,c,a,0,1,H-4));Rr(x,'#2a1a0e',8,0,1,H-4);Rr(x,'#2a1a0e',W-9,0,1,H-4);Rr(x,'#5a3820',0,H-4,W,1)}
function fTiles(x,r,c1,c2,s){for(let j=70;j<176;j+=s)for(let i=0;i<352;i+=s){const k=((i/s|0)+(j/s|0))%2;Rr(x,shade(k?c1:c2,(r()-.5)*.06),i,j,s,s);Rr(x,shade(c1,-.18),i,j,s,1);Rr(x,shade(c1,-.18),i,j,1,s)}}
function fPlanks(x,r,c){for(let j=70;j<176;j+=7){let i=-(r()*30|0);while(i<352){const w=30+(r()*28|0);Rr(x,shade(c,(r()-.5)*.14),i,j,w,7);Rr(x,shade(c,-.28),i,j,1,7);i+=w}Rr(x,shade(c,-.32),0,j,352,1);Rr(x,shade(c,.1),0,j+1,352,1)}}
function wWain(x,top,c,line){Rr(x,c,0,top,352,70-top);Rr(x,shade(c,.15),0,top,352,2);Rr(x,shade(c,-.3),0,68,352,2);if(line)for(let i=0;i<352;i+=line){Rr(x,shade(c,-.15),i,top+2,1,66-top);Rr(x,shade(c,.08),i+1,top+2,1,66-top)}}
function frameP(x,a,b,w,h,fn){Rr(x,'#2e1c10',a-1,b-1,w+2,h+2);Rr(x,'#8a5a34',a,b,w,h);Rr(x,'#f4ecd8',a+2,b+2,w-4,h-4);fn&&fn(a+2,b+2,w-4,h-4)}
function winIn(x,a,b,w,h,S){Rr(x,'#2e1c10',a-2,b-2,w+4,h+4);Rr(x,'#f2e8d6',a-1,b-1,w+2,h+2);const g=S==='wi'?['#c8d8e8','#e8f0f8']:S==='he'?['#e8b880','#f4d8a8']:['#8ac4e8','#cde8f4'];for(let j=0;j<h;j++)Rr(x,mixC(g[0],g[1],j/h),a,b+j,w,1);E(x,S==='wi'?'#ffffff':S==='he'?'#c86a2a':'#5a9a4a',a+w*.3,b+h,w*.35,h*.25);E(x,S==='wi'?'#f4f8fc':'#4a8a3a',a+w*.75,b+h,w*.3,h*.35);Rr(x,'#f2e8d6',a+w/2-.5,b,1,h);Rr(x,'#f2e8d6',a,b+h/2-.5,w,1);Rr(x,'#c8b294',a-3,b+h+2,w+6,2)}
function plantIn(x,a,b,big){Pg(x,'#2e1c10',[a-6,b-10,a+6,b-10,a+5,b,a-5,b]);Pg(x,'#b5603a',[a-5,b-9,a+5,b-9,a+4,b-1,a-4,b-1]);Rr(x,'#d0805a',a-5,b-9,10,1);const s=big?1.5:1;E(x,'#1d4426',a,b-14*s,7*s,6*s);E(x,'#3f8238',a-2,b-16*s,5*s,4*s);E(x,'#5fa444',a+2,b-18*s,3*s,3*s)}
function shelfIn(x,a,b,w,h,n,fn){Rr(x,'#2e1c10',a-1,b-1,w+2,h+2);Rr(x,'#6b4428',a,b,w,h);Rr(x,'#8a5a34',a+2,b+2,w-4,h-4);for(let j=0;j<n;j++){const y=b+2+(j+1)*(h-4)/n;Rr(x,'#5a3820',a+2,y-3,w-4,3);Rr(x,'#a8703e',a+2,y-3,w-4,1);fn(a+3,y-3,w-6,j)}Rr(x,'rgba(0,0,0,.18)',a,b+h+1,w,3)}
function counterIn(x,front,top,deco){Rr(x,'rgba(0,0,0,.16)',100,92,152,5);Rr(x,'#2e1c10',99,69,154,24);Rr(x,front,100,74,152,18);for(let i=104;i<252;i+=12){Rr(x,shade(front,-.12),i,76,1,14);Rr(x,shade(front,.1),i+1,76,1,14)}Rr(x,top,100,70,152,4);Rr(x,shade(top,.2),100,70,152,1);Rr(x,shade(front,-.3),100,90,152,2);deco&&deco()}
const INHD={
 arzt:(x,r,S)=>{Rr(x,'#f4f6f4',0,0,352,70);for(let i=0;i<352;i+=8)for(let j=30;j<68;j+=8)Rr(x,(i/8+j/8)%2?'#cfe6dc':'#bfdccf',i,j,8,8),Rr(x,'#a8c8b8',i,j,8,1),Rr(x,'#a8c8b8',i,j,1,8);Rr(x,'#3a7a5a',0,28,352,2);fTiles(x,r,'#e4e8e6','#d4dad8',12);
  winIn(x,140,8,26,18,S);winIn(x,186,8,26,18,S);E(x,'#2e1c10',290,14,8,8);E(x,'#f4f4f4',290,14,7,7);Rr(x,'#2a1d15',290,9,1,5);Rr(x,'#2a1d15',290,14,4,1);
  frameP(x,58,8,30,20,(a,b)=>{E(x,'#c98a52',a+13,b+9,8,4);E(x,'#c98a52',a+5,b+6,3,3);Rr(x,'#c98a52',a+8,b+11,2,4);Rr(x,'#c98a52',a+17,b+11,2,4);Rr(x,'#3a9a5a',a+21,b+2,4,1);Rr(x,'#3a9a5a',a+22,b+1,1,3)});frameP(x,232,10,22,16,(a,b)=>{E(x,'#8a8a90',a+9,b+7,6,4);E(x,'#8a8a90',a+3,b+4,3,3)});
  // Wartebank links, Behandlungstisch rechts
  Rr(x,'#2e1c10',13,78,24,50);Rr(x,'#3a7a5a',14,79,22,48);for(let j=82;j<126;j+=12)Rr(x,'#4f9a72',15,j,20,9);Rr(x,'#6b4428',16,110,4,4);plantIn(x,24,70,1);
  x.save();x.translate(-8,0);Rr(x,'rgba(0,0,0,.15)',316,116,28,3);Rr(x,'#2e1c10',315,85,30,12);Rr(x,'#c8d0d8',316,86,28,10);Rr(x,'#f4f4f4',316,86,28,3);Rr(x,'#5a9aa8',318,89,24,2);[318,339].forEach(a=>{Rr(x,'#2e1c10',a-1,96,5,21);Rr(x,'#9aa4ae',a,96,3,20)});Rr(x,'#2e1c10',313,43,34,26);Rr(x,'#e8eef0',314,44,32,24);for(let i=0;i<3;i++){Rr(x,'#c8d0d8',316+i*10,47,8,19);dot(x,'#8a8f9a',322+i*10,56,1,2)}x.restore();
  counterIn(x,'#f4f6f4','#3a7a5a',()=>{Rr(x,'#2a2a30',214,60,18,12);Rr(x,'#8ab8d6',216,62,14,8);Rr(x,'#2a2a30',221,70,4,2);Rr(x,'#f4f4f4',124,66,12,5);Rr(x,'#3a9a5a',128,67,4,1);Rr(x,'#3a9a5a',129,66,2,3);Rr(x,'#c8462c',140,67,6,4)})},
 pfote:(x,r,S)=>{Rr(x,'#f2d68a',0,0,352,70);for(let i=0;i<352;i+=14)Rr(x,'#e8c870',i,0,7,40);wWain(x,40,'#8a5a34',10);fPlanks(x,r,'#b07a48');
  winIn(x,150,8,22,20,S);winIn(x,180,8,22,20,S);
  Rr(x,'#5a3820',56,20,46,3);[60,70,80,90].forEach((a,i)=>{Rr(x,'#2a2a30',a,23,1,3);x.strokeStyle=['#c8462c','#4f7fc0','#5f8a3a','#f2c94c'][i];x.lineWidth=2;x.beginPath();x.ellipse(a,32,3,7,0,0,7);x.stroke()});
  frameP(x,236,8,26,22,(a,b)=>{E(x,'#b5483a',a+11,b+11,4,3);[-4,0,4].forEach(o=>E(x,'#b5483a',a+11+o,b+5,1.6,1.6))});
  shelfIn(x,12,28,28,100,4,(a,b,w,j)=>{for(let i=0;i<3;i++){const c=['#c8462c','#4f7fc0','#5f8a3a','#f2c94c'][(i+j)%4];Rr(x,'#2e1c10',a+i*8,b-12,7,12);Rr(x,c,a+i*8+1,b-11,5,10);Rr(x,'#f4f0e9',a+i*8+2,b-8,3,3)}});
  x.save();x.translate(-8,0);Rr(x,'#c8b294',318,116,26,8);E(x,'#e8b890',331,118,12,4);Rr(x,'#a8693a',326,80,6,34);for(let j=82;j<112;j+=3)Rr(x,'#c8a070',326,j,6,1);Rr(x,'#2e1c10',314,72,30,8);Rr(x,'#e8d6a8',315,73,28,6);Rr(x,'#c8b490',315,78,28,1);E(x,'#f4f0e9',338,70,3,2);
  shelfIn(x,316,20,28,44,2,(a,b,w)=>{[0,8,16].forEach((o,i)=>E(x,['#f2c94c','#e8556a','#4f7fc0'][i],a+o+3,b-3,3,3))});x.restore();
  counterIn(x,'#8a5a34','#c98a52',()=>{Rr(x,'#bfe0f0',120,62,10,10);Rr(x,'#c98a52',121,66,8,5);Rr(x,'#2a2a30',212,62,16,10);Rr(x,'#4a4a52',214,64,12,3);Rr(x,'#f2c94c',236,66,8,5)})},
 baeck:(x,r,S)=>{Rr(x,'#f4e8d0',0,0,352,70);for(let i=0;i<352;i+=8)for(let j=36;j<68;j+=8){Rr(x,'#f4f4f4',i,j,8,8);Rr(x,'#c8d0d8',i,j,8,1);Rr(x,'#c8d0d8',i,j,1,8);if((i/8+j/8)%5===0)E(x,'#4f7fc0',i+4,j+4,2,2)}Rr(x,'#8a5a34',0,34,352,2);fTiles(x,r,'#c8704a','#b8603e',11);
  // Brotregal hinter der Theke
  Rr(x,'#2e1c10',109,3,134,32);Rr(x,'#8a5a34',110,4,132,30);[14,24].forEach(o=>{Rr(x,'#5a3820',112,4+o,128,2);for(let i=0;i<9;i++){const a=118+i*14;if((i+o)%3===0)E(x,'#a8693a',a,o+1,6,3),Rr(x,'#c98a52',a-4,o-1,8,1);else if((i+o)%3===1)E(x,'#d9a05a',a,o+1,5,4);else E(x,'#c98a52',a,o+2,6,2)}});
  // Ofen rechts
  x.save();x.translate(-6,0);Rr(x,'#2e1c10',305,22,42,108);wallBox(x,300,23,40,106,'#b86a50','brick');Rr(x,'#2e1c10',314,50,24,20);E(x,'#2e1c10',326,50,12,6);Rr(x,'#ff9a5a',316,58,20,10);Rr(x,'#ffe08a',318,62,16,4);E(x,'#ff9a5a',326,52,10,4);Rr(x,'#8e8880',312,72,28,3);x.restore();
  winIn(x,52,10,22,18,S);winIn(x,268,10,22,18,S);
  // Cafétisch links
  E(x,'rgba(0,0,0,.18)',26,126,13,3);Rr(x,'#2a2a30',25,106,2,20);E(x,'#2e1c10',26,104,13,4);E(x,'#f4f0e9',26,103,12,3);E(x,'#f4e3c1',22,102,3,1.5);E(x,'#c8462c',30,101,2,2);[14,38].forEach(a=>{Rr(x,'#2a2a30',a-1,100,2,22);Rr(x,'#8a5a34',a-5,110,10,3)});Rr(x,'#2e1c10',12,72,28,22);Rr(x,'#f4e3c1',13,73,26,20);ptxt(x,'CAFE',18,76,'#5a3820');E(x,'#c98a52',26,88,5,2);
  counterIn(x,'#f4e3c1','#8a5a34',()=>{Rr(x,'#2e1c10',110,73,84,14);Rr(x,'#bfe0f0',111,74,82,12);Rr(x,'#e4f4fb',111,74,82,2);[[120,'#c8462c'],[134,'#f2b8cc'],[148,'#c98a52'],[162,'#f4f0e9'],[176,'#6b4428'],[188,'#f2c94c']].forEach(([a,c])=>{E(x,'#f4e3c1',a,84,5,1.5);E(x,c,a,82,4,2.5)});Rr(x,'#2a2a30',220,62,16,10);Rr(x,'#c8b294',240,64,8,8)})},
 gaert:(x,r,S)=>{Rr(x,'#c8a874',0,0,352,70);for(let i=0;i<352;i+=9){Rr(x,shade('#c8a874',(hdH(i,3,4)-.5)*.16),i,0,9,68);Rr(x,'#8a6a44',i,0,1,68)}Rr(x,'#6b4428',0,66,352,4);
  for(let j=70;j<176;j+=10)for(let i=((j/10)%2)*10-10;i<352;i+=20){Rr(x,shade('#9a968c',(r()-.5)*.14),i,j,20,10);Rr(x,'#7a766c',i,j,20,1);Rr(x,'#7a766c',i,j,1,10)}
  Rr(x,'#2e1c10',118,2,116,34);for(let j=3;j<35;j++)Rr(x,mixC(S==='wi'?'#c8d8e8':'#a8d8f0','#e4f4fb',j/34),119,j,114,1);for(let i=119;i<233;i+=19)Rr(x,'#f2e8d6',i,3,1,32);Rr(x,'#f2e8d6',119,18,114,1);E(x,S==='wi'?'#ffffff':'#4a8a3a',150,36,30,8);E(x,S==='wi'?'#f4f8fc':'#5a9a4a',205,36,26,10);
  [[60,0],[100,0],[256,0],[296,0]].forEach(([a])=>{Rr(x,'#5a3820',a,0,1,14);Pg(x,'#2e1c10',[a-7,13,a+7,13,a+5,22,a-5,22]);Pg(x,'#b5603a',[a-6,14,a+6,14,a+4,21,a-4,21]);for(let k=-6;k<=6;k+=3){Rr(x,'#3f8238',a+k,20,1,6+((k+9)%4)*2);dot(x,'#5fa444',a+k-1,24+((k+9)%4)*2,2,2)}E(x,'#3f8238',a,12,7,3)});
  // Pflanzenstufen links, Säcke und Werkzeug rechts
  [0,1,2].forEach(j=>{const y=82+j*16;Rr(x,'#2e1c10',11+j*2,y,30-j*2,4);Rr(x,'#8a5a34',12+j*2,y,28-j*2,3);[0,1,2].forEach(i=>{const a=17+j*2+i*8;Pg(x,'#b5603a',[a-3,y,a+3,y,a+2,y-5,a-2,y-5]);E(x,'#3d8445',a,y-8,4,4);if(S!=='wi')dot(x,['#e8556a','#f2c94c','#c9a6d8','#f4f0e9'][(i+j)%4],a-1,y-11,3,2)})});Rr(x,'#5a3820',12,124,2,6);Rr(x,'#5a3820',38,124,2,6);
  x.save();x.translate(-10,0);[[318,110,'#c8b490'],[332,112,'#a89470'],[324,94,'#b8a480']].forEach(([a,b,c])=>{Rr(x,'#2e1c10',a-1,b-1,16,20);Rr(x,c,a,b,14,18);Rr(x,shade(c,-.2),a,b,14,2);ptxt(x,'ERDE',a+0,b+8,'#5a3820')});
  Rr(x,'#5a3820',316,40,30,2);[[320,'#8a8f9a'],[328,'#8a5a34'],[336,'#8a8f9a']].forEach(([a,c])=>{Rr(x,'#6b4428',a,42,2,20);Rr(x,c,a-2,60,6,5)});Pg(x,'#4f8a7a',[316,76,330,76,332,86,314,86]);Rr(x,'#4f8a7a',330,78,10,2);x.restore();
  counterIn(x,'#6b4428','#a8703e',()=>{plantIn(x,116,70);plantIn(x,236,70,0);Rr(x,'#2a2a30',200,62,14,10);Rr(x,'#8a5a34',140,66,24,4);ptxt(x,'SAMEN',142,60,'#3d6a2a')})}};
const _inHD0=inBg;inBg=function(s){const k=s.slice(3);if(!HDON()||!INHD[k])return _inHD0(s);const c=RB[s]||(RB[s]=cv(352,176)),x=c.getContext('2d'),r=rng(hsh(s));x.clearRect(0,0,352,176);INHD[k](x,r,season());
 Rr(x,'#6b4428',156,170,40,6);Rr(x,'#8a5a34',158,166,36,4);Rr(x,'#c8462c',160,160,32,6);Rr(x,'#e8604a',160,160,32,1);inFrame(x,352,176);return c};
/* ===== Häuser im Lindenweg innen: Konturen, Struktur, Fenster mit Aussicht, Licht (nur HD) ===== */
function hmPolish(x,i){const W=352,H=176,im=x.getImageData(0,0,W,H),d=im.data,o=new Uint8ClampedArray(d),[w1,w2]=HMW[i].map(hxa);
 const at=(a,b)=>(b*W+a)*4,same=(p,C)=>Math.abs(o[p]-C[0])+Math.abs(o[p+1]-C[1])+Math.abs(o[p+2]-C[2])<6,lum=p=>o[p]*.3+o[p+1]*.59+o[p+2]*.11,dist=(p,q)=>Math.abs(o[p]-o[q])+Math.abs(o[p+1]-o[q+1])+Math.abs(o[p+2]-o[q+2]);
 for(let b=0;b<H;b++)for(let a=0;a<W;a++){const p=at(a,b);let f=0;
  // Tapete und Boden: feine Struktur
  if(b<62&&(same(p,w1)||same(p,w2)))f+=(hdNoise(a/3,b/5,21+i)-.5)*.07+(b<3?-.12:0);
  else if(b>=72){f+=(hdNoise(a/6,b/2,31+i)-.5)*.09;if(hdH(a>>3,b>>2,7+i)<.04)f-=.08}
  // Konturen: dunkle Kante an deutlichen Farbsprüngen auf der dunkleren Seite
  let e=0;for(const[da,db]of[[1,0],[-1,0],[0,1],[0,-1]]){const A=a+da,B=b+db;if(A<0||B<0||A>=W||B>=H)continue;const q=at(A,B);if(dist(p,q)>90&&lum(p)<lum(q)-18)e=1}
  if(e)f-=.32;
  // Licht: Mitte heller, Ecken weicher
  const dx=(a-176)/200,dy=(b-70)/150;f+=.05-.13*(dx*dx+dy*dy);
  if(f){const m=1+f;d[p]=o[p]*m;d[p+1]=o[p+1]*m;d[p+2]=o[p+2]*(m-(f<0?.02:0))}}
 x.putImageData(im,0,0)}
function curtain(x,a,b,w,h,C){for(let k=0;k<w;k++)Rr(x,shade(C,(k%3===0?-.22:k%3===1?.12:0)),a+k,b,1,h-(k===0||k===w-1?2:0));Rr(x,shade(C,-.35),a,b+h-2,w,2)}
const _hmHD0=hmBg;hmBg=function(s){const c=_hmHD0(s);if(!HDON())return c;const i=Number(s[2]),x=c.getContext('2d'),S=season(),AC=['#a84a3a','#4f7fc0','#7a5aa0','#c8862c'][i],AC2=['#c8604a','#6a9ad8','#9a7ab8','#e8a64a'][i];
 hmPolish(x,i);
 // Fenster mit Blick nach draußen, Vorhänge mit Falten, Fensterbank
 winIn(x,151,14,21,20,S);winIn(x,180,14,21,20,S);Rr(x,'#2e1c10',145,10,62,4);Rr(x,'#8a5a34',145,11,62,2);curtain(x,144,13,7,30,AC);curtain(x,201,13,7,30,AC);Rr(x,AC2,144,13,64,3);for(let k=0;k<16;k++)E(x,AC2,147+k*4,16,2,1.5);
 Rr(x,'#2e1c10',146,37,60,5);Rr(x,'#a8703e',147,38,58,3);Rr(x,'#c8905a',147,38,58,1);Pg(x,'#2e1c10',[167,31,177,31,176,38,168,38]);Pg(x,'#b5603a',[168,32,176,32,175,37,169,37]);E(x,'#2f6a32',172,29,5,4);E(x,'#5a9a4a',171,28,3,2);if(S!=='wi')dot(x,'#e8556a',173,26,2,2);
 // Hängelampe
 const lx=i===1?52:i===3?58:104;Rr(x,'#2a2a30',lx,0,1,12);Pg(x,'#2e1c10',[lx-7,18,lx+8,18,lx+5,11,lx-4,11]);Pg(x,AC,[lx-6,17,lx+7,17,lx+4,12,lx-3,12]);Rr(x,shade(AC,.25),lx-3,12,7,1);E(x,'#fff2b0',lx+.5,19,3,1.5);
 x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(lx,22,2,lx,40,60);g.addColorStop(0,'rgba(90,70,30,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(lx-70,0,140,110);x.restore();
 // Fußleiste mit Licht und Schatten, Rahmen
 Rr(x,'rgba(0,0,0,.18)',9,72,334,2);inFrame(x,352,176);return c};
for(let k=0;k<4;k++)RB['hm'+k]=null;
/* Dorfplatz neu: Wiese, Brunnenplatz mit vier geraden Wegen, Dinge spiegelbildlich (Tafel/Statue links, Litfaßsäule/Räder rechts) */
if(HDON()){BRD[0]=95;BRD[1]=176;BRK[0]=432;BRK[1]=228;LITP[0]=465;LITP[1]=180}
ortGround=function(x,r){const S=season(),rr=(q,a,b,w,h,k)=>q.roundRect?q.roundRect(a,b,w,h,k):q.rect(a,b,w,h),sh=q=>{
  rr(q,0,262,960,22,6);              // untere Dorfstraße
  rr(q,204,150,152,112,14);          // Brunnenplatz
  q.rect(272,126,16,26);             // nach Norden zum Gehweg
  rr(q,0,184,206,14,4);rr(q,354,184,208,14,4);   // nach Westen zum Eingang, nach Osten zum Markt
  rr(q,560,150,256,112,12);          // Marktplatz
  q.moveTo(115,176);q.ellipse(95,176,20,9,0,0,7);q.moveTo(485,180);q.ellipse(465,180,20,9,0,0,7); // unter Tafel und Litfaßsäule
  q.moveTo(119,238);q.ellipse(95,238,24,13,0,0,7);q.rect(89,248,12,16);  // Statue mit Weg zur Straße
  rr(q,424,222,82,42,6);             // Fahrradständer
  q.rect(CHX-7,126,14,138)};           // Kirchweg
 cobbleIn(x,r,sh,0,118,960,184);
 const bed=(a,b,w)=>{Rr(x,'#5a3820',a-1,b-1,w+2,10);Rr(x,'#6b4428',a,b,w,8);Rr(x,'#4a2e18',a,b+6,w,2);if(S==='wi'){Rr(x,'#eef3f8',a,b,w,3);return}const F=S==='he'?['#d96a1e','#e8a33a','#b04a2a']:['#e8556a','#f2c94c','#f4f0e9','#c9a6d8','#f2b8cc'];for(let i=a+2;i<a+w-2;i+=3){Rr(x,'#3d7a3a',i,b-2,2,4);dot(x,F[(i*7)%F.length],i,b-4,2,2);dot(x,'#5a9a4a',i+1,b,1,2)}};
 bed(146,226,40);bed(374,226,40);
 const hedge=(a,b,w)=>{for(let i=a;i<a+w;i+=7){E(x,'rgba(0,0,0,.14)',i+4,b+5,6,2);E(x,S==='wi'?'#dfe8f0':'#2f6a32',i+4,b,6,6);E(x,S==='wi'?'#ffffff':S==='he'?'#9a9a3a':'#4a8a40',i+3,b-2,4,3);if(S==='so'&&(i*13)%5===0)dot(x,'#e8556a',i+5,b-1,2,2)}};
 hedge(906,232,40);
 if(S!=='wi')for(let k=0;k<70;k++){const a=r()*960|0,b=140+r()*118|0;if(b>146&&b<266&&(a>196&&a<364||a>552&&a<824)||b>178&&b<202||b>258)continue;const F=S==='he'?['#d96a1e','#e8a33a']:['#f4f0e9','#f2c94c','#e8556a','#c9a6d8'];dot(x,'#3d7a3a',a,b,1,2);dot(x,F[k%F.length],a,b-1,1,1)}};
RB.ort=null;
lanePaths=function(x,r){const sh=q=>{q.rect(0,440,960,20);q.rect(172,300,16,142);q.rect(632,300,16,142)};cobbleIn(x,r,sh,0,300,960,160);grassLip(x,r,0,960,459)};
RB.ort=null;
