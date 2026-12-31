/* Rueda la Letra 2.0 · humor en TODOS los modos clásicos (🆕 INVENTADO): definiciones con guasa en lugar de las de diccionario. */
(function(){var D=window.DATOS,R=window.RLL20_DATA;if(!D||!R)return;var V=function(k){var p='../aud/rll20/'+k;D.dur[p]=(R.L[k]||[0,0,2])[2];return p;};
 var nf=function(s){return s.toUpperCase().normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g,'').normalize('NFC');};
 // rosco: las definiciones aburridas solo quedan de reserva para letras sin definición graciosa
 var fun=R.ROSCO.map(function(x){return {l:x.l,t:x.t,a:x.a,d:x.d,v:V(x.k),f:1};});var cnt={};fun.forEach(function(x){cnt[x.l]=(cnt[x.l]||0)+1;});
 D.rosco_dicc=R.ROSCO.map(function(x){return {l:x.l,t:x.t,a:x.a,d:x.d,v:V(x.k)};});
 D.rosco_191=D.rosco;/* 2.6: el rosco clásico de las demás pruebas se queda con humor; el diccionario va aparte en rosco_dicc */
 // He dicho: panel de frases inventadas con ironía
 D.hedicho.unshift(R.HEDICHO.map(function(h,i){return {a:h.n,q:h.q,v:V('hd_q'+i)};}));
 // Palabras ocultas: fuera las definiciones de diccionario (adiós «papel que se envía en un sobre»); sílabas del panel real
 var oc=[];R.OCULTAS.forEach(function(P,pi){P.pal.forEach(function(w,wi){var rest=nf(w[0]),s=[],used={},guard=0;while(rest&&guard++<12){var k=-1;for(var i=0;i<P.sil.length;i++){if(!used[i]&&rest.indexOf(nf(P.sil[i]))===0){k=i;break;}}if(k<0)break;used[k]=1;s.push(P.sil[k]);rest=rest.slice(nf(P.sil[k]).length);}if(!rest)oc.push({s:s,d:w[1],v:V('po_d'+pi+'_'+wi)});});});
 if(oc.length>=12){D.ocultas_191=D.ocultas;D.ocultas=oc;}
})();
