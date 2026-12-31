// Recreación 3D plano a plano de la cabecera (0:00-0:15) y de la puerta del logo (32:57,5-33:06) del programa del 11/10/2026
import * as THREE from './three.module.min.js';import {persona,publico,letraGigante,atril,luces,haz,anillosTex} from './set3d.js';
const L=(a,b,k)=>a+(b-a)*k, cl=x=>Math.max(0,Math.min(1,x)), ez=x=>{x=cl(x);return x*x*(3-2*x);};
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const COLS=['#3bd17a','#38c8ff','#b04cff','#ff5cc0','#ffd23a'];
function cvTxt(t){return cv(256,64,(g,w,h)=>{g.fillStyle='#fff';g.font='900 30px T,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2+2);});}
function figura(ropa,pantalon,piel,esc){const g=new THREE.Group();const m=c=>new THREE.MeshLambertMaterial({color:c});
  const pier=new THREE.Mesh(new THREE.CylinderGeometry(.22,.2,1,8),m(pantalon));pier.position.y=.5;g.add(pier);
  const tor=new THREE.Mesh(new THREE.CylinderGeometry(.3,.24,.75,10),m(ropa));tor.position.y=1.35;g.add(tor);
  const cab=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),m(piel));cab.position.y=1.92;g.add(cab);
  const pelo=new THREE.Mesh(new THREE.SphereGeometry(.175,12,8,0,6.3,0,1.3),m('#9a9a9a'));pelo.position.y=1.94;g.add(pelo);
  for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.07,.06,.7,6),m(ropa));b.position.set(s*.36,1.3,.05);b.rotation.z=s*.15;g.add(b);}
  g.scale.setScalar(esc||1);return g;}
