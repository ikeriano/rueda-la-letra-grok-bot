import {crearPrograma192,programaInfo192} from './programa192.js';
import {PRUEBAS191} from './pruebas191.js';
import {crearPruebaAudio192} from './pruebas192_audio.js';
// Rueda la letra 1.6 · 🆕 INVENTADO · Detrás de las cámaras (Making of, Entresijos, Entrenamientos, Fuera de cámaras,
// Tomas falsas) en el plató del juego o en el plató real, con voces Piper grabadas, pantallas del plató con imágenes y
// vídeos, recuadro de reportaje, créditos con el logo de Showtime TV, ediciones especiales decoradas y emisión de TV real.
// Reutiliza las ideas de ¡Ahora Caigo! 1.70 (escenas170, especial170, emision170) y de Pasapalabra 3D v0.31.
import * as THREE from './three.module.min.js';import {LOGOS,crearLogo3D} from './rll17_logos.js';import {crearCabecera3D} from './rll16_cab.js';
import {persona} from './set3d.js';
import {construirReal} from './rll16_real.js';
const D=window.RLL16D;const LS=k=>'rl16_'+k;const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const get=(k,d)=>{try{const v=localStorage.getItem(LS(k));return v==null?d:v;}catch(e){return d;}},put=(k,v)=>{try{localStorage.setItem(LS(k),v);}catch(e){}};
const bas=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{})),lam=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
function cvt(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const EDICIONES=[['normal','Normal',''],['halloween','Halloween','🎃'],['navidad','Navidad','🎄'],['carnaval','Carnaval','🎭']];
/* ---------------- decoraciones de las ediciones especiales (solo se crean si están activas) ---------------- */
let TX=null;function texs(){if(TX)return TX;TX={
 cara:cvt(128,128,(g,w,h)=>{g.fillStyle='#ff8a1a';g.fillRect(0,0,w,h);g.fillStyle='#ffe05a';g.beginPath();g.moveTo(30,50);g.lineTo(50,30);g.lineTo(55,55);g.fill();g.beginPath();g.moveTo(98,50);g.lineTo(78,30);g.lineTo(73,55);g.fill();g.beginPath();g.moveTo(25,78);for(let i=0;i<=6;i++)g.lineTo(25+i*13,i%2?100:82);g.lineTo(103,78);g.quadraticCurveTo(64,118,25,78);g.fill();}),
 tela:cvt(256,256,(g,w,h)=>{g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;for(let i=0;i<9;i++){const a=i/8*Math.PI/2;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*250,Math.sin(a)*250);g.stroke();}for(let r=30;r<250;r+=34){g.beginPath();for(let i=0;i<=8;i++){const a=i/8*Math.PI/2,rr=r-(i%2)*6;i?g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):g.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}g.stroke();}g.fillStyle='#111';g.beginPath();g.arc(120,110,9,0,7);g.fill();})};return TX;}
function calabaza(s){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.5,12,8),lam('#ff7a10'));b.scale.set(1.2,.85,1.2);b.position.y=.42;g.add(b);
 const f=new THREE.Mesh(new THREE.PlaneGeometry(.62,.62),bas('#fff',{map:texs().cara,transparent:true}));f.position.set(0,.45,.6);g.add(f);
 const st=new THREE.Mesh(new THREE.CylinderGeometry(.05,.07,.25,5),lam('#3a7a1a'));st.position.y=.92;g.add(st);g.scale.setScalar(s||1);return g;}
function telarana(s,rx,ry,rz){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),bas('#fff',{map:texs().tela,transparent:true,depthWrite:false,side:THREE.DoubleSide}));m.scale.setScalar(s||1);m.rotation.set(rx||0,ry||0,rz||0);return m;}
function arbol(s){const g=new THREE.Group();g.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(.18,.22,.6,6),lam('#6a3a1a')),{}));g.children[0].position.y=.3;
 for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(1.5-i*.3,1.3,10),lam('#1a8a3a'));c.position.y=1+i*.75;g.add(c);}
 const star=new THREE.Mesh(new THREE.OctahedronGeometry(.28),bas('#ffd23a'));star.position.y=4.1;g.add(star);
 const N=40,L=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,6,4),bas('#ffffff'),N),o=new THREE.Object3D(),C=['#ff3030','#ffd23a','#30a0ff','#30ff7a','#ff5ad0'];
 for(let i=0;i<N;i++){const h=i/N,a=i*2.4,r=(1.45-h*1.15);o.position.set(Math.cos(a)*r,.9+h*2.9,Math.sin(a)*r);o.updateMatrix();L.setMatrixAt(i,o.matrix);L.setColorAt(i,new THREE.Color(C[i%5]));}
 g.add(L);g.userData.luces=L;g.userData.C=C;
 const reg=[['#e8262d','#ffd23a'],['#2a6ae8','#ffffff'],['#ffd23a','#e8262d'],['#30c060','#ffd23a']];reg.forEach((r,i)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.55,.45,.55),lam(r[0]));const a=i/4*Math.PI*2+.4;b.position.set(Math.cos(a)*1.25,.23,Math.sin(a)*1.25);b.rotation.y=a;g.add(b);
  const l=new THREE.Mesh(new THREE.BoxGeometry(.57,.47,.1),lam(r[1]));l.position.copy(b.position);l.rotation.y=a;g.add(l);});
 g.scale.setScalar(s||1);return g;}
function banderines(w,cols){const g=new THREE.Group();const n=Math.round(w*2);for(let i=0;i<n;i++){const t=new THREE.Mesh(new THREE.ConeGeometry(.18,.4,3),bas(cols[i%cols.length]));t.rotation.z=Math.PI;t.position.set(-w/2+i*w/(n-1),-Math.sin(i/(n-1)*Math.PI)*.6,0);g.add(t);}return g;}
function careta(c){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.TorusGeometry(.35,.12,6,16),lam(c));m.scale.y=.6;g.add(m);return g;}
function deco(esp,sitios){const G=new THREE.Group();G.name='r16deco';G.userData.esp=esp;const arbs=[];
 for(const s of sitios){const [x,y,z,w,h,tipo]=s;
  if(esp==='halloween'){if(tipo!=='aire'){for(let i=0;i<5;i++){const c=calabaza(.8+(i%2)*.3);c.position.set(x-w/2+i*w/4,y,z+(i%2)*.6);c.rotation.y=(i-2)*.2;G.add(c);}}
   const t1=telarana(1.2,0,0,0);t1.position.set(x-w/2-.2,y+h,z-.4);t1.rotation.z=-Math.PI/2;G.add(t1);const t2=telarana(1.2,0,Math.PI,0);t2.position.set(x+w/2+.2,y+h,z-.4);t2.rotation.z=-Math.PI/2;G.add(t2);}
  if(esp==='navidad'){const a=arbol(tipo==='aire'?.8:1);a.position.set(x-w/2-.6,y,z);G.add(a);arbs.push(a);if(tipo!=='aire'){const b=arbol(.6);b.position.set(x+w/2+.6,y,z);G.add(b);arbs.push(b);}}
  if(esp==='carnaval'){const b=banderines(w,['#ff3a6a','#ffd23a','#3ad0ff','#7aff3a','#c03ad0']);b.position.set(x,y+h,z);G.add(b);if(tipo!=='aire')for(let i=0;i<3;i++){const c=careta(['#ffd23a','#ff3a6a','#3ad0ff'][i]);c.position.set(x-w/3+i*w/3,y+.9,z+1);G.add(c);}}}
 G.userData.tick=t=>{for(const a of arbs){const L=a.userData.luces;const k=Math.floor(t*3);const c=new THREE.Color();for(let i=0;i<L.count;i++){L.setColorAt(i,c.set(a.userData.C[(i+k)%5]));}L.instanceColor.needsUpdate=true;}};
 return G;}
