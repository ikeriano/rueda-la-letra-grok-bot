// Rueda la Letra 2.0b · cabeceras de prueba recreadas plano a plano de las reales (programa 08/10/2026 y Maratón):
// 3D ligero (Phong brillante, instancing, sin sombras) para que vaya fluido en un Redmi A2.
import * as THREE from './three.module.min.js';
const TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,eOut=t=>1-Math.pow(1-t,3),eIn=t=>t*t*t;
const seg=(t,a,b)=>cl((t-a)/(b-a));
function cvs(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;}
function tex(c){const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
function grad(stops,radial){return tex(cvs(512,512,(g,w,h)=>{const G=radial?g.createRadialGradient(w*.5,h*.45,0,w*.5,h*.5,w*.75):g.createLinearGradient(0,0,0,h);stops.forEach(([o,c])=>G.addColorStop(o,c));g.fillStyle=G;g.fillRect(0,0,w,h);}));}
// texto blanco «3D»: relleno blanco con degradado, borde y sombra de extrusión azul
function textoTex(lineas,{w=1024,h=512,fill=['#ffffff','#dfe9ff'],stroke='#0a2a8a',ext='#123a9a',font='900 {s}px "Arial Black",Arial',tam=null}={}){
 return tex(cvs(w,h,(g)=>{g.textAlign='center';g.textBaseline='middle';const n=lineas.length;lineas.forEach((L,i)=>{const s=(tam&&tam[i])||h/(n+.6);g.font=font.replace('{s}',s);const y=h/2+(i-(n-1)/2)*h/(n+.25)*(tam?1:1);const x=w/2+(L.dx||0)*w;const t=L.t??L;
  for(let k=10;k>0;k--){g.fillStyle=ext;g.fillText(t,x+k*1.2,y+k*1.6);}g.lineWidth=s*.08;g.strokeStyle=stroke;g.strokeText(t,x,y);const G=g.createLinearGradient(0,y-s/2,0,y+s/2);G.addColorStop(0,fill[0]);G.addColorStop(1,fill[1]);g.fillStyle=G;g.fillText(t,x,y);});}));}
function merge(geos){const P=[],N=[];geos.forEach(g=>{g=g.index?g.toNonIndexed():g;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);});const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return G;}
function bocadilloGeo(){const b=new THREE.SphereGeometry(1,28,20);b.scale(1.35,1,.42);const c=new THREE.ConeGeometry(.28,.75,14);c.rotateZ(-2.5);c.translate(-.85,-.95,0);c.scale(1,1,.42);return merge([b,c]);}
function glossy(col,o={}){return new THREE.MeshPhongMaterial({color:col,shininess:o.sh??130,specular:o.sp??0xffffff,emissive:o.em??0x000000,transparent:!!o.op,opacity:o.op??1});}

const CFG={hedicho:{dur:4.25,aud:'cab_hedicho',cinta:'¡HE DICHO!'},cantando:{dur:5.0,aud:'cab_cantando',cinta:'CANTANDO ESPERO'},condos:{dur:5.1,aud:'cab_condos',cinta:'CON DOS PALABRAS'},ocultas:{dur:4.2,aud:'cab_ocultas',cinta:'PALABRAS OCULTAS'},
 locas:{dur:4.6,aud:'pleno',cinta:'LETRAS LOCAS',inv:true},medias:{dur:4.6,aud:'pleno',cinta:'PALABRA A MEDIAS',inv:true}};
export function tieneCab20(n){return !!CFG[n]||n==='rueda';}

