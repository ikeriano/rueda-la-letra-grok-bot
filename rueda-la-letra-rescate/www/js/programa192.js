// 1.9.2: the WHOLE-programme opening follows the selected programme logo.
// The approved prueba191 scenes, original logos and autopromos are NOT modified.
// These are real WebGL scenes, not video playback. Sources/status are explicit:
// a historical family reference does not prove a separate official RLL opening.
import * as THREE from './three.module.min.js';
import {ALFABETO192 as FREDOKA} from './programa192_fonts.js';
import {crearLogo3D} from './rll17_logos.js';
import {crearCabecera3D} from './rll16_cab.js';
import {crearClip3D} from './clip3d.js';
export const PROGRAMAS192={
 1:{family:'telecinco',duration:16.8,audio:'cab_telecinco',name:'Esfera naranja y blanca',reference:'https://www.youtube.com/watch?v=IhmFa6dk1Gs',status:'3D recreation of referenced 2018 sequence; RLL logo adaptation'},
 2:{inventada:true,family:'letras',duration:17.8,audio:'programa192_letras',name:'Esfera de letras flotantes',reference:'https://www.youtube.com/watch?v=o19JNZlxJsI',status:'historical letter-sphere family; BLUE RLL adaptation, exact official blue opening not verified'},
 3:{family:'anillos',duration:8.7,audio:'programa192_anillos',name:'Anillos con rosco',reference:'https://www.youtube.com/watch?v=Cpb-drSpBdk',status:'3D recreation of referenced ring-era sequence; RLL logo adaptation'},
 4:{family:'telecinco',duration:16.8,audio:'cab_telecinco',name:'Esfera naranja y blanca (variante)',reference:'https://www.youtube.com/watch?v=IhmFa6dk1Gs',status:'same official family as logo 1, retaining the selected variant'},
 5:{family:'programa_original',duration:15,audio:'programa192_original',name:'Rueda la letra · original',reference:'https://www.youtube.com/watch?v=m98oVp4gtF4',status:'existing shot-by-shot 3D recreation of Iker programme opening retained'},
 6:{family:'anillos',duration:8.7,audio:'programa192_anillos',name:'Anillos (variante)',reference:'https://www.youtube.com/watch?v=Cpb-drSpBdk',status:'same official family as logo 3, retaining the selected variant'},
 7:{inventada:true,family:'letras',duration:17.8,audio:'programa192_letras',name:'Esfera de letras plateadas',reference:'https://www.youtube.com/watch?v=o19JNZlxJsI',status:'historical letter-sphere family; SILVER/BLUE RLL adaptation, exact official variant not verified'},
 8:{inventada:true,family:'rueda_adaptada',duration:12.8,audio:'cab_rueda_bumper',name:'La Rueda · adaptación',reference:null,status:'adaptation of existing RLL bumper for final-round logo; no official WHOLE-programme opening verified'}
};
export function programaInfo192(id){id=Number(id);if(!PROGRAMAS192[id])id=5;return {logoId:id,...PROGRAMAS192[id]};}
const sm=(a,b,t)=>{const x=THREE.MathUtils.clamp((t-a)/(b-a),0,1);return x*x*(3-2*x);};
const AB='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
const GC=new Map();
function glyph(ch){if(GC.has(ch))return GC.get(ch);const f=FREDOKA.g[ch],p=new THREE.ShapePath();
 for(const c of f.c){if(c[0]==='M')p.moveTo(c[1],c[2]);else if(c[0]==='L')p.lineTo(c[1],c[2]);else if(c[0]==='Q')p.quadraticCurveTo(c[1],c[2],c[3],c[4]);else if(c[0]==='C')p.bezierCurveTo(c[1],c[2],c[3],c[4],c[5],c[6]);}
 const g=new THREE.ExtrudeGeometry(p.toShapes(false),{depth:FREDOKA.upm*.18,bevelEnabled:true,bevelThickness:FREDOKA.upm*.025,bevelSize:FREDOKA.upm*.015,bevelSegments:1,curveSegments:3});g.scale(1/FREDOKA.upm,1/FREDOKA.upm,1/FREDOKA.upm);g.center();GC.set(ch,g);return g;}
