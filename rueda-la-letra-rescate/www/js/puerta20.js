// RLL 2.0 pre2 · LA PUERTA de La Rueda recreada de los fotogramas reales (rueda_faltan_cosas.mp4 75-83,5 s):
// plató oscuro morado/magenta, hileras de bombillas doradas a los lados, suelo reflectante, puerta doble de neón turquesa
// (dos hojas con resplandor interior), atriles turquesa y rosa en primer término; la puerta se abre y aparece el escenario final.
import * as THREE from './three.module.min.js';
export function crearPuerta20(cv,q){
 const lo=q==='baja';const R=new THREE.WebGLRenderer({canvas:cv,antialias:!lo,powerPreference:'low-power'});R.setPixelRatio(lo?.75:Math.min(1.5,devicePixelRatio||1));R.outputColorSpace=THREE.SRGBColorSpace;
 const S=new THREE.Scene();S.background=new THREE.Color('#12061e');S.fog=new THREE.Fog('#12061e',18,46);const C=new THREE.PerspectiveCamera(50,16/9,.1,80);
 S.add(new THREE.AmbientLight('#7a3a9a',.7));const key=new THREE.PointLight('#ff4fd8',2.2,30);key.position.set(0,6,-6);S.add(key);
 const W=new THREE.Group();S.add(W);// mundo real (se refleja)
 const M=(c,o={})=>new THREE.MeshPhongMaterial({color:c,shininess:80,...o}),B=(c,op=1)=>new THREE.MeshBasicMaterial({color:c,transparent:op<1,opacity:op});
 // paredes laterales moradas en diagonal (como el pasillo real) y fondo
 for(const sx of [-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(.3,7,30),M('#3a1450',{emissive:'#1a0628'}));w.position.set(sx*7.5,3.5,-12);w.rotation.y=sx*.12;W.add(w);
  // bombillas doradas en dos hileras
  const N=lo?22:34,bm=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,8,6),B('#ffcf5a'),N*2),o=new THREE.Object3D();
  for(let i=0;i<N*2;i++){const r=i%2,k=Math.floor(i/2);{const z=1-k*.85;o.position.set(sx*(7.15+Math.sin(.12)*(z+12)),5.6+r*.6,z);}o.updateMatrix();bm.setMatrixAt(i,o.matrix);}W.add(bm);
  // gradas oscuras con público (siluetas)
  const st=new THREE.Mesh(new THREE.BoxGeometry(3,2.4,14),M('#1a0a26'));st.position.set(sx*5.2,1.2,-2);W.add(st);
  const pc=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.18,.3,3,6),M('#2a1838'),24);for(let i=0;i<24;i++){o.position.set(sx*(4.4+(i%3)*.7),2.75+(i%3)*.25,2-Math.floor(i/3)*1.6);o.updateMatrix();pc.setMatrixAt(i,o.matrix);}W.add(pc);}
 const back=new THREE.Mesh(new THREE.PlaneGeometry(16,8),M('#2a0e3c',{emissive:'#14061e'}));back.position.set(0,4,-32);W.add(back);
 // puerta doble de neón turquesa: dos hojas separadas, marco neón y franja interior luminosa
 const door=new THREE.Group();door.position.set(0,0,-25.8);W.add(door);const leaves=[];
 const gc=document.createElement('canvas');gc.width=64;gc.height=256;{const g=gc.getContext('2d');g.fillStyle='#04121a';g.fillRect(0,0,64,256);g.fillStyle='#0a2a3a';g.fillRect(4,4,56,248);for(const x of [10,28,46]){const G=g.createLinearGradient(x,0,x+8,0);G.addColorStop(0,'rgba(80,240,255,.2)');G.addColorStop(.5,'#9ffcff');G.addColorStop(1,'rgba(80,240,255,.2)');g.fillStyle=G;g.fillRect(x,6,8,244);}}
 const gt=new THREE.CanvasTexture(gc);gt.colorSpace=THREE.SRGBColorSpace;
 for(const sx of [-1,1]){const L=new THREE.Group();const p=new THREE.Mesh(new THREE.PlaneGeometry(1.9,5.6),new THREE.MeshBasicMaterial({map:gt}));p.position.set(sx*1.0,2.9,0);L.add(p);
  const fr=new THREE.Mesh(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.9,5.6)),new THREE.LineBasicMaterial({color:'#5ef4ff'}));fr.position.copy(p.position);L.add(fr);
  for(const dx of [-.92,.92]){const b=new THREE.Mesh(new THREE.BoxGeometry(.07,5.6,.07),B('#7af8ff'));b.position.set(sx*1.0+dx,2.9,.02);L.add(b);}
  door.add(L);leaves.push([L,sx]);}
 const lint=new THREE.Mesh(new THREE.BoxGeometry(4.4,.08,.08),B('#7af8ff'));lint.position.y=5.75;door.add(lint);
 // detrás: escenario final (pantalla circular LA RUEDA morada y 2 atriles)
 const fc=document.createElement('canvas');fc.width=fc.height=256;/* pre3: pantalla final con el logo LA RUEDA gigante */{const g=fc.getContext('2d');const G=g.createRadialGradient(128,128,10,128,128,128);G.addColorStop(0,'#ffffff');G.addColorStop(.25,'#c86cff');G.addColorStop(.6,'#6a2ad8');G.addColorStop(1,'#1a0a40');g.fillStyle=G;g.fillRect(0,0,256,256);g.strokeStyle='rgba(120,240,255,.8)';g.lineWidth=4;for(let r=30;r<128;r+=22){g.beginPath();g.arc(128,128,r,0,6.3);g.stroke();}g.textAlign='center';g.lineJoin='round';g.font='900 30px Arial';g.lineWidth=7;g.strokeStyle='#1a3aa8';g.fillStyle='#fff';g.strokeText('LA',128,104);g.fillText('LA',128,104);g.font='900 58px Arial';g.lineWidth=10;g.strokeText('RUEDA',128,160);g.fillText('RUEDA',128,160);}
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(6,6),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(fc)}));scr.position.set(0,3.2,-29);W.add(scr);
 for(const [x,c] of [[-1.2,'#36d6ff'],[1.2,'#ff4fc8']]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.3,.35,1.1,14),M(c,{emissive:c,emissiveIntensity:.5}));a.position.set(x,.55,-28);W.add(a);}
 // atriles en primer término (turquesa izq., rosa dcha.) con aro de luz
 for(const [x,c] of [[-2.6,'#2ee0ff'],[2.6,'#ff58d0']]){const g=new THREE.Group();const body=new THREE.Mesh(new THREE.CylinderGeometry(.55,.62,1.2,20),M(c,{emissive:c,emissiveIntensity:.35}));body.position.y=.6;g.add(body);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.08,20),M('#e8e0f0'));top.position.y=1.24;g.add(top);const ring=new THREE.Mesh(new THREE.TorusGeometry(.62,.035,6,32),B(c));ring.rotation.x=Math.PI/2;ring.position.y=.05;g.add(ring);g.position.set(x,0,2.5);W.add(g);}
 // suelo reflectante: el mundo duplicado y volteado bajo un suelo semitransparente
 const Rf=W.clone();Rf.scale.y=-1;S.add(Rf);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(16,40),new THREE.MeshBasicMaterial({color:'#160822',transparent:true,opacity:.72}));floor.rotation.x=-Math.PI/2;floor.position.set(0,.001,-12);S.add(floor);
 // pasarela con forma de V rosa en el suelo (como la real) y foco blanco
 const vm=B('#c040e0',.8);for(const sx of [-1,1]){const s=new THREE.Mesh(new THREE.PlaneGeometry(.18,9),vm);s.rotation.x=-Math.PI/2;s.rotation.z=sx*.5;s.position.set(sx*1.9,.01,-6);S.add(s);}
 const beams=[];const bt=document.createElement('canvas');bt.width=32;bt.height=128;{const g=bt.getContext('2d');const G=g.createLinearGradient(0,0,0,128);G.addColorStop(0,'rgba(255,255,255,.0)');G.addColorStop(1,'rgba(255,255,255,.55)');g.fillStyle=G;g.fillRect(0,0,32,128);}
 for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.ConeGeometry(.9,12,12,1,true),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(bt),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));b.position.set((i%2?1:-1)*(3+Math.floor(i/2)*1.3),6,-10-Math.floor(i/2)*5);b.rotation.z=(i%2?-1:1)*.35;S.add(b);beams.push(b);}
 const sm=(a,b,t)=>{const k=Math.min(1,Math.max(0,(t-a)/(b-a)));return k*k*(3-2*k);};
 let T=0;function update(dt){T+=dt;// 0-2 pasillo con atriles · 2-6 travelling hacia la puerta (bombillas) · 5.6 se abre · 6-8.5 entra en el escenario final
  const o=sm(5.4,7.2,T);leaves.forEach(([L,sx])=>L.position.x=sx*o*2.4);Rf.children.forEach(()=>{});
  Rf.traverse(()=>{});// los hijos del reflejo se sincronizan copiando la posición de las hojas
  const rd=Rf.children[W.children.indexOf(door)];if(rd)rd.children.forEach((L,i)=>{if(leaves[i])L.position.x=leaves[i][0].position.x;});
  const k=sm(1.6,8.4,T);C.position.set(Math.sin(T*.3)*.4*(1-k),1.6+.9*(1-sm(0,2,T))+.2*k,8.5-k*25);C.lookAt(0,2.2+.6*k,-26);
  beams.forEach((b,i)=>{b.material.opacity=.16+.08*Math.sin(T*3+i);b.rotation.z=(i%2?-1:1)*(.35+.15*Math.sin(T*.8+i));});
  key.intensity=2.2+o*3;R.setSize(cv.clientWidth,cv.clientHeight,false);C.aspect=cv.clientWidth/Math.max(1,cv.clientHeight);C.updateProjectionMatrix();R.render(S,C);}
 return {dur:8.5,update,dispose(){try{R.dispose();R.forceContextLoss();}catch(e){}}};
}
