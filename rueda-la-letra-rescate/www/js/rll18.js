/* Rueda la Letra 1.8 · novedades 🆕 INVENTADO: Rueda de oro, público reactivo, repeticiones a cámara lenta,
   Programa del día y récords guardados. Ligero para móviles modestos (Redmi A2): sin bucles propios fuera de los momentos clave. */
(function(){
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem('rl18_'+k);localStorage.setItem('rl18_'+k,v);}catch(e){}};
const fmt=n=>(+n).toLocaleString('es-ES');
const css=document.createElement('style');css.textContent=`
.r18inv{display:inline-block;background:#ffd23a;color:#3a1250;font:bold 1.9vh sans-serif;border-radius:1vh;padding:.2vh .8vh;margin-left:.8vh;vertical-align:middle}
#r18pub{position:fixed;left:0;right:0;bottom:0;height:24vh;pointer-events:none;z-index:40;overflow:hidden}
#r18pub i{position:absolute;bottom:-6vh;font-style:normal;font-size:5vh;animation:r18sube 1.8s ease-out forwards;will-change:transform,opacity}
@keyframes r18sube{to{transform:translateY(-22vh) scale(1.2);opacity:0}}
#r18ov{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(#3a1250ee,#12041ef5);color:#fff;font-family:T,sans-serif;text-align:center}
#r18ov h1{font-size:6vh;margin:1vh;color:#ffd23a;text-shadow:0 0 2vh #ffb000}#r18ov p{font-size:3.2vh;margin:.6vh 4vw}
#r18wheel{width:42vh;height:42vh;border-radius:50%;border:1.2vh solid #ffd23a;box-shadow:0 0 5vh #ffc400,inset 0 0 4vh #ffb000;position:relative;background:conic-gradient(#ffd23a 0 30deg,#7a2bd9 30deg 60deg,#ffd23a 60deg 90deg,#7a2bd9 90deg 120deg,#ffd23a 120deg 150deg,#7a2bd9 150deg 180deg,#ffd23a 180deg 210deg,#7a2bd9 210deg 240deg,#ffd23a 240deg 270deg,#7a2bd9 270deg 300deg,#ffd23a 300deg 330deg,#e8262d 330deg 360deg);will-change:transform}
#r18wheel b{position:absolute;inset:36%;border-radius:50%;background:#2a0a3a;display:flex;align-items:center;justify-content:center;font-size:4vh;color:#ffd23a}
#r18ptr{width:0;height:0;border-left:2.2vh solid transparent;border-right:2.2vh solid transparent;border-top:4vh solid #fff;margin-bottom:-1vh;z-index:2;filter:drop-shadow(0 0 1vh #000)}
#r18ov button{margin-top:2vh;font:bold 3vh sans-serif;padding:1.4vh 4vh;border-radius:3vh;border:0;background:#ffd23a;color:#3a1250}
#r18rep{position:fixed;inset:0;z-index:61;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden}
#r18rep img{width:100%;height:100%;object-fit:cover;filter:saturate(1.15) contrast(1.05);will-change:transform}
#r18rep .tag{position:absolute;left:3vw;top:11vh;background:#e8262d;color:#fff;font:bold 3vh sans-serif;padding:.6vh 1.6vh;border-radius:.8vh}
#r18rep .tag2{position:absolute;right:3vw;bottom:6vh;color:#fff;font:bold 3.6vh T,sans-serif;text-shadow:0 0 1vh #000}
#r18rep .slow{position:absolute;left:3vw;bottom:6vh;color:#ffd23a;font:bold 2.6vh sans-serif}`;
document.head.appendChild(css);
/* ---------- audio ---------- */
const play=(f,v=1)=>{try{const a=new Audio(f);a.volume=v;a.play().catch(()=>{});return a;}catch(e){return null;}};
const voz=(k,sub)=>new Promise(r=>{const a=play('voz/r18/'+k+'.mp3',1);const s=document.getElementById('subt');if(s&&sub){s.textContent=sub;document.getElementById('sub').classList.add('on');}
  if(!a)return r();let done=false;const f=()=>{if(!done){done=true;r();}};a.onended=f;a.onerror=f;setTimeout(f,9000);});
