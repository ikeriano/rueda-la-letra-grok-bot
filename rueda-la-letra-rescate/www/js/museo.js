// Museo de Rueda la letra: sala 3D para pasear. Solo datos sacados de los vídeos de Iker (programas del 20/09/2026 y 11/10/2026) y de sus fotos.
import * as THREE from './three.module.min.js';import {cv,atril,letraGigante,persona} from './set3d.js';
function placa(tit,lineas){return cv(512,320,(g,w,h)=>{g.fillStyle='#10104a';g.fillRect(0,0,w,h);g.strokeStyle='#3af0ff';g.lineWidth=8;g.strokeRect(6,6,w-12,h-12);
  g.fillStyle='#ffd23a';g.font='900 40px Arial';g.textAlign='center';g.fillText(tit,w/2,62);g.fillStyle='#fff';g.font='600 25px Arial';lineas.forEach((l,i)=>g.fillText(l,w/2,118+i*38));});}
export function crearMuseo(logo){const S=new THREE.Scene();S.background=new THREE.Color('#0a0a20');S.fog=new THREE.Fog('#0a0a20',18,40);
  S.add(new THREE.HemisphereLight('#ffffff','#504080',2.4));
  const suelo=new THREE.Mesh(new THREE.PlaneGeometry(36,22),new THREE.MeshLambertMaterial({map:cv(512,512,(g,w,h)=>{g.fillStyle='#1a1450';g.fillRect(0,0,w,h);g.strokeStyle='rgba(90,200,255,.5)';g.lineWidth=4;for(let k=20;k<380;k+=36){g.beginPath();g.arc(w/2,h/2,k,0,7);g.stroke();}})}));suelo.rotation.x=-Math.PI/2;S.add(suelo);
  const pm=new THREE.MeshLambertMaterial({color:'#5a3ad8',emissive:'#2a1080',emissiveIntensity:.5});
  for(const [x,z,ry,w] of [[0,-11,0,36],[0,11,Math.PI,36],[-18,0,Math.PI/2,22],[18,0,-Math.PI/2,22]]){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,7),pm);p.position.set(x,3.5,z);p.rotation.y=ry;S.add(p);}
  const items=[];const add=(obj,x,z,ry,tit,lin)=>{const g=new THREE.Group();g.add(obj);const pl=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.5),new THREE.MeshBasicMaterial({map:placa(tit,lin)}));pl.position.set(0,1,1.6);pl.rotation.x=-.35;g.add(pl);
    const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.4,.5,24),new THREE.MeshLambertMaterial({color:'#e8ecff'}));ped.position.y=.25;g.add(ped);g.position.set(x,0,z);g.rotation.y=ry;S.add(g);items.push(g);};
  const lt=logo?new THREE.CanvasTexture(logo):null;if(lt)lt.colorSpace=THREE.SRGBColorSpace;
  const lg=new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({map:lt,transparent:true,side:THREE.DoubleSide}));lg.position.y=2.4;
  add(lg,-12,-7,0,'EL LOGO',['Rueda la letra: el logo de la','pantalla del plató y de la','cabecera, con su anillo de bolitas']);
  const at=new THREE.Group();const a1=atril('#3af0ff'),a2=atril('#ff5cf0');a1.position.x=-.6;a2.position.x=.6;a1.position.y=a2.position.y=.5;at.add(a1,a2);
  add(at,-6,-7,0,'LOS ATRILES',['Los dos atriles del plató,','uno azul y uno rosa, sobre la','tarima de cristal ante la pantalla']);
  const rd=new THREE.Group();const L='ABCDEFGHIJLMNÑOPQRSTUVXYZ';for(let i=0;i<L.length;i++){const t=cv(64,64,g=>{g.fillStyle='#1d6ae0';g.beginPath();g.arc(32,32,30,0,7);g.fill();g.fillStyle='#fff';g.font='900 36px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(L[i],32,34);});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t}));const a=i/L.length*Math.PI*2;s.position.set(Math.sin(a)*1.3,2.2+Math.cos(a)*1.3,0);s.scale.setScalar(.38);rd.add(s);}
  add(rd,0,-7,0,'LA RUEDA',['La prueba final: una rueda','de letras, de la A a la Z,','tras la puerta del logo']);
  const pr=[['LA OPORTUNIDAD',['10 letras, 5 segundos','y rebote']],['¡HE DICHO!',['¿Qué famoso lo dijo?']],['CANTANDO ESPERO',['Pulsa y adivina','la canción']],['CON DOS PALABRAS',['Pistas de','dos palabras']],['PALABRAS OCULTAS',['Formar palabras','con 16 sílabas']]];
  pr.forEach(([t,l],i)=>{const txt=letraGigante('ABCDE'[0]);txt.visible=false;const c=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.8),new THREE.MeshBasicMaterial({map:cv(512,160,(g,w,h)=>{g.fillStyle='#8a3ad8';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='900 52px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2);}),side:THREE.DoubleSide}));c.position.y=2.2;
    add(c,-14+i*7,7,Math.PI,t,['Prueba del programa:',...l]);});
  const sob=persona({ropa:'#c8d4ea',pantalon:'#2c3550',pelo:'#c8c8c8',esc:1.1});sob.position.y=.5;add(sob,6,-7,0,'EL PRESENTADOR',['Carlos Sobera presenta','el programa en Telecinco','(figura con cara inventada)']);
  // línea de tiempo en la pared derecha
  const tl=new THREE.Mesh(new THREE.PlaneGeometry(14,5),new THREE.MeshBasicMaterial({map:cv(1024,366,(g,w,h)=>{g.fillStyle='#0c0c30';g.fillRect(0,0,w,h);g.fillStyle='#ffd23a';g.font='900 44px Arial';g.textAlign='center';g.fillText('LÍNEA DE TIEMPO (vídeos de Iker)',w/2,56);
    g.strokeStyle='#3af0ff';g.lineWidth=8;g.beginPath();g.moveTo(80,170);g.lineTo(w-80,170);g.stroke();
    [[250,'20/09/2026','Programa nº 14','#RuedaLaLetra14'],[770,'11/10/2026','Programa nº 35','#RuedaLaLetra35 · Telecinco']].forEach(([x,a,b,c])=>{g.fillStyle='#ff5cf0';g.beginPath();g.arc(x,170,18,0,7);g.fill();g.fillStyle='#fff';g.font='900 34px Arial';g.fillText(a,x,240);g.font='600 28px Arial';g.fillText(b,x,284);g.fillText(c,x,322);});})}));
  tl.position.set(17.9,3.2,0);tl.rotation.y=-Math.PI/2;S.add(tl);
  const C=new THREE.PerspectiveCamera(65,1,.1,100);const st={x:0,z:6,yaw:0,pitch:0,keys:{}};
  return {S,C,st,update(dt,asp){const k=st.keys,sp=4*dt;let f=(k.f?1:0)-(k.b?1:0),r=(k.r?1:0)-(k.l?1:0);st.yaw+=((k.tl?1:0)-(k.tr?1:0))*1.6*dt;
      st.x+=(-Math.sin(st.yaw)*f+Math.cos(st.yaw)*r)*sp;st.z+=(-Math.cos(st.yaw)*f-Math.sin(st.yaw)*r)*sp;st.x=Math.max(-16.5,Math.min(16.5,st.x));st.z=Math.max(-9.5,Math.min(9.5,st.z));
      C.aspect=asp;C.updateProjectionMatrix();C.position.set(st.x,1.7,st.z);C.rotation.set(st.pitch,st.yaw,0,'YXZ');rd.rotation.z+=dt*.3;}};}
