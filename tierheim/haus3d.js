/* ===== Häuser mit Tiefe: Dächer von schräg oben gesehen, die nach hinten laufen ===== */
const KY3=.62; // wie stark die Tiefe nach oben wandert
/* Dachfläche: Ziegelreihen parallel zur Traufe (E0 -> E1), Licht von links */
function roof3(x,P,E0,E1,col,f0,o){o=o||{};const C=hxa(col),D=hxa(shade(col,-.62)),T=hxa(o.trim||'#f2e8d6'),[bx,by,bw,bh]=polyBox(P),IN=(i,j)=>inPoly(P,i+.5,j+.5);
 const ex=E1[0]-E0[0],ey=E1[1]-E0[1],L=Math.hypot(ex,ey)||1,ux=ex/L,uy=ey/L,seed=bx*7+by,S=season(),tr=o.tr; // tr: Kante [A,B] mit heller Blende
 const nx=-uy,ny=ux,sg=((P[0]+P[2]+P[4])/3-E0[0])*nx+((P[1]+P[3]+P[5])/3-E0[1])*ny<0?-1:1;
 hdPut(x,bx,by,bw,bh,(i,j)=>{if(!IN(i,j))return null;const px=i+.5,py=j+.5;
  if(tr){const[A,B]=tr,bx2=B[0]-A[0],by2=B[1]-A[1],bl=Math.hypot(bx2,by2),d=Math.abs((px-A[0])*by2-(py-A[1])*bx2)/bl;if(d<2.2)return d<1.1?T:tone(T,-.25)}
  if(!IN(i-1,j)||!IN(i+1,j)||!IN(i,j-1)||!IN(i,j+1))return D;
  const s=((px-E0[0])*nx+(py-E0[1])*ny)*sg,t=(px-E0[0])*ux+(py-E0[1])*uy;
  if(s<1.6)return tone(C,-.5);if(s<3)return tone(C,-.3);
  const row=Math.floor(s/4),ry=s%4,cc=Math.floor((t+(row%2)*3+200)/6),rx=(t+(row%2)*3+200)%6;
  let f=f0+(hdH(row,cc,seed)-.5)*.14;if(ry<1)f-=.34;else if(rx<1)f-=.2;else if(ry>3)f+=.12;
  if(S==='wi'){const n=hdNoise(i/5,j/4,seed%9);if(n>.28||s>8)return tone([246,248,252],ry<1?-.12:f0*.4-.02)}
  return tone(C,f)})}
/* Satteldach mit Giebel nach vorn: zwei Dachflächen laufen nach hinten */
function gable3(x,X,W,T,Hr,Dd,col,wall,wst,o){o=o||{};const ov=o.ov==null?4:o.ov,dB=Dd*KY3,c=X+W/2,eL=[X-ov,T+3],eR=[X+W+ov,T+3],rF=[c,T-Hr],rB=[c,T-Hr-dB];
 const gp=[X,T+1,c,T-Hr+3,X+W,T+1];if(wall)wallBox(x,0,0,0,0,wall,wst||'h',gp);
 roof3(x,[eL[0],eL[1],rF[0],rF[1],rB[0],rB[1],eL[0],eL[1]-dB],[eL[0],eL[1]-dB],eL,col,.08,{tr:[eL,rF],trim:o.trim});
 roof3(x,[rF[0],rF[1],eR[0],eR[1],eR[0],eR[1]-dB,rB[0],rB[1]],eR,[eR[0],eR[1]-dB],col,-.16,{tr:[rF,eR],trim:o.trim});
 Rr(x,shade(col,-.45),c-1,rB[1],2,rF[1]-rB[1]);Rr(x,shade(col,.2),c-1,rB[1],1,rF[1]-rB[1]); // First
 Rr(x,'rgba(30,15,5,.3)',X,T+3,W,3); // Schatten unter der Traufe
 return{top:rB[1],peak:rF[1],c}}
/* Walmdach: Vorderfläche und zwei Seitenflächen von oben */
function hip3(x,X,W,T,Hr,Dd,col,o){o=o||{};const ov=o.ov==null?5:o.ov,dB=Dd*KY3,hip=Math.min(W/2-2,o.hip||Dd*.5),Ry=Math.round(T-Hr-dB/2),Tb=T+3-dB,a=X-ov,b=X+W+ov;
 roof3(x,[a,Tb,X+hip,Ry,a,T+3],[a,Tb],[a,T+3],col,.1,{});
 roof3(x,[b,T+3,X+W-hip,Ry,b,Tb],[b,T+3],[b,Tb],col,-.2,{});
 roof3(x,[a,T+3,b,T+3,X+W-hip,Ry,X+hip,Ry],[a,T+3],[b,T+3],col,-.02,{});
 Rr(x,shade(col,-.45),X+hip,Ry-1,W-2*hip,2);Rr(x,shade(col,.22),X+hip,Ry-1,W-2*hip,1);
 Rr(x,'rgba(30,15,5,.3)',X,T+3,W,3);return{top:Math.min(Ry,Tb),ridge:Ry}}
