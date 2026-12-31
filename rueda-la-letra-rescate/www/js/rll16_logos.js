// Rueda la letra 1.6 · Logos 3D animados (recreación de los 7 logos de Iker). Ligero: 1 draw call por grupo de fichas (instancing).
import * as THREE from './three.module.min.js';
export const LOGOS=[
 {id:1,n:'Esfera de letras naranja y blanca',tipo:'esfera',pal:'naranja',sp:[.50,.50,.285],wm:[.20,.37,.80,.56],th:205},
 {id:2,n:'Esfera de letras flotantes',tipo:'flotantes',sp:[.505,.51,.41],wm:[.12,.37,.91,.59],th:205},
 {id:3,n:'Anillos con rosco de letras',tipo:'anillos',v:0},
 {id:4,n:'Esfera naranja y blanca (variante)',tipo:'esfera',pal:'naranja2',sp:[.50,.50,.285],wm:[.19,.39,.81,.57],th:205},
 {id:5,n:'Logo original del programa',f:'logo5.jpg',tipo:'original'},
 {id:6,n:'Anillos (variante)',tipo:'anillos',v:1},
 {id:8,n:'La Rueda (rosco)',tipo:'original',f:'logo8.jpg'},
 {id:7,n:'Esfera de letras plateadas',tipo:'esfera',pal:'plata',sp:[.485,.53,.45],wm:[.02,.37,1,.61],th:175}];
LOGOS.sort((a,b)=>a.id-b.id);
const AB='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
export function atlas(font){const c=cv(512,256),g=c.getContext('2d');g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=font||'900 50px Arial';
 for(let i=0;i<27;i++){g.fillText(AB[i],(i%8)*64+32,Math.floor(i/8)*64+35);}const t=new THREE.CanvasTexture(c);t.anisotropy=2;return t;}
