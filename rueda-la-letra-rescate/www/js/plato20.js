// Rueda la Letra 2.5 · plató 3D nuevo basado en las 6 capturas de Roblox de Iker.
// Logo oficial RUEDA LA LETRA sin redibujar (img/logo.png). Optimizado para Redmi A2 (instancias + canvas, 30 fps).
import * as THREE from './three.module.min.js';
import {crearPublico24} from './publico24.js';
const TAU=Math.PI*2;
const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;};
const tx=(c,rep)=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=THREE.RepeatWrapping;t.repeat.x=rep;}t.anisotropy=2;return t;};
const lam=(c,o={})=>new THREE.MeshLambertMaterial({color:c,...o});
const bas=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
const pho=(c,o={})=>new THREE.MeshPhongMaterial({color:c,shininess:90,specular:0x99aacc,...o});
const ROSCO='ABCDEFGHIJLMNÑOPQRSTUVXYZ'.split('');
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();};

// ---------- cara frontal dibujada ----------
export function dibujaCara(g,cx,cy,s,o){
 const piel=o.piel||'#e8b896',sombra=o.sombra||'#c98e6c';
 g.save();g.translate(cx,cy);
 g.strokeStyle=o.cejas||o.pelo||'#3a2a1a';g.lineCap='round';g.lineWidth=s*.11;
 g.beginPath();g.moveTo(-s*.62,-s*.36);g.quadraticCurveTo(-s*.38,-s*.5,-s*.14,-s*.38);g.stroke();
 g.beginPath();g.moveTo(s*.62,-s*.36);g.quadraticCurveTo(s*.38,-s*.5,s*.14,-s*.38);g.stroke();
 for(const sx of[-1,1]){g.fillStyle='#fbfbf6';g.beginPath();g.ellipse(sx*s*.37,-s*.14,s*.19,s*.11,0,0,TAU);g.fill();
  g.fillStyle=o.iris||'#4a3020';g.beginPath();g.arc(sx*s*.37,-s*.13,s*.095,0,TAU);g.fill();g.fillStyle='#111';g.beginPath();g.arc(sx*s*.37,-s*.13,s*.045,0,TAU);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(sx*s*.37+s*.03,-s*.16,s*.025,0,TAU);g.fill();
  g.strokeStyle='rgba(60,30,20,.75)';g.lineWidth=s*.04;g.beginPath();g.ellipse(sx*s*.37,-s*.14,s*.2,s*.12,0,Math.PI*1.05,Math.PI*1.95);g.stroke();
  if(o.mujer){g.lineWidth=s*.035;g.strokeStyle='#1a1010';for(let k=0;k<3;k++){g.beginPath();g.moveTo(sx*s*(.25+k*.09),-s*.24);g.lineTo(sx*s*(.23+k*.1),-s*.31);g.stroke();}}
  if(o.gafas){g.strokeStyle='#202020';g.lineWidth=s*.05;g.strokeRect(sx*s*.37-s*.24,-s*.27,s*.48,s*.3);}}
 if(o.gafas){g.beginPath();g.moveTo(-s*.13,-s*.14);g.lineTo(s*.13,-s*.14);g.stroke();}
 g.strokeStyle=sombra;g.lineWidth=s*.06;g.beginPath();g.moveTo(-s*.02,-s*.08);g.quadraticCurveTo(-s*.1,s*.18,-s*.1,s*.2);g.quadraticCurveTo(0,s*.27,s*.12,s*.2);g.stroke();
 g.fillStyle=o.mujer?'rgba(230,110,110,.28)':'rgba(210,110,90,.16)';for(const sx of[-1,1]){g.beginPath();g.arc(sx*s*.52,s*.16,s*.16,0,TAU);g.fill();}
 if(o.barba&&o.perilla){g.fillStyle=o.barba;g.globalAlpha=.9;g.beginPath();g.moveTo(-s*.3,s*.36);g.quadraticCurveTo(0,s*.24,s*.3,s*.36);g.quadraticCurveTo(0,s*.33,-s*.3,s*.36);g.fill();g.beginPath();g.moveTo(-s*.18,s*.56);g.quadraticCurveTo(-s*.17,s*.8,0,s*.84);g.quadraticCurveTo(s*.17,s*.8,s*.18,s*.56);g.quadraticCurveTo(0,s*.64,-s*.18,s*.56);g.fill();g.globalAlpha=1;}
 else if(o.barba){g.fillStyle=o.barba;g.globalAlpha=.85;g.beginPath();g.moveTo(-s*.78,-s*.02);g.quadraticCurveTo(-s*.75,s*.75,0,s*.86);g.quadraticCurveTo(s*.75,s*.75,s*.78,-s*.02);g.lineTo(s*.62,s*.12);g.quadraticCurveTo(s*.4,s*.33,0,s*.3);g.quadraticCurveTo(-s*.4,s*.33,-s*.62,s*.12);g.closePath();g.fill();g.globalAlpha=1;}
 g.fillStyle=o.labios||(o.mujer?'#c4505a':'#a85a50');g.beginPath();g.moveTo(-s*.27,s*.41);g.quadraticCurveTo(0,s*.62,s*.27,s*.41);g.quadraticCurveTo(0,s*.47,-s*.27,s*.41);g.fill();
 g.fillStyle='#fff';g.beginPath();g.moveTo(-s*.2,s*.44);g.quadraticCurveTo(0,s*.53,s*.2,s*.44);g.quadraticCurveTo(0,s*.47,-s*.2,s*.44);g.fill();
 g.restore();}
const caraTex=o=>tx(cvs(256,128,(g,w,h)=>{const piel=o.piel||'#e8b896';g.fillStyle=piel;g.fillRect(0,0,w,h);
 const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(120,60,40,.25)');gr.addColorStop(.25,'rgba(0,0,0,0)');gr.addColorStop(.5,'rgba(120,60,40,.3)');gr.addColorStop(.75,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(120,60,40,.25)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 if(o.pelo&&!o.calvo){g.fillStyle=o.pelo;g.fillRect(0,0,w,h*(o.mujer?.3:.26));g.beginPath();g.ellipse(w*.75,h*.4,w*.2,h*.5,0,0,TAU);g.fill();}
 if(o.calvo&&o.barba){g.fillStyle=o.barba;g.globalAlpha=.25;g.fillRect(0,h*.62,w,h*.4);g.globalAlpha=1;}
 g.fillStyle=o.sombra||'#c98e6c';for(const x of[w*.5,0,w]){g.beginPath();g.ellipse(x,h*.52,7,11,0,0,TAU);g.fill();}
 dibujaCara(g,w*.25,h*.57,w*.135,o);}));

