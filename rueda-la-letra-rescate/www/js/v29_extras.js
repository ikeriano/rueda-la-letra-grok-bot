/* Rueda la Letra v2.9 · Extras modulares (🆕 INVENTADO, todos apagados por defecto en Opciones):
 * 1) Tienda de monedas estilo Gossip Harbor (sin dinero real)
 * 2) Multijugador eligiendo concursantes (voz Piper es_ES como en Buzz!)
 * 3) Especiales decorados por ocasión (Navidad, Halloween, Verano, Nochevieja)
 */
(function(){
'use strict';
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const H=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};

// Inyecta estilos propios ligeros de v2.9
if(!document.getElementById('rl29-css')){
 const st=document.createElement('style');st.id='rl29-css';
 st.textContent=`
 .rl29-ov{position:fixed;inset:0;z-index:8500;display:flex;align-items:center;justify-content:center;background:rgba(6,10,36,.86);backdrop-filter:blur(4px);padding:12px;font-family:F,Arial,sans-serif;color:#fff}
 .rl29-box{width:min(96vw,790px);max-height:92vh;overflow-y:auto;border-radius:24px;padding:16px 18px;box-shadow:0 14px 40px rgba(0,0,0,.65);position:relative}
 .rl29-shop{background:linear-gradient(165deg,#fff8e8 0%,#ffe9c8 52%,#ffd9e8 100%);color:#3b1e08;border:4px solid #ffb830}
 .rl29-multi{background:linear-gradient(160deg,#0f1f66 0%,#1d1154 60%,#0a1238 100%);color:#fff;border:3px solid #63d8ff}
 .rl29-hdr{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}
 .rl29-title{font:900 clamp(18px,3.2vw,26px) T,Arial,sans-serif;margin:0;display:flex;align-items:center;gap:8px}
 .rl29-badge-inv{display:inline-block;background:#ffd400;color:#3a1a00;font:900 11px Arial,sans-serif;padding:3px 9px;border-radius:999px;vertical-align:middle}
 .rl29-coins{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(#ffe36e,#f59e0b);color:#3a1a00;font:900 16px Arial,sans-serif;padding:6px 14px;border-radius:999px;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.22)}
 .rl29-close{background:#ff3b5c;color:#fff;border:2px solid #fff;border-radius:999px;font:900 15px Arial,sans-serif;padding:6px 14px;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.25)}
 .rl29-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:11px}
 .rl29-card{background:#fff;border-radius:18px;padding:11px 10px 12px;text-align:center;border:3px solid #ffd166;box-shadow:0 5px 14px rgba(130,60,10,.16);position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:6px}
 .rl29-card.owned{border-color:#22c55e;background:linear-gradient(180deg,#f0fff4,#ffffff)}
 .rl29-card .tag{position:absolute;top:-9px;right:8px;background:linear-gradient(90deg,#ff3b7f,#ff8a00);color:#fff;font:900 10px Arial,sans-serif;padding:3px 8px;border-radius:999px;box-shadow:0 2px 5px rgba(0,0,0,.2)}
 .rl29-card.owned .tag{background:linear-gradient(90deg,#16a34a,#22c55e)}
 .rl29-card .ico{font-size:34px;line-height:1.1;margin:2px 0}
 .rl29-card h4{margin:0;font:900 13px Arial,sans-serif;color:#3b1e08}
 .rl29-card p{margin:0;font:600 11px Arial,sans-serif;color:#6b4423;line-height:1.25}
 .rl29-buy{width:100%;border:none;border-radius:12px;padding:7px 8px;font:900 13px Arial,sans-serif;cursor:pointer;background:linear-gradient(#34d399,#059669);color:#fff;box-shadow:0 3px 0 #047857}
 .rl29-buy.eq{background:linear-gradient(#60a5fa,#2563eb);box-shadow:0 3px 0 #1d4ed8}
 .rl29-buy.off{background:#cbd5e1;color:#475569;box-shadow:none}
 .rl29-gift{display:flex;align-items:center;justify-content:space-between;gap:10px;background:linear-gradient(90deg,#ff6b9d,#ff9f43);color:#fff;border-radius:16px;padding:10px 14px;margin-bottom:12px;border:2px solid #fff;box-shadow:0 4px 12px rgba(255,107,157,.3)}
 .rl29-gift button{background:#fff;color:#d9480f;border:none;border-radius:999px;font:900 13px Arial,sans-serif;padding:7px 14px;cursor:pointer}
 .rl29-prow{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.1);border:2px solid rgba(120,210,255,.4);border-radius:14px;padding:8px 10px;margin-bottom:8px}
 .rl29-prow input{flex:1;min-width:110px;border-radius:10px;border:2px solid #7dd3fc;background:#081238;color:#fff;font:700 14px Arial,sans-serif;padding:6px 10px}
 .rl29-dot{width:26px;height:26px;border-radius:50%;border:2px solid #fff;flex:none;cursor:pointer}
 .rl29-btn{border:2px solid #fff;border-radius:14px;padding:9px 15px;font:900 14px Arial,sans-serif;cursor:pointer;color:#fff;background:linear-gradient(#2563eb,#1d4ed8);box-shadow:0 3px 10px rgba(0,0,0,.3)}
 .rl29-btn.gold{background:linear-gradient(#ffe27a,#f59e0b);color:#3a1a00}
 .rl29-btn.green{background:linear-gradient(#34d399,#059669)}
 .rl29-sb{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:10px}
 .rl29-sp{padding:6px 12px;border-radius:12px;font:900 13px Arial,sans-serif;border:2px solid rgba(255,255,255,.5);background:rgba(0,0,0,.35)}
 .rl29-sp.act{transform:scale(1.06);border-color:#ffd400;box-shadow:0 0 12px rgba(255,212,0,.7)}
 .rl29-qbox{background:rgba(8,18,62,.88);border:3px solid #60d5ff;border-radius:18px;padding:14px;text-align:center;margin-bottom:10px}
 .rl29-opts{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px}
 .rl29-opt{background:linear-gradient(#2b5ef0,#15308c);color:#fff;border:2px solid #8fc4ff;border-radius:14px;padding:11px 10px;font:900 14px Arial,sans-serif;cursor:pointer}
 .rl29-opt.ok{background:linear-gradient(#22c55e,#15803d);border-color:#fff}
 .rl29-opt.ko{background:linear-gradient(#ef4444,#b91c1c);border-color:#fff}
 #rl29-esp-badge{position:fixed;left:12px;bottom:10px;z-index:42;padding:5px 12px;border-radius:999px;font:900 12px Arial,sans-serif;color:#fff;border:2px solid rgba(255,255,255,.75);box-shadow:0 3px 10px rgba(0,0,0,.4);pointer-events:none;display:none}
 `;
 document.head.appendChild(st);
}

// ---------- 1 · TIENDA DE MONEDAS ESTILO GOSSIP HARBOR (🆕 INVENTADO, SIN DINERO REAL) ----------
const SHOP_KEY='rl_tienda_v29';
const ITEMS=[
 {id:'brillo',ico:'✨',nom:'Brillo Dorado del Plató',desc:'Destello festivo en el estudio 3D',precio:120,tag:'¡OFERTA!'},
 {id:'confeti',ico:'🎆',nom:'Confeti Extra',desc:'Lluvia extra al acertar preguntas',precio:150,tag:'POPULAR'},
 {id:'corona',ico:'👑',nom:'Corona de Campeón',desc:'Insignia dorada junto a tu marcador',precio:200,tag:'VIP'},
 {id:'neon',ico:'🎨',nom:'Tema Neón Turquesa',desc:'Brillo neón turquesa en los menús',precio:180,tag:'NUEVO'},
 {id:'ovacion',ico:'👏',nom:'Ovación VIP',desc:'Aplausos extra del público en gradas',precio:140,tag:'¡OFERTA!'},
 {id:'gala',ico:'🎩',nom:'Sombrero de Gala',desc:'Toque elegante para el presentador',precio:220,tag:'EXCLUSIVO'}
];
function loadShop(){
 try{
  const d=JSON.parse(localStorage.getItem(SHOP_KEY)||'null');
  if(d&&typeof d.monedas==='number')return d;
 }catch(e){}
 return {monedas:320,owned:['brillo'],equipped:['brillo'],lastGift:''};
}
function saveShop(d){try{localStorage.setItem(SHOP_KEY,JSON.stringify(d));}catch(e){}}
function hoyStr(){const n=new Date();return n.getFullYear()+'-'+(n.getMonth()+1)+'-'+n.getDate();}
function sfxSafe(n,v=.7){try{const a=new Audio('aud/'+n+'.mp3');a.volume=v;a.play().catch(()=>{});}catch(e){}}

function abrirTienda(){
 const old=document.getElementById('rl29-shop-ov');if(old)old.remove();
 const ov=H('div','rl29-ov');ov.id='rl29-shop-ov';
 const render=()=>{
  const st=loadShop();const giftDone=st.lastGift===hoyStr();
  ov.innerHTML='';
  const box=H('div','rl29-box rl29-shop');
  box.innerHTML=`
   <div class="rl29-hdr">
    <h2 class="rl29-title">🛍️ Tienda de Monedas <span class="rl29-badge-inv">🆕 INVENTADO · Sin dinero real</span></h2>
    <div style="display:flex;align-items:center;gap:8px">
     <span class="rl29-coins" id="rl29-cval">🪙 ${st.monedas}</span>
     <button class="rl29-close" id="rl29-shop-x">✕ Cerrar</button>
    </div>
   </div>
   <div class="rl29-gift">
    <div><b>🎁 Cofre diario estilo Gossip Harbor</b><br><small>¡Gana monedas gratis jugando o abriendo tu cofre cada día! (0 € reales)</small></div>
    <button id="rl29-gift-btn" ${giftDone?'disabled style="opacity:.65"':''}>${giftDone?'✓ Recogido hoy':'Abrir (+100 🪙)'}</button>
   </div>
   <div class="rl29-grid" id="rl29-sgrid"></div>`;
  ov.appendChild(box);
  box.querySelector('#rl29-shop-x').onclick=()=>ov.remove();
  const gb=box.querySelector('#rl29-gift-btn');
  if(!giftDone)gb.onclick=()=>{st.monedas+=100;st.lastGift=hoyStr();saveShop(st);sfxSafe('aplausos',.55);render();};
  const grid=box.querySelector('#rl29-sgrid');
  for(const it of ITEMS){
   const own=st.owned.includes(it.id),eq=st.equipped.includes(it.id);
   const card=H('div','rl29-card'+(own?' owned':''));
   card.innerHTML=`<span class="tag">${own?(eq?'EQUIPADO ✓':'TUYO ✓'):it.tag}</span>
    <div class="ico">${it.ico}</div><h4>${esc(it.nom)}</h4><p>${esc(it.desc)}</p>
    <button class="rl29-buy ${own?(eq?'eq':''):(st.monedas<it.precio?'off':'')}">${own?(eq?'✓ Equipado':'Equipar'):('🪙 '+it.precio)}</button>`;
   card.querySelector('button').onclick=()=>{
    if(own){
     if(eq)st.equipped=st.equipped.filter(x=>x!==it.id);else st.equipped.push(it.id);
     saveShop(st);sfxSafe('r20s/op_ok',.6);render();
    }else if(st.monedas>=it.precio){
     st.monedas-=it.precio;st.owned.push(it.id);st.equipped.push(it.id);
     saveShop(st);sfxSafe('aplausos',.65);render();
    }
   };
   grid.appendChild(card);
  }
 };
 render();
 document.body.appendChild(ov);
}

// ---------- 2 · MULTIJUGADOR ELIGIENDO CONCURSANTES (🆕 INVENTADO · VOZ PIPER es_ES) ----------
const COLORS=[{nom:'Turquesa',hex:'#14b8a6'},{nom:'Morado',hex:'#a855f7'},{nom:'Dorado',hex:'#eab308'},{nom:'Coral',hex:'#f97316'}];
function hablarCarlos(texto){
 try{
  if(window.RLPiper&&typeof window.RLPiper.speak==='function'){return window.RLPiper.speak(texto);}
  if(window.RLPiper&&typeof window.RLPiper.decir==='function'){return window.RLPiper.decir(texto);}
 }catch(e){}
 return Promise.resolve();
}
function recogerPreguntas(){
 const out=[];
 try{
  const D=window.RLL20_DATA;
  if(D&&Array.isArray(D.OPORTUNIDAD)){
   for(const q of D.OPORTUNIDAD){if(q&&q.d&&q.a)out.push({p:'Con la '+q.l+': '+q.d,ok:q.a,tipo:'La Oportunidad (humor)'});}
  }
  if(D&&Array.isArray(D.RUEDA_A)){
   for(const q of D.RUEDA_A){if(q&&q.d&&q.a)out.push({p:(q.t==='C'?'Contiene la ':'Empieza por ')+q.l+': '+q.d,ok:q.a,tipo:'La Rueda'});}
  }
 }catch(e){}
 if(out.length<8){
  out.push(
   {p:'Empieza por A: Lo primero que pierdes en casa justo cuando tienes prisa.',ok:'Llaves',tipo:'La Oportunidad'},
   {p:'Empieza por P: Concurso de Telecinco con Carlos Sobera y una gran rueda.',ok:'Rueda la Letra',tipo:'Especial'},
   {p:'Empieza por C: Bebida caliente que despierta hasta al público de la última fila.',ok:'Café',tipo:'La Oportunidad'},
   {p:'Empieza por M: Aparato donde Ikeriano prueba todos sus juegos 3D.',ok:'Móvil',tipo:'Especial'},
   {p:'Empieza por S: Día de la semana favorito para jugar con amigos.',ok:'Sábado',tipo:'La Oportunidad'},
   {p:'Empieza por T: Cadena de televisión de la mosca con el cinco.',ok:'Telecinco',tipo:'Especial'}
  );
 }
 return out;
}

function abrirMultijugador(){
 const old=document.getElementById('rl29-multi-ov');if(old)old.remove();
 const ov=H('div','rl29-ov');ov.id='rl29-multi-ov';
 const players=[
  {nom:'Ikeriano',col:0,pts:0},
  {nom:'Carlos',col:1,pts:0},
  {nom:'Lucía',col:2,pts:0},
  {nom:'Mateo',col:3,pts:0}
 ];
 let numP=2;

 function showSetup(){
  ov.innerHTML='';
  const box=H('div','rl29-box rl29-multi');
  box.innerHTML=`
   <div class="rl29-hdr">
    <h2 class="rl29-title">👥 Multijugador · Elige concursantes <span class="rl29-badge-inv">🆕 INVENTADO</span></h2>
    <button class="rl29-close" id="rl29-mx">✕ Cerrar</button>
   </div>
   <p style="margin:0 0 10px;font-size:13px;color:#cfe6ff">Elige cuántos concursantes jugáis y escribe vuestros nombres. Carlos os llamará por vuestro nombre con voz de España (Piper es_ES), como en <b>Buzz!</b>.</p>
   <div style="display:flex;gap:8px;margin-bottom:12px" id="rl29-ncnt">
    ${[2,3,4].map(n=>`<button class="rl29-btn ${n===numP?'gold':''}" data-n="${n}">${n} Concursantes</button>`).join('')}
   </div>
   <div id="rl29-plist"></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
    <button class="rl29-btn" id="rl29-testv">🔊 Probar nombres con Carlos</button>
    <button class="rl29-btn green" id="rl29-go">🎮 ¡Empezar partida multijugador!</button>
   </div>`;
  ov.appendChild(box);
  box.querySelector('#rl29-mx').onclick=()=>ov.remove();
  box.querySelectorAll('#rl29-ncnt button').forEach(b=>b.onclick=()=>{numP=+b.dataset.n;showSetup();});
  const list=box.querySelector('#rl29-plist');
  for(let i=0;i<numP;i++){
   const row=H('div','rl29-prow');
   const c=COLORS[players[i].col%COLORS.length];
   row.innerHTML=`<span class="rl29-dot" style="background:${c.hex}" title="Cambiar color"></span>
    <b style="min-width:86px;font-size:13px">Jugador ${i+1}</b>
    <input type="text" maxlength="20" value="${esc(players[i].nom)}" placeholder="Nombre...">
    <small style="color:#93c5fd;min-width:68px">${c.nom}</small>`;
   row.querySelector('.rl29-dot').onclick=()=>{players[i].col=(players[i].col+1)%COLORS.length;showSetup();};
   row.querySelector('input').oninput=e=>{players[i].nom=e.target.value;};
   list.appendChild(row);
  }
  box.querySelector('#rl29-testv').onclick=()=>{
   const noms=players.slice(0,numP).map((p,i)=>(p.nom||'Jugador '+(i+1)).trim());
   hablarCarlos('¡Bienvenidos al plató de Rueda la Letra, '+noms.join(', ')+'!');
   sfxSafe('aplausos',.55);
  };
  box.querySelector('#rl29-go').onclick=()=>{
   const activos=players.slice(0,numP).map((p,i)=>({nom:(p.nom||'Jugador '+(i+1)).trim(),col:COLORS[p.col%COLORS.length],pts:0}));
   startMatch(activos);
  };
 }

 function startMatch(activos){
  const pool=recogerPreguntas().sort(()=>Math.random()-.5);
  const allAns=[...new Set(pool.map(x=>x.ok))];
  const totalRondas=activos.length*3;
  let turno=0;

  function renderTurn(){
   if(turno>=totalRondas)return showPodium();
   const cur=activos[turno%activos.length];
   const q=pool[turno%pool.length];
   const dists=allAns.filter(a=>a!==q.ok).sort(()=>Math.random()-.5).slice(0,3);
   while(dists.length<3)dists.push(['Estrella','Plató','Concurso'][dists.length]);
   const opts=[q.ok,...dists].sort(()=>Math.random()-.5);
   ov.innerHTML='';
   const box=H('div','rl29-box rl29-multi');
   box.innerHTML=`
    <div class="rl29-hdr">
     <h2 class="rl29-title">👥 Multijugador · Ronda ${Math.floor(turno/activos.length)+1}/3</h2>
     <button class="rl29-close" id="rl29-mx">Salir</button>
    </div>
    <div class="rl29-sb">${activos.map((p,i)=>`<div class="rl29-sp ${i===turno%activos.length?'act':''}" style="border-left:6px solid ${p.col.hex}">${esc(p.nom)}: <b>${p.pts} pts</b></div>`).join('')}</div>
    <div class="rl29-qbox">
     <div style="font:900 15px Arial,sans-serif;color:#ffd400;margin-bottom:6px">🎤 Turno de ${esc(cur.nom)} · <span style="opacity:.85">${esc(q.tipo)}</span></div>
     <div style="font:700 clamp(14px,2.3vw,18px) Arial,sans-serif;line-height:1.35">${esc(q.p)}</div>
     <div class="rl29-opts">${opts.map(o=>`<button class="rl29-opt" data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div>
    </div>`;
   ov.appendChild(box);
   box.querySelector('#rl29-mx').onclick=()=>ov.remove();
   hablarCarlos('Turno de '+cur.nom);
   let lock=false;
   box.querySelectorAll('.rl29-opt').forEach(btn=>btn.onclick=()=>{
    if(lock)return;lock=true;
    const ok=btn.dataset.a===q.ok;
    btn.classList.add(ok?'ok':'ko');
    if(ok){cur.pts+=10;sfxSafe('r20s/op_ok',.75);}else{sfxSafe('r20s/op_ko',.7);box.querySelectorAll('.rl29-opt').forEach(b=>{if(b.dataset.a===q.ok)b.classList.add('ok');});}
    setTimeout(()=>{turno++;renderTurn();},1100);
   });
  }

  function showPodium(){
   const ord=activos.slice().sort((a,b)=>b.pts-a.pts);
   const st=loadShop();st.monedas+=60;saveShop(st);
   sfxSafe('aplausos',.8);
   hablarCarlos('¡Enhorabuena, '+ord[0].nom+', has ganado la partida multijugador!');
   ov.innerHTML='';
   const box=H('div','rl29-box rl29-multi');
   box.innerHTML=`
    <div class="rl29-hdr"><h2 class="rl29-title">🏆 ¡Podio Multijugador!</h2><button class="rl29-close" id="rl29-mx">Cerrar</button></div>
    <div style="text-align:center;padding:8px 0">
     <div style="font-size:46px">🏆</div>
     <h3 style="margin:6px 0;font-size:24px;color:#ffd400">¡Gana ${esc(ord[0].nom)} con ${ord[0].pts} puntos!</h3>
     <div class="rl29-sb" style="margin:14px 0">${ord.map((p,i)=>`<div class="rl29-sp" style="border-left:6px solid ${p.col.hex}">#${i+1} ${esc(p.nom)} · <b>${p.pts} pts</b></div>`).join('')}</div>
     <p style="font-size:13px;color:#a7f3d0">+60 🪙 ganadas para la Tienda (si la activas en Opciones)</p>
     <button class="rl29-btn gold" id="rl29-again">🔄 Jugar otra vez</button>
    </div>`;
   ov.appendChild(box);
   box.querySelector('#rl29-mx').onclick=()=>ov.remove();
   box.querySelector('#rl29-again').onclick=()=>showSetup();
  }
  renderTurn();
 }

 showSetup();
 document.body.appendChild(ov);
}

// ---------- 3 · ESPECIALES DECORADOS POR OCASIÓN (🆕 INVENTADO · NORMAL POR DEFECTO) ----------
const ESP_META={
 normal:null,
 navidad:{txt:'🎄 ESPECIAL NAVIDAD · #RuedaLaLetraNavidad · 🆕 INVENTADO',bg:'linear-gradient(90deg,#b91c1c,#15803d)'},
 halloween:{txt:'🎃 ESPECIAL HALLOWEEN · #RuedaLaLetraHalloween · 🆕 INVENTADO',bg:'linear-gradient(90deg,#ea580c,#6b21a8)'},
 verano:{txt:'☀️ ESPECIAL VERANO · #RuedaLaLetraVerano · 🆕 INVENTADO',bg:'linear-gradient(90deg,#0284c7,#f59e0b)'},
 nochevieja:{txt:'🎆 ESPECIAL NOCHEVIEJA · #RuedaLaLetraNochevieja · 🆕 INVENTADO',bg:'linear-gradient(90deg,#1e1b4b,#ca8a04)'}
};
function aplicarEspecial(tipo){
 const k=ESP_META[tipo]?tipo:'normal';
 if(Array.isArray(window.__PLATOS29)){
  for(const p of window.__PLATOS29){try{p&&p.setEspecial&&p.setEspecial(k);}catch(e){}}
 }
 let badge=document.getElementById('rl29-esp-badge');
 if(!badge){badge=H('div');badge.id='rl29-esp-badge';document.body.appendChild(badge);}
 if(k==='normal'){badge.style.display='none';}
 else{badge.textContent=ESP_META[k].txt;badge.style.background=ESP_META[k].bg;badge.style.display='block';}
 return k;
}
// Aplica badge al arrancar si ya había un especial guardado
try{const o=JSON.parse(localStorage.rl_opt||'{}');if(o.especial&&o.especial!=='normal')setTimeout(()=>aplicarEspecial(o.especial),350);}catch(e){}

window.RL29={
 abrirTienda,abrirMultijugador,aplicarEspecial,
 monedas:()=>loadShop().monedas,
 darMonedas:n=>{const s=loadShop();s.monedas+=n;saveShop(s);return s.monedas;}
};
})();
