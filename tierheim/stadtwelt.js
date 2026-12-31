/* ===================================================================================
   STADT GROSS (1760 x 900). Oben geht die Häuserzeile mit Kino, Bibliothek, Altbau und Hotel weiter,
   die Straßenbahn fährt durch. Der Park wird groß: Rosengarten, Ruderteich mit Bootsverleih,
   Musikpavillon, Boulebahn, Freiluftschach. Eine Terrassenmauer mit drei Treppen (eine davon
   die enge Treppengasse) führt hinab in die Unterstadt: Gasse mit Läden, Markthalle, Skatepark,
   Graffitiwand, Uferpromenade am Fluss und die Eisenbahn mit Bahnübergang und Brücke.
   =================================================================================== */
Object.assign(HBAU,{
 kino:{id:'kino',seed:301,w:150,h:76,rh:10,roof:'pult',rc:'#3a2a3a',rm:'blech',wm:'putz',wc:'#e8dcc8',gut:0,top:22,
  win:[{x:12,y:8,w:16,h:20,t:'bogen',fc:'#7a2a3a'},{x:122,y:8,w:16,h:20,t:'bogen',fc:'#7a2a3a'}],door:{x:56,w:38,h:30,t:'doppel',c:'#7a2a3a'},
  extra:(x,L,T,w,h,B,S)=>{Rr(x,'#7a2a3a',L+40,T+36,70,10);Rr(x,'#f2c94c',L+40,T+36,70,1);Rr(x,'#f2c94c',L+40,T+45,70,1);for(let i=L+42;i<L+110;i+=4)dot(x,'#ffe08a',i,T+38,1,1);const tc=wTxtC('LICHTSPIELE');Rr(x,'#1e1418',L+w/2-tc.width/2-3,T-22,tc.width+6,13);Rr(x,'#f2c94c',L+w/2-tc.width/2-3,T-22,tc.width+6,1);x.save();x.filter='invert(1)';x.drawImage(tc,L+w/2-tc.width/2,T-20);x.restore();
   [[L+16,T+34],[L+118,T+34]].forEach(([a,b])=>{Rr(x,'#f4f0e6',a,b,18,24);Rr(x,'#3a2a3a',a+1,b+1,16,22);Rr(x,['#c84a5a','#4a7ac8'][a<L+60?0:1],a+3,b+3,12,10);Rr(x,'#f2c94c',a+3,b+15,12,2);Rr(x,'#f4f0e6',a+3,b+18,8,1)})}},
 bibliothek:{id:'bibliothek',seed:313,w:170,h:70,rh:22,roof:'walm',rc:'#5a6a6a',rm:'schiefer',wm:'stein',wc:'#d8cfbe',
  win:[{x:10,y:10,w:14,h:22,t:'bogen'},{x:34,y:10,w:14,h:22,t:'bogen'},{x:122,y:10,w:14,h:22,t:'bogen'},{x:146,y:10,w:14,h:22,t:'bogen'},{x:10,y:44,w:14,h:16},{x:146,y:44,w:14,h:16}],
  door:{x:70,w:30,h:30,t:'bogen',c:'#3a2a1a'},sign:'STADTBIBLIOTHEK',signy:-14,signc:'#3a3a3a',
  extra:(x,L,T,w,h,B,S)=>{for(const cx of[L+60,L+108]){Rr(x,'rgba(0,0,0,.2)',cx+4,T+2,3,h-2);Rr(x,'#ece4d4',cx,T+2,6,h-4);Rr(x,'#c8bea8',cx+5,T+2,1,h-4);Rr(x,'#d8cfbe',cx-1,T,8,3);Rr(x,'#d8cfbe',cx-1,B-4,8,4)}Pg(x,'#c8bea8',[L+54,T+2,L+116,T+2,L+85,T-10]);Pg(x,'#ece4d4',[L+58,T+1,L+112,T+1,L+85,T-7]);for(let k=0;k<3;k++)Rr(x,'#bab09a',L+60-k*3,B+k*2-2,50+k*6,2)}},
 altbau:{id:'altbau',seed:331,w:112,h:84,rh:24,roof:'mansarde',rc:'#4a4a5a',rm:'schiefer',wm:'putz',wc:'#a8c4d8',dorm:[24,72],chim:[[14,8],[92,8]],
  win:[{x:10,y:6,w:13,h:18,cu:'#f4f0e6'},{x:36,y:6,w:13,h:18},{x:62,y:6,w:13,h:18,box:1},{x:88,y:6,w:13,h:18},{x:10,y:34,w:13,h:18,box:1},{x:36,y:34,w:13,h:18},{x:62,y:34,w:13,h:18},{x:88,y:34,w:13,h:18,cu:'#e8c8a0'},{x:10,y:62,w:13,h:16},{x:88,y:62,w:13,h:16}],
  door:{x:46,w:20,h:24,t:'bogen',c:'#2a3a4a',nr:1},balk:{x0:32,x1:80,y:28,c:'#3a3a40'},
  extra:(x,L,T,w,h,B,S)=>{Rr(x,'rgba(255,255,255,.35)',L,T+29,w,2);Rr(x,'rgba(255,255,255,.35)',L,T+57,w,2);for(let i=L+4;i<L+w;i+=26)Rr(x,'rgba(255,255,255,.25)',i,T,2,h)}},
 hotel:{id:'hotel',seed:347,w:150,h:84,rh:20,roof:'sattel',rc:'#6a3a2a',rm:'ziegel',wm:'ziegel',wc:'#8a3a2a',chim:[[20,6],[128,6]],
  win:[{x:10,y:8,w:14,h:16,sh:'#2a4a3a'},{x:34,y:8,w:14,h:16,sh:'#2a4a3a'},{x:102,y:8,w:14,h:16,sh:'#2a4a3a'},{x:126,y:8,w:14,h:16,sh:'#2a4a3a'},{x:10,y:36,w:14,h:16,sh:'#2a4a3a'},{x:34,y:36,w:14,h:16,sh:'#2a4a3a'},{x:102,y:36,w:14,h:16,sh:'#2a4a3a'},{x:126,y:36,w:14,h:16,sh:'#2a4a3a'},{x:64,y:8,w:22,h:16,nx:2},{x:64,y:36,w:22,h:16,nx:2},{x:12,y:62,w:22,h:16},{x:116,y:62,w:22,h:16}],
  door:{x:60,w:30,h:26,t:'doppel',c:'#2a4a3a',lamp:1},sign:'HOTEL AM PARK',signy:-12,signc:'#2a4a3a',
  extra:(x,L,T,w,h,B,S)=>{Pg(x,'#2a4a3a',[L+54,B-30,L+96,B-30,L+100,B-24,L+50,B-24]);for(let i=L+52;i<L+98;i+=6)Rr(x,'#f2c94c',i,B-25,3,1);[[L+46,B],[L+104,B]].forEach(([a,b])=>{E(x,'rgba(0,0,0,.2)',a,b+1,5,2);Rr(x,'#5a5a5a',a-4,b-6,8,6);E(x,'#3d8445',a,b-10,6,6);E(x,'#5aa04a',a-1,b-12,3,3)})}},
 antiq:{id:'antiq',seed:359,w:62,h:78,rh:30,roof:'giebel',rc:'#3a3a40',rm:'schiefer',wm:'putz',wc:'#d8c8a0',gm:'putz',gc:'#d8c8a0',
  win:[{x:8,y:8,w:12,h:16,sh:'#3d6a4a'},{x:42,y:8,w:12,h:16,sh:'#3d6a4a'},{x:8,y:34,w:12,h:16,sh:'#3d6a4a'},{x:42,y:34,w:12,h:16,sh:'#3d6a4a'},{x:6,y:58,w:20,h:16,nx:2}],gwin:[{x:25,y:20,w:12,h:12,t:'rund'}],door:{x:36,w:14,h:20,c:'#3d6a4a'},sign:'ANTIQUARIAT',signy:52,signc:'#3d6a4a'},
 radwerk:{id:'radwerk',seed:367,w:80,h:52,rh:16,roof:'pult',rc:'#4a4a4a',rm:'blech',wm:'ziegel',wc:'#6a5a5a',gut:0,
  win:[{x:6,y:8,w:16,h:12,nx:2,fc:'#2a2a2a'}],door:{x:30,w:44,h:34,t:'tor',c:'#4a6a8a'},sign:'RADWERK',signy:-12,signc:'#2a2a2a',
  extra:(x,L,T,w,h,B,S)=>{for(const a of[L-10,L+w+6]){E(x,'rgba(0,0,0,.2)',a+4,B,9,2);x.strokeStyle='#2a2a2a';x.lineWidth=1.3;x.beginPath();x.arc(a,B-5,4.5,0,7);x.stroke();x.beginPath();x.arc(a+9,B-5,4.5,0,7);x.stroke();St(x,'#c84a3a',1.5,[a,B-5,a+4,B-10,a+9,B-5]);St(x,'#c84a3a',1.5,[a+4,B-10,a+3,B-13])}}},
 eiscafe:{id:'eiscafe',seed:379,w:70,h:56,rh:22,roof:'walm',rc:'#c87a8a',rm:'ziegel',wm:'putz',wc:'#f4d8dc',
  win:[{x:6,y:6,w:14,h:14,box:1},{x:50,y:6,w:14,h:14,box:1},{x:6,y:32,w:20,h:18,nx:2}],door:{x:40,w:14,h:20,c:'#f4f0e6'},
  extra:(x,L,T,w,h,B,S)=>{for(let i=0;i<w;i+=7)Pg(x,(i/7)%2?'#f4f0e6':'#5aa0a0',[L+i,T+24,L+i+7,T+24,L+i+7,T+29,L+i+3.5,T+31,L+i,T+29]);const tc=wTxtC('EISCAFÉ LUNA');Rr(x,'#f4f0e6',L+w/2-tc.width/2-1,T+15,tc.width+2,9);x.drawImage(tc,L+w/2-tc.width/2,T+15);
   if(S!=='wi')[[L-8,B+8],[L+w+8,B+8]].forEach(([a,b])=>{E(x,'rgba(0,0,0,.2)',a,b+1,8,2);Rr(x,'#5aa0a0',a-1,b-12,2,12);Pg(x,'#f4f0e6',[a-10,b-12,a+10,b-12,a,b-18]);E(x,'#e8e0d0',a,b-3,5,2);Rr(x,'#9a9a9a',a,b-3,1,3)})}},
 anker:{id:'anker',seed:389,w:84,h:54,rh:32,roof:'sattel',rc:'#7a3a2a',rm:'ziegel',wm:'fw',wc:'#f0e6d0',posts:[28,56],bc:'#4a2c18',fl:[26],
  win:[{x:8,y:24,w:14,h:14,cu:'#c84a3a'},{x:62,y:24,w:14,h:14,cu:'#c84a3a'},{x:20,y:4,w:12,h:12},{x:52,y:4,w:12,h:12}],door:{x:36,w:14,h:22,c:'#4a2c18',lamp:1},sign:'ZUM ANKER',signy:-14,signc:'#4a2c18',
  extra:(x,L,T,w,h,B,S)=>{const a=L+w+4,b=T+10;Rr(x,'#3a3a40',a,b,8,1);St(x,'#3a3a40',1,[a+6,b,a+6,b+4]);E(x,'#2a3a4a',a+6,b+10,6,6);St(x,'#f2c94c',1,[a+3,b+8,a+6,b+5,a+9,b+8,a+6,b+14,a+3,b+8])}},
 atelier:{id:'atelier',seed:397,w:74,h:60,rh:26,roof:'pult',rc:'#3a3a40',rm:'blech',wm:'brett',wc:'#3a5a6a',
  win:[{x:6,y:6,w:28,h:28,nx:3,ny:3,fc:'#f4f0e6'},{x:44,y:6,w:24,h:28,nx:2,ny:3,fc:'#f4f0e6'}],door:{x:46,w:14,h:20,c:'#f2c94c'},sign:'ATELIER',signy:40,signc:'#3a5a6a',
  extra:(x,L,T,w,h,B,S)=>{for(let k=0;k<5;k++)dot(x,['#e8556a','#f2c94c','#4f7fc0','#5fa444','#b07ac8'][k],L+8+k*5,B-6,3,3)}},
 speicher:{id:'speicher',seed:421,w:118,h:80,rh:26,roof:'giebel',rc:'#5a3a2a',rm:'ziegel',wm:'ziegel',wc:'#8a4a32',gm:'ziegel',gc:'#8a4a32',
  win:[{x:8,y:8,w:12,h:14,t:'bogen'},{x:28,y:8,w:12,h:14,t:'bogen'},{x:78,y:8,w:12,h:14,t:'bogen'},{x:98,y:8,w:12,h:14,t:'bogen'},{x:8,y:36,w:12,h:14,t:'bogen'},{x:98,y:36,w:12,h:14,t:'bogen'}],door:{x:44,w:30,h:30,t:'scheune',c:'#3a4a3a'},gwin:[{x:52,y:18,w:14,h:12,t:'bogen'}],sign:'ALTER SPEICHER',signy:30,signc:'#3a2a1a',
  extra:(x,L,T,w,h,B,S)=>{Rr(x,'#3a3a40',L+w/2-2,T-30,4,8);Rr(x,'#3a3a40',L+w/2-14,T-30,28,3);St(x,'#2a2a2a',1,[L+w/2+12,T-27,L+w/2+12,T+4]);Rr(x,'#a8693a',L+w/2+7,T+4,10,8)}},
 bootsbau:{id:'bootsbau',seed:433,w:92,h:46,rh:30,roof:'scheune',rc:'#3a4a3a',rm:'blech',wm:'brett',wc:'#5a7a8a',door:{x:28,w:36,h:30,t:'tor',c:'#f4f0e6'},win:[{x:6,y:8,w:12,h:10},{x:74,y:8,w:12,h:10}],sign:'BOOTSBAU HANSEN',signy:-14,signc:'#2a3a3a',
  extra:(x,L,T,w,h,B,S)=>{const a=L+w+18,b=B-2;Rr(x,'#6b4428',a-14,b-8,2,8);Rr(x,'#6b4428',a+12,b-8,2,8);Pg(x,'#c8462c',[a-20,b-14,a+20,b-14,a+14,b-6,a-14,b-6]);Rr(x,'#f4f0e6',a-20,b-15,40,2)}},
 markthalle:{id:'markthalle',seed:409,w:220,h:56,rh:40,roof:'sattel',rc:'#7a8a8a',rm:'blech',wm:'ziegel',wc:'#9a4a32',
  win:[{x:10,y:10,w:22,h:32,t:'bogen',nx:2},{x:44,y:10,w:22,h:32,t:'bogen',nx:2},{x:154,y:10,w:22,h:32,t:'bogen',nx:2},{x:188,y:10,w:22,h:32,t:'bogen',nx:2}],door:{x:86,w:48,h:40,t:'bogen',c:'#3a4a3a'},sign:'MARKTHALLE',signy:-24,signc:'#3a4a3a',
  extra:(x,L,T,w,h,B,S)=>{for(let i=L+20;i<L+w-20;i+=18){Rr(x,'rgba(200,230,240,.55)',i,T-34,12,30);Rr(x,'rgba(255,255,255,.5)',i,T-34,12,2);Rr(x,'#5a6a6a',i-1,T-34,1,30)}const tc=wTxtC('1898');x.drawImage(tc,L+w/2-tc.width/2,B-48)}}});