export function crearClip3D(logoImg){
  const R=new THREE.Scene(),C=new THREE.PerspectiveCamera(55,16/9,.1,400);
  // ---- A: espacio de burbujas y letras (0-10.4 s) ----
  const A=new THREE.Group();R.add(A);
  const bgA=new THREE.Mesh(new THREE.SphereGeometry(150,20,12),new THREE.MeshBasicMaterial({side:THREE.BackSide,map:cv(64,256,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'#0a1a9a');r.addColorStop(.45,'#2f6dff');r.addColorStop(.7,'#4c5cf0');r.addColorStop(1,'#6a2bd0');g.fillStyle=r;g.fillRect(0,0,w,h);})}));A.add(bgA);
  A.add(new THREE.HemisphereLight('#ffffff','#5a40c0',1.8));const dl=new THREE.DirectionalLight('#ffffff',1.2);dl.position.set(3,5,8);A.add(dl);
  const bok=cv(64,64,(g)=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(160,220,255,.7)');r.addColorStop(1,'rgba(120,160,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);});
  const NP=220,pp=new Float32Array(NP*3);for(let i=0;i<NP;i++){pp[i*3]=(Math.random()-.5)*60;pp[i*3+1]=(Math.random()-.5)*36;pp[i*3+2]=-Math.random()*90;}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({map:bok,size:1.1,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));A.add(pts);
  const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:bok,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));A.add(flash);
  const discGeo=new THREE.CylinderGeometry(1,1,.32,40);const LETS='GEBRUAÑTQSVC';const discs=[];
  for(let i=0;i<16;i++){const col=COLS[[1,2,1,0,2,3,1,4][i%8]];const t=cv(128,128,(g)=>{g.fillStyle=col;g.fillRect(0,0,128,128);g.fillStyle='rgba(255,255,255,.9)';g.font='900 80px T,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(LETS[i%LETS.length],64,70);});
    const side=new THREE.MeshLambertMaterial({color:col}),top=new THREE.MeshLambertMaterial({map:t});
    const d=new THREE.Mesh(discGeo,[side,top,top]);d.userData={x:(i%4-1.5)*3.4+(Math.random()-.5),y:(Math.floor(i/4)-1.5)*2.6,z:-8-i*3.5,r:Math.random()*6};A.add(d);discs.push(d);}
  const sprL=[];for(let i=0;i<30;i++){const t=cv(64,64,g=>{g.fillStyle='rgba(255,255,255,.75)';g.font='900 52px T,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('AUÑGTQSVEBR'[i%11],32,34);});
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.position.set((Math.random()-.5)*34,(Math.random()-.5)*18,-6-Math.random()*40);A.add(s);sprL.push(s);}
  const shard=[];for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(3,5,.4),new THREE.MeshLambertMaterial({color:'#f4f6ff'}));A.add(b);shard.push(b);}
  const RN=24,ring=new THREE.InstancedMesh(new THREE.SphereGeometry(.28,12,10),new THREE.MeshLambertMaterial(),RN);const co=new THREE.Color();for(let i=0;i<RN;i++)ring.setColorAt(i,co.set(COLS[i%5]));A.add(ring);
  const glow=new THREE.Mesh(new THREE.RingGeometry(4.6,5.6,64),new THREE.MeshBasicMaterial({map:bok,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));A.add(glow);
  const logo=new THREE.Mesh(new THREE.PlaneGeometry(8,8),new THREE.MeshBasicMaterial({map:logoImg?new THREE.CanvasTexture(logoImg):null,transparent:true,depthWrite:false}));if(logo.material.map)logo.material.map.colorSpace=THREE.SRGBColorSpace;A.add(logo);
  // ---- B: plató (cabecera 10.4-15 s y puerta) ----
  const B=new THREE.Group();R.add(B);const m=c=>new THREE.MeshLambertMaterial({color:c});
  const hemi=new THREE.HemisphereLight('#e0e8ff','#4040a0',2.6);B.add(hemi);const sp=new THREE.DirectionalLight('#ffffff',2.5);sp.position.set(0,12,4);B.add(sp);
  const suelo=new THREE.Mesh(new THREE.CircleGeometry(40,48),new THREE.MeshLambertMaterial({map:cv(512,512,(g,w,h)=>{g.fillStyle='#16125a';g.fillRect(0,0,w,h);g.strokeStyle='#3aa8ff';g.lineWidth=5;for(let r=40;r<256;r+=34){g.beginPath();g.arc(256,256,r,0,7);g.stroke();}})}));suelo.rotation.x=-Math.PI/2;B.add(suelo);
  const fondoP=new THREE.Mesh(new THREE.PlaneGeometry(40,14),new THREE.MeshBasicMaterial({map:cv(1024,360,(g,w,h)=>{const r=g.createLinearGradient(0,0,w,0);r.addColorStop(0,'#2a3cff');r.addColorStop(.5,'#b04cff');r.addColorStop(1,'#2a3cff');g.fillStyle=r;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.85)';for(let x=8;x<w;x+=28)g.fillRect(x,6,10,10);g.strokeStyle='#5ff';g.lineWidth=6;for(let x=60;x<w;x+=120){g.strokeRect(x,60,70,260);}})}));fondoP.position.set(0,7,-14);B.add(fondoP);
  const pan=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshBasicMaterial({map:logo.material.map}));pan.position.set(0,7.5,-13.8);B.add(pan);
  // mesas hexagonales + atriles
  const hexG=new THREE.CylinderGeometry(3.2,3.6,1.1,6,1,false);const mesa=new THREE.Mesh(hexG,new THREE.MeshBasicMaterial({color:'#8fb4ff',transparent:true,opacity:.85}));mesa.position.set(0,.55,-1);const plat=new THREE.Mesh(new THREE.CylinderGeometry(5.2,5.4,.3,6),new THREE.MeshBasicMaterial({color:'#dfe8ff'}));plat.position.set(0,.15,-1);B.add(plat);B.add(mesa);
  const conc=[];const RB=['#2050b0','#3a6ad0','#203a80'],RP=['#d04090','#202028','#e05090'];for(let i=0;i<6;i++){const s=i<3?-1:1;const f=persona({ropa:(s<0?RB:RP)[i%3],mujer:i==1||i==3||i==5,pelo:['#2a1a10','#5a3a20','#111','#c0a070','#3a2a1a','#2a1a10'][i],piel:['#f0c8a0','#e0b090','#c08860'][i%3]});f.position.set(s*(1.7+(i%3)*.75),.3,-2.2-(i%3)*.95);f.lookAt(0,.3,-1);B.add(f);conc.push(f);
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.45,.3,.9,12),new THREE.MeshBasicMaterial({color:i<3?'#3ad8ff':'#ff4cd0'}));st.position.set(f.position.x*0.8,.75,f.position.z+.4);B.add(st);}
  const host=persona({ropa:'#c8d4ea',pantalon:'#2c3550',piel:'#e8b896',pelo:'#c8c8c8',esc:1.1,brazos:1});host.position.set(-.3,.3,1.3);host.rotation.y=Math.PI;B.add(host);// Carlos Sobera (cara inventada): camisa azul clara, pantalón oscuro, de espaldas a la cámara
  const pp2=[];for(let f=0;f<6;f++)for(let c=0;c<12;c++)pp2.push({x:-6.5-c*.8-f*.45,y:.9+f*.55,z:-6+c*.95,ry:Math.PI/2});for(let f=0;f<4;f++)for(let c=0;c<8;c++)pp2.push({x:6.8+c*.8+f*.4,y:.9+f*.55,z:-4+c*.95,ry:-Math.PI/2});
  const pub=publico(pp2);B.add(pub);
  for(let f=0;f<6;f++){const gr=new THREE.Mesh(new THREE.BoxGeometry(.5,.55,12),new THREE.MeshLambertMaterial({color:'#2a3070'}));gr.position.set(-6.9-f*.45-4.4,.65+f*.55,-.8);B.add(gr);}
  // letras gigantes RUEDA al fondo, pantallas y luces
  const deco=new THREE.Group();B.add(deco);'RUEDA'.split('').forEach((ch,i)=>{const l=letraGigante(ch);deco.add(l);l.scale.setScalar(1.1);l.position.set(-6.8+i*3.4,9.6,-13.6);});
  const ledW=luces(24,30,13.2,-13.4);deco.add(ledW);const ledT=luces(14,22,9.8,-6,'#ffffff');B.add(ledT);
  for(let i=0;i<6;i++){const h=haz('#dff0ff',.1);h.position.set(-9+i*3.6,6,-8);h.rotation.z=(i-2.5)*.18;deco.add(h);}
  for(const s of[-1,1]){const sc=new THREE.Mesh(new THREE.PlaneGeometry(4,2.2),new THREE.MeshBasicMaterial({map:anillosTex('#3050ff','#9040e0')}));sc.position.set(s*9,6.5,-12.5);deco.add(sc);
    const tx=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.9),new THREE.MeshBasicMaterial({map:cvTxt('RUEDA LA LETRA'),transparent:true}));tx.position.set(s*9,6.5,-12.45);deco.add(tx);}
  const pod=[];for(const x of[-1.6,1.6]){const a=atril(x<0?'#3af0ff':'#ff5cf0');a.position.set(x,.3,-8);B.add(a);pod.push(a);}
for(const s of[-1,1]){const g=new THREE.Mesh(new THREE.BoxGeometry(5,.8,10),new THREE.MeshLambertMaterial({color:'#bcd8ff',emissive:'#3a6cff',emissiveIntensity:.6,transparent:true,opacity:.75}));g.position.set(s*6.8,.4,2);g.rotation.y=s*.5;B.add(g);}
  // puerta del logo
  const D=new THREE.Group();D.position.set(0,0,-12);B.add(D);const hoja=[];
  const stripe=cv(256,512,(g,w,h)=>{g.fillStyle='#071040';g.fillRect(0,0,w,h);g.fillStyle='#3df0ff';for(let x=26;x<w;x+=64)g.fillRect(x,8,22,h-16);g.strokeStyle='#8ff';g.lineWidth=10;g.strokeRect(4,4,w-8,h-8);});
  for(const s of[-1,1]){const p=new THREE.Group();p.position.x=s*3;const h=new THREE.Mesh(new THREE.BoxGeometry(3,8,.3),new THREE.MeshLambertMaterial({map:stripe,emissive:'#20a0c0',emissiveMap:stripe,emissiveIntensity:1}));h.position.x=-s*1.5;p.add(h);p.position.y=4;D.add(p);hoja.push(p);}
  const tras=new THREE.Mesh(new THREE.PlaneGeometry(6,8),new THREE.MeshBasicMaterial({map:cv(256,256,(g,w,h)=>{const r=g.createRadialGradient(128,128,10,128,128,128);r.addColorStop(0,'#ffffff');r.addColorStop(.3,'#a050ff');r.addColorStop(.7,'#3040ff');r.addColorStop(1,'#1a1060');g.fillStyle=r;g.fillRect(0,0,w,h);g.strokeStyle='rgba(120,220,255,.8)';g.lineWidth=4;for(let k=20;k<128;k+=18){g.beginPath();g.arc(128,128,k,0,7);g.stroke();}})}));tras.scale.set(1.3,1.1,1);tras.position.set(0,4.4,-5);D.add(tras);
  const trasG=new THREE.Group();trasG.position.z=-2;D.add(trasG);for(const x of[-1.1,1.1]){const a=atril(x<0?'#3af0ff':'#ff5cf0');a.scale.setScalar(.9);a.position.set(x,0,0);trasG.add(a);const f=persona({ropa:'#151520',pantalon:'#151520',piel:'#5a4a5a',pelo:'#111',mujer:x>0});f.position.set(x,0,-.7);trasG.add(f);}
  'UE'.split('').forEach((ch,i)=>{const l=letraGigante(ch);l.scale.setScalar(1.6);l.position.set(-1.6+i*3.2,5.5,-3.5);trasG.add(l);});
  const rampa=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,.3,3),new THREE.MeshLambertMaterial({color:'#d8e4ff',emissive:'#8060ff',emissiveIntensity:.5}));rampa.rotation.y=Math.PI;rampa.position.set(0,.15,2);D.add(rampa);
  const haces=[];for(let i=0;i<8;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.8,14,10,1,true),new THREE.MeshBasicMaterial({color:'#bfe8ff',transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));c.position.set((i-3.5)*1.8,7,3);c.rotation.z=(i-3.5)*.12;D.add(c);haces.push(c);}
  const bombillas=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,6,4),new THREE.MeshBasicMaterial({color:'#ffb040'}),40);for(let i=0;i<40;i++){const o=new THREE.Object3D();o.position.set((i-20)*.9,8.8,-.3);o.updateMatrix();bombillas.setMatrixAt(i,o.matrix);}D.add(bombillas);
  let modo='cabecera';
  function cab(t){const inA=t<10.4;A.visible=inA;B.visible=!inA;D.visible=false;plat.visible=mesa.visible=pub.visible=fondoP.visible=pan.visible=true;pod.forEach(p=>p.visible=true);deco.visible=true;hemi.intensity=2.6;sp.intensity=2.5;haces.forEach(h=>h.visible=false);host.visible=true;conc.forEach(c=>c.visible=true);
    if(inA){bgA.material.color.setScalar(t<2.6?L(.25,.6,t/2.6):1);C.fov=55;
      // 0-2.6 destello y burbujas oscuras; 2.6-5 discos con letras; 5-6.2 placas blancas; 6.2-8 burbujas; 8-10.4 logo con anillo
      const z=t*9;C.position.set(Math.sin(t*.3)*.6,Math.cos(t*.25)*.4,10-(t<8?z*.0:0));C.lookAt(0,0,-10);
      pg.attributes.position.array.forEach((v,i)=>{if(i%3==2){let q=pp[i]+t*14;pg.attributes.position.array[i]=((q+90)%90)-90+10;}});pg.attributes.position.needsUpdate=true;
      flash.visible=t<1.6;flash.position.set(0,.3,-3);flash.scale.setScalar(L(2,7,ez(t/.8))*(1-ez((t-1)/.6)));
      discs.forEach((d,i)=>{const u=d.userData;const k=t-2.4;d.visible=k>0&&t<6.4;const zz=u.z+k*11;d.scale.setScalar(1.6);d.position.set(u.x*(1+Math.max(0,zz)/6),u.y,zz);if(i<3){const q=ez((t-2.8)/1.4);d.position.set(L(9,3.2,q)+i*.6,L(-6,-2.2+i*1.4,q),L(-4,4.2-i*.6,q));d.scale.setScalar(1.25);d.rotation.set(.2,0,1.2);}d.rotation.set(1.1+Math.sin(k+u.r)*.3,u.r+k*.8,.3);});
      sprL.forEach((s,i)=>{s.visible=t>2.4;s.position.z+=0;s.scale.setScalar(1.4);});
      shard.forEach((b,i)=>{const k=t-5;b.visible=k>0&&k<1.4;b.position.set((i-2)*3.5+(i%2?1:-1)*k*4,(i%2?1.5:-1.5),2-k*2);b.rotation.set(.4*i+k,.9+k*1.5,.3*i);});
      const kl=ez((t-8)/.9);logo.visible=ring.visible=glow.visible=t>7.6;logo.position.set(0,0,0);logo.scale.setScalar(L(.2,1,kl)*(1+Math.max(0,t-9.6)*.9));logo.rotation.set(-Math.max(0,t-9.6)*.5,Math.max(0,t-9.6)*.6,Math.max(0,t-9.6)*.15);
      glow.visible=t>7.4&&t<9.8;glow.material.opacity=ez((t-7.4)/.6);glow.scale.setScalar(L(1.4,1,kl));
      for(let i=0;i<RN;i++){const a=i/RN*6.283+t*.7,r=L(9,5.1,kl);const o=new THREE.Object3D();o.position.set(Math.cos(a)*r,Math.sin(a)*r,0);o.scale.setScalar(t>9.6?0:1);o.updateMatrix();ring.setMatrixAt(i,o.matrix);}ring.instanceMatrix.needsUpdate=true;
    }else{// grúa sobre el público hacia el plató con Sobera en el centro
      const k=ez((t-10.4)/4.6);C.fov=60;C.position.set(L(-7,-1.5,k),L(7.5,5.2,k),L(8,9,k));C.lookAt(L(-.5,0,k),L(1.2,1.6,k),-3);
      conc.forEach((c,i)=>c.rotation.y+=0);}}
  function pta(t){deco.visible=false;pod.forEach(p=>p.visible=false);A.visible=false;B.visible=true;D.visible=true;host.visible=false;conc.forEach(c=>c.visible=t<4);
    const dark=t<4.3;sp.intensity=dark?.3:2.5;hemi.intensity=dark?.6:1.4;plat.visible=mesa.visible=false;fondoP.visible=pan.visible=false;haces.forEach(h=>h.visible=t>4.4);pub.visible=t<4.3;
    const k=ez(t/8.5);C.fov=58;C.position.set(0,L(6.5,3.6,k),L(12,-5.2,k));C.lookAt(0,L(2.6,3.4,k),-14);
    const ab=ez((t-5.6)/2);hoja.forEach(h=>{h.children[0].material.emissiveIntensity=t<4.5?.15:1;});hoja[0].rotation.y=-ab*.35;hoja[1].rotation.y=ab*.35;hoja[0].position.x=-3-ab*1.6;hoja[1].position.x=3+ab*1.6;}
  return {R,C,set(n){modo=n;},dur:n=>n=='cabecera'?15:8.5,
    update(t,asp){C.aspect=asp;(modo=='cabecera'?cab:pta)(t);C.updateProjectionMatrix();}};}
