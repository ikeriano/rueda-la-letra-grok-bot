// Cabeceras 3D (recreación de las del programa): bolitas y letras volando + título
import * as THREE from './three.module.min.js';
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const COLS=['#3bd17a','#38a8ff','#a85cff','#ff5cc0','#ffd23a','#ffffff'];
export function crearCab(){
  const S=new THREE.Scene();const C=new THREE.PerspectiveCamera(60,1,.1,200);
  const bg=new THREE.Mesh(new THREE.SphereGeometry(90,16,10),new THREE.MeshBasicMaterial({side:THREE.BackSide,map:cv(256,256,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'#1236d8');r.addColorStop(.5,'#2a7bff');r.addColorStop(1,'#7a2bd9');g.fillStyle=r;g.fillRect(0,0,w,h);})}));S.add(bg);
  S.add(new THREE.HemisphereLight('#ffffff','#6040c0',1.6));
  const N=140,balls=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshLambertMaterial(),N);
  const col=new THREE.Color();const B=[];for(let i=0;i<N;i++){balls.setColorAt(i,col.set(COLS[i%5]));B.push({a:Math.random()*6.28,r:3+Math.random()*14,z:-Math.random()*80,s:.25+Math.random()*.6,v:.6+Math.random()});}
  S.add(balls);
  const LET='RUEDALAETRSBCMGHÑ';const lets=[];
  for(let i=0;i<26;i++){const t=cv(128,128,(g)=>{g.fillStyle='#ffffff';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.fillStyle='#1d4fe0';g.beginPath();g.arc(64,64,50,0,7);g.fill();g.fillStyle='#fff';g.font='900 70px T,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(LET[i%LET.length],64,68);});
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t}));s.userData={a:Math.random()*6.28,r:2+Math.random()*9,z:-Math.random()*60,v:.8+Math.random()};S.add(s);lets.push(s);}
  // anillo de bolitas para el logo
  const RN=36,ringB=new THREE.InstancedMesh(new THREE.SphereGeometry(.32,10,8),new THREE.MeshLambertMaterial(),RN);for(let i=0;i<RN;i++)ringB.setColorAt(i,col.set(COLS[i%5]));S.add(ringB);
  const title=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false}));S.add(title);
  const disco=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.2,.5,40),new THREE.MeshLambertMaterial({color:'#2a2ab8'}));disco.rotation.x=Math.PI/2;S.add(disco);
  const o=new THREE.Object3D();let T0=0,cfg=null;
  function tituloTex(lines,img){return cv(1024,512,(g,w,h)=>{if(img){g.drawImage(img,w/2-250,h/2-250,500,500);return;}
    g.textAlign='center';g.textBaseline='middle';const n=lines.length;
    lines.forEach((l,i)=>{const fs=l.small?90:(n>2?120:150);g.font='900 '+fs+'px T,Arial';const y=h/2+(i-(n-1)/2)*(n>2?125:165);
      g.lineJoin='round';g.lineWidth=26;g.strokeStyle='#2a1680';g.strokeText(l.t,w/2,y+8);g.lineWidth=14;g.strokeStyle='#5a2bd9';g.strokeText(l.t,w/2,y);g.fillStyle='#fff';g.fillText(l.t,w/2,y);});});}
  return {S,C,
    start(c){cfg=c;T0=performance.now();title.material.map=tituloTex(c.lines,c.img);title.material.needsUpdate=true;
      title.scale.set(0,0,1);disco.visible=!!c.disco;ringB.visible=!!c.ring;},
    update(t,aspect){C.aspect=aspect;C.updateProjectionMatrix();
      const k=Math.min(1,t/1.6);C.position.set(Math.sin(t*.4)*1.5,Math.cos(t*.3),14);C.lookAt(0,0,0);
      for(let i=0;i<N;i++){const b=B[i];const z=((b.z+t*28*b.v)%80+80)%80-70;o.position.set(Math.cos(b.a+t*.5)*b.r,Math.sin(b.a+t*.5)*b.r,z*(1-k*.6));o.scale.setScalar(b.s);o.updateMatrix();balls.setMatrixAt(i,o.matrix);}
      balls.instanceMatrix.needsUpdate=true;
      for(const s of lets){const u=s.userData;const z=((u.z+t*22*u.v)%60+60)%60-50;s.position.set(Math.cos(u.a-t*.6)*u.r,Math.sin(u.a-t*.6)*u.r*.7,z);s.scale.setScalar(1.3);s.material.rotation=Math.sin(t+u.a)*.4;}
      const tt=Math.max(0,(t-(cfg.tIn||1.3))/0.6);const sc=tt>=1?1+Math.sin((t-(cfg.tIn||1.3))*2)*.02:(tt*1.15-(tt>0.8?(tt-0.8)*0.75:0));
      const W=cfg.img?9:12;title.scale.set(W*sc,W*.5*sc,1);title.position.set(0,0,2);title.rotation.y=(1-Math.min(1,tt))*1.2;
      disco.scale.setScalar(Math.min(1,tt));disco.position.z=1.6;disco.rotation.z=t;
      if(ringB.visible){for(let i=0;i<RN;i++){const a=i/RN*Math.PI*2+t*.8;const r=5*Math.min(1,tt)+ (1-Math.min(1,tt))*12;o.position.set(Math.cos(a)*r,Math.sin(a)*r,2.2);o.scale.setScalar(1);o.updateMatrix();ringB.setMatrixAt(i,o.matrix);}ringB.instanceMatrix.needsUpdate=true;}
    }};
}
