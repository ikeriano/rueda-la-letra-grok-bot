// RLL 1.9.1: five distinct prueba titles. Letter faces traced from Iker's source video,
// rebuilt as true beveled ExtrudeGeometry (not video playback). Effects follow BREAKDOWN.md.
import * as THREE from './three.module.min.js';
import {atlas,matFichas,fichas} from './rll16_logos.js';
import {TITLE_FACES} from './prueba_faces191.js';
export const PRUEBAS191={
 hedicho:{title:'¡He DICHO!',duration:5,aud:'pruebas191/hedicho'},
 cantando:{title:'CANTANDO ESPERO',duration:5,aud:'pruebas191/cantando'},
 condos:{title:'CON DOS PALABRAS',duration:5,aud:'pruebas191/condos'},
 ocultas:{title:'PALABRAS OCULTAS',duration:5,aud:'pruebas191/ocultas'},
 rueda:{title:'LA RUEDA',duration:6,aud:'pruebas191/rueda'},
 locas:{title:'LETRAS LOCAS',duration:5,aud:'pruebas191/ocultas',inventada:true},
 medias:{title:'PALABRA A MEDIAS',duration:5,aud:'pruebas191/condos',inventada:true}
};
const sm=(a,b,t)=>{const k=THREE.MathUtils.clamp((t-a)/(b-a),0,1);return k*k*(3-2*k);};
const path=(p,k=1)=>new THREE.Path(p.map(([x,y])=>new THREE.Vector2(x*k,y*k)));
function titleModel(name,width,depth=.21,side='#093172'){const d=TITLE_FACES[name],G=new THREE.Group(),parts=[];
 for(const p of d.shapes){const s=new THREE.Shape(p.outline.map(([x,y])=>new THREE.Vector2(x*width,y*width)));s.holes=p.holes.map(h=>path(h,width));
  const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.012,bevelThickness:.018,curveSegments:3});
  g.computeBoundingBox();const c=g.boundingBox.getCenter(new THREE.Vector3());g.translate(-c.x,-c.y,-c.z);
  const m=new THREE.Mesh(g,[new THREE.MeshBasicMaterial({color:'#f1f6ff'}),new THREE.MeshPhongMaterial({color:side,shininess:95})]);
  m.position.copy(c);m.userData.rest=c.clone();G.add(m);parts.push(m);
 }return {G,parts};}
function bubbleShape(){const s=new THREE.Shape();s.moveTo(-2.8,0);s.bezierCurveTo(-2.8,1.9,-.7,2.1,1.1,1.75);s.bezierCurveTo(3.1,1.4,3.1,-.4,1.2,-1.05);s.quadraticCurveTo(.55,-1.55,1.05,-2.1);s.quadraticCurveTo(-.15,-1.9,-.55,-1.1);s.bezierCurveTo(-2,-.95,-2.8,-.6,-2.8,0);return s;}
function makeBubbles(S,rnd){const N=140,geo=new THREE.ExtrudeGeometry(bubbleShape(),{depth:.42,bevelEnabled:true,bevelSize:.09,bevelThickness:.1,bevelSegments:2,steps:1,curveSegments:8});
 const m=new THREE.InstancedMesh(geo,new THREE.MeshPhongMaterial({shininess:150,specular:0xffffff}),N),data=[];const BC=['#ff5cb8','#ffffff','#8fd8ff','#ff2a9e','#ff8fd0','#4fb8ff'];for(let i=0;i<N;i++){m.setColorAt(i,new THREE.Color(BC[i%BC.length]));data.push({a:rnd()*6.28,r:1.2+rnd()*8,z:rnd()*34,s:.22+rnd()*.3,v:.8+rnd()});}m.frustumCulled=false;S.add(m);return {m,data};}