const STW2=wExt('city',{w:1760,h:900,spawn:null});
const CT={P:['#5a9a3e','#3f7a32','#6eae48','#9ccc5e'],W:580,FH:40,ST:[[470,24],[886,20],[1480,26]],RIV:822,PROM:[790,818],STR:[680,722],RX:[1612,1640],POND:{cx:1330,cy:440,rx:130,ry:54}};
const pondHalf=y=>{const p=CT.POND,t=(y-p.cy)/p.ry;return t*t>=1?0:p.rx*Math.sqrt(1-t*t)};
let CTRN=0;/* Zugzeit */
function ctTrain(now){const T=(now/1000)%48;return T<9?T/9:-1}
STW2.solF=()=>{const R=[];const P=CT.POND;
 for(let y=P.cy-P.ry;y<P.cy+P.ry;y+=6){const w=pondHalf(y+3);if(w>6)R.push([P.cx-w+4,y,P.cx+w-4,y+6])}
 // Bahn: Zaun links und rechts, frei nur am Bahnübergang und an der Promenade; bei Zug gesperrt
 return R};
STW2.sol.push([960,0,1760,108],[1756,0,1760,900],[0,CT.RIV,1760,900],[0,CT.W+CT.FH,4,900]);
/* ---------- Boden ---------- */
STW2.under=(x,r,S)=>{grassFill(x,0,0,1760,900,r,CT.P)};
STW2.post=(x,inn,r,S)=>{const wi=S==='wi',he=S==='he',P=wi?['#e8eef4','#cfd8e2','#f4f8fc','#ffffff']:he?['#8a9a3e','#6a7a32','#a4ae48','#c8b45e']:CT.P;
 const cp=(sx,sy,w,h,dx,dy)=>x.drawImage(inn,sx,sy,w,h,dx,dy,w,h);
 const tileH=(sx,sw,sy,h,d0,d1,dy)=>{for(let d=d0;d<d1;d+=sw)cp(sx,sy,Math.min(sw,d1-d),h,d,dy)};
 // Rasen überall neu (Jahreszeit), dann Innenstadt wieder drüber
 grassFill(x,0,0,1760,900,r,P);x.drawImage(inn,0,0);
 // Gehweg hinter den neuen Häusern, Straße + Gleise + Gehweg nach rechts
 tileH(830,44,108,120,960,1760,108);hdPut(x,960,0,800,108,(i,j)=>{const a=((i>>3)+(j>>2))%2,n=hdH(i>>3,j>>2,71)*10|0;return a?[197-n,191-n,181-n]:[186-n,180-n,170-n]});
 // Parkzaun mit zwei Toren
 const gates=[[1180,1212],[1560,1592]];for(let i=960;i<1760;i+=4){if(gates.some(g=>i>=g[0]&&i<g[1]))continue;Rr(x,'#2a2a2e',i,224,1,10)}gates.forEach(g=>{Rr(x,'#2a2a2e',g[0]-3,220,4,14);Rr(x,'#2a2a2e',g[1],220,4,14);E(x,'#f2c94c',g[0]-1,219,2,2);E(x,'#f2c94c',g[1]+2,219,2,2)});
 Rr(x,'#2a2a2e',960,226,800,1);Rr(x,'#2a2a2e',960,232,800,1);
 let a0=960;gates.forEach(g=>{STW2.sol.push([a0,226,g[0]-3,234]);a0=g[1]+4});STW2.sol.push([a0,226,1760,234]);
 // Parkwege
 const PTH=[];const path=(pts,w)=>PTH.push([pts,w]);
 path([[950,328],[1060,328],[1180,330],[1300,340],[1460,340],[1580,330],[1756,330]],24);
 path([[1196,234],[1196,330]],20);path([[1576,234],[1576,330],[1560,420],[1492,520],[1492,CT.W]],20);
 path([[482,430],[482,CT.W]],22);path([[1060,328],[1060,520],[898,560],[896,CT.W]],18);
 path([[160,470],[482,500],[760,500],[900,520]],18);path([[1180,330],[1180,440],[1196,500],[1330,512],[1460,500],[1492,500]],18);
 wPaint(x,c=>{c.strokeStyle='#000';c.lineCap='round';PTH.forEach(([p,w])=>wLine(c,p,w+4))},(i,j,ed)=>ed?[192,174,136]:[200,184,146]);
 wPaint(x,c=>{c.strokeStyle='#000';c.lineCap='round';PTH.forEach(([p,w])=>wLine(c,p,w))},(i,j,ed)=>{const s=hdH(i,j,81);return s>.94?[236,224,188]:s<.05?[192,174,136]:[216,200,160]});
 // Teich mit Ufer
 const Pd=CT.POND;const pm=wMask(1760,900,c=>{c.beginPath();c.ellipse(Pd.cx,Pd.cy,Pd.rx+6,Pd.ry+5,0,0,7);c.fill()});paintMask(x,1760,900,pm,(i,j,ed)=>ed?[120,110,96]:[150,140,120]);
 const pm2=wMask(1760,900,c=>{c.beginPath();c.ellipse(Pd.cx,Pd.cy,Pd.rx,Pd.ry,0,0,7);c.fill()});paintMask(x,1760,900,pm2,(i,j,ed)=>wi?(ed?[200,214,226]:[220,232,242]):ed?[50,96,120]:waterPx(i,j));
 if(wi)for(let k=0;k<30;k++){const a=Pd.cx-Pd.rx+20+r()*(Pd.rx*2-40),b=Pd.cy-20+r()*40;Rr(x,'rgba(255,255,255,.6)',a,b,6+r()*10,1)}
 else{for(let k=0;k<9;k++){const an=r()*6.28,a=Pd.cx+Math.cos(an)*(Pd.rx-14),b=Pd.cy+Math.sin(an)*(Pd.ry-10);E(x,'#3d7a3a',a,b,4,2.5);E(x,'#5a9a4a',a-1,b-1,2,1);if(S==='so'&&k%3===0)dot(x,'#f4c8d8',a+1,b-1,2,2)}wReeds(x,r,Pd.cx+Pd.rx-24,Pd.cy+20,5);wReeds(x,r,Pd.cx-Pd.rx+14,Pd.cy-14,4)}
 // Bootssteg am Teich
 for(let j=Pd.cy-Pd.ry-4;j<Pd.cy-Pd.ry+22;j+=4){Rr(x,'#8a5a34',1236,j,16,3);Rr(x,'#b98250',1236,j,16,1)}Rr(x,'#5e3a20',1234,Pd.cy-Pd.ry+18,3,6);Rr(x,'#5e3a20',1250,Pd.cy-Pd.ry+18,3,6);
 // Rosengarten mit Pergola und Beeten
 const RG=[980,380,130,120];Rr(x,'#c0ae88',RG[0],RG[1],RG[2],RG[3]);hdPut(x,RG[0]+2,RG[1]+2,RG[2]-4,RG[3]-4,(i,j)=>{const s=hdH(i,j,91);return s>.9?[232,220,190]:[214,198,158]});
 for(const[a,b,w,h]of[[RG[0]+6,RG[1]+8,48,26],[RG[0]+76,RG[1]+8,48,26],[RG[0]+6,RG[1]+86,48,26],[RG[0]+76,RG[1]+86,48,26]]){Rr(x,'#3f7a32',a-2,b-2,w+4,h+4);Rr(x,'#5a3a20',a,b,w,h);if(!wi)for(let i=a+3;i<a+w-2;i+=6)for(let j=b+4;j<b+h-2;j+=7){E(x,'#3d7a3a',i,j,3,2.5);if(S!=='he')dot(x,['#e8556a','#f4c8d8','#f4f0e6','#c8324a'][(i+j)%4],i-1,j-2,3,2)}else Rr(x,'#f4f8fc',a,b,w,4);STW2.sol.push([a-2,b-2,a+w+2,b+h+2])}
 // Brunnenschale in der Mitte
 E(x,'rgba(0,0,0,.2)',RG[0]+65,RG[1]+64,16,6);E(x,'#a8a296',RG[0]+65,RG[1]+60,15,8);E(x,wi?'#dde6ef':'#4a8ab0',RG[0]+65,RG[1]+59,11,5);STW2.sol.push([RG[0]+50,RG[1]+52,RG[0]+80,RG[1]+68]);
 // Boulebahn
 Rr(x,'#8a7a5a',120,520,150,44);hdPut(x,122,522,146,40,(i,j)=>{const s=hdH(i,j,97);return s>.8?[200,186,150]:s<.2?[160,146,112]:[182,168,132]});Rr(x,'#6b4428',120,520,150,2);Rr(x,'#6b4428',120,562,150,2);
 [[150,540,'#9a9a9a'],[170,536,'#9a9a9a'],[230,544,'#7a7a7a'],[200,540,'#e8556a']].forEach(([a,b,c])=>{E(x,'rgba(0,0,0,.2)',a+1,b+2,3,1);E(x,c,a,b,c==='#e8556a'?1.5:3,c==='#e8556a'?1.5:3)});
 // Freiluftschach
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)Rr(x,(i+j)%2?'#4a4a4a':'#e8e0d0',652+i*9,486+j*6,9,6);Rr(x,'#6b4428',650,484,76,2);Rr(x,'#6b4428',650,534,76,2);
 // Terrassenmauer mit drei Treppen
 wCliff(STW2,x,0,CT.W-20,1760,20,{fh:CT.FH,stairs:CT.ST,noL:1,noR:1});
 // Graffiti auf der Mauer (1000 bis 1180)
 (()=>{const Y=CT.W+4,c2=['#e8556a','#f2c94c','#4fb0c0','#b07ac8','#5fa444','#f4f0e6','#e8833a'];const rr=rng(77);for(let k=0;k<9;k++){const a=1002+k*20,c=c2[k%c2.length];x.globalAlpha=.85;Pg(x,c,[a,Y+rr()*12,a+16+rr()*8,Y+rr()*8,a+20,Y+30,a+2,Y+28]);x.globalAlpha=1}
  const big=wTxtC('LINDENSTADT');x.save();x.translate(1012,Y+12);x.scale(1.6,1.6);x.filter='invert(1)';x.drawImage(big,0,0);x.restore();for(let k=0;k<5;k++){const a=1010+k*36;E(x,'#2a2a2a',a,Y+28,6,3);E(x,c2[(k+2)%7],a,Y+27,4,2)}})();
 // Unterstadt: Gasse
 hdPut(x,0,CT.W+CT.FH,1760,CT.STR[1]-CT.W-CT.FH,(i,j)=>{const a=((i>>2)+((j>>2)%2)*2)%4===0,n=hdH(i>>2,j>>2,101)*16|0;const v=(j%4===0||a)?[120,112,100]:[160-n,150-n,134-n];return v});
 for(let i=0;i<1760;i+=3)dot(x,'rgba(0,0,0,.15)',i,CT.STR[1],2,1);
 // Platz vor Markthalle und Skatepark, Promenade
 hdPut(x,0,CT.STR[1],1760,CT.PROM[1]-CT.STR[1],(i,j)=>PLAZA(i,j));
 hdPut(x,0,CT.PROM[0],1760,CT.PROM[1]-CT.PROM[0],(i,j)=>{const n=hdH(i>>3,j>>2,111)*10|0;return((i%16)<1||(j%8)<1)?[130,124,112]:[176-n,168-n,152-n]});
 if(wi)for(let k=0;k<5000;k++)dot(x,'rgba(255,255,255,.75)',r()*1760,CT.W+CT.FH+r()*(CT.PROM[1]-CT.W-CT.FH),2,1);
 // Kaimauer, Geländer, Fluss
 hdPut(x,0,CT.RIV-4,1760,8,(i,j)=>{const v=ROCKF(i,j);const f=.8-(j-CT.RIV+4)/24;return[v[0]*f,v[1]*f,v[2]*f]});
 hdPut(x,0,CT.RIV+4,1760,900-CT.RIV-4,(i,j)=>{if(wi)return hdH(i,j,7)>.98?[255,255,255]:[150,176,196];const n=hdNoise(i/14,j/5,121),s=hdH(i,j,123);if(s>.993)return[210,232,244];return n<.3?[44,92,116]:n>.7?[72,124,148]:[58,108,132]});
 for(let i=0;i<1760;i+=6){if(i>=CT.RX[0]-4&&i<CT.RX[1]+4)continue;Rr(x,'#2a2a2e',i,CT.PROM[1]-12,1,10)}Rr(x,'#2a2a2e',0,CT.PROM[1]-12,1760,1);Rr(x,'#2a2a2e',0,CT.PROM[1]-8,1760,1);
 STW2.sol.push([0,CT.PROM[1]-4,CT.RX[0]-4,CT.RIV],[CT.RX[1]+4,CT.PROM[1]-4,1760,CT.RIV]);
 // Skatepark
 const SK=[700,730,200,52];hdPut(x,SK[0],SK[1],SK[2],SK[3],(i,j)=>{const n=hdH(i,j,131)*8|0;return[178-n,178-n,176-n]});Rr(x,'#7a7a7a',SK[0],SK[1],SK[2],1);
 for(let j=0;j<16;j++){const f=1-j/16*.5;Rr(x,`rgb(${150*f|0},${150*f|0},${150*f|0})`,SK[0]+2,SK[1]+j*3+2,26,3)}Rr(x,'#5a5a64',SK[0]+2,SK[1]+1,26,2);
 for(let j=0;j<16;j++){const f=.5+j/16*.5;Rr(x,`rgb(${150*f|0},${150*f|0},${150*f|0})`,SK[0]+SK[2]-28,SK[1]+j*3+2,26,3)}Rr(x,'#5a5a64',SK[0]+SK[2]-28,SK[1]+1,26,2);
 Pg(x,'#9a9a9a',[SK[0]+80,SK[1]+30,SK[0]+120,SK[1]+30,SK[0]+116,SK[1]+20,SK[0]+84,SK[1]+20]);Rr(x,'#c8c8c8',SK[0]+84,SK[1]+20,32,1);Rr(x,'#e8556a',SK[0]+70,SK[1]+40,60,2);Rr(x,'#3a3a40',SK[0]+74,SK[1]+42,2,4);Rr(x,'#3a3a40',SK[0]+124,SK[1]+42,2,4);
 for(let k=0;k<6;k++)dot(x,['#e8556a','#f2c94c','#4fb0c0'][k%3],SK[0]+40+k*20,SK[1]+8+(k%2)*30,4,2);
 STW2.sol.push([SK[0]+2,SK[1]+2,SK[0]+28,SK[1]+SK[3]],[SK[0]+SK[2]-28,SK[1]+2,SK[0]+SK[2]-2,SK[1]+SK[3]]);
 // Gleise mit Schotter, Bahnübergang, Brücke über den Fluss
 const[R0,R1]=CT.RX;hdPut(x,R0-6,CT.W+CT.FH,R1-R0+12,900-CT.W-CT.FH,(i,j)=>{if(j>=CT.RIV-4)return null;const n=hdH(i,j,141);return n<.3?[110,104,96]:n>.7?[150,144,132]:[130,124,116]});
 for(let j=CT.W+CT.FH;j<900;j+=6){if(j>=CT.STR[0]&&j<CT.STR[1])continue;Rr(x,'#5a3a20',R0-2,j,R1-R0+4,3)}
 Rr(x,'#8a8a92',R0+4,CT.W+CT.FH,2,900);Rr(x,'#8a8a92',R1-6,CT.W+CT.FH,2,900);Rr(x,'#c8c8d0',R0+4,CT.W+CT.FH,1,900);Rr(x,'#c8c8d0',R1-6,CT.W+CT.FH,1,900);
 // Tunnelportal in der Terrassenmauer
 Rr(x,'#6b6258',R0-10,CT.W-6,R1-R0+20,CT.FH+6);x.fillStyle='#1a1614';x.beginPath();x.moveTo(R0-4,CT.W+CT.FH);x.lineTo(R0-4,CT.W+8);x.quadraticCurveTo((R0+R1)/2,CT.W-6,R1+4,CT.W+8);x.lineTo(R1+4,CT.W+CT.FH);x.fill();for(let i=R0-10;i<R1+10;i+=5)Rr(x,'#8a8278',i,CT.W-6,4,3);
 // Brücke aus Stahl über den Fluss
 Rr(x,'rgba(0,0,0,.3)',R0-6,CT.RIV,R1-R0+16,80);Rr(x,'#5a3a20',R0-4,CT.RIV-4,R1-R0+8,90);for(let j=CT.RIV;j<900;j+=6)Rr(x,'#3a2a1a',R0-4,j,R1-R0+8,2);Rr(x,'#8a8a92',R0+4,CT.RIV-4,2,90);Rr(x,'#8a8a92',R1-6,CT.RIV-4,2,90);
 for(const sx of[R0-8,R1+4]){Rr(x,'#3a5a6a',sx,CT.RIV-6,4,90);for(let j=CT.RIV;j<900;j+=14)St(x,'#3a5a6a',1.5,[sx+2,j,sx+2,j+14])}
 STW2.sol.push([R0-10,CT.W+CT.FH,R0-6,CT.STR[0]],[R1+6,CT.W+CT.FH,R1+10,CT.STR[0]],[R0-10,CT.STR[1],R0-6,CT.PROM[0]],[R1+6,CT.STR[1],R1+10,CT.PROM[0]]);
 for(let j=CT.W+CT.FH;j<CT.STR[0];j+=8){Rr(x,'#2a2a2e',R0-9,j,1,7);Rr(x,'#2a2a2e',R1+8,j,1,7)}for(let j=CT.STR[1];j<CT.PROM[0];j+=8){Rr(x,'#2a2a2e',R0-9,j,1,7);Rr(x,'#2a2a2e',R1+8,j,1,7)}
 // Andreaskreuze am Übergang
 for(const[a,b]of[[R0-14,CT.STR[0]-2],[R1+14,CT.STR[1]+10]]){Rr(x,'#5a5a5a',a,b-20,2,20);St(x,'#e8556a',2,[a-5,b-24,a+7,b-14]);St(x,'#f4f0e6',2,[a-5,b-14,a+7,b-24])}
 // Bänke, Beete, Mülleimer
 [[1110,350],[1420,320],[380,546],[860,552],[1300,560],[200,808],[600,808],[1100,808],[1400,808]].forEach(([a,b])=>wBench(x,a,b));
 [[1640,520],[1700,560]].forEach(([a,b])=>wFlowerBed(x,r,a,b,30,8));
 // Flohmarkt-Tische vor dem Speicher
 [[1010,750],[1070,750],[1130,750],[1190,750]].forEach(([a,b],k)=>{Rr(x,'rgba(0,0,0,.2)',a-14,b+1,30,3);Rr(x,'#6b4428',a-14,b-2,2,4);Rr(x,'#6b4428',a+14,b-2,2,4);Rr(x,['#e8d8b0','#c8d8e8','#e8c8c8','#d8e8c8'][k],a-15,b-8,32,7);for(let q=0;q<5;q++)Rr(x,['#8a5a34','#4f7fc0','#f2c94c','#e8556a','#5fa444'][(q+k)%5],a-12+q*6,b-11,4,4);STW2.sol.push([a-15,b-8,a+17,b+1])});
 // Pflanzkübel, Litfaßsäule
 [[960,730],[1250,730],[1560,730],[560,730]].forEach(([a,b])=>{Rr(x,'rgba(0,0,0,.2)',a-8,b+1,16,3);Rr(x,'#8a8478',a-8,b-8,16,9);Rr(x,'#a8a296',a-8,b-8,16,2);if(!wi){E(x,'#3d8445',a,b-12,8,6);dot(x,'#e8556a',a-3,b-14,2,2);dot(x,'#f2c94c',a+3,b-13,2,2)}STW2.sol.push([a-8,b-7,a+8,b+1])});
 (()=>{const a=1700,b=136;E(x,'rgba(0,0,0,.2)',a,b+1,8,3);Rr(x,'#3a5a4a',a-7,b-30,14,30);for(let k=0;k<3;k++)Rr(x,['#f2c94c','#e8556a','#f4f0e6'][k],a-6+k*4,b-26,4,18);Rr(x,'#2a4a3a',a-8,b-34,16,4);Pg(x,'#2a4a3a',[a-6,b-34,a+6,b-34,a,b-40]);STW2.sol.push([a-7,b-6,a+7,b+1])})();
 // Blätter im Herbst, Schnee im Winter
 if(he)for(let k=0;k<400;k++)dot(x,['#c8742c','#e8a040','#a8502a'][k%3],r()*1760,236+r()*340,2,1);
 // Wegweiser
 wSign(x,500,CT.W-6,'UNTERSTADT',1);wSign(x,1508,CT.W-6,'FLUSS',1);wSign(x,1740,140,'KANAL',1)};
