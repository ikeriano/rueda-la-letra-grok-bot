// Plató 3D de Rueda la letra (copia de los fondos del sb3 y de las fotos del programa). Ligero para Redmi A2: Lambert, instancias, pocas caras.
import * as THREE from './three.module.min.js';
export function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const lam=(c,e,ei)=>new THREE.MeshLambertMaterial(e?{color:c,emissive:e,emissiveIntensity:ei||1}:{color:c});
const bas=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
// ---------- personas ----------
const caras={};function cara(piel,pelo,mujer){const k=piel+pelo+mujer;if(caras[k])return caras[k];
  return caras[k]=cv(128,128,(g,w,h)=>{g.fillStyle=piel;g.fillRect(0,0,w,h);g.fillStyle=pelo;g.fillRect(0,0,w,mujer?34:24);
    g.fillStyle='#fff';g.beginPath();g.ellipse(44,60,9,6,0,0,7);g.ellipse(84,60,9,6,0,0,7);g.fill();g.fillStyle='#3a2a1a';g.beginPath();g.arc(45,60,4.5,0,7);g.arc(85,60,4.5,0,7);g.fill();
    g.strokeStyle=pelo;g.lineWidth=4;g.beginPath();g.moveTo(34,47);g.lineTo(54,45);g.moveTo(74,45);g.lineTo(94,47);g.stroke();
    g.strokeStyle='rgba(120,60,40,.5)';g.lineWidth=3;g.beginPath();g.moveTo(64,64);g.lineTo(60,80);g.lineTo(66,82);g.stroke();
    g.strokeStyle=mujer?'#c03050':'#8a3a30';g.lineWidth=4;g.beginPath();g.arc(64,88,13,.25,Math.PI-.25);g.stroke();});}
export function persona(o){o=Object.assign({ropa:'#3050a0',pantalon:'#222230',piel:'#e8b896',pelo:'#3a2a1a',mujer:false,esc:1,brazos:0},o);
  const g=new THREE.Group(),R=lam(o.ropa),Pn=lam(o.pantalon),Pi=lam(o.piel),Pe=lam(o.pelo);
  for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.2,.9,.22),Pn);l.position.set(s*.13,.45,0);g.add(l);
    const z=new THREE.Mesh(new THREE.BoxGeometry(.21,.1,.32),lam('#1a1a1a'));z.position.set(s*.13,.05,.05);g.add(z);}
  const tor=new THREE.Mesh(new THREE.CylinderGeometry(.27,.21,.7,8),R);tor.position.y=1.25;g.add(tor);
  const hom=new THREE.Mesh(new THREE.SphereGeometry(.28,8,6,0,6.3,0,1.6),R);hom.scale.set(1.15,.5,.8);hom.position.y=1.58;g.add(hom);
  const cue=new THREE.Mesh(new THREE.CylinderGeometry(.07,.08,.12,6),Pi);cue.position.y=1.68;g.add(cue);
  const cab=new THREE.Mesh(new THREE.SphereGeometry(.16,14,10),[Pi]);cab.scale.set(.95,1.15,1);cab.position.y=1.86;g.add(cab);
  const fr=new THREE.Mesh(new THREE.PlaneGeometry(.22,.24),bas('#fff',{map:cara(o.piel,o.pelo,o.mujer)}));fr.position.set(0,1.86,.158);g.add(fr);
  const pel=new THREE.Mesh(new THREE.SphereGeometry(.172,12,8,0,6.3,0,o.mujer?1.9:1.25),Pe);pel.rotation.x=-.35;pel.position.y=1.9;g.add(pel);
  if(o.mujer){const m=new THREE.Mesh(new THREE.BoxGeometry(.34,.36,.12),Pe);m.position.set(0,1.72,-.1);g.add(m);}
  const arms=[];for(const s of[-1,1]){const a=new THREE.Group();a.position.set(s*.33,1.56,0);const b=new THREE.Mesh(new THREE.CylinderGeometry(.065,.055,.62,6),R);b.position.y=-.31;a.add(b);
    const m=new THREE.Mesh(new THREE.SphereGeometry(.06,6,5),Pi);m.position.y=-.64;a.add(m);a.rotation.z=s*.12;a.rotation.x=o.brazos?-1.2:0;g.add(a);arms.push(a);}
  g.userData.arms=arms;g.scale.setScalar(o.esc);return g;}
