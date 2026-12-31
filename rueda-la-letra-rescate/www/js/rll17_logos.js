// Rueda la letra 1.7 · los 8 logos como escenas 3D de verdad (geometría, materiales y luces; sin fotos).
// Rótulo extruido a partir de los contornos de la fuente; esferas, anillos y roscos giran sin parar.
import * as THREE from './three.module.min.js';
import {FREDOKA,PASSION} from './rll17_fonts.js';
export const LOGOS=[
 {id:1,n:'Esfera de letras naranja y blanca',tipo:'esfera'},{id:2,n:'Esfera de letras flotantes',tipo:'flotantes'},
 {id:3,n:'Anillos con rosco de letras',tipo:'anillos'},{id:4,n:'Esfera naranja y blanca (variante)',tipo:'esfera'},
 {id:5,n:'Logo original del programa',tipo:'original',f:'logo5.jpg'},{id:6,n:'Anillos (variante)',tipo:'anillos'},
 {id:7,n:'Esfera de letras plateadas',tipo:'esfera'},{id:8,n:'La Rueda (rosco)',tipo:'original',f:'logo8.jpg'}];
const AB='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
let ATL=null;function atlas(){if(ATL)return ATL;const c=cv(512,256),g=c.getContext('2d');g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='bold 52px "Fredoka","Arial Rounded MT Bold",Arial';
 for(let i=0;i<27;i++)g.fillText(AB[i],(i%8)*64+32,Math.floor(i/8)*64+35);ATL=new THREE.CanvasTexture(c);ATL.anisotropy=4;return ATL;}