/* ---------- Häuser ---------- */
function cbau(k,cx,B,o={}){const h=HBAU[k];return wlSpr(STW2,{t:'bau',k,x:cx,y:B,ax:14+h.w/2,key:k,sol:o.sol||[cx-h.w/2-1,B-(o.d||22),cx+h.w/2+1,B+1],...o})}
cbau('kino',1050,108);cbau('bibliothek',1238,108);cbau('altbau',1404,108);cbau('hotel',1560,108);
// Unterstadt, mit dem Rücken an der Terrassenmauer
cbau('antiq',60,CT.STR[0]);cbau('radwerk',160,CT.STR[0]);cbau('eiscafe',290,CT.STR[0]);cbau('anker',600,CT.STR[0]);cbau('atelier',760,CT.STR[0]);
cbau('speicher',1290,CT.STR[0]);cbau('bootsbau',1460,CT.STR[0],{sol:[1414,CT.STR[0]-22,1530,CT.STR[0]+1]});
cbau('markthalle',360,CT.PROM[0]-6,{d:26});
/* Bäume, Laternen */
[[1000,280],[1120,270],[1460,262],[1680,270],[1700,420],[1520,400],[1120,560],[1010,540],[60,500],[320,470],[620,470],[780,540],[940,470],[1240,560],[1420,560],[1660,600]].forEach(([a,b],i)=>wTree(STW2,a,b,i%3===0));
[[1000,140],[1160,140],[1320,140],[1480,140],[1640,140],[1000,206],[1320,206],[1640,206],[1236,330],[1500,330],[482,560],[1060,500],[100,700],[420,700],[700,700],[960,700],[1260,700],[1560,700],[300,806],[900,806],[1500,806]].forEach(([a,b])=>wLamp(STW2,a,b));
// Musikpavillon
wlSpr(STW2,{x:1630,y:470,t:'pav',key:'pavillon',cw:74,ch:70,sol:[1600,440,1660,470],fade:1,draw:(x,W,H,S)=>{const b=H-4,cx=W/2;E(x,'rgba(0,0,0,.22)',cx,b,32,6);Rr(x,'#c8bea8',cx-30,b-8,60,8);Rr(x,'#ece4d4',cx-30,b-8,60,2);for(const d of[-26,-9,9,26])Rr(x,'#f4f0e6',cx+d-1,b-36,3,28);Rr(x,'#e8e0d0',cx-30,b-20,60,1);
 Pg(x,'#3d6a5a',[cx-36,b-36,cx+36,b-36,cx+20,b-52,cx-20,b-52]);Pg(x,'#2a5a4a',[cx-20,b-52,cx+20,b-52,cx,b-64]);Rr(x,'#f4f0e6',cx-36,b-37,72,2);Rr(x,'#f2c94c',cx-1,b-68,2,5);if(S==='wi'){Pg(x,'#f4f8fc',[cx-32,b-38,cx+32,b-38,cx+18,b-50,cx-18,b-50])}}});