// público sentado con instancias (cuerpo, cabeza, pelo)
const ROPAS=['#d04050','#3060c0','#e0e0e0','#303030','#e0a030','#40a070','#a050c0','#f070a0','#6a8ab0','#8a5030'],PIELES=['#f0c8a0','#e0b090','#c08860','#8a5a3a'],PELOS=['#2a1a10','#5a3a20','#c0a070','#d0d0d0','#111'];
export function publico(pos){const n=pos.length,co=new THREE.Color(),o=new THREE.Object3D();
  const cu=new THREE.InstancedMesh(new THREE.CylinderGeometry(.24,.2,.62,7),lam('#fff'),n),ca=new THREE.InstancedMesh(new THREE.SphereGeometry(.15,8,6),lam('#fff'),n),pe=new THREE.InstancedMesh(new THREE.SphereGeometry(.16,8,5,0,6.3,0,1.3),lam('#fff'),n);
  pos.forEach((p,i)=>{const r=(i*2654435761>>>0)%1000/1000;o.rotation.set(0,p.ry||0,0);o.scale.setScalar(.95+r*.15);
    o.position.set(p.x,p.y+.31,p.z);o.updateMatrix();cu.setMatrixAt(i,o.matrix);cu.setColorAt(i,co.set(ROPAS[i*7%10]));
    o.position.set(p.x,p.y+.8,p.z);o.updateMatrix();ca.setMatrixAt(i,o.matrix);ca.setColorAt(i,co.set(PIELES[i*3%4]));
    o.position.set(p.x,p.y+.84,p.z);o.updateMatrix();pe.setMatrixAt(i,o.matrix);pe.setColorAt(i,co.set(PELOS[i*5%5]));});
  const g=new THREE.Group();g.add(cu,ca,pe);g.userData.anim=(t)=>{};return g;}
// ---------- piezas ----------
export function anillosTex(c1,c2){return cv(512,512,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,c1);r.addColorStop(1,c2);g.fillStyle=r;g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=4;for(let k=30;k<720;k+=46){g.beginPath();g.arc(w*.5,h*.62,k,0,7);g.stroke();}});}
export function letraGigante(ch,col){const t=cv(256,256,(g,w,h)=>{g.font='900 230px T,Arial Black,Arial';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col||'#ffffff';g.fillText(ch,w/2,h/2+12);});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(3,3),bas('#fff',{map:t,transparent:true,alphaTest:.5,side:THREE.DoubleSide}));return m;}
export function atril(col){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.5,16),lam('#15151c'));b.position.y=.75;g.add(b);
  const l=new THREE.Mesh(new THREE.CircleGeometry(.2,16),bas(col));l.position.set(0,1.15,.43);g.add(l);const tp=new THREE.Mesh(new THREE.CylinderGeometry(.44,.44,.06,16),bas(col));tp.position.y=1.52;g.add(tp);return g;}