function fondo(stops,rad){const c=cv(512,288),g=c.getContext('2d');const gr=rad?g.createRadialGradient(256,144,10,256,144,330):g.createLinearGradient(0,0,512,288);stops.forEach((s,i)=>gr.addColorStop(i/(stops.length-1),s));g.fillStyle=gr;g.fillRect(0,0,512,288);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
function marca(tipo){const c=cv(1024,tipo==='original'?512:192),g=c.getContext('2d');g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 if(tipo==='original'){g.font='900 168px "Arial Black",Impact,Arial';g.save();g.translate(512,256);g.scale(.78,1);
   for(const [t,y] of [['RUEDA',-92],['LA LETRA',92]]){g.lineWidth=26;g.strokeStyle='#0d1460';g.strokeText(t,0,y);g.fillStyle='#fff';g.fillText(t,0,y);}g.restore();}
 else{g.font='800 128px "Arial Rounded MT Bold",Nunito,"Trebuchet MS",Arial';const col=tipo==='anillos'?'#d4f0dc':'#ffffff';
   g.shadowColor='rgba(0,10,60,.75)';g.shadowBlur=18;g.shadowOffsetY=6;if(tipo==='anillos'){g.lineWidth=12;g.strokeStyle='#1d3f7a';g.strokeText('Rueda la letra',512,100);}
   g.fillStyle=col;g.fillText('Rueda la letra',512,100);}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return [t,c.width/c.height];}
// material de fichas instanciadas: aL = letra, aC = color ficha, aT = color letra; plano=1 -> solo letra
export function matFichas(tex,plano){return new THREE.ShaderMaterial({uniforms:{map:{value:tex},pop:{value:0}},transparent:!!plano,depthWrite:!plano,side:plano?THREE.DoubleSide:THREE.FrontSide,
 vertexShader:`attribute float aL;attribute vec3 aC;attribute vec3 aT;attribute float aD;uniform float pop;varying vec2 vU;varying vec3 vC,vT;varying float vF,vS;
 void main(){float k=clamp((pop-aD)*3.,0.,1.);float s=k<1.?(1.-pow(1.-k,3.))*(1.+.25*sin(k*3.14159)):1.;vec3 p=position*s;
  vec2 cell=vec2(mod(aL,8.),floor(aL/8.));vU=vec2((cell.x+uv.x)/8.,1.-(cell.y+1.-uv.y)/4.);vC=aC;vT=aT;
  vec3 n=normalize(mat3(modelViewMatrix*instanceMatrix)*normal);vS=.55+.45*max(dot(n,normalize(vec3(.4,.6,1.))),0.);vF=step(.5,normal.z);
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform sampler2D map;varying vec2 vU;varying vec3 vC,vT;varying float vF,vS;
 void main(){float a=texture2D(map,vU).a*vF;${plano?'if(a<.35)discard;gl_FragColor=vec4(vT*(.35+.65*vS),1.);':'gl_FragColor=vec4(mix(vC,vT,a)*vS,1.);'}}`});}
export function fichas(geo,n,mat,f){const m=new THREE.InstancedMesh(geo.clone(),mat,n);const L=new Float32Array(n),C=new Float32Array(n*3),T=new Float32Array(n*3),D=new Float32Array(n);const o=new THREE.Object3D(),c=new THREE.Color(),t=new THREE.Color();
 for(let i=0;i<n;i++){const r=f(i,o,c,t);L[i]=r.l;D[i]=r.d||0;c.convertLinearToSRGB().toArray(C,i*3);t.convertLinearToSRGB().toArray(T,i*3);o.updateMatrix();m.setMatrixAt(i,o.matrix);}
 geo=m.geometry;geo.setAttribute('aL',new THREE.InstancedBufferAttribute(L,1));geo.setAttribute('aC',new THREE.InstancedBufferAttribute(C,3));geo.setAttribute('aT',new THREE.InstancedBufferAttribute(T,3));geo.setAttribute('aD',new THREE.InstancedBufferAttribute(D,1));
 m.frustumCulled=false;return m;}
export function chispas(n,col,sz){const p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*26;p[i*3+1]=(Math.random()-.5)*14;p[i*3+2]=-4-Math.random()*6;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));return new THREE.Points(g,new THREE.PointsMaterial({color:col,size:sz||.08,transparent:true,opacity:.8,depthWrite:false}));}
function circulo(){const c=cv(64,64),g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.arc(32,32,30,0,7);g.fill();return new THREE.CanvasTexture(c);}
// recorta el rótulo tal cual de la imagen original (píxeles blancos/grises claros) para que vaya delante de la esfera que gira
function recorte(img,b,th){const W=img.width,H=img.height,x0=Math.round(b[0]*W),y0=Math.round(b[1]*H),w=Math.round((b[2]-b[0])*W),h=Math.round((b[3]-b[1])*H);
 const c=cv(w,h),g=c.getContext('2d');g.drawImage(img,x0,y0,w,h,0,0,w,h);const d=g.getImageData(0,0,w,h),a=d.data;
 // máscara del rótulo -> se ensancha 2 px y se usan los píxeles originales (bordes nítidos, sin retocar el rótulo)
 const M=new Uint8Array(w*h);for(let i=0,j=0;i<a.length;i+=4,j++){const mn=Math.min(a[i],a[i+1],a[i+2]),mx=Math.max(a[i],a[i+1],a[i+2]);M[j]=(mn>th&&mx-mn<70)?1:0;}
 {const lab=new Int32Array(w*h),st=[];let id=0;const big=w*h*.0025;for(let j0=0;j0<w*h;j0++){if(!M[j0]||lab[j0])continue;id++;const px=[];st.push(j0);lab[j0]=id;let y0=1e9,y1=-1;
   while(st.length){const j=st.pop();px.push(j);const x=j%w,y=(j/w)|0;if(y<y0)y0=y;if(y>y1)y1=y;for(const q of [j-1,j+1,j-w,j+w]){if(q<0||q>=w*h||lab[q]||!M[q])continue;if((q===j-1&&x===0)||(q===j+1&&x===w-1))continue;lab[q]=id;st.push(q);}}
   if(px.length<big&&(y1-y0)<h*.3)for(const j of px)M[j]=0;}}
 const R2=2,M2=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!M[y*w+x])continue;for(let dy=-R2;dy<=R2;dy++)for(let dx=-R2;dx<=R2;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&dx*dx+dy*dy<=R2*R2+1)M2[Y*w+X]=1;}}
 // quita motas sueltas (letras de la esfera): solo se queda lo que tiene bastantes vecinos marcados
 for(let j=0;j<w*h;j++)a[j*4+3]=M2[j]?255:0;
 g.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