/* ---------------- módulo ---------------- */
export function crearRLL16(A){
 const {SET,CAB,H,$,menuEl}=A;let ESP=get('esp','normal');if(!EDICIONES.some(e=>e[0]===ESP))ESP='normal';let espVista=ESP;const decos=[];
 // sitios de decoración en cada zona del plató del juego [x,y,z,ancho,alto,tipo]
 const SIT_JUEGO=[[0,.62,-6.6,9,7.5],[180,0,-6,10,7.5],[120,0,-6,10,7.5],[60,0,-6,10,7.5]];
 const SIT_CAB=[[0,-4.2,-7,13,8,'aire']];const SIT_REAL=[[0,.45,-7.8,9,6.4]];
 const css=document.createElement('style');css.textContent=`
#r16hdr{position:fixed;left:50%;transform:translateX(-50%);top:1.4vh;z-index:45;background:#0a0a2acc;color:#fff;font:800 clamp(11px,1.9vh,16px) Arial;padding:4px 12px;border-radius:10px;border:2px solid #c03ad0;white-space:nowrap;max-width:62vw;overflow:hidden;text-overflow:ellipsis}
#r16hdr b{color:#2ad0e0}#r16hdr i{font-style:normal;background:#ffd23a;color:#222;border-radius:6px;padding:0 5px;margin-left:6px}
#r16lt{position:fixed;left:3vw;bottom:15vh;z-index:45;max-width:62vw;display:none}
#r16lt .n{display:inline-block;background:linear-gradient(90deg,#c03ad0,#2a6ae8);color:#fff;font:900 clamp(13px,2.6vh,22px) Arial;padding:4px 14px;border-radius:10px 10px 0 0}
#r16lt .n small{font:700 .7em Arial;opacity:.9;margin-left:8px;white-space:nowrap}
#r16lt .t{background:#0a0a2ae6;color:#fff;font:700 clamp(13px,2.7vh,22px) Arial;padding:8px 14px;border-radius:0 12px 12px 12px;border-left:5px solid #2ad0e0}
#r16ctl{position:fixed;left:1.2vw;top:9vh;z-index:46;display:flex;gap:6px}
#r16ctl button{font:900 14px Arial;color:#fff;background:#14328cd9;border:2px solid #5f8fdf;border-radius:12px;padding:6px 10px}
#rep16{position:fixed;top:30%;right:1.6%;width:min(32vw,400px);aspect-ratio:16/9;z-index:44;border:3px solid #2ad0e0;border-radius:12px;overflow:hidden;background:#000;box-shadow:0 6px 24px #000a;opacity:0;transform:scale(.92);transition:opacity .45s,transform .45s;pointer-events:none}
#rep16.v{opacity:1;transform:none}#rep16>img,#rep16>video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#rep16 .l{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(0deg,#000c,#0000);color:#fff;font:800 clamp(10px,1.8vh,14px) Arial;padding:10px 8px 4px}
#rep16 .l b{background:#e8262d;border-radius:4px;padding:0 5px;margin-right:6px}
#r16cred{position:fixed;inset:0;z-index:60;background:radial-gradient(#1a1446,#05051a);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 clamp(12px,2.4vh,18px) Arial;text-align:center;overflow:hidden}
#r16cred img{height:16vh;margin-bottom:2vh}#r16cred .roll{animation:r16roll 7s linear forwards}#r16cred h3{color:#2ad0e0;margin:1.2vh 0 .2vh;font-size:.85em;letter-spacing:.06em}
@keyframes r16roll{from{transform:translateY(40vh)}to{transform:translateY(-55vh)}}
.r16page h2{color:#ffd23a;font:900 clamp(16px,3vh,24px) Arial;margin:4px 0}.r16page .box{background:#0a1a5acc;border:2px solid #3a6aff;border-radius:16px;padding:8px 12px;color:#fff;font:14px Arial}
.r16page .row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;color:#fff;font:700 14px Arial}.r16page input{width:110px;padding:8px;border-radius:10px;border:0;font:17px Arial}
.r16page .tbtn{flex:0 0 auto;padding:7px 10px}
.inv16{font-size:.72em;background:#ffd23a;color:#222;border-radius:6px;padding:1px 5px;margin-left:4px;white-space:nowrap}
/* grafismos de las ediciones especiales (solo con la clase de la edición) */
body.r16-halloween .card,body.r16-halloween .tag,body.r16-halloween .scores div,body.r16-halloween #sub,body.r16-halloween .mbtn{border-color:#ff8a1a!important;box-shadow:0 0 12px #ff8a1a88,inset 0 0 0 2px #7a2bd9}
body.r16-halloween .tag::after,body.r16-halloween .card h1::after{content:' 🎃'}body.r16-halloween .mbtn .ball{background:radial-gradient(#ffb04a,#e86a00)!important;color:#2a0a3a}
body.r16-halloween #r16lt .n{background:linear-gradient(90deg,#ff7a10,#7a2bd9)}body.r16-halloween #r16lt .t{border-left-color:#ff8a1a}
body.r16-navidad .card,body.r16-navidad .tag,body.r16-navidad .scores div,body.r16-navidad #sub,body.r16-navidad .mbtn{border-color:#ffd23a!important;box-shadow:0 0 12px #e8262d88,inset 0 0 0 2px #1a8a3a}
body.r16-navidad .tag::after,body.r16-navidad .card h1::after{content:' 🎄'}body.r16-navidad .mbtn .ball{background:radial-gradient(#ff5a5a,#b0101a)!important}
body.r16-navidad #r16lt .n{background:linear-gradient(90deg,#e8262d,#1a8a3a)}
body.r16-carnaval .card,body.r16-carnaval .tag,body.r16-carnaval .mbtn{border-image:linear-gradient(90deg,#ff3a6a,#ffd23a,#3ad0ff,#7aff3a) 1!important}
body.r16-carnaval .tag::after,body.r16-carnaval .card h1::after{content:' 🎭'}
#r16nieve{position:fixed;inset:0;pointer-events:none;z-index:29}
`;document.head.appendChild(css);
 /* ---- ediciones especiales ---- */
 function quitaDecos(){while(decos.length){const d=decos.pop();d.parent&&d.parent.remove(d);d.traverse(o=>{o.geometry&&o.geometry.dispose();});}}
 function aplicaEsp(e){espVista=e;quitaDecos();EDICIONES.forEach(x=>document.body.classList.toggle('r16-'+x[0],x[0]===e&&e!=='normal'));
  if(e!=='normal'){const add=(parent,sit,ofs)=>{if(!parent)return;const d=deco(e,sit);parent.add(d);decos.push(d);};
   SIT_JUEGO.forEach(s=>add(SET.S,[s]));if(CAB&&CAB.S)add(CAB.S,SIT_CAB);if(REAL)add(REAL.G,SIT_REAL);}
  const n=document.getElementById('r16nieve');if(n)n.remove();
  if(e==='navidad'){const c=document.createElement('canvas');c.id='r16nieve';document.body.appendChild(c);nieve(c);}}
 function nieve(c){const g=c.getContext('2d');const F=[...Array(40)].map(()=>[Math.random(),Math.random(),.5+Math.random()]);(function f(){if(!c.isConnected)return;c.width=innerWidth/2;c.height=innerHeight/2;g.fillStyle='#ffffffcc';for(const p of F){p[1]=(p[1]+.0015*p[2])%1;g.beginPath();g.arc(p[0]*c.width,p[1]*c.height,1.2*p[2],0,7);g.fill();}setTimeout(()=>requestAnimationFrame(f),50);})();}
 const t0=performance.now();(function tk(){const t=(performance.now()-t0)/1000;for(const d of decos)d.userData.tick&&d.userData.tick(t);setTimeout(tk,330);})();
 /* ---- emisión de TV real (Telecinco): hashtag, autopromo rotatoria (logo + 3 líneas blancas, sin caja) y mosca ---- */
 const U=n=>n==='@lg'?lgURL():'aps/logos/'+n+'.png';
 const PROMOS=[['@lg',['Rueda la letra','Cada tarde','En Telecinco']],['reaccion_en_cadena',['Nueva temporada','Muy pronto','En Telecinco']],['alla_tu',['Gran regreso','Esta semana','En Telecinco']],['@lg',['Rueda la letra','El bote más loco','Cada tarde en Telecinco']]];
 const ecss=document.createElement('style');ecss.textContent=`#emi16{position:fixed;inset:0;pointer-events:none;z-index:31;font-family:Arial,Helvetica,sans-serif;color:#fff;display:none}
body.cab16{visibility:hidden}body.cab16 #c3d,body.cab16 #emi16 .m1,body.cab16 #emi16 .m2{visibility:visible!important}#emi16.solomosca .hs,#emi16.solomosca .pr{display:none!important}#emi16 .hs{position:absolute;left:1.5vw;top:3.2vh;font-weight:bold;font-size:4.2vh;line-height:1;opacity:.92;text-shadow:0 0 3px #000a;white-space:nowrap}
#emi16 .pr{position:absolute;right:1.6vw;top:2.3vh;width:15vw;text-align:center;transition:opacity .6s,transform .6s;text-shadow:0 0 3px #000c,0 1px 2px #000a}
#emi16 .pr img{display:block;margin:0 auto;width:15vw;height:15vh;object-fit:contain;filter:drop-shadow(0 0 3px #0008)}
#emi16 .pr div{white-space:nowrap;font-size:3.1vh;line-height:3.75vh;font-weight:500;margin-top:.4vh}
#emi16 .pr.out{opacity:0;transform:translateX(6vw)}
#emi16 .m1{position:absolute;right:1.9vw;bottom:7.6vh;width:7.4vw;height:7.4vh;object-fit:contain;opacity:.92}
#emi16 .m2{position:absolute;right:1.9vw;bottom:2.4vh;width:6.2vw;height:auto;opacity:.75;filter:brightness(0) invert(1)}
body.e16 #tvov,body.e16 #achash{display:none!important}body.tvon #achash{display:none!important}body.e16 .scores,body.tvon .scores{top:10.5vh!important}body.lgprev #emi16 .pr,body.lgprev #tvov,body.lgprev .acbtns,body.lgprev #achash{visibility:hidden!important}body.tvon .actop .acbtns{top:auto!important;bottom:16vh!important;right:auto!important;left:1.2vw!important;position:fixed!important}body.capt .actop,body.capt #acbar,body.capt .acbtns,body.capt button.x{visibility:hidden!important}body.e16 .actop .acbtns{top:auto!important;bottom:16vh!important;right:auto!important;left:1.2vw!important;position:fixed!important}`;document.head.appendChild(ecss);
 const E=document.createElement('div');E.id='emi16';E.innerHTML='<div class="hs"></div><div class="pr out"><img alt=""><div></div></div><img class="m1" alt="" src="tvoverlay/logos/57.png"/* 2.1: mosca Telecinco HD (archivo de Iker) también en el clásico */><img class="m2" alt="" src="'+U('mediaset_infinity_blanco')+'">';document.body.appendChild(E);
 const emiOn=()=>get('emision','1')!=='0';let progVisto=0,pk=-1,ep=+get('ep',35),was=false,enEscena=false;
 function enEmision(){E.classList.toggle('solomosca',A.cab()===true);document.body.classList.toggle('cab16',A.cab()===true&&(['programa','telecinco','original','bumper'].includes(window.__CABN)||!!PRUEBAS191[window.__CABN]));if(A.cab()===true)return true;if(enEscena)return !document.getElementById('r16cred');const m=menuEl;if(!m.classList.contains('hidden'))return false;const c=A.cab();if(c&&c!=='escena')return false;if(document.querySelector('.muspad'))return false;return true;}
 (function tick(){try{const on=emiOn()&&(enEmision()||(document.body.classList.contains('tvon')&&menuEl.classList.contains('hidden')));/* 1.7: el número y la autopromo cambian solo al empezar un programa nuevo */if(window.__PROGN&&window.__PROGN!==progVisto){progVisto=window.__PROGN;ep++;put('ep',ep);}window.__EP16=ep;{const th=document.querySelector('#tvov .hash');if(th&&ep&&window.__PROGN)th.textContent='#RuedaLaLetra'+ep;}was=on;E.style.display=on?'block':'none';document.body.classList.toggle('e16',on);
  if(on){const ed=EDICIONES.find(x=>x[0]===espVista);E.querySelector('.hs').textContent=espVista!=='normal'?'#RuedaLaLetra'+ed[1]:'#RuedaLaLetra'+((()=>{try{return +JSON.parse(localStorage.rl_opt||'{}').numProg||66;}catch(e){return 66;}})());
   const pr=E.querySelector('.pr'),rep=document.getElementById('rep16'),repOn=rep&&rep.classList.contains('v');
   if(repOn)pr.classList.add('out');else{const k=ep;/* una autopromo fija por programa (cambia solo al empezar otro) */if(k!==pk){pk=k;const p=PROMOS[k%PROMOS.length];{const im=pr.querySelector('img');const lg=p[0]==='@lg';pr.dataset.lg=lg?'1':'';if(lg){if(!promoCv.isConnected)im.after(promoCv);im.style.display='none';promoCv.style.display='';promoCv.style.cssText='width:'+(im.offsetWidth||120)+'px;height:auto;display:block';}else{im.style.display='';promoCv.style.display='none';im.src=U(p[0]);}}pr.querySelector('div').innerHTML=p[1].join('<br>');}pr.classList.remove('out');}}}catch(e){}setTimeout(tick,250);})();
 /* ---- voces grabadas (trozos Piper es_ES unidos al vuelo) ---- */
 let IDX={};fetch('voz/r16/index.json').then(r=>r.json()).then(j=>IDX=j).catch(()=>{});
 let audio=null,skip=false,stop=false;
 const durT=(w,t)=>IDX[D.fnv(D.voz(w)+'|'+t)]||(.6+t.split(/\s+/).length*.36);
 async function decir(w,trozos){for(const t of trozos){if(skip||stop)break;const d=durT(w,t);await new Promise(res=>{let ok=false;const fin=()=>{if(!ok){ok=true;res();}};
   try{audio=new Audio(D.url(w,t));audio.volume=A.OPT.voz??1;audio.onended=fin;audio.onerror=fin;audio.play().catch(()=>{});}catch(e){}
   const t0=performance.now();(function w8(){if(ok)return;if(skip||stop){try{audio.pause();}catch(e){}fin();return;}if(performance.now()-t0>(d+.9)*1000/A.speed())fin();else setTimeout(w8,60);})();});
  await new Promise(r=>setTimeout(r,120));}}
 /* ---- escenario: plató del juego (SET) o plató real ---- */
 let REAL=null;const C=new THREE.PerspectiveCamera(50,1,.1,300);const cp=new THREE.Vector3(0,4,9),ct=new THREE.Vector3(0,3,-8),cpT=new THREE.Vector3(),ctT=new THREE.Vector3();
 const ZX={plato:0,host:0,general:0,publico:60,cantando:120,rueda:180};
 const SPOT_J={plato:[0,.6,-1.5],host:[0,.6,-1.5],general:[0,.6,-1.5],publico:[60,0,6],cantando:[120,0,7],rueda:[180,0,1]};
 const CAMJ=k=>SET.CAMS[{rueda:'fondo_rueda'}[k]||k]||SET.CAMS.plato;
 function realStage(){if(!REAL){REAL=construirReal({logo:'img/logo.png'});REAL.S=new THREE.Scene();REAL.S.background=new THREE.Color('#05050c');REAL.S.add(new THREE.HemisphereLight('#ffffff','#402a70',2.4));const dl=new THREE.DirectionalLight('#fff',1.2);dl.position.set(3,9,6);REAL.S.add(dl);REAL.S.add(REAL.G);if(espVista!=='normal'){const d=deco(espVista,SIT_REAL);REAL.G.add(d);decos.push(d);}}return REAL;}
 let STG='juego';const actores={};let pant=null,pantZona=null;
 function stage(){return STG==='real'?realStage():null;}
 function sceneS(){return STG==='real'?realStage().S:SET.S;}
 function camKey(k){if(STG==='real')return realStage().CAMS[k]||realStage().CAMS.plato;return CAMJ(k);}
 function spot(k){if(STG==='real'){const s=realStage().SPOTS[k]||realStage().SPOTS.plato;return s;}return SPOT_J[k]||SPOT_J.plato;}
 function actor(w){if(actores[w])return actores[w];const p=D.PJ[w];const a=persona({ropa:p[3],mujer:!!p[4],pelo:['#2a1a10','#5a3a1a','#1a1a1a','#8a5a2a','#c09050'][w.length%5],esc:w==='adrian'?1.05:1});a.visible=false;actores[w]=a;return a;}
 function colocar(sc,quien,camk){const s=spot(camk),cam=camKey(camk);const inv=[...new Set(sc.pasos.map(p=>p[0]))];const S=sceneS();
  inv.forEach((w,i)=>{const a=actor(w);if(a.parent!==S)S.add(a);a.visible=true;const off=(i-(inv.length-1)/2)*1.25;a.position.set(s[0]+off,s[1],s[2]+(w===quien?.5:0));a.lookAt(cam[0][0],s[1],cam[0][2]);});
  for(const w in actores)if(!inv.includes(w))actores[w].visible=false;}
 function ocultaActores(){for(const w in actores){actores[w].visible=false;actores[w].parent&&actores[w].parent.remove(actores[w]);}}
 let habla=null;
 const tFrame=performance.now();
 window.__ESC16={S:null,C,update(dt,asp){const t=(performance.now()-tFrame)/1000;const k=Math.min(1,dt*2.2);cp.lerp(cpT,k);ct.lerp(ctT,k);C.aspect=asp;C.updateProjectionMatrix();C.position.copy(cp);C.position.x+=Math.sin(t*.4)*.05;C.lookAt(ct);
  if(STG==='real')realStage().tick(t);else SET.tick(t);
  for(const w in actores){const a=actores[w];if(!a.visible||!a.userData.arms)continue;const g=w===habla?1:.15;const ar=a.userData.arms;ar[0].rotation.x=-.3-Math.max(0,Math.sin(t*3.1))*g;ar[1].rotation.x=-.3-Math.max(0,Math.sin(t*2.4+1))*g*.8;a.position.y+=Math.sin(t*6)*.0006*g;}}};
 function camara(k,corte){const c=camKey(k);cpT.set(...c[0]);ctT.set(...c[1]);if(corte){cp.copy(cpT);ct.copy(ctT);}}
 function enciende(){window.__ESC=window.__ESC16;window.__ESC16.S=sceneS();A.setCab('escena');}
 function apaga(){A.setCab(false);if(window.__ESC===window.__ESC16)window.__ESC=null;}
 /* ---- pantallas del plató y recuadro de reportaje (un solo <video> para las dos cosas: bueno para el Redmi A2) ---- */
 const rep=document.createElement('div');rep.id='rep16';rep.innerHTML='<div class="l"><b>REPORTAJE</b><span></span></div>';document.body.appendChild(rep);
 const vid=document.createElement('video');vid.muted=true;vid.loop=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.preload='auto';const img=new Image();
 let vtex=null;const TXC=new Map();
 function texImg(u){if(TXC.has(u))return TXC.get(u);const t=new THREE.TextureLoader().load(u);t.colorSpace=THREE.SRGBColorSpace;TXC.set(u,t);if(TXC.size>10){const k=TXC.keys().next().value;TXC.get(k).dispose();TXC.delete(k);}return t;}
 function pantalla(camk){const S=sceneS();if(STG==='real'){return realStage().pantalla.userData.media||(realStage().pantalla.userData.media=(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(9.6,5.4),bas('#fff'));m.position.copy(realStage().pantalla.position);m.position.z+=.03;m.visible=false;realStage().G.add(m);return m;})());}
  const zx=ZX[camk]??0;const key='p'+zx;if(!pantalla.c)pantalla.c={};if(!pantalla.c[key]){const big=zx===0;const m=new THREE.Mesh(new THREE.PlaneGeometry(big?14.2:12,big?8:6.75),bas('#fff'));m.position.set(zx,big?5:6,big?-9.8:-9.5);m.visible=false;S.add(m);pantalla.c[key]=m;}return pantalla.c[key];}
 function medio(m,camk,titulo,reportaje){for(const k in (pantalla.c||{}))pantalla.c[k].visible=false;if(REAL&&REAL.pantalla.userData.media)REAL.pantalla.userData.media.visible=false;
  if(!m){rep.classList.remove('v');return;}const p=pantalla(camk);const [tipo,u]=[m[0],m.slice(2)];
  if(tipo==='v'){if(vid.getAttribute('src')!==u){vid.src=u;vid.load();}vid.play().catch(()=>{});if(!vtex){vtex=new THREE.VideoTexture(vid);vtex.colorSpace=THREE.SRGBColorSpace;}p.material.map=vtex;}
  else{vid.pause();p.material.map=texImg(u);}p.material.needsUpdate=true;p.visible=true;
  const old=rep.querySelector('img,video');if(reportaje){const el=tipo==='v'?vid:img;if(tipo==='i')img.src=u;if(old!==el){old&&old.remove();rep.insertBefore(el,rep.firstChild);}rep.querySelector('span').textContent=titulo;rep.classList.add('v');}else rep.classList.remove('v');}
 function sueltaMedios(){rep.classList.remove('v');vid.pause();vid.removeAttribute('src');vid.load();for(const k in (pantalla.c||{}))pantalla.c[k].visible=false;if(REAL&&REAL.pantalla.userData.media)REAL.pantalla.userData.media.visible=false;}
 /* ---- créditos (logo de Showtime TV y nombres inventados) ---- */
 const CRED=[['Presentador','Carlos Sobera'],['Dirección','Lola Martín'],['Realización','Sergio Navas'],['Guion y definiciones','Inés Calvo'],['Regiduría','Paco Herranz'],['Sonido','Rober Iglesias'],['Maquillaje','Nuria Lozano'],['Decorados','Toni Ferrer'],['Producción','Carmen Rivas'],['Voces','Piper es_ES (voces sintéticas)'],['Idea y juego','Ikeriano']];
 async function creditos(corto){const c=H('div','',`<img src="img/r16/showtime.png" alt="Showtime TV"><div class="${corto?'':'roll'}">${(corto?CRED.slice(0,4):CRED).map(x=>`<h3>${x[0]}</h3><div>${x[1]}</div>`).join('')}<h3>Una producción de</h3><div>Showtime TV para Rueda la letra <span class="inv16">🆕 INVENTADO</span></div></div>`);c.id='r16cred';document.body.appendChild(c);
  let sk=false;c.onclick=()=>sk=true;const t0=performance.now();while(!sk&&!stop&&performance.now()-t0<(corto?2600:7200)/A.speed())await new Promise(r=>setTimeout(r,80));c.remove();}
 /* ---- reproducir una escena ---- */
 let cur=null,auto=false,corriendo=0;
 /* 2.0: «Ver todas seguidas» ya no repite frases durante horas: salta escenas ya oídas y para tras 15 escenas */
 const OIDAS=new Set();let autoN=0;const nueva=(sec,n,esp)=>{const sc=D.escena(sec,n,esp);const fr=sc.pasos.map(p=>p[1].join(' '));const r=fr.filter(f=>OIDAS.has(f)).length/Math.max(1,fr.length);return r<.34;};
 async function play(sec,n,esp){if(auto){let k=0;while(!nueva(sec,n,esp)&&k<400){n=n%D.TOTAL+1;k++;}if(k>=400||autoN>=15){auto=false;autoN=0;}else autoN++;}else autoN=0;
  const id=++corriendo;stop=false;skip=false;const sc=D.escena(sec,n,esp);sc.pasos.forEach(p=>OIDAS.add(p[1].join(' ')));cur={sec,n,esp};put('last_'+sec+(esp?'_'+esp:''),n);
  A.clearUI();menuEl.classList.add('hidden');A.stopVoz&&A.stopVoz();A.bedOff&&A.bedOff();enEscena=true;
  {const tg=esp||'normal';if(tg!==espVista)aplicaEsp(tg);}
  window.__ESC16.S=sceneS();enciende();
  const hdr=H('div','',`${D.EMO[sec]} <b>${D.NOM[sec]}</b> · ${sc.titulo.replace(/^Escena (\d+)/,(m,x)=>'Escena '+fmt(x))}${STG==='real'?' · 📺 Plató real':''}<i>🆕 INVENTADO</i>`);hdr.id='r16hdr';
  const lt=H('div','','<div class="n"></div><div class="t"></div>');lt.id='r16lt';const ctl=H('div','','<button id="r16x">✕ Salir</button><button id="r16s">⏭ Saltar</button>');ctl.id='r16ctl';
  document.body.append(hdr,lt,ctl);ctl.querySelector('#r16x').onclick=()=>{stop=true;auto=false;try{audio&&audio.pause();window.pararTodo&&window.pararTodo();}catch(e){}};ctl.querySelector('#r16s').onclick=()=>{skip=true;};
  A.sfx('turno',.5);let first=true;
  for(const p of sc.pasos){if(stop||id!==corriendo)break;skip=false;const [w,tr,ck,ges,m]=p;colocar(sc,w,ck);camara(w==='adrian'&&ck!=='host'&&ck!=='plato'?ck:ck,first);first=false;habla=w;
   const pj=D.PJ[w];lt.style.display='block';lt.querySelector('.n').innerHTML=pj[0]+'<small>'+pj[1]+'</small>';lt.querySelector('.t').textContent=tr.join(' ');
   const z=D.ZONAS.find(z=>z[3]===m);medio(m,ck,z?z[0]:(m&&/esp_/.test(m)?'Especial '+(D.ESP[sc.esp]||{}).nombre:'Rueda la letra'),!!m&&w!=='adrian');
   if(m&&w==='adrian'&&m.startsWith('v:'))rep.classList.remove('v');
   await decir(w,tr);}
  habla=null;lt.remove();hdr.remove();ctl.remove();sueltaMedios();
  if(!stop&&id===corriendo){A.sfx('aplausos',.5);if(!auto||autoN>=15)await creditos(auto);}
  if(id!==corriendo)return;ocultaActores();apaga();enEscena=false;if(espVista!==ESP)aplicaEsp(ESP);
  if(stop){auto=false;return seccion(sec,esp);}
  const nx=n%D.TOTAL+1;if(auto){return play(sec,nx,esp);}
  fin(sec,n,esp);}
 function fin(sec,n,esp){const nx=n%D.TOTAL+1;A.clearUI();pagina(D.EMO[sec]+' '+D.NOM[sec]+' · Escena '+fmt(n),col=>{
   col.append(A.mbtn('▶','Siguiente: Escena '+fmt(nx),D.escena(sec,nx,esp).titulo.replace(/^Escena \d+ · /,''),()=>play(sec,nx,esp),'r16-sig',1),
    A.mbtn('🔁','Repetir','Escena '+fmt(n),()=>play(sec,n,esp),'r16-rep'),A.mbtn('▶▶','Ver todas seguidas','Desde la Escena '+fmt(nx),()=>{auto=true;play(sec,nx,esp);},'r16-todas'),
    A.mbtn('🎞️','Créditos','Showtime TV · nombres inventados',async()=>{menuEl.classList.add('hidden');await creditos(false);fin(sec,n,esp);},'r16-cred'),A.mbtn('📋','Lista de escenas','',()=>seccion(sec,esp),'r16-lista'));});}
 /* ---- páginas del menú ---- */
 function pagina(tit,f){A.clearUI();apaga();menuEl.classList.remove('hidden');menuEl.style.background='transparent';
  menuEl.innerHTML=`<div class="mbox r16page"><div class="logo"><img src="${lgURL()}" alt="Rueda la letra"></div><div class="col" id="mcol"></div></div>`;const col=menuEl.querySelector('#mcol');col.appendChild(H('h2','',tit));f(col);
  const b=H('button','tbtn back','← Volver');b.id='r16back';b.onclick=()=>tit.startsWith('🎬 Detrás')?A.menu('inicio'):hub();col.appendChild(b);}
 const inv=' <span class="inv16">🆕 INVENTADO</span>';
 function hub(){pagina('🎬 Detrás de las cámaras',col=>{
   col.appendChild(H('div','box','Escenas completas con voz en el plató del juego (o en el plató real), con imágenes y vídeos en las pantallas. Personajes inventados.'+inv));
   for(const s of D.SECS)col.appendChild(A.mbtn(D.EMO[s],D.NOM[s],fmt(D.TOTAL)+' escenas · lista, ir a un número y ver todas seguidas',()=>seccion(s),'r16-'+s));
   col.appendChild(A.mbtn('📺','Plató real de Telecinco','Réplica en 3D del plató de verdad, a partir de las fotos',()=>verReal(),'r16-real',1));
   col.appendChild(A.mbtn('🏢','Estudio de TV','Paseo por el edificio: recepción, maquillaje, control y los platós'+'',()=>{location.href='estudio/index.html?sala=plato_ruedalaletra&show=ruedalaletra';},'r16-estudio'));
   const row=H('div','row','🎉 Edición: ');for(const e of EDICIONES){const b=H('button','tbtn'+(ESP===e[0]?' sel':''),(e[2]||'📺')+' '+e[1]);b.onclick=()=>{ESP=e[0];put('esp',ESP);aplicaEsp(ESP);hub();};row.appendChild(b);}col.appendChild(row);
   const row2=H('div','row','📡 Emisión de TV real: ');for(const [v,t] of[['1','Sí'],['0','No']]){const b=H('button','tbtn'+(get('emision','1')===v?' sel':''),t);b.onclick=()=>{put('emision',v);hub();};row2.appendChild(b);}col.appendChild(row2);});}
 function seccion(sec,esp){esp=esp===undefined?(['making','entresijos','fuera'].includes(sec)&&ESP==='halloween'?'halloween':(ESP!=='normal'?ESP:null)):esp;if(esp==='normal')esp=null;
  const key='last_'+sec+(esp?'_'+esp:''),last=+get(key,0);const PG=40;let pg=Math.ceil((last||1)/PG);
  pagina(D.EMO[sec]+' '+D.NOM[sec]+(esp?' · '+D.ESP[esp].emoji+' '+D.ESP[esp].nombre:''),col=>{
   col.appendChild(H('div','box',`<div style="font:900 20px Arial;color:#ffd23a">🎬 ${fmt(D.TOTAL)} escenas</div>Escena 1 … Escena ${fmt(D.TOTAL)}: completas (inicio, nudo y final), con voz grabada, pantallas y reportaje.${inv}`));
   const vers=H('div','row','Versión: ');[[null,'📺 Normal'],['halloween','🎃 Halloween'],['navidad','🎄 Navidad']].forEach(([v,t])=>{const b=H('button','tbtn'+((esp||null)===v?' sel':''),t);b.onclick=()=>seccion(sec,v||'normal');vers.appendChild(b);});col.appendChild(vers);
   const pl=H('div','row','Plató: ');[['juego','🎮 Del juego'],['real','📺 Real']].forEach(([v,t])=>{const b=H('button','tbtn'+(STG===v?' sel':''),t);b.onclick=()=>{STG=v;put('stage',v);seccion(sec,esp||'normal');};pl.appendChild(b);});col.appendChild(pl);
   const row=H('div','row','🔢 Ir a la escena: ');const inp=document.createElement('input');inp.type='number';inp.min=1;inp.max=D.TOTAL;inp.value=last||1;inp.id='r16num';
   const bv=H('button','tbtn sel','▶ Ver');bv.id='r16ver';bv.onclick=()=>{auto=false;play(sec,Math.max(1,Math.min(D.TOTAL,+inp.value||1)),esp);};const bl=H('button','tbtn','📄 Ir en la lista');bl.onclick=()=>{pg=Math.ceil((+inp.value||1)/PG);pinta();};row.append(inp,bv,bl);col.appendChild(row);
   col.appendChild(A.mbtn('▶▶','Ver todas seguidas','Desde la Escena '+fmt(last?Math.min(D.TOTAL,last):1)+' en adelante, sin parar (recuerda por dónde ibas)',()=>{auto=true;play(sec,last||1,esp);},'r16-seguidas',1));
   if(last)col.appendChild(A.mbtn('⏯','Última escena vista: '+fmt(last),D.escena(sec,last,esp).titulo.replace(/^Escena \d+ · /,''),()=>{auto=false;play(sec,last,esp);},'r16-ultima'));
   const nav=H('div','row'),lst=H('div','');lst.style.cssText='display:flex;flex-direction:column;gap:6px';col.append(nav,lst);
   function pinta(){pg=Math.max(1,Math.min(Math.ceil(D.TOTAL/PG),pg));nav.innerHTML='';lst.innerHTML='';const bt=(t,f)=>{const b=H('button','tbtn',t);b.onclick=f;return b;};
    nav.append(bt('⏮',()=>{pg=1;pinta();}),bt('◀',()=>{pg--;pinta();}),document.createTextNode(' '+fmt((pg-1)*PG+1)+'–'+fmt(Math.min(D.TOTAL,pg*PG))+' de '+fmt(D.TOTAL)+' '),bt('▶',()=>{pg++;pinta();}),bt('⏭',()=>{pg=1e9;pinta();}));
    for(let n=(pg-1)*PG+1;n<=Math.min(D.TOTAL,pg*PG);n++){const s=D.escena(sec,n,esp);lst.appendChild(A.mbtn(n===last?'👁':'🎬',s.titulo.replace(/^Escena (\d+)/,(m,x)=>'Escena '+fmt(x)),s.sub,()=>{auto=false;play(sec,n,esp);},null,n===last));}}
   pinta();});}
 /* ---- visor del plató real ---- */
 function verReal(){A.clearUI();menuEl.classList.add('hidden');STG='real';const R=realStage();window.__ESC16.S=R.S;enciende();enEscena=true;
  const keys=[['general','Vista general'],['plato','Pantalla grande'],['atriles','Atriles de la final'],['equipos','Mesas de los equipos'],['publico','Grada'],['host','Atril del presentador']];let i=0;camara('general',true);
  const p=H('div','','<div id="r16hdr">📺 Plató real de Rueda la letra (Telecinco) · réplica de las fotos de Iker</div>');
  const ctl=H('div','');ctl.id='r16ctl';ctl.style.cssText='top:auto;bottom:3vh;left:auto;right:12vw;justify-content:flex-end;flex-wrap:wrap;max-width:62vw';
  keys.forEach(([k,t])=>{const b=H('button','',t);b.onclick=()=>camara(k);ctl.appendChild(b);});
  const mk=H('button','','🎬 Making of aquí');mk.onclick=()=>{p.remove();ctl.remove();enEscena=false;play('making',+get('last_making',0)+1||1,null);};ctl.appendChild(mk);
  const x=H('button','','✕ Salir');x.onclick=()=>{clearInterval(iv);p.remove();ctl.remove();enEscena=false;STG=get('stage','juego');apaga();hub();};ctl.appendChild(x);
  document.body.append(p,ctl);const iv=setInterval(()=>{if(!ctl.isConnected){clearInterval(iv);return;}i++;},9000);}

 /* ---- logo del programa (7 logos de Iker, animados en 3D; por defecto el original nº5) ---- */
 let LGID=+get('logo',5)||5;const lgInfo=()=>LOGOS.find(x=>x.id===LGID)||LOGOS[4];
 function lgURL(){const L=lgInfo();return 'img/r16/logos/'+(L.f||'logo'+L.id+'.png');}
 window.__LG16URL=lgURL;let cabLg=null,titLg=null;
 const CABN=[['telecinco','Cabecera Telecinco 🆕'],['original','Cabecera original de Rueda la letra 🆕'],['bumper','Cortinilla (bumper) 🆕'],['programa','Cabecera del programa'],['hedicho','¡He dicho!'],['cantando','Cantando espero'],['condos','Con dos palabras'],['ocultas','Palabras ocultas'],['locas','Letras locas'],['medias','Palabra a medias'],['rueda','La rueda (final)']];
 const cabKey=(n,e)=>'logo_cab_'+n+'_'+(e||'normal');const logoCab=(n,e)=>{if(n==='programa')return LGID;const d=n==='telecinco'?1:5;return +get(cabKey(n,e),d)||d;};
 let cab3=null,cab3k='';window.__LG16CAB=lt=>{if(window.__CABFREEZE)return window.__CABFREEZE;const n=window.__CABN||'programa',id=n==='programa'&&window.__PROGRAM192?.active?window.__PROGRAM192.logoId:logoCab(n,espVista);if(n==='programa'){const k='programa192:'+id;if(cab3k!==k){cab3=crearPrograma192(id,A.programaLogo&&A.programaLogo());cab3k=k;}if(lt<.25&&cab3.t>.5)cab3.reset();return cab3;}if(PRUEBAS191[n]){const k='prueba191:'+n;if(cab3k!==k){cab3=crearPruebaAudio192(n);cab3k=k;}if(lt<.25&&cab3.t>.5)cab3.reset();return cab3;}if(n==='telecinco'||n==='original'||n==='bumper'){const k=n+id;if(cab3k!==k){cab3=crearCabecera3D(n,id);cab3k=k;}if(lt<.25&&cab3.t>.5)cab3.reset();return cab3;}if(!cabLg||cabLg.info.id!==id)cabLg=crearLogo3D(id);if(lt<.25)cabLg.reset();return cabLg;};
 function logosCab(){pagina('🎬 Logo de cada cabecera',col=>{col.appendChild(H('div','box','La cabecera del programa sigue siempre el logo general elegido (1–8), también en las ediciones especiales. Las cabeceras de las pruebas conservan sus títulos aprobados.'));
   for(const [e,en,em] of EDICIONES){col.appendChild(H('h3','',(em||'📺')+' Edición '+en));
    for(const [n,t] of CABN){const b=A.mbtn('🌀',t,'Logo '+logoCab(n,e)+(logoCab(n,e)===5?' · original':''),()=>{if(n==='programa'){logos();return;}const v=logoCab(n,e)%8+1;put(cabKey(n,e),v);b.querySelector('small').textContent='Logo '+v+(v===5?' · original':'');},'r16-lc-'+n+'-'+e);
     const pv=H('button','tbtn','▶');pv.title='Ver la cabecera';pv.onclick=async ev=>{ev.stopPropagation();const prev=espVista;if(e!==espVista)aplicaEsp(e);menuEl.classList.add('hidden');try{await A.cabecera(n);}catch(x){}if(espVista!==prev)aplicaEsp(prev);A.setCab(false);logosCab();};const row=H('div','r16lcrow');row.style.cssText='display:flex;gap:6px;align-items:center';b.style.flex='1';row.append(b,pv);col.appendChild(row);}}});}
 window.__LG16TIT=()=>{if(!titLg||titLg.info.id!==LGID)titLg=crearLogo3D(LGID);return titLg;};
 function logos(){pagina('🌀 Logo del programa',col=>{col.appendChild(H('div','box','Elige el logo que sale en la cabecera, el menú y la autopromo. Animado en 3D.'));
   col.appendChild(A.mbtn('🎬','Logo de cada cabecera','Normal y ediciones especiales, uno por cabecera',()=>logosCab(),'r16-logoscab',1));for(const L of LOGOS)col.appendChild(A.mbtn(L.id===LGID?'✅':'🌀','Logo '+L.id+(L.id===5?' · original':''),L.n,()=>verLogo(L.id),'r16-logo'+L.id,L.id===LGID));});}
 function verLogo(id){enLogoPrev=true;document.body.classList.add('lgprev');A.clearUI();menuEl.classList.add('hidden');const lg=crearLogo3D(id);window.__ESC={S:lg.S,C:lg.C,update:(dt,a)=>lg.update(dt,a)};A.setCab('escena');
  const ctl=H('div','');ctl.id='r16ctl';ctl.style.cssText='top:auto;bottom:4vh;left:50%;transform:translateX(-50%)';
  const b=(t,f)=>{const x=H('button','',t);x.onclick=f;ctl.appendChild(x);};const fin=()=>{enLogoPrev=false;document.body.classList.remove('lgprev');ctl.remove();A.setCab(false);window.__ESC=null;logos();};
  b('🔁 Otra vez',()=>lg.reset());b('✅ Usar este logo',()=>{LGID=id;put('logo',id);try{A.relogo&&A.relogo();}catch(e){}fin();});b('← Volver',fin);document.body.appendChild(ctl);}

 /* logo animado en las pantallas del plató y en la autopromo (las esferas giran siempre) */
 let lgFr=0,setLg=null,setRT=null,promoRT=null,promoT=0,swapped=false;const promoCv=document.createElement('canvas');promoCv.width=384;promoCv.height=216;promoCv.className='lg16cv';
 const promoPx=new Uint8Array(384*216*4);
 function swapSet(){if(swapped||!A.SET)return;swapped=true;const SL=[];A.SET.S.traverse(o=>{if(o.material&&o.material.map&&o.material.map.image&&o.material.map.image.tagName==='CANVAS'&&o.material.map.image.width===512&&o.material.map.image.height===512&&o.geometry&&o.geometry.parameters&&o.geometry.parameters.width&&Math.abs(o.geometry.parameters.width-o.geometry.parameters.height)<.01)SL.push(o);});
  window.__LG16SL=SL.length;for(const o of SL){o.material=o.material.clone();o.material.map=setRT.texture;o.scale.x*=16/9;}SLm=SL;}let SLm=[],vt=null,vtOn=null;
 /* 1.9: vídeo en la pantalla LED del plató (La historia · Original) */
 function vidPantalla(){const v=window.__VID19||null;if(v===vtOn)return;vtOn=v;if(vt){vt.dispose();vt=null;}if(v){vt=new THREE.VideoTexture(v);vt.colorSpace=THREE.SRGBColorSpace;}for(const o of SLm){const large=!!(v&&window.__LIB193);if(large&&!o.userData.p193scale){o.userData.p193scale=o.scale.clone();o.scale.multiplyScalar(3.6);}else if(!large&&o.userData.p193scale){o.scale.copy(o.userData.p193scale);delete o.userData.p193scale;}o.material.map=v?vt:setRT.texture;o.material.needsUpdate=true;}}
 window.__LG16SET=(dt,R,cab)=>{try{const lgid=LGID;if(!setLg||setLg.info.id!==lgid){setLg=crearLogo3D(lgid);}setLg.update(dt,16/9);
  const vis=!cab||cab==='escena';if(!setRT){setRT=new THREE.WebGLRenderTarget(512,288);setRT.texture.colorSpace=THREE.SRGBColorSpace;}
  lgFr++;if(!swapped&&window.__LIB193)swapSet();if(swapped)vidPantalla();if(vis&&!enLogoPrev&&!window.__VID19&&(lgFr%3===0||!swapped)){swapSet();const pr=R.getRenderTarget();R.setRenderTarget(setRT);R.render(setLg.S,setLg.C);R.setRenderTarget(pr);}
  promoT+=dt;const pe=document.querySelector('#emi16 .pr');if(!window.__LIB193&&pe&&pe.dataset.lg==='1'&&!pe.classList.contains('out')&&promoT>.5){promoT=0;if(!promoRT){promoRT=new THREE.WebGLRenderTarget(384,216);promoRT.texture.colorSpace=THREE.SRGBColorSpace;}
   const pr=R.getRenderTarget();R.setRenderTarget(promoRT);R.render(setLg.S,setLg.C);R.readRenderTargetPixels(promoRT,0,0,384,216,promoPx);R.setRenderTarget(pr);
   const g=promoCv.getContext('2d'),im=g.createImageData(384,216);for(let y=0;y<216;y++)im.data.set(promoPx.subarray((215-y)*1536,(216-y)*1536),y*1536);g.putImageData(im,0,0);}}catch(e){window.__LG16ERR=String(e&&e.stack||e);}};
 let enLogoPrev=false;
 STG=get('stage','juego');
 const API={get logoId(){return LGID;},programaInfo(){return programaInfo192(LGID);},setLogo(id){LGID=id;put('logo',id);try{A.relogo&&A.relogo();}catch(e){}},promoLogo(){const L=PROMOS.length;ep=ep+(L-ep%L)%L;put('ep',ep);pk=-1;},cabShot(n,t){if(n==='programa'&&window.__PROGRAM192)window.__PROGRAM192.active=false;A.clearUI();if(PRUEBAS191[n]?.inventada){document.getElementById('ui').appendChild(H('div','cab191-inv','🆕 INVENTADO'));}A.tvShow&&A.tvShow(false);menuEl.classList.add('hidden');window.__CABN=n;window.__CABFREEZE=null;const o=window.__LG16CAB(0);o.reset();const a=innerWidth/innerHeight;for(let x=0;x<t;x+=1/30)o.update(1/30,a);window.__CABFREEZE={update(){},render:R=>o.render?o.render(R):R.render(o.S,o.C)};A.setCab(true);},cabFin(){window.__CABFREEZE=null;A.setCab(false);},hub,logos,logosCab,verLogo,seccion,play,verReal,aplicaEsp,creditos,get esp(){return ESP;},set auto(v){auto=!!v;},
  botones(){return [A.mbtn('🎬','Detrás de las cámaras'+inv,'Making of, Entresijos, Entrenamientos, Fuera de cámaras, Tomas falsas, plató real y estudio',()=>hub(),'m-r16',1),A.mbtn('🌀','Logo del programa','Elige entre los 8 logos animados en 3D',()=>logos(),'m-r16logo')];},
  boot(){aplicaEsp(ESP);const h=(location.hash.match(/r16=([a-z]+)/)||[])[1];if(h)setTimeout(()=>h==='hub'?hub():h==='real'?verReal():seccion(h),600);}};
 window.RLL16=API;return API;}