// ---------- persona low-poly ----------
export function humano(o){o=Object.assign({piel:'#e8b896',pelo:'#3a2a1a',ropa:'#2d4a3a',pantalon:'#2a2a34',zapato:'#141414',mujer:false,alto:1,chapa:null,equipo:null},o);
 const g=new THREE.Group();const P=lam(o.piel),R=lam(o.ropa),T=lam(o.pantalon);const s=o.mujer?.93:1;
 const add=(geo,m,x,y,z,sx,sy,sz)=>{const me=new THREE.Mesh(geo,m);me.position.set(x,y,z);if(sx)me.scale.set(sx,sy,sz);g.add(me);return me;};
 for(const sx of[-1,1]){const pierna=add(new THREE.CylinderGeometry(.075*s,.058,.84,8),o.falda&&o.mujer?P:T,sx*.095*s,.44,0);pierna.name='pierna';const zap=add(new THREE.BoxGeometry(.1,.07,.24),lam(o.zapato),sx*.095*s,.035,.05);zap.name='zapato';}
 if(o.falda)add(new THREE.CylinderGeometry(.17*s,.24*s,.42,10),lam(o.falda),0,.78,0,1,1,.75);
 add(new THREE.CylinderGeometry(.16*s,.155*s,.2,10),o.falda?lam(o.falda):T,0,.92,0,1,1,.7);
 const torso=add(new THREE.CylinderGeometry(.205*s,o.mujer?.15:.165,.56,12),R,0,1.29,0,1,1,.6);
 for(const sx of[-1,1])add(new THREE.SphereGeometry(.075*s,8,6),R,sx*.18*s,1.53,0,1,.8,1);
 if(o.camisa){const v=new THREE.Mesh(new THREE.CircleGeometry(.1,3),lam(o.camisa));v.rotation.z=-Math.PI/2;v.scale.set(1.9,.62,1);v.position.set(0,1.44,.124*s);g.add(v);for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.PlaneGeometry(.035,.3),lam(new THREE.Color(o.ropa).multiplyScalar(.6)));l.position.set(sx*.065,1.4,.126*s);l.rotation.z=sx*.32;g.add(l);}}
 if(o.mujer)add(new THREE.SphereGeometry(.1,8,6),R,0,1.38,.06,1.6,.8,.9);
 add(new THREE.CylinderGeometry(.05,.058,.11,8),P,0,1.6,0);
 const head=add(new THREE.SphereGeometry(.112,18,14),lam('#fff',{map:caraTex(o)}),0,1.74,0,.92,1.13,1);
 if(!o.calvo){const pm=lam(o.pelo);const cap=new THREE.Mesh(new THREE.SphereGeometry(.122,16,8,0,TAU,0,Math.PI*(o.mujer?.5:.42)),pm);cap.scale.set(.95,1.12,1.05);cap.position.set(0,1.755,-.006);cap.rotation.x=-.2;g.add(cap);if(!o.mujer){const tu=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),pm);if(o.perilla){tu.scale.set(1.62,.78,1.45);tu.position.set(0,1.855,.012);tu.rotation.x=-.25;}else{tu.scale.set(1.5,.55,1);tu.position.set(0,1.85,.05);}g.add(tu);}
  if(o.mujer||o.melena){const m=add(new THREE.CylinderGeometry(.12,.15,o.mujer?.36:.2,10,1,true,Math.PI*.55,Math.PI*.9),pm,0,o.mujer?1.6:1.68,-.01);m.material=lam(o.pelo,{side:THREE.DoubleSide});}
  if(o.rizos)for(let i=0;i<7;i++){const a=i/6*Math.PI;add(new THREE.SphereGeometry(.04,6,4),pm,Math.cos(a)*.1,1.84+Math.sin(a)*.02,-.02+Math.sin(a)*.03);}}
 if(o.barba&&o.perilla)add(new THREE.SphereGeometry(.045,8,6),lam(o.barba),0,1.635,.085,1,.75,.6);else if(o.barba)add(new THREE.SphereGeometry(.07,8,6),lam(o.barba),0,1.64,.06,1.2,.7,.8);
 const arms=[];for(const sx of[-1,1]){const sh=new THREE.Group();sh.position.set(sx*.215*s,1.52,0);g.add(sh);
  const up=new THREE.Mesh(new THREE.CylinderGeometry(.058,.05,.3,8),R);up.position.y=-.15;sh.add(up);
  const el=new THREE.Group();el.position.y=-.3;sh.add(el);const lo=new THREE.Mesh(new THREE.CylinderGeometry(.048,.04,.27,8),o.manga==='corta'?P:R);lo.position.y=-.135;el.add(lo);
  const ha=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),P);ha.position.y=-.3;ha.scale.set(.8,1.2,.6);el.add(ha);sh.rotation.z=sx*.12;el.rotation.x=-.25;arms.push({sh,el});}
 if(o.chapa){const c=tx(cvs(128,128,(q,w,h)=>{const gr=q.createRadialGradient(50,44,8,64,64,64);const col=o.equipo==='t'?['#bffff6','#18b8b0']:['#e2c8ff','#6a2ad8'];gr.addColorStop(0,col[0]);gr.addColorStop(1,col[1]);q.fillStyle=gr;q.beginPath();q.arc(64,64,60,0,TAU);q.fill();q.strokeStyle='#fff';q.lineWidth=7;q.stroke();q.fillStyle='#fff';q.font='bold 30px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText(o.chapa.toUpperCase().slice(0,8),64,66);}));
  const ch=new THREE.Mesh(new THREE.CircleGeometry(.075,20),bas('#fff',{map:c}));ch.position.set(.085,1.4,.13*s);g.add(ch);}
 g.scale.setScalar(o.alto);g.userData={head,arms,torso,o,base:{}};return g;}

// ---------- texturas del nuevo plató Roblox (v2.5) ----------
function drawGradRings(g,w,h,cx,cy,ringCount=7){
 const gr=g.createLinearGradient(0,0,w,0);
 gr.addColorStop(0,'#5ef2df');gr.addColorStop(.32,'#82d9f8');gr.addColorStop(.68,'#c69ef8');gr.addColorStop(1,'#f27ce8');
 g.fillStyle=gr;g.fillRect(0,0,w,h);
 g.save();
 const maxR=Math.hypot(w,h)*.58;
 for(let i=1;i<=ringCount;i++){
  const r=(i/ringCount)*maxR;
  g.strokeStyle='rgba(255,255,255,'+(i%2===0?.78:.48)+')';
  g.lineWidth=i%2===0?7:4;
  g.shadowColor='#ffffff';g.shadowBlur=18;
  g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke();
 }
 g.restore();
}

function texMuroRoblox(logoImg){
 return cvs(1024,512,(g,w,h)=>{
  drawGradRings(g,w,h,w/2,h/2,7);
  if(logoImg&&logoImg.complete&&logoImg.naturalWidth>0){
   const sz=Math.min(w,h)*.84;
   g.save();g.shadowColor='rgba(10,12,50,.45)';g.shadowBlur=22;
   g.drawImage(logoImg,(w-sz)/2,(h-sz)/2,sz,sz);
   g.restore();
  }
 });
}

function texLED(modo,o={},logoImg){
 return cvs(1024,512,(g,w,h)=>{
  drawGradRings(g,w,h,w/2,h/2,7);
  const rot=o.t||0;
  if(modo==='bote'){
   const pulse=1+.04*Math.sin(rot*4);g.save();g.translate(w/2,h/2);g.scale(pulse,pulse);
   const W=540,H=156;g.shadowColor='#7ff8ff';g.shadowBlur=40;g.fillStyle='#160a5a';g.beginPath();g.roundRect(-W/2,-H/2,W,H,H/2);g.fill();
   g.shadowBlur=0;g.lineWidth=10;g.strokeStyle='#bffcff';g.stroke();g.lineWidth=4;g.strokeStyle='#ff4ad8';
   g.beginPath();g.roundRect(-W/2+14,-H/2+14,W-28,H-28,(H-28)/2);g.stroke();
   g.fillStyle='#fff';g.font='900 104px Arial Black,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(o.bote||'200.000€',0,6);g.restore();
   g.fillStyle='#fff';g.font='bold 34px Arial';g.textAlign='center';g.fillText('BOTE',w/2,h/2+120);return;
  }
  if(modo==='larueda'||modo==='letras'){
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.shadowColor='#0a1a7a';g.shadowBlur=18;g.shadowOffsetY=8;
   g.font='900 120px Arial Black,Arial';g.fillText('LA RUEDA',w/2,h/2-18);
   if(o.bote){g.font='900 54px Arial Black,Arial';g.fillStyle='#bffcff';g.fillText('BOTE: '+o.bote,w/2,h/2+92);}
   return;
  }
  if(logoImg&&logoImg.complete&&logoImg.naturalWidth>0){
   const sz=Math.min(w,h)*.84;g.drawImage(logoImg,(w-sz)/2,(h-sz)/2,sz,sz);
  }
 });
}

function texSideScreen(sx,o={}){
 return cvs(512,768,(g,w,h)=>{
  drawGradRings(g,w,h,sx<0?w*.62:w*.38,h*.5,5);
  if(o.retrato){
   const p=o.retrato,cx=w/2;g.fillStyle='rgba(12,18,65,.32)';g.fillRect(0,0,w,h);
   g.fillStyle=p.ropa||'#2d4a3a';g.beginPath();g.moveTo(cx-150,h);g.quadraticCurveTo(cx-160,h*.52,cx,h*.48);g.quadraticCurveTo(cx+160,h*.52,cx+150,h);g.fill();
   g.fillStyle=p.piel||'#e8b896';g.fillRect(cx-24,h*.36,48,54);g.beginPath();g.ellipse(cx,h*.3,72,90,0,0,TAU);g.fill();
   if(!p.calvo){g.fillStyle=p.pelo;g.beginPath();g.ellipse(cx,h*.24,78,56,0,Math.PI,TAU);g.fill();if(p.mujer){g.fillRect(cx-80,h*.24,24,135);g.fillRect(cx+56,h*.24,24,135);}}
   dibujaCara(g,cx,h*.31,68,p);
   g.fillStyle=p.equipo==='t'?'#18c8c0':'#8b30f0';g.beginPath();g.arc(cx+62,h*.62,36,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.stroke();
   g.fillStyle='#fff';g.font='bold 18px Arial';g.textAlign='center';g.fillText((p.chapa||'').toUpperCase().slice(0,7),cx+62,h*.62+6);
   g.font='900 44px Arial';g.fillText((p.chapa||'').toUpperCase(),cx,h*.92);
  }
 });
}

function texTargetWall(){
 return cvs(512,320,(g,w,h)=>{
  g.fillStyle='#191338';g.fillRect(0,0,w,h);
  // vertical silver/purple light bars
  for(let i=0;i<9;i++){
   const x=16+i*56,bw=26;
   const gr=g.createLinearGradient(x,0,x+bw,0);
   gr.addColorStop(0,'rgba(120,100,190,.15)');gr.addColorStop(.5,'rgba(235,232,255,.88)');gr.addColorStop(1,'rgba(120,100,190,.15)');
   g.fillStyle=gr;g.fillRect(x,0,bw,h);
  }
  // golden concentric target rings in center
  const cx=w/2,cy=h/2;
  g.save();g.shadowColor='#ffcc44';g.shadowBlur=14;
  for(let k=1;k<=4;k++){
   g.strokeStyle=k%2?'#ffd65a':'#ffaa22';g.lineWidth=k===4?5:4;
   g.beginPath();g.arc(cx,cy,k*28,0,TAU);g.stroke();
  }
  // broken outer golden ring segments
  g.strokeStyle='#ffe27a';g.lineWidth=5;
  for(let a=0;a<4;a++){g.beginPath();g.arc(cx,cy,132,a*Math.PI/2+.18,a*Math.PI/2+1.25);g.stroke();}
  g.fillStyle='#ffffff';g.beginPath();g.arc(cx,cy,7,0,TAU);g.fill();
  g.restore();
 });
}

function texWavyHeader(){
 return cvs(512,96,(g,w,h)=>{
  const gr=g.createLinearGradient(0,0,w,0);
  gr.addColorStop(0,'#42e6df');gr.addColorStop(.45,'#3b5ce8');gr.addColorStop(1,'#e24ce8');
  g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.strokeStyle='rgba(255,255,255,.78)';g.lineWidth=3.5;
  for(let k=0;k<5;k++){
   const cx=(k+.5)*(w/5);
   g.beginPath();g.arc(cx,h*1.12,w*.12,Math.PI*1.05,Math.PI*1.95);g.stroke();
   g.beginPath();g.arc(cx,h*1.12,w*.08,Math.PI*1.08,Math.PI*1.92);g.stroke();
  }
 });
}

function texCinta(txt,fg,bg){
 return cvs(1024,140,(g,w,h)=>{
  const gr=g.createLinearGradient(0,0,w,0);
  if(bg){gr.addColorStop(0,bg);gr.addColorStop(1,bg);}
  else{gr.addColorStop(0,'#0c3a44');gr.addColorStop(.25,'#0a0f26');gr.addColorStop(.55,'#191248');gr.addColorStop(.82,'#341878');gr.addColorStop(1,'#0c3a44');}
  g.fillStyle=gr;g.fillRect(0,0,w,h);
  const label=(txt||'RUEDA LA LETRA').toUpperCase();
  g.fillStyle=fg||'#ffffff';g.textAlign='left';g.textBaseline='middle';
  let sz=58;g.font=`900 ${sz}px Arial Black,Arial`;
  while(g.measureText(label).width>w*.44&&sz>28){sz-=4;g.font=`900 ${sz}px Arial Black,Arial`;}
  const tw=g.measureText(label).width;
  const step=w/2;
  for(let rep=0;rep<2;rep++){
   const x0=rep*step+28;
   g.fillStyle=fg||'#ffffff';g.fillText(label,x0,h/2+3);
   const dx0=x0+tw+22,dx1=(rep+1)*step-20;
   g.fillStyle='rgba(255,255,255,.85)';
   for(let x=dx0;x<dx1;x+=26){g.beginPath();g.arc(x,h/2,4.5,0,TAU);g.fill();}
  }
 });
}

function texSalmon(){
 return cvs(1024,256,(g,w,h)=>{
  const gr=g.createLinearGradient(0,0,0,h);
  gr.addColorStop(0,'#ffa680');gr.addColorStop(.5,'#ff9472');gr.addColorStop(1,'#ffb08a');
  g.fillStyle=gr;g.fillRect(0,0,w,h);
  // floating dark confetti dots
  for(let i=0;i<95;i++){
   const x=(i*97+23)%w,y=14+((i*59)%(h-28)),r=3.5+(i%4)*2.4;
   g.fillStyle=i%3===0?'rgba(58,18,52,.85)':'rgba(84,26,64,.7)';
   g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
  }
  // crisp white scalloped arc lines along bottom
  g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=4.5;g.shadowColor='#ffffff';g.shadowBlur=10;
  for(let k=0;k<5;k++){
   const cx=w*(k+.5)/5;
   g.beginPath();g.ellipse(cx,h*1.12,w*.12,h*.56,0,Math.PI*1.08,Math.PI*1.92);g.stroke();
  }
 });
}

function texSuelo(){
 return cvs(1024,1024,(g,w,h)=>{
  const c=w/2;
  g.fillStyle='#060818';g.fillRect(0,0,w,h);
  // bold concentric / slightly spiral bands alternating black/navy, bright turquoise/mint, and lavender/purple
  const bands=15,step=c/bands;
  for(let i=bands;i>=1;i--){
   const r=i*step;
   const m=i%4;
   g.fillStyle=m===0?'#070918':m===1?'#52ebd9':m===2?'#090c22':'#9e6cff';
   g.beginPath();g.arc(c,c,r,0,TAU);g.fill();
  }
  // subtle spiral sweep overlays for dynamic Roblox floor look
  g.save();g.translate(c,c);
  for(let k=0;k<6;k++){
   g.rotate(TAU/6);
   g.strokeStyle=k%2?'rgba(94,242,230,.28)':'rgba(164,110,255,.28)';
   g.lineWidth=22;g.beginPath();
   for(let a=0;a<Math.PI*1.4;a+=.12){const rr=95+a*95;const px=Math.cos(a)*rr,py=Math.sin(a)*rr;a===0?g.moveTo(px,py):g.lineTo(px,py);}
   g.stroke();
  }
  // large faint semi-transparent letters across the floor (E, M, X, A, R, L, T, O)
  const FL=['E','M','X','A','R','L','T','O','S','N'];
  g.fillStyle='rgba(255,255,255,.24)';g.font='900 92px Arial Black,Arial';g.textAlign='center';g.textBaseline='middle';
  FL.forEach((ch,i)=>{
   const a=i/FL.length*TAU+.35;const rr=i%2?265:385;
   g.save();g.rotate(a);g.translate(0,-rr);g.fillText(ch,0,0);g.restore();
  });
  g.restore();
  const vig=g.createRadialGradient(c,c,180,c,c,c);vig.addColorStop(0,'rgba(0,0,0,0)');vig.addColorStop(1,'rgba(4,5,18,.58)');
  g.fillStyle=vig;g.fillRect(0,0,w,h);
 });
}

function texCenterDisc(){
 return cvs(512,512,(g,w,h)=>{
  const c=w/2;
  const gr=g.createLinearGradient(0,0,w,h);
  gr.addColorStop(0,'#171b38');gr.addColorStop(.45,'#5e6ea8');gr.addColorStop(.78,'#6ec8e8');gr.addColorStop(1,'#8a66c8');
  g.fillStyle=gr;g.fillRect(0,0,w,h);
  const rg=g.createRadialGradient(c,c,20,c,c,c);
  rg.addColorStop(0,'rgba(140,225,255,.35)');rg.addColorStop(.6,'rgba(40,48,96,.25)');rg.addColorStop(1,'rgba(12,14,32,.72)');
  g.fillStyle=rg;g.fillRect(0,0,w,h);
  g.save();g.shadowColor='#9ef6ff';g.shadowBlur=16;
  for(const [r,lw,al] of [[86,5,.9],[165,4,.65],[234,6,.85]]){
   g.strokeStyle=`rgba(200,245,255,${al})`;g.lineWidth=lw;g.beginPath();g.arc(c,c,r,0,TAU);g.stroke();
  }
  g.restore();
 });
}

function texWing(side){
 return cvs(256,128,(g,w,h)=>{
  const gr=g.createLinearGradient(0,0,w,0);
  if(side<0){gr.addColorStop(0,'#4cf2e0');gr.addColorStop(1,'#2c7cf0');}
  else{gr.addColorStop(0,'#b24cf8');gr.addColorStop(1,'#ff4ad8');}
  g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.strokeStyle='rgba(255,255,255,.82)';g.lineWidth=3.5;
  for(let k=0;k<3;k++){
   const cx=(k+.5)*(w/3);
   g.beginPath();g.arc(cx,h*1.12,w*.2,Math.PI*1.05,Math.PI*1.95);g.stroke();
   g.beginPath();g.arc(cx,h*1.12,w*.12,Math.PI*1.1,Math.PI*1.9);g.stroke();
  }
 });
}

// ---------- reparto ----------
export const REPARTO={
 carlos:{piel:'#dca07e',pelo:'#d2d2d0',cejas:'#9a948e',barba:'#b8b4b0',perilla:true,ropa:'#1c2950',camisa:'#c4d6f0',pantalon:'#161a2a',chapa:null,alto:1.03},
 fran:{piel:'#eab89a',calvo:true,barba:'#3a2a1e',ropa:'#6a2ad8',chapa:'Fran',equipo:'p'},
 lorena:{piel:'#f0c4a4',pelo:'#e8c878',mujer:true,ropa:'#b438e0',chapa:'Lorena',equipo:'p',alto:.97},
 alejandro:{piel:'#d8a07a',pelo:'#201410',rizos:true,barba:'#2a1a12',ropa:'#5c38c8',chapa:'Alejandro',equipo:'p'},
 diego:{piel:'#e6b090',pelo:'#1a1008',ropa:'#1898d8',chapa:'Diego',equipo:'t'},
 sara:{piel:'#f2c8a8',pelo:'#5a3218',mujer:true,ropa:'#20b8c8',chapa:'Sara',equipo:'t',alto:.96},
 arian:{piel:'#e8b898',pelo:'#5a3a20',mujer:true,ropa:'#1a7ae0',chapa:'Arianna',equipo:'t',alto:.96},
 rodrigo:{piel:'#e0aa88',pelo:'#5a3a1a',barba:'#4a2e18',ropa:'#26a0e8',chapa:'Rodrigo',equipo:'t'}};

export function crearPlato20(opts={}){
 const V3m=(x,y,z)=>new THREE.Vector3(x,y,z);
 const S=new THREE.Scene();S.background=new THREE.Color('#09081a');
 S.add(new THREE.HemisphereLight(0xdfe8ff,0x302058,1.35));
 const dl=new THREE.DirectionalLight(0xffffff,1.25);dl.position.set(-3,10,-7);S.add(dl);
 const dl2=new THREE.DirectionalLight(0xc0d4ff,.6);dl2.position.set(4,7,8);S.add(dl2);
 const key=new THREE.DirectionalLight(0xfff4ea,1.5);key.position.set(1.5,5.5,9);key.target.position.set(0,1.4,-1);S.add(key,key.target);

 // suelo con anillos turquesa/lavanda/negro y letras grandes semitransparentes
 const suelo=new THREE.Mesh(new THREE.CircleGeometry(17.5,64),new THREE.MeshPhongMaterial({map:tx(texSuelo()),shininess:110,specular:0x5577cc}));
 suelo.rotation.x=-Math.PI/2;S.add(suelo);

 const blanco=pho('#f4f6fc',{shininess:130});
 const neonBlanco=bas('#ffffff');
 const negro=pho('#111424',{shininess:170,specular:0x99aaff});
 const cristal=new THREE.MeshPhongMaterial({color:0xc8f0ff,transparent:true,opacity:.24,shininess:200,depthWrite:false,side:THREE.DoubleSide});
 const tira=(a,b,y,col)=>{const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);const m=new THREE.Mesh(new THREE.BoxGeometry(L,.055,.045),col?bas(col):neonBlanco);m.position.set((a[0]+b[0])/2,y,(a[1]+b[1])/2);m.rotation.y=-Math.atan2(dz,dx);S.add(m);return m;};

 // ===== 1 · CÍRCULO CENTRAL DEL PRESENTADOR + ATRIL DE CARLOS SOBERA =====
 const discMesh=new THREE.Mesh(new THREE.CylinderGeometry(2.35,2.58,.22,48),[pho('#121528',{shininess:160}),pho('#ffffff',{map:tx(texCenterDisc()),shininess:160}),pho('#121528')]);
 discMesh.position.set(0,.11,0);S.add(discMesh);
 const discRing=new THREE.Mesh(new THREE.TorusGeometry(2.36,.035,8,64),bas('#b8f4ff'));
 discRing.rotation.x=Math.PI/2;discRing.position.set(0,.225,0);S.add(discRing);

 // Atril de Carlos Sobera en el disco central (visible y usado en Con dos palabras)
 const atrilC=new THREE.Group();atrilC.position.set(0,.22,.48);S.add(atrilC);
 const ac=new THREE.Mesh(new THREE.CylinderGeometry(.32,.36,1.02,20),negro);ac.position.y=.51;atrilC.add(ac);
 const acl=new THREE.Mesh(new THREE.CylinderGeometry(.328,.368,.38,20,1,true),bas('#46d8ff',{transparent:true,opacity:.85}));acl.position.y=.52;atrilC.add(acl);
 const acBase=new THREE.Mesh(new THREE.TorusGeometry(.39,.035,8,28),bas('#5ef2ff'));acBase.rotation.x=Math.PI/2;acBase.position.y=.02;atrilC.add(acBase);
 const act=new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.04,20),cristal);act.position.y=1.04;atrilC.add(act);

 // ===== 2 · ESCENARIO FRONTAL (2 niveles blancos con neón + 2 podios + escalón hexagonal oscuro con borde neón) =====
 const FZ=-9;const fin=new THREE.Group();S.add(fin);
 // Nivel 1 (inferior blanco) y Nivel 2 (superior blanco)
 const st1=new THREE.Mesh(new THREE.BoxGeometry(11.4,.28,4.1),blanco);st1.position.set(0,.14,FZ+.55);fin.add(st1);
 const st2=new THREE.Mesh(new THREE.BoxGeometry(10.6,.3,3.2),blanco);st2.position.set(0,.43,FZ+.05);fin.add(st2);
 // Tiras de neón blanco en ambos niveles
 for(const [w,y,z] of [[11.44,.27,FZ+2.61],[11.44,.04,FZ+2.61],[10.64,.57,FZ+1.66],[10.64,.30,FZ+1.66]]){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,.055,.045),neonBlanco);m.position.set(0,y,z);fin.add(m);
 }
 // Escalón hexagonal / trapezoidal oscuro brillante delante del escenario con borde neón blanco
 const hexPts=[[-4.7,FZ+2.58],[4.7,FZ+2.58],[5.4,FZ+3.55],[3.4,FZ+4.45],[-3.4,FZ+4.45],[-5.4,FZ+3.55]];
 const hexSh=new THREE.Shape();hexPts.forEach(([x,z],i)=>i?hexSh.lineTo(x,-z):hexSh.moveTo(x,-z));hexSh.closePath();
 const hexMesh=new THREE.Mesh(new THREE.ExtrudeGeometry(hexSh,{depth:.16,bevelEnabled:false}),pho('#101326',{shininess:180,specular:0xaab8ff}));
 hexMesh.rotation.x=-Math.PI/2;S.add(hexMesh);
 for(let i=1;i<hexPts.length;i++)tira(hexPts[i],hexPts[(i+1)%hexPts.length],.165,'#ffffff');

 // 2 podios cilíndricos oscuros en el escenario frontal (izquierdo cian, derecho rosa/magenta)
 const atrilesF=[];
 for(const [x,c] of [[-1.75,'#38e0ff'],[1.75,'#ff58d8']]){
  const g=new THREE.Group();g.position.set(x,.58,FZ+.68);fin.add(g);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.30,.33,1.04,20),negro);b.position.y=.52;g.add(b);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(.36,.34,.06,20),pho('#222844'));top.position.y=1.05;g.add(top);
  const ringB=new THREE.Mesh(new THREE.TorusGeometry(.40,.04,8,28),bas(c));ringB.rotation.x=Math.PI/2;ringB.position.y=.03;g.add(ringB);
  const dot=new THREE.Mesh(new THREE.CircleGeometry(.11,18),bas(c));dot.position.set(0,.62,.325);g.add(dot);
  atrilesF.push(g);
 }

 // ===== 3 · PANTALLA CENTRAL GIGANTE (con LOGO OFICIAL img/logo.png) + 2 PANTALLAS VERTICALES + BARRA DORADA + ARCOS =====
 let logoImg=null;
 const muroC=texMuroRoblox(null);const muroT=tx(muroC);muroT.anisotropy=4;
 const ledC=texLED('logo',{},null);const ledT=tx(ledC);
 const ledM2=new THREE.Mesh(new THREE.PlaneGeometry(14.8,7.6),bas('#fff',{map:muroT}));
 ledM2.position.set(0,4.4,FZ-1.9);fin.add(ledM2);
 // Marco oscuro de la pantalla central
 const ledFrame=new THREE.Mesh(new THREE.BoxGeometry(15.2,8.0,.18),pho('#0d0f20'));ledFrame.position.set(0,4.4,FZ-2.02);fin.add(ledFrame);
 // Cargar el logo oficial exacto sin redibujar
 try{
  logoImg=new Image();logoImg.onload=()=>{
   const fresh=texMuroRoblox(logoImg);muroC.getContext('2d').drawImage(fresh,0,0);muroT.needsUpdate=true;
   if(ledModo==='logo'){ledM2.material.map=muroT;ledM2.material.needsUpdate=true;}
  };
  logoImg.src='img/logo.png';
 }catch(e){}

 // Barra de luz horizontal dorada encima de la pantalla central
 const goldBar=new THREE.Mesh(new THREE.BoxGeometry(14.4,.13,.13),bas('#ffd966'));goldBar.position.set(0,8.32,FZ-1.72);fin.add(goldBar);
 // Dos arcos luminosos en el techo (izquierdo cian, derecho rosa)
 for(const [sx,col] of [[-1,'#6af0ff'],[1,'#ff6ee8']]){
  const arc=new THREE.Mesh(new THREE.TorusGeometry(1.45,.075,8,32,Math.PI),bas(col));
  arc.position.set(sx*2.55,8.7,FZ-1.4);fin.add(arc);
 }

 // Dos pantallas laterales verticales altas (mismo degradado y anillos blancos)
 const lats=[];
 for(const sx of [-1,1]){
  const c=texSideScreen(sx);const t=tx(c);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(5.6,8.4),bas('#fff',{map:t}));
  m.position.set(sx*10.1,4.55,FZ-.7);m.rotation.y=-sx*.28;fin.add(m);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(5.82,8.62,.14),pho('#0d0f20'));
  fr.position.copy(m.position);fr.position.z-=.09;fr.rotation.y=m.rotation.y;fin.add(fr);
  lats.push({m,t,sx});
 }

 // ===== 4 · PANTALLAS LATERALES CON DIANA DORADA + CINTA RUEDA LA LETRA + CABECERA ONDULADA =====
 const targetT=tx(texTargetWall()),wavyT=tx(texWavyHeader()),sideBannerT=tx(texCinta('RUEDA LA LETRA'));
 for(const sx of [-1,1]){
  const wg=new THREE.Group();wg.position.set(sx*11.7,2.45,-3.2);wg.rotation.y=-sx*1.12;S.add(wg);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(6.4,3.8),bas('#fff',{map:targetT}));wg.add(scr);
  const bnr=new THREE.Mesh(new THREE.PlaneGeometry(6.4,.72),bas('#fff',{map:sideBannerT}));bnr.position.y=2.26;wg.add(bnr);
  const hdr=new THREE.Mesh(new THREE.PlaneGeometry(6.4,.84),bas('#fff',{map:wavyT}));hdr.position.y=3.04;wg.add(hdr);
  const backing=new THREE.Mesh(new THREE.BoxGeometry(6.6,5.6,.12),pho('#0a0c1c'));backing.position.set(0,.78,-.08);wg.add(backing);
 }

 // ===== 5 · PLATAFORMA SEMICIRCULAR DE CONCURSANTES (7 ATRILES OSCUROS + BARANDILLA CRISTAL + ALAS CIAN/MAGENTA) =====
 const PCZ=.35,R_IN=3.85,R_OUT=5.85,PH=.36,SA0=-Math.PI*.48,SA1=Math.PI*.48;
 const semiGrp=new THREE.Group();semiGrp.position.set(0,0,PCZ);S.add(semiGrp);
 // Superficie semicircular blanca / azul hielo iluminada
 const semiTop=new THREE.Mesh(new THREE.RingGeometry(R_IN,R_OUT,56,1,SA0-Math.PI/2,SA1-SA0),pho('#e8f6ff',{shininess:140,emissive:0x223648}));
 semiTop.rotation.x=-Math.PI/2;semiTop.position.y=PH;semiGrp.add(semiTop);
 const semiFront=new THREE.Mesh(new THREE.CylinderGeometry(R_IN,R_IN,PH,56,1,true,SA0,SA1-SA0),pho('#d6ecff',{side:THREE.DoubleSide}));
 semiFront.position.y=PH/2;semiGrp.add(semiFront);
 const semiBack=new THREE.Mesh(new THREE.CylinderGeometry(R_OUT,R_OUT,PH,56,1,true,SA0,SA1-SA0),pho('#9bb8d8',{side:THREE.DoubleSide}));
 semiBack.position.y=PH/2;semiGrp.add(semiBack);
 // Neón blanco interior brillante en el borde del semicírculo
 const neonSemi=new THREE.Mesh(new THREE.TorusGeometry(R_IN+.02,.045,8,64,SA1-SA0),neonBlanco);
 neonSemi.rotation.x=Math.PI/2;neonSemi.rotation.z=SA0+Math.PI/2;neonSemi.position.y=PH+.01;semiGrp.add(neonSemi);
 // Barandilla curva de cristal translúcido + postes finos
 const glassRail=new THREE.Mesh(new THREE.CylinderGeometry(R_IN+.18,R_IN+.18,.88,56,1,true,SA0+.04,SA1-SA0-.08),cristal);
 glassRail.position.y=PH+.44;semiGrp.add(glassRail);
 const railTop=new THREE.Mesh(new THREE.TorusGeometry(R_IN+.18,.025,6,56,SA1-SA0-.08),bas('#e8f8ff'));
 railTop.rotation.x=Math.PI/2;railTop.rotation.z=SA0+.04+Math.PI/2;railTop.position.y=PH+.88;semiGrp.add(railTop);
 for(let i=0;i<=8;i++){
  const a=SA0+.05+(i/8)*(SA1-SA0-.1);
  const post=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.88,6),pho('#ccd8ee'));
  post.position.set(Math.sin(a)*(R_IN+.18),PH+.44,Math.cos(a)*(R_IN+.18));semiGrp.add(post);
 }
 // Paneles laterales de ala (izquierdo cian, derecho magenta, con arcos blancos)
 for(const sx of [-1,1]){
  const a=sx<0?SA0-.02:SA1+.02;
  const wing=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.92),bas('#fff',{map:tx(texWing(sx)),side:THREE.DoubleSide}));
  wing.position.set(Math.sin(a)*(R_IN+1.0),PH+.46,Math.cos(a)*(R_IN+1.0));
  wing.rotation.y=a+Math.PI/2;semiGrp.add(wing);
 }

 // 7 atriles cilíndricos oscuros a lo largo de la curva (0,1,2 = equipo morado; 3 = central decorativo; 4,5,6 = equipo turquesa)
 const COLT={p:['#ffd0fa','#e050ff','#9a18d8'],t:['#d0fffb','#3ae8ff','#10a8d0']};
 const texCirc=(team,n)=>cvs(128,128,(g,w,h)=>{const c=COLT[team];g.clearRect(0,0,w,h);
  g.fillStyle=c[2];g.beginPath();g.arc(64,64,52,0,TAU);g.fill();
  g.lineWidth=6;g.strokeStyle='#ffffff';g.stroke();
  if(n!=null){g.fillStyle='#fff';g.font='900 58px Arial Black,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),64,68);}
 });
 const podios=[];const R_LEC=4.78;
 const lectAngles=[];for(let i=0;i<7;i++)lectAngles.push(-Math.PI*.37+(i/6)*(Math.PI*.74));
 lectAngles.forEach((a,idx)=>{
  const lx=Math.sin(a)*R_LEC,lz=PCZ+Math.cos(a)*R_LEC,ry=a+Math.PI;
  const lg=new THREE.Group();lg.position.set(lx,PH,lz);lg.rotation.y=ry;S.add(lg);
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.29,.32,1.04,18),negro);body.position.y=.52;lg.add(body);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.35,.32,.06,18),pho('#222a44'));cap.position.y=1.05;lg.add(cap);
  const team=idx<3?'p':idx>3?'t':null;
  const ringCol=team==='p'?'#c050ff':team==='t'?'#38e8ff':'#8a7aff';
  const br=new THREE.Mesh(new THREE.TorusGeometry(.36,.03,6,24),bas(ringCol));br.rotation.x=Math.PI/2;br.position.y=.02;lg.add(br);
  if(team){
   const tex=tx(texCirc(team,null));
   const disco=new THREE.Mesh(new THREE.CircleGeometry(.13,24),bas('#fff',{map:tex,transparent:true}));disco.position.set(0,.68,.305);lg.add(disco);
   const puls=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,.04,12),bas(ringCol));puls.position.set(0,1.09,-.04);lg.add(puls);
   const d=new THREE.Object3D();d.position.set(lx,PH,lz);d.rotation.y=ry;S.add(d);
   podios.push({g:d,puls,disco,tex,team,base:puls.material.color.getHex()});
  }
 });
 // Referencias de mesas para planos de equipo (izquierda = p, derecha = t)
 const mesas={};
 for(const [team,idx] of [['p',1],['t',4]]){
  const p=podios[idx];const f=V3m(Math.sin(p.g.rotation.y),0,Math.cos(p.g.rotation.y));
  mesas[team]={g:p.g,c:p.g.position.clone().add(V3m(0,1.0,0)),n:f,tg:V3m(f.z,0,-f.x)};
 }
 function marcadorMesa(team,n){const P=podios.find(p=>p.team===team);if(!P)return;P.tex.image=texCirc(team,n==null?null:Math.round(n));P.tex.needsUpdate=true;}

 // ===== 6 · GRADAS SEMICIRCULARES DE PÚBLICO COLORIDO (5 FILAS) + 2 CINTAS LED + FASCIA CORAL CON PUNTOS Y ARCOS =====
 const A0=-Math.PI*.58,A1=Math.PI*.58,GR0=6.45,GRD=.86,GRH=.42,FILAS=5;
 const gradaMat=pho('#151832',{shininess:20});
 for(let f=0;f<FILAS;f++){
  const r=GR0+f*GRD,y=.34+f*GRH;
  const tread=new THREE.Mesh(new THREE.RingGeometry(r,r+GRD,36,1,A0-Math.PI/2,A1-A0),gradaMat);
  tread.rotation.x=-Math.PI/2;tread.position.set(0,y,PCZ);S.add(tread);
  const rise=new THREE.Mesh(new THREE.CylinderGeometry(r,r,GRH,36,1,true,A0,A1-A0),lam('#0b0d20',{side:THREE.DoubleSide}));
  rise.position.set(0,y-GRH/2,PCZ);S.add(rise);
  const lz=new THREE.Mesh(new THREE.CylinderGeometry(r+.01,r+.01,.028,36,1,true,A0,A1-A0),bas('#5294ff',{side:THREE.DoubleSide}));
  lz.position.set(0,y-.015,PCZ);S.add(lz);
 }
 const seats=[],gente=[];
 for(let f=0;f<FILAS;f++){
  const r=GR0+.45+f*GRD,y=.34+f*GRH;
  const n=Math.round((A1-A0)*r/.68);
  for(let i=0;i<n;i++){
   const a=A0+(i+.5)/n*(A1-A0);
   seats.push([a,r,y]);
   if(((i*7+f*5)%10)<9)gente.push([a,r,y,i*31+f*17]);
  }
 }
 const o3=new THREE.Object3D(),col=new THREE.Color();
 const seatG=new THREE.BoxGeometry(.48,.46,.40);
 const SM=new THREE.InstancedMesh(seatG,lam('#6688d8'),seats.length);
 seats.forEach(([a,r,y],i)=>{o3.position.set(Math.sin(a)*(r+.12),y+.23,PCZ+Math.cos(a)*(r+.12));o3.rotation.set(0,a+Math.PI,0);o3.scale.set(1,1,1);o3.updateMatrix();SM.setMatrixAt(i,o3.matrix);});
 S.add(SM);

 const ROPA=['#e648b8','#9a48f0','#3c88f6','#20c8b8','#f4a836','#e64858','#38b868','#f0d448','#f070a8','#5868f0','#e8e8f8','#e87438'];
 const PIEL=['#f0c8a8','#e0a888','#c88a68','#8a5a3a','#f4d0b4'];
 const PELO=['#1a1008','#4a2e18','#8a6a3a','#d8c088','#b0b0b0','#2a1a10'];
 const tG=new THREE.CylinderGeometry(.17,.2,.55,7);tG.scale(1,1,.6);
 const hG=new THREE.SphereGeometry(.11,7,5);hG.scale(.9,1.1,1);
 const pG=new THREE.SphereGeometry(.118,7,4,0,TAU,0,Math.PI*.45);
 const TM=new THREE.InstancedMesh(tG,lam('#fff'),gente.length),HM=new THREE.InstancedMesh(hG,lam('#fff'),gente.length),PM=new THREE.InstancedMesh(pG,lam('#fff'),gente.length);
 gente.forEach(([a,r,y,s],i)=>{
  const x=Math.sin(a)*r,z=PCZ+Math.cos(a)*r;
  o3.rotation.set(0,a+Math.PI,0);
  o3.position.set(x,y+.72,z);o3.updateMatrix();TM.setMatrixAt(i,o3.matrix);TM.setColorAt(i,col.set(ROPA[s%ROPA.length]));
  o3.position.set(x,y+1.12,z);o3.updateMatrix();HM.setMatrixAt(i,o3.matrix);HM.setColorAt(i,col.set(PIEL[s%PIEL.length]));
  o3.position.set(x,y+1.14,z);o3.updateMatrix();PM.setMatrixAt(i,o3.matrix);PM.setColorAt(i,col.set(PELO[(s>>2)%PELO.length]));
 });
 S.add(TM,HM,PM);
 let PUB=null;try{PUB=crearPublico24({TM,HM,PM,gente});}catch(e){console.warn('publico24',e);}

 // Dos cintas LED curvas apiladas «RUEDA LA LETRA · · · · ·» sobre las gradas
 const RB=GR0+FILAS*GRD+.35;const cintas=[];
 for(const [cy,rep] of [[3.95,-5],[5.00,-5]]){
  const c=texCinta('RUEDA LA LETRA');const t=tx(c,rep);
  const m=new THREE.Mesh(new THREE.CylinderGeometry(RB,RB,.88,64,1,true,A0-.1,(A1-A0)+.2),bas('#fff',{map:t,side:THREE.BackSide}));
  m.position.set(0,cy,PCZ);S.add(m);cintas.push({m,t,c});
 }
 // Fascia superior curva coral-naranja con puntos oscuros y arcos blancos festoneados
 const salT=tx(texSalmon(),5);
 const sal=new THREE.Mesh(new THREE.CylinderGeometry(RB+.08,RB+.08,2.2,64,1,true,A0-.12,(A1-A0)+.24),bas('#fff',{map:salT,side:THREE.BackSide}));
 sal.position.set(0,6.62,PCZ);S.add(sal);
 const tech=new THREE.Mesh(new THREE.CylinderGeometry(RB+1.5,RB+1.5,3.4,36,1,true),bas('#090818',{side:THREE.BackSide}));
 tech.position.set(0,10.2,PCZ);S.add(tech);

 // Luces ambientales suaves de plató (ligero para Redmi A2)
 const pl1=new THREE.PointLight(0x884cff,5,24,1.5),pl2=new THREE.PointLight(0x30e0ff,5,24,1.5);
 pl1.position.set(-4.5,6,-2);pl2.position.set(4.5,6,-2);S.add(pl1,pl2);
 let lucesModo='show',lucesI=1;
 function lucesUpd(t){
  const k=lucesModo==='oscuro'?.4:lucesI;
  pl1.intensity=5*k*(.9+.1*Math.sin(t*2));pl2.intensity=5*k*(.9+.1*Math.cos(t*1.7));
 }

 // ===== 7 · PERSONAJES Y POSICIONES =====
 const chars={};for(const k in REPARTO){const h=humano(REPARTO[k]);S.add(h);chars[k]=h;}
 const LUG={};
 podios.forEach((p,i)=>{
  const f=new THREE.Vector3(Math.sin(p.g.rotation.y),0,Math.cos(p.g.rotation.y));
  LUG['p'+i]={pos:p.g.position.clone().addScaledVector(f,-.62),ry:p.g.rotation.y};
 });
 LUG.carlos={pos:new THREE.Vector3(0,.22,-.25),ry:0};
 LUG.condos_p={pos:new THREE.Vector3(-.92,.22,.10),ry:.22};
 LUG.condos_f={pos:new THREE.Vector3(.92,.22,.10),ry:-.22};
 LUG.final0={pos:new THREE.Vector3(-1.75,.58,FZ+.08),ry:0};
 LUG.final1={pos:new THREE.Vector3(1.75,.58,FZ+.08),ry:0};
 LUG.fuera={pos:new THREE.Vector3(0,-50,0),ry:0};

 const lugar=(k,l)=>{const c=chars[k],L=LUG[l];if(!c||!L)return;c.position.copy(L.pos);c.rotation.y=L.ry;c.visible=l!=='fuera';c.userData.lugar=l;if(c.userData.sentado)sentar(k,false);};
 const sentar=(k,on)=>{const c=chars[k];if(!c)return;
  if(on){
   if(!c.userData.sitPivot){const piv=new THREE.Group();piv.position.set(0,.86,0);c.add(piv);
    c.children.slice().forEach(m=>{if(m.name==='pierna'||m.name==='zapato'){m.position.y-=.86;piv.add(m);}});
    c.userData.sitPivot=piv;}
   c.userData.sitPivot.rotation.x=-1.35;c.userData.sentado=true;
   const base=LUG[c.userData.lugar];if(base)c.position.y=base.pos.y-.34;
  }else if(c.userData.sitPivot){
   c.userData.sitPivot.rotation.x=0;c.userData.sentado=false;
   const base=LUG[c.userData.lugar];if(base)c.position.y=base.pos.y;
  }
 };
 const oDe=k=>{const o={...REPARTO[k]};const N=window.RLN;if(N&&o.chapa){try{o.chapa=N.pila(k)||o.chapa;const f=N.genero(k)==='f';if(f!==!!o.mujer){o.mujer=f;if(f){o.barba=null;o.perilla=false;o.calvo=false;o.rizos=false;if(!o.pelo||k==='fran')o.pelo='#5a3218';}}}catch(e){}}return o;};
 const personas=()=>{for(const k in chars){if(!REPARTO[k]||!REPARTO[k].chapa)continue;const o=oDe(k),sig=JSON.stringify(o);const c=chars[k];if(c.userData.sig===sig)continue;if(c.userData.sig===undefined&&sig===JSON.stringify(REPARTO[k])){c.userData.sig=sig;continue;}
  const h=humano(o);h.position.copy(c.position);h.rotation.y=c.rotation.y;h.visible=c.visible;h.userData.lugar=c.userData.lugar;h.userData.sig=sig;S.remove(c);S.add(h);chars[k]=h;}};
 const reparto=(asp)=>{try{personas();}catch(e){}lugar('carlos','carlos');['fran','lorena','alejandro'].forEach((k,i)=>lugar(k,'p'+i));['arian','rodrigo'].forEach((k,i)=>lugar(k,'p'+(4+i)));for(const k of['diego','sara'])lugar(k,k===asp?'p3':'fuera');};
 reparto('diego');

 const headPos=(k,v=new THREE.Vector3())=>{const c=chars[k];c.updateMatrixWorld();return c.userData.head.getWorldPosition(v);};
 const fwd=k=>{const r=chars[k].rotation.y;return new THREE.Vector3(Math.sin(r),0,Math.cos(r));};

 // ===== 8 · CÁMARAS Y REALIZACIÓN =====
 const cam=new THREE.PerspectiveCamera(48,16/9,.05,120);const cam2=new THREE.PerspectiveCamera(36,1,.05,60);
 const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
 const equipoShot=(t,D=3.6)=>{const M=mesas[t];const c=M.c.clone().addScaledVector(M.n,D);c.y=2.05;const tg=M.c.clone();tg.y=1.75;const c0=c.clone().addScaledVector(M.tg,.18);const r=[c0,tg,c,tg.clone()];r.fov=44;return r;};
 const mesaShot=(t,D,y,fov)=>{const M=mesas[t];const c=M.c.clone().addScaledVector(M.n,D);c.y=y+.35;const tg=M.c.clone();tg.y=y+.2;const c0=c.clone().addScaledVector(M.n,.25);const r=[c0,tg,c,tg.clone()];r.fov=fov;return r;};
 const PRESETS={
  general:()=>[V3(-2.4,4.8,-7.2),V3(0,1.6,4.2),V3(2.4,4.6,-6.8),V3(0,1.6,4.2)],
  general_alto:()=>[V3(0,7.2,-9.2),V3(0,1.4,4.2),V3(0,6.6,-8.6),V3(0,1.4,3.8)],
  dron:()=>[V3(-8.5,7.2,8.8),V3(0,2.4,-5.5),V3(8.5,6.8,8.8),V3(0,2.4,-5.5)],
  dron_bote:()=>[V3(0,6.2,6.4),V3(0,3.8,FZ-1.6),V3(3.2,3.4,1.5),V3(0,3.2,FZ-1.2)],
  cenital:()=>[V3(0,17.5,.2),V3(0,0,-1.8),V3(0,16.5,0),V3(0,0,-1.8)],
  mesa_p:()=>mesaShot('p',2.6,1.3,36),mesa_t:()=>mesaShot('t',2.6,1.3,36),
  frontal:()=>[V3(0,5.2,7.2),V3(0,3.0,-8.5),V3(0,4.8,6.6),V3(0,3.0,-8.5)],
  final:()=>[V3(0,3.6,3.6),V3(0,3.2,FZ-1.5),V3(0,3.2,2.8),V3(0,3.0,FZ-1.5)],
  lateral:()=>[V3(8.2,4.4,2.8),V3(-1.2,2.4,-5.5),V3(7.4,4.2,1.6),V3(-1.2,2.4,-5.5)],
  publico:()=>[V3(-2.6,4.2,-5.8),V3(1.2,2.4,7.5),V3(2.6,4.0,-5.8),V3(-1.2,2.4,7.5)],
  atril_carlos:()=>{const r=[V3(-.45,2.15,3.25),V3(0,1.45,-.35),V3(.45,2.05,3.15),V3(0,1.45,-.35)];r.fov=38;return r;},
  condos:()=>{const r=[V3(-.55,2.25,3.55),V3(0,1.45,-.55),V3(.55,2.15,3.45),V3(0,1.45,-.55)];r.fov=40;return r;},
  equipo_p:()=>equipoShot('p'),equipo_t:()=>equipoShot('t')
 };
 const cu=(k,d=1.05,dy=0,lat=0)=>{const h=headPos(k),f=fwd(k);const side=V3(f.z,0,-f.x);const p0=h.clone().addScaledVector(f,d*1.12).addScaledVector(side,lat+.08).add(V3(0,.04+dy,0)),p1=h.clone().addScaledVector(f,d).addScaledVector(side,lat-.04).add(V3(0,.02+dy,0));const t=h.clone().add(V3(0,-.04+dy*.6,0));return [p0,t,p1,t.clone()];};
 const mpCarlos=()=>{const h=headPos('carlos');const r=[V3(h.x-.22,h.y+.04,h.z+2.95),V3(h.x,h.y-.18,h.z),V3(h.x+.22,h.y+.02,h.z+2.85),V3(h.x,h.y-.18,h.z)];r.fov=30;return r;};
 const st={p0:V3(0,5,7),t0:V3(0,3,-8),p1:V3(0,5,7),t1:V3(0,3,-8),k:1,dur:1,t:0,nombre:'frontal',split:null,run:false,fov:48};
 function shot(n,{dur=6,instant=true,force=false}={}){if(window.__CAMLOCK&&!force)return;let r;const [kind,arg]=n.split(':');
  if(kind==='mp'&&arg==='carlos')r=mpCarlos();else if(kind==='cu')r=cu(arg,1.0);else if(kind==='mp')r=cu(arg,2.0,-.24);else if(kind==='rueda')r=cu(arg,1.15,-.16);
  else if(kind==='perfil'){const h=headPos(arg),f=fwd(arg);const s=V3(f.z,0,-f.x);r=[h.clone().addScaledVector(s,.95).addScaledVector(f,.3),h,h.clone().addScaledVector(s,.85).addScaledVector(f,.35),h];}
  else if(kind==='dos'){const [a,b]=arg.split(',');const A=headPos(a),B=headPos(b),m=A.clone().add(B).multiplyScalar(.5),f=fwd(a);const d=A.distanceTo(B)*.82+.7;r=[m.clone().addScaledVector(f,d*1.08).add(V3(0,.1,0)),m.clone().add(V3(0,-.2,0)),m.clone().addScaledVector(f,d).add(V3(0,.1,0)),m.clone().add(V3(0,-.2,0))];}
  else r=(PRESETS[n]||PRESETS.general)();
  st.p0.copy(r[0]);st.t0.copy(r[1]);st.p1.copy(r[2]);st.t1.copy(r[3]);st.fov=r.fov||48;st.k=0;st.dur=Math.max(.3,dur);st.nombre=n;st.split=null;}
 function split(a,b){st.split=a?[a,b]:null;}

 // ===== API de pantallas, cintas y pulsadores =====
 let ledModo='logo',ledO={};const led2d=ledC.getContext('2d');
 function led(m,o={}){ledModo=m;ledO=o;const mp=m==='logo'?muroT:ledT;if(ledM2.material.map!==mp){ledM2.material.map=mp;ledM2.material.needsUpdate=true;}if(m==='logo')return;const c=texLED(m,{...o,t:st.t},logoImg);led2d.drawImage(c,0,0);ledT.needsUpdate=true;}
 function lateral(i,k){const L=lats[i];if(!L)return;const c=texSideScreen(L.sx,k?{retrato:(()=>{const o=oDe(k);o.chapa=o.chapa||k;return o;})()}:{});L.m.material.map.dispose();L.m.material.map=tx(c);L.m.material.needsUpdate=true;}
 function cinta(txt,fg,bg){cintas.forEach((C,i)=>{const c=texCinta(txt||'RUEDA LA LETRA',fg,bg);C.m.material.map.dispose();C.t=tx(c,-5);C.m.material.map=C.t;C.m.material.needsUpdate=true;});}
 function puls(i,color){const p=podios[i];if(!p)return;p.puls.material.color.set(color||p.base);p.disco.material.color.set(color||'#ffffff');}
 const pulsDe=k=>{const m={fran:0,lorena:1,alejandro:2,diego:3,sara:3,arian:4,rodrigo:5};return m[k]??-1;};

 // ===== bucle de render =====
 let canvas=null,renderer=null,last=0,lastDraw=0;const sz=new THREE.Vector2(),fpsS=[];
 if(opts.canvas!==false){canvas=opts.canvas||document.createElement('canvas');if(!opts.canvas)canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0';renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;}
 function anima(t){for(const k in chars){const c=chars[k];if(!c.visible)continue;const u=c.userData;
  u.head.rotation.y=Math.sin(t*.8+(k.charCodeAt(0)%7))*.12;u.head.rotation.x=Math.sin(t*1.1)*.04;
  if(k==='carlos'||u.habla){u.arms[0].sh.rotation.x=-.48+Math.sin(t*2.1)*.32;u.arms[1].sh.rotation.x=-.44+Math.cos(t*1.7)*.32;u.arms[0].el.rotation.x=-.88;u.arms[1].el.rotation.x=-.88;}
  else{u.arms[0].sh.rotation.x=-.18;u.arms[1].sh.rotation.x=-.18;u.arms[0].el.rotation.x=-.72;u.arms[1].el.rotation.x=-.72;}}}
 const tmp=V3(0,0,0),tmp2=V3(0,0,0);
 function update(dt){st.t+=dt;if(st.k<1)st.k=Math.min(1,st.k+dt/st.dur);const e=st.k<.5?2*st.k*st.k:1-Math.pow(-2*st.k+2,2)/2;
  tmp.lerpVectors(st.p0,st.p1,e);tmp2.lerpVectors(st.t0,st.t1,e);
  tmp.x+=Math.sin(st.t*.31)*.04;tmp.y+=Math.sin(st.t*.23)*.025;cam.position.copy(tmp);cam.lookAt(tmp2);
  anima(st.t);if(PUB)PUB.tick(dt);lucesUpd(st.t);
  if((ledModo==='bote'||ledModo==='letras')&&Math.floor(st.t*10)!==Math.floor((st.t-dt)*10))led(ledModo,ledO);
  cintas.forEach((C,i)=>{C.t.offset.x=(st.t*(i===0?.006:-.005))%1;});}
 function render(r,w,h){r=r||renderer;if(!w){r.getSize(sz);w=sz.x;h=sz.y;}
  if(st.split){r.setScissorTest(true);for(let i=0;i<2;i++){const k=st.split[i];const c=cu(k,1.35,-.1);cam2.position.copy(c[2]);cam2.lookAt(c[3]);cam2.aspect=(w/2)/h;cam2.updateProjectionMatrix();r.setViewport(i*w/2,0,w/2,h);r.setScissor(i*w/2,0,w/2,h);r.render(S,cam2);}r.setScissorTest(false);r.setViewport(0,0,w,h);return;}
  cam.aspect=w/h;cam.fov=st.fov;cam.updateProjectionMatrix();r.render(S,cam);}
 function frame(now){if(!api.run)return;requestAnimationFrame(frame);const gap=(fpsS.length>=8&&fpsS.length<18)?48:32;if(now-lastDraw<gap)return;const dt=Math.min(.1,(now-last)/1000)*(opts.speed||1);last=now;lastDraw=now;fpsS.push(now);while(fpsS.length&&now-fpsS[0]>1000)fpsS.shift();api.fps=fpsS.length;
  const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;renderer.getSize(sz);if(sz.x!==w||sz.y!==h)renderer.setSize(w,h,false);update(dt);render(renderer,w,h);}
 const amb=[];S.children.forEach(o=>{if(o.isHemisphereLight||o.isDirectionalLight)amb.push([o,o.intensity]);});
 // ===== v2.9 · ESPECIALES DECORADOS POR OCASIÓN (🆕 INVENTADO, apagado / 'normal' por defecto) =====
 let espActual='normal';
 const espGroup=new THREE.Group();espGroup.name='especial_v29';S.add(espGroup);
 const espParts=[];
 function clearEsp(){while(espGroup.children.length){const c=espGroup.children[0];espGroup.remove(c);}espParts.length=0;}
 function addTree(x,z,s=1){
  const g=new THREE.Group();
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.14*s,.18*s,.7*s,8),lam('#5a3518'));trunk.position.y=.35*s;g.add(trunk);
  const cols=['#127a34','#179440','#1cae4d'];
  for(let i=0;i<3;i++){const cone=new THREE.Mesh(new THREE.ConeGeometry((1.05-i*.24)*s,1.15*s,10),lam(cols[i]));cone.position.y=(1.05+i*.68)*s;g.add(cone);}
  const star=new THREE.Mesh(new THREE.OctahedronGeometry(.22*s,0),new THREE.MeshBasicMaterial({color:0xffe44d}));star.position.y=3.05*s;g.add(star);
  const bCols=[0xff2a44,0xffd700,0x35e0ff,0xff66dd];
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,lv=i%3,r=(.82-lv*.2)*s;const b=new THREE.Mesh(new THREE.SphereGeometry(.09*s,8,6),new THREE.MeshBasicMaterial({color:bCols[i%4]}));b.position.set(Math.cos(a)*r,(1.0+lv*.65)*s,Math.sin(a)*r);g.add(b);}
  g.position.set(x,0,z);espGroup.add(g);
 }
 function addPumpkin(x,z,s=1){
  const g=new THREE.Group();
  const body=new THREE.Mesh(new THREE.SphereGeometry(.55*s,12,10),pho('#ff6a00',{emissive:0x661a00}));body.scale.set(1.15,.82,1.15);body.position.y=.45*s;g.add(body);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.07*s,.1*s,.28*s,6),lam('#2e6b1e'));stem.position.y=.92*s;g.add(stem);
  const eyeM=new THREE.MeshBasicMaterial({color:0xffee44});
  for(const sx of [-.18,.18]){const e=new THREE.Mesh(new THREE.SphereGeometry(.08*s,6,6),eyeM);e.position.set(sx*s,.52*s,.54*s);g.add(e);}
  const glow=new THREE.PointLight(0xff7700,1.4,6);glow.position.set(0,.7*s,.4*s);g.add(glow);
  g.position.set(x,0,z);espGroup.add(g);
 }
 function addPalm(x,z,s=1){
  const g=new THREE.Group();
  for(let i=0;i<5;i++){const segm=new THREE.Mesh(new THREE.CylinderGeometry((.16-i*.015)*s,(.18-i*.015)*s,.65*s,8),lam('#8c5a2b'));segm.position.set(Math.sin(i*.22)*.18*s,.32*s+i*.58*s,0);segm.rotation.z=-i*.06;g.add(segm);}
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const lf=new THREE.Mesh(new THREE.BoxGeometry(1.3*s,.08*s,.38*s),lam('#22b844'));lf.position.set(Math.cos(a)*.65*s+.18*s,3.15*s,Math.sin(a)*.65*s);lf.rotation.y=-a;lf.rotation.z=-.28;g.add(lf);}
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.38*s,12,10),pho('#ff4466',{emissive:0x441122}));ball.position.set(.85*s,.38*s,.4*s);g.add(ball);
  g.position.set(x,0,z);espGroup.add(g);
 }
 function addGalaPillar(x,z){
  const g=new THREE.Group();
  const col=new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,3.6,12),pho('#ffd24c',{emissive:0x4a3200,shininess:120}));col.position.y=1.8;g.add(col);
  const top=new THREE.Mesh(new THREE.OctahedronGeometry(.45,0),new THREE.MeshBasicMaterial({color:0xfff2aa}));top.position.y=3.9;g.add(top);
  g.position.set(x,0,z);espGroup.add(g);espParts.push({m:top,rot:1.6});
 }
 function addParticles(count,col,speedY,spread=12){
  const g=new THREE.SphereGeometry(.08,6,6),m=new THREE.MeshBasicMaterial({color:col});
  for(let i=0;i<count;i++){const p=new THREE.Mesh(g,m);p.position.set((Math.random()-.5)*spread,1+Math.random()*6,(Math.random()-.5)*spread);espGroup.add(p);espParts.push({m:p,vy:speedY*(.6+Math.random()*.8),ph:Math.random()*6.28});}
 }
 function setEspecial(tipo){
  espActual=(['navidad','halloween','verano','nochevieja'].includes(tipo)?tipo:'normal');
  clearEsp();
  // Restaura colores base de luces
  if(amb[0]){amb[0][0].color.setHex(0xffffff);if(amb[0][0].groundColor)amb[0][0].groundColor.setHex(0x403080);}
  if(espActual==='navidad'){
   if(amb[0]){amb[0][0].color.setHex(0xfff0dd);if(amb[0][0].groundColor)amb[0][0].groundColor.setHex(0x601020);}
   const l1=new THREE.PointLight(0xff3344,1.8,18);l1.position.set(-5.5,4.2,-2);espGroup.add(l1);
   const l2=new THREE.PointLight(0xffd744,1.8,18);l2.position.set(5.5,4.2,-2);espGroup.add(l2);
   addTree(-6.2,-3.8,1.15);addTree(6.2,-3.8,1.15);addTree(-5.8,3.6,.9);addTree(5.8,3.6,.9);
   // Guirnalda de luces navideñas sobre el fondo
   const gc=[0xff2a44,0xffd700,0x22ee66,0x44ccff];
   for(let i=0;i<16;i++){const x=-7.2+i*.96,y=5.4-Math.sin(i/15*Math.PI)*.7;const b=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshBasicMaterial({color:gc[i%4]}));b.position.set(x,y,-5.2);espGroup.add(b);}
   addParticles(36,0xffffff,-.9,14);
   try{cinta('🎄 ESPECIAL NAVIDAD · 🆕 INVENTADO','#fff7cc','#7a0c1e');}catch(e){}
  }else if(espActual==='halloween'){
   if(amb[0]){amb[0][0].color.setHex(0xd8a8ff);if(amb[0][0].groundColor)amb[0][0].groundColor.setHex(0x3a0a55);}
   const l1=new THREE.PointLight(0xff6600,2.2,18);l1.position.set(-5.2,3.5,-2);espGroup.add(l1);
   const l2=new THREE.PointLight(0xa020ff,2.2,18);l2.position.set(5.2,3.5,-2);espGroup.add(l2);
   addPumpkin(-5.6,-3.2,1.15);addPumpkin(5.6,-3.2,1.15);addPumpkin(-4.8,3.2,.95);addPumpkin(4.8,3.2,.95);
   addParticles(28,0xff9922,.45,13);
   try{cinta('🎃 ESPECIAL HALLOWEEN · 🆕 INVENTADO','#ffd89b','#3a084e');}catch(e){}
  }else if(espActual==='verano'){
   if(amb[0]){amb[0][0].color.setHex(0xfff8cc);if(amb[0][0].groundColor)amb[0][0].groundColor.setHex(0x0088aa);}
   const l1=new THREE.PointLight(0xffdd44,2.0,20);l1.position.set(0,6.5,-1);espGroup.add(l1);
   const l2=new THREE.PointLight(0x00e5ff,1.6,18);l2.position.set(-5.5,3.8,2);espGroup.add(l2);
   addPalm(-6.2,-3.4,1.1);addPalm(6.2,-3.4,1.1);
   addParticles(24,0xffee77,.3,13);
   try{cinta('☀️ ESPECIAL VERANO · 🆕 INVENTADO','#fffce0','#007a99');}catch(e){}
  }else if(espActual==='nochevieja'){
   if(amb[0]){amb[0][0].color.setHex(0xffeeb0);if(amb[0][0].groundColor)amb[0][0].groundColor.setHex(0x281860);}
   const l1=new THREE.PointLight(0xffd700,2.2,20);l1.position.set(-4.5,5,-2);espGroup.add(l1);
   const l2=new THREE.PointLight(0xffe888,2.2,20);l2.position.set(4.5,5,-2);espGroup.add(l2);
   addGalaPillar(-6.0,-3.4);addGalaPillar(6.0,-3.4);
   addParticles(40,0xffdf55,-.55,14);
   try{cinta('🎆 ESPECIAL NOCHEVIEJA · 🆕 INVENTADO','#fff5c0','#24125a');}catch(e){}
  }
  return espActual;
 }
 // Aplica automáticamente el especial guardado en Opciones (normal por defecto)
 try{const o=JSON.parse(localStorage.rl_opt||'{}');if(o.especial&&o.especial!=='normal')setEspecial(o.especial);}catch(e){}
 if(!window.__PLATOS29)window.__PLATOS29=[];
 const api={marcadorMesa,mesas,luces(m,i){lucesModo=m||'show';if(i!=null)lucesI=i;amb.forEach(([o,v])=>o.intensity=lucesModo==='oscuro'?v*.15:v);},S,cam,chars,podios,canvas,renderer,lugar,sentar,reparto,shot,split,led,lateral,cinta,puls,pulsDe,headPos,update,render,fps:0,run:false,st,FZ,
  publico(tipo,o){if(PUB)PUB.set(tipo,o||{});},publicoEstado(){return PUB?{tipo:PUB.tipo,n:PUB.n,t:+(PUB.clock-PUB.t0).toFixed(2)}:null;},start(){if(api.run||!canvas)return;api.run=true;last=performance.now();requestAnimationFrame(frame);},stop(){api.run=false;},
  setEspecial,getEspecial:()=>espActual,enPantalla(k){const v=headPos(k).project(cam);return {x:(v.x+1)/2,y:(1-v.y)/2};}};window.__PLATOS29.push(api);
 return api;}