/* ---------- Orte ---------- */
const COB=(rc,lab,a,v,o={})=>STW2.ob.push({rc,lab,a,v,...o});
COB([1000,40,1100,108],'Kino','wsp','kino',{ap:[1050,120],lp:[1050,30]});
COB([1160,40,1316,108],'Stadtbibliothek','wsp','biblio',{ap:[1238,120],lp:[1238,18]});
COB([1490,40,1630,108],'Hotel am Park','wsp','hotel',{ap:[1560,120],lp:[1560,14]});
COB([250,CT.PROM[0]-70,470,CT.PROM[0]-6],'Markthalle','markt','',{ap:[360,CT.PROM[0]+2],lp:[360,CT.PROM[0]-112]});
COB([130,CT.STR[0]-40,200,CT.STR[0]],'Radwerk','wsp','radwerk',{ap:[160,CT.STR[0]+10]});
COB([255,CT.STR[0]-40,325,CT.STR[0]],'Eiscafé Luna','wsp','eis',{ap:[290,CT.STR[0]+10]});
COB([560,CT.STR[0]-40,640,CT.STR[0]],'Zum Anker','wsp','anker',{ap:[600,CT.STR[0]+10]});
COB([724,CT.STR[0]-40,796,CT.STR[0]],'Atelier','wsp','atelier',{ap:[760,CT.STR[0]+10]});
COB([30,CT.STR[0]-40,90,CT.STR[0]],'Antiquariat','wsp','antiq',{ap:[60,CT.STR[0]+10]});
COB([1240,CT.STR[0]-50,1340,CT.STR[0]],'Alter Speicher','wsp','speicher',{ap:[1290,CT.STR[0]+10]});
COB([1420,CT.STR[0]-40,1500,CT.STR[0]],'Bootsbau','wsp','bootsbau',{ap:[1460,CT.STR[0]+10]});
COB([1000,740,1210,760],'Flohmarkt','wsp','floh',{ap:[1100,770],lp:[1100,730]});
COB([1000,CT.W,1180,CT.W+CT.FH],'Graffitiwand','wsp','graffiti',{ap:[1090,CT.W+CT.FH+10],lp:[1090,CT.W-8]});
COB([700,730,900,782],'Skatepark','wsp','skate',{ap:[800,722],lp:[800,724]});
COB([1236,CT.POND.cy-CT.POND.ry-4,1252,CT.POND.cy-CT.POND.ry+22],'Bootsverleih','wsp','boot',{ap:[1244,CT.POND.cy-CT.POND.ry-10]});
COB([1600,430,1660,470],'Musikpavillon','wsp','pavillon',{ap:[1630,478],lp:[1630,392]});
COB([980,380,1110,500],'Rosengarten','wsp','rosen',{ap:[1045,442],lp:[1045,372]});
COB([120,520,270,564],'Boulebahn','wsp','boule',{ap:[195,572],lp:[195,512]});
COB([650,484,726,534],'Freiluftschach','wsp','schach',{ap:[688,544],lp:[688,476]});
COB([CT.RX[0]-20,CT.RIV-10,CT.RX[1]+20,CT.RIV+8],'Eisenbahnbrücke','wsp','brueckeb',{ap:[CT.RX[1]+30,CT.PROM[0]+12],lp:[CT.RX[1]+30,CT.PROM[0]-10]});
COB([1300,CT.PROM[1]-12,1340,CT.PROM[1]],'Angeln','angeln','',{ap:[1320,CT.PROM[1]-6],lp:[1320,CT.PROM[0]-6]});
/* Kanal-Ausgang an den neuen rechten Rand */
{const _ob=objs;objs=function(s){const O=_ob(s);if(s==='city')O.forEach(o=>{if(o.a==='enter'&&o.v==='kanal'){o.rc=[1746,108,1760,142];o.ap=[1744,126];o.lp=[1720,102]}});return O}}
{const _sp=spawnFor;spawnFor=function(to,from){if(to==='city'&&from==='kanal')return[1736,126];return _sp(to,from)}}
{const _so=solids;solids=function(s){const R=_so(s);if(s!=='city')return R;return R.filter(q=>!(q[0]===942&&q[1]===0&&q[2]===960))}}
/* Markthalle: Stände */
const MHL=['kaese','honig','beeren','tomaten','huhn','lachs','banane','schoko','zimt'];
DLG.markthalle=()=>`<h2>Markthalle</h2><p class="mut">Unter dem Glasdach: Käse, Honig, Beeren, Fisch und Gewürze. Du hast ${G.taler} Taler.</p><div class="alist">${MHL.filter(q=>ZUT[q]).map(q=>{const p=ZUT[q][1],n=(KOS().z[q]||0);return`<div class="arow"><span class="zic" style="background:${ZUT[q][3]}"></span><b>${esc(ZUT[q][0])}</b> <span class="mut">im Vorrat: ${n}</span><button class="px grn" data-a="kobuy" data-v="${q}|${p}|1"${G.taler<p?' disabled':''}>${p} Taler</button></div>`}).join('')}</div>`;
H.markt=()=>{if(isNight()){toast('Die Markthalle hat schon zu.');return}openD('markthalle')};
/* Leute */
wPerson(STW2,'mara',{n:'Bibliothekarin Mara',sub:'Stadtbibliothek',x:1270,y:128,lk:{hair:'#2a1a14',skin:'#e8b890',shirt:'#7a4a8a',pants:'#3a3a50',fem:1},when:()=>!isNight(),
 lines:['Pssst. Ach, hier draußen darf man ja reden.','Wir haben ein ganzes Regal über Tiere. Das meiste davon hab ich gelesen.','Bücher sind wie Katzen: Man muss sie nicht verstehen, um sie zu mögen.'],
 b:()=>[['Bücher einsortieren helfen',()=>{if(!wOnce('mara'))return'Alles steht an seinem Platz.';G.taler+=10;save();hud();return'Du sortierst eine Kiste Rückgaben ein. Mara gibt dir 10 Taler und ein Lesezeichen.'},!wDone('mara')]]});
