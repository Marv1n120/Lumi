/* ===================================================================================
   SICHTBARKEIT UNTEN: Die Kamera darf über den unteren Kartenrand hinaus, damit die Figur nie
   ganz unten am Bildschirm steht (dort verdecken Browserleiste, Home-Balken oder Knöpfe sie).
   Verdeckter Bereich wird über visualViewport gemessen, dazu ein fester Rand.
   =================================================================================== */
function camHid(){try{const st=document.getElementById('stage');if(!st)return 0;const r=st.getBoundingClientRect(),vv=window.visualViewport,vb=vv?vv.offsetTop+vv.height:innerHeight;return Math.max(0,r.bottom-vb)/SC}catch(e){return 0}}
function camTY(mh,vh,p){if(mh<=vh)return(mh-vh)/2;const pad=Math.min(vh*.3,34+camHid());return Math.max(0,Math.min(mh-vh+pad,p-vh/2))}
camSnap=function(){const m=MAPS2[scene];if(!m)return;cam.x=camT(m.w,CW,P.x);cam.y=camTY(m.h,CH,P.y)};
camUpd=function(dt){const m=MAPS2[scene];if(!m)return;const tx=camT(m.w,CW,P.x),ty=camTY(m.h,CH,P.y-8);const k=Math.min(1,dt*7);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k};