function gradient(colors){const c=document.createElement('canvas');c.width=1024;c.height=576;const g=c.getContext('2d'),r=g.createRadialGradient(600,260,20,520,300,650);r.addColorStop(0,colors[0]);r.addColorStop(.4,colors[1]);r.addColorStop(1,colors[2]);g.fillStyle=r;g.fillRect(0,0,1024,576);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
function wrap(o,p){o.programa=p;return o;}
export function crearPrograma192(id,logoCanvas){const p=programaInfo192(id);id=p.logoId;
 if(p.family==='telecinco')return wrap(crearCabecera3D('telecinco',id),p);
 if(p.family==='rueda_adaptada')return wrap(crearCabecera3D('bumper',id),p);
 if(id===5){
 // A legacy TV-overlay logo preference must never substitute a different mark for selected logo 5.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const c=crearClip3D(canvas),image=new Image();let imageReady=false;
 const fill=()=>{canvas.getContext('2d').clearRect(0,0,512,512);canvas.getContext('2d').drawImage(image,0,0,512,512);c.R.traverse(o=>{for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m?.map?.image===canvas)m.map.needsUpdate=true;});imageReady=true;};
 image.onload=fill;image.src='img/logo.png';if(image.complete&&image.naturalWidth)fill();
 c.set('cabecera');let T=0;return wrap({logoSource:'img/logo.png',get logoImageReady(){return imageReady;},reset(){T=0;c.set('cabecera');},update(dt,a){T+=dt;c.update(T,a);},render(R){R.render(c.R,c.C);},get t(){return T;}},p);}
 const L=crearLogo3D(id),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(46,16/9,.1,160);C.position.set(0,0,14);
 S.background=gradient(id===7?['#81d9ff','#1882e9','#073e9e']:['#4bb9ff','#1656d7','#081d74']);
 S.add(new THREE.AmbientLight('#ffffff',1.3));const light=new THREE.DirectionalLight('#ffffff',2.1);light.position.set(-3,5,9);S.add(light);
 const side=new THREE.MeshPhongMaterial({color:id===7?'#a9d5ed':'#3363b1',shininess:100,specular:'#ffffff'}),white=new THREE.MeshPhongMaterial({color:'#ffffff',shininess:100,specular:'#ffffff'}),orange=new THREE.MeshPhongMaterial({color:'#ff7c28',shininess:80});
 let seed=192+id;const rng=()=>((seed=seed*16807%2147483647)/2147483647);let T=0;
 const D=[],meshes=[],obj=new THREE.Object3D(),N=324;
 if(p.family==='letras')for(let k=0;k<27;k++){const m=new THREE.InstancedMesh(glyph(AB[k]),[white,side],N/27);m.frustumCulled=false;S.add(m);meshes.push(m);for(let j=0;j<N/27;j++)D.push({m,j,a:rng()*Math.PI*2,r:rng(),z:rng(),s:.55+rng()*.7,rx:rng()*6,ry:rng()*6,speed:rng()*.7+.4,n:D.length});}
 const giant=new THREE.Mesh(glyph(p.family==='anillos'?'R':'A'),[white,p.family==='anillos'?orange:side]);S.add(giant);
 const arcs=[];for(let k=0;k<3;k++){const m=new THREE.Mesh(new THREE.TorusGeometry(3+k*1.6,.035+k*.015,6,100,Math.PI*1.7),new THREE.MeshBasicMaterial({color:k===1?'#ffffff':'#ff8b25',transparent:true,opacity:.85}));m.rotation.set(.3+k*.2,.2,k);m.position.z=-2-k;S.add(m);arcs.push(m);}
 const wm=L.S.children[L.S.children.length-1];let hero=false;
 function init(){L.reset();for(let k=0;k<40;k++)L.update(.1,16/9);}
 init();
 function update(dt,a){T+=dt;C.aspect=a;C.updateProjectionMatrix();L.update(dt,a);L.C.aspect=a;L.C.updateProjectionMatrix();L.C.position.set(0,0,12);L.C.lookAt(0,0,0);wm.visible=true;
  if(p.family==='anillos'){
   hero=true;const title=T>=4.1&&T<6.05||T>=8.05;wm.visible=title;
   if(T<2.4){const k=sm(0,2.4,T);L.C.position.set(3-k*2.5,-1+k*.8,4.5+k*5);L.C.lookAt(1.2,0,-3);L.C.rotation.z=.18*(1-k);}
   else if(T<4.1){L.C.position.set(-1.4,1.1,9);L.C.lookAt(.5,0,-3);}
   else if(T>=6.05&&T<8.05){const k=sm(6.05,8.05,T);L.C.position.set(4.2-k,2.4-k*.8,4.5);L.C.lookAt(2,1,-3);L.C.rotation.z=-.16;}
   giant.visible=T>=2.35&&T<4.1;const k=(T-2.35)/1.75;giant.position.set(1.7-k*4,.3,-2+k*10);giant.scale.setScalar(4.2);giant.rotation.set(.1,Math.sin(k*Math.PI)*.5,-.05);
   arcs.forEach(m=>m.visible=false);S.background=null;
  }else{
   hero=T>=4.2&&T<6.1||T>=11.85;
   const gather=sm(8.7,11.8,T),ga=Math.PI*(3-Math.sqrt(5));
   for(const d of D){const yy=1-2*(d.n+.5)/N,rr=Math.sqrt(1-yy*yy),sa=d.n*ga+T*.5;
    const z=-65+((d.z*80+T*14*d.speed)%78),aa=d.a+T*.6,r=2+d.r*8;
    const bx=Math.cos(aa)*r,by=Math.sin(aa)*r*.7;
    obj.position.set(THREE.MathUtils.lerp(bx,Math.cos(sa)*rr*3.4,gather),THREE.MathUtils.lerp(by,yy*3.4,gather),THREE.MathUtils.lerp(z,Math.sin(sa)*rr*3.4,gather));obj.scale.setScalar(d.s);obj.rotation.set(d.rx+T*d.speed,d.ry+T*.5,0);obj.updateMatrix();d.m.setMatrixAt(d.j,obj.matrix);}
   meshes.forEach(m=>m.instanceMatrix.needsUpdate=true);
   giant.visible=T<2.5;giant.position.set(-2.8+T*.5,.2,4-T*4);giant.rotation.set(.15,T*.8,-.1);giant.scale.setScalar(4.5);
   arcs.forEach((m,k)=>{m.visible=T<4.2||T>=6.1&&T<11.85;m.rotation.z=T*(k%2?.5:-.35)+k;m.rotation.y=.3+Math.sin(T*.3+k)*.4;});
   if(T>=15.8){const k=sm(15.8,p.duration,T);L.C.position.z=12-k*6;L.C.rotation.z=k*.1;}
  }
 }
 function render(R){if(hero){R.render(L.S,L.C);if(p.family==='anillos'&&giant.visible){const ac=R.autoClear;R.autoClear=false;R.clearDepth();R.render(S,C);R.autoClear=ac;}}else R.render(S,C);}
 return wrap({update,render,reset(){T=0;init();},get t(){return T;},S,C},p);
}