function escena(n){
 const S=new THREE.Scene();const cam=new THREE.PerspectiveCamera(50,16/9,.1,200);cam.position.set(0,0,8);
 S.add(new THREE.HemisphereLight(0xffffff,0x4060c0,1.2));const d1=new THREE.DirectionalLight(0xffffff,2.2);d1.position.set(-3,5,6);S.add(d1);const d2=new THREE.DirectionalLight(0xaad8ff,1.1);d2.position.set(4,-2,5);S.add(d2);
 const fondo=new THREE.Mesh(new THREE.PlaneGeometry(160,90),new THREE.MeshBasicMaterial({map:null,depthWrite:false}));fondo.position.z=-60;S.add(fondo);
 const up=[];const U=f=>up.push(f);
 // estela blanca de transición (swoosh) delante de cámara
 const swT=tex(cvs(1024,256,(g,w,h)=>{const G=g.createLinearGradient(0,0,w,0);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.35,'rgba(255,255,255,.9)');G.addColorStop(.6,'#fff');G.addColorStop(1,'#fff');g.fillStyle=G;g.beginPath();g.moveTo(0,h*.7);g.quadraticCurveTo(w*.5,h*.05,w,h*.15);g.lineTo(w,h);g.lineTo(0,h);g.fill();}));
 const sw=new THREE.Mesh(new THREE.PlaneGeometry(14,5),new THREE.MeshBasicMaterial({map:swT,transparent:true,depthTest:false}));sw.renderOrder=99;sw.visible=false;cam.add(sw);sw.position.z=-3;S.add(cam);
 const swoosh=(t,a)=>{const k=seg(t,a,a+.38);sw.visible=k>0;sw.position.x=12-k*14;sw.rotation.z=.35-k*.2;sw.scale.y=1+k*2.5;};

 // burbujas brillantes que vuelan hacia cámara (instanced)
 function burbujas(N,cols,{geo,spd=14,spread=9,trans=0}={}){const g=geo||new THREE.SphereGeometry(1,16,12);const m=glossy(0xffffff,{op:trans||0});const I=new THREE.InstancedMesh(g,m,N);const c=new THREE.Color();const D=[];
  for(let i=0;i<N;i++){c.set(cols[i%cols.length]);I.setColorAt(i,c);D.push({x:(Math.random()*2-1)*spread*1.6,y:(Math.random()*2-1)*spread,z:-32+Math.random()*40,s:.35+Math.random()*.6,r:new THREE.Euler(Math.random()*6,Math.random()*6,0),vr:(Math.random()-.5)*3,v:spd*(.6+Math.random()*.8),sq:.78+Math.random()*.3});}
  S.add(I);const o=new THREE.Object3D();let dens=1;const api={I,set dens(v){dens=v;},upd(t,dt){D.forEach((d,i)=>{d.z+=d.v*dt;if(d.z>8){d.z=-32;}d.r.x+=d.vr*dt;d.r.y+=d.vr*.7*dt;o.position.set(d.x,d.y,d.z);o.rotation.copy(d.r);const vis=i<N*dens?1:0;o.scale.set(d.s*1.2*vis,d.s*d.sq*vis,d.s*.85*vis);o.updateMatrix();I.setMatrixAt(i,o.matrix);});I.instanceMatrix.needsUpdate=true;}};return api;}

 const H={S,cam,fondo,dur:CFG[n].dur,up,swoosh};
 if(n==='hedicho'){fondo.material.map=grad([[0,'#1f6cff'],[.55,'#2a8cff'],[1,'#3fc8ff']]);
  const geoB=merge([(()=>{const b=new THREE.SphereGeometry(1,14,10);b.scale(1.3,1,.5);return b;})(),(()=>{const c=new THREE.ConeGeometry(.25,.6,8);c.rotateZ(-2.5);c.translate(-.8,-.85,0);return c;})()]);
  const B1=burbujas(95,['#ff5fb4','#ff8fd0','#e2309c','#ffffff','#8fd8ff','#ff5fb4'],{geo:geoB,spd:16});
  const B2=burbujas(40,['#ff9ad6','#7fcfff','#ffffff','#ff4fa8'],{spd:11});
  // bocadillo héroe azul brillante con «¡He DICHO!»
  const hero=new THREE.Group();const bm=glossy('#4b9dff',{sh:160,em:0x0a1a50});const bub=new THREE.Mesh(bocadilloGeo(),bm);hero.add(bub);
  const tx=textoTex([{t:'¡He',dx:-.07},{t:'DICHO!'}],{tam:[190,220]});for(let k=0;k<5;k++){const p=new THREE.Mesh(new THREE.PlaneGeometry(2.5,1.25),new THREE.MeshBasicMaterial({map:tx,transparent:true,color:k?new THREE.Color('#2a5ad0').multiplyScalar(1-k*.1):0xffffff,depthWrite:false}));p.position.set(.02*k,-.02*k,.44-.02*k);p.renderOrder=10-k;hero.add(p);}
  hero.children.slice(1).forEach(p=>p.visible=false);S.add(hero);
  H.upd=(t,dt)=>{B1.dens=cl(.35+seg(t,.1,.8)*.65);B1.upd(t,dt);B2.upd(t,dt);
   // entra girando desde arriba-derecha (1.9–2.7 s), texto a los 2.7 s, deriva suave, y a los 3.9 s cámara se lanza contra el texto
   const e=eOut(seg(t,1.1,1.85));hero.position.set(3.6*(1-e)-.1,2.8*(1-e)+.05,3*e-5*(1-e));hero.rotation.set(.5*(1-e)+Math.sin(t*1.3)*.04,-1.9*(1-e)+Math.sin(t*.9)*.08,.3*(1-e));hero.visible=t>1.05;hero.scale.setScalar(1.3);
   hero.children.slice(1).forEach(p=>p.visible=t>1.95);const z=eIn(seg(t,3.35,3.95));cam.position.set(z*.5,-z*.3,8-z*4.6);cam.rotation.z=-z*.35;swoosh(t,3.75);};}
 if(n==='ocultas'){fondo.material.map=grad([[0,'#2f7cff'],[.6,'#55b4ff'],[1,'#9fe2ff']]);
  const B=burbujas(45,['#bfe8ff','#ffffff','#7fc8ff'],{spd:7,trans:.75});
  const shG=new THREE.BoxGeometry(2.2,.16,.95);const shM=glossy('#38e05a',{sh:90,em:0x0a4a10,op:.88});const N=26;const SH=new THREE.InstancedMesh(shG,shM,N);S.add(SH);const o=new THREE.Object3D();
  const tx=textoTex(['PALABRAS','OCULTAS'],{ext:'#0e3a7a',stroke:'#071e5a'});const tit=new THREE.Group();for(let k=0;k<5;k++){const p=new THREE.Mesh(new THREE.PlaneGeometry(7.4,3.7),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,color:k?0x24508f:0xffffff}));p.position.set(.025*k,-.02*k,-.02*k);p.renderOrder=10-k;tit.add(p);}S.add(tit);
  const tiles=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.15,.12,.7),shM);m.position.set(-3.4+i*1.7,-2.1,.3);m.scale.set(1.45,1.4,1.3);tit.add(m);tiles.push(m);}
  H.upd=(t,dt)=>{B.upd(t,dt);for(let i=0;i<N;i++){const a=i/N;const k=seg(t,.05+a*.3,1.4+a*.5);const f=1-ease(k);// bandada de cristales verdes en flecha que cruza y se deposita como fichas
    o.position.set(-6+t*5.2-(i%5)*.35+f*2,1.2-(i%7)*.15+Math.sin(t*2+i)*.2,-4+(i%4)*.6);o.rotation.set(.3+i,t*2+i*.4,.2);o.scale.setScalar(t<1.6?1:Math.max(0,1-(t-1.6)*3));o.updateMatrix();SH.setMatrixAt(i,o.matrix);}SH.instanceMatrix.needsUpdate=true;
   const e=eOut(seg(t,1.3,1.9));tit.visible=t>1.25;tit.scale.setScalar(.6+.4*e);tit.rotation.set((1-e)*-1.2,(1-e)*.8,0);tiles.forEach((m,i)=>{m.position.y=-2.1-(1-eOut(seg(t,1.5+i*.08,1.9+i*.08)))*3;});
   const z=eIn(seg(t,3.35,3.95));cam.position.set(z*.9,-z*.7,8-z*7.2);swoosh(t,3.75);};}
 if(n==='condos'){
  // v2.9 · Cabecera/cortinilla fiel de «CON DOS PALABRAS» (recreada del vídeo real de Telecinco)
  // Fondo degradado radial cian-azul marino con destellos magenta/fucsia a los lados y aros concéntricos
  const bgT=tex(cvs(1024,512,(g,w,h)=>{
   const G=g.createRadialGradient(w*.48,h*.5,20,w*.5,h*.5,w*.68);
   G.addColorStop(0,'#2eb8ff');G.addColorStop(.32,'#0d74ff');G.addColorStop(.68,'#063cd6');G.addColorStop(1,'#041a8e');
   g.fillStyle=G;g.fillRect(0,0,w,h);
   // Destello luminoso rosa/magenta a la izquierda (como en el vídeo real)
   const GL=g.createRadialGradient(w*.03,h*.58,8,w*.08,h*.55,w*.34);
   GL.addColorStop(0,'rgba(255,220,255,.92)');GL.addColorStop(.32,'rgba(248,130,245,.62)');GL.addColorStop(.7,'rgba(160,90,255,.18)');GL.addColorStop(1,'rgba(160,90,255,0)');
   g.fillStyle=GL;g.fillRect(0,0,w,h);
   // Destello suave violeta/cian a la derecha
   const GR=g.createRadialGradient(w*.96,h*.42,10,w*.92,h*.45,w*.28);
   GR.addColorStop(0,'rgba(160,115,255,.42)');GR.addColorStop(.5,'rgba(70,150,255,.16)');GR.addColorStop(1,'rgba(40,90,255,0)');
   g.fillStyle=GR;g.fillRect(0,0,w,h);
   // Aros concéntricos sutiles estilo rosco
   g.strokeStyle='rgba(120,225,255,.16)';g.lineWidth=22;g.beginPath();g.arc(w*.5,h*.5,h*.42,0,TAU);g.stroke();
   g.strokeStyle='rgba(80,195,255,.10)';g.lineWidth=10;g.beginPath();g.arc(w*.5,h*.5,h*.62,0,TAU);g.stroke();
  }));
  fondo.material.map=bgT;fondo.material.needsUpdate=true;

  // Halo circular azul profundo y brillante detrás del título (frame_08 / frame_10)
  const haloBack=new THREE.Mesh(new THREE.CircleGeometry(3.5,64),new THREE.MeshBasicMaterial({
   map:tex(cvs(512,512,(g)=>{
    const G=g.createRadialGradient(256,256,70,256,256,250);
    G.addColorStop(0,'rgba(0,48,215,.72)');G.addColorStop(.58,'rgba(0,76,245,.58)');
    G.addColorStop(.76,'rgba(85,220,255,.45)');G.addColorStop(.86,'rgba(40,155,255,.18)');G.addColorStop(1,'rgba(10,60,220,0)');
    g.fillStyle=G;g.fillRect(0,0,512,512);
   })),transparent:true,depthWrite:false}));
  haloBack.position.set(0,0,-1.8);S.add(haloBack);

  // Esferas / burbujas 3D celestes brillantes semitranslúcidas
  const sphG=new THREE.SphereGeometry(1,22,16);
  const sphCols=['#24e2ff','#00b8ff','#38d8ff','#5ce8ff','#1496ff','#48c8ff'];
  const sphData=[];
  for(let i=0;i<24;i++){
   const mat=glossy(sphCols[i%sphCols.length],{sh:160,sp:0xe8ffff,em:0x083870,op:.86});
   const m=new THREE.Mesh(sphG,mat);
   const ang=i/24*TAU;const rad=2.4+Math.random()*3.6;
   const d={m,bx:Math.cos(ang)*rad*1.35,by:Math.sin(ang)*rad*.78,bz:-3.5+Math.random()*4.2,s:.16+Math.random()*.42,ph:Math.random()*TAU,sp:.6+Math.random()*.9};
   m.scale.setScalar(d.s);S.add(m);sphData.push(d);
  }

  // Cientos de letras blancas 3D con relieve azul celeste (atlas ligero de 27 letras A-Z, Ñ)
  const LSET='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
  const lTex=[];
  for(let i=0;i<LSET.length;i++){
   const ch=LSET[i];
   lTex.push(tex(cvs(64,64,(g)=>{
    g.textAlign='center';g.textBaseline='middle';g.font='900 44px "Arial Black",Impact,Arial';
    for(let k=6;k>0;k--){g.fillStyle=k>3?'#0848c8':'#2ca8ff';g.fillText(ch,32-k*1.2,34+k*.9);}
    g.lineWidth=2.5;g.strokeStyle='#072888';g.strokeText(ch,32,34);
    g.fillStyle='#ffffff';g.fillText(ch,32,34);
   })));
  }
  const LCOUNT=216,lPlane=new THREE.PlaneGeometry(.42,.42);
  const letters=[];
  for(let i=0;i<LCOUNT;i++){
   const mat=new THREE.MeshBasicMaterial({map:lTex[i%lTex.length],transparent:true,side:THREE.DoubleSide,depthWrite:false});
   const m=new THREE.Mesh(lPlane,mat);S.add(m);
   const th=Math.random()*TAU,ph=Math.acos(2*Math.random()-1),rr=.35+Math.random()*1.55;
   const outAng=Math.random()*TAU,outR=2.7+Math.random()*3.4;
   letters.push({m,side:i%2?1:-1,th,ph,rr,outAng,outR,outZ:-2.5+Math.random()*3.5,rx:Math.random()*TAU,ry:Math.random()*TAU,vr:(Math.random()-.5)*4.5,sc:.55+Math.random()*.75});
  }

  // Anillo de energía cian/blanco del choque central (frame_04)
  const burstRing=new THREE.Mesh(new THREE.RingGeometry(.65,1.85,64),new THREE.MeshBasicMaterial({
   map:tex(cvs(256,256,(g)=>{
    const G=g.createRadialGradient(128,128,28,128,128,126);
    G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.35,'rgba(215,252,255,.95)');
    G.addColorStop(.6,'rgba(95,225,255,.85)');G.addColorStop(1,'rgba(40,140,255,0)');
    g.fillStyle=G;g.fillRect(0,0,256,256);
   })),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  burstRing.position.z=.2;S.add(burstRing);
  const burstCore=new THREE.Mesh(new THREE.CircleGeometry(1.7,48),new THREE.MeshBasicMaterial({
   map:grad([[0,'rgba(255,255,255,1)'],[.45,'rgba(165,245,255,.85)'],[1,'rgba(40,150,255,0)']],true),
   transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  burstCore.position.z=.25;S.add(burstCore);

  // Título 3D fiel: «CON» pequeño arriba-izquierda + «DOS» enorme + «PALABRAS» enorme (con D y P más altas)
  function drawTitleLayer(isFace){
   return tex(cvs(1024,512,(g)=>{
    g.textBaseline='alphabetic';
    const drawWord=(txt,x,y,bigS,smS)=>{
     let cx=x;
     for(let i=0;i<txt.length;i++){
      const ch=txt[i];const sz=i===0?bigS:smS;
      g.font='900 '+sz+'px "Arial Black",Impact,"Roboto Condensed",Arial';
      if(isFace){
       g.lineWidth=Math.max(4,sz*.045);g.strokeStyle='#0a3099';g.strokeText(ch,cx,y);
       const gr=g.createLinearGradient(0,y-sz,0,y);gr.addColorStop(0,'#ffffff');gr.addColorStop(.72,'#f2f8ff');gr.addColorStop(1,'#cfe6ff');
       g.fillStyle=gr;g.fillText(ch,cx,y);
      }else{
       g.lineWidth=Math.max(5,sz*.06);g.strokeStyle='#06268a';g.strokeText(ch,cx,y);
       const gr=g.createLinearGradient(0,y-sz,0,y);gr.addColorStop(0,'#3cc4ff');gr.addColorStop(.45,'#0d72e8');gr.addColorStop(1,'#0735a8');
       g.fillStyle=gr;g.fillText(ch,cx,y);
      }
      cx+=g.measureText(ch).width*.94;
     }
    };
    // Fila 1: CON (pequeño) + DOS (gigante)
    drawWord('CON',152,216,102,94);
    drawWord('DOS',395,222,226,184);
    // Fila 2: PALABRAS (gigante, P más alta)
    drawWord('PALABRAS',108,432,232,182);
   }));
  }
  const txExt=drawTitleLayer(false),txFace=drawTitleLayer(true);
  const tit=new THREE.Group();
  const LAYERS=14;
  for(let k=LAYERS;k>=0;k--){
   const isFace=k===0;
   const mat=new THREE.MeshBasicMaterial({map:isFace?txFace:txExt,transparent:true,depthWrite:false,color:isFace?0xffffff:(k>9?0x0c3fa8:0x2ea4ff)});
   const p=new THREE.Mesh(new THREE.PlaneGeometry(8.2,4.1),mat);
   p.position.set(-k*.032,-k*.010,-k*.038);
   p.renderOrder=30-k;
   tit.add(p);
  }
  S.add(tit);

  H.upd=(t,dt)=>{
   // Esferas celestes flotando suavemente
   for(const d of sphData){
    d.m.position.set(d.bx+Math.sin(t*d.sp+d.ph)*.35,d.by+Math.cos(t*d.sp*.8+d.ph)*.28,d.bz+Math.sin(t*.7+d.ph)*.3);
   }
   // Fases de las letras 3D: 0–1.45s dos remolinos -> 1.45–2.05s colisión central -> 2.05–5.1s explosión en anillo exterior
   const mergeK=ease(seg(t,1.25,1.98));
   const explodeK=eOut(seg(t,2.0,2.75));
   for(let i=0;i<LCOUNT;i++){
    const L=letters[i];
    const ang=L.th+t*(1.4+mergeK*2.2);
    // Posición en dos cúmulos esféricos (izq. y dcha.) que se juntan en el centro
    const cx=L.side*2.65*(1-mergeK);
    const rad=L.rr*(1-mergeK*.72);
    const sx=cx+rad*Math.sin(L.ph)*Math.cos(ang);
    const sy=rad*Math.cos(L.ph)+Math.sin(t*2+i)*.06;
    const sz=rad*Math.sin(L.ph)*Math.sin(ang);
    // Posición tras la explosión: anillo orbital exterior alrededor del título
    const oa=L.outAng+t*.28*(L.side);
    const ox=Math.cos(oa)*L.outR*1.42;
    const oy=Math.sin(oa)*L.outR*.86;
    const oz=L.outZ;
    L.m.position.set(sx*(1-explodeK)+ox*explodeK,sy*(1-explodeK)+oy*explodeK,sz*(1-explodeK)+oz*explodeK);
    L.m.rotation.set(L.rx+t*L.vr*.5,L.ry+t*L.vr,t*.6*L.side);
    const sc=L.sc*(1-explodeK*.28);
    L.m.scale.setScalar(sc);
   }
   // Choque central brillante (1.75–2.45s)
   const bIn=eOut(seg(t,1.72,2.05)),bOut=1-seg(t,2.08,2.55);
   const bVis=bIn*bOut;
   burstRing.visible=burstCore.visible=bVis>.01;
   burstRing.scale.setScalar(.35+bIn*1.65+(1-bOut)*1.2);
   burstRing.material.opacity=bVis;
   burstRing.rotation.z=t*2.4;
   burstCore.scale.setScalar(.4+bIn*1.3);
   burstCore.material.opacity=bVis*.95;

   // Halo circular detrás del título
   const hIn=eOut(seg(t,2.05,2.55));
   haloBack.visible=hIn>.01;
   haloBack.scale.setScalar(.55+.62*hIn);
   haloBack.material.opacity=hIn;

   // Pop elástico del título 3D «CON DOS PALABRAS» en perspectiva inclinada
   const pK=seg(t,2.08,2.62);
   const pop=pK<=0?0:(pK>=1?1:1+Math.pow(2,-10*pK)*Math.sin((pK*10-.75)*TAU/3));
   tit.visible=t>2.06;
   const grow=1+seg(t,2.62,4.65)*.14;
   tit.scale.setScalar(Math.max(.001,pop*.94*grow));
   // Perspectiva inclinada real (izquierda más grande, afinándose hacia la derecha, suavizándose hacia el centro)
   const settle=ease(seg(t,2.3,4.2));
   tit.rotation.set(.04*(1-settle),-.34*(1-settle)-.10*settle,-.02*(1-settle));
   tit.position.set(.08*(1-settle),-.05,0);

   // Salida con cortinilla circular (iris-wipe) rápida en los últimos 0.45 s
   if(H.cv){
    const wK=eIn(seg(t,4.55,5.08));
    if(wK>0){const pct=Math.max(0,(1-wK)*82);H.cv.style.clipPath='circle('+pct.toFixed(1)+'% at 50% 50%)';}
    else if(H.cv.style.clipPath){H.cv.style.clipPath='';}
   }
  };}
 if(n==='cantando'){fondo.material.map=grad([[0,'#0a1aa0'],[.5,'#1e4cff'],[1,'#0a2a90']]);
  // 0–0.95 s: rayas diagonales rojo/azul/blanco a toda velocidad
  const rG=new THREE.PlaneGeometry(.55,26);const rays=[];const rc=['#ff2a5a','#2440ff','#ffffff','#c0103a','#0a1a8a'];for(let i=0;i<28;i++){const m=new THREE.Mesh(rG,new THREE.MeshBasicMaterial({color:rc[i%5]}));m.position.set(-14+i*1.05,0,-1-(i%3)*.3);m.rotation.z=.55;S.add(m);rays.push(m);}
  // ondas de sonido luminosas
  const ondas=[];for(let k=0;k<14;k++){const n2=160,arr=new Float32Array(n2*3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(arr,3));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:k%2?0x9fe8ff:0xffffff,transparent:true,opacity:.95,blending:THREE.AdditiveBlending}));S.add(l);ondas.push([l,arr,n2,k]);}
  const fan=new THREE.Group();for(let i=0;i<22;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.35,9),new THREE.MeshBasicMaterial({color:i%2?'#c0103a':'#0a1a6a'}));m.geometry.translate(0,4.5,0);m.rotation.z=-1.2+i*.11;fan.add(m);}fan.position.set(0,-7.5,-2);S.add(fan);
  const tx=textoTex([{t:'CANTANDO',dx:-.04},{t:'ESPERO',dx:.02}],{ext:'#1a1a6a',stroke:'#0a0a4a'});const tit=new THREE.Group();for(let k=0;k<5;k++){const p=new THREE.Mesh(new THREE.PlaneGeometry(7.6,3.8),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,color:k?0x2a2a8a:0xffffff}));p.position.set(.03*k,-.025*k,.2-.02*k);p.renderOrder=10-k;tit.add(p);}S.add(tit);
  H.upd=(t,dt)=>{const r=t<.95;rays.forEach((m,i)=>{m.visible=r;m.position.x=-14+i*1.05+((t*22)%1.05)-t*6;});
   ondas.forEach(([l,arr,n2,k])=>{l.visible=!r;for(let i=0;i<n2;i++){const x=-9+i/n2*18;arr[i*3]=x;arr[i*3+1]=.4+Math.sin(x*1.3+t*(3+k)+k)*Math.exp(-x*x/30)*(.5+(k%7)*.18)*(k<7?1:-1)+Math.sin(x*4+t*7+k)*.15;arr[i*3+2]=-1.5-k*.1;}l.geometry.attributes.position.needsUpdate=true;});
   fan.visible=!r;fan.rotation.z=Math.sin(t)*.05;const e=eOut(seg(t,1.55,2.1));tit.visible=t>1.5;tit.scale.setScalar(.5+.5*e);tit.rotation.x=(1-e)*1.2;
   const z=eIn(seg(t,4.25,4.85));cam.position.set(z*.5,-z*.45,8-z*7.3);swoosh(t,4.6);};}

 // 🆕 INVENTADO · Letras locas: bolas de letra brillantes dando tumbos que se ordenan en el título (mismo lenguaje que las cabeceras reales)
 if(n==='locas'||n==='medias'){const loc=n==='locas';fondo.material.map=grad(loc?[[0,'#ff3ab0'],[.5,'#8a2aff'],[1,'#2a6aff']]:[[0,'#18c8d0'],[.5,'#1a6aff'],[1,'#6a2ae0']]);
  const B=burbujas(50,loc?['#ffffff','#ffd0f0','#9fe8ff']:['#ffffff','#bff8ff','#d8c8ff'],{spd:12});
  const pal=loc?'LETRAS LOCAS':'PALABRA A MEDIAS';const bolas=[];const bg=new THREE.SphereGeometry(.42,22,16);
  [...pal].forEach((ch,i)=>{if(ch===' ')return;const tc=tex(cvs(128,128,(g)=>{g.fillStyle='#fff';g.font='900 86px "Arial Black",Arial';g.textAlign='center';g.textBaseline='middle';g.lineWidth=10;g.strokeStyle='#1a1a6a';g.strokeText(ch,64,70);g.fillText(ch,64,70);}));
   const m=new THREE.Mesh(bg,glossy(i%2?'#2ad06a':'#3a8cff',{sh:150}));const lab=new THREE.Mesh(new THREE.PlaneGeometry(.62,.62),new THREE.MeshBasicMaterial({map:tc,transparent:true,depthWrite:false}));lab.position.z=.43;m.add(lab);S.add(m);
   const row=loc?(i<6?0:1):(i<7?0:1),col=loc?(i<6?i:i-7):(i<7?i:i-8),nrow=loc?(row?5:6):(row?6:7);const hueco=!loc&&(ch==='A'&&i%3===0);
   bolas.push({m,lab,x:(col-(nrow-1)/2)*.95,y:row?-.6:.6,r:[Math.random()*6,Math.random()*6],sx:(Math.random()-.5)*10,sy:(Math.random()-.5)*6,hueco});});
  const inv=tex(cvs(512,96,(g)=>{g.fillStyle='#ffd400';g.beginPath();g.roundRect(4,8,504,80,40);g.fill();g.fillStyle='#3a1a00';g.font='bold 44px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('🆕 INVENTADO',256,50);}));
  const iv=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.42),new THREE.MeshBasicMaterial({map:inv,transparent:true,depthTest:false}));iv.position.set(0,-2.1,1);iv.renderOrder=50;S.add(iv);
  H.upd=(t,dt)=>{B.upd(t,dt);const k=ease(seg(t,1.2,2.4));bolas.forEach((b,i)=>{const w=1-k;// primero dan tumbos como locas, luego encajan en su sitio
    b.m.position.set(b.x*k+w*(b.sx+Math.sin(t*3+i)*1.5),b.y*k+w*(b.sy+Math.cos(t*2.6+i)*1.2),w*(-3+Math.sin(t+i)*2));b.m.rotation.set(w*(b.r[0]+t*4),w*(b.r[1]+t*3),0);
    if(b.hueco){b.lab.visible=t>2.9;b.m.material.color.set(t>2.9?'#ffb000':'#0a1a5a');}});
   iv.visible=t>2.4;const z=eIn(seg(t,3.95,4.5));cam.position.set(z*.4,-z*.3,8-z*7);swoosh(t,4.25);};}
 return H;}