// fondo sin la esfera pintada (se rellena con el degradado de alrededor) para que solo se vea la esfera 3D que gira
function sinEsfera(img,sp){const W=img.width,H=img.height,c=cv(W,H),g=c.getContext('2d');g.drawImage(img,0,0);const d=g.getImageData(0,0,W,H),a=d.data;
 const cx=sp[0]*W,cy=sp[1]*H,r=sp[2]*H*1.06;let pl=null,pr=null;const px=(x,y)=>{x=Math.max(0,Math.min(W-1,Math.round(x)));const i=(y*W+x)*4;return[a[i],a[i+1],a[i+2]];};const claro=q=>Math.min(q[0],q[1],q[2])>150;
 for(let y=Math.max(0,Math.floor(cy-r));y<Math.min(H,Math.ceil(cy+r));y++){const h=Math.sqrt(Math.max(0,r*r-(y-cy)*(y-cy)));if(h<1)continue;let L=px(cx-h-3,y),R=px(cx+h+3,y);
  if(claro(L)&&pl)L=pl;if(claro(R)&&pr)R=pr;pl=L;pr=R;const x0=Math.max(0,Math.floor(cx-h)),x1=Math.min(W-1,Math.ceil(cx+h));
  for(let x=x0;x<=x1;x++){const t=(x-x0)/Math.max(1,x1-x0),i=(y*W+x)*4;for(let k=0;k<3;k++)a[i+k]=L[k]+(R[k]-L[k])*t;}}
 // suavizado vertical dentro del círculo (quita rayas donde pasa el rótulo)
 for(let pass=0;pass<3;pass++){const b=new Uint8ClampedArray(a);const K=6;for(let y=Math.max(K,Math.floor(cy-r));y<Math.min(H-K,Math.ceil(cy+r));y++){const h=Math.sqrt(Math.max(0,r*r-(y-cy)*(y-cy)));const x0=Math.max(0,Math.floor(cx-h)),x1=Math.min(W-1,Math.ceil(cx+h));
  for(let x=x0;x<=x1;x++)for(let k=0;k<3;k++){let sm=0;for(let j=-K;j<=K;j++)sm+=b[((y+j)*W+x)*4+k];a[(y*W+x)*4+k]=sm/(2*K+1);}}}
 g.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
function sinRotulo(img,b,th){const W=img.width,H=img.height,c=cv(W,H),g=c.getContext('2d');g.drawImage(img,0,0);const x0=Math.round(b[0]*W),y0=Math.round(b[1]*H),w=Math.round((b[2]-b[0])*W),h=Math.round((b[3]-b[1])*H);
 const d=g.getImageData(x0,y0,w,h),a=d.data;const M=new Uint8Array(w*h);for(let j=0;j<w*h;j++){const i=j*4,mn=Math.min(a[i],a[i+1],a[i+2]),mx=Math.max(a[i],a[i+1],a[i+2]);M[j]=(mn>th-25&&mx-mn<80)?1:0;}
 const M2=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(M[y*w+x])for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h)M2[Y*w+X]=1;}
 for(let y=0;y<h;y++){let x=0;while(x<w){if(!M2[y*w+x]){x++;continue;}let e=x;while(e<w&&M2[y*w+e])e++;const L=x>0?(y*w+x-1)*4:-1,R=e<w?(y*w+e)*4:-1;
  for(let k=x;k<e;k++){const t=(k-x+1)/(e-x+1),i=(y*w+k)*4;for(let c2=0;c2<3;c2++){const lv=L>=0?a[L+c2]:(R>=0?a[R+c2]:0),rv=R>=0?a[R+c2]:lv;a[i+c2]=lv+(rv-lv)*t;}}x=e;}}
 g.putImageData(d,x0,y0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;return t;}