export function crearPlato20Clasico(){const P=crearPlato20({canvas:false});
 const CAMS={plato:[[0,5.0,6.8],[0,3.0,-8.2]],general:[[0,5.6,-7.4],[0,1.6,4.2]],publico:[[0,3.8,-5.5],[0,2.4,7.5]],cantando:[[0,3.4,-4.4],[0,1.6,2.2]],fondo_rueda:[[0,3.2,2.8],[0,3.0,P.FZ-1.5]],fondo_rueda_rojo:[[0,3.2,2.8],[0,3.0,P.FZ-1.5]],
  host:[[0,2.15,3.25],[0,1.45,-.35]],equipos:[[-4.4,2.4,-1.0],[-2.6,1.6,2.8]],equipoP:[[-4.4,2.4,-1.0],[-2.6,1.6,2.8]],equipoB:[[4.4,2.4,-1.0],[2.6,1.6,2.8]],rueda:[[0,3.2,2.8],[0,3.0,P.FZ-1.5]],menu:[[-8.5,7.2,8.8],[0,2.4,-5.5]]};
 let t0=0;return {S:P.S,host:P.chars.carlos,CAMS,P,gesto:false,luz(){},get auto(){return true;},rojo(){},tick(t){const dt=t0?Math.min(.1,t-t0):0;t0=t;P.st.t+=dt;P.update(0);}};}
