/* ===== Erweiterung 9: die Ortsmitte (Dorf) mit Brunnen, Marktplatz, Geschäften, Tierarzt, Nachbarschafts-Jobs ===== */
MAPS2.ort={w:560,h:300,n:'Ortsmitte'};
const ortN=()=>G.loc==='stadt'?'Stadt':G.loc==='strand'?'Strandpromenade':'Dorf';
const OB={arzt:{x:70,n:'Tierarzt',w:'#e8eef0',r:'#3a7a5a'},pfote:{x:200,n:'Pfotenladen',w:'#f2e0c0',r:'#b5483a'},baeck:{x:345,n:'Bäckerei',w:'#f4e8d0',r:'#8a5a34'},gaert:{x:480,n:'Gärtnerei',w:'#e0ecd0',r:'#4f7f3a'}};
const FTN=[280,175],MST=[[120,250,'Markt'],[440,250,'Markt']],BRD=[200,180];
function ortBg(){const m=MAPS2.ort,c=RB.ort||(RB.ort=cv(m.w,m.h)),x=c.getContext('2d'),r=rng(91),S=season();x.clearRect(0,0,m.w,m.h);
grassFill(x,0,0,m.w,m.h,r,GSA());cobble(x,r,0,118,m.w,182);
for(const k in OB){const B=OB[k],X0=B.x-50,Y0=20;Rr(x,'rgba(0,0,0,.18)',X0+3,Y0+96,100,6);Rr(x,B.w,X0,Y0+34,100,64);Rr(x,'rgba(0,0,0,.08)',X0,Y0+90,100,8);Pg(x,B.r,[X0-6,Y0+36,X0+106,Y0+36,X0+86,Y0,X0+14,Y0]);for(let i=0;i<5;i++)Rr(x,'rgba(0,0,0,.12)',X0+10+i*18,Y0+4+i%2,2,30);
 Rr(x,'#5a3820',B.x-9,Y0+66,18,32);Rr(x,'#8a5a34',B.x-8,Y0+67,16,31);dot(x,'#f2c94c',B.x+4,Y0+82,2,2);
 [[X0+10,Y0+50],[X0+70,Y0+50]].forEach(([a,b])=>{Rr(x,'#5a3820',a,b,20,16);Rr(x,'#bfe0f0',a+1,b+1,18,14);Rr(x,'#5a3820',a+9,b,2,16);Rr(x,'#5a3820',a,b+7,20,1)});
 Rr(x,'#6e4022',B.x-30,Y0+40,60,10);Rr(x,'#f4e3c1',B.x-29,Y0+41,58,8);
 if(k==='arzt'){Rr(x,'#3a9a5a',B.x-6,Y0+43,12,3);Rr(x,'#3a9a5a',B.x-1.5,Y0+41,3,7)}
 if(k==='pfote'){E(x,'#b5483a',B.x,Y0+46,3,2);[[-4,-3],[-1,-4],[2,-4],[5,-3]].forEach(([a,b])=>dot(x,'#b5483a',B.x+a-1,Y0+46+b,2,2))}
 if(k==='baeck'){E(x,'#c98a52',B.x,Y0+45,8,3);Rr(x,'#a8693a',B.x-4,Y0+44,1,2);Rr(x,'#a8693a',B.x,Y0+44,1,2);Rr(x,'#a8693a',B.x+4,Y0+44,1,2)}
 if(k==='gaert'){[-12,0,12].forEach((a,i)=>{dot(x,['#e8556a','#f2c94c','#c9a6d8'][i],B.x+a-1,Y0+43,3,3);Rr(x,'#3d8445',B.x+a,Y0+46,1,3)})}
 // Markise
 for(let i=0;i<10;i++)Pg(x,i%2?'#f4f0e9':B.r,[X0+i*10,Y0+62,X0+(i+1)*10,Y0+62,X0+(i+1)*10,Y0+68,X0+i*10,Y0+66]);
 // Fest-Schmuck
 if(S==='wi'){for(let i=0;i<12;i++)dot(x,['#ffe08a','#ff9a5a','#9ad0ff'][i%3],X0-4+i*9.5,Y0+36+Math.sin(i/11*Math.PI)*4,2,2);E(x,'#2f6b3a',B.x,Y0+28,6,6);E(x,'#f4f0e9',B.x,Y0+28,3,3);dot(x,'#c8462c',B.x-1,Y0+33,3,2);Rr(x,'#ffffff',X0-6,Y0+34,112,2)}
 if(S==='he'){[X0+4,X0+92].forEach(a=>{E(x,'#d96a1e',a,Y0+94,5,4);Rr(x,'#3d6a2a',a-1,Y0+88,2,2);dot(x,'#ffe08a',a-2,Y0+93,4,1)})}
 if(S==='fr'){[X0+4,X0+92].forEach(a=>{Rr(x,'#8a5a34',a-6,Y0+90,14,6);[0,4,8].forEach((o,i)=>dot(x,['#e8556a','#f2c94c','#f2b8cc'][i],a-5+o,Y0+87,3,3))})}
 if(S==='so'){for(let i=0;i<10;i++)Pg(x,['#c8462c','#f2c94c','#4f7fc0','#5f8a3a'][i%4],[X0+i*10,Y0+36,X0+i*10+8,Y0+36,X0+i*10+4,Y0+42])}}
// Brunnen
const[fx,fy]=FTN;E(x,'rgba(0,0,0,.18)',fx,fy+20,34,8);E(x,'#8a8f9a',fx,fy+12,32,13);E(x,'#a8adb6',fx,fy+10,30,11);E(x,'#4f8ac0',fx,fy+10,26,8);E(x,'#7ab0e0',fx-6,fy+8,8,3);Rr(x,'#9aa0aa',fx-4,fy-12,8,22);E(x,'#b8bec8',fx,fy-12,10,3);E(x,'#4f8ac0',fx,fy-13,8,2);
if(S==='wi'){Rr(x,'#6b4428',fx+44,fy+6,4,8);Pg(x,'#2f6b3a',[fx+30,fy+8,fx+62,fy+8,fx+46,fy-12]);Pg(x,'#3a7f45',[fx+33,fy-4,fx+59,fy-4,fx+46,fy-26]);Pg(x,'#469052',[fx+36,fy-16,fx+56,fy-16,fx+46,fy-38]);[[38,4,'#c8462c'],[52,2,'#f2c94c'],[44,-8,'#4f7fc0'],[50,-18,'#c8462c'],[42,-22,'#f2c94c']].forEach(([a,b,cc])=>dot(x,cc,fx+a,fy+b,3,3));Pg(x,'#f6d27a',[fx+46,fy-44,fx+49,fy-37,fx+43,fy-37])}
if(S==='he'){[[-40,14],[40,16],[-30,22]].forEach(([a,b])=>{E(x,'#d96a1e',fx+a,fy+b,6,5);dot(x,'#ffe08a',fx+a-3,fy+b-1,6,1)})}
if(S==='fr'||S==='so'){[[-42,14],[42,14]].forEach(([a,b])=>{E(x,'#3d8445',fx+a,fy+b,9,5);[[-4,-2,'#e8556a'],[2,-3,'#f2c94c'],[5,1,'#f2b8cc'],[-2,2,'#c9a6d8']].forEach(([p,q,cc])=>dot(x,cc,fx+a+p,fy+b+q,2,2))})}
// Marktstände
MST.forEach(([a,b],i)=>{Rr(x,'#6b4428',a-30,b-30,3,30);Rr(x,'#6b4428',a+27,b-30,3,30);Rr(x,'#a8693a',a-32,b-12,64,12);Rr(x,'#c98a52',a-32,b-12,64,2);for(let j=0;j<8;j++)Pg(x,j%2?'#f4f0e9':(i?'#4f7fc0':'#c8462c'),[a-34+j*8.5,b-40,a-34+(j+1)*8.5,b-40,a-34+(j+1)*8.5,b-32,a-34+j*8.5,b-34]);
 if(i===0){[-22,-10,2,14].forEach((o,j)=>{Rr(x,'#8a5a34',a+o,b-16,10,5);dot(x,['#e8556a','#f2c94c','#5f8a3a','#e07a2e'][j],a+o+1,b-18,8,3)})}else{[-22,-6,10].forEach((o,j)=>{Rr(x,['#c8a06a','#e8d6a8','#a8693a'][j],a+o,b-20,12,8);Rr(x,'#f4f0e9',a+o+2,b-18,8,2)})}});
// Schwarzes Brett
const[bx,by]=BRD;Rr(x,'#6b4428',bx-14,by-6,3,20);Rr(x,'#6b4428',bx+11,by-6,3,20);Rr(x,'#5a3820',bx-17,by-28,34,24);Rr(x,'#c98a52',bx-15,by-26,30,20);[[-12,-24,'#f4f0e9'],[-2,-23,'#f2e27a'],[7,-25,'#f4f0e9'],[-10,-15,'#f2b8cc'],[3,-14,'#f4f0e9']].forEach(([a,b,cc])=>{Rr(x,cc,bx+a,by+b,7,7);dot(x,'#c8462c',bx+a+3,by+b,1,1)});
// Bänke, Laternen
[[150,150],[410,150]].forEach(([a,b])=>{Rr(x,'#6b4428',a-10,b-6,2,6);Rr(x,'#6b4428',a+8,b-6,2,6);Rr(x,'#a8693a',a-12,b-8,24,3);Rr(x,'#8a5a34',a-12,b-14,24,2)});
[[30,130],[530,130],[30,280],[530,280]].forEach(([a,b])=>{Rr(x,'#2a2a30',a-1,b-26,3,26);Rr(x,'#2a2a30',a-4,b-1,9,2);Rr(x,'#ffe08a',a-3,b-32,7,6);Pg(x,'#2a2a30',[a-4,b-32,a+5,b-32,a+.5,b-36])});
// Weg zum Tierheim
Rr(x,'#5a3820',0,0,4,150);Rr(x,'#5a3820',0,210,4,90);Rr(x,'#5a3820',m.w-4,0,4,m.h);
return c}
const _roomBg9=roomBg;roomBg=function(s){return s==='ort'?ortBg():_roomBg9(s)};
const _solids9=solids;solids=function(s){if(s!=='ort')return _solids9(s);const R=[[0,0,560,118],[0,0,4,300],[556,0,560,300],[0,296,560,300]];R.push([FTN[0]-34,FTN[1]-14,FTN[0]+34,FTN[1]+22]);MST.forEach(([a,b])=>R.push([a-34,b-14,a+32,b+2]));R.push([BRD[0]-18,BRD[1]-8,BRD[0]+16,BRD[1]+14]);if(season()==='wi')R.push([FTN[0]+30,FTN[1]-6,FTN[0]+62,FTN[1]+14]);return R};
const ORTO=()=>G.pl&&(G.intro==null||G.intro>=3);
const _objs9=objs;objs=function(s){const O=_objs9(s);const o=(rc,ap,lab,lp,a,v)=>O.push({rc,ap,lab,lp,a,v});
if(s==='hof'&&ORTO())o([456,262,480,298],[462,280],G.loc==='stadt'?'In die Stadt':'Ins '+ortN(),[440,266],'enter','ort');
if(s==='ort'){o([0,150,16,210],[14,180],'Zum Tierheim',[34,170],'enter','hof');for(const k in OB){const B=OB[k];o([B.x-50,20,B.x+50,118],[B.x,128],B.n,[B.x,108],'o9',k)}o([FTN[0]-34,FTN[1]-20,FTN[0]+34,FTN[1]+22],[FTN[0],FTN[1]+32],'Brunnen',[FTN[0],FTN[1]-30],'o9','ftn');MST.forEach(([a,b],i)=>o([a-34,b-42,a+32,b+2],[a,b+12],i?'Hofmarkt':'Wochenmarkt',[a,b-48],'o9','m'+i));o([BRD[0]-18,BRD[1]-30,BRD[0]+18,BRD[1]+14],[BRD[0],BRD[1]+22],'Nachbarschaft',[BRD[0],BRD[1]-36],'o9','brd')}
return O};
const _spawnFor9=spawnFor;spawnFor=function(to,from){if(to==='ort')return[24,180];if(to==='hof'&&from==='ort')return[456,280];return _spawnFor9(to,from)};
LIGHTS.ort=[[30,98,34],[530,98,34],[30,248,34],[530,248,34],[FTN[0],FTN[1],40]];
for(const k in OB)LIGHTS.ort.push([OB[k].x,80,36]);
let ortS=season();setInterval(()=>{if(season()!==ortS){ortS=season();RB.ort=null}},60000);
// Leute im Ort
const ONPC=[];function npcInit(){ONPC.length=0;const L=[{hair:'#5a3a22',skin:'#f0c8a0',shirt:'#4f7fc0',pants:'#3a3a50'},{hair:'#e8c26a',skin:'#f4d2b0',shirt:'#c8462c',pants:'#3a3a50',fem:1,dress:'#c8462c'},{hair:'#d9d9d9',skin:'#e8b890',shirt:'#5a6a8a',pants:'#4a4a4a',old:1},{hair:'#2a1d15',skin:'#a86a48',shirt:'#e8b13a',pants:'#3a3a50',fem:1,dress:'#5f8a3a'},{hair:'#7a3a1a',skin:'#f0c8a0',shirt:'#e8939e',pants:'#3a3a50',fem:1,kid:1}];L.forEach((l,i)=>ONPC.push({l,x:80+i*90,y:150+(i%3)*45,tx:0,ty:0,w:Math.random()*3,fr:0}))}npcInit();
const OWP=[[60,140],[160,170],[240,220],[330,230],[420,180],[500,150],[500,280],[300,280],[180,285],[80,200]];
const _ml9=moreList;moreList=function(list){_ml9(list);if(scene!=='ort')return;const now=performance.now(),dt=Math.min(.1,(now-(_ml9.t||now))/1000);_ml9.t=now;ONPC.forEach(n=>{if(n.w>0){n.w-=dt}else{if(!n.tx){const p=pick(OWP);n.tx=p[0];n.ty=p[1]}const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);if(d<2){n.tx=0;n.w=2+Math.random()*5}else{n.x+=dx/d*16*dt;n.y+=dy/d*16*dt;n.fr+=dt}}list.push({y:n.y,f:()=>{const h=HDON()?human(n.l,n.w<=0?hwf(n,1):0,hdir(n)):human(n.l,n.w<=0&&Math.floor(n.fr*5)%2);X.drawImage(h,Math.round(n.x-9),Math.round(n.y-27))}})});
// Brunnen-Wasser
list.push({y:FTN[1]-1,f:()=>{const w=Math.floor(now/250)%2;Rr(X,'#b8e0ff',FTN[0]-1,FTN[1]-22+w,2,8);dot(X,'#dff2ff',FTN[0]-4-w,FTN[1]-17);dot(X,'#dff2ff',FTN[0]+3+w,FTN[1]-17);dot(X,'#dff2ff',FTN[0]-8,FTN[1]+6+w);dot(X,'#dff2ff',FTN[0]+7,FTN[1]+5-w)}})};

