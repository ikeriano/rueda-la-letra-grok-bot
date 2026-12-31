// Plató 3D de Rueda la letra (low-poly, sin sombras) recreado de las fotos y del vídeo
import * as THREE from './three.module.min.js';
export const P={};
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const LET='ABCDEFGHIJLMNÑOPQRSTUVXYZ';
function texSuelo(){return cv(1024,1024,(g,w,h)=>{
  const cx=w/2,cy=h/2;g.fillStyle='#120a3a';g.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){const r=40+i*18;g.lineWidth=7;g.strokeStyle=i%2?'#2fe0a0':'#a040ff';g.globalAlpha=.85;
    g.beginPath();g.arc(cx,cy,r,i*.45,i*.45+Math.PI*(1+(i%3)*.3));g.stroke();}
  g.globalAlpha=1;const gr=g.createRadialGradient(cx,cy,30,cx,cy,520);gr.addColorStop(0,'#5d2bff55');gr.addColorStop(1,'#00000000');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.font='bold 44px T,Arial';g.textAlign='center';g.textBaseline='middle';
  for(let i=0;i<LET.length;i++){const a=i/LET.length*Math.PI*2,r=470;g.save();g.translate(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.rotate(a+Math.PI/2);g.fillStyle=i%2?'#7dffcf':'#d7a6ff';g.fillText(LET[i],0,0);g.restore();}
});}
function texPared(){return cv(1024,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ff7a3d');gr.addColorStop(1,'#ff4f7a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<60;i++){g.fillStyle='#2a0a2a';g.globalAlpha=.85;const x=(i*97)%w,y=20+(i*53)%(h-60),r=5+(i%4)*3;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
  g.globalAlpha=1;g.strokeStyle='#fff';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.arc(128+i*256,h+120,200,Math.PI*1.15,Math.PI*1.85);g.stroke();}});}
function texBanda(){return cv(2048,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#10b7b0');gr.addColorStop(1,'#0a5a8a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#fff';g.font='900 64px T,Arial';g.textBaseline='middle';for(let i=0;i<4;i++)g.fillText('RUEDA LA LETRA',40+i*512,h/2+4);});}
function texPantalla(logo){return cv(1024,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#7a2bd9');gr.addColorStop(.5,'#1d3fd0');gr.addColorStop(1,'#13b49a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=1;i<14;i++){g.strokeStyle=i%2?'#8ff5ff88':'#e6a8ff77';g.lineWidth=4;g.beginPath();g.arc(w/2,h/2,i*34,0,7);g.stroke();}
  g.fillStyle='#ffffffaa';g.font='bold 26px T';const L='AXMBCDEFGQZ';for(let i=0;i<L.length;i++)g.fillText(L[i],60+((i*233)%900),40+((i*151)%430));
  if(logo)g.drawImage(logo,w/2-170,h/2-170,340,340);});}
function texLateral(){return cv(512,768,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#c03cff');gr.addColorStop(1,'#1fd0b0');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=1;i<12;i++){g.strokeStyle='#ffffff55';g.lineWidth=5;g.beginPath();g.arc(w*.2,h/2,i*40,0,7);g.stroke();}});}
function persona(cam,piel,pelo,alto){const G=new THREE.Group();const m=c=>new THREE.MeshLambertMaterial({color:c});
  const cu=new THREE.Mesh(new THREE.CylinderGeometry(.2,.27,.72,8),m(cam));cu.position.y=1.0;G.add(cu);
  const pi=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.64,6),m('#23233a'));pi.position.set(-.1,.32,0);G.add(pi);const p2=pi.clone();p2.position.x=.1;G.add(p2);
  const ca=new THREE.Mesh(new THREE.SphereGeometry(.15,10,8),m(piel));ca.position.y=1.53;G.add(ca);
  const ey=new THREE.Mesh(new THREE.SphereGeometry(.022,6,4),m('#111'));ey.position.set(-.055,1.55,.135);G.add(ey);const e2=ey.clone();e2.position.x=.055;G.add(e2);
  const pe=new THREE.Mesh(new THREE.SphereGeometry(.158,10,6,0,Math.PI*2,0,Math.PI*.5),m(pelo));pe.position.y=1.56;G.add(pe);
  const br=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.62,6),m(cam));br.position.set(-.27,1.0,0);br.rotation.z=.15;G.add(br);const b2=br.clone();b2.position.x=.27;b2.rotation.z=-.15;G.add(b2);
  if(alto)G.scale.setScalar(alto);return G;}
