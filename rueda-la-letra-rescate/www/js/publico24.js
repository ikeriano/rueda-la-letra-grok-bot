// Rueda la Letra 2.5 · grada del público animada y muy participativa (plató 3D Roblox de plato20.js).
// Añade manos y mueve torso, cabeza, pelo y manos de cada espectador con reacciones vivas.
//   aplauso / aplauso_suave: bote vertical energético + palmas rápidas (~5-7 Hz), desfase por persona
//   ovacion / jaleo: gran parte del público se levanta, salta y agita los brazos arriba
//   risa: carcajadas con vaivén lateral y botes · oh: se echan hacia atrás con manos en la cara
//   tension: inclinados hacia delante atentos · ambiente: público vivo que respira y se mueve
// Coste bajo (Redmi A2): matrices como mucho ~24 veces/s en reacción y ~12/s en reposo.
import * as THREE from './three.module.min.js';
const TAU=Math.PI*2;
const DEF={idle:1e9,ambiente:1e9,aplauso:3.4,aplauso_suave:2.4,ovacion:7.5,jaleo:4.5,risa:3.2,oh:2.0,tension:6};
export function crearPublico24({TM,HM,PM,gente}){
 const n=gente.length,parent=TM.parent;
 const base={torso:[],head:[],hair:[]};
 for(const [k,M] of [['torso',TM],['head',HM],['hair',PM]]){const a=M.instanceMatrix.array;for(let i=0;i<n;i++)base[k].push(Float32Array.from(a.slice(i*16,i*16+16)));}
 const hg=new THREE.SphereGeometry(.065,6,5);hg.scale(1,.85,1.1);
 const hands=new THREE.InstancedMesh(hg,new THREE.MeshLambertMaterial({color:'#fff'}),n*2);
 const c=new THREE.Color();for(let i=0;i<n;i++){const h=new THREE.Color();HM.getColorAt(i,h);c.copy(h).multiplyScalar(.96);hands.setColorAt(i*2,c);hands.setColorAt(i*2+1,c);}
 hands.frustumCulled=false;parent.add(hands);
 const ph=new Float32Array(n),fq=new Float32Array(n),amp=new Float32Array(n),stand=new Float32Array(n);
 for(let i=0;i<n;i++){ph[i]=Math.random()*TAU;fq[i]=.82+Math.random()*.42;amp[i]=.8+Math.random()*.4;stand[i]=Math.random();}
 const C={tipo:'ambiente',t0:0,dur:1e9,clock:0,last:-9,n};
 const tmp=new THREE.Matrix4();
 C.set=(tipo,{dur}={})=>{if(!(tipo in DEF))tipo='aplauso';const d=dur??DEF[tipo];
  if(C.tipo==='ovacion'&&C.clock-C.t0<C.dur*.7&&['aplauso','aplauso_suave','tension','ambiente'].includes(tipo))return;
  C.tipo=tipo;C.t0=C.clock;C.dur=d;C.last=-9;};
 const put=(M,i,b,dx,dy,dz,lean,rx,uy,fz)=>{const e=tmp.elements;for(let j=0;j<16;j++)e[j]=b[j];
  if(lean){const cs=Math.cos(lean),sn=Math.sin(lean);for(let r=0;r<3;r++){const y=e[4+r],z=e[8+r];e[4+r]=y*cs-z*sn;e[8+r]=y*sn+z*cs;}}
  e[12]=b[12]+rx[0]*dx+uy[0]*dy+fz[0]*dz;e[13]=b[13]+rx[1]*dx+uy[1]*dy+fz[1]*dz;e[14]=b[14]+rx[2]*dx+uy[2]*dy+fz[2]*dz;M.setMatrixAt(i,tmp);};
 C.apply=(k)=>{const t=C.clock,tp=C.tipo;
  for(let i=0;i<n;i++){const b=base.torso[i];
   const sx=Math.hypot(b[0],b[1],b[2])||1,sy=Math.hypot(b[4],b[5],b[6])||1,sz=Math.hypot(b[8],b[9],b[10])||1;
   const rx=[b[0]/sx,b[1]/sx,b[2]/sx],uy=[b[4]/sy,b[5]/sy,b[6]/sy],fz=[b[8]/sz,b[9]/sz,b[10]/sz];
   const f=fq[i],a=amp[i],p=ph[i];
   let dy=Math.sin(t*1.9+p)*.012,dx=Math.sin(t*.9+p)*.008,dz=0,lean=0,clap=0,armsUp=0;
   if(tp==='tension'){dy=Math.sin(t*.9+p)*.004;lean=-.09*k;dz=.03*k;}
   else if(tp==='aplauso'||tp==='aplauso_suave'){const s=tp==='aplauso_suave'?.68:1.15;clap=k*s*a;dy+=Math.abs(Math.sin(t*Math.PI*(6.8*f)+p))*.055*k*s;if(tp==='aplauso'&&stand[i]<.22){dy+=.16*k;armsUp=stand[i]<.1?k:0;}}
   else if(tp==='jaleo'){const ola=.5+.5*Math.sin(t*5.5+i*.14);clap=k*a;dy+=Math.abs(Math.sin(t*Math.PI*(7.4*f)+p))*.075*k+.22*k*ola*(stand[i]<.65?1:0);armsUp=stand[i]<.55?k:0;}
   else if(tp==='ovacion'){const pie=stand[i]<.82;clap=k*a;dy+=Math.abs(Math.sin(t*Math.PI*(7.8*f)+p))*.085*k;if(pie){dy+=.36*k;armsUp=stand[i]<.48?k:0;}}
   else if(tp==='risa'){const w=Math.sin(t*Math.PI*5.0*f+p);dx+=w*.05*k;lean=w*.19*k;dy+=Math.abs(w)*.032*k;clap=stand[i]<.35?k*.5:0;}
   else if(tp==='oh'){lean=.28*k;dz-=.055*k;dy+=.03*k;}
   const back=-Math.sin(lean)*.25;
   put(TM,i,b,dx,dy,dz,lean,rx,uy,fz);
   put(HM,i,base.head[i],dx,dy,dz+back,lean,rx,uy,fz);
   put(PM,i,base.hair[i],dx,dy,dz+back,lean,rx,uy,fz);
   for(let s=0;s<2;s++){const sg=s?1:-1;let lx,ly,lz;
    if(armsUp>0){const wave=Math.sin(t*Math.PI*4.8*f+p+s)*0.08;lx=sg*(.24+wave);ly=.66+Math.abs(Math.sin(t*Math.PI*4.2*f+p))*.12;lz=.08;}
    else if(clap>0){const w=.5+.5*Math.cos(t*Math.PI*9.0*f+p);const sep=.03+.115*w;lx=sg*(sep*Math.min(1,clap)+(1-Math.min(1,clap))*.2);ly=.24+Math.sin(t*Math.PI*9.0*f+p)*.03;lz=.27;}
    else if(tp==='oh'){lx=sg*.15;ly=.40;lz=.23;}
    else{lx=sg*.22;ly=-.18+Math.sin(t*1.6+p)*.02;lz=.06;}
    const j=i*2+s,e=tmp.elements;e.fill(0);e[0]=e[5]=e[10]=e[15]=1;
    e[12]=b[12]+rx[0]*(dx+lx)+uy[0]*(dy+ly)+fz[0]*(dz+lz);
    e[13]=b[13]+rx[1]*(dx+lx)+uy[1]*(dy+ly)+fz[1]*(dz+lz);
    e[14]=b[14]+rx[2]*(dx+lx)+uy[2]*(dy+ly)+fz[2]*(dz+lz);
    hands.setMatrixAt(j,tmp);}}
  TM.instanceMatrix.needsUpdate=HM.instanceMatrix.needsUpdate=PM.instanceMatrix.needsUpdate=hands.instanceMatrix.needsUpdate=true;};
 C.tick=(dt)=>{C.clock+=dt;const el=C.clock-C.t0;
  if(C.tipo!=='ambiente'&&C.tipo!=='idle'&&el>C.dur){C.tipo='ambiente';C.t0=C.clock;C.dur=1e9;}
  const active=C.tipo!=='ambiente'&&C.tipo!=='idle';
  const step=active?1/24:1/12;if(C.clock-C.last<step)return;C.last=C.clock;
  const k=active?Math.min(1,el/.18)*Math.min(1,(C.dur-el)/.35):1;
  C.apply(Math.max(0,k));};
 C.apply(0);return C;}
