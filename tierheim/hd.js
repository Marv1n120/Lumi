/* ===== Grafik-Probe: detailreichere Pixelgrafik (Hof zuerst). Ein/aus: Einstellungen › Neue Grafik (Probe), localStorage th-hd ===== */
const HDON=()=>{try{return localStorage.getItem('th-hd')==='1'}catch(e){return false}};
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
H.hdtog=()=>{localStorage.setItem('th-hd',HDON()?'0':'1');hdApply();if(scene==='hof')hofBg();else enter(scene);labels();if(D)renderD();toast(HDON()?'Neue Grafik (Probe) ist an. Bisher nur im Hof.':'Alte Grafik ist wieder an.')};
const _env14=DLG.env;DLG.env=v=>_env14(v)+`<div class="btns"><button class="px${HDON()?' grn':' alt'}" data-a="hdtog">Neue Grafik (Probe): ${HDON()?'an':'aus'}</button></div>`;
