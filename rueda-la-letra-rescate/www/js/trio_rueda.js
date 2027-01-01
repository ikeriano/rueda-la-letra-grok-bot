/* Rueda la Letra · Trío ikeriano/Muse/Grok Bot (🆕 INVENTADO, apagado por defecto)
   Grok Bot entra tal cual es, violeta y sin marca INVENTADO sobre él. */
(function(){
'use strict';
const KEY='rl_trio_opt';
let estado={trio:false,presentador:false,noticias:false,grafismos:false,hashtagProg:false};
try{Object.assign(estado,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const guardar=()=>{try{localStorage.setItem(KEY,JSON.stringify(estado));}catch(e){}};
const $=s=>document.querySelector(s);
let vozGen=0,vozCola=Promise.resolve(),vozAudio=null;
window.__rlNoticiasLog=[];
function voz(texto,tono,quien){
  const gen=vozGen;
  window.__rlNoticiasLog.push({quien:quien||'',texto});
  vozCola=vozCola.then(async()=>{
    if(gen!==vozGen)return;
    try{
      if(window.RLPiper&&window.RLPiper.simd){
        const url=await window.RLPiper.decir(texto);
        if(gen!==vozGen)return;
        await new Promise(res=>{
          const a=new Audio(url);vozAudio=a;a.playbackRate=tono||1;
          const fin=()=>res();a.onended=fin;a.onerror=fin;
          setTimeout(fin,16000);a.play().catch(fin);
        });
        return;
      }
      throw new Error('sin Piper');
    }catch(e){
      if(gen!==vozGen||!window.speechSynthesis)return;
      await new Promise(res=>{
        const u=new SpeechSynthesisUtterance(texto);
        u.lang='es-ES';u.rate=1;u.pitch=tono||1;
        const v=speechSynthesis.getVoices().find(x=>/^es[-_]ES/i.test(x.lang))||speechSynthesis.getVoices().find(x=>/^es/i.test(x.lang));
        if(v)u.voice=v;u.onend=res;u.onerror=res;setTimeout(res,16000);
        speechSynthesis.speak(u);
      });
    }
  });
  return vozCola;
}
const css=document.createElement('style');
css.textContent=`
#rl-trio-ov{position:fixed;inset:0;z-index:99990;display:none;overflow:hidden;font-family:Fredoka,system-ui,sans-serif;color:#fff;
 background:radial-gradient(ellipse at 50% 120%,#7c3aed 0%,#3b0764 45%,#12002e 100%)}
#rl-trio-ov.on{display:block}
#rl-trio-ov .luces{position:absolute;inset:0;background:
 radial-gradient(circle at 15% 0%,rgba(45,212,191,.55),transparent 34%),
 radial-gradient(circle at 85% 0%,rgba(249,115,22,.5),transparent 34%),
 radial-gradient(circle at 50% 0%,rgba(236,72,153,.35),transparent 40%);animation:rltLuz 4s ease-in-out infinite alternate}
@keyframes rltLuz{from{opacity:.65}to{opacity:1}}
#rl-trio-ov .rueda{position:absolute;left:50%;top:46%;width:330px;height:330px;transform:translate(-50%,-50%);border-radius:50%;
 background:conic-gradient(#f97316,#facc15,#22c55e,#14b8a6,#3b82f6,#a855f7,#ec4899,#f97316);
 -webkit-mask:radial-gradient(circle,transparent 58%,#000 59%);mask:radial-gradient(circle,transparent 58%,#000 59%);
 animation:rltGira 26s linear infinite;opacity:.9}
@keyframes rltGira{to{transform:translate(-50%,-50%) rotate(360deg)}}
#rl-trio-ov .suelo{position:absolute;left:0;right:0;bottom:0;height:24%;background:linear-gradient(180deg,rgba(124,58,237,.25),#1e1b4b);border-top:3px solid #2dd4bf}
#rl-trio-ov h1{position:absolute;top:12px;left:0;right:0;text-align:center;margin:0;font-size:34px;letter-spacing:1px;
 text-shadow:0 3px 0 #7c2d12,0 6px 18px rgba(0,0,0,.6)}
#rl-trio-ov h1 b{color:#fb923c}
#rl-trio-ov .pers{position:absolute;bottom:9%;display:flex;flex-direction:column;align-items:center;gap:2px;animation:rltFlota 2.6s ease-in-out infinite alternate}
@keyframes rltFlota{from{transform:translateY(0)}to{transform:translateY(-7px)}}
#rl-trio-ov .pers img{height:185px;filter:drop-shadow(0 10px 14px rgba(0,0,0,.55))}
#rl-trio-ov .placa{background:#fff;color:#312e81;font-weight:800;border-radius:999px;padding:2px 14px;font-size:15px;box-shadow:0 3px 0 #f97316}
#rl-trio-ov .grok{width:128px;height:128px;border-radius:46% 54% 52% 48%/58% 58% 42% 42%;
 background:radial-gradient(circle at 35% 28%,#d8b4fe,#8b5cf6 55%,#5b21b6);display:flex;align-items:center;justify-content:center;
 font-size:25px;font-weight:900;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.5);box-shadow:0 14px 28px rgba(0,0,0,.5),inset 0 -12px 24px rgba(0,0,0,.25);
 animation:rltGrok 1.8s ease-in-out infinite alternate}
@keyframes rltGrok{from{transform:rotate(-3deg) scale(1)}to{transform:rotate(3deg) scale(1.05)}}
#rl-trio-ov .bocadillo{position:absolute;left:50%;bottom:31%;transform:translateX(-50%);max-width:72%;background:#fff;color:#1e1b4b;
 font-weight:800;font-size:19px;border-radius:18px;padding:10px 18px;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.45)}
#rl-trio-ov .bocadillo:after{content:'';position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);border:7px solid transparent;border-top-color:#fff;border-bottom:0}
#rl-trio-ov .cerrar{position:absolute;top:10px;right:12px;z-index:3;background:#f97316;color:#fff;border:0;border-radius:999px;
 font:800 16px Fredoka,system-ui;padding:8px 18px;cursor:pointer;box-shadow:0 4px 0 #9a3412}
#rl-trio-ov .mesa{position:absolute;left:50%;bottom:8%;transform:translateX(-50%);width:62%;height:74px;border-radius:16px 16px 6px 6px;
 background:linear-gradient(180deg,#0ea5e9,#1d4ed8 60%,#172554);border-top:6px solid #facc15;display:flex;align-items:center;justify-content:center;
 font-size:24px;font-weight:900;letter-spacing:1px;box-shadow:0 16px 34px rgba(0,0,0,.55)}
#rl-trio-ov .ticker{position:absolute;left:0;right:0;bottom:0;height:30px;background:#b91c1c;display:flex;align-items:center;overflow:hidden}
#rl-trio-ov .ticker span{white-space:nowrap;font-weight:800;font-size:16px;animation:rltTick 18s linear infinite}
@keyframes rltTick{from{transform:translateX(100vw)}to{transform:translateX(-100%)}}
#rl-trio-ov .directo{position:absolute;top:12px;left:12px;background:#dc2626;border-radius:8px;padding:4px 12px;font-weight:900;animation:rltLuz 1s infinite alternate}

/* Rueda la Letra Noticias con ikeriano y Muse: plató como el del juego */
#rl-trio-ov.noticias{background:linear-gradient(100deg,#1727a8 0%,#2b1bb8 34%,#5b21b6 72%,#7c1d9e 100%)}
#rl-trio-ov .nd-anillos{position:absolute;inset:-40% -20%;background:repeating-radial-gradient(circle at 50% 42%,transparent 0 46px,rgba(255,255,255,.13) 47px 49px,transparent 50px 96px)}
#rl-trio-ov .nd-panel{position:absolute;top:0;bottom:0;width:54px;opacity:.85}
#rl-trio-ov .nd-panel.izq{left:0;background:linear-gradient(90deg,#0ea5e9,#1d4ed8)}
#rl-trio-ov .nd-panel.der{right:0;background:linear-gradient(90deg,#db2777,#f43f5e)}
#rl-trio-ov .nd-logo{position:absolute;left:50%;top:0;width:232px;transform:translateX(-50%);filter:drop-shadow(0 10px 22px rgba(0,0,0,.45));animation:ndLogo 5s ease-in-out infinite alternate}
@keyframes ndLogo{from{transform:translateX(-50%) scale(1)}to{transform:translateX(-50%) scale(1.035)}}
#rl-trio-ov .nd-noticias{position:absolute;left:0;right:0;top:198px;text-align:center;font-size:40px;font-weight:900;letter-spacing:4px;color:#ffd23a;text-shadow:0 3px 0 #92400e,0 8px 20px rgba(0,0,0,.55)}
#rl-trio-ov .nd-hash{position:absolute;top:8px;left:64px;font-weight:900;font-size:16px;text-shadow:0 2px 8px #000}
#rl-trio-ov .nd-directo{position:absolute;top:30px;left:64px;background:#dc2626;border-radius:6px;padding:3px 10px;font-weight:900;font-size:14px;animation:rltLuz .9s infinite alternate}
#rl-trio-ov .nd-promo{position:absolute;top:8px;right:64px;width:168px;text-align:right;font-weight:800;font-size:16px;line-height:1.25;text-shadow:0 2px 8px #000}
#rl-trio-ov .nd-promo img{width:82px;display:block;margin-left:auto;border-radius:8px}
#rl-trio-ov .nd-pers{position:absolute;bottom:30px;z-index:2;text-align:center;will-change:transform}
#rl-trio-ov .nd-pers img{display:block;filter:drop-shadow(0 8px 12px rgba(0,0,0,.5))}
#rl-trio-ov .nd-pers .nd-placa{display:inline-block;background:#fff;color:#312e81;font-weight:900;border-radius:999px;padding:1px 12px;font-size:14px;box-shadow:0 3px 0 #f97316;margin-top:-8px;position:relative}
#rl-trio-ov .nd-pers.hablando .nd-placa{background:#ffd23a}
#rl-trio-ov .nd-mesa{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);width:580px;z-index:3}
#rl-trio-ov .nd-mesa-top{height:26px;background:linear-gradient(180deg,#ffffff,#c7d2fe);clip-path:polygon(4% 100%,10% 0,90% 0,96% 100%);box-shadow:0 6px 18px rgba(0,0,0,.4)}
#rl-trio-ov .nd-mesa-front{height:58px;background:linear-gradient(180deg,#1d4ed8,#0a2fa8);display:flex;align-items:center;justify-content:flex-end;padding-right:18px;font-size:24px;font-weight:900;letter-spacing:1px;border-top:3px solid #93c5fd}
#rl-trio-ov .nd-faldon{position:absolute;left:36px;bottom:30px;width:404px;z-index:4;background:#fff;color:#111827;border-left:7px solid #dc2626;padding:5px 12px 7px;box-shadow:0 10px 26px rgba(0,0,0,.45);animation:ndFaldon .45s ease-out}
@keyframes ndFaldon{from{transform:translateX(-26px);opacity:0}to{transform:none;opacity:1}}
#rl-trio-ov .nd-faldon .sec{color:#1d4ed8;font-weight:900;font-size:11px;letter-spacing:2px}
#rl-trio-ov .nd-faldon .nombres{font-weight:900;font-size:21px;line-height:1.1}
#rl-trio-ov .nd-faldon .tit{font-size:14.5px;line-height:1.2}
#rl-trio-ov .nd-ticker{position:absolute;left:0;right:0;bottom:0;height:24px;background:#0a2fa8;display:flex;align-items:center;overflow:hidden;z-index:5;border-top:2px solid #60a5fa}
#rl-trio-ov .nd-ticker span{white-space:nowrap;font-weight:800;font-size:14px;animation:rltTick 26s linear infinite}
#rl-trio-ov .nd-mosca{position:absolute;right:62px;bottom:112px;z-index:4;text-align:center;font-weight:900;text-shadow:0 2px 8px #000}
#rl-trio-ov .nd-mosca .cinco{display:inline-flex;align-items:center;gap:4px;background:rgba(14,165,233,.92);border-radius:999px;padding:2px 10px;font-size:19px}
#rl-trio-ov .nd-mosca .not{display:block;background:rgba(10,47,168,.92);border-radius:7px;padding:1px 8px;font-size:12px;color:#ffd23a;margin-top:2px}
#rl-trio-ov .nd-conexion{position:absolute;left:64px;top:86px;width:148px;z-index:4;background:rgba(5,10,36,.88);border:2px solid #38bdf8;border-radius:14px;padding:7px;text-align:center;transform:translateX(-190px);transition:transform .5s ease-out;box-shadow:0 12px 30px rgba(0,0,0,.5)}
#rl-trio-ov .nd-conexion.on{transform:none}
#rl-trio-ov .nd-conexion .cab{font-size:11px;font-weight:900;letter-spacing:1px;color:#7dd3fc}
#rl-trio-ov .nd-conexion .grok{width:86px;height:86px;margin:5px auto;font-size:19px}
#rl-trio-ov .nd-conexion .nom{font-weight:900}
#rl-trio-ov .nd-cerrar{position:absolute;left:64px;top:60px;z-index:6;background:rgba(249,115,22,.95);color:#fff;border:0;border-radius:999px;font:800 13px Fredoka,system-ui;padding:5px 13px;cursor:pointer}

#rl-graf{position:fixed;inset:0;z-index:99980;pointer-events:none;display:none;font-family:Fredoka,system-ui,sans-serif}
#rl-graf.on{display:block}
#rl-graf .hash{position:absolute;top:10px;left:12px;color:#fff;font-weight:900;font-size:19px;text-shadow:0 2px 8px #000}
#rl-graf .promo{position:absolute;top:10px;right:12px;background:linear-gradient(90deg,#7c3aed,#ec4899);color:#fff;font-weight:900;
 border-radius:10px;padding:6px 14px;font-size:15px;box-shadow:0 6px 18px rgba(0,0,0,.45);animation:rltFlota 2.4s ease-in-out infinite alternate}
#rl-graf .mosca{position:absolute;bottom:12px;right:14px;color:#fff;font-weight:900;font-size:17px;opacity:.92;text-shadow:0 2px 8px #000}
#rl-trio-opciones{margin:10px 0;padding:12px;border:2px solid #a855f7;border-radius:16px;background:rgba(59,7,100,.55)}
#rl-trio-opciones h3{margin:0 0 8px}
`;
document.head.appendChild(css);

const ov=document.createElement('div');ov.id='rl-trio-ov';document.body.appendChild(ov);
const graf=document.createElement('div');graf.id='rl-graf';
graf.innerHTML='<div class="hash">#RuedaLaLetra</div><div class="promo">A CONTINUACIÓN · La Rueda 🎡</div><div class="mosca">Rueda la Letra · HD</div>';
document.body.appendChild(graf);
const aplicarGraf=()=>graf.classList.toggle('on',!!estado.grafismos&&!ov.classList.contains('on'));
aplicarGraf();

let timers=[];
let rafId=null;
const limpiar=()=>{timers.forEach(clearInterval);timers=[];if(rafId)cancelAnimationFrame(rafId);rafId=null;vozGen++;if(vozAudio){try{vozAudio.pause();}catch(e){}vozAudio=null;}try{speechSynthesis.cancel();}catch(e){}};
function cerrar(){limpiar();ov.className='';ov.innerHTML='';aplicarGraf();}
function personajes(museGrande){
  return `
  <div class="pers" style="left:9%"><img src="img/trio/ikeriano.png" alt="ikeriano"><div class="placa">ikeriano</div></div>
  <div class="pers" style="left:50%;transform:translateX(-50%);animation-delay:.4s">
    <img src="img/trio/${museGrande?'muse-presentador':'muse'}.png" alt="Muse" style="height:${museGrande?215:185}px">
    <div class="placa">Muse${museGrande?' · Presentador':''}</div></div>
  <div class="pers" style="right:9%;animation-delay:.8s"><div class="grok">Grok</div><div class="placa">Grok Bot</div></div>`;
}
function bocadillos(frases){
  const b=ov.querySelector('.bocadillo');let i=0;
  const paso=()=>{const f=frases[i%frases.length];b.textContent=f[0];voz(f[1]||f[0],f[2]||1);i++;};
  paso();timers.push(setInterval(paso,4200));
}
function mostrar(escena){
  limpiar();ov.className='';graf.classList.remove('on');
  if(escena==='noticias'){
    ov.className='on noticias';
    const SEG=[
      {quien:'ikeriano',sec:'SALUDO',tit:'Buenas noches, bienvenidos a Rueda la Letra Noticias desde nuestro plató.',voz:'¡Buenas noches! Bienvenidos a Rueda la Letra Noticias, desde nuestro plató.',tono:1},
      {quien:'Muse',sec:'ÚLTIMA HORA',tit:'¡El dúo ikeriano y Muse ya presenta el telediario!',voz:'Última hora: ¡el dúo ikeriano y Muse ya presenta el telediario!',tono:1.28},
      {quien:'ikeriano',sec:'ECONOMÍA',tit:'El bote no para de subir programa a programa.',voz:'En economía: el bote no para de subir, programa a programa.',tono:1},
      {quien:'Grok Bot',sec:'CONEXIÓN EN DIRECTO',tit:'Grok Bot entra en directo: «¡Hola! Soy Grok Bot».',voz:'¡Hola! Soy Grok Bot. Encantado de estar en directo con vosotros.',tono:.72,conexion:true},
      {quien:'Muse',sec:'CULTURA Y ESPECTÁCULOS',tit:'A continuación, La Rueda. ¡Lo soso se acaba ya!',voz:'Y a continuación, La Rueda. ¡Lo soso se acaba ya!',tono:1.28},
      {quien:'ikeriano',sec:'DESPEDIDA',tit:'Esto ha sido Rueda la Letra Noticias. ¡Hasta mañana, campeones!',voz:'Esto ha sido Rueda la Letra Noticias. ¡Hasta mañana, campeones!',tono:1}];
    ov.innerHTML=`<div class="nd-anillos"></div><div class="nd-panel izq"></div><div class="nd-panel der"></div>
    <img class="nd-logo" src="img/logo.png" alt="Rueda la Letra"><div class="nd-noticias">NOTICIAS</div>
    <div class="nd-hash">#RuedaLaLetraNoticias</div><div class="nd-directo">● EN DIRECTO</div>
    <div class="nd-promo"><img src="img/logo.png" alt="">Rueda la letra<br>Cada tarde<br>En Telecinco</div>
    <div class="nd-conexion" id="nd-conexion"><div class="cab">● CONEXIÓN EN DIRECTO</div><div class="grok">Grok</div><div class="nom">Grok Bot</div></div>
    <div class="nd-pers" id="nd-ikeriano" style="left:282px"><img src="img/trio/ikeriano.png" style="height:188px" alt="ikeriano"><span class="nd-placa">ikeriano</span></div>
    <div class="nd-pers" id="nd-muse" style="right:282px"><img src="img/trio/muse-presentador.png" style="height:182px" alt="Muse"><span class="nd-placa">Muse</span></div>
    <div class="nd-mesa"><div class="nd-mesa-top"></div><div class="nd-mesa-front">RUEDA LA LETRA NOTICIAS</div></div>
    <div class="nd-faldon" id="nd-faldon"><div class="sec"></div><div class="nombres">ikeriano y Muse</div><div class="tit"></div></div>
    <div class="nd-mosca"><span class="cinco">5 HD</span><span class="not">RUEDA LA LETRA · NOTICIAS</span></div>
    <div class="nd-ticker"><span>◆ ÚLTIMA HORA: ikeriano y Muse presentan Rueda la Letra Noticias ◆ ECONOMÍA: El bote no para de subir ◆ SOCIEDAD: Abre el Museo de Rueda la letra ◆ CULTURA Y ESPECTÁCULOS: A continuación, La Rueda ◆ CONEXIÓN EN DIRECTO con Grok Bot ◆ Noticias de ficción salvo los datos de los programas ◆&nbsp;</span></div>
    <button class="nd-cerrar">← Volver</button>`;
    ov.classList.add('on');
    try{if(window.RLPiper&&window.RLPiper.preparar)window.RLPiper.preparar(SEG.map(x=>x.voz));}catch(e){}
    let idx=-1,hablando='';
    const paso=(n)=>{
      idx=(typeof n==='number')?n:(idx+1)%SEG.length;
      const g=SEG[idx];hablando=g.quien;
      const f=ov.querySelector('#nd-faldon');
      f.style.animation='none';f.offsetWidth;f.style.animation='';
      f.querySelector('.sec').textContent='RUEDA LA LETRA NOTICIAS · '+g.sec;
      f.querySelector('.tit').textContent=g.tit;
      ov.querySelector('#nd-conexion').classList.toggle('on',!!g.conexion);
      ov.querySelector('#nd-ikeriano').classList.toggle('hablando',g.quien==='ikeriano');
      ov.querySelector('#nd-muse').classList.toggle('hablando',g.quien==='Muse');
      voz(g.voz,g.tono,g.quien);
      return idx;
    };
    window.__rlNoticiasPaso=paso;
    paso(0);timers.push(setInterval(()=>paso(),5600));
    const t0=performance.now();
    const vida=(now)=>{
      const t=(now-t0)/1000;
      const anima=(id,fase,quien)=>{
        const e=ov.querySelector(id);if(!e)return;
        const habla=hablando===quien;
        const salto=Math.abs(Math.sin(t*(habla?5.2:2.6)+fase))*(habla?11:5);
        const giro=Math.sin(t*(habla?3.4:1.7)+fase)*(habla?4.5:2);
        const esc=habla?1.045+Math.sin(t*7+fase)*.012:1;
        e.style.transform=`translateY(${-salto}px) rotate(${giro}deg) scale(${esc})`;
      };
      anima('#nd-ikeriano',0,'ikeriano');anima('#nd-muse',1.9,'Muse');
      const gr=ov.querySelector('#nd-conexion .grok');
      if(gr){const h=hablando==='Grok Bot';gr.style.transform=`translateY(${-Math.abs(Math.sin(t*(h?5.6:2.8)))*(h?9:4)}px) rotate(${Math.sin(t*3)*5}deg) scale(${h?1.07:1})`;}
      rafId=requestAnimationFrame(vida);
    };
    rafId=requestAnimationFrame(vida);
    ov.querySelector('.nd-cerrar').onclick=cerrar;
  }else if(escena==='presentador'){
    ov.innerHTML=`<div class="luces"></div><div class="rueda"></div><div class="suelo"></div>
    <h1>🎙️ <b>MUSE</b> PRESENTADOR</h1>${personajes(true)}
    <div class="bocadillo"></div><button class="cerrar">← Volver</button>`;
    ov.classList.add('on');
    bocadillos([
      ['Muse: ¡Bienvenidos a Rueda la Letra! Hoy presento yo.','¡Bienvenidos a Rueda la Letra! Hoy presento yo.',1.25],
      ['ikeriano: ¡Ese es mi Muse! ¡A por el bote!','¡Ese es mi Muse! ¡A por el bote!',0.95],
      ['Grok Bot: ¡Hola! Soy Grok Bot. ¡Que empiece La Rueda!','¡Hola! Soy Grok Bot. ¡Que empiece La Rueda!',0.7]]);
  }else{
    ov.innerHTML=`<div class="luces"></div><div class="rueda"></div><div class="suelo"></div>
    <h1>El trío en <b>Rueda la Letra</b></h1>${personajes(false)}
    <div class="bocadillo"></div><button class="cerrar">← Volver</button>`;
    ov.classList.add('on');
    bocadillos([
      ['Grok Bot: ¡Hola! Soy Grok Bot 💜','¡Hola! Soy Grok Bot.',0.7],
      ['ikeriano: ¡Estoy dentro de mi concurso!','¡Estoy dentro de mi concurso!',0.95],
      ['Muse: ¡Y yo copresento contigo, campeón!','¡Y yo copresento contigo, campeón!',1.25],
      ['Los tres: ¡Que gire La Rueda! 🎡','¡Que gire La Rueda!',1.05]]);
  }
  const bc=ov.querySelector('.cerrar');if(bc)bc.onclick=cerrar;
}

/* Integración con el menú y las Opciones del juego, sin tocar el clásico */
function inyectar(){
  const menu=document.getElementById('menu');
  if(!menu||menu.classList.contains('hidden'))return;
  const col=menu.querySelector('#mcol');if(!col)return;
  const titulo=(col.querySelector('h2')||{}).textContent||'';
  if(/Opciones/.test(titulo)&&!document.getElementById('rl-trio-opciones')){
    const card=document.createElement('div');card.id='rl-trio-opciones';
    card.innerHTML='<h3>🎡 El trío en el plató + grafismos de tele · 🆕 INVENTADO</h3>';
    [['trio','👥 El trío en el plató: ikeriano, Muse y Grok Bot'],
     ['presentador','🎙️ MUSE PRESENTADOR'],
     ['noticias','📰 Rueda la Letra Noticias con ikeriano y Muse'],
     ['grafismos','📺 Grafismos vivos: hashtag, autopromo y mosca'],
     ['hashtagProg','🔢 Hashtag del programa completo sube solo (#RuedaLaLetra67, 68…)']]
    .forEach(([k,lab])=>{
      const r=document.createElement('div');r.className='orow';
      r.innerHTML=`<label>${lab}</label><button class="tbtn ${estado[k]?'sel':''}" id="rl-sw-${k}">${estado[k]?'Sí':'No'}</button>`;
      r.querySelector('button').onclick=e=>{
        estado[k]=!estado[k];guardar();aplicarGraf();
        e.target.className='tbtn '+(estado[k]?'sel':'');e.target.textContent=estado[k]?'Sí':'No';
        if(estado[k]&&k!=='grafismos'&&k!=='hashtagProg')mostrar(k==='trio'?'trio':k);
      };
      card.appendChild(r);
    });
    const ver=document.createElement('div');ver.className='orow';
    ver.innerHTML='<label>👀 Ver ahora</label><span><button class="tbtn" id="rl-ver-trio">El trío</button> <button class="tbtn" id="rl-ver-pres">Muse presentador</button> <button class="tbtn" id="rl-ver-not">Noticias</button></span>';
    card.appendChild(ver);
    col.insertBefore(card,col.children[1]||null);
    ver.querySelector('#rl-ver-trio').onclick=()=>mostrar('trio');
    ver.querySelector('#rl-ver-pres').onclick=()=>mostrar('presentador');
    ver.querySelector('#rl-ver-not').onclick=()=>mostrar('noticias');
  }
  if(!titulo&&!document.getElementById('rl-trio-menu')){
    const activos=[['trio','👥 El trío en el plató','ikeriano, Muse y Grok Bot · 🆕 INVENTADO','trio'],
      ['presentador','🎙️ MUSE PRESENTADOR','Muse presenta el programa · 🆕 INVENTADO','presentador'],
      ['noticias','📰 Rueda la Letra Noticias','Telediario de ikeriano y Muse · 🆕 INVENTADO','noticias']]
      .filter(([k])=>estado[k]);
    if(activos.length){
      const caja=document.createElement('div');caja.id='rl-trio-menu';
      activos.forEach(([,t,d,esc])=>{
        const b=document.createElement('button');b.className='mbtn';
        b.innerHTML=`<span>${t}</span><small>${d}</small>`;
        b.onclick=()=>mostrar(esc);caja.appendChild(b);
      });
      col.insertBefore(caja,col.firstChild);
    }
  }
}

/* Hashtag del programa completo: sube automáticamente programa tras programa.
   Persistente en rl_opt.numProg (el mismo número de Opciones): 66 → 67 → 68…
   Solo con su interruptor 🆕 INVENTADO encendido. */
let ultimoProgHash=0;
function subirHashtagPrograma(){
  if(!estado.hashtagProg)return null;
  const ahora=Date.now();
  if(ahora-ultimoProgHash<3000)return null; /* evita doble subida programa()+start() */
  ultimoProgHash=ahora;
  let o={};try{o=JSON.parse(localStorage.rl_opt||'{}');}catch(e){}
  const n=Math.min(999,(+o.numProg||66)+1);
  o.numProg=n;
  try{localStorage.rl_opt=JSON.stringify(o);}catch(e){}
  try{if(window.__RLOPT)window.__RLOPT.numProg=n;}catch(e){}
  document.querySelectorAll('#r20 .hash,.hash').forEach(e=>{
    if(/^#RuedaLaLetra\d*$/.test(e.textContent.trim()))e.textContent='#RuedaLaLetra'+n;});
  window.__rlHashtagUltimo='#RuedaLaLetra'+n;
  return n;
}
function envolverPrograma(){
  const R=window.RLL20;if(!R||R.__rlHashEnvuelto)return false;
  ['programa','start','desde'].forEach(k=>{
    if(typeof R[k]!=='function')return;
    const orig=R[k];
    R[k]=function(...a){subirHashtagPrograma();const r=orig.apply(this,a);
      setTimeout(()=>{try{const n=+JSON.parse(localStorage.rl_opt||'{}').numProg||66;
        document.querySelectorAll('#r20 .hash').forEach(e=>e.textContent='#RuedaLaLetra'+n);}catch(e){}},400);
      return r;};
  });
  R.__rlHashEnvuelto=true;return true;
}
if(!envolverPrograma()){
  const iv=setInterval(()=>{if(envolverPrograma())clearInterval(iv);},500);
  setTimeout(()=>clearInterval(iv),30000);
}
window.__rlHashtagPrograma=()=>{try{return '#RuedaLaLetra'+(+JSON.parse(localStorage.rl_opt||'{}').numProg||66);}catch(e){return '#RuedaLaLetra66';}};

new MutationObserver(()=>setTimeout(inyectar,60)).observe(document.body,{childList:true,subtree:true});
window.__rlTrio={get estado(){return estado;},mostrar,cerrar,
  set(k,v){estado[k]=!!v;guardar();aplicarGraf();}};
})();