wPerson(STW2,'theo',{n:'Theo',sub:'Skater',x:830,y:724,lk:{hair:'#c8742c',skin:'#f0c8a0',shirt:'#e8556a',pants:'#2a3a5a',kid:1},when:()=>!isNight(),
 lines:['Gleich lande ich den Kickflip. Gleich. Ganz sicher.','Die Wand da? Haben wir zusammen bemalt. Mit Erlaubnis!','Mein Knie sieht aus wie eine Landkarte.'],
 b:()=>[['Theo anfeuern',()=>{if(!wOnce('theo'))return'Theo braucht eine Pause. Sein Knie auch.';G.herz+=2;save();hud();return'Beim dritten Versuch klappt der Kickflip. Theo reißt die Arme hoch. +2 Herzen.'},!wDone('theo')]]});
wPerson(STW2,'bruno',{n:'Bruno',sub:'Bootsverleih',x:1268,y:CT.POND.cy-CT.POND.ry-12,lk:{hair:'#d9d9d9',skin:'#e8b890',shirt:'#f4f0e6',pants:'#2a3a5a',old:1},when:()=>!isNight()&&season()!=='wi',
 lines:['Ein Ruderboot? Eine Runde, drei Taler, Schwimmweste gratis.','Die Enten hier sind frech. Die steigen manchmal einfach ein.','Im Winter frieren meine Boote ein. Und ich auch.'],
 b:()=>[['Ein Ruderboot leihen (3 Taler)',()=>{if(G.taler<3)return'Dafür reicht dein Geld nicht.';if(!wOnce('boot'))return'Du bist heute schon gerudert. Deine Arme sagen danke.';G.taler-=3;G.herz+=3;save();hud();return'Du ruderst einmal um den Teich. Eine Ente schwimmt die ganze Zeit hinterher. +3 Herzen.'},G.taler>=3&&!wDone('boot')]]});