// reproduce la cabecera: parte gráfica 3D a pantalla completa + vuelta al plató (cintas LED con el nombre, público aplaudiendo, grúa sobre la V)
export async function cab20(n,{P3D,cam,sfx,speed=1,onStage}={}){
 if(n==='rueda')return cabRueda({P3D,cam,sfx,speed,onStage});
 const C=CFG[n];if(!C)return;const H=escena(n);
 const cv=document.createElement('canvas');cv.className='cab20';cv.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:9000;background:#000';document.body.appendChild(cv);H.cv=cv;
 const R=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});R.setPixelRatio(Math.min(1.5,devicePixelRatio||1));R.setSize(innerWidth,innerHeight,false);R.outputColorSpace=THREE.SRGBColorSpace;H.cam.aspect=innerWidth/innerHeight;H.cam.updateProjectionMatrix();
 H.upd(0,0);R.render(H.S,H.cam);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));// compila shaders antes de arrancar música y reloj
 const au=sfx&&sfx('r20s/'+C.aud,1);const t0=performance.now();let last=t0;
 await new Promise(res=>{const f=now=>{const t=(now-t0)/1000*Math.min(speed,1.5),dt=Math.min(.05,(now-last)/1000);last=now;H.upd(t,dt);R.render(H.S,H.cam);if(t<H.dur)requestAnimationFrame(f);else res();};requestAnimationFrame(f);});
 onStage&&onStage('plato');
 // corte al plató: destello blanco que se desvanece sobre las cintas «¡HE DICHO!» y el público
 if(P3D){P3D.cinta(C.cinta);cam&&cam('publico',4);}
 cv.style.transition='opacity .45s';cv.style.background='#fff';R.setClearColor(0xffffff,1);R.clear();requestAnimationFrame(()=>cv.style.opacity='0');
 sfx&&sfx('aplausos',.55);const W=ms=>new Promise(r=>setTimeout(r,ms/Math.min(2,speed)));await W(500);cv.remove();R.dispose();
 await W(1900);cam&&cam('dron',4);await W(2300);}