/* Schornstein mit sichtbarer Oberseite */
function chim3(x,a,top,bot,col){Rr(x,'#2e1c10',a-1,top-1,11,bot-top+1);wallBox(x,a,top+3,9,bot-top-3,col||'#9a5a44','brick');Rr(x,'#2e1c10',a-2,top-1,13,5);Rr(x,'#6e6a64',a-1,top,11,3);Rr(x,'#2a2622',a+1,top+1,7,1);Rr(x,'#8e8880',a-1,top,11,1);Rr(x,'rgba(0,0,0,.25)',a+9,top+4,2,bot-top-4);if(season()==='wi')Rr(x,'#ffffff',a-2,top-2,13,2)}
/* Gaube auf der Dachfläche */
function dorm3(x,d,yb,col,wall){wallBox(x,d-8,yb-14,16,14,wall,'h');win(x,d-4,yb-11,8,8);gable3(x,d-8,16,yb-14,8,14,shade(col,-.04),wall,'h',{ov:2});Rr(x,'rgba(0,0,0,.22)',d-9,yb,18,2)}
const LH3=[
 (x,R,i)=>{const X0=R.x-48,c=R.x,T=356; // Giebelhaus mit Veranda
  Rr(x,'rgba(0,0,0,.18)',X0+14,404,80,6);wallBox(x,X0+12,T,72,48,R.w,'v');const g=gable3(x,X0+12,72,T,28,58,R.r,R.w,'v');
  chim3(x,c+20,g.top+6,T-22);roundWin(x,c,T-12,5);
  win(x,R.x-30,362,12,12,R.sh,0);win(x,R.x+18,362,12,12,R.sh,0);porchHD(x,R.x-22,44,380,shade(R.r,-.1));doorHD(x,c,404,shade(R.sh,-.15));bedHD(x,X0+14,400,16,i);bedHD(x,X0+66,400,16,i+2)},
 (x,R,i)=>{const X0=R.x-48,c=R.x; // Winkelhaus mit Anbau
  Rr(x,'rgba(0,0,0,.18)',X0+4,404,96,6);wallBox(x,X0+2,352,58,52,R.w,'h');hip3(x,X0+2,58,352,20,54,R.r,{hip:20});chim3(x,X0+16,312,336);
  wallBox(x,X0+58,354,38,50,R.w,'h');gable3(x,X0+58,38,354,24,52,R.r,R.w,'h');win(x,X0+73,336,8,8);
  win(x,X0+10,362,12,14,R.sh,1);win(x,X0+64,364,24,16,null,1);doorHD(x,c,404,R.sh);bedHD(x,X0+4,400,20,i)},
 (x,R,i)=>{const X0=R.x-48,c=R.x; // Cottage mit tiefem Dach und Gauben
  Rr(x,'rgba(0,0,0,.18)',X0+4,404,96,6);wallBox(x,X0+2,370,92,34,R.w,'stone');hip3(x,X0+2,92,370,28,64,R.r,{ov:7,hip:26});
  chim3(x,R.x+24,314,340,'#8e8880');[c-26,c+2].forEach(d=>dorm3(x,d,362,R.r,R.w));
  win(x,R.x-38,380,12,12,R.sh,1);win(x,R.x+26,380,12,12,R.sh,1);doorHD(x,c,404,R.sh,14,22);bedHD(x,X0+20,400,14,i);bedHD(x,X0+62,400,14,i+1)},
 (x,R,i)=>{const X0=R.x-48,c=R.x; // schmales zweistöckiges Haus mit Schuppen
  Rr(x,'rgba(0,0,0,.18)',X0+8,404,92,6);
  wallBox(x,X0+70,374,26,30,'#9a7a56','v');roof3(x,[X0+68,377,X0+98,377,X0+98,362,X0+68,362],[X0+68,377],[X0+98,377],'#6a6a72',-.08,{});Rr(x,'rgba(30,15,5,.3)',X0+70,377,26,2);
  Rr(x,'#2e1c10',X0+77,382,14,22);Rr(x,'#7a5a38',X0+78,383,12,21);x.strokeStyle='#4a3020';x.lineWidth=1;x.beginPath();x.moveTo(X0+78,383);x.lineTo(X0+90,404);x.moveTo(X0+90,383);x.lineTo(X0+78,404);x.stroke();
  wallBox(x,X0+8,334,62,70,R.w,'brick');const g=gable3(x,X0+8,62,334,22,44,R.r,R.w,'brick');chim3(x,c+12,g.top+4,334-12);
  win(x,c-6,318,8,8);win(x,R.x-34,342,12,14,R.sh,1);win(x,R.x+6,342,12,14,R.sh,1);Rr(x,'#2e1c10',X0+8,364,62,1);win(x,R.x-34,372,12,14,R.sh,0);doorHD(x,c+2,404,R.sh);bedHD(x,X0+10,400,18,i)}];
const LHW3=[[[-30,362,12,12],[18,362,12,12]],[[-38,362,12,14],[16,364,24,16]],[[-38,380,12,12],[26,380,12,12]],[[-34,342,12,14],[6,342,12,14],[-34,372,12,14]]];
function LHW(i){if(!HDON())return null;const R=SH[i];return LHW3[i].map(([a,b,w,h])=>[R.x+a,b,w,h])}
{const _lh3=laneHouse;laneHouse=function(x,R,i){if(!HDON()||!LH3[i])return _lh3(x,R,i);const X0=R.x-48,sv=x.getImageData(X0-8,290,114,111);_lh3(x,R,i);x.putImageData(sv,X0-8,290);LH3[i](x,R,i);
 if(i===0){Rr(x,'#6b4428',X0+4,406,2,16);Rr(x,'#c98a52',X0-1,402,12,6);Pg(x,'#5a6a8a',[X0-3,403,X0+13,403,X0+5,397]);dot(x,'#e8c26a',X0+1,408,8,1)}};
 for(const k in RB)if(k==='ort')delete RB[k]}