function fondo(c0,c1,c2,cx,cy){const c=cv(1024,576),g=c.getContext('2d');const r=g.createRadialGradient(cx*1024,cy*576,20,cx*1024,cy*576,800);r.addColorStop(0,c0);r.addColorStop(.45,c1);r.addColorStop(1,c2);g.fillStyle=r;g.fillRect(0,0,1024,576);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
// ---- rótulo 3D con los contornos de la fuente
const SHC={};function shapes(F,ch){const k=(F===FREDOKA?'f':'p')+ch;if(SHC[k])return SHC[k];const g=F.g[ch];const p=new THREE.ShapePath();
 for(const c of g.c){if(c[0]==='M')p.moveTo(c[1],c[2]);else if(c[0]==='L')p.lineTo(c[1],c[2]);else if(c[0]==='Q')p.quadraticCurveTo(c[1],c[2],c[3],c[4]);else if(c[0]==='C')p.bezierCurveTo(c[1],c[2],c[3],c[4],c[5],c[6]);}
 return SHC[k]=p.toShapes(false);}
function texto(F,str,alto,o){o=Object.assign({prof:.25,bev:.04,cara:'#ffffff',lado:'#a8c4ec',borde:null,bordeT:.09,track:0},o);const s=alto/F.upm;const G=new THREE.Group();let x=0;const L=[];
 const mF=new THREE.MeshPhongMaterial({color:o.cara,shininess:60,specular:0x666666}),mS=new THREE.MeshPhongMaterial({color:o.lado,shininess:30});
 const mB=o.borde?new THREE.MeshPhongMaterial({color:o.borde,shininess:20}):null;
 for(const ch of str){const g=F.g[ch];if(ch!==' '){const sh=shapes(F,ch);const geo=new THREE.ExtrudeGeometry(sh,{depth:o.prof/s,bevelEnabled:true,bevelThickness:o.bev/s,bevelSize:o.bev/s*.8,bevelSegments:2,curveSegments:5});
   const m=new THREE.Mesh(geo,[mF,mS]);m.scale.set(s,s,s);const l=new THREE.Group();l.add(m);
   if(mB){const gb=new THREE.ExtrudeGeometry(sh,{depth:o.prof*.6/s,bevelEnabled:true,bevelThickness:.01/s,bevelSize:o.bordeT/s,bevelSegments:1,curveSegments:5});const b=new THREE.Mesh(gb,mB);b.scale.set(s,s,s);b.position.z=-o.prof*.5;l.add(b);}
   l.position.x=x;G.add(l);L.push({g:l,x});}x+=g.w*s+o.track;}
 G.children.forEach(c=>c.position.x-=x/2);L.forEach(l=>l.x-=x/2);G.userData={ancho:x,letras:L};return G;}
// ---- materiales instanciados con letra (fichas, letras flotantes, bolas)
function matLetra(o){o=Object.assign({plano:false,dobl:false,esf:0},o);return new THREE.ShaderMaterial({uniforms:{map:{value:atlas()},luz:{value:new THREE.Vector3(.4,.6,1).normalize()}},side:o.dobl?THREE.DoubleSide:THREE.FrontSide,transparent:o.plano,depthWrite:!o.plano,
 vertexShader:`attribute float aL;attribute vec3 aC;attribute vec3 aT;varying vec2 vU;varying vec3 vC;varying vec3 vT;varying vec3 vN;varying float vZ;varying float vF;
 void main(){vC=aC;vT=aT;float c=mod(aL,8.),r=floor(aL/8.);vec2 q=${o.esf?`clamp(position.xy/${(2*o.esf).toFixed(3)}*1.25+.5,0.,1.)`:'uv'};vF=${o.esf?'normal.z':'1.'};vU=vec2((c+q.x)/8.,1.-(r+1.-q.y)/4.);mat4 m=modelViewMatrix*instanceMatrix;vN=normalize(mat3(m)*normal);vec4 p=m*vec4(position,1.);vZ=p.z;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`uniform sampler2D map;uniform vec3 luz;varying vec2 vU;varying vec3 vC;varying vec3 vT;varying vec3 vN;varying float vZ;varying float vF;
 void main(){float a=texture2D(map,vU).r*smoothstep(.3,.6,vF);vec3 n=normalize(vN);float f=gl_FrontFacing?1.:-1.;n*=f;float d=max(dot(n,luz),0.);float sp=pow(max(dot(reflect(-luz,n),vec3(0,0,1)),0.),24.);
 ${o.plano?'if(a<.35)discard;vec3 c=vT*(.55+.5*d)+sp*.5;if(!gl_FrontFacing)c*=.6;gl_FragColor=vec4(c,1.);':'vec3 c=mix(vC,vT,a)*(.5+.6*d)+sp*.45;gl_FragColor=vec4(c,1.);'}
 #include <colorspace_fragment>
 }`});}
function inst(geo,mat,n){const m=new THREE.InstancedMesh(geo,mat,n);const aL=new Float32Array(n),aC=new Float32Array(n*3),aT=new Float32Array(n*3);
 geo.setAttribute('aL',new THREE.InstancedBufferAttribute(aL,1));geo.setAttribute('aC',new THREE.InstancedBufferAttribute(aC,3));geo.setAttribute('aT',new THREE.InstancedBufferAttribute(aT,3));
 m.set=(i,l,c,t)=>{aL[i]=l;const A=new THREE.Color(c),B=new THREE.Color(t);aC.set([A.r,A.g,A.b],i*3);aT.set([B.r,B.g,B.b],i*3);};return m;}
const fib=(i,n)=>{const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));return new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r);};
// ---- brillos / bokeh y letras sueltas del fondo
function bokeh(S,n,col,rng,z0){const c=cv(64,64),g=c.getContext('2d');const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.5,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);
 const t=new THREE.CanvasTexture(c);const p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(rng()-.5)*20;p[i*3+1]=(rng()-.5)*11;p[i*3+2]=z0-rng()*4;}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(p,3));const pts=new THREE.Points(geo,new THREE.PointsMaterial({map:t,color:col,size:.35,transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending}));S.add(pts);return pts;}
function letrasFondo(S,n,rng,op){const geo=new THREE.PlaneGeometry(.5,.5);const m=inst(geo,matLetra({plano:true}),n);const o=new THREE.Object3D();
 for(let i=0;i<n;i++){o.position.set((rng()-.5)*19,(rng()-.5)*10,-2-rng()*3);o.rotation.set(0,0,(rng()-.5)*.6);o.scale.setScalar(.6+rng()*.8);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.set(i,Math.floor(rng()*27),'#ffffff',op);}S.add(m);return m;}
export function crearLogo3D(id,opts){opts=opts||{};id=+id;const L=LOGOS.find(x=>x.id===id)||LOGOS[4];
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,16/9,.1,100);C.position.set(0,0,12);let T=0;const upd=[];const rng=(()=>{let s=id*9301+7;return()=>(s=(s*16807)%2147483647)/2147483647;})();
 S.add(new THREE.AmbientLight(0xffffff,1.1));const dl=new THREE.DirectionalLight(0xffffff,2.2);dl.position.set(-3,4,8);S.add(dl);const dl2=new THREE.DirectionalLight(0x9ad0ff,1.1);dl2.position.set(5,-2,4);S.add(dl2);
 const W=15.53,H=8.735,X=u=>(u-.5)*W,Y=v=>(.5-v)*H;const o=new THREE.Object3D();
 const P={1:{bg:['#3a8af8','#1a52d0','#0a2a8a',.5,.45],sp:[.5,.48,2.25],wm:[.5,.48,8.7],cub:.27,pal:['#ff7a1a','#ffffff','#ffffff','#f05a10','#1a2a6a']},
  4:{bg:['#3a90ff','#1a5ae0','#0a2a90',.5,.45],sp:[.51,.49,2.9],wm:[.5,.47,7.6],cub:.36,pal:['#ff7a1a','#ff8a2a','#ffffff','#ffffff','#e05a10','#1a2a6a']},
  7:{bg:['#6ac8ff','#2a8ae8','#0a4ab8',.55,.45],sp:[.55,.48,4.3],wm:[.5,.62,14.2]},2:{bg:['#3a7af0','#1442c0','#081e78',.5,.5],sp:[.505,.5,3.6],wm:[.5,.52,11.3]},
  3:{bg:['#7ad0ff','#2a8ae8','#0a3aa8',.62,.55],rc:[.62,.56],wm:[.5,.52,10.3]},6:{bg:['#7ad0ff','#2a8ae8','#0a3aa8',.6,.5],rc:[.6,.48],wm:[.5,.53,9.6]},
  5:{bg:['#3ab8ff','#3a3ae0','#8a1ac8',.5,.5],rc:[.47,.5,3.25]},8:{bg:['#4ab0ff','#1a52d8','#08207a',.5,.48],rc:[.5,.48,3.45]}}[id];
 S.background=fondo(...P.bg);const items=[];// {obj, t0} para la entrada
 if(L.tipo==='esfera'&&id!==7){const N=id===4?300:420,geo=new THREE.BoxGeometry(P.cub,P.cub,P.cub*.55);const m=inst(geo,matLetra(),N);
  for(let i=0;i<N;i++){const v=fib(i,N).multiplyScalar(P.sp[2]*(.93+rng()*.12));o.position.copy(v);o.lookAt(v.clone().multiplyScalar(2));o.rotateZ((rng()-.5)*1.4);o.rotateX((rng()-.5)*.7);o.scale.setScalar(.8+rng()*.5);o.updateMatrix();m.setMatrixAt(i,o.matrix);
   const c=P.pal[Math.floor(rng()*P.pal.length)];m.set(i,Math.floor(rng()*27),c,c==='#ffffff'?'#1a3a8a':'#ffffff');}
  const g=new THREE.Group();g.add(m);g.position.set(X(P.sp[0]),Y(P.sp[1]),-1.5);S.add(g);upd.push(dt=>{m.rotation.y+=dt*.45;m.rotation.x=.25;});items.push({o:g,t0:0});letrasFondo(S,10,rng,'#5a9aff');}
 if(L.tipo==='flotantes'||id===7){const N=id===7?300:330,geo=new THREE.PlaneGeometry(id===7?.8:.5,id===7?.8:.5);const m=inst(geo,matLetra({plano:true,dobl:true}),N);
  const pal=id===7?['#ffffff','#e4ecf8','#f4f8ff']:['#ffffff','#ffffff','#ffffff','#ff8a2a','#1a2a7a','#d8e4ff'];
  for(let i=0;i<N;i++){const v=fib(i,N).multiplyScalar(P.sp[2]*(.92+rng()*.16));o.position.copy(v);o.lookAt(v.clone().multiplyScalar(2));o.rotateZ((rng()-.5)*.8);o.scale.setScalar(.8+rng()*.45);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.set(i,Math.floor(rng()*27),'#000000',pal[Math.floor(rng()*pal.length)]);}
  const g=new THREE.Group();g.add(m);g.position.set(X(P.sp[0]),Y(P.sp[1]),id===7?-2.5:-1.2);S.add(g);upd.push(dt=>{m.rotation.y+=dt*.35;m.rotation.x=id===7?.35:.1;});items.push({o:g,t0:0});
  letrasFondo(S,id===7?14:16,rng,id===7?'#8ad0ff':'#6a8aee');bokeh(S,id===7?40:24,id===7?'#ffffff':'#bcd4ff',rng,-3);}
 if(L.tipo==='anillos'){const g=new THREE.Group();const rm=new THREE.MeshPhongMaterial({color:'#4ab4ff',shininess:90,specular:0xffffff,emissive:'#0a3a8a'});const rings=[];
  [1.7,3.1,4.6,6.2,7.9,9.6].forEach((r,k)=>{const sub=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(r,.13+k*.02,10,140),rm);sub.add(t);
   const n=Math.round(r*4.2),bm=inst(new THREE.CylinderGeometry(.3+k*.02,.3+k*.02,.12,24).rotateX(Math.PI/2),matLetra(),n);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;o.position.set(Math.cos(a)*(r+.55+k*.02),Math.sin(a)*(r+.55+k*.02),.1);o.rotation.set(0,0,0);o.scale.setScalar(1);o.updateMatrix();bm.setMatrixAt(i,o.matrix);
    bm.set(i,(i+k*5)%27,'#f4f8ff','#1a5ad0');}sub.add(bm);g.add(sub);rings.push(sub);});
  const arc=new THREE.Mesh(new THREE.TorusGeometry(id===6?5.4:4.0,.05,6,160,Math.PI*1.6),new THREE.MeshBasicMaterial({color:'#ff5a2a'}));arc.position.z=.3;g.add(arc);
  const arc2=new THREE.Mesh(new THREE.TorusGeometry(2.4,.04,6,120,Math.PI*1.2),new THREE.MeshBasicMaterial({color:'#ff7a3a'}));arc2.position.z=.3;g.add(arc2);
  const core=new THREE.Mesh(new THREE.CircleGeometry(1.6,48),new THREE.MeshBasicMaterial({color:'#bfe8ff',transparent:true,opacity:.55}));g.add(core);
  g.position.set(X(P.rc[0]),Y(P.rc[1]),-3);g.rotation.set(-.12,-.38,0);if(id===6)g.scale.setScalar(1.12);S.add(g);
  upd.push(dt=>{rings.forEach((r,k)=>r.rotation.z+=dt*(k%2?.16:-.12)*(1+k*.08));arc.rotation.z+=dt*.4;arc2.rotation.z-=dt*.6;});items.push({o:g,t0:0});letrasFondo(S,8,rng,'#9ad8ff');}
 if(L.tipo==='original'){const g=new THREE.Group();const R=P.rc[2],N=27;const bm=inst(new THREE.SphereGeometry(.36,24,16),matLetra({esf:.36}),N);const pal=id===8?['#5a8aff','#3a6ae8','#7a9aff']:['#36c8f8','#e050c8','#ffffff','#a050f0'];
  for(let i=0;i<N;i++){const a=Math.PI/2-i/N*Math.PI*2;o.position.set(Math.cos(a)*R,Math.sin(a)*R,0);o.rotation.set(0,0,0);o.scale.setScalar(1);o.updateMatrix();bm.setMatrixAt(i,o.matrix);const c=pal[i%pal.length];bm.set(i,i,c,c==='#ffffff'?'#3a2ad0':'#ffffff');}
  // la letra queda en la cara u≈.25..: girar cada bola para que el centro del texto mire a cámara
  const ring=new THREE.Mesh(new THREE.TorusGeometry(R+.55,.035,6,160),new THREE.MeshBasicMaterial({color:'#e8f6ff'}));const ring2=new THREE.Mesh(new THREE.TorusGeometry(R-.55,.03,6,160),new THREE.MeshBasicMaterial({color:'#bfe4ff',transparent:true,opacity:.6}));
  const glow=new THREE.Mesh(new THREE.RingGeometry(R-.6,R+.9,96),new THREE.MeshBasicMaterial({color:id===8?'#5ab0ff':'#c060ff',transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));
  g.add(bm,ring,ring2,glow);g.position.set(X(P.rc[0]),Y(P.rc[1]),0);S.add(g);upd.push(dt=>{bm.rotation.z-=dt*.25;ring.rotation.z+=dt*.2;});items.push({o:g,t0:0});
  bokeh(S,70,id===8?'#cfe6ff':'#ffd0ff',rng,-1);letrasFondo(S,18,rng,'#bcd0ff');}
 // rótulo
 let wm;if(L.tipo==='original'){wm=new THREE.Group();const op={prof:.32,bev:.05,cara:'#ffffff',lado:'#c8d8ff',borde:'#14207a',bordeT:.11};
  const l1=texto(PASSION,id===8?'LA':'RUEDA',id===8?.95:1.55,op),l2=texto(PASSION,id===8?'RUEDA':'LA LETRA',id===8?1.6:1.55,op);l1.position.y=id===8?.85:.62;l2.position.y=id===8?-.75:-.98;
  if(id===5){l1.scale.x=1.0;l2.scale.x=.8;}wm.add(l1,l2);wm.position.set(X(P.rc[0])+.1,Y(P.rc[1]),.6);}
 else{wm=texto(FREDOKA,'Rueda la letra',1.0,{prof:.3,bev:.05,lado:id===7?'#9ab4d8':'#8ab0e8',cara:id===3||id===6?'#f2f6fa':'#ffffff'});const k=P.wm[2]/wm.userData.ancho;wm.scale.setScalar(k);const z=3.2,f=(12-z)/12;wm.scale.multiplyScalar(f);wm.position.set(X(P.wm[0])*f,(Y(P.wm[1])-.35*k)*f,z);}
 const sh=new THREE.Group();S.add(sh);sh.add(wm);
 const wmL=[];wm.traverse(c=>{if(c.userData&&c.userData.letras)wmL.push(...c.userData.letras);});
 function update(dt,asp){T+=dt;upd.forEach(f=>f(dt));C.aspect=asp||16/9;C.position.z=12*Math.max(1,(16/9)/C.aspect)*1.06;C.updateProjectionMatrix(); /* 2.0: el rótulo nunca se sale por los lados */
  for(const it of items){const k=Math.min(1,T/1.0),e=1-Math.pow(1-k,3);it.o.scale.setScalar((id===6&&L.tipo==='anillos'?1.12:1)*(.2+.8*e));}
  const k=Math.min(1,Math.max(0,(T-(opts.tLados||1.0))/1.1)),e=1-Math.pow(1-k,3);
  if(opts.lados){sh.scale.setScalar(1);for(const l of wmL)l.g.position.x=l.x+(l.x<0?-1:1)*(1-e)*14;}
  else{sh.scale.setScalar(1+(1-e)*.6);sh.position.z=(1-e)*2;}sh.visible=e>0.001;
  sh.rotation.y=Math.sin(T*.5)*.04;}
 function reset(){T=0;}
 return {S,C,update,reset,info:L,get t(){return T;}};}
export function fotoLogo(R,id,w=640,h=360){const lg=crearLogo3D(id);const rt=new THREE.WebGLRenderTarget(w,h);rt.texture.colorSpace=THREE.SRGBColorSpace;for(let i=0;i<40;i++)lg.update(.1,w/h);
 const prev=R.getRenderTarget();R.setRenderTarget(rt);R.render(lg.S,lg.C);const px=new Uint8Array(w*h*4);R.readRenderTargetPixels(rt,0,0,w,h,px);R.setRenderTarget(prev);rt.dispose();
 const c=cv(w,h),g=c.getContext('2d'),im=g.createImageData(w,h);for(let y=0;y<h;y++)im.data.set(px.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);g.putImageData(im,0,0);return c.toDataURL('image/jpeg',.92);}
