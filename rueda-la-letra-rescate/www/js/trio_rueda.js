/* Rueda la Letra · Trío ikeriano/Muse/Grok Bot (🆕 INVENTADO, apagado por defecto)
   Grok Bot entra tal cual es, violeta y sin marca INVENTADO sobre él. */
(function(){
'use strict';
const KEY='rl_trio_opt';
let estado={trio:false,presentador:false,noticias:false,grafismos:false};
try{Object.assign(estado,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const guardar=()=>{try{localStorage.setItem(KEY,JSON.stringify(estado));}catch(e){}};
const $=s=>document.querySelector(s);
function voz(texto,tono){
  try{
    if(!window.speechSynthesis)return;
    const u=new SpeechSynthesisUtterance(texto);
    u.lang='es-ES';u.rate=1;u.pitch=tono||1;
    const v=speechSynthesis.getVoices().find(x=>/^es[-_]ES/i.test(x.lang))||speechSynthesis.getVoices().find(x=>/^es/i.test(x.lang));
    if(v)u.voice=v;
    speechSynthesis.speak(u);
  }catch(e){}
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
const aplicarGraf=()=>graf.classList.toggle('on',!!estado.grafismos);
aplicarGraf();

let timers=[];
const limpiar=()=>{timers.forEach(clearInterval);timers=[];try{speechSynthesis.cancel();}catch(e){}};
function cerrar(){limpiar();ov.classList.remove('on');ov.innerHTML='';}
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
  limpiar();
  if(escena==='noticias'){
    ov.innerHTML=`<div class="luces"></div><div class="directo">🔴 EN DIRECTO</div>
    <h1>Rueda la Letra <b>Noticias</b></h1>
    <div class="pers" style="left:16%;bottom:31%"><img src="img/trio/ikeriano.png" style="height:150px"><div class="placa">ikeriano</div></div>
    <div class="pers" style="right:16%;bottom:31%"><img src="img/trio/muse-presentador.png" style="height:150px"><div class="placa">Muse</div></div>
    <div class="bocadillo" style="bottom:56%"></div>
    <div class="mesa">📰 RUEDA LA LETRA NOTICIAS</div>
    <div class="ticker"><span>ÚLTIMA HORA · El trío ikeriano, Muse y Grok Bot entra en Rueda la Letra · A continuación, La Rueda · El bote sigue creciendo ·&nbsp;</span></div>
    <button class="cerrar">← Volver</button>`;
    ov.classList.add('on');
    bocadillos([
      ['ikeriano: ¡Buenas noches! Esto es Rueda la Letra Noticias.','¡Buenas noches! Esto es Rueda la Letra Noticias.',0.95],
      ['Muse: Última hora: ¡el trío ya está en el plató!','Última hora: ¡el trío ya está en el plató!',1.25],
      ['Grok Bot: ¡Hola! Soy Grok Bot.','¡Hola! Soy Grok Bot.',0.7],
      ['ikeriano: Y a continuación… ¡La Rueda!','Y a continuación… ¡La Rueda!',0.95]]);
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
  ov.querySelector('.cerrar').onclick=cerrar;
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
     ['grafismos','📺 Grafismos vivos: hashtag, autopromo y mosca']]
    .forEach(([k,lab])=>{
      const r=document.createElement('div');r.className='orow';
      r.innerHTML=`<label>${lab}</label><button class="tbtn ${estado[k]?'sel':''}" id="rl-sw-${k}">${estado[k]?'Sí':'No'}</button>`;
      r.querySelector('button').onclick=e=>{
        estado[k]=!estado[k];guardar();aplicarGraf();
        e.target.className='tbtn '+(estado[k]?'sel':'');e.target.textContent=estado[k]?'Sí':'No';
        if(estado[k]&&k!=='grafismos')mostrar(k==='trio'?'trio':k);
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
new MutationObserver(()=>setTimeout(inyectar,60)).observe(document.body,{childList:true,subtree:true});
window.__rlTrio={get estado(){return estado;},mostrar,cerrar,
  set(k,v){estado[k]=!!v;guardar();aplicarGraf();}};
})();