wPerson(STW2,'pit',{n:'Pit',sub:'Radwerk',x:200,y:CT.STR[0]+12,lk:{hair:'#3a2a1a',skin:'#c8946a',shirt:'#4a6a8a',pants:'#3a3a3a'},when:()=>!isNight(),
 lines:['Kette geschmiert, Reifen geflickt, Laune gut.','Jedes Rad hat eine Geschichte. Das da hat sogar zwei.','Auto? Brauch ich nicht. Ich hab sieben Räder.'],
 b:()=>[['In der Werkstatt helfen',()=>{if(!wOnce('pit'))return'Für heute ist alles repariert.';G.taler+=12;save();hud();return'Ihr flickt drei Reifen und richtet ein krummes Kinderrad. 12 Taler.'},!wDone('pit')]]});
wPerson(STW2,'luis',{n:'Luis',sub:'Straßenmusiker',x:1600,y:486,lk:{hair:'#1a1a1a',skin:'#a8744a',shirt:'#5aa0a0',pants:'#3a3a3a'},when:()=>!isNight()&&season()!=='wi',
 lines:['Wünsch dir ein Lied! Ich kann aber nur vier.','Im Pavillon klingt alles schöner. Sogar ich.','Die Tauben sind mein treuestes Publikum.'],
 b:()=>[['Eine Münze in den Hut (1 Taler)',()=>{if(G.taler<1)return'Du hast keinen Taler dabei.';if(!wOnce('luis'))return'Luis spielt schon dein Lied.';G.taler-=1;G.herz+=2;save();hud();return'Luis spielt ein fröhliches Lied nur für dich. Zwei Kinder tanzen. +2 Herzen.'},G.taler>=1&&!wDone('luis')]]});