async function cabRueda({P3D,cam,sfx,speed,onStage}){const W=ms=>new Promise(r=>setTimeout(r,ms/Math.min(2,speed)));
 // real (08/10/2026, 33:51–34:10): plató a oscuras con haces que barren (0–4 s), se encienden las columnas LED (4–6 s),
 // la pantalla gigante muestra «LA RUEDA» con la cámara bajando hacia los atriles (6–9 s), primeros planos de los finalistas con letras volando en el LED (9–15 s) y plano general (15–19 s)
 P3D&&P3D.luces&&P3D.luces('oscuro');P3D&&P3D.led('ola');cam&&cam('general',4);sfx&&sfx('r20s/cab_rueda',1);onStage&&onStage('rueda_oscuro');await W(2000);cam&&cam('dron',3);await W(2000);
 P3D&&P3D.luces&&P3D.luces('show',1.2);P3D&&P3D.led('larueda');cam&&cam('final',3);onStage&&onStage('rueda_larueda');await W(3200);
 P3D&&P3D.led('letras');onStage&&onStage('rueda_finalistas');cam&&cam('cu:'+(P3D?.__asp||'diego'),3);await W(2800);cam&&cam('cu:fran',3);await W(2800);
 cam&&cam('final',4);P3D&&P3D.led('larueda');P3D&&P3D.luces&&P3D.luces('show',1);await W(3000);P3D&&P3D.led('ola');}
