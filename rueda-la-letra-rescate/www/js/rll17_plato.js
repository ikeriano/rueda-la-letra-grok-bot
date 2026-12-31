// Rueda la letra 1.7 · Plató 3D del juego, replicado del plató real de Telecinco (vídeo completo del 11/10/2026 y fotos de Iker):
// pared LED curva morado‑azul con anillos concéntricos, rosco de bolitas de colores y el logo en el centro; pilares LED laterales;
// bandas «RUEDA LA LETRA»; aros de focos con haces; suelo LED azul oscuro con anillos; gradas de asientos azules con público;
// mesas blancas de los equipos (franja turquesa / morada) con tres concursantes cada una; atril de cristal y presentador
// (pelo canoso y americana beige); tarima del fondo con los dos atriles de la final. Low‑poly e instanciado para el Redmi A2.
import * as THREE from './three.module.min.js';
import {persona} from './set3d.js';
const bas=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
const lam=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
function tx(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
const LET='ABCDEFGHIJLMNÑOPQRSTUVXYZ';
// LED de anillos: fondo degradado azul‑morado y elipses concéntricas claras (como la pared del programa)
function led(g,w,h,cx,cy,rojo){const r=g.createRadialGradient(cx,cy,10,cx,cy,Math.max(w,h)*.8);
 if(rojo){r.addColorStop(0,'#ff6a5a');r.addColorStop(.5,'#d0204a');r.addColorStop(1,'#5a0a3a');}else{r.addColorStop(0,'#7fe0ff');r.addColorStop(.25,'#2a8aff');r.addColorStop(.6,'#3a3ae8');r.addColorStop(1,'#9a2ad8');}
 g.fillStyle=r;g.fillRect(0,0,w,h);for(let k=30;k<Math.max(w,h)*1.2;k+=34){g.strokeStyle=k%68?'rgba(200,230,255,.28)':'rgba(255,255,255,.5)';g.lineWidth=k%102?3:7;g.beginPath();g.ellipse(cx,cy,k*1.2,k*.9,0,0,7);g.stroke();}
 let s=5;const rn=()=>{s=(s*9301+49297)%233280;return s/233280;};g.font='bold 30px Arial';g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<26;i++)g.fillText(LET[Math.floor(rn()*LET.length)],rn()*w,rn()*h);
 for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,255,${.15+rn()*.4})`;g.beginPath();g.arc(rn()*w,rn()*h,2+rn()*6,0,7);g.fill();}}

// Fusiona la geometría estática por material (menos llamadas de dibujo: clave para el Redmi A2)
function fusiona(G,skip){G.updateMatrixWorld(true);const grupos=new Map(),quitar=[];
 G.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))return;for(let p=o;p;p=p.parent)if(skip.has(p))return;
  const m=o.material;const k=[m.type,m.color&&m.color.getHexString(),m.map?m.map.uuid:'',m.transparent,m.opacity,m.side,m.blending,m.depthWrite].join('|');
  if(!grupos.has(k))grupos.set(k,{mat:m,geos:[]});let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);grupos.get(k).geos.push(g);quitar.push(o);});
 quitar.forEach(o=>o.parent.remove(o));
 for(const {mat,geos} of grupos.values()){let n=0;geos.forEach(g=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let i=0;
  for(const g of geos){const c=g.attributes.position.count;P.set(g.attributes.position.array,i*3);if(g.attributes.normal)N.set(g.attributes.normal.array,i*3);if(g.attributes.uv)U.set(g.attributes.uv.array,i*2);i+=c;g.dispose();}
  const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(P,3));bg.setAttribute('normal',new THREE.BufferAttribute(N,3));bg.setAttribute('uv',new THREE.BufferAttribute(U,2));bg.computeBoundingSphere();
  G.add(new THREE.Mesh(bg,mat));}}
export function crearPlato17(logoCanvas){const S=new THREE.Scene();S.background=new THREE.Color('#04040e');S.fog=new THREE.Fog('#04040e',26,60);
 S.add(new THREE.HemisphereLight('#dfe8ff','#3a2a70',2.3));const dl=new THREE.DirectionalLight('#ffffff',1.4);dl.position.set(2,9,8);S.add(dl);
 const G=new THREE.Group();S.add(G);const o=new THREE.Object3D();const R=16;
 // suelo LED azul oscuro con anillos turquesa y morado, y reflejo suave de la pared
 const fl=tx(1024,1024,(g,w,h)=>{const c=w/2;const gr=g.createRadialGradient(c,c*.7,10,c,c,w*.7);gr.addColorStop(0,'#1a3aa0');gr.addColorStop(.5,'#0c1a5a');gr.addColorStop(1,'#050820');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let k=40;k<520;k+=38){g.strokeStyle=k%76?'rgba(60,220,255,.35)':'rgba(200,90,255,.45)';g.lineWidth=k%114?3:6;g.beginPath();g.arc(c,c,k,0,7);g.stroke();}
  for(let i=0;i<27;i++){const a=i/27*Math.PI*2;g.fillStyle=['#ff5ab0','#36d8f0','#b04ae8'][i%3];g.beginPath();g.arc(c+Math.cos(a)*300,c+Math.sin(a)*300,13,0,7);g.fill();}
  const rf=g.createLinearGradient(0,0,0,h*.35);rf.addColorStop(0,'rgba(140,120,255,.35)');rf.addColorStop(1,'rgba(140,120,255,0)');g.fillStyle=rf;g.fillRect(0,0,w,h*.35);});
 const floor=new THREE.Mesh(new THREE.CircleGeometry(R,72),bas('#ffffff',{map:fl}));floor.rotation.x=-Math.PI/2;G.add(floor);
 // pared LED principal curva (detrás del presentador) + pared perimetral oscura con LED
 const ledT=[0,1].map(r=>tx(2048,640,(g,w,h)=>led(g,w,h,w/2,h*.52,r)));
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(12.5,12.5,8.4,64,1,true,Math.PI-1.05,2.1),bas('#ffffff',{map:ledT[0],side:THREE.BackSide}));wall.position.set(0,4.2,0);wall.rotation.y=Math.PI;G.add(wall);
 // la pared mira hacia +z desde z≈-12.5
 const per=tx(2048,256,(g,w,h)=>{g.fillStyle='#070716';g.fillRect(0,0,w,h);for(let i=0;i<64;i++){g.fillStyle=i%2?'#1a2a8a':'#3a1a8a';g.fillRect(i*32,h*.18,24,h*.64);}});per.wrapS=THREE.RepeatWrapping;per.repeat.x=3;
 const pw=new THREE.Mesh(new THREE.CylinderGeometry(R,R,11,72,1,true),bas('#ffffff',{map:per,side:THREE.BackSide}));pw.position.y=5.5;G.add(pw);
 // rosco de 27 bolitas de colores alrededor del logo (gira despacio)
 const atl=tx(1024,128,(g,w,h)=>{const L='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';g.font='900 74px Arial';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<27;i++){const x=(i%27)*w/27+w/54;g.fillStyle='#ffffff';g.fillText(L[i],x,h/2+4);} });
 const bolaMat=new THREE.ShaderMaterial({uniforms:{map:{value:atl}},vertexShader:`attribute float aL;attribute vec3 aC;varying vec2 vU;varying vec3 vC;varying vec2 vP;void main(){vC=aC;vP=uv;vU=vec2((aL+uv.x)/27.,uv.y);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D map;varying vec2 vU;varying vec3 vC;varying vec2 vP;void main(){float d=length(vP-.5);if(d>.5)discard;vec3 c=vC*(1.15-d*.9)+vec3(.35)*smoothstep(.32,.1,length(vP-vec2(.38,.62)));float l=texture2D(map,vU).r;c=mix(c,vec3(1.),l*.95);gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`});
 const NB=27,bolas=new THREE.InstancedMesh(new THREE.PlaneGeometry(.62,.62),bolaMat,NB);const aL=new Float32Array(NB),aC=new Float32Array(NB*3);const pal=[[1,.36,.7],[.2,.85,.95],[.7,.3,.92]];
 for(let i=0;i<NB;i++){aL[i]=i;aC.set(pal[i%3],i*3);}bolas.geometry.setAttribute('aL',new THREE.InstancedBufferAttribute(aL,1));bolas.geometry.setAttribute('aC',new THREE.InstancedBufferAttribute(aC,3));
 const roscoG=new THREE.Group();roscoG.position.set(0,4.3,-12.1);roscoG.add(bolas);G.add(roscoG);
 const anillo=new THREE.Mesh(new THREE.RingGeometry(3.25,3.4,96),bas('#e6f4ff',{transparent:true,opacity:.75}));anillo.position.set(0,4.3,-12.15);G.add(anillo);
 const colocaRosco=t=>{for(let i=0;i<NB;i++){const a=Math.PI/2-i/NB*Math.PI*2-t*.05;o.position.set(Math.cos(a)*3.0,Math.sin(a)*3.0,0);o.rotation.set(0,0,0);o.updateMatrix();bolas.setMatrixAt(i,o.matrix);}bolas.instanceMatrix.needsUpdate=true;};colocaRosco(0);
 // logo del programa en el centro (lienzo 512x512 del juego: rll16 lo cambia por el logo 3D animado)
 const lt=new THREE.CanvasTexture(logoCanvas);lt.colorSpace=THREE.SRGBColorSpace;const logoP=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.3),bas('#ffffff',{map:lt,transparent:true}));logoP.position.set(0,4.3,-12.05);G.add(logoP);
 // pilares LED laterales y pantallas inclinadas
 const pil=tx(256,1024,(g,w,h)=>led(g,w,h,w*.5,h*.45));const pilM=lam('#0c0c18'),pilF=bas('#ffffff',{map:pil});
 for(const s of[-1,1])for(let i=0;i<2;i++){const p=new THREE.Group();p.add(new THREE.Mesh(new THREE.BoxGeometry(1.6,8.6,.3),pilM));const fp=new THREE.Mesh(new THREE.PlaneGeometry(1.6,8.6),pilF);fp.position.z=.155;p.add(fp);const a=s*(.95+i*.32);p.position.set(Math.sin(a)*13.2,4.3,-Math.cos(a)*13.2);p.rotation.y=-a;G.add(p);}
 // bandas LED «RUEDA LA LETRA» que corren arriba
 const bandT=tx(2048,96,(g,w,h)=>{g.fillStyle='#05050c';g.fillRect(0,0,w,h);g.fillStyle='#ff6aa0';g.fillRect(0,0,w,5);g.fillRect(0,h-5,w,5);g.fillStyle='#ffffff';g.font='900 58px Arial Black,Arial';g.textBaseline='middle';for(let i=0;i<4;i++)g.fillText('RUEDA LA LETRA',30+i*512,h/2+3);});bandT.wrapS=THREE.RepeatWrapping;bandT.repeat.x=-4;
 const band=new THREE.Mesh(new THREE.CylinderGeometry(R-.3,R-.3,.9,72,1,true),bas('#ffffff',{map:bandT,side:THREE.BackSide}));band.position.y=9.1;G.add(band);
 // techo con aros de focos (truss) y haces de luz aditivos
 const LG={heads:new THREE.Group(),linebars:new THREE.Group(),washes:new THREE.Group(),leds:new THREE.Group()};for(const k in LG)G.add(LG[k]);
 const truss=lam('#3a3a48');for(const r of[5,9.5]){const t=new THREE.Mesh(new THREE.TorusGeometry(r,.09,5,64),truss);t.rotation.x=Math.PI/2;t.position.y=10.4;G.add(t);}
 const NH=28,heads=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.2,.32,8),lam('#1a1a24'),NH);for(let i=0;i<NH;i++){const a=i/NH*Math.PI*2,r=i%2?9.5:5;o.position.set(Math.cos(a)*r,10.15,Math.sin(a)*r);o.rotation.set(0,0,0);o.updateMatrix();heads.setMatrixAt(i,o.matrix);}LG.heads.add(heads);
 const beamM=c=>bas(c,{transparent:true,opacity:.11,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});const beamG=new THREE.ConeGeometry(1.3,10,16,1,true);beamG.translate(0,-5,0);
 const beams=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2+.2,r=i%2?9.5:5;const b=new THREE.Mesh(beamG,beamM(i%3===0?'#ff4ad0':i%3===1?'#3ad8ff':'#a070ff'));b.position.set(Math.cos(a)*r,10.1,Math.sin(a)*r);LG.washes.add(b);beams.push(b);}
 const lbM=bas('#bfe6ff');for(const s of[-1,1]){const lb=new THREE.Mesh(new THREE.BoxGeometry(.08,8,.08),lbM);lb.position.set(s*6.2,4.2,-12);LG.linebars.add(lb);}
 const ledI=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,6,4),bas('#ff6ad8'),40);for(let i=0;i<40;i++){const a=i/40*Math.PI*2;o.position.set(Math.cos(a)*(R-.5),8.5,Math.sin(a)*(R-.5));o.rotation.set(0,0,0);o.scale.set(1,1,1);o.updateMatrix();ledI.setMatrixAt(i,o.matrix);}LG.leds.add(ledI);
 // gradas en tres bloques (izquierda, derecha y delante) con asientos azules y público
 const BL=[[-1,-.95],[1,-.95],[0,0]];const filas=5,porF=22;const NS=BL.length*filas*porF;
 const seats=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.45,.45),lam('#2a6ae8'),NS),steps=new THREE.InstancedMesh(new THREE.BoxGeometry(.62,.55,1.0),lam('#121228'),NS);
 const torso=new THREE.InstancedMesh(new THREE.CylinderGeometry(.2,.17,.55,6),lam('#ffffff'),NS),cab=new THREE.InstancedMesh(new THREE.SphereGeometry(.13,8,6),lam('#ffffff'),NS);
 const ropa=['#2a2a3a','#f0f0f0','#c03a3a','#3a6ad0','#e0b040','#3a9a6a','#a03ac0','#e87aa0','#1a1a1a','#8a6a4a'],piel=['#f0c8a0','#d8a878','#a87048','#f4d0b0'];let k=0,np=0;const rnd=(()=>{let s=3;return()=>(s=(s*16807)%2147483647)/2147483647;})();
 for(const [bx,ba] of BL)for(let f=0;f<filas;f++)for(let i=0;i<porF;i++){const base=bx===0?Math.PI:(bx<0?-Math.PI*.5-.1:Math.PI*.5+.1);const a=base+(i/(porF-1)-.5)*(bx===0?1.05:.95);const rr=11+f*.95,y=f*.5;const x=Math.sin(a)*rr,z=-Math.cos(a)*rr;
  o.position.set(x,y+.27,z);o.rotation.set(0,-a+Math.PI,0);o.scale.set(1,1,1);o.updateMatrix();steps.setMatrixAt(k,o.matrix);o.position.y=y+.75;o.updateMatrix();seats.setMatrixAt(k,o.matrix);
  if(rnd()<.86){o.position.set(x*.985,y+1.2,z*.985);o.updateMatrix();torso.setMatrixAt(np,o.matrix);torso.setColorAt(np,new THREE.Color(ropa[Math.floor(rnd()*ropa.length)]));o.position.y=y+1.62;o.updateMatrix();cab.setMatrixAt(np,o.matrix);cab.setColorAt(np,new THREE.Color(piel[Math.floor(rnd()*piel.length)]));np++;}k++;}
 torso.count=np;cab.count=np;G.add(seats,steps,torso,cab);
 // tarima del fondo (final) con los dos atriles negros y aros
 const blanco=lam('#eef3fa');const t1=new THREE.Mesh(new THREE.CylinderGeometry(6,6,.4,48,1,false,-Math.PI*.5,Math.PI),blanco);t1.position.set(0,.2,-9.6);t1.rotation.y=Math.PI;G.add(t1);
 const fil=new THREE.Mesh(new THREE.TorusGeometry(6,.035,4,64,Math.PI),bas('#7fe8ff'));fil.rotation.x=Math.PI/2;fil.position.set(0,.41,-9.6);G.add(fil);
 const atrilF=(x,c)=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.25,20),lam('#101016'));a.position.set(x,1.02,-8.4);G.add(a);const r=new THREE.Mesh(new THREE.TorusGeometry(.44,.045,6,32),bas(c));r.rotation.x=Math.PI/2;r.position.set(x,1.66,-8.4);G.add(r);const sc=new THREE.Mesh(new THREE.CircleGeometry(.26,20),bas(c));sc.position.set(x,1.2,-7.97);G.add(sc);};
 atrilF(-1.7,'#3af0ff');atrilF(1.7,'#d050ff');
 // mesas de los equipos: blancas, curvas, con franja LED (turquesa izquierda, morado derecha) y tres concursantes
 const eq=[];for(const s of[-1,1]){const c=s<0?'#2ad8f0':'#c04ae8';const g=new THREE.Group();g.position.set(s*5.3,0,-2.6);g.rotation.y=-s*.62;G.add(g);
  const mesa=new THREE.Mesh(new THREE.BoxGeometry(4.4,1.05,.9),blanco);mesa.position.set(0,.53,.45);g.add(mesa);
  const tapa=new THREE.Mesh(new THREE.BoxGeometry(4.6,.08,1.1),lam('#ffffff'));tapa.position.set(0,1.08,.45);g.add(tapa);
  const fr=new THREE.Mesh(new THREE.PlaneGeometry(4.3,.16),bas(c));fr.position.set(0,.82,.905);g.add(fr);const fr2=new THREE.Mesh(new THREE.PlaneGeometry(4.3,.05),bas(c));fr2.position.set(0,.12,.905);g.add(fr2);
  const ps=[];for(let i=0;i<3;i++){const p=persona({ropa:[s<0?'#e8f4f8':'#f0e8f4','#202838','#5a3a6a'][i],pelo:['#3a2a1a','#8a5a2a','#1a1a1a'][i],mujer:i===1});p.position.set((i-1)*1.4,0,-.15);g.add(p);ps.push(p);
   const pul=new THREE.Mesh(new THREE.CylinderGeometry(.16,.18,.12,16),bas(c));pul.position.set((i-1)*1.4,1.17,.6);g.add(pul);}
  eq.push({g,ps,c});}
 // atril de cristal y presentador (pelo canoso, americana beige)
 const atr=new THREE.Mesh(new THREE.CylinderGeometry(.5,.55,1.1,24),lam('#8ad0ff',{transparent:true,opacity:.45}));atr.position.set(0,.55,-1.0);G.add(atr);
 const atrT=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.05,24),bas('#bfe6ff',{transparent:true,opacity:.45}));atrT.position.set(0,1.12,-1.0);G.add(atrT);
 const host=persona({ropa:'#c8b49a',pantalon:'#3a3a44',pelo:'#d8d8d8'});host.position.set(0,0,-1.75);G.add(host);
 fusiona(G,new Set([host,roscoG,logoP,wall,LG.washes,LG.leds,LG.linebars,LG.heads]));
 const RT=ledT;
 const CAMS={plato:[[0,5.2,12.5],[0,2.6,-7]],general:[[0,7.5,14],[0,1.5,-5]],publico:[[1.6,2.4,1.8],[-5.5,1.4,-3.2]],cantando:[[0,3.2,6.5],[0,1.2,-3]],
  fondo_rueda:[[0,2.7,-3.2],[0,3.3,-12]],fondo_rueda_rojo:[[0,2.7,-3.5],[0,3.3,-12]],host:[[0,2.1,2.6],[0,1.75,-1.5]],equipos:[[-1.6,2.4,1.8],[5.5,1.4,-3.2]],rueda:[[0,2.7,-3.2],[0,3.3,-12]]};
 let auto=true;
 const P={S,host,LG,eq,luz(k,on){if(k==='auto'){auto=on;return;}if(LG[k])LG[k].visible=on;},get auto(){return auto;},CAMS,
  rojo(on){wall.material.map=RT[on?1:0];},gesto:false,
  tick(t){bandT.offset.x=(t*.01)%1;colocaRosco(t);if(auto){beams.forEach((b,i)=>{b.rotation.z=Math.sin(t*.6+i)*.35;b.rotation.x=Math.cos(t*.5+i*1.7)*.25;});LG.leds.visible=(Math.floor(t*2)%4)!==3;}
   lt.needsUpdate=false;const a=host.userData.arms;if(a){const k=this.gesto?1:0;a[0].rotation.x=k?-1.1+Math.sin(t*3)*.5:-.1;a[1].rotation.x=k?-1.1+Math.cos(t*3)*.5:-.1;}
   eq.forEach((e,j)=>e.ps.forEach((p,i)=>{p.rotation.y=Math.sin(t*.7+i+j*2)*.08;}));}};
 return P;}