function bg(kind){
 const c=document.createElement('canvas');c.width=1024;c.height=576;const g=c.getContext('2d');
 const P={hedicho:['#7fe0ff','#1f8cff','#1238d0'],cantando:['#2a4aff','#0c1a8a','#050a3a'],condos:['#d8f6ff','#4ab8ff','#1a5ae0'],ocultas:['#5ac8ff','#1a6cff','#1a2aa0'],rueda:['#3ab8ff','#1a5aff','#2a14a0'],locas:['#ff9ae8','#d02ac0','#4a10a0']}[kind];
 if(P){const r=g.createRadialGradient(512,250,10,512,288,700);r.addColorStop(0,P[0]);r.addColorStop(.45,P[1]);r.addColorStop(1,P[2]);g.fillStyle=r;g.fillRect(0,0,1024,576);let sd=7;const rn=()=>((sd=sd*16807%2147483647)/2147483647);g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<(kind==='hedicho'?0:140);i++){g.globalAlpha=.2+rn()*.6;g.beginPath();g.arc(rn()*1024,rn()*576,.6+rn()*2.2,0,6.283);g.fill();}g.globalAlpha=1;const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex;}
 const r=g.createRadialGradient(570,230,15,540,290,640);r.addColorStop(0,'#00a4f1');r.addColorStop(.42,'#075bff');r.addColorStop(1,'#4d04b9');g.fillStyle=r;g.fillRect(0,0,1024,576);
 const glow=g.createRadialGradient(-35,420,0,-35,420,430);glow.addColorStop(0,'#ffd8ff');glow.addColorStop(.38,'#df53efbb');glow.addColorStop(1,'#e242ff00');g.fillStyle=glow;g.fillRect(0,0,1024,576);
 g.lineWidth=16;g.shadowBlur=14;g.shadowColor='#42caff';g.strokeStyle='rgba(90,220,255,.045)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(550,320,220+i*100,225+i*75,-.1,0,6.283);g.stroke();}
 g.shadowBlur=0;let seed=55;const rand=()=>((seed=seed*16807%2147483647)/2147483647);g.fillStyle='rgba(147,244,255,.29)';g.textAlign='center';
 for(let i=0;i<100;i++){g.font=`bold ${10+rand()*22}px Arial`;g.fillText('ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'[i%27],rand()*1024,rand()*576);}
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex;
}
export function crearPrueba191(name){
 const info=PRUEBAS191[name],kind=name==='locas'?'locas':name==='medias'?'condos':name;
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,16/9,.1,120);S.background=bg(name==='locas'?'locas':kind);let T=0;
 S.add(new THREE.HemisphereLight('#ffffff','#1733aa',.75));const light=new THREE.DirectionalLight('#ffffff',1.85);light.position.set(-3,5,9);S.add(light);
 let seed=191;const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647),o=new THREE.Object3D();
 const title=titleModel(name,kind==='hedicho'?6.2:kind==='rueda'?8:11);S.add(title.G);
 // 2.0b · barrido blanco final (swoosh) y destello, como en las cabeceras reales
 const swC=document.createElement('canvas');swC.width=512;swC.height=128;{const g=swC.getContext('2d');const G=g.createLinearGradient(0,0,512,0);G.addColorStop(0,'rgba(255,255,255,0)');G.addColorStop(.3,'rgba(220,245,255,.95)');G.addColorStop(1,'#fff');g.fillStyle=G;g.beginPath();g.moveTo(0,90);g.quadraticCurveTo(256,0,512,20);g.lineTo(512,128);g.lineTo(0,128);g.fill();}
 const swT=new THREE.CanvasTexture(swC);const sw=new THREE.Mesh(new THREE.PlaneGeometry(30,9),new THREE.MeshBasicMaterial({map:swT,transparent:true,depthTest:false}));sw.renderOrder=99;sw.position.z=9;S.add(sw);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,24),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthTest:false}));fl.renderOrder=98;fl.position.z=8;S.add(fl);
 const am=matFichas(atlas('900 48px Arial'),true);am.uniforms.pop.value=99;
 const N=kind==='condos'?210:kind==='locas'?120:65,particles=[];
 const letters=fichas(new THREE.PlaneGeometry(.26,.34),N,am,(i,obj,c,t)=>{c.set(kind==='locas'?(i%2?'#ff4fc8':'#ffffff'):'#1232d0');t.set(kind==='locas'?(i%2?'#ffffff':'#d02ac0'):kind==='condos'?'#ffffff':'#62d2ff');particles.push({x:(rnd()-.5)*28,y:(rnd()-.5)*16,z:-6-rnd()*15,a:rnd()*6.28,v:rnd()});return {l:i%27};});S.add(letters);
 const spheres=new THREE.InstancedMesh(new THREE.SphereGeometry(.22,10,7),new THREE.MeshPhongMaterial({color:'#19bef2',shininess:110}),28);const sd=[];for(let i=0;i<28;i++)sd.push({x:(rnd()-.5)*24,y:(rnd()-.5)*14,z:-4-rnd()*10,a:rnd()*6.28});S.add(spheres);spheres.visible=!['hedicho','cantando'].includes(kind);if(kind==='condos')letters.visible=false;
 // Con dos palabras: remolino de bolitas blancas y turquesas (dos nubes) que se juntan en una burbuja brillante con anillos
 let cb=null,cbd=[],burbuja=null;if(kind==='condos'){cb=new THREE.InstancedMesh(new THREE.SphereGeometry(.075,8,6),new THREE.MeshPhongMaterial({shininess:120,specular:0xffffff}),N);for(let i=0;i<N;i++){cb.setColorAt(i,new THREE.Color(i%3?'#ffffff':'#3ae8f0'));cbd.push({a:rnd()*6.28,r:.3+rnd()*1.5,e:(rnd()-.5)*2.2,v:.6+rnd()*.8});}S.add(cb);
  burbuja=new THREE.Group();const bc=document.createElement('canvas');bc.width=bc.height=256;const bx=bc.getContext('2d'),bgr=bx.createRadialGradient(128,128,10,128,128,128);bgr.addColorStop(0,'rgba(255,255,255,.55)');bgr.addColorStop(.55,'rgba(150,235,255,.3)');bgr.addColorStop(.8,'rgba(90,200,255,.25)');bgr.addColorStop(1,'rgba(90,200,255,0)');bx.fillStyle=bgr;bx.fillRect(0,0,256,256);
  burbuja.add(new THREE.Mesh(new THREE.CircleGeometry(4.2,48),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(bc),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})));for(let k=0;k<3;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(2.9+k*.45,.035,6,80),new THREE.MeshBasicMaterial({color:'#e8fdff',transparent:true,opacity:.8-k*.2,blending:THREE.AdditiveBlending}));burbuja.add(r);}burbuja.position.z=-1;S.add(burbuja);}
 // Palabras ocultas: dardo/flecha 3D verde y blanco que cruza en diagonal con estela
 let dardo=null;if(kind==='ocultas'){dardo=new THREE.Group();const pm=new THREE.MeshPhongMaterial({color:'#3cf06a',shininess:120});const body=new THREE.Mesh(new THREE.BoxGeometry(2.2,.32,.32),pm);dardo.add(body);const tip=new THREE.Mesh(new THREE.ConeGeometry(.34,.9,12),new THREE.MeshPhongMaterial({color:'#ffffff',shininess:150}));tip.rotation.z=-Math.PI/2;tip.position.x=1.55;dardo.add(tip);
  for(const sy of[-1,1]){const f=new THREE.Mesh(new THREE.BoxGeometry(.7,.06,.5),new THREE.MeshPhongMaterial({color:'#ffffff'}));f.position.set(-1.0,sy*.28,0);f.rotation.z=sy*.5;dardo.add(f);}
  const tc=document.createElement('canvas');tc.width=256;tc.height=32;const tg=tc.getContext('2d'),tG=tg.createLinearGradient(0,0,256,0);tG.addColorStop(0,'rgba(80,255,140,0)');tG.addColorStop(1,'rgba(200,255,220,.85)');tg.fillStyle=tG;tg.fillRect(0,8,256,16);
  const tr=new THREE.Mesh(new THREE.PlaneGeometry(9,.7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(tc),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));tr.position.x=-5.6;dardo.add(tr);dardo.rotation.z=.42;S.add(dardo);}
 // La Rueda: aro de bombillas blancas y disco azul detrás del logo («bombo luminoso»)
 let bombillas=null,disco=null;if(kind==='rueda'){bombillas=new THREE.InstancedMesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshBasicMaterial({color:'#fffbe8'}),56);const ob=new THREE.Object3D();for(let i=0;i<56;i++){const a=i/56*6.283;ob.position.set(Math.cos(a)*4.4,Math.sin(a)*2.9,0);ob.updateMatrix();bombillas.setMatrixAt(i,ob.matrix);}S.add(bombillas);
  disco=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshPhongMaterial({color:'#1a4ad8',shininess:90,emissive:'#0a1a6a'}));disco.scale.set(4.3,2.8,1);disco.position.z=-.6;S.add(disco);}
 let bubbles=null,hero=null,bars=[],waves=[],waveFx=null,tiles=[],rings=null,coins=null,coinData=[];
 if(kind==='hedicho'){
  bubbles=makeBubbles(S,rnd);hero=new THREE.Group();const sh=bubbleShape();
  const border=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:true,bevelSize:.09,bevelThickness:.07,bevelSegments:2,curveSegments:16}),new THREE.MeshPhongMaterial({color:'#0d3f96',shininess:120}));border.scale.set(1.66,1.66,1);hero.add(border);
  const fg=new THREE.ExtrudeGeometry(sh,{depth:.37,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:2,curveSegments:16});fg.computeBoundingBox();const bb=fg.boundingBox,uv=fg.attributes.uv,pos=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)-bb.min.x)/(bb.max.x-bb.min.x),(pos.getY(i)-bb.min.y)/(bb.max.y-bb.min.y));
  const fc=document.createElement('canvas');fc.width=fc.height=256;const fx=fc.getContext('2d'),gr=fx.createLinearGradient(0,0,256,120);gr.addColorStop(0,'#7fe4ff');gr.addColorStop(.4,'#2fb0f0');gr.addColorStop(1,'#1a72d8');fx.fillStyle=gr;fx.fillRect(0,0,256,256);const fm=new THREE.CanvasTexture(fc);fm.colorSpace=THREE.SRGBColorSpace;
  const face=new THREE.Mesh(fg,[new THREE.MeshBasicMaterial({map:fm}),new THREE.MeshPhongMaterial({color:'#1a7ad8',shininess:150,specular:0xffffff})]);face.scale.set(1.62,1.62,1);face.position.z=.1;hero.add(face);hero.position.z=-.55;S.add(hero);
 }
 if(kind==='cantando'){
  for(let i=0;i<34;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.57,4.8,1.1),new THREE.MeshPhongMaterial({color:i%2?'#0c174c':'#ab0035',shininess:90}));m.userData={x:(i%17-8)*1.25,sign:i<17?1:-1,phase:rnd()*6.28};S.add(m);bars.push(m);}
  const wm=new THREE.ShaderMaterial({uniforms:{time:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float time;void main(){vec2 p=vec2((v.x-.5)*26.,(v.y-.5)*6.);vec3 sum=vec3(0.);float alpha=0.;for(int i=0;i<8;i++){float k=float(i);float y=sin(p.x*.7+time*3.+k*.3)*.65+sin(p.x*1.3-time*2.+k*.7)*.25;float d=abs(p.y-y);float a=exp(-d*38.)*.52+exp(-d*6.)*.09;vec3 col=mix(vec3(.32,.95,1.),vec3(1.,.50,.94),k/7.);sum+=col*a;alpha+=a;}gl_FragColor=vec4(sum,clamp(alpha,0.,.88));}`});
  waveFx=new THREE.Mesh(new THREE.PlaneGeometry(26,6),wm);waveFx.position.set(0,-.65,-1.8);S.add(waveFx);
 }
 if(kind==='ocultas'){
  const sh=new THREE.Shape();sh.moveTo(-.76,-.38);sh.lineTo(.76,-.38);sh.quadraticCurveTo(.88,-.38,.88,-.25);sh.lineTo(.88,.25);sh.quadraticCurveTo(.88,.38,.76,.38);sh.lineTo(-.76,.38);sh.quadraticCurveTo(-.88,.38,-.88,.25);sh.lineTo(-.88,-.25);sh.quadraticCurveTo(-.88,-.38,-.76,-.38);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:.17,bevelSize:.05,bevelThickness:.06,bevelSegments:2,curveSegments:5});
  for(let i=0;i<15;i++){const m=new THREE.Mesh(geo,[new THREE.MeshPhongMaterial({color:'#3ee8b0',shininess:130}),new THREE.MeshPhongMaterial({color:'#1fc87a',shininess:100})]);m.userData={x:(i%5-2)*1.85,y:Math.floor(i/5),phase:rnd()*6.28};S.add(m);tiles.push(m);}
 }
 if(kind==='rueda'){
  rings=new THREE.Group();rings.position.set(0,-.8,-.4);rings.rotation.x=-1.14;S.add(rings);
  for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(3.4+i*.64,i%2?.045:.025,6,96,i===1||i===3?5.9:6.283),new THREE.MeshBasicMaterial({color:i%2?'#bfe8ff':'#ffffff'}));m.rotation.z=i*.8;rings.add(m);const halo=new THREE.Mesh(new THREE.TorusGeometry(3.4+i*.64,.14,6,96),new THREE.MeshBasicMaterial({color:i%2?'#fc52b7':'#9affff',transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));rings.add(halo);}
  const cm=matFichas(atlas('900 50px Arial'));cm.uniforms.pop.value=99;const geo=new THREE.CylinderGeometry(.38,.38,.17,16).rotateX(Math.PI/2);
  coins=fichas(geo,28,cm,(i,obj,c,t)=>{c.set('#ffffff');t.set('#1a4ae0');coinData.push({a:i/28*6.283,r:5.1+(i%3)*.45,x:(rnd()-.5)*24,y:(rnd()-.5)*14,z:-5+rnd()*8});return {l:i%27};});S.add(coins);
 }
 function update(dt,aspect){T+=dt;C.aspect=aspect;C.position.set(0,0,14*Math.max(1,(16/9)/aspect));C.lookAt(0,0,0);C.updateProjectionMatrix();
  for(let i=0;i<N;i++){const d=particles[i],k=kind==='condos'?sm(.7,2,T)*(1-sm(2,2.6,T)):0,tx=(i%2?1:-1)*2.3,ty=(i%3-1)*1.2;
   o.position.set(d.x*(1-k)+tx*k+Math.sin(T*.4+d.a)*.1,d.y*(1-k)+ty*k, d.z*(1-k)-.2*k);o.rotation.set(0,kind==='condos'?Math.sin(T+d.a)*.6:0,d.a*.1+T*.1);o.scale.setScalar(kind==='condos'&&T>1.8?1-sm(1.8,2.8,T):1);o.updateMatrix();letters.setMatrixAt(i,o.matrix);
  }letters.instanceMatrix.needsUpdate=true;
  sd.forEach((d,i)=>{o.position.set(d.x+Math.sin(T*.7+d.a)*.5,d.y+Math.cos(T*.4+d.a)*.4,d.z);o.rotation.set(0,0,0);o.scale.setScalar(.6+i%3*.4);o.updateMatrix();spheres.setMatrixAt(i,o.matrix);});spheres.instanceMatrix.needsUpdate=true;
  const end=kind==='rueda'?5:4,zoom=sm(end,end+1,T),enter=sm(kind==='hedicho'?2:kind==='condos'?1.6:2,3,T);
  title.G.visible=enter>0;title.G.scale.setScalar(Math.max(.001,enter)*(1+zoom*6.5));title.G.position.set(0,kind==='ocultas'?1.25+(1-enter)*7:kind==='cantando'?-.9+Math.sin(T*1.8)*.045:Math.sin(T*1.8)*.045,zoom*3);
  title.G.rotation.set(zoom*-.22,zoom*-.15,kind==='cantando'||kind==='ocultas'?-zoom*.18:0);
  if(kind==='condos'){
   title.G.visible=true;title.G.scale.setScalar(1+zoom*6.5);
   title.parts.forEach(m=>{const r=m.userData.rest,isCon=r.x<-2.2&&r.y>.3;const k=isCon?sm(2.9,3.5,T):sm(2.3,3.1,T);m.visible=k>0;m.scale.setScalar(Math.max(.001,k));});
  }
  if(kind==='hedicho'){
   const k=sm(.8,2,T);hero.position.x=-.3+12*(1-k);hero.position.z=-.55+zoom*3;hero.scale.set(1.17*(1+zoom*6.5),1.25*(1+zoom*6.5),1);hero.rotation.y=(1-k)*-.8;hero.rotation.z=-.08;
   title.G.position.x=.15+hero.position.x;title.G.position.y=.5;title.G.rotation.z=-.08;title.G.rotation.y=(1-k)*-.8;
   bubbles.data.forEach((d,i)=>{let z=((d.z+T*11*d.v)%34)-22,aa=d.a+T*.7,x=Math.cos(aa)*d.r*(1+(z+22)/40),y=Math.sin(aa)*d.r*.62*(1+(z+22)/40);o.position.set(x,y,z);o.rotation.set(T*.8+d.a,T*.5+d.a,d.a);o.scale.setScalar(d.s);o.updateMatrix();bubbles.m.setMatrixAt(i,o.matrix);});bubbles.m.instanceMatrix.needsUpdate=true;
  }
  bars.forEach((m,i)=>{const d=m.userData;if(T<1.05){m.visible=true;m.position.set(((i*1.25+T*26)%42)-21,0,4);m.scale.set(2.2,3.4,1);m.rotation.set(0,0,0);return;}m.scale.x=1;m.visible=d.sign<0;const rise=sm(1.05,1.9,T),amp=(.75+Math.sin(T*6+d.phase)*.35)*rise;m.position.set(d.x,-(6.5-amp*1.4),-2);m.scale.y=Math.max(.01,amp*1.3);m.rotation.x=-.38;m.rotation.z=d.x*.035;});
  if(waveFx)waveFx.material.uniforms.time.value=T;
  waves.forEach((m,j)=>{const a=m.geometry.attributes.position;for(let i=0;i<120;i++){const x=(i/119-.5)*26;const y=(Math.sin(x*.7+T*3+j*.3)*.65+Math.sin(x*1.3-T*2+j*.7)*.25)*(1+.2*Math.sin(T));a.setXYZ(i,x,y-.65,-1.8-j*.02);}a.needsUpdate=true;});
  tiles.forEach((m,i)=>{const d=m.userData,k=sm(i*.025,.95+i*.025,T);m.position.set(d.x*1.75,-1.75-d.y*.62-(1-k)*9+Math.sin(T*2+d.phase)*.12,d.y*1.15+.2);m.rotation.set(-.85+(i===7?sm(1.1,2.2,T)*(1-sm(3.1,4,T))*1.65:0)+(1-k)*1.5,Math.sin(T+d.phase)*.06+(1-k)*(i%2?3:-3),0);m.scale.setScalar((.4+.6*k)*1.45*(1+zoom*6.5));if(zoom)m.position.multiplyScalar(1+zoom*6.5);});
  if(rings){rings.rotation.z=T*.25;rings.visible=T>=1.6;rings.scale.setScalar(sm(1.6,3,T)*(1+zoom*6.5));rings.position.z=zoom*3;
   coinData.forEach((d,i)=>{const k=sm(2,3,T),ang=d.a+T*.45;const x=Math.cos(ang)*d.r,y=-.8+Math.sin(ang)*d.r*.40,z=Math.sin(ang)*d.r*.90;
    o.position.set((d.x*(1-k)+x*k)*(1+zoom*6.5),(d.y*(1-k)+y*k)*(1+zoom*6.5),(d.z*(1-k)+z*k)+zoom*3);o.rotation.set((1-k)*T*1.2-k*1.14,(1-k)*T*.8,ang);o.scale.setScalar(1+zoom*6.5);o.updateMatrix();coins.setMatrixAt(i,o.matrix);});coins.instanceMatrix.needsUpdate=true;
   const form=sm(2,3,T);title.G.visible=T>=1.6;title.G.scale.setScalar((.35+.65*form)*(1+zoom*6.5));title.parts.forEach((m,i)=>{m.position.copy(m.userData.rest);m.rotation.set((1-form)*(i%2?1:-1)*1.1,(1-form)*(i*.7+T),0);m.position.z+=(1-form)*(i%3-1)*3;});
  }
  // --- 2.0b efectos propios de cada cabecera
  if(cb){const merge=sm(1.9,2.6,T),gone=sm(3.0,3.6,T);cbd.forEach((d,i)=>{const side=i%2?1:-1,aa=d.a+T*2.2*d.v;const cx=side*3.2*(1-merge),r1=d.r*(1-merge)+2.6*merge;
    o.position.set(cx+Math.cos(aa)*r1,Math.sin(aa)*r1*(merge?1:.8)+d.e*(1-merge),Math.sin(aa*1.3)*.6-1);o.rotation.set(0,0,0);o.scale.setScalar(Math.max(.001,1-gone*.7));o.updateMatrix();cb.setMatrixAt(i,o.matrix);});cb.instanceMatrix.needsUpdate=true;
   const bk=sm(2.0,2.7,T);burbuja.visible=bk>0;burbuja.scale.setScalar(Math.max(.001,bk)*(1+zoom*6.5)*(1+Math.sin(T*3)*.02));burbuja.children.forEach((r,j)=>{if(j)r.rotation.set(Math.sin(T+j)*.5,T*(j%2?.8:-.6),0);});}
  if(dardo){const k=sm(.15,1.7,T);dardo.visible=T<1.9;dardo.position.set(-13+26*k,-5.5+11*k,-1+Math.sin(k*3.14)*2);dardo.rotation.x=T*6;}
  if(kind==='ocultas'){C.position.y=-1.2+sm(1.5,4,T)*1.2;C.lookAt(0,0,0);}
  if(bombillas){const k=sm(2.6,3.4,T)*(1+zoom*6.5);bombillas.visible=disco.visible=k>0;bombillas.scale.setScalar(Math.max(.001,k));disco.scale.set(4.3*Math.max(.001,k),2.8*Math.max(.001,k),1);bombillas.position.z=disco.position.z+.1+zoom*3;disco.position.z=-.6+zoom*3;bombillas.material.color.setHSL(.13,1,.85+.15*Math.sin(T*14));}
  if(kind==='locas'){title.G.rotation.z+=Math.sin(T*7)*.06;title.G.rotation.y+=Math.sin(T*5)*.12;}
  {const fk=kind==='rueda'?Math.max(0,1-Math.abs(T-2.2)/.35):kind==='condos'?Math.max(0,1-Math.abs(T-2.6)/.3)*.3:0;fl.material.opacity=fk;}
  {const st=end+.05,sk=sm(st,st+.55,T);sw.visible=sk>0&&sk<1;sw.position.x=26-52*sk;sw.rotation.z=.12;}
 }
 return {S,C,update,render:R=>R.render(S,C),reset(){T=0;},get t(){return T;},dur:info.duration};
}

export {titleModel,bubbleShape,bg,sm};
