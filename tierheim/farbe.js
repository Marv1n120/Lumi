/* ===================================================================================
   FARBEN: kräftiger und wärmer (sattes Gelbgrün, orange Erde, mehr Kontrast).
   Gras-Paletten neu, dazu eine leichte Farbabstimmung des ganzen Bildes per CSS-Filter
   (läuft auf der Grafikkarte, kostet kaum Leistung). Abschalten mit G.farbOff.
   =================================================================================== */
GSA=function(){return{fr:['#68ac3a','#55962e','#427e28','#8ecc4e'],so:['#6cae36','#58982c','#447e26','#92cc4a'],he:['#b8aa3c','#a09232','#847a2a','#d0c252'],wi:['#eef3f8','#dde6ef','#cdd8e4','#ffffff']}[season()]};
function farbSet(){const c=document.getElementById('cv');if(!c)return;const off=typeof G!=='undefined'&&G&&G.farbOff;c.style.filter=off?'':'sepia(.1) saturate(1.3) contrast(1.08)'}
setTimeout(farbSet,300);setInterval(farbSet,4000);
