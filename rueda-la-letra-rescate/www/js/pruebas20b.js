// RLL 2.0b · Cabeceras de prueba reconstruidas PLANO A PLANO sobre la plantilla antigua (pruebas191: títulos trazados,
// bocadillos extruidos, fondos). Cada línea de tiempo sale de los fotogramas reales del Maratón (cabeceras/<prueba>_real.mp4,
// analizados a 4 fps). t = segundos desde que arranca la música de la cabecera (audio pruebas192/<n>, alineado por correlación).
import * as THREE from './three.module.min.js';
import {atlas,matFichas,fichas} from './rll16_logos.js';
import {PRUEBAS191,titleModel,bubbleShape,bg,sm} from './pruebas191.js';
// segundo en que la cabecera real corta al plató (el audio sigue sonando sobre el plató)
export const CORTE20B={hedicho:5.5,cantando:4.8,condos:5.25,ocultas:5.0,rueda:5.65,locas:5.0,medias:5.25};
const ease=(a,b,t)=>{const k=sm(a,b,t);return k*k;};
const pop=(a,d,t)=>{if(t<a)return 0;const k=Math.min(1,(t-a)/d);return 1+Math.sin(k*Math.PI)*.25*(1-k)-(1-k)*(1-k);};
export function crearCab20b(name){
 const kind=PRUEBAS191[name]?(name==='medias'?'condos':name):'hedicho';
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,16/9,.05,160);S.background=bg(kind==='locas'?'locas':kind);let T=0;
 S.add(new THREE.HemisphereLight('#ffffff','#1733aa',.8));const L=new THREE.DirectionalLight('#ffffff',1.9);L.position.set(-3,5,9);S.add(L);
 let seed=2020;const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647),o=new THREE.Object3D(),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),e=new THREE.Euler();
 const W={hedicho:9.6,cantando:9.6,condos:11,ocultas:11,rueda:8.4,locas:10.5}[kind]||10;
 const title=titleModel(name,W,.55,kind==='cantando'?'#2a5ad8':'#123a9a');S.add(title.G);
 const parts=title.parts.map((m,i)=>({m,rest:m.userData.rest.clone(),r:new THREE.Vector3(rnd()*6-3,rnd()*6-3,rnd()*6-3),from:new THREE.Vector3((rnd()-.5)*16,(rnd()-.5)*10,4+rnd()*8),d:i*.035}));
 const setParts=(t0,t1,from)=>parts.forEach((p,i)=>{const k=ease(t0+p.d,t1+p.d,T),f=from||p.from;p.m.position.lerpVectors(f,p.rest,1-(1-k)*(1-k));p.m.rotation.set(p.r.x*(1-k),p.r.y*(1-k),p.r.z*(1-k));p.m.visible=T>=t0+p.d-.01;});
 // destello/barrido final pegado a la cámara
 const gc=document.createElement('canvas');gc.width=256;gc.height=128;{const g=gc.getContext('2d');const G=g.createLinearGradient(0,0,256,128);G.addColorStop(0,'rgba(120,200,255,0)');G.addColorStop(.35,'rgba(170,225,255,.9)');G.addColorStop(.55,'#ffffff');G.addColorStop(1,'#ffffff');g.fillStyle=G;g.fillRect(0,0,256,128);}
 const glare=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gc),transparent:true,depthTest:false,depthWrite:false}));glare.renderOrder=999;S.add(glare);
 const flash=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,depthTest:false,depthWrite:false}));flash.renderOrder=998;S.add(flash);
 // esferas azules brillantes de fondo (Con dos / Ocultas / Rueda / Locas)
 const NS=40,sph=new THREE.InstancedMesh(new THREE.SphereGeometry(.3,14,10),new THREE.MeshPhongMaterial({color:kind==='ocultas'?'#38d8e8':'#3aa6ff',shininess:140,specular:0xffffff,transparent:true,opacity:.85}),NS),sd=[];
 for(let i=0;i<NS;i++)sd.push({x:(rnd()-.5)*30,y:(rnd()-.5)*16,z:-12+rnd()*10,s:.4+rnd()*1.6,a:rnd()*6.28});S.add(sph);sph.visible=['condos','ocultas','locas'].includes(kind);
 const P={};
 // ---------- HE DICHO ----------
 if(kind==='hedicho'){
  const N=150,geo=new THREE.ExtrudeGeometry(bubbleShape(),{depth:.5,bevelEnabled:true,bevelSize:.12,bevelThickness:.14,bevelSegments:2,curveSegments:8});
  const bm=new THREE.InstancedMesh(geo,new THREE.MeshPhongMaterial({shininess:160,specular:0xffffff}),N),bd=[];const BC=['#ff4fb4','#7fd0ff','#ffffff','#ff7ccc','#3f9cff','#ff2a9e'];
  for(let i=0;i<N;i++){bm.setColorAt(i,new THREE.Color(BC[i%6]));const a=rnd()*6.283;bd.push({dx:Math.cos(a),dy:Math.sin(a)*.62,r:.6+rnd()*1.3,z0:rnd()*46,v:.8+rnd()*.5,s:.28+rnd()*.34,rx:rnd()*6,ry:rnd()*6});}bm.frustumCulled=false;S.add(bm);P.bm=bm;P.bd=bd;
  const sh=bubbleShape(),hg=new THREE.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:true,bevelSize:.16,bevelThickness:.2,bevelSegments:3,curveSegments:20});hg.computeBoundingBox();const bb=hg.boundingBox,uv=hg.attributes.uv,pos=hg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)-bb.min.x)/(bb.max.x-bb.min.x),(pos.getY(i)-bb.min.y)/(bb.max.y-bb.min.y));
  const fc=document.createElement('canvas');fc.width=fc.height=256;const fx=fc.getContext('2d'),gr=fx.createLinearGradient(40,0,200,256);gr.addColorStop(0,'#8fd6ff');gr.addColorStop(.35,'#3f98f0');gr.addColorStop(1,'#1d58c4');fx.fillStyle=gr;fx.fillRect(0,0,256,256);fx.fillStyle='rgba(255,255,255,.35)';fx.beginPath();fx.ellipse(80,60,70,22,-.3,0,6.3);fx.fill();
  const ft=new THREE.CanvasTexture(fc);ft.colorSpace=THREE.SRGBColorSpace;
  P.hero=new THREE.Group();const face=new THREE.Mesh(hg,[new THREE.MeshPhongMaterial({map:ft,shininess:120,specular:0xffffff}),new THREE.MeshPhongMaterial({color:'#1f6ad8',shininess:160,specular:0xffffff})]);face.position.z=-.45;P.hero.add(face);S.add(P.hero);
  P.pink=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({color:'#ff5ab8',shininess:170,specular:0xffffff}));S.add(P.pink);
 }
 // ---------- CANTANDO ESPERO ----------
 if(kind==='cantando'){
  const N=56,bars=[];const bg2=new THREE.BoxGeometry(.62,7,.4);P.qx=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI/2);P.zA=new THREE.Vector3(0,0,1);
  for(let i=0;i<N;i++){const m=new THREE.Mesh(bg2,new THREE.MeshPhongMaterial({color:i%2?'#101a5c':'#c4103e',shininess:80}));const a=i/N*6.283+(i%2)*.02;m.userData={a,z:-(i%7)*6-rnd()*3,len:.8+rnd()*.5};S.add(m);bars.push(m);}P.bars=bars;
  const wm=new THREE.ShaderMaterial({uniforms:{time:{value:0},op:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float time,op;void main(){vec2 p=vec2((v.x-.5)*26.,(v.y-.5)*6.);vec3 s=vec3(0.);float al=0.;for(int i=0;i<10;i++){float k=float(i);float y=sin(p.x*.55+time*4.+k*.45)*.9*sin(p.x*.18+k)+sin(p.x*1.7-time*3.+k)*.18;float d=abs(p.y-y);float a=exp(-d*40.)*.6+exp(-d*5.)*.07;s+=mix(vec3(.35,.7,1.),vec3(1.),k/9.)*a;al+=a;}gl_FragColor=vec4(s*op,clamp(al,0.,.9)*op);}`});
  P.wave=new THREE.Mesh(new THREE.PlaneGeometry(26,6),wm);P.wave.position.set(0,-.2,-.5);S.add(P.wave);
 }
 // ---------- CON DOS PALABRAS / LETRAS LOCAS: dos nubes que se juntan, estallido con anillos ----------
 if(kind==='condos'||kind==='locas'){
  const N=kind==='condos'?320:160;let cm;
  if(kind==='condos'){P.cb=new THREE.InstancedMesh(new THREE.SphereGeometry(.06,6,5),new THREE.MeshBasicMaterial({color:'#ffffff'}),N);}
  else{cm=matFichas(atlas('900 48px Arial'),true);cm.uniforms.pop.value=99;P.cb=fichas(new THREE.PlaneGeometry(.34,.42),N,cm,(i,obj,c,t)=>{c.set(i%2?'#ff4fc8':'#ffffff');t.set(i%2?'#ffffff':'#c020b0');return {l:i%27};});}
  P.cbd=[];for(let i=0;i<N;i++)P.cbd.push({a:rnd()*6.28,r:.2+Math.pow(rnd(),.7)*1.6,e:(rnd()-.5)*1.6,v:.8+rnd()*.9,out:new THREE.Vector3((rnd()-.5)*30,(rnd()-.5)*18,rnd()*8)});S.add(P.cb);
  P.rings=new THREE.Group();for(let k=0;k<6;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,k%2?.012:.03,6,96),new THREE.MeshBasicMaterial({color:'#e8fbff',transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));r.userData.k=k;P.rings.add(r);}S.add(P.rings);
  const hc=document.createElement('canvas');hc.width=hc.height=256;const hx=hc.getContext('2d'),hg=hx.createRadialGradient(128,128,0,128,128,128);hg.addColorStop(0,'rgba(255,255,255,1)');hg.addColorStop(.25,'rgba(200,245,255,.6)');hg.addColorStop(1,'rgba(120,200,255,0)');hx.fillStyle=hg;hx.fillRect(0,0,256,256);
  P.core=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(hc),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));S.add(P.core);
  // halo de círculos concéntricos detrás del rótulo
  P.halo=new THREE.Group();for(let k=0;k<5;k++){const r=new THREE.Mesh(new THREE.RingGeometry(3+k*1.3,3.25+k*1.3,96),new THREE.MeshBasicMaterial({color:'#bfeaff',transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending}));P.halo.add(r);}P.halo.position.z=-2;S.add(P.halo);
 }
 // ---------- PALABRAS OCULTAS ----------
 if(kind==='ocultas'){
  const sh=new THREE.Shape();sh.moveTo(-.76,-.38);sh.lineTo(.76,-.38);sh.quadraticCurveTo(.88,-.38,.88,-.25);sh.lineTo(.88,.25);sh.quadraticCurveTo(.88,.38,.76,.38);sh.lineTo(-.76,.38);sh.quadraticCurveTo(-.88,.38,-.88,.25);sh.lineTo(-.88,-.25);sh.quadraticCurveTo(-.88,-.38,-.76,-.38);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:.2,bevelSize:.05,bevelThickness:.06,bevelSegments:2,curveSegments:5});P.board=new THREE.Group();P.tiles=[];
  for(let i=0;i<24;i++){const m=new THREE.Mesh(geo,[new THREE.MeshPhongMaterial({color:i%5===2?'#7dffb0':'#2fe08a',shininess:140,specular:0xffffff}),new THREE.MeshPhongMaterial({color:'#139a5a',shininess:100})]);m.position.set(((i%8)-3.5)*1.9,Math.floor(i/8)*-.85,0);m.userData={ph:rnd()*6.28,f:1.6+rnd()*2.4};P.board.add(m);P.tiles.push(m);}S.add(P.board);
  const NC=160;P.conf=new THREE.InstancedMesh(new THREE.PlaneGeometry(.09,.05),new THREE.MeshBasicMaterial({color:'#ffffff',side:THREE.DoubleSide}),NC);P.cd=[];for(let i=0;i<NC;i++)P.cd.push({x:(rnd()-.5)*26,y:rnd()*16,z:-8+rnd()*14,v:.6+rnd(),a:rnd()*6});S.add(P.conf);
 }
 // ---------- LA RUEDA ----------
 if(kind==='rueda'){
  const cm=matFichas(atlas('900 50px Arial'));cm.uniforms.pop.value=99;const geo=new THREE.CylinderGeometry(.42,.42,.3,18).rotateX(Math.PI/2);P.cd=[];
  P.coins=fichas(geo,60,cm,(i,obj,c,t)=>{c.set(i%3?'#1f8fc0':'#2ab0dc');t.set('#ffffff');P.cd.push({a:rnd()*6.283,r:3+rnd()*11,z:-8+rnd()*10,v:.7+rnd()*.6,s:.7+rnd()*1.1});return {l:i%27};});S.add(P.coins);
  P.vort=new THREE.Group();for(let k=0;k<4;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(2.2+k*.5,k?.02:.06,6,120,k%2?4.6:6.283),new THREE.MeshBasicMaterial({color:k?'#9fe6ff':'#ffffff',transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));r.rotation.z=k*1.3;P.vort.add(r);}P.vort.rotation.x=-1.25;S.add(P.vort);
  // 2.0 pre2 · pista de anillos como en la tele: aros turquesa luminosos + aro rojo, planos y en perspectiva, con las fichas de letras azules tumbadas en el aro exterior
  P.plat=new THREE.Group();const RG=[[2.3,2.42,'#bff4ff',1],[2.9,3.25,'#2fd2f0',.55],[3.5,3.75,'#e8284a',1],[4.1,4.3,'#ffffff',.9],[4.6,5.3,'#36c8ee',.45],[5.45,5.65,'#e8284a',1],[6.9,7.05,'#c8f6ff',.9],[7.6,8.3,'#2fb8e8',.35]];
  for(const [a,b,c,op] of RG){const m=new THREE.Mesh(new THREE.RingGeometry(a,b,128),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,side:THREE.DoubleSide,blending:c==='#e8284a'?THREE.NormalBlending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=c==='#e8284a'?.01:0;P.plat.add(m);}
  const glowC=document.createElement('canvas');glowC.width=glowC.height=128;{const g=glowC.getContext('2d'),G=g.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,'rgba(200,250,255,.9)');G.addColorStop(.35,'rgba(90,200,255,.45)');G.addColorStop(1,'rgba(40,120,255,0)');g.fillStyle=G;g.fillRect(0,0,128,128);}
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(16,16),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(glowC),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));glow.rotation.x=-Math.PI/2;glow.position.y=-.02;P.plat.add(glow);
  const cm2=matFichas(atlas('900 50px Arial'));cm2.uniforms.pop.value=99;const g2=new THREE.CylinderGeometry(.62,.62,.32,24).rotateX(Math.PI/2);const NR=26;
  P.ring=fichas(g2,NR,cm2,(i,obj,c,t)=>{c.set('#3cc0ea');t.set('#ffffff');const a=i/NR*6.283;obj.position.set(Math.cos(a)*6.25,.16,Math.sin(a)*6.25);obj.rotation.set(-Math.PI/2,0,-a+Math.PI/2);obj.scale.setScalar(1);return {l:(i*7)%27};});P.plat.add(P.ring);
  P.bulbs={material:{color:new THREE.Color()}};
  P.plat.position.set(0,-1.15,-1.6);P.plat.scale.setScalar(1.18);S.add(P.plat);
 }
 const CORTE=CORTE20B[name]||5;
 function cam(z,y=0,ly=0){C.position.set(0,y,z);C.lookAt(0,ly,0);}
 function rush(t0,t1,zEnd=1.2){return 14-(14-zEnd)*ease(t0,t1,T);}
 function overlays(){const d=1.2;const h=2*d*Math.tan(THREE.MathUtils.degToRad(C.fov/2)),w=h*C.aspect;C.updateMatrixWorld();[glare,flash].forEach((m,i)=>{m.position.set(0,0,-d+i*.01).applyMatrix4(C.matrixWorld);m.quaternion.copy(C.quaternion);m.scale.set(w*1.05,h*1.05,1);});}
 function glareAt(t0,t1){const k=sm(t0,t1,T);glare.visible=k>0&&T<CORTE+.2;glare.material.opacity=Math.min(1,k*1.6);glare.position.x+=0;glare.material.map.offset.x=.5-k*.8;}
 function update(dt,aspect){T+=dt;const t=T;C.aspect=aspect;C.updateProjectionMatrix();const fit=Math.max(1,(16/9)/aspect);
  sd.forEach((d,i)=>{o.position.set(d.x+Math.sin(t*.5+d.a)*.4,d.y+Math.cos(t*.4+d.a)*.3,d.z);o.rotation.set(0,0,0);o.scale.setScalar(d.s);o.updateMatrix();sph.setMatrixAt(i,o.matrix);});sph.instanceMatrix.needsUpdate=true;
  flash.material.opacity=0;glare.visible=false;
  if(kind==='hedicho'){
   // 0-1 bocadillos sueltos hacia cámara · 1-1.75 túnel denso · 1.75-2.75 entra el bocadillo grande girando desde arriba-dcha · 3.0 «¡He DICHO!» con rebote · 3.5 bocadillo rosa delante · 4.75-5.1 golpe de cámara · 5.1-5.5 barrido blanco/azul
   const dens=t<1?.12+.25*t:t<1.75?.37+.63*sm(1,1.6,t):1;
   P.bd.forEach((d,i)=>{const vis=i<P.bd.length*dens;let z=((d.z0+t*15*d.v)%46)-34;const spread=(1+(z+34)*.22);o.position.set(d.dx*d.r*spread*1.6,d.dy*d.r*spread*1.6,z);o.rotation.set(d.rx+t*1.5,d.ry+t,0);o.scale.setScalar(vis?d.s:0);o.updateMatrix();P.bm.setMatrixAt(i,o.matrix);});P.bm.instanceMatrix.needsUpdate=true;
   const k=ease(1.75,2.75,t),kk=1-(1-sm(1.75,2.75,t))**3;P.hero.visible=t>1.7;P.hero.position.set(-.5+7*(1-kk),.3+4*(1-kk),6*(1-kk));P.hero.rotation.set(.3*(1-kk),-1.9*(1-kk)+Math.sin(t*2)*.04*kk,-.08+.5*(1-kk));P.hero.scale.setScalar(1.85);
   const s=pop(3.0,.35,t);title.G.visible=s>0;title.G.position.set(P.hero.position.x+.4,P.hero.position.y+.55,P.hero.position.z+.9);title.G.rotation.copy(P.hero.rotation);title.G.scale.setScalar(Math.max(.001,s));
   const pk=sm(3.4,4.9,t);P.pink.visible=pk>0;P.pink.position.set(6.2-1.2*pk,-3.6+.6*pk,3+2*pk);P.pink.rotation.set(.3,-.6+t*.2,.2);P.pink.scale.setScalar(.5+.5*pk);
   cam(rush(4.75,5.15,2.2)*fit,0,0);C.position.x=-.4*sm(4.75,5.15,t);overlays();glareAt(5.1,5.42);
  }
  if(kind==='cantando'){
   // (música +0.3 s) 0-.6 túnel de barras rojas/azul marino · .6-1.25 se abre en abanico alrededor · .75 onda láser · 1.25-1.55 entra el rótulo desde cámara · hold con acercamiento lento · 3.5-4.25 la cámara se mete en el rótulo · corte 4.5
   const v=t-.3,k=sm(.45,1.2,v);
   P.bars.forEach((m,i)=>{const d=m.userData,a=d.a+v*.08*k;
    const tz=((d.z+v*30)%44);const pA=new THREE.Vector3(Math.cos(a)*3.2,Math.sin(a)*3.2,10-tz);
    const R=10.5+(i%3)*.9;const pB=new THREE.Vector3(Math.cos(a)*R*1.15,Math.sin(a)*R*.7,-6-(i%2));
    m.position.lerpVectors(pA,pB,k);q1.setFromAxisAngle(P.zA,a).multiply(P.qx);q2.setFromAxisAngle(P.zA,a-Math.PI/2);m.quaternion.slerpQuaternions(q1,q2,k);m.scale.set(1,d.len*(1+k*.2),1);});
   P.wave.material.uniforms.time.value=t;P.wave.material.uniforms.op.value=sm(.65,1.0,v);
   const ti=sm(1.2,1.55,v);title.G.visible=v>1.18;title.G.position.set(0,.45,9*(1-ti));title.G.rotation.set(-.05,0,0);title.G.scale.setScalar(1+.08*sm(1.55,3.5,v));
   cam(rush(3.5,4.3,1.6)*fit,0,0);overlays();
  }
  if(kind==='condos'||kind==='locas'){
   // .2-1.2 dos nubes girando · 1.2-1.45 se juntan · 1.45-1.7 estallido con anillos · 1.6-2.3 «DOS PALABRAS» llega dando vueltas · 2.3 «CON» · hold · 4.45-4.95 golpe de cámara · 4.95 barrido blanco · corte 5.2
   const app=sm(.1,.4,t),merge=ease(1.15,1.45,t),burst=sm(1.45,1.9,t);
   P.cbd.forEach((d,i)=>{const side=i%2?1:-1,aa=d.a+t*2.4*d.v,r=d.r*(1-merge*.9);let x=side*3.3*(1-merge)+Math.cos(aa)*r,y=Math.sin(aa)*r*.85+d.e*(1-merge)*.5,z=Math.sin(aa*1.3)*.5;
    if(burst>0){x+=d.out.x*burst;y+=d.out.y*burst;z+=d.out.z*burst;}o.position.set(x,y,z);o.rotation.set(0,kind==='locas'?t*4+d.a:0,kind==='locas'?t*3+d.a:0);o.scale.setScalar(app*(1-burst));o.updateMatrix();P.cb.setMatrixAt(i,o.matrix);});P.cb.instanceMatrix.needsUpdate=true;
   const cs=sm(1.2,1.45,t)*(1-sm(1.6,1.9,t));P.core.visible=cs>0;P.core.scale.setScalar(.5+cs*3.5);
   P.rings.children.forEach(r=>{const kk=sm(1.45+r.userData.k*.05,2.2+r.userData.k*.08,t);r.visible=kk>0&&kk<1;r.scale.setScalar(.3+kk*(5+r.userData.k*1.6));r.material.opacity=.8*(1-kk);});
   P.halo.visible=t>1.6;P.halo.scale.setScalar(.6+.4*sm(1.6,2.4,t));P.halo.rotation.z=t*.05;
   flash.material.opacity=Math.max(0,1-Math.abs(t-1.5)/.18)*.75;
   if(kind==='condos'){parts.forEach(p=>{const isCon=p.rest.x<-2.4&&p.rest.y>.3;const t0=isCon?2.3:1.6+p.d*.6,t1=isCon?2.6:2.35+p.d*.6;const k=1-(1-sm(t0,t1,t))**3;const f=isCon?new THREE.Vector3(p.rest.x,p.rest.y+1,2):new THREE.Vector3(p.r.x*.6,p.r.y*.5,-1);p.m.position.lerpVectors(f,p.rest,k);p.m.rotation.set(p.r.x*2*(1-k),p.r.y*2*(1-k),p.r.z*(1-k));p.m.scale.setScalar(Math.max(.001,isCon?k:.3+.7*k));p.m.visible=t>t0;});}
   else{setParts(1.55,2.4,null);parts.forEach((p,i)=>{if(t>2.4){p.m.rotation.z=Math.sin(t*6+i)*.12;p.m.position.y=p.rest.y+Math.sin(t*5+i*1.3)*.06;}});}
   title.G.scale.setScalar(1+.06*sm(2.4,4.45,t));cam(rush(4.45,4.95,1.4)*fit,0,0);overlays();glareAt(4.9,5.18);
  }
  if(kind==='ocultas'){
   // 0-1.25 confeti y un grupo de fichas verdes que planea en diagonal · 1.25 aterriza abajo · 1.5-2.5 las letras 3D pasan rozando cámara y se colocan · fichas que se voltean · 4.25-4.75 golpe de cámara · 4.75 destello · corte 5.0
   P.cd.forEach((d,i)=>{o.position.set(d.x+Math.sin(t+d.a)*.4,8-((d.y+t*2.2*d.v)%16),d.z);o.rotation.set(t*3+d.a,t*2+d.a,d.a);o.scale.setScalar(1);o.updateMatrix();P.conf.setMatrixAt(i,o.matrix);});P.conf.instanceMatrix.needsUpdate=true;
   const g=sm(0,1.25,t),land=1-(1-sm(1.1,1.6,t))**3;
   const gx=-6+9*g,gy=-1.4+2.4*g;P.board.position.set(gx*(1-land),(gy*(1-land))+(-2.15)*land,-1+2.2*land);P.board.scale.setScalar((.32+.68*land)*.78);P.board.rotation.set(-.35*(1-land)-.7*land,.5*(1-land),.42*(1-land));
   P.tiles.forEach((m,i)=>{const d=m.userData;const fl=t>2.3?Math.max(0,Math.sin((t-2.3)*d.f+d.ph)):0;m.rotation.x=fl>0.85?(fl-.85)/.15*Math.PI:0;m.position.y=Math.floor(i/8)*-.85+(fl>.85?.25:0);});
   setParts(1.45,2.45,null);title.G.position.set(0,1.35,0);title.G.rotation.set(0,0,0);title.G.scale.setScalar(1);
   const z=rush(4.25,4.75,1.4)*fit;cam(z,-.6+.9*sm(2.5,4.25,t),.6*sm(4.25,4.75,t));overlays();flash.material.opacity=sm(4.7,4.85,t);
  }
  if(kind==='rueda'){
   // .2-1.4 bolitas de letras en espiral hacia el centro · .9 anillo brillante · 1.6-3.2 las letras de RUEDA pasan por delante de cámara y caen sobre el disco · 3.0 «LA» · 3.2-3.7 la cámara sube y descubre el disco con bombillas · 4.7-5.2 «LA RUEDA» viene a cámara · 5.2 destello · corte 5.65
   P.cd.forEach((d,i)=>{const sp=sm(.1,1.6,t),ang=d.a+t*(1.2+d.v),rr=d.r*(1-.55*sp);const x=Math.cos(ang)*rr*1.3+(1-sp)*5,y=Math.sin(ang)*rr*.55+(1-sp)*3,z=d.z+Math.sin(ang)*rr*.6;
    o.position.set(x,y,z);o.rotation.set(0,0,0);o.lookAt(C.position);o.scale.setScalar(t<.15?0:d.s*(1-sm(2.9,3.5,t)*(i%5?1:.75)));o.updateMatrix();P.coins.setMatrixAt(i,o.matrix);});P.coins.instanceMatrix.needsUpdate=true;
   const vr=sm(.85,1.3,t)*(1-sm(1.9,2.6,t));P.vort.visible=vr>0;P.vort.scale.setScalar(.4+vr);P.vort.rotation.z=t*1.6;P.vort.children.forEach((r,k)=>r.material.opacity=.85*vr);
   const pl=1-(1-sm(1.9,3.2,t))**3;P.plat.visible=t>1.85;P.plat.scale.setScalar(Math.max(.001,pl*1.18));P.plat.rotation.y=t*.12;P.bulbs.material.color.setHSL(.13,1,.82+.18*Math.sin(t*16));
   parts.forEach((p,i)=>{const isLa=p.rest.y>.6&&p.rest.x<1.5;const t0=isLa?3.0:1.6+i*.12,t1=isLa?3.3:2.5+i*.15;const k=1-(1-sm(t0,t1,t))**2;const f=isLa?new THREE.Vector3(p.rest.x,p.rest.y+2,0):new THREE.Vector3(3-i*.8,1.5-i*.3,9-i*.6);p.m.position.lerpVectors(f,p.rest,k);p.m.rotation.set((1-k)*(2+i),(1-k)*(1.5-i*.4),(1-k)*.8);p.m.visible=t>t0;});
   title.G.position.set(0,.05,.4);title.G.rotation.set(-.32*(1-sm(3.2,3.7,t))-.08,0,0);
   const z=rush(4.7,5.2,1.6)*fit;cam(z,3.6-1.2*sm(3.2,3.7,t),-.9);overlays();flash.material.opacity=Math.max(sm(5.15,5.35,t),0);
  }
 }
 function warm(R){try{const hid=[];S.traverse(x=>{if(x.visible===false){hid.push(x);x.visible=true;}});R.compile(S,C);R.render(S,C);hid.forEach(x=>x.visible=false);}catch(e){}}
 return {S,C,update,warm,render:R=>R.render(S,C),reset(){T=0;},get t(){return T;},dur:CORTE,corte:CORTE};
}