export function luces(n,ancho,y,z,col){const m=new THREE.InstancedMesh(new THREE.SphereGeometry(.1,6,4),bas(col||'#fff6d0'),n),o=new THREE.Object3D();for(let i=0;i<n;i++){o.position.set((i/(n-1)-.5)*ancho,y,z);o.updateMatrix();m.setMatrixAt(i,o.matrix);}return m;}
export function haz(col,op){return new THREE.Mesh(new THREE.ConeGeometry(.9,16,10,1,true),bas(col||'#cfe8ff',{transparent:true,opacity:op||.14,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));}
function textoTira(txt,fondo,col){return cv(1024,96,(g,w,h)=>{g.fillStyle=fondo;g.fillRect(0,0,w,h);g.fillStyle=col;g.font='900 34px T,Arial';g.textBaseline='middle';g.textAlign='center';for(let k=0;k<3;k++)g.fillText(txt,w*(k+.5)/3,h/2+3+(k%2?4:0));g.fillStyle='rgba(0,0,0,.8)';for(let k=0;k<14;k++){g.beginPath();g.arc((k*137)%w,(k*53)%h,4+k%4,0,7);g.fill();}});}
// ---------- el plató completo ----------
export function crearSet(logo){const S=new THREE.Scene();S.background=new THREE.Color('#0a0a1e');
  S.add(new THREE.HemisphereLight('#e8ecff','#403070',2.2));const dl=new THREE.DirectionalLight('#ffffff',1.6);dl.position.set(2,8,6);S.add(dl);
  const logoTex=logo?new THREE.CanvasTexture(logo):null;if(logoTex)logoTex.colorSpace=THREE.SRGBColorSpace;
  // ZONA PLATÓ (x=0): pantalla con el logo, anillos, tarima hexagonal de cristal y dos atriles
  const Z=new THREE.Group();S.add(Z);
  const pant=new THREE.Mesh(new THREE.PlaneGeometry(16,8),bas('#fff',{map:anillosTex('#9a50e8','#30e0c0')}));pant.position.set(0,5,-10);Z.add(pant);
  for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(6,10),bas('#fff',{map:anillosTex('#8a3ae0','#18b090')}));p.position.set(s*10.5,5,-9);p.rotation.y=-s*.35;Z.add(p);
    const tor=new THREE.Mesh(new THREE.BoxGeometry(1.4,12,1),lam('#0c0c16'));tor.position.set(s*8.2,6,-9.5);Z.add(tor);}
  const techo=new THREE.Mesh(new THREE.BoxGeometry(18,2.6,1),lam('#0b0b14'));techo.position.set(0,10.3,-9.6);Z.add(techo);
  for(const [x,c] of [[-2.1,'#3af0ff'],[2.1,'#ff5cf0']]){const r=new THREE.Mesh(new THREE.TorusGeometry(1.2,.07,6,40),bas(c));r.scale.y=.35;r.position.set(x,10.6,-9);Z.add(r);}
  const barra=new THREE.Mesh(new THREE.BoxGeometry(11,.08,.1),bas('#ffcf50'));barra.position.set(0,9.4,-9);Z.add(barra);
  const lg=new THREE.Mesh(new THREE.PlaneGeometry(5.2,5.2),bas('#fff',{map:logoTex,transparent:true}));lg.position.set(0,5.4,-9.9);Z.add(lg);
  const suelo=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lam('#ffffff','#000',0));suelo.material.map=cv(512,512,(g,w,h)=>{g.fillStyle='#0c1630';g.fillRect(0,0,w,h);g.strokeStyle='rgba(120,220,255,.35)';g.lineWidth=3;for(let k=20;k<400;k+=30){g.beginPath();g.arc(w/2,h*.3,k,0,7);g.stroke();}});suelo.rotation.x=-Math.PI/2;Z.add(suelo);
  const refl=new THREE.Mesh(new THREE.PlaneGeometry(5,5),bas('#fff',{map:logoTex,transparent:true,opacity:.35,depthWrite:false}));refl.rotation.x=-Math.PI/2;refl.position.set(0,.62,-4);refl.scale.y=-1;refl.scale.set(1.2,-1.2,1);refl.position.y=.82;Z.add(refl);
  const hexG=new THREE.CylinderGeometry(6.4,6.4,.6,6);const hex=new THREE.Mesh(hexG,lam('#2a4a8a','#3050a0',.4));hex.material.transparent=true;hex.material.opacity=.7;hex.rotation.y=Math.PI/6;hex.scale.set(1.25,.35,.5);hex.position.set(0,.6,-5);Z.add(hex);
  const hexL=new THREE.LineSegments(new THREE.EdgesGeometry(hexG),new THREE.LineBasicMaterial({color:'#ffffff'}));hexL.rotation.copy(hex.rotation);hexL.scale.copy(hex.scale);hexL.position.copy(hex.position);Z.add(hexL);for(const dy of[-.14,-.28]){const l2=hexL.clone();l2.position.y+=dy;Z.add(l2);}
  for(const [x,c] of [[-1.5,'#3af0ff'],[1.5,'#ff5cf0']]){const a=atril(c);a.position.set(x,.6,-6);a.scale.setScalar(1.5);Z.add(a);}
  // presentador y equipos en el plató
  const host=persona({ropa:'#cfd6e4',pantalon:'#3a3f55',piel:'#e8b896',pelo:'#b8b8b8',esc:1.1});host.position.set(0,.6,-3.2);host.visible=false;Z.add(host);for(let i=0;i<22;i++){const s2=i<11?-1:1;const t=cv(64,64,(g)=>{g.fillStyle='#fff';g.beginPath();g.arc(32,32,26,0,7);g.fill();g.fillStyle='#222';g.font='900 30px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('ULNHVCIRQDP'[i%11],32,34);});const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t}));sp.scale.setScalar(.45);sp.position.set(s2*(7.5+((i*37)%30)/10),2.5+((i*53)%60)/10,-8.5);Z.add(sp);}
  const eqB=[],eqP=[];for(let i=0;i<3;i++){const b=persona({ropa:['#2050b0','#4070d0','#3060a0'][i],mujer:i==1,pelo:['#2a1a10','#5a3a20','#111'][i]});b.position.set(-4.2-i*.9,.6,-4+i*.7);b.rotation.y=.9;b.visible=false;Z.add(b);eqB.push(b);
    const p=persona({ropa:['#d04090','#e060a0','#b03070'][i],mujer:i!=1,pelo:['#c0a070','#2a1a10','#5a3a20'][i]});p.position.set(4.2+i*.9,.6,-4+i*.7);p.rotation.y=-.9;p.visible=false;Z.add(p);eqP.push(p);}
  // ZONA PÚBLICO (x=60): gradas con gente, tiras «RUEDA LA LETRA» y arcos
  const Pz=new THREE.Group();Pz.position.x=60;S.add(Pz);
  const pared=new THREE.Mesh(new THREE.PlaneGeometry(40,16),bas('#ff7a5c'));pared.position.set(0,10,-9);Pz.add(pared);
  for(const y of[13.4,11.0]){const t=new THREE.Mesh(new THREE.PlaneGeometry(26,1.7),bas('#fff',{map:textoTira('RUEDA LA LETRA','#151520','#ffe8a0')}));t.position.set(0,y,-8.9);Pz.add(t);}
  const arcos=new THREE.InstancedMesh(new THREE.TorusGeometry(1.6,.12,6,24,Math.PI),bas('#151520'),8),o=new THREE.Object3D();for(let i=0;i<8;i++){o.position.set(-11.4+i*3.3,15.2,-8.8);o.updateMatrix();arcos.setMatrixAt(i,o.matrix);}Pz.add(arcos);
  const asientos=new THREE.InstancedMesh(new THREE.BoxGeometry(.95,.7,.5),lam('#4a80f0','#2040a0',.5),15*5);const pos=[];
  for(let f=0;f<5;f++)for(let c=0;c<15;c++){const x=-9.8+c*1.4,y=3.0+f*1.3,z=-2.5-f*1.2;o.position.set(x,y,z);o.updateMatrix();asientos.setMatrixAt(f*15+c,o.matrix);pos.push({x,y:y-.05,z:z+.15});}
  Pz.add(asientos);for(let f=0;f<5;f++){const g=new THREE.Mesh(new THREE.BoxGeometry(24,1.3,1.2),lam('#141a40'));g.position.set(0,2.0+f*1.3,-2.5-f*1.2);Pz.add(g);}
  Pz.add(publico(pos));const val=new THREE.Mesh(new THREE.BoxGeometry(24,1.7,.2),lam('#e070a8','#a03070',.5));val.position.set(0,1.45,0);Pz.add(val);
  for(let i=0;i<8;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(.06,1.2,.25),bas('#e8e8f0'));p.position.set(-10.5+i*3,1.45,.12);Pz.add(p);}
  const sP=new THREE.Mesh(new THREE.PlaneGeometry(40,6),bas('#fff',{map:cv(8,64,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'#1a4050');r.addColorStop(1,'#141a3a');g.fillStyle=r;g.fillRect(0,0,w,h);})}));sP.rotation.x=-Math.PI/2;sP.position.set(0,.6,3);Pz.add(sP);
  // ZONA CANTANDO ESPERO (x=120): mismo público + tres atriles + focos rosas en el suelo + cartel
  const Cz=new THREE.Group();Cz.position.x=120;S.add(Cz);const p2=Pz.clone(true);p2.position.set(0,0,-2);Cz.add(p2);p2.children.forEach(c=>{if(c.material&&c.material.color&&c.material.color.getHexString()=='ff7a5c')c.material=bas('#a0503c');});
  const cart=new THREE.Mesh(new THREE.PlaneGeometry(9,1.5),bas('#fff',{map:cv(512,96,(g,w,h)=>{g.fillStyle='#8a3ad8';g.beginPath();g.roundRect(0,0,w,h,14);g.fill();g.fillStyle='#fff';g.font='900 54px T,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('CANTANDO ESPERO',w/2,h/2+3);}),transparent:true}));cart.scale.set(1.4,1.4,1);cart.position.set(-2,15.3,-8.7);Cz.add(cart);
  const tari=new THREE.Mesh(new THREE.BoxGeometry(30,1.1,.3),bas('#f4f4f8'));tari.position.set(0,.55,2.6);Cz.add(tari);
  for(let i=0;i<3;i++){const a=atril('#ff4cd0');a.scale.setScalar(1.6);a.position.set(-5.5+i*5.5,1.1,2.4);Cz.add(a);const f=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),bas('#ff5ce0'));f.rotation.x=-Math.PI/2;f.position.set(-5.5+i*5.5,.62,5.8);Cz.add(f);
    const h=new THREE.Mesh(new THREE.CircleGeometry(1.7,24),bas('#ff5ce0',{transparent:true,opacity:.3,depthWrite:false}));h.rotation.x=-Math.PI/2;h.position.set(-5.5+i*5.5,.63,5.8);Cz.add(h);}
  const sC=new THREE.Mesh(new THREE.PlaneGeometry(40,10),lam('#14143a'));sC.rotation.x=-Math.PI/2;sC.position.set(0,.6,6);Cz.add(sC);
  // ZONA RUEDA (x=180): pantalla azul gigante con franjas diagonales
  const Rz=new THREE.Group();Rz.position.x=180;S.add(Rz);
  const rT=(rojo)=>cv(512,384,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,rojo?'#ff4040':'#1a90ff');r.addColorStop(1,rojo?'#a01020':'#1040d0');g.fillStyle=r;g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=22;for(let x=-h;x<w;x+=70){g.beginPath();g.moveTo(x,0);g.lineTo(x+h*.6,h);g.stroke();}});
  const RT=[rT(0),rT(1)];const rp=new THREE.Mesh(new THREE.PlaneGeometry(24,18),bas('#fff',{map:RT[0]}));rp.position.set(0,6,-10);Rz.add(rp);
  // PLATÓ: gradas laterales llenas de público, carteles con nombre y grupos de luces (Heads, LineBars, Washes, LEDs)
  {const pp=[];const gm=lam('#1a1a48');for(const sg of[-1,1])for(let f=0;f<6;f++){const g=new THREE.Mesh(new THREE.BoxGeometry(1.1,.5,12),gm);g.position.set(sg*(9+f*1.1),.4+f*.6,1);Z.add(g);for(let c=0;c<14;c++)pp.push({x:sg*(9+f*1.1),y:.65+f*.6,z:-4.8+c*.85,ry:-sg*Math.PI/2});}
   const pub=publico(pp);Z.add(pub);}
  const tag=(t,col)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:cv(256,80,(g,w,h)=>{g.fillStyle=col;g.beginPath();g.roundRect(4,4,w-8,h-8,30);g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.stroke();g.fillStyle='#fff';g.font='900 40px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2+2);}),depthTest:false}));s.scale.set(1.1,.34,1);s.position.y=2.55;return s;};
  eqB.forEach((b,i)=>b.add(tag('Azul '+(i+1),'#1d5ae0')));eqP.forEach((b,i)=>b.add(tag('Rosa '+(i+1),'#d03a98')));
  const LG={heads:new THREE.Group(),linebars:new THREE.Group(),washes:new THREE.Group(),leds:new THREE.Group()};for(const k in LG)Z.add(LG[k]);
  for(let i=0;i<8;i++){const h=new THREE.Mesh(new THREE.CylinderGeometry(.25,.35,.5,8),bas('#fff6d0'));h.position.set(-10.5+i*3,12,-1);LG.heads.add(h);const c=haz(i%2?'#ff4cd0':'#5ad8ff',.12);c.position.set(-10.5+i*3,4,-1);c.rotation.z=(i-3.5)*.08;LG.washes.add(c);}
  for(const y of[9.5,11]){const b=new THREE.Mesh(new THREE.BoxGeometry(30,.12,.12),bas('#3af0ff'));b.position.set(0,y,-6);LG.linebars.add(b);}
  for(const y of[.7,8.6])LG.leds.add(luces(40,26,y,-6.5,'#ff8cf0'));
  let auto=true;
  const P={S,host,eqB,eqP,LG,luz(k,on){if(k==='auto'){auto=on;return;}LG[k].visible=on;},get auto(){return auto;},zonas:{plato:Z,publico:Pz,cantando:Cz,rueda:Rz},
    CAMS:{plato:[[0,4.4,9.2],[0,4.3,-8]],publico:[[60,6.2,16],[60,6.6,-4]],cantando:[[120,6.4,19],[120,6.2,-4]],fondo_rueda:[[180,6,8.5],[180,6,-10]],fondo_rueda_rojo:[[180,6,8],[180,6,-10]],
      host:[[0,2.7,1.2],[0,2.1,-3.2]],general:[[0,6,12],[0,2,-4]]},
    rojo(on){rp.material.map=RT[on?1:0];},
    gesto:false,tick(t){if(auto){LG.washes.children.forEach((c,i)=>c.rotation.z=Math.sin(t*.7+i)*.35);LG.leds.visible=(Math.floor(t*2)%4)!==3;}host.visible=!!this.gesto;if(this.gesto){const a=host.userData.arms;a[0].rotation.x=-1.1+Math.sin(t*3)*.5;a[1].rotation.x=-.4+Math.sin(t*2.3+1)*.6;a[1].rotation.z=.5;host.rotation.y=Math.sin(t*.8)*.2;}}};
  return P;}
