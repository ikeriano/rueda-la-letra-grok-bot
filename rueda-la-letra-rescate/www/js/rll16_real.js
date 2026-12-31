// Rueda la letra 1.6 · Plató REAL de Rueda la letra (Telecinco) replicado a partir de las fotos de Iker (rueda/photos.jpg).
// Plató circular: dos bandas LED negras con «RUEDA LA LETRA», pared salmón con círculos oscuros, gradas de asientos azules,
// pantalla grande de anillos morado‑turquesa‑verde con el logo, paneles laterales con letras sueltas, dos aros colgados
// (turquesa y morado), línea dorada, tarima blanca con escalones y dos atriles negros de la final, mesas curvas de los
// equipos con atriles cilíndricos y suelo LED brillante con remolinos verdes y morados. Low‑poly para el Redmi A2.
import * as THREE from './three.module.min.js';
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=2;return t;}
const bas=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
const lam=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
const LET='ABCDEFGHIJLMNÑOPQRSTUVXYZ';
function anillos(g,w,h,cx,cy){const r=g.createRadialGradient(cx,cy,10,cx,cy,Math.max(w,h)*.75);r.addColorStop(0,'#2ad8c8');r.addColorStop(.35,'#2a9ae8');r.addColorStop(.7,'#9a3ae8');r.addColorStop(1,'#c43ad0');g.fillStyle=r;g.fillRect(0,0,w,h);
 for(let k=24;k<Math.max(w,h)*1.1;k+=26){g.strokeStyle=k%52?'rgba(255,255,255,.35)':'rgba(120,255,200,.55)';g.lineWidth=k%78?3:6;g.beginPath();g.ellipse(cx,cy,k*1.15,k*.85,0,0,7);g.stroke();}}