const T={};fetch('voz/r18/textos.json').then(r=>r.json()).then(j=>Object.assign(T,j)).catch(()=>{});
const W=ms=>new Promise(r=>setTimeout(r,ms));
/* ---------- 🆕 público reactivo + récord de racha (escucha los efectos del juego) ---------- */
let pub=null,racha=0,mejorRacha=0,lastPub=0;
function reac(tipo){if(document.body.classList.contains('r20on'))return;/* 2.4: en el programa 2.0 reacciona la grada 3D, sin emojis */const now=Date.now();if(now-lastPub<700)return;lastPub=now;
  if(!pub){pub=document.createElement('div');pub.id='r18pub';document.body.appendChild(pub);}
  const E={aplauso:['👏','👏','🙌','👏'],risa:['😂','🤣','😄'],ovacion:['🙌','🎉','👏','⭐','🥳'],oh:['😮','😯','🤭']}[tipo];
  const n=tipo==='ovacion'?9:5;for(let i=0;i<n;i++){const s=document.createElement('i');s.textContent=E[i%E.length];s.style.left=(5+Math.random()*90)+'vw';s.style.animationDelay=(i*.09)+'s';pub.appendChild(s);setTimeout(()=>s.remove(),2200);}
  const op=(()=>{try{return JSON.parse(localStorage.rl_opt||'{}');}catch(e){return {};}})();if(op.publicoOn===false)return;
  const v=Math.min(1,(op.publico??1)*.55);
  if(tipo==='risa')play('voz/r18/pub_risa.mp3',v);else if(tipo==='oh')play('voz/r18/pub_oh.mp3',v*.8);else if(tipo==='ovacion'){play('voz/r18/pub_bravo.mp3',v);setTimeout(()=>play('voz/r18/pub_ole.mp3',v),600);}else if(Math.random()<.35)play('voz/r18/pub_bravo.mp3',v*.7);}
const P0=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){try{const m=/aud\/([a-z_]+)\.mp3/.exec(this.src||'');if(m){const n=m[1];
  if(n==='acierto'||n==='acierto_rueda'){racha++;if(racha>mejorRacha)mejorRacha=racha;reac(racha>=4?'ovacion':'aplauso');if(n==='acierto_rueda'||racha>=3)momento('¡Acierto! Racha de '+racha);}
  else if(n==='fallo'){racha=0;reac(Math.random()<.5?'oh':'risa');}
  else if(n==='gana'){reac('ovacion');momento('¡Victoria!');}}}catch(e){}return P0.apply(this,arguments);};
/* ---------- 🆕 repeticiones a cámara lenta: guarda fotogramas del plató en los mejores momentos ---------- */
const MOM=[];let pend=null;
function momento(txt){if(pend)return;pend=txt;requestAnimationFrame(()=>requestAnimationFrame(cap));}
function cap(){const t=pend;pend=null;try{const c=document.getElementById('c3d');if(!c||!c.width)return;const w=480,h=Math.round(w*c.height/c.width);const k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(c,0,0,w,h);
  const d=k.toDataURL('image/jpeg',.82);if(d.length<6000)return;MOM.push({d,t});if(MOM.length>6)MOM.splice(1,1);}catch(e){}}
async function repeticion(){if(!MOM.length)return;const ov=document.createElement('div');ov.id='r18rep';ov.innerHTML='<img alt=""><div class="tag">⏪ REPETICIÓN</div><div class="slow">🐢 CÁMARA LENTA ×0,5 · 🆕 INVENTADO</div><div class="tag2"></div>';document.body.appendChild(ov);
  const im=ov.querySelector('img'),tg=ov.querySelector('.tag2');voz('repe');const L=MOM.slice(-3);
  for(const m of L){im.src=m.d;tg.textContent=m.t;im.animate([{transform:'scale(1.0) translateX(0)'},{transform:'scale(1.25) translateX(-3%)'}],{duration:2600,easing:'linear',fill:'forwards'});await W(2600);}
  ov.remove();MOM.length=0;}
