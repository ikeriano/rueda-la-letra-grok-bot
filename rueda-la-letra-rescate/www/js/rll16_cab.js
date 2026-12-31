// Rueda la letra 1.6 · Cabeceras 3D: «telecinco» (plano a plano como la cabecera de Pasapalabra en Telecinco),
// «original» (cabecera de Rueda la letra) y «bumper» (cortinilla). El logo final es el que se elija para cada cabecera.
import * as THREE from './three.module.min.js';
import {atlas,matFichas,fichas} from './rll16_logos.js';import {crearLogo3D} from './rll17_logos.js';
import {construirReal} from './rll16_real.js';
// plató real 3D compartido (para el zoom final al plató y los planos de estudio de la cortinilla)
let PLATO=null;function plato(){if(!PLATO){const P=construirReal({logo:'img/logo.png'});P.S=new THREE.Scene();P.S.background=new THREE.Color('#05050c');P.S.add(new THREE.HemisphereLight('#ffffff','#402a70',2.4));const dl=new THREE.DirectionalLight('#fff',1.2);dl.position.set(3,9,6);P.S.add(dl);P.S.add(P.G);P.C=new THREE.PerspectiveCamera(50,16/9,.1,300);PLATO=P;}return PLATO;}
// letras gigantes extruidas que pasan rozando la cámara
const gtx={};function letraTex(ch,col){const k=ch+col;if(!gtx[k]){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.font='900 230px "Arial Black",Arial';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(ch,128,140);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;gtx[k]=t;}return gtx[k];}
function gigantes(S,list){const G=list.map(e=>{const g=new THREE.Group();const base=new THREE.Color(e.col);for(let k=0;k<9;k++){const c=base.clone().multiplyScalar(k?0.55-k*.03:1);const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:letraTex(e.ch,'#ffffff'),color:c,transparent:true,depthWrite:k===0,side:THREE.DoubleSide,alphaTest:.3}));m.position.z=-k*.035;g.add(m);}g.renderOrder=2;S.add(g);g.visible=false;return {g,e};});
 return t=>{for(const {g,e} of G){const p=(t-e.t0)/(e.t1-e.t0);g.visible=p>=0&&p<=1;if(!g.visible)continue;const q=e.ease?1-Math.pow(1-p,3):p;g.position.set(e.a[0]+(e.b[0]-e.a[0])*q,e.a[1]+(e.b[1]-e.a[1])*q,e.a[2]+(e.b[2]-e.a[2])*q);g.rotation.set((e.r||[0,0,0])[0]*(1-q)+.15,(e.r||[0,0,0])[1]*(1-q)+(e.ry||0)*q,(e.r||[0,0,0])[2]*(1-q));g.scale.setScalar(e.s||3);}};}
