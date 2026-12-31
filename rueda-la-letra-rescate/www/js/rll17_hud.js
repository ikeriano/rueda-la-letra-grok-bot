// Rueda la letra 1.7 · grafismos del programa en three.js: marcadores, rosco, cronómetros, rótulos, tarjetas, tiras de letras…
// El juego sigue llevando el estado en su HUD de siempre (invisible); aquí cada grafismo se dibuja como pieza 3D (placas con
// grosor, fichas y bolas) en una escena encima del plató, con luz, entrada animada y un leve balanceo. Botones e input siguen en DOM.
import * as THREE from './three.module.min.js';
const SEL=['.scores>div','.tag','.card','.ocard','.bar .txt','.big','.defbar','.pill','.badge','.obadge','.strip.tv .lt','.strip.tv .dot','#ring .L','.tball','.rstat','.osub'];
export function crearHUD17(){const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(30,16/9,.1,50);C.position.set(0,0,10);
 S.add(new THREE.AmbientLight(0xffffff,1.6));const dl=new THREE.DirectionalLight(0xffffff,1.6);dl.position.set(-2,3,6);S.add(dl);
 const st=document.createElement('style');st.textContent=`body.hud17 :is(${SEL.join(',')}){visibility:hidden!important}body.hud17 :is(.card,.ocard) :is(button,input,select,a,label){visibility:visible!important}body.hud17 .pill .hud17-hit{visibility:visible!important}`;document.head.appendChild(st);
 const M=new Map();let fr=0,T=0;
 (function vig(){const on=!!window.__SETF&&performance.now()-window.__SETF<250;if(on!==document.body.classList.contains('hud17'))document.body.classList.toggle('hud17',on);requestAnimationFrame(vig);})();
 const col=(s,f)=>{const m=(s||'').match(/rgba?\([^)]*\)|#[0-9a-f]{3,8}/gi);return m?m:f;};
 function textura(e,cs,w,h,circ){const k=2,c=document.createElement('canvas');c.width=Math.max(8,Math.round(w*k));c.height=Math.max(8,Math.round(h*k));const g=c.getContext('2d');g.scale(k,k);
  const r=circ?Math.min(w,h)/2:Math.min(parseFloat(cs.borderTopLeftRadius)||0,h/2);const bw=parseFloat(cs.borderTopWidth)||0;const rr=(x,y,W,H,R)=>{g.beginPath();g.roundRect?g.roundRect(x,y,W,H,R):g.rect(x,y,W,H);};
  const cols=col(cs.backgroundImage,null)||(cs.backgroundColor&&cs.backgroundColor!=='rgba(0, 0, 0, 0)'?[cs.backgroundColor]:null);
  if(cols){let gr;if(/conic/.test(cs.backgroundImage)){const p=parseFloat(e.style.getPropertyValue('--p'))||100;g.fillStyle=cols[1]||cols[0];rr(0,0,w,h,r);g.fill();g.fillStyle=cols[0];g.beginPath();g.moveTo(w/2,h/2);g.arc(w/2,h/2,w/2,-Math.PI/2,-Math.PI/2+Math.PI*2*p/100);g.fill();}
   else{gr=/radial/.test(cs.backgroundImage)?g.createRadialGradient(w*.4,h*.35,1,w/2,h/2,Math.max(w,h)*.7):g.createLinearGradient(0,0,0,h);cols.forEach((x,i)=>gr.addColorStop(cols.length>1?i/(cols.length-1):0,x));if(cols.length===1)gr.addColorStop(1,cols[0]);g.fillStyle=gr;rr(0,0,w,h,r);g.fill();}}
  if(bw>0){g.lineWidth=bw;g.strokeStyle=cs.borderTopColor;rr(bw/2,bw/2,w-bw,h-bw,Math.max(0,r-bw/2));g.stroke();}
  // contenido especial: cronómetro (bola interior con número)
  const ib=e.classList.contains('tball')?e.querySelector('b'):null;
  if(ib){const ics=getComputedStyle(ib);const ic=col(ics.backgroundImage,['#2a8fff','#1146b8']);const gr=g.createRadialGradient(w/2,h/2,1,w/2,h/2,w*.39);gr.addColorStop(0,ic[0]);gr.addColorStop(1,ic[1]||ic[0]);g.fillStyle=gr;g.beginPath();g.arc(w/2,h/2,w*.39,0,7);g.fill();}
  // texto (sin los botones)
  let tx;if(ib)tx=ib.textContent;else{const cl=e.cloneNode(true);cl.querySelectorAll('button,input,select').forEach(x=>x.remove());tx=cl.innerHTML.replace(/<br\s*\/?>/gi,'\n').replace(/<\/(div|p|h\d|li)>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\n\s*\n+/g,'\n').trim();}
  const tcs=ib?getComputedStyle(ib):cs;g.font=`${tcs.fontWeight} ${tcs.fontSize} ${tcs.fontFamily}`;g.fillStyle=tcs.color;g.textAlign=cs.textAlign==='left'||cs.textAlign==='start'&&!circ&&!ib&&!/center/.test(cs.justifyContent)?'left':'center';g.textBaseline='middle';
  if(cs.textShadow&&cs.textShadow!=='none'){g.shadowColor='rgba(0,0,0,.55)';g.shadowOffsetY=2;g.shadowBlur=3;}
  const fs=parseFloat(tcs.fontSize)||16,lh=fs*1.2,pl=parseFloat(cs.paddingLeft)||0,maxw=w-pl*2-2;const lines=[];
  for(const par of tx.split('\n')){let cur='';for(const wd of par.split(' ')){const t=cur?cur+' '+wd:wd;if(g.measureText(t).width>maxw&&cur){lines.push(cur);cur=wd;}else cur=t;}lines.push(cur);}
  const sx=g.textAlign==='left'?pl:w/2;let y0=h/2-(lines.length-1)*lh/2;if(e.classList.contains('card')||e.classList.contains('ocard')){y0=(parseFloat(cs.paddingTop)||0)+lh/2;}
  lines.forEach((l,i)=>g.fillText(cs.textTransform==='uppercase'?l.toUpperCase():l,sx,y0+i*lh));
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return {t,lado:cols?cols[cols.length-1]:'#0a1450',hayFondo:!!cols};}
 function pieza(e,cs,w,h,u){const circ=(parseFloat(cs.borderTopLeftRadius)>=Math.min(w,h)/2-1||cs.borderTopLeftRadius.endsWith('%'))&&Math.abs(w-h)<Math.min(w,h)*.15;const {t,lado,hayFondo}=textura(e,cs,w,h,circ);
  const op=parseFloat(cs.opacity);const tr=op<1||!hayFondo;
  let m;if(circ){m=new THREE.Group();const body=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,1,40).rotateX(Math.PI/2),new THREE.MeshPhongMaterial({color:lado,shininess:70}));m.add(body);const face=new THREE.Mesh(new THREE.CircleGeometry(.5,40),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:op}));face.position.z=.505;m.add(face);}else{const fg=new THREE.PlaneGeometry(1,1);const g=new THREE.Group();const face=new THREE.Mesh(fg,new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:op,depthWrite:false}));face.position.z=.505;g.add(face);
   if(hayFondo){const body=new THREE.Mesh(new THREE.BoxGeometry(.985,.94,1),new THREE.MeshPhongMaterial({color:lado,shininess:50,transparent:tr,opacity:op*.9}));g.add(body);}m=g;}
  m.userData={t0:T,key:u};S.add(m);return m;}
 function clave(e,cs){return e.className+'|'+e.textContent+'|'+cs.backgroundImage+cs.backgroundColor+'|'+(e.style.getPropertyValue('--p')||'')+'|'+cs.opacity;}
 function update(dt){T+=dt;const vis=document.body.classList.contains('hud17');if(!vis)return false;fr++;
  const W=innerWidth,H=innerHeight,wh=2*10*Math.tan(15*Math.PI/180),ww=wh*W/H;C.aspect=W/H;C.updateProjectionMatrix();const px=wh/H;const t0=performance.now();if(fr%3&&M.size){for(const it of M.values())anima(it);window.__HUDMS=(window.__HUDMS||0)+performance.now()-t0;return true;}const seen=new Set();
  for(const e of document.querySelectorAll(SEL.join(','))){if(!e.isConnected||e.offsetParent===null)continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;const cs=getComputedStyle(e);if(cs.display==='none')continue;
   const k=clave(e,cs)+'|'+Math.round(r.width)+'x'+Math.round(r.height);let it=M.get(e);if(!it||it.key!==k){if(it){S.remove(it.m);dispose(it.m);}const m=pieza(e,cs,r.width,r.height,k);it={m,key:k,t0:it?it.t0:T};M.set(e,it);}
   seen.add(e);it.r={l:r.left,t:r.top,w:r.width,h:r.height,px,ww,wh,cur:e.matches('#ring .L.cur'),gir:e.matches('#ring .L,.badge,.obadge'),hond:e.matches('#ring .L,.tball,.badge,.obadge,.dot')};anima(it);}
  for(const [e,it] of M)if(!seen.has(e)){S.remove(it.m);dispose(it.m);M.delete(e);}
  window.__HUDMS=(window.__HUDMS||0)+performance.now()-t0;return M.size>0;}
 function anima(it){const R=it.r;if(!R)return;const {l,t,w,h,px,ww,wh}=R;const r={left:l,top:t,width:w,height:h};const m=it.m,d=Math.min(r.height,r.width)*px*(R.hond?.5:.18);
   const sc=R.cur?1.18:1;const a=Math.min(1,(T-it.t0)/.35),ea=1-Math.pow(1-a,3);
   m.position.set((r.left+r.width/2)*px-ww/2,wh/2-(r.top+r.height/2)*px,-d/2);m.scale.set(r.width*px*sc,r.height*px*sc,d);m.scale.multiplyScalar(.6+.4*ea);
   const ph=(r.left*.013+r.top*.007);m.rotation.set(-(1-ea)*1.2+Math.sin(T*.9+ph)*.05,Math.sin(T*.7+ph)*.08,0);
   if(R.gir)m.rotation.y+=Math.sin(T*1.3+ph)*.12;}
 function dispose(o){o.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material)[].concat(x.material).forEach(m=>{if(m.map)m.map.dispose();m.dispose();});});}
 return {S,C,update,render(R){const a=R.autoClear;R.autoClear=false;R.clearDepth();R.render(S,C);R.autoClear=a;}};}