/* ---------- 🆕 Rueda de oro (rara) + récords ---------- */
function overlay(html){const o=document.createElement('div');o.id='r18ov';o.innerHTML=html;document.body.appendChild(o);return o;}
async function ruedaOro(res,bt){const forz=/oro/.test(location.hash);if(!(forz||Math.random()<.08))return false;
  const o=overlay('<h1>✨ ¡RUEDA DE ORO! ✨<span class="r18inv">🆕 INVENTADO</span></h1><p>Bote en juego: <b>'+fmt(bt)+' €</b></p><div id="r18ptr"></div><div id="r18wheel"><b>×2</b></div><p id="r18msg">Si para en el <b style="color:#e8262d">rojo</b>… ¡el bote se duplica!</p>');
  reac('oh');await voz('oro_intro',T.oro_intro);
  const gana=forz?!/oronada/.test(location.hash):Math.random()<.5;const fin=360*6+(gana?345:15+Math.random()*290);
  const wh=o.querySelector('#r18wheel');play('aud/bed_rueda.mp3',.5);await wh.animate([{transform:'rotate(0)'},{transform:'rotate(-'+fin+'deg)'}],{duration:5200,easing:'cubic-bezier(.15,.7,.2,1)',fill:'forwards'}).finished;
  const msg=o.querySelector('#r18msg');
  if(gana){const nb=bt*2;localStorage.rl_bote=nb;msg.innerHTML='🏆 ¡BOTE DUPLICADO! Ahora vale <b>'+fmt(nb)+' €</b>';reac('ovacion');play('aud/aplausos.mp3',.6);await voz('oro_premio',T.oro_premio);}
  else{msg.innerHTML='¡Casi! El bote sigue creciendo para el próximo programa 💪';reac('aplauso');await voz('oro_casi',T.oro_casi);}
  window.__R18ORO=gana?'x2':'casi';await W(1500);o.remove();return gana;}
async function records(bt){const nb=+localStorage.rl_bote||bt;const msgs=[];
  if(nb>(+LS('bote')||0)){LS('bote',nb);msgs.push(['rec_bote','💰 Récord de bote: '+fmt(nb)+' €']);}
  if(mejorRacha>(+LS('racha')||0)){LS('racha',mejorRacha);msgs.push(['rec_racha','🔥 Récord de racha: '+mejorRacha+' aciertos seguidos']);}
  for(const [k,t] of msgs){const o=overlay('<h1>⭐ ¡NUEVO RÉCORD! ⭐</h1><p>'+t+'</p>');reac('ovacion');await voz(k,T[k]);await W(800);o.remove();}}
window.__R18={async fin(res,bt){await repeticion();await ruedaOro(res,bt);await records(bt);racha=0;mejorRacha=0;},repeticion,ruedaOro,momento,records:()=>({bote:+LS('bote')||0,racha:+LS('racha')||0})};
/* ---------- 🆕 Programa del día ---------- */
const NOMBRES=['Marcos','Sara','Elena','Javi','Nerea','Óscar','Paula','Hugo','Irene','Raúl','Celia','Mario','Alba','Diego','Noa','Iván'];
const FAMOS=[['Lucía Vega','actriz'],['Toni Ruiz','humorista'],['Carla Montes','cantante'],['Pablo Duarte','presentador'],['Rocío Alba','bailarina'],['Quique Sol','cocinero'],['Bea Lorca','periodista'],['Dani Mar','actor'],['Vero Pino','influencer'],['Leo Garrido','mago'],['Nuria Gala','escritora'],['Rafa Monte','deportista']];
function dia(d){d=d||new Date();const key=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();let s=key>>>0;const r=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
  const m=d.getMonth()+1,dd=d.getDate();let esp=(m===10&&dd>=24)||(m===11&&dd<=2)?'halloween':(m===12||(m===1&&dd<=6))?'navidad':(m===2||(m===3&&dd<=5))?'carnaval':['normal','normal','halloween','navidad','carnaval'][Math.floor(r()*5)];
  const pick=a=>a.splice(Math.floor(r()*a.length),1)[0];const n=NOMBRES.slice(),f=FAMOS.slice();
  return {fecha:dd+'/'+m+'/'+d.getFullYear(),esp,logo:1+Math.floor(r()*8),main:pick(n),op:pick(n),fam:{b:[pick(f),pick(f)],p:[pick(f),pick(f)]}};}