function letrasSueltas(g,w,h,n,seed){let s=seed;const r=()=>{s=(s*9301+49297)%233280;return s/233280;};g.font='bold 22px Arial';g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<n;i++)g.fillText(LET[Math.floor(r()*LET.length)],r()*w,r()*h);}
export function construirReal(opts){opts=opts||{};const G=new THREE.Group();const R=14.5;const screens=[];
 // suelo LED: remolinos verdes y morados con letras, brillante
 const fl=cv(1024,1024,(g,w,h)=>{g.fillStyle='#070a22';g.fillRect(0,0,w,h);const c=w/2;for(let a=0;a<2;a++)for(let i=0;i<260;i++){const t=i/260*14,rr=12+i*1.9;g.fillStyle=a?'rgba(170,60,230,.55)':'rgba(40,230,160,.5)';g.beginPath();g.arc(c+Math.cos(t+a*Math.PI)*rr,c+Math.sin(t+a*Math.PI)*rr,7+i*.05,0,7);g.fill();}
  g.strokeStyle='rgba(90,200,255,.35)';g.lineWidth=3;for(let k=60;k<520;k+=55){g.beginPath();g.arc(c,c,k,0,7);g.stroke();}
  g.save();g.translate(c,c+260);g.font='900 120px Arial Black,Arial';g.textAlign='center';g.fillStyle='rgba(255,255,255,.18)';g.scale(1,-1);g.fillText('RUEDA LA LETRA',0,0);g.restore();letrasSueltas(g,w,h,70,7);});
 const floor=new THREE.Mesh(new THREE.CircleGeometry(R,64),bas('#ffffff',{map:fl}));floor.rotation.x=-Math.PI/2;G.add(floor);
 // pared cilíndrica: abajo oscura, bandas LED y pared salmón con círculos
 const wall=cv(2048,512,(g,w,h)=>{g.fillStyle='#0b0b1a';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h*.42);gr.addColorStop(0,'#ff8a5a');gr.addColorStop(1,'#ff6a8a');g.fillStyle=gr;g.fillRect(0,0,w,h*.42);
  g.fillStyle='#2a1a2a';for(let i=0;i<70;i++){const x=(i*97)%w,y=12+(i*53)%(h*.36);g.beginPath();g.arc(x,y,6+(i%3)*4,0,7);g.fill();}
  g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=3;for(let i=0;i<6;i++){g.beginPath();g.arc(i*w/6+w/12,h*.42,w/14,Math.PI,2*Math.PI);g.stroke();}});
 wall.wrapS=THREE.RepeatWrapping;wall.repeat.x=2;
 const W=new THREE.Mesh(new THREE.CylinderGeometry(R,R,10,64,1,true),bas('#ffffff',{map:wall,side:THREE.BackSide}));W.position.y=5;G.add(W);
 const band=(y,h,bg,fg,rep,rr)=>{const t=cv(2048,96,(g,w,hh)=>{g.fillStyle=bg;g.fillRect(0,0,w,hh);g.fillStyle='#ff6aa0';g.fillRect(0,0,w,5);g.fillRect(0,hh-5,w,5);g.fillStyle=fg;g.font='900 58px Arial Black,Arial';g.textBaseline='middle';for(let i=0;i<4;i++)g.fillText('RUEDA LA LETRA',30+i*512,hh/2+3);});t.wrapS=THREE.RepeatWrapping;t.repeat.x=rep;
  const m=new THREE.Mesh(new THREE.CylinderGeometry(rr||R-.2,rr||R-.2,h,64,1,true),bas('#ffffff',{map:t,side:THREE.BackSide}));m.position.y=y;G.add(m);return t;};
 const b1=band(7.1,.9,'#05050c','#ffffff',3),b2=band(5.9,.9,'#05050c','#ffffff',3,R-.6);
 // techo oscuro con focos
 const ceil=new THREE.Mesh(new THREE.CircleGeometry(R,48),bas('#06060e'));ceil.rotation.x=Math.PI/2;ceil.position.y=9.9;G.add(ceil);
 const spots=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,6,4),bas('#dfe8ff'),60),o=new THREE.Object3D();for(let i=0;i<60;i++){const a=i/60*Math.PI*2,r=4+(i%4)*2.6;o.position.set(Math.cos(a)*r,9.7,Math.sin(a)*r);o.updateMatrix();spots.setMatrixAt(i,o.matrix);}G.add(spots);
 // gradas: asientos azules en tres filas alrededor (delante y a los lados)
 const N=3*58,seats=new THREE.InstancedMesh(new THREE.BoxGeometry(.55,.5,.5),lam('#2a6ae8'),N);let k=0;
 const step=new THREE.InstancedMesh(new THREE.BoxGeometry(1,.5,1.1),lam('#14142a'),N);
 for(let r=0;r<3;r++)for(let i=0;i<58;i++){const a=Math.PI*.18+i/57*Math.PI*1.64,rr=10.6+r*1.15,y=.25+r*.55;const x=Math.sin(a)*rr,z=Math.cos(a)*rr;
  o.position.set(x,y+.45,z);o.rotation.set(0,a+Math.PI,0);o.updateMatrix();seats.setMatrixAt(k,o.matrix);o.position.set(x,y,z);o.updateMatrix();step.setMatrixAt(k,o.matrix);k++;}
 G.add(seats,step);
 // pantalla grande del fondo (anillos + logo) y paneles laterales con letras
 const logo=new Image();const scrC=document.createElement('canvas');scrC.width=1024;scrC.height=576;const scrT=new THREE.CanvasTexture(scrC);scrT.colorSpace=THREE.SRGBColorSpace;
 const pintaPant=()=>{const g=scrC.getContext('2d');anillos(g,1024,576,512,300);g.fillStyle='rgba(255,255,255,.9)';letrasSueltas(g,1024,576,10,3);if(logo.complete&&logo.naturalWidth)g.drawImage(logo,512-170,300-170,340,340);scrT.needsUpdate=true;};
 logo.onload=pintaPant;logo.src=opts.logo||'img/logo.png';pintaPant();
 const pant=new THREE.Mesh(new THREE.PlaneGeometry(10,5.6),bas('#ffffff',{map:scrT}));pant.position.set(0,3.9,-10.6);G.add(pant);screens.push(pant);
 const sideT=cv(256,512,(g,w,h)=>{anillos(g,w,h,w*.5,h*.55);letrasSueltas(g,w,h,10,11);});
 for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(3.6,6.6),bas('#ffffff',{map:sideT}));p.position.set(s*7.4,4.2,-9.6);p.rotation.y=-s*.38;G.add(p);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(.35,7.4,.35),lam('#101018'));fr.position.set(s*5.25,3.8,-10.4);G.add(fr);}
 const top=new THREE.Mesh(new THREE.BoxGeometry(10.8,.5,.4),lam('#101018'));top.position.set(0,6.95,-10.4);G.add(top);
 const oro=new THREE.Mesh(new THREE.BoxGeometry(9.4,.05,.05),bas('#ffcf50'));oro.position.set(0,6.75,-10.2);G.add(oro);
 for(const [x,c] of[[-1.9,'#3af0ff'],[1.9,'#d050ff']]){const r=new THREE.Mesh(new THREE.TorusGeometry(1.15,.06,6,48),bas(c));r.position.set(x,7.7,-9.8);r.scale.y=.42;G.add(r);}
 // tarima blanca con escalones y los dos atriles negros de la final
 const st=lam('#e8eef6');const t1=new THREE.Mesh(new THREE.BoxGeometry(11,.45,3),st);t1.position.set(0,.22,-8.6);G.add(t1);
 const t2=new THREE.Mesh(new THREE.BoxGeometry(11.6,.22,.7),st);t2.position.set(0,.11,-6.8);G.add(t2);
 const edge=new THREE.Mesh(new THREE.BoxGeometry(11,.04,.06),bas('#bff8ff'));edge.position.set(0,.46,-7.1);G.add(edge);
 const atr=(x,z,c,y)=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.25,20),lam('#101016'));a.position.set(x,(y||0)+.62,z);G.add(a);
  const sc=new THREE.Mesh(new THREE.CircleGeometry(.28,20),bas(c));sc.position.set(x,(y||0)+.85,z+.43);G.add(sc);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.44,.04,6,32),bas(c));ring.rotation.x=Math.PI/2;ring.position.set(x,(y||0)+1.26,z);G.add(ring);};
 atr(-1.6,-8.6,'#3af0ff',.45);atr(1.6,-8.6,'#d050ff',.45);
 // tarima angular blanca (forma de V) del centro y atril del presentador de cristal
 for(const s of[-1,1]){const v=new THREE.Mesh(new THREE.BoxGeometry(7,.3,.9),st);v.position.set(s*3.1,.15,-3.2);v.rotation.y=s*.32;G.add(v);}
 const host=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,1.15,24),lam('#5aa8ff',{transparent:true,opacity:.55}));host.position.set(0,.58,-1.6);G.add(host);
 const hostTop=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,.06,24),bas('#cfefff'));hostTop.position.set(0,1.18,-1.6);G.add(hostTop);
 // mesas curvas de los equipos (azul a la izquierda, morado a la derecha) con tres atriles cada una
 for(const s of[-1,1]){const c=s<0?'#2ad0e0':'#c03ad0';const m=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,.9,32,1,true,s<0?Math.PI*.15:-Math.PI*.55,Math.PI*.4),lam('#141428',{side:THREE.DoubleSide}));m.position.set(s*3.6,.45,-2.6);G.add(m);
  const l=new THREE.Mesh(new THREE.TorusGeometry(3.4,.04,4,32,Math.PI*.4),bas(c));l.rotation.x=Math.PI/2;l.rotation.z=(s<0?Math.PI*.35:-Math.PI*.95)+Math.PI;l.position.set(s*3.6,.92,-2.6);G.add(l);
  for(let i=0;i<3;i++)atr(s*(5.2+i*.9),-4.6+i*1.4,c);}
 // barandilla de cristal del fondo de las gradas
 const rail=new THREE.Mesh(new THREE.CylinderGeometry(10,10,1,48,1,true,Math.PI*.2,Math.PI*1.6),lam('#9ad8ff',{transparent:true,opacity:.18,side:THREE.DoubleSide}));rail.position.y=.5;G.add(rail);
 const CAMS={plato:[[0,4.2,8.5],[0,3.4,-9]],general:[[0,7.5,11.5],[0,1.5,-4]],host:[[0,2.4,2.2],[0,1.8,-2]],rueda:[[0,2.8,-2],[0,2.6,-9.5]],publico:[[-4,4,-6],[6,1.5,9]],cantando:[[-7.5,3.2,1],[3,1,-4.6]],atriles:[[0,2.4,-3.5],[0,1.4,-8.6]],equipos:[[6,3,4],[-4,1,-3]]};
 // puntos donde se colocan las personas en cada cámara (x,y,z)
 const SPOTS={plato:[0,0,-5.6],general:[0,0,-4.6],host:[0,0,-1.2],rueda:[0,.45,-8.2],publico:[3,0,4],cantando:[-1,0,-3.2],atriles:[0,.45,-8],equipos:[-3,0,-1.5]};
 const tick=t=>{b1.offset.x=(t*.012)%1;b2.offset.x=(-t*.009)%1;};
 return {G,CAMS,SPOTS,screens,pantalla:pant,tick};}