/* ---------- Läden und Angebote ---------- */
G.it9=G.it9||{lk:0,ball:0,br:0};
const hsh=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const ACP={g:40,s:90,e:180,l:400};
function dayAcc(){const r=rng(hsh('acc'+tKey()));const L=Object.keys(ACC).filter(k=>!ACC[k].ev&&ACP[ACC[k].r]);const o=[];while(o.length<4&&o.length<L.length){const k=L[Math.floor(r()*L.length)];if(!o.includes(k))o.push(k)}return o}
const dayS=()=>{if(!G.d9||G.d9.d!==tKey())G.d9={d:tKey(),got:{}};return G.d9};
const PF=[['lk','Leckerli-Tüte',30,'5 Leckerli. Geben ohne Wartezeit, +6 Vertrauen.'],['ball','Quietschball',60,'Ein Lieblingsspielzeug für ein Tier: +12 Vertrauen.'],['br','Fellbürste',120,'Für immer: neue Pflege „Bürsten“ (+4 Vertrauen, alle 15 Min.).']];
DLG.o9=k=>{const d=dayS(),T=G.taler;
if(k==='pfote')return`<h2>Pfotenladen</h2><p class="mut">Alles für deine Tiere. Du hast: ${G.it9.lk} Leckerli, ${G.it9.ball} Bälle${G.it9.br?', eine Bürste':''}. Geben kannst du die Sachen, wenn du ein Tier antippst.</p><div class="btns">${PF.map(([id,n,p,t])=>id==='br'&&G.it9.br?'':`<button class="px" data-a="pfb" data-v="${id}"${T<p?' disabled':''}>${n} <small>${p} Taler · ${t}</small></button>`).join('')}</div><h2 style="margin-top:12px">Heute im Regal</h2><div class="alb">${dayAcc().map(a=>{const p=ACP[ACC[a].r],got=d.got['a'+a];return`<div><img src="${accU(a)}" alt="">${ACC[a].n}<br><span class="r-${ACC[a].r}">${RN[ACC[a].r]}</span><br><button class="px" data-a="pfa" data-v="${a}"${got||T<p?' disabled':''}>${got?'Gekauft':p+' Taler'}</button></div>`}).join('')}</div><p class="mut">Jeden Tag gibt es andere Sachen.</p>`;
if(k==='arzt'){const sick=G.an.filter(a=>a.kr&&!KR[a.kr].ch),ok=G.an.filter(a=>!a.kr&&a.ck!==tKey());return`<h2>Tierarzt</h2><p>Dr. Ahrens hat ihre Praxis hier im ${ortN()}.</p>${sick.length?`<b>Krank</b><div class="alist">${sick.map(a=>`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b><br><span class="mut">${KR[a.kr].n}</span></span><button class="px grn" data-a="vtreat" data-v="${a.id}"${T<vetC(a.kr)?' disabled':''}>Behandeln <small>${vetC(a.kr)} Taler</small></button></div>`).join('')}</div>`:'<p class="mut">Gerade ist keins deiner Tiere krank.</p>'}<b>Vorsorge</b><p class="mut">Ein kurzer Check, einmal am Tag je Tier: +3 Vertrauen, 15 Taler.</p><div class="alist">${ok.length?ok.map(a=>`<div class="arow"><img src="${portraitA(a)}" alt=""><span><b>${esc(a.name)}</b></span><button class="px" data-a="vck" data-v="${a.id}"${T<15?' disabled':''}>Check <small>15 Taler</small></button></div>`).join(''):'<p class="mut">Alle waren heute schon da.</p>'}</div>`}
if(k==='baeck'){if(!G.bj9&&bjN()>=2)return`<h2>Bäckerei</h2><p>„Für heute ist alles gebacken. Komm morgen wieder!“</p>`;const j=G.bj9,now=Date.now();return`<h2>Bäckerei</h2><p>„Hallo! Hilfst du mir kurz in der Backstube? Ich zahle gut.“</p>${j?now>=j.end?`<p class="msg">Fertig geholfen.</p><div class="btns"><button class="px grn" data-a="bjget">${Math.round(15*mult())} Taler abholen</button></div>`:`<p class="mut">Du hilfst gerade aus. Fertig in ${cdTxt(j.end-now)}. Du kannst in der Zeit weiterspielen.</p>`:`<div class="btns"><button class="px" data-a="bjgo">Aushelfen <small>10 Min., ${Math.round(15*mult())} Taler, heute noch ${2-bjN()} Mal</small></button></div>`}<p class="mut">Tipp: Am Kuchenstand vor deinem Tierheim kannst du selbst backen und verkaufen.</p>`}
if(k==='gaert')return DLG.shop();
if(k==='ftn'){const done=d.got.ftn;return`<h2>Brunnen</h2><p>Man sagt, wer eine Münze hineinwirft, hat Glück. Einmal am Tag.</p><div class="btns"><button class="px grn" data-a="ftnw"${done||T<5?' disabled':''}>${done?'Heute schon gewünscht':'Münze werfen <small>5 Taler</small>'}</button></div>`}
if(k==='m0'||k==='m1'){const r=rng(hsh(k+tKey())),dk=Object.keys(DEKO).filter(q=>!DEKO[q].ev&&DEKO[q].p&&(!DEKO[q].s||DEKO[q].s.includes(season())));const pickD=dk[Math.floor(r()*dk.length)];const M=k==='m0'?[['f','50 Futter',45],['h','15 Herzen',50],['dk:'+pickD,DEKO[pickD].n+' (halber Preis)',Math.round(DEKO[pickD].p/2)]]:[['box','Lumi-Box',140],['lk','10 Leckerli',50],['f2','120 Futter (Großgebinde)',100]];
return`<h2>${k==='m0'?'Wochenmarkt':'Hofmarkt'}</h2><p class="mut">Jeden Tag andere Angebote, jedes einmal am Tag.</p><div class="btns">${M.map(([id,n,p])=>`<button class="px" data-a="mkb" data-v="${k}|${id}|${p}"${d.got[k+id]||T<p?' disabled':''}>${d.got[k+id]?'Gekauft: ':''}${n} <small>${p} Taler</small></button>`).join('')}</div>`}
if(k==='brd'){const nj=njDay(),a=G.nj9a,now=Date.now();return`<h2>Nachbarschaft</h2><p class="mut">Kleine Jobs für die Leute im ${ortN()}. Jeden Tag neue. Du kannst nebenbei weiterspielen.</p>${a?`<p class="msg">${esc(a.t)}: ${now>=a.end?'fertig!':'noch '+cdTxt(a.end-now)}</p>${now>=a.end?`<div class="btns"><button class="px grn" data-a="njget">Lohn abholen</button></div>`:''}`:''}<div class="alist">${nj.l.map((j,i)=>`<div class="arow"><span><b>${esc(j.t)}</b><br><span class="mut">${esc(j.who)} · ${j.min} Min. · ${j.pay} Taler${j.sp?' · mit einem '+SPN[j.sp]:''}</span></span>${j.done?'<span class="mut">erledigt</span>':`<button class="px" data-a="njgo" data-v="${i}"${a||(j.sp&&!resid(j.sp).length)?' disabled':''}>Machen</button>`}</div>`).join('')}</div>`}
return''};
const _act9=act;act=function(o){if(o.a==='o9'){openD('o9',o.v);return}return _act9(o)};
H.pfb=v=>{const p=PF.find(q=>q[0]===v);if(!p||G.taler<p[2])return;G.taler-=p[2];if(v==='lk')G.it9.lk+=5;else if(v==='ball')G.it9.ball++;else G.it9.br=1;save();hud();D.msg=`${p[1]} gekauft.`;renderD()};
H.pfa=v=>{const d=dayS(),p=ACP[ACC[v].r];if(d.got['a'+v]||G.taler<p)return;G.taler-=p;d.got['a'+v]=1;G.inv[v]=(G.inv[v]||0)+1;save();hud();D.msg=`${ACC[v].n} ist in deiner Tasche.`;renderD()};
H.vck=v=>{const a=A(Number(v));if(!a||G.taler<15||a.ck===tKey())return;G.taler-=15;a.ck=tKey();a.trust=Math.min(100,a.trust+3);qProg('tr',3);save();hud();D.msg=`${a.name} ist kerngesund. +3 Vertrauen.`;renderD()};
const _vt9=H.vtreat;H.vtreat=v=>{_vt9(v);if(D&&D.k==='o9')renderD()};
const bjN=()=>G.bjd&&G.bjd.d===tKey()?G.bjd.n:0;
H.bjgo=()=>{if(G.bj9||bjN()>=2)return;G.bjd={d:tKey(),n:bjN()+1};G.bj9={end:Date.now()+10*60000};save();renderD()};
H.bjget=()=>{const j=G.bj9;if(!j||Date.now()<j.end)return;const t=Math.round(15*mult());G.taler+=t;G.bj9=null;qProg('job');save();hud();D.msg=`+${t} Taler. „Danke, bis bald!“`;renderD()};
H.ftnw=()=>{const d=dayS();if(d.got.ftn||G.taler<5)return;G.taler-=5;d.got.ftn=1;const r=Math.random();let m;if(r<.3){G.herz+=20;m='Es glitzert: +20 Herzen.'}else if(r<.55){G.box=(G.box||0)+1;m='Ein Wunsch geht in Erfüllung: eine Lumi-Box!'}else if(r<.85){const t=Math.round(40*mult());G.taler+=t;m=`Am Rand liegt eine verlorene Geldbörse mit Finderlohn: +${t} Taler.`}else{G.it9.lk+=3;m='Ein Kind schenkt dir 3 Leckerli für deine Tiere.'}save();hud();D.msg=m;renderD()};
H.mkb=v=>{const[k,id,p]=v.split('|'),d=dayS(),P=Number(p);if(d.got[k+id]||G.taler<P)return;G.taler-=P;d.got[k+id]=1;let m='';if(id==='f'){G.futter+=50;m='+50 Futter'}else if(id==='f2'){G.futter+=120;m='+120 Futter'}else if(id==='h'){G.herz+=15;m='+15 Herzen'}else if(id==='box'){G.box=(G.box||0)+1;m='Eine Lumi-Box'}else if(id==='lk'){G.it9.lk+=10;m='+10 Leckerli'}else if(id.startsWith('dk:')){const q=id.slice(3);G.dinv[q]=(G.dinv[q]||0)+1;m=`${DEKO[q].n} liegt im Lager (Bauen und Deko)`}save();hud();D.msg=m+'.';renderD()};
// Nachbarschafts-Jobs
const NJ=[['Gassi gehen','dog','Familie Wagner',8,45],['Katze füttern im Urlaub','cat','Frau Schulte',6,40],['Hasen-Sitting','rab','Lena und Tom',6,40],['Zeitungen austragen',null,'Kiosk am Markt',5,30],['Rasen mähen',null,'Opa Karl',7,40],['Schnee schippen',null,'Frau Öztürk',5,35],['Einkäufe tragen',null,'Oma Helga',4,25],['Hund zum Training bringen','dog','Hundeschule',10,60],['Igel im Garten umsiedeln','hed','Herr Becker',6,50]];
function njDay(){if(!G.nj9||G.nj9.d!==tKey()){const r=rng(hsh('nj'+tKey()));const L=NJ.filter(j=>!j[1]||j[1]==='dog'||j[1]==='cat'||G.built[j[1]]).filter(j=>season()==='wi'||j[0]!=='Schnee schippen');const o=[];while(o.length<3){const j=L[Math.floor(r()*L.length)];if(!o.includes(j))o.push(j)}G.nj9={d:tKey(),l:o.map(([t,sp,who,min,pay])=>({t,sp,who,min,pay:Math.round(pay*mult()),done:0}))};save()}return G.nj9}
H.njgo=v=>{const j=njDay().l[Number(v)];if(!j||j.done||G.nj9a)return;let aid=null;if(j.sp){const c=resid(j.sp);if(!c.length)return;aid=pick(c).id}G.nj9a={i:Number(v),t:j.t,end:Date.now()+j.min*60000,aid,d:tKey()};save();D.msg=j.sp?`${A(aid).name} kommt mit. Bis gleich!`:'Los geht\'s.';renderD()};
H.njget=()=>{const a=G.nj9a;if(!a||Date.now()<a.end)return;const nj=njDay(),j=a.d===nj.d?nj.l[a.i]:null;const pay=j?j.pay:Math.round(35*mult());if(j)j.done=1;G.taler+=pay;const o=lv(G.ans);G.ans+=5;lvlCheck(o);let m=`+${pay} Taler, +5 Ansehen.`;const an=a.aid!=null&&A(a.aid);if(an){an.trust=Math.min(100,an.trust+5);m+=` ${an.name} hatte Spaß: +5 Vertrauen.`;qProg('tr',5)}G.nj9a=null;qProg('job');save();hud();D.msg=m;renderD()};
setInterval(()=>{const now=Date.now();[[G.nj9a,'Nachbarschafts-Job'],[G.bj9,'Bäckerei-Job']].forEach(([j,n])=>{if(j&&!j.n&&now>=j.end){j.n=1;save();toast(`${n} fertig: Lohn im ${ortN()} abholen.`)}})},20000);
// Sachen aus dem Pfotenladen am Tier benutzen
const _dA9=DLG.animal;DLG.animal=id=>{const h=_dA9(id),a=A(id);if(!a||!h||D.edit)return h;const it=G.it9,bl=a.cw&&a.cw.brush?a.cw.brush+15*60000-Date.now():0;const b=[it.lk>0&&`<button class="px" data-a="itlk">Leckerli geben <small>noch ${it.lk}</small></button>`,it.ball>0&&!a.toy&&`<button class="px" data-a="itball">Quietschball schenken <small>noch ${it.ball}</small></button>`,it.br&&`<button class="px" data-a="itbr"${bl>0?' disabled':''}>Bürsten${bl>0?` <small>wieder in ${cdTxt(bl)}</small>`:''}</button>`].filter(Boolean).join('');return b?h.replace(/(<div class="mut">Vertrauen [^<]*<\/div>)/,`$1<div class="btns">${b}</div>`):h};
function itUse(a,d,m){a.lc=Date.now();const t0=a.trust;a.trust=Math.min(100,a.trust+d);hearts(a,Math.max(2,Math.round(d/3)));qProg('tr',a.trust-t0);qProg('care');save();hud();D.msg=m;renderD()}
H.itlk=()=>{const a=A(D&&D.v);if(!a||G.it9.lk<1)return;G.it9.lk--;itUse(a,6,`${a.name} schnappt sich das Leckerli. +6 Vertrauen.`)};
H.itball=()=>{const a=A(D&&D.v);if(!a||G.it9.ball<1||a.toy)return;G.it9.ball--;a.toy=1;itUse(a,12,`${a.name} liebt den Quietschball. +12 Vertrauen.`)};
H.itbr=()=>{const a=A(D&&D.v);if(!a||!G.it9.br)return;a.cw=a.cw||{};if(a.cw.brush&&Date.now()-a.cw.brush<15*60000)return;a.cw.brush=Date.now();itUse(a,4,`${a.name} glänzt jetzt. +4 Vertrauen.`)};
// Aufträge aus dem Ort
ORG.push({k:'job',n:2,from:'Bürgerverein',who:'Frau Yilmaz',sub:'Gute Nachbarschaft',t:'Hilf zweimal bei den Nachbarschafts-Jobs am Brett im Ort, dann spenden wir für deine Tiere.',rew:{taler:50,box:1}});
ORGL.push({hair:'#2a1d15',skin:'#c88a62',shirt:'#c8462c',pants:'#3a3a50',fem:1,dress:'#9a5a8a'});