// letras sueltas recortadas de la imagen (logo 2): cada letra entera es una ficha que gira con la esfera
function letrasDe(c,sp){const W=c.width,H=c.height,g=c.getContext('2d'),a=g.getImageData(0,0,W,H).data;const cx=sp[0]*W,cy=sp[1]*H,r=sp[2]*H,R2=(r*1.12)**2;
 const M=new Uint8Array(W*H);const y0=Math.max(0,Math.floor(cy-r*1.12)),y1=Math.min(H-1,Math.ceil(cy+r*1.12)),x0=Math.max(0,Math.floor(cx-r*1.12)),x1=Math.min(W-1,Math.ceil(cx+r*1.12));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if((x-cx)**2+(y-cy)**2>R2)continue;const i=(y*W+x)*4;if(a[i]>100||a[i+2]<105)M[y*W+x]=1;}
 const lab=new Int32Array(W*H),out=[],st=[];let n=0;
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const j=y*W+x;if(!M[j]||lab[j])continue;n++;let bx0=x,bx1=x,by0=y,by1=y,cnt=0;st.push(j);lab[j]=n;
  while(st.length){const k=st.pop(),kx=k%W,ky=(k-kx)/W;cnt++;if(kx<bx0)bx0=kx;if(kx>bx1)bx1=kx;if(ky<by0)by0=ky;if(ky>by1)by1=ky;
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const X=kx+dx,Y=ky+dy;if(X<x0||X>x1||Y<y0||Y>y1)continue;const q=Y*W+X;if(M[q]&&!lab[q]){lab[q]=n;st.push(q);}}}
  if(cnt>=14&&bx1-bx0<r*.5&&by1-by0<r*.5)out.push([bx0-2,by0-2,bx1-bx0+5,by1-by0+5]);}
 // atlas
 const AW=1024;let ax=0,ay=0,rh=0;const pos=out.map(([x,y,w,h])=>{if(ax+w>AW){ax=0;ay+=rh+1;rh=0;}const p=[ax,ay];ax+=w+1;rh=Math.max(rh,h);return p;});const AH=Math.max(4,ay+rh+1);
 const ac=document.createElement('canvas');ac.width=AW;ac.height=AH;const ag=ac.getContext('2d');const ad=ag.createImageData(AW,AH),d=ad.data;
 out.forEach(([x,y,w,h],k)=>{const [px,py]=pos[k];for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;const s=(Y*W+X)*4,t=((py+j)*AW+px+i)*4;const al=Math.min(1,Math.max(0,(a[s]-55)/60,(150-a[s+2])/55));d[t]=a[s];d[t+1]=a[s+1];d[t+2]=a[s+2];d[t+3]=al*255;}});
 ag.putImageData(ad,0,0);const tex=new THREE.CanvasTexture(ac);tex.colorSpace=THREE.SRGBColorSpace;
 return {tex,L:out.map(([x,y,w,h],k)=>({nx:(x+w/2-cx)/r,ny:(y+h/2-cy)/r,w:w/r,h:h/r,u:[pos[k][0]/AW,1-(pos[k][1]+h)/AH,w/AW,h/AH]}))};}