Object.assign(WPLC,{
 kino:{n:'Lichtspiele',sub:'Kino in der Innenstadt',t:'Ein altes Kino mit rotem Samt und goldenen Lämpchen. Heute läuft „Die Katze, die das Meer sah“.',b:()=>[['Eine Vorstellung ansehen (4 Taler)',()=>{if(G.taler<4)return'Dafür reicht dein Geld nicht.';if(!wOnce('kino'))return'Du warst heute schon im Kino.';G.taler-=4;G.herz+=4;save();hud();return'Popcorn, Dunkelheit und am Ende weinen alle. Schön war es. +4 Herzen.'},G.taler>=4&&!wDone('kino')]]},
 biblio:{n:'Stadtbibliothek',sub:'Innenstadt',t:'Hohe Fenster, knarrendes Parkett und der Geruch von altem Papier. In einer Ecke schläft eine Bibliothekskatze auf dem Lexikon.',b:()=>[['Eine Stunde lesen',()=>{if(!wOnce('lesen'))return'Für heute hast du genug gelesen.';G.herz+=2;save();hud();return'Du liest ein Buch über Wölfe. Die Katze schnurrt dabei. +2 Herzen.'},!wDone('lesen')]]},
 hotel:{n:'Hotel am Park',sub:'Innenstadt',t:'Ein Portier in grüner Uniform hält die Tür auf. In der Halle hängt ein riesiger Kronleuchter.'},
 radwerk:{n:'Radwerk',sub:'Unterstadt',t:'Räder an der Decke, Räder an der Wand, Räder im Schaufenster. Es riecht nach Kettenöl.'},
 eis:{n:'Eiscafé Luna',sub:'Unterstadt',t:()=>season()==='wi'?'Im Winter gibt es hier heiße Schokolade statt Eis.':'Zwanzig Sorten in bunten Schalen. Pistazie ist schon fast leer.',b:()=>[[season()==='wi'?'Heiße Schokolade (2 Taler)':'Ein Eis (2 Taler)',()=>{if(G.taler<2)return'Dafür reicht dein Geld nicht.';G.taler-=2;G.herz+=1;save();hud();return season()==='wi'?'Mit Sahne und Zimt. Die Hände werden warm. +1 Herz.':'Stracciatella und Mango. +1 Herz.'},G.taler>=2]]},
 anker:{n:'Zum Anker',sub:'Unterstadt',t:'Eine alte Kneipe mit Schiffsglocke über dem Tresen. Hier treffen sich die Flussschiffer.'},
 atelier:{n:'Atelier',sub:'Unterstadt',t:'Durch die großen Fenster siehst du Leinwände voller Farbe. Eine Malerin winkt dir mit dem Pinsel zu.'},
 antiq:{n:'Antiquariat',sub:'Unterstadt',t:'Bücher bis unter die Decke, eine Leiter auf Rollen und eine Glocke über der Tür.'},
 graffiti:{n:'Graffitiwand',sub:'Unterstadt',t:'Die Terrassenmauer ist hier ganz bunt. Die Kinder aus der Unterstadt haben sie zusammen bemalt. Groß steht da LINDENSTADT.'},
 skate:{n:'Skatepark',sub:'Unterstadt',t:'Zwei Rampen, ein Kasten und ein rotes Geländer. Es klackert und rollt den ganzen Tag.'},
 boot:{n:'Bootsverleih',sub:'Ruderteich',t:()=>season()==='wi'?'Der Teich ist zugefroren. Die Boote liegen kopfüber am Steg.':'Bunte Ruderboote schaukeln am Steg.'},
 pavillon:{n:'Musikpavillon',sub:'Stadtpark',t:'Ein weißer Pavillon mit grünem Dach. Sonntags spielt hier die Stadtkapelle.'},
 rosen:{n:'Rosengarten',sub:'Stadtpark',t:()=>season()==='wi'?'Die Rosen sind eingepackt und schlafen bis zum Frühling.':'Vier Beete voller Rosen um eine kleine Brunnenschale. Es duftet herrlich.',b:()=>season()==='wi'?[]:[['Daran riechen',()=>{if(!wOnce('rosen'))return'Du hast heute schon geschnuppert.';G.herz+=1;save();hud();return'Mmmh. +1 Herz.'},!wDone('rosen')]]},
 boule:{n:'Boulebahn',sub:'Stadtpark',t:'Drei Rentner spielen Boule und streiten freundlich, welche Kugel näher dran ist.',b:()=>[['Mitspielen',()=>{if(!wOnce('boule'))return'Die Herren machen gerade Pause.';const w=Math.random()<.5;G.herz+=w?3:1;save();hud();return w?'Deine Kugel bleibt direkt an der Sau liegen. Applaus! +3 Herzen.':'Knapp daneben. Trotzdem lustig. +1 Herz.'},!wDone('boule')]]},
 schach:{n:'Freiluftschach',sub:'Stadtpark',t:'Kniehohe Figuren auf einem großen Brett. Ein Mädchen überlegt seit zehn Minuten.'},
 speicher:{n:'Alter Speicher',sub:'Unterstadt',t:'Früher lagerte hier Getreide, das per Schiff kam. Heute sind unten Werkstätten und oben Wohnungen. Der alte Lastenkran hängt noch am Giebel.'},
 bootsbau:{n:'Bootsbau Hansen',sub:'Unterstadt',t:'Hobelspäne, Teergeruch und ein halbfertiges Holzboot auf Böcken. Der Meister baut seit vierzig Jahren Ruderboote.'},
 floh:{n:'Flohmarkt',sub:'Unterstadt',t:'Alte Schallplatten, Teetassen, ein ausgestopfter Fuchs und eine Kiste voller Murmeln.',b:()=>[['Stöbern (3 Taler)',()=>{if(G.taler<3)return'Dafür reicht dein Geld nicht.';if(!wOnce('floh'))return'Du hast heute schon gestöbert.';G.taler-=3;const f=['eine alte Hundeleine mit Messingschnalle','ein Kinderbuch über einen Igel','eine Teetasse mit Katzenmotiv','eine Spieluhr, die noch funktioniert'][Math.floor(Math.random()*4)];G.herz+=2;save();hud();return`Du findest ${f}. Schönes Stück! +2 Herzen.`},G.taler>=3&&!wDone('floh')]]},
 brueckeb:{n:'Eisenbahnbrücke',sub:'Unterstadt',t:'Eine alte Stahlbrücke über die Lene. Wenn ein Zug kommt, schließen sich die Schranken und alles rattert.'}});