export function crearPlato(canvas,calidad){
  const R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'low-power',alpha:false});
  P.R=R;P.setCalidad=q=>{R.setPixelRatio(Math.min(window.devicePixelRatio||1,q==='alta'?1.5:q==='media'?1.2:.85));};P.setCalidad(calidad);
  R.shadowMap.enabled=false;
  const S=new THREE.Scene();S.background=new THREE.Color('#06082a');P.S=S;
  const C=new THREE.PerspectiveCamera(50,1,.1,120);P.C=C;
  S.add(new THREE.HemisphereLight('#bcd0ff','#402060',1.1));const dl=new THREE.DirectionalLight('#ffffff',1.2);dl.position.set(3,8,6);S.add(dl);
  // suelo LED
  const fl=new THREE.Mesh(new THREE.CircleGeometry(15,40),new THREE.MeshBasicMaterial({map:texSuelo()}));fl.rotation.x=-Math.PI/2;S.add(fl);
  // tarima central blanca
  const ring=new THREE.Mesh(new THREE.RingGeometry(3.6,4.0,40),new THREE.MeshBasicMaterial({color:'#e8f4ff'}));ring.rotation.x=-Math.PI/2;ring.position.y=.02;S.add(ring);
  // pared naranja con círculos y banda LED
  const pw=new THREE.Mesh(new THREE.CylinderGeometry(16,16,7,40,1,true,Math.PI*.55,Math.PI*1.9),new THREE.MeshBasicMaterial({map:texPared(),side:THREE.BackSide}));pw.material.map.wrapS=THREE.RepeatWrapping;pw.material.map.repeat.x=-3;pw.position.y=7;S.add(pw);
  const bt=texBanda();bt.wrapS=THREE.RepeatWrapping;bt.repeat.x=-3;
  const bd=new THREE.Mesh(new THREE.CylinderGeometry(15.6,15.6,1.1,40,1,true),new THREE.MeshBasicMaterial({map:bt,side:THREE.BackSide}));bd.position.y=4.6;S.add(bd);P.banda=bt;
  const bd2=new THREE.Mesh(new THREE.CylinderGeometry(15.7,15.7,.8,40,1,true),new THREE.MeshBasicMaterial({map:bt,side:THREE.BackSide}));bd2.position.y=9.8;S.add(bd2);
  // gradas azules del público (instanciadas)
  const seatG=new THREE.BoxGeometry(.5,.4,.5),seatM=new THREE.MeshLambertMaterial({color:'#2f7bff'});
  const tierM=new THREE.MeshLambertMaterial({color:'#1a2a7a'});const N=150;
  const seats=new THREE.InstancedMesh(seatG,seatM,N),heads=new THREE.InstancedMesh(new THREE.SphereGeometry(.15,6,5),new THREE.MeshLambertMaterial({color:'#e8b896'}),N),bods=new THREE.InstancedMesh(new THREE.BoxGeometry(.38,.5,.25),new THREE.MeshLambertMaterial({color:'#ffffff'}),N);
  const o=new THREE.Object3D();let k=0;const col=new THREE.Color();
  for(let row=0;row<4;row++){const r=11+row*1.0,y=.2+row*.6;
    const tr=new THREE.Mesh(new THREE.CylinderGeometry(r+.5,r+.5,.6,40,1,true,Math.PI*.62,Math.PI*1.76),tierM);tr.position.y=y;S.add(tr);
    for(let i=0;i<38&&k<N;i++){const a=Math.PI*.66+i/37*Math.PI*1.68;const x=Math.sin(a)*r,z=Math.cos(a)*r;
      o.position.set(x,y+.5,z);o.rotation.set(0,a+Math.PI,0);o.updateMatrix();seats.setMatrixAt(k,o.matrix);
      o.position.y=y+.95;o.updateMatrix();bods.setMatrixAt(k,o.matrix);bods.setColorAt(k,col.setHSL((k*.137)%1,.55,.55));
      o.position.y=y+1.35;o.updateMatrix();heads.setMatrixAt(k,o.matrix);k++;}}
  seats.count=bods.count=heads.count=k;S.add(seats,bods,heads);
  // pantalla gigante del fondo con el logo en el círculo de bolitas
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(11,5.5),new THREE.MeshBasicMaterial({map:texPantalla(null)}));scr.position.set(0,3.6,-9.5);S.add(scr);P.scr=scr;
  const lat=texLateral();for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(4,6),new THREE.MeshBasicMaterial({map:lat}));m.position.set(s*7.6,3.6,-8.2);m.rotation.y=-s*.5;S.add(m);}
  // aros de luz azul y morado sobre la pantalla
  for(const [x,c] of[[-1.6,'#36d0ff'],[1.6,'#c06cff']]){const t=new THREE.Mesh(new THREE.TorusGeometry(.9,.07,6,30),new THREE.MeshBasicMaterial({color:c}));t.position.set(x,7.0,-9.3);t.scale.y=.45;S.add(t);}
  // atriles negros de la final (delante de la pantalla)
  const atrM=new THREE.MeshLambertMaterial({color:'#15151c'});P.atril={};
  for(const [n,x,c] of[['b',-1.5,'#36d0ff'],['p',1.5,'#c06cff']]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.15,14),atrM);a.position.set(x,.58,-6.2);S.add(a);
    const l=new THREE.Mesh(new THREE.TorusGeometry(.43,.04,6,20),new THREE.MeshBasicMaterial({color:c}));l.rotation.x=Math.PI/2;l.position.set(x,1.12,-6.2);S.add(l);
    const l2=l.clone();l2.position.y=.06;S.add(l2);P.atril[n]=new THREE.Vector3(x,0,-6.2);}
  const tar=new THREE.Mesh(new THREE.BoxGeometry(6,.25,2.6),new THREE.MeshLambertMaterial({color:'#dfe9ff'}));tar.position.set(0,.12,-6.4);S.add(tar);
  // mesas de los equipos (curvas, azul y morado) con pulsadores
  P.mesa={};
  for(const [n,s,c] of[['b',-1,'#1aa8c8'],['p',1,'#8b3ee0']]){const m=new THREE.Mesh(new THREE.CylinderGeometry(5.8,5.8,.9,20,1,true,s<0?Math.PI*1.18:Math.PI*.52,Math.PI*.3),new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));m.position.set(0,.45,1.5);S.add(m);
    const top=new THREE.Mesh(new THREE.RingGeometry(5.4,6.2,20,1,s<0?Math.PI*.32:Math.PI*1.68-Math.PI*.3,Math.PI*.3),new THREE.MeshLambertMaterial({color:'#e8f4ff',side:THREE.DoubleSide}));top.rotation.x=-Math.PI/2;top.position.set(0,.92,1.5);S.add(top);}
  // personas
  const piel=['#f0c8a0','#d9a477','#f3d2b5','#c98d62'];
  P.host=persona('#c8b08a','#efc39e','#d8d8d8',1.05);P.host.position.set(0,0,-1.4);S.add(P.host);
  const hp=new THREE.Mesh(new THREE.CylinderGeometry(.35,.45,1.05,12),new THREE.MeshLambertMaterial({color:'#dfe9ff'}));hp.position.set(0,.52,-.95);S.add(hp);
  P.gente={};
  const pos=(s,i)=>{const a=(s<0?Math.PI*1.27:Math.PI*.73)+(s<0?-1:1)*i*.11;return new THREE.Vector3(Math.sin(a)*6.6,0,Math.cos(a)*6.6+1.5);};
  const team=[['b',-1,['#bff5c8','#3b6fd8','#f2f2f2']],['p',1,['#4a5a3a','#e8d24a','#222244']]];
  for(const [n,s,cols] of team){P.gente[n]=[];for(let i=0;i<3;i++){const p=persona(cols[i],piel[(i+(s>0?2:0))%4],['#2a1a10','#7a4a20','#111'][i]);const v=pos(s,i);p.position.copy(v);p.lookAt(0,0,0);S.add(p);P.gente[n].push(p);
    const bt=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.3,10),new THREE.MeshLambertMaterial({color:'#77777f'}));const bv=v.clone().multiplyScalar(.9);bt.position.set(bv.x,1.05,bv.z*.95+.1);S.add(bt);
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.04,10),new THREE.MeshBasicMaterial({color:n==='b'?'#36d0ff':'#ff4fd0'}));cap.position.set(bt.position.x,1.22,bt.position.z);S.add(cap);}}
  // planos de cámara calculados sobre las posiciones reales
  const up=(v,y)=>new THREE.Vector3(v.x,y,v.z);
  const fr=(v,d,y)=>{const c=new THREE.Vector3(0,0,1.5).sub(v).setY(0).normalize();return [v.x+c.x*d,y,v.z+c.z*d];};
  for(const [n,k1,k2] of[['b','jugador','equipoB'],['p','rival','equipoP']]){const g=P.gente[n];const v=g[0].position;PLANOS[k1]=[fr(v,2.3,1.75),[v.x,1.4,v.z]];
    const m=g[1].position;PLANOS[k2]=[fr(m,4.6,2.3),[m.x,1.2,m.z]];}
  // focos (sprites luminosos)
  const sm=new THREE.SpriteMaterial({map:cv(64,64,(g)=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.3,'#bfe0ff');r.addColorStop(1,'#bfe0ff00');g.fillStyle=r;g.fillRect(0,0,64,64);}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  for(let i=0;i<14;i++){const s=new THREE.Sprite(sm);const a=i/14*Math.PI*2;s.position.set(Math.sin(a)*9,11,Math.cos(a)*9);s.scale.setScalar(1.4);S.add(s);}
  P.ponerLogo=img=>{scr.material.map=texPantalla(img);scr.material.needsUpdate=true;};
  return P;}
// planos de cámara
export const PLANOS={
  general:[[0,5.2,12.5],[0,1.2,-3]],
  aereo:[[0,10,9],[0,0,-2]],
  host:[[0,1.75,2.2],[0,1.55,-1.4]],
  equipoB:[[2.2,1.8,2.6],[-5.8,1.2,-1.5]],
  equipoP:[[-2.2,1.8,2.6],[5.8,1.2,-1.5]],
  jugador:[[-2.6,1.7,-0.2],[-5.7,1.45,-1.2]],
  rival:[[2.6,1.7,-0.2],[5.7,1.45,-1.2]],
  final:[[0,2.2,0.5],[0,1.8,-8]],
  duelo:[[0,1.5,-2.5],[0,1.3,-6.6]],
  finalB:[[-1.5,1.55,-4.6],[-1.5,1.45,-6.2]],
  finalP:[[1.5,1.55,-4.6],[1.5,1.45,-6.2]],
};