export function crearLogo3D(id,opts){opts=opts||{};const L=LOGOS.find(x=>x.id===+id)||LOGOS[4];const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,16/9,.1,100);C.position.set(0,0,12);
 const upd=[];let T=0,mats=[];const rnd=(()=>{let s=id*9301+7;return()=>(s=(s*16807)%2147483647)/2147483647;})();
 const [mt,ar]=marca(L.tipo);const wm=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:mt,transparent:true,depthTest:false,opacity:0}));wm.renderOrder=10;S.add(wm);
 let wmW=7.2;wm.visible=false;
 const ft=new THREE.TextureLoader().load('img/r16/logos/'+(L.f||'logo'+L.id+'.png'),t=>{fa=t.image.width/t.image.height;if(L.sp){foto.material.map=sinEsfera(t.image,L.sp);if(S.userData.smat){const sr=sinRotulo(t.image,L.wm,L.th);S.userData.smat.uniforms.map.value=sr;if(S.userData.mkLetras)S.userData.mkLetras(sr.image);}foto.material.needsUpdate=true;{const tx=recorte(t.image,L.wm,L.th);wcut=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthTest:false,depthWrite:false,opacity:0}));wcut.renderOrder=30;S.add(wcut);
  if(opts.lados){const mk=(o)=>{const tt=tx.clone();tt.needsUpdate=true;tt.repeat.set(.5,1);tt.offset.set(o,0);const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tt,transparent:true,depthTest:false,depthWrite:false}));m.renderOrder=31;S.add(m);return m;};wL=mk(0);wR=mk(.5);wcut.visible=false;}}}});let wcut=null,wL=null,wR=null;ft.colorSpace=THREE.SRGBColorSpace;let fa=16/9;
 const foto=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:ft,transparent:true,opacity:0,depthTest:false,depthWrite:false}));foto.renderOrder=20;S.add(foto);
 if(L.sp){ // esfera hecha con trozos de la propia imagen: en reposo coincide píxel a píxel con el logo de Iker; luego gira sin parar
  const N=L.tipo==='flotantes'?520:640,ga=Math.PI*(3-Math.sqrt(5)),ts=1.02*Math.sqrt(4*Math.PI/N);const geo=new THREE.PlaneGeometry(ts*3.1,ts*3.1);
  const mat=new THREE.ShaderMaterial({uniforms:{map:{value:ft},asp:{value:16/9},sp:{value:new THREE.Vector3(...L.sp)},ts:{value:ts},al:{value:L.tipo==='flotantes'?1:0},pop:{value:0}},transparent:true,depthWrite:false,
   vertexShader:`attribute vec3 aP;attribute float aD;uniform float asp,ts,pop;uniform vec3 sp;varying vec2 vU;varying float vS;
    void main(){float k=clamp((pop-aD)*3.,0.,1.);float s=1.-pow(1.-k,3.);vec2 c=vec2(sp.x+aP.x*sp.z/asp,1.-(sp.y-aP.y*sp.z));vU=c+vec2(uv.x-.5,uv.y-.5)*ts*vec2(sp.z/asp,sp.z);
     vec3 n=normalize(mat3(modelViewMatrix*instanceMatrix)*vec3(0.,0.,1.));vS=smoothstep(.0,.3,n.z);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position*s,1.);}`,
   fragmentShader:`uniform sampler2D map;uniform float al;varying vec2 vU;varying float vS;void main(){vec4 c=texture2D(map,vU);float a=1.;if(al>.5){float l=min(c.r,min(c.g,c.b));a=smoothstep(.33,.55,l);if(a<.05)discard;}gl_FragColor=vec4(c.rgb,a*vS);}`});
  mats.push({uniforms:mat.uniforms});S.userData.smat=mat;const m=new THREE.InstancedMesh(geo,mat,N);const P=new Float32Array(N*3),D=new Float32Array(N);const o=new THREE.Object3D();
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*ga;const x=Math.cos(a)*r,z=Math.sin(a)*r;o.position.set(x*3.1,y*3.1,z*3.1);o.lookAt(x*9,y*9,z*9);o.updateMatrix();m.setMatrixAt(i,o.matrix);
   P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z;D[i]=rnd()*.9;}
  geo.setAttribute('aP',new THREE.InstancedBufferAttribute(P,3));geo.setAttribute('aD',new THREE.InstancedBufferAttribute(D,1));m.frustumCulled=false;
  ft.addEventListener&&0;S.userData.fa=()=>mat.uniforms.asp.value=fa;
  const g=new THREE.Group();g.add(m);S.add(g);S.userData.sg=g;S.userData.sphereSpin=1;
  upd.push(dt=>{mat.uniforms.asp.value=fa;g.rotation.y=(T-3)*.45;});wmW=7.6;
  if(L.tipo==='flotantes'){m.visible=false;S.userData.mkLetras=img=>{const {tex,L:L0}=letrasDe(img,L.sp);const LS=L0.concat(L0.map(l=>Object.assign({},l,{nx:-l.nx,back:1})));const n=LS.length;const gq=new THREE.PlaneGeometry(1,1);
   const lm=new THREE.ShaderMaterial({uniforms:{map:{value:tex},pop:{value:0}},transparent:true,depthWrite:false,side:THREE.DoubleSide,
    vertexShader:`attribute vec4 aU;attribute float aD;uniform float pop;varying vec2 vU;varying float vS;void main(){float k=clamp((pop-aD)*3.,0.,1.);float s=1.-pow(1.-k,3.);vU=aU.xy+uv*aU.zw;vec4 w=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);vS=smoothstep(-.12,.06,w.z/3.1);vec2 sc=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));vec4 mv=viewMatrix*w;mv.xy+=position.xy*sc*s;gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform sampler2D map;varying vec2 vU;varying float vS;void main(){vec4 c=texture2D(map,vU);if(c.a<.02)discard;gl_FragColor=vec4(c.rgb,c.a*vS);
    #include <colorspace_fragment>
    }`});mats.push({uniforms:lm.uniforms});
   const lim=new THREE.InstancedMesh(gq,lm,n);const U=new Float32Array(n*4),DD=new Float32Array(n);const ob=new THREE.Object3D();
   LS.forEach((l,i)=>{const nz=Math.sqrt(Math.max(.0025,1-l.nx*l.nx-l.ny*l.ny));ob.position.set(l.nx*3.1,-l.ny*3.1,(l.back?-nz:nz)*3.1);ob.rotation.set(0,0,0);ob.scale.set(l.w*3.1,l.h*3.1,1);ob.updateMatrix();lim.setMatrixAt(i,ob.matrix);U.set(l.u,i*4);DD[i]=rnd()*.9;});
   gq.setAttribute('aU',new THREE.InstancedBufferAttribute(U,4));gq.setAttribute('aD',new THREE.InstancedBufferAttribute(DD,1));lim.frustumCulled=false;g.add(lim);};}
 }else if(L.tipo==='anillos'){
  S.background=fondo(L.v?['#2d8ff0','#1764d0','#0a3a9a']:['#3aa0f5','#1a6ad8','#0c3d9e'],1);const g=new THREE.Group();S.add(g);
  const radios=[1.6,2.5,3.4,4.3,5.2];const geo=new THREE.CircleGeometry(.22,20);const mat=matFichas(atlas('900 44px Arial'));mats.push(mat);
  radios.forEach((R,k)=>{const ring=new THREE.Mesh(new THREE.TorusGeometry(R+.38,.025,6,96),new THREE.MeshBasicMaterial({color:k%2?0xff5a2a:0x9fd0ff,transparent:true,opacity:.85}));g.add(ring);
   const band=new THREE.Mesh(new THREE.RingGeometry(R-.32,R+.32,96),new THREE.MeshBasicMaterial({color:0x1a5ec8,transparent:true,opacity:.35}));band.position.z=-.02;g.add(band);
   const n=Math.round(R*7);const sub=new THREE.Group();sub.add(fichas(geo,n,mat,(i,o,c,t)=>{const a=i/n*Math.PI*2;o.position.set(Math.cos(a)*R,Math.sin(a)*R,0);o.rotation.z=a-Math.PI/2;c.set(L.v&&k===4?'#ffe0d0':'#e6f2ff');t.set('#1a3f8a');return{l:(i+k*5)%27,d:k*.12+i/n*.4};}));
   g.add(sub);upd.push(dt=>{sub.rotation.z+=dt*(k%2?.18:-.14)*(1+k*.1);});});
  if(L.v){const arc=new THREE.Mesh(new THREE.TorusGeometry(6.1,.06,6,120,Math.PI*1.3),new THREE.MeshBasicMaterial({color:0xff4a1a}));g.add(arc);upd.push(dt=>arc.rotation.z+=dt*.3);}
  g.position.set(L.v?1.2:.8,0,0);g.rotation.set(-.05,L.v?-.32:-.2,0);upd.push(()=>{g.rotation.y=(L.v?-.32:-.2)+Math.sin(T*.5)*.05;});wmW=7.4;
 }else{ // original
  S.background=fondo(['#3a6af0','#6a2ad8','#2a0f8a','#1a0a5a'],1);const N=27,geo=new THREE.CircleGeometry(.36,24);const mat=matFichas(atlas('900 46px Arial'));mats.push(mat);
  const cols=['#e83ad8','#29d5ec','#ff4fa8','#3ad0f0','#c83ae8'];const g=new THREE.Group();S.add(g);
  const ring=fichas(geo,N,mat,(i,o,c,t)=>{const a=Math.PI/2-i/N*Math.PI*2;o.position.set(Math.cos(a)*3.05,Math.sin(a)*3.05,0);c.set(cols[i%cols.length]);t.set('#ffffff');return{l:i,d:i/N*.8};});g.add(ring);
  const halo=new THREE.Mesh(new THREE.RingGeometry(2.55,2.62,96),new THREE.MeshBasicMaterial({color:0x7fe8ff,transparent:true,opacity:.6}));g.add(halo);
  const disco=new THREE.Mesh(new THREE.CircleGeometry(2.55,64),new THREE.MeshBasicMaterial({color:0x2a3ad0,transparent:true,opacity:.45}));disco.position.z=-.05;g.add(disco);
  upd.push(dt=>{ring.rotation.z=Math.max(0,1-T/2.2)**3*-2.4;g.rotation.y=Math.sin(T*.6)*.12;});
  const fl=chispas(70,0xffffff,.09);S.add(fl);const fl2=chispas(30,0xff7ae8,.12);S.add(fl2);wmW=5.2;
 }
 wm.scale.set(wmW,wmW/ar,1);
 function update(dt,asp){T+=dt;C.aspect=asp;C.fov=asp<1.3?52:40;if(L.sp){C.position.z=70;C.fov=asp<1.3?9:7;}{const need=2*Math.atan((wm.scale.x*.56)/(Math.abs(C.position.z-wm.position.z)*asp))*180/Math.PI;if(need>C.fov)C.fov=need;}/* 2.0: el título cabe siempre */C.updateProjectionMatrix();for(const m of mats)m.uniforms.pop.value=T*.9;for(const f of upd)f(dt);
  {const h=2*(C.position.z-5)*Math.tan(C.fov*Math.PI/360),w=h*asp;let fw=w,fh=w/fa;if(fh<h){fh=h;fw=h*fa;}if(L.sp){const e2=Math.min(1,T/.6);foto.material.opacity=e2;foto.renderOrder=-1;foto.material.depthTest=true;foto.scale.set(fw,fh,1);foto.position.set(0,0,5);
   const sg=S.userData.sg;if(sg){const r=L.sp[2]*fh;sg.position.set((L.sp[0]-.5)*fw,(.5-L.sp[1])*fh,5);sg.scale.setScalar(r/3.1*.97*(C.position.z-5-r)/(C.position.z-5));}
   if(wL){const b=L.wm,k=Math.min(1,Math.max(0,(T-(opts.tLados||.8))/1.1)),e=1-Math.pow(1-k,4),ww=(b[2]-b[0])*fw,hh=(b[3]-b[1])*fh,cx=((b[0]+b[2])/2-.5)*fw,cy=(.5-(b[1]+b[3])/2)*fh;
     wL.scale.set(ww/2,hh,1);wR.scale.set(ww/2,hh,1);wL.position.set(cx-ww/4-(1-e)*fw,cy,5.02);wR.position.set(cx+ww/4+(1-e)*fw,cy,5.02);}
   if(wcut){const k=Math.min(1,Math.max(0,(T-1.1)/1.1)),e=1-Math.pow(1-k,3);const b=L.wm;wcut.material.opacity=e;const sc=1+(1-e)*.25;wcut.scale.set((b[2]-b[0])*fw*sc,(b[3]-b[1])*fh*sc,1);wcut.position.set(((b[0]+b[2])/2-.5)*fw,(.5-(b[1]+b[3])/2)*fh,5.02);}}
  else{const k2=Math.min(1,Math.max(0,(T-2.2)/1.2)),e2=1-Math.pow(1-k2,3);foto.material.opacity=e2;const z=1.06-.06*e2+Math.sin(T*.35)*.004*e2;foto.scale.set(fw*z,fh*z,1);foto.position.set(0,0,5);foto.lookAt(C.position);for(const o of S.children)if(o!==foto&&o!==wm)o.visible=e2<1;}}
  const k=Math.min(1,Math.max(0,(T-1.1)/1.1)),e=1-Math.pow(1-k,3);wm.material.opacity=e;const s=1+(1-e)*.6;wm.scale.set(wmW*s,wmW/ar*s,1);wm.position.z=1.5+(1-e)*2;}
 function reset(){T=0;}
 return {S,C,update,reset,info:L,get t(){return T;}};}
// foto fija del logo (para menú y autopromo), con el renderer del juego
export function fotoLogo(R,id,w=640,h=360){const lg=crearLogo3D(id);const rt=new THREE.WebGLRenderTarget(w,h);for(let i=0;i<40;i++)lg.update(.1,w/h);
 const prev=R.getRenderTarget();R.setRenderTarget(rt);R.render(lg.S,lg.C);const px=new Uint8Array(w*h*4);R.readRenderTargetPixels(rt,0,0,w,h,px);R.setRenderTarget(prev);rt.dispose();
 const c=cv(w,h),g=c.getContext('2d'),im=g.createImageData(w,h);for(let y=0;y<h;y++)im.data.set(px.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);g.putImageData(im,0,0);return c.toDataURL('image/jpeg',.92);}