const ESPN={normal:'📺 Normal',halloween:'🎃 Halloween',navidad:'🎄 Navidad',carnaval:'🎭 Carnaval'};
async function programaDia(){const D=dia();try{localStorage.setItem('rl16_esp',D.esp);localStorage.setItem('rl16_logo',D.logo);['telecinco','original','bumper','programa','rueda'].forEach(n=>localStorage.setItem('rl16_logo_cab_'+n+'_'+D.esp,D.logo));}catch(e){}
  try{const A=window.__R16&&window.__R16();A&&A.aplicaEsp&&A.aplicaEsp(D.esp);A&&A.setLogo&&A.setLogo(D.logo);}catch(e){}
  if(window.__RIV){window.__RIV.main=D.main;window.__RIV.op=D.op;}if(window.__FAM){window.__FAM.b.splice(0,2,...D.fam.b);window.__FAM.p.splice(0,2,...D.fam.p);}
  window.__R18DIA=D;const o=overlay('<h1>📅 PROGRAMA DEL DÍA<span class="r18inv">🆕 INVENTADO</span></h1><p>'+D.fecha+'</p><p>Especial: <b>'+ESPN[D.esp]+'</b> · Logo de cabecera nº '+D.logo+'</p><p>Campeón: <b>'+D.main+'</b> · Rival en la oportunidad: <b>'+D.op+'</b></p><p>Famosos: '+D.fam.b.map(x=>x[0]).join(' y ')+' (azul) · '+D.fam.p.map(x=>x[0]).join(' y ')+' (morado)</p><button>▶ ¡Empezamos!</button>');
  reac('aplauso');const v=voz('dia_intro',T.dia_intro);await new Promise(r=>{o.querySelector('button').onclick=r;});o.remove();window.__jugar&&window.__jugar('programa');}
window.__R18.dia=dia;window.__R18.programaDia=programaDia;
/* ---------- botones en el menú ---------- */
function mb(em,t,s,id,f){const b=document.createElement('button');b.className='mbtn';b.id=id;b.innerHTML='<span class="ball">R</span><span><span class="em">'+em+'</span>'+t+' <span class="r18inv">🆕 INVENTADO</span><small>'+s+'</small></span>';b.onclick=f;return b;}
function recPanel(){const r=window.__R18.records();const o=overlay('<h1>🏅 Récords guardados<span class="r18inv">🆕 INVENTADO</span></h1><p>💰 Mejor bote: <b>'+(r.bote?fmt(r.bote)+' €':'todavía por estrenar')+'</b></p><p>🔥 Mejor racha: <b>'+(r.racha?r.racha+' aciertos seguidos':'todavía por estrenar')+'</b></p><p>¡Cada programa es una oportunidad de superarlos!</p><button>← Volver</button>');o.querySelector('button').onclick=()=>o.remove();}
new MutationObserver(()=>{const j=document.getElementById('m-jugar');if(j&&!document.getElementById('m-r18dia')){const D=dia();j.after(mb('📅','Programa del día','Hoy: '+ESPN[D.esp]+' · campeón '+D.main+' · cada día una emisión distinta','m-r18dia',programaDia),mb('🏅','Récords','Mejor bote y mejor racha guardados','m-r18rec',recPanel));}}).observe(document.getElementById('menu'),{childList:true,subtree:true});
})();