[['c_rosen',1045,442,'Rosengarten','Vier Beete und eine Brunnenschale.'],['c_teich',1330,382,'Ruderteich','Mit Bootsverleih.'],['c_pav',1630,480,'Musikpavillon','Sonntags spielt die Kapelle.'],['c_trep',896,CT.W+CT.FH+6,'Treppengasse','Der kürzeste Weg nach unten.'],['c_graf',1090,CT.W+CT.FH+12,'Graffitiwand','LINDENSTADT in allen Farben.'],['c_skate',800,724,'Skatepark','Klack, roll, klack.'],['c_markt',360,CT.PROM[0]+4,'Markthalle','Unter dem Glasdach seit 1898.'],['c_ufer',1000,804,'Uferpromenade','Die Lene fließt gemächlich vorbei.'],['c_bahn',CT.RX[1]+30,CT.PROM[0]+10,'Eisenbahnbrücke','Rattert, wenn der Zug kommt.'],['c_kino',1050,120,'Lichtspiele','Roter Samt und goldene Lämpchen.'],['c_boule',195,572,'Boulebahn','Wer ist näher dran?']].forEach(a=>wSpot(STW2,...a));
[[1120,420,'kork'],[1500,560,'muenze'],[260,700,'muenze'],[980,760,'kork'],[1700,800,'muenze'],[440,540,'blume',['fr','so']],[1700,300,'blume',['fr','so']],[1380,520,'kraut',['fr','so','he']]].forEach(([x,y,k,s])=>STW2.fo.push({x,y,k,s}));
/* Bewegung: Zug, Schranken, Ruderboote, Enten, Skater-Funken */
STW2.anim=(list,now)=>{const t=ctTrain(now),[R0,R1]=CT.RX;
 const closed=t>=0||((now/1000)%48)>45;
 // Schranken
 for(const[a,b,d]of[[R0-12,CT.STR[0]-4,1],[R1+12,CT.STR[1]+4,-1]])list.push({y:b,f:()=>{Rr(X,'#3a3a40',a-2,b-10,4,10);if(closed){for(let i=0;i<30;i+=6){Rr(X,(i/6)%2?'#f4f0e6':'#e8556a',d>0?a+i:a-i-6,b-10,6,2)}if(Math.floor(now/400)%2)dot(X,'#ff4030',a,b-14,2,2)}else{for(let j=0;j<24;j+=6)Rr(X,(j/6)%2?'#f4f0e6':'#e8556a',a-1,b-34+j,2,6)}}});
 if(t>=0&&scene==='city'&&P.x>R0-8&&P.x<R1+8&&P.y>CT.W+CT.FH){P.x=P.x<(R0+R1)/2?R0-14:R1+14;P.path=[];if(!STW2._tw||now-STW2._tw>9000){STW2._tw=now;toast('Vorsicht, Zug!')}}
 // Zug von oben (Tunnel) nach unten über die Brücke
 if(t>=0){const y0=CT.W+CT.FH-200+t*(900-CT.W-CT.FH+400);for(let k=0;k<4;k++){const y=y0-k*56;if(y<CT.W+CT.FH-6||y-50>900)continue;list.push({y:y,f:()=>{const top=Math.max(y-52,CT.W+CT.FH);Rr(X,'rgba(0,0,0,.25)',R0+2,top+4,R1-R0,y-top);Rr(X,k?'#3a6a8a':'#c8462c',R0-1,top,R1-R0+2,y-top);Rr(X,'#f4f0e6',R0+1,top+2,R1-R0-2,2);for(let j=top+8;j<y-4;j+=10)Rr(X,'#bfe0f0',R0+2,j,R1-R0-4,5);if(!k&&y-top>40){Rr(X,'#ffe08a',R0+3,y-3,4,2);Rr(X,'#ffe08a',R1-7,y-3,4,2)}}})}}
 // Ruderboote
 if(season()!=='wi'){const P=CT.POND;[[0,'#e8556a'],[1,'#4f7fc0']].forEach(([k,c])=>{const an=now/9000+k*3,a=P.cx+Math.cos(an)*(P.rx-40),b=P.cy+Math.sin(an)*(P.ry-24);list.push({y:b,f:()=>{E(X,'rgba(0,0,0,.2)',a,b+3,13,4);E(X,c,a,b,12,5);E(X,'#8a5a34',a,b,9,3);const sw=Math.sin(now/300+k)*4;St(X,'#6b4428',1,[a-4,b,a-12,b+sw]);St(X,'#6b4428',1,[a+4,b,a+12,b+sw]);Rr(X,k?'#f4f0e6':'#5fa444',a-2,b-6,5,5);E(X,'#f0c8a0',a,b-8,2,2)}})});
  for(let k=0;k<3;k++){const an=-now/12000+k*2,a=P.cx+Math.cos(an)*(P.rx-60),b=P.cy+Math.sin(an)*(P.ry-30);list.push({y:b,f:()=>wDuck(a,b,now,k)})}}
 // Skater
 const sx=700+((now/14)%400),dir=Math.floor(now/(14*400))%2;const px=dir?1100-sx:sx-0;const xx=Math.min(890,Math.max(712,px)),yy=760+Math.sin(now/250)*2;
 list.push({y:yy,f:()=>{Rr(X,'#3a3a3a',xx-5,yy,10,2);dot(X,'#f2c94c',xx-4,yy+2,1,1);dot(X,'#f2c94c',xx+3,yy+2,1,1);Rr(X,'#2a3a5a',xx-2,yy-8,4,8);Rr(X,'#f2c94c',xx-3,yy-15,6,7);E(X,'#c8946a',xx,yy-18,2.5,2.5);Rr(X,'#3a3a3a',xx-3,yy-21,6,2)}});
 // Ausflugsschiff auf der Lene
 {const L=2200,xx=((now/30)%L)-200;list.push({y:CT.RIV+40,f:()=>{const y=CT.RIV+44;Rr(X,'rgba(0,0,0,.2)',xx-48,y+6,100,4);Pg(X,'#f4f0e6',[xx-52,y-6,xx+48,y-6,xx+56,y,xx+48,y+6,xx-52,y+6]);Rr(X,'#2a4a70',xx-52,y+2,100,3);Rr(X,'#f4f0e6',xx-34,y-18,60,12);for(let i=xx-30;i<xx+22;i+=8)Rr(X,'#bfe0f0',i,y-15,5,5);Rr(X,'#c8462c',xx-28,y-20,48,2);Rr(X,'#3a3a40',xx+8,y-28,6,8);const tc=wTxtC('LENE');X.drawImage(tc,xx-50,y-4)}})}
 // Fluss-Glitzern
 for(let i=0;i<30;i++){const a=(i*61.7+now/80)%1760,b=CT.RIV+10+((i*29)%70);list.push({y:-500,f:()=>Rr(X,'rgba(255,255,255,.25)',a,b,4+i%3,1)})}};
{const _a=act;act=function(o){if(o&&o.a==='markt'){H.markt();return}return _a(o)}}