// composición del zoom: la cabecera se acerca y se abre sobre el plató
function compo(){const S=new THREE.Scene(),C=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const m=new THREE.ShaderMaterial({uniforms:{A:{value:null},B:{value:null},k:{value:0},asp:{value:1.78},rot:{value:.5},disco:{value:1}},depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D A,B;uniform float k,asp,rot,disco;varying vec2 v;
 void main(){vec2 p=v-.5;p.x*=asp;float z=1.+k*k*6.;float c=cos(rot*k),s=sin(rot*k);vec2 q=mat2(c,-s,s,c)*p/z;q.x/=asp;q+=.5;
  vec4 a=vec4(0.);float bl=k*.09;for(int i=0;i<8;i++){float f=1.-bl*float(i)/7.;a+=texture2D(A,(q-.5)*f+.5);}a/=8.;
  vec4 b=texture2D(B,v);float r=length(p),rad=mix(9.,.36*z,disco);float al=(1.-smoothstep(rad-.012,rad+.012,r))*(1.-smoothstep(.62,1.,k));
  gl_FragColor=mix(b,a,al);
  #include <colorspace_fragment>
 }`});S.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),m));return {S,C,m};}
let RTA=null,RTB=null;function rts(R){const v=R.getDrawingBufferSize(new THREE.Vector2());if(!RTA||RTA.width!==v.x||RTA.height!==v.y){if(RTA){RTA.dispose();RTB.dispose();}RTA=new THREE.WebGLRenderTarget(v.x,v.y);RTB=new THREE.WebGLRenderTarget(v.x,v.y);}}

const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
function fondoTex(stops){const c=cv(256,144),g=c.getContext('2d');const gr=g.createRadialGradient(128,72,6,128,72,170);stops.forEach((s,i)=>gr.addColorStop(i/(stops.length-1),s));g.fillStyle=gr;g.fillRect(0,0,256,144);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
function glowTex(){const c=cv(128,128),g=c.getContext('2d');const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(220,240,255,.8)');gr.addColorStop(1,'rgba(120,190,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);}
// capa a pantalla completa (destello / cortinilla)
function capa(){const S=new THREE.Scene(),C=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthTest:false}));S.add(m);return {S,C,m};}
export const CABS3D={telecinco:{n:'Cabecera Telecinco',dur:16.8,aud:'cab_telecinco'},original:{n:'Cabecera original de Rueda la letra',dur:20.4,aud:'cab_rueda_original'},bumper:{n:'Cortinilla (bumper) de Rueda la letra',dur:12.8,aud:'cab_rueda_bumper'}};
export function crearCabecera3D(tipo,logoId){
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(55,16/9,.1,400);const fl=capa();let T=0;const rnd=(()=>{let s=77;return()=>(s=(s*16807)%2147483647)/2147483647;})();
 const glow=glowTex();
 let logo=null,tLogo=0;const nuevoLogo=o=>{logo=crearLogo3D(logoId,o);};
 let fx=null;const upd=[];let flash=t=>0,usaLogo=t=>false;
 const S2=new THREE.Scene(),C2=new THREE.PerspectiveCamera(55,16/9,.1,400);C2.position.set(0,0,14);let zoom=null;const O='#ff7a12',W='#f4f6fa';
 if(tipo==='telecinco'){
  S.background=fondoTex(['#3a8cff','#0d4fd8','#062a8a']);nuevoLogo({lados:1,tLados:.9});tLogo=11.6;
  // 600 letras en cubos: naranja, blanco y azul marino (como en la cabecera de Telecinco)
  const N=600,geo=new THREE.BoxGeometry(.5,.5,.22),mat=matFichas(atlas('900 50px Arial'));const cols=[['#ff7a12','#ffffff'],['#f4f6fa','#ff7a12'],['#14286e','#ffffff']];
  const D=[];const im=fichas(geo,N,mat,(i,o,c,t)=>{const k=i%3===0?0:i%3===1?1:(rnd()<.5?2:0);c.set(cols[k][0]);t.set(cols[k][1]);
   D.push({a:rnd()*Math.PI*2,r:rnd(),z:rnd(),s:rnd(),rx:rnd()*6,ry:rnd()*6,sp:(rnd()-.5)*4});return {l:Math.floor(rnd()*27),d:0};});S.add(im);mat.uniforms.pop.value=99;
  // aros naranjas y blancos inclinados + cometa blanco
  const aros=new THREE.Group();S.add(aros);const aroM=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
  const AR=[[0xff8a1a,7,.22],[0xffffff,5.5,.12],[0xff8a1a,9,.16],[0xbfe6ff,4,.1]].map(([c,r,w],i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,w,8,90,Math.PI*1.6),aroM(c));m.rotation.set(1.1+i*.3,.5*i,i);aros.add(m);return m;});
  const com=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));com.scale.set(4,4,1);S.add(com);
  const cola=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:glow,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));S.add(cola);
  const anillo=new THREE.Mesh(new THREE.TorusGeometry(3.2,.12,10,90),aroM(0xffffff));S.add(anillo);
  const o=new THREE.Object3D(),ga=Math.PI*(3-Math.sqrt(5));
  upd.push(t=>{C.position.set(0,0,14);C.lookAt(0,0,0);C.rotation.z=0;
   for(let i=0;i<N;i++){const d=D[i];let x,y,z;
    if(t<4){const f=(t-.4)*0.9+d.z*1.2;z=-70+((f*38+d.s*90)%90);const r=2+d.r*9;x=Math.cos(d.a)*r;y=Math.sin(d.a)*r*.7;}            // vuelan hacia la cámara
    else if(t<9.2){const k=t-4;const ang=d.a+k*(1.6+d.s)+d.z*12;const zz=-80+((d.z*80+k*22)%84);const rr=2.2+d.r*1.5+Math.max(0,(zz+20)*.02);x=Math.cos(ang)*rr*(1+zz*-.004);y=Math.sin(ang)*rr;z=zz;}  // túnel / vórtice
    else{const y0=1-2*(i+.5)/N,rr=Math.sqrt(1-y0*y0),a=i*ga+(t-9.2)*.8;const gx=Math.cos(a)*rr*3,gy=y0*3,gz=Math.sin(a)*rr*3;const k=sm(9.2,11.4,t);
     const bx=Math.cos(d.a)*(4+d.r*14),by=Math.sin(d.a)*(3+d.r*8),bz=-10+d.z*20;x=bx+(gx-bx)*k;y=by+(gy-by)*k;z=bz+(gz-bz)*k;}
    o.position.set(x,y,z);o.rotation.set(d.rx+t*d.sp,d.ry+t*d.sp*.7,0);o.updateMatrix();im.setMatrixAt(i,o.matrix);}
   im.instanceMatrix.needsUpdate=true;im.visible=t<11.8;
   const ra=sm(2.2,2.8,t)*(1-sm(6.2,6.8,t));AR.forEach((m,i)=>{m.material.opacity=ra*.9;m.rotation.z=t*(i%2?1.4:-1.1);m.position.z=-6+i*2;});
   const ca=sm(2.6,2.9,t)*(1-sm(4.0,4.4,t));const cp=(t-2.6)/1.8;com.position.set(-12+cp*24,7-cp*13,2);com.material.opacity=ca;cola.material.opacity=ca*.7;cola.position.copy(com.position).add(new THREE.Vector3(-3,1.6,-.1));cola.scale.set(7,.6,1);cola.rotation.z=-.5;
   anillo.material.opacity=sm(6.3,6.7,t)*(1-sm(7.6,8,t))+sm(8.8,9.1,t)*(1-sm(9.4,9.7,t));anillo.scale.setScalar(1+(t-6.3)*.12);anillo.rotation.x=1.2-(t>8.7?1:0);});
  flash=t=>Math.max(sm(.3,.55,t)*(1-sm(.6,1.3,t)),.85*sm(9.4,9.55,t)*(1-sm(9.6,9.9,t)),sm(11.6,11.85,t)*(1-sm(11.9,12.4,t))*.9);
  usaLogo=t=>t>=11.85;
  const gi=gigantes(S2,[['P',O,.6,1.5,[-2,1,-8],[-7,2,13],3.2],['S',W,.8,1.7,[2.5,-1,-10],[7,-3,13],3],['A',O,1.1,1.9,[1,2.5,-9],[4,6,13],3.4],
   ['A',O,1.8,2.7,[3,2,-12],[9,4,13],3.6],['L',O,2.1,3.0,[-3,-2,-12],[-9,-4,13],3.6],['B',W,2.5,3.3,[-1,2,-12],[-5,6,13],3],
   ['V',W,4.3,5.2,[-2,2,-14],[-7,4,13],3.4],['A',O,5.0,5.9,[-3,0,-14],[-10,0,13],4],['R',O,5.6,6.5,[3,-2,-14],[8,-4,13],3.6],['O',O,6.3,7.2,[2,2,-14],[7,5,13],3.2],
   ['J',O,7.2,8.1,[-3,2,-14],[-7,5,13],3.6],['S',W,7.5,8.4,[3,1,-14],[9,2,13],3.4],['T',O,8.2,9.1,[-1,-2,-14],[-4,-6,13],3.4],
   ['S',O,9.4,10.3,[-4,1,-12],[-10,1,13],4],['N',W,9.7,10.6,[3,2,-12],[8,4,13],3.6],['R',O,10.0,10.9,[2,-2,-12],[6,-5,13],3.6],
   ['A',O,15.15,15.95,[-1,1,-4],[-6,3,13],3.4],['E',W,15.2,16.0,[1.5,-1,-4],[7,-3,13],3.2],['L',O,15.3,16.05,[0,-1.5,-4],[2,-7,13],3.4],['R',O,15.35,16.1,[-2,-1,-4],[-8,-4,13],3.6],['T',W,15.4,16.1,[2,1.5,-4],[6,6,13],3.2]
  ].map(([ch,col,t0,t1,a,b,sc])=>({ch,col,t0,t1,a,b,s:sc,r:[.4,.9,.3],ry:-.5})));upd.push(gi);
  zoom={z0:14.95,z1:15.75,disco:1,rot:.55,cam:(t,C)=>{const k=sm(14.95,16.8,t);C.position.set(-6+k*2.5,8.2-k*1.6,12.5-k*2.2);C.lookAt(0,1.2,-3.5);}};
 }else if(tipo==='original'){
  nuevoLogo({});tLogo=-4;usaLogo=()=>true;flash=t=>.25*sm(2.85,2.95,t)*(1-sm(2.95,3.2,t))+.25*sm(5.85,5.95,t)*(1-sm(5.95,6.2,t));
  fx=t=>{const g1=sm(2.85,2.95,t)*(1-sm(3.5,3.9,t)),g2=sm(5.85,5.95,t)*(1-sm(6.6,7.0,t)),g=Math.max(g1,g2);return {z:1+.42*(1-sm(0,.9,t))+.22*g,sat:1-.6*g,dark:1-.3*g};};
 }else{ // bumper: copia plano a plano de la cortinilla original
  S.background=fondoTex(['#8c7cff','#5a46e8','#2c1aa0']);nuevoLogo({});
  const N=70,geo=new THREE.CylinderGeometry(.6,.6,.25,28);geo.rotateX(Math.PI/2);const mat=matFichas(atlas('900 46px Arial'));mat.uniforms.pop.value=99;const cols=['#ff4fa8','#2ad0e0','#c83ae8','#7fe8ff','#ffffff','#5a3a9a'];
  const D=[];const im=fichas(geo,N,mat,(i,o,c,t)=>{c.set(cols[i%6]);t.set('#ffffff');D.push({a:rnd()*6.283,r:rnd(),z:rnd(),s:rnd()});return {l:Math.floor(rnd()*27),d:0};});S.add(im);
  const bok=[];for(let i=0;i<46;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:new THREE.Color().setHSL(.55+rnd()*.25,.8,.7),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.5}));sp.position.set((rnd()-.5)*30,(rnd()-.5)*16,-10-rnd()*10);sp.scale.setScalar(.6+rnd()*2.4);S.add(sp);bok.push(sp);}
  const sol=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));sol.scale.set(7,7,1);S.add(sol);
  // fichas grandes con letra que suben y rebotan hacia la cámara (A, B, D, E, O, Y)
  const chipTex=(ch)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#ffffff';g.beginPath();g.arc(128,128,128,0,7);g.fill();g.fillStyle='#ffffff';g.font='900 150px Arial';g.textAlign='center';g.textBaseline='middle';const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return [c,g,t];};
  const CH=[['A','#2ad0e0',3.0],['B','#ff4fa8',3.25],['D','#c83ae8',3.5],['E','#2ad0e0',3.75],['O','#ff4fa8',4.1],['Y','#2ad0e0',4.45],['C','#c83ae8',4.8]].map(([ch,col,t0],i)=>{const [c,g,t]=chipTex();g.fillStyle=col;g.beginPath();g.arc(128,128,120,0,7);g.fill();g.fillStyle='#ffffff';g.fillText(ch,128,136);t.needsUpdate=true;
   const m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.32,40),[new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(.7)}),new THREE.MeshBasicMaterial({map:t}),new THREE.MeshBasicMaterial({map:t})]);m.visible=false;S2.add(m);return {m,t0,x:[-2.2,-.6,1.4,-1.2,.8,-1.8,1.6][i]};});
  const gi=gigantes(S2,[{ch:'A',col:'#efeaff',t0:2.35,t1:3.2,a:[1,1,-6],b:[-7,-2,12],s:5,r:[.6,-1.1,.4],ry:.6},
   ...'RUEDALALETRA'.split('').map((ch,i)=>{const fila=i<5?0:i<7?1:2;const x=fila===0?-2.6+i*1.3:fila===1?-2.9+(i-5)*.7:-1.3+(i-7)*1.1;const y=fila===0?1.3:fila===1?-.2:-.9;return {ch,col:'#ffffff',t0:7.15+i*.03,t1:8.15+i*.03,a:[x*3.2,y*3.2+(i%2?3:-3),11],b:[x,y,0],s:fila===1?.9:1.5,r:[1.2,(i%2?1:-1)*1.4,.6],ry:0,ease:1};})]);
  upd.push(t=>{C.position.set(0,0,14);C.lookAt(0,0,0);gi(t);
   for(let i=0;i<N;i++){const d=D[i];let x,y,z,sc=1;const k=t-.35-d.s*.25;
    if(t<2.9){const r=.6+d.r*2.5+Math.max(0,k)*2.2;const ang=d.a+k*1.8;x=Math.cos(ang)*r;y=Math.sin(ang)*r*.75;z=10-Math.max(0,k)*14-d.z*6;sc=k>0?1:0.0001;}
    else{sc=0.0001;x=y=z=0;}
    o.position.set(x,y,z);o.rotation.set(d.a+t,d.r*3+t*.7,0);o.scale.setScalar(sc);o.updateMatrix();im.setMatrixAt(i,o.matrix);}
   im.instanceMatrix.needsUpdate=true;bok.forEach((b,i)=>{b.position.x+=.01*(i%3-1);b.material.opacity=.5+.25*Math.sin(t*2+i);});
   sol.material.opacity=sm(.05,.4,t)*(1-sm(.8,1.6,t));sol.scale.setScalar(4+t*5);
   for(const c of CH){const p=(t-c.t0)/1.15;c.m.visible=p>=0&&p<=1&&t<5.5;if(!c.m.visible)continue;const y=-6+p*9-4*p*p+Math.abs(Math.sin(p*6))*.6;c.m.position.set(c.x,y,4+p*5);c.m.rotation.set(1.1-p*.6,0,.3-p*.5);c.m.scale.setScalar(1.15);}
  });
  const o=new THREE.Object3D();
  flash=t=>Math.max(sm(.0,.15,t)*(1-sm(.25,.7,t))*.8,sm(5.3,5.5,t)*(1-sm(5.6,6.2,t)));usaLogo=t=>t>=5.75;
  zoom={z0:9.95,z1:10.5,disco:0,rot:-.6,cam:(t,C)=>{const k=sm(10.3,12.8,t);C.position.set(-8.5+k*4.5,7.2-k*.6,9.5+k*.8);C.lookAt(-1+k*1.5,1.4,-3.5);}};
 }
 function update(dt,asp){T+=dt;C.aspect=asp;C.updateProjectionMatrix();C2.aspect=asp;C2.updateProjectionMatrix();for(const f of upd)f(T);if(usaLogo(T)){if(!logo.__on){logo.__on=1;logo.reset();if(tLogo<0)for(let k=0;k<-tLogo*10;k++)logo.update(.1,asp);}logo.update(dt,asp);}fl.m.material.opacity=Math.min(1,flash(T));
  if(zoom&&T>=zoom.z0){const P=plato();P.C.aspect=asp;P.C.updateProjectionMatrix();zoom.cam(T,P.C);P.tick&&P.tick(T);}}
 function base(R,sin2){const ac=R.autoClear;if(usaLogo(T))R.render(logo.S,logo.C);else R.render(S,C);if(sin2)return;R.autoClear=false;R.clearDepth();R.render(S2,C2);R.autoClear=ac;}
 let CP=null,FX=null;
 function fxPass(){const S=new THREE.Scene(),C=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const m=new THREE.ShaderMaterial({uniforms:{A:{value:null},z:{value:1},sat:{value:1},dark:{value:1}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D A;uniform float z,sat,dark;varying vec2 v;void main(){vec4 a=texture2D(A,(v-.5)/z+.5);float l=dot(a.rgb,vec3(.3,.59,.11));a.rgb=mix(vec3(l),a.rgb,sat)*dark;gl_FragColor=a;
  #include <colorspace_fragment>
  }`});S.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),m));return {S,C,m};}
 function render(R){const ac=R.autoClear;
  if(zoom&&T>=zoom.z1){R.render(plato().S,plato().C);R.autoClear=false;R.clearDepth();R.render(S2,C2);R.autoClear=ac;}
  else if(zoom&&T>=zoom.z0){rts(R);if(!CP)CP=compo();const P=plato();R.setRenderTarget(RTA);R.clear();base(R,1);R.setRenderTarget(RTB);R.clear();R.render(P.S,P.C);R.setRenderTarget(null);const k=(T-zoom.z0)/(zoom.z1-zoom.z0);const u=CP.m.uniforms;u.A.value=RTA.texture;u.B.value=RTB.texture;u.k.value=k;u.asp.value=C.aspect;u.rot.value=zoom.rot;u.disco.value=zoom.disco;R.render(CP.S,CP.C);R.autoClear=false;R.clearDepth();R.render(S2,C2);R.autoClear=ac;}
  else if(fx){const f=fx(T);if(f.z<1.001&&f.sat>.999)base(R);else{rts(R);if(!FX)FX=fxPass();R.setRenderTarget(RTA);R.clear();base(R);R.setRenderTarget(null);const u=FX.m.uniforms;u.A.value=RTA.texture;u.z.value=f.z;u.sat.value=f.sat;u.dark.value=f.dark;R.render(FX.S,FX.C);}}
  else base(R);
  const o=fl.m.material.opacity;if(o>.003){R.autoClear=false;R.render(fl.S,fl.C);R.autoClear=ac;}}
 return {update,render,reset(){T=0;if(logo)logo.__on=0;},get t(){return T;},dur:CABS3D[tipo].dur,S,C};}
