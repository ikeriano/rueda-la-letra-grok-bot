// Rueda la Letra 2.0 — formato del programa real (Carlos Sobera, Telecinco), programa 35 como modelo.
// Creado por Ikeriano · recreación por Grok Bot. Personajes, frases y definiciones: 🆕 INVENTADO (voz Piper es_ES).
import * as THREE from './three.module.min.js';
import {PROMOS} from './promos20_data.js';
import {persona} from './set3d.js';
import {crearPlato20} from './plato20.js';
import {cab20,tieneCab20} from './cab20.js';
const D=window.RLL20_DATA,Q=new URLSearchParams(location.search);
const SPEED=+Q.get('speed')||1,AUTO=Q.has('r20auto');
const $=s=>document.querySelector(s);
const H=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* 2.3: nombres según la opción (Reales / Inventados 🆕 / escritos por el jugador) */
const RNk=['diego','sara','fran','lorena','alejandro','arian','rodrigo'];const RNon=()=>!!(window.RLN&&RLN.activo());
const NM=x=>{if(!RNon()||x==null)return x;const t=String(x),k=t.toLowerCase().split(' ')[0].normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(!RNk.includes(k))return RLN.texto(t);const n=t.includes(' ')?RLN.n(k):RLN.pila(k);return t===t.toUpperCase()?n.toUpperCase():n;};
const NT=t=>RNon()?RLN.texto(t):t;
const pick=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms/SPEED));
const ABORT={abort:1};let RUN=0,tok=0;const vivo=()=>{if(tok!==RUN)throw ABORT;};
const W=async ms=>{await sleep(ms);vivo();};
const norm=s=>(s||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g,'').normalize('NFC').replace(/[^A-ZÑ0-9]/g,'');
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
// respuesta aproximada: sin tildes ni mayúsculas; se perdonan una o dos letras (reconocimiento de voz)
/* 2.1 · Cantando espero con respuesta libre (voz es-ES o escrita): sin acentos/mayúsculas/puntuación, con erratas y alias */
const CE_ALIAS={'Kara Sevda':['kara sevda','cara sevda','karasevda','kara sevda jenerik','amor eterno','amor ciego'],'Sintonía de Pasapalabra':['pasapalabra','pasa palabra'],'Sintonía de Saber y ganar':['saber y ganar','saber ganar'],'Sintonía de ¿Quién quiere ser millonario?':['quien quiere ser millonario','millonario','el millonario'],'Sintonía de Ahora caigo':['ahora caigo'],'Sintonía de El Hormiguero':['el hormiguero','hormiguero'],'Sintonía del Telediario':['telediario','el telediario','las noticias','telenoticias'],'El Cid · Lunnis de Leyenda':['el cid','cid','mio cid','el cid campeador'],'Gara y Jonay · Lunnis de Leyenda':['gara y jonay','gara y jonai','gara jonay','gara i jonay','garay jonay','sara y jonay','gara y yonay'],'Don Quijote · Lunnis de Leyenda':['don quijote','el quijote','quijote']};
function ceCands(s){const core=s.t.split(' · ')[0];const c=[s.t,core,core.replace(/^Sintonía (de|del) /i,''),...(CE_ALIAS[s.t]||[])];if(s.g==='ks'&&!/^Kara Sevda$/.test(core))c.push('Kara Sevda');return [...new Set(c.map(x=>norm(x)).filter(Boolean))];}
export function ceAcierta(dicho,s){const a=norm(dicho);if(!a)return false;const sinRelleno=norm((dicho||'').replace(/\b(es|la|el|de|del|sintonia|sintonía|cancion|canción|creo que|pues|la de|musica|música)\b/gi,' '));
 for(const b of ceCands(s)){for(const x of [a,sinRelleno]){if(!x)continue;if(x===b)return true;if(b.length>=5&&x.includes(b))return true;const tol=b.length>=12?3:b.length>=8?2:b.length>=4?1:0;if(lev(x,b)<=tol)return true;}}return false;}
export function parecido(dicho,ok){const a=norm(dicho),b=norm(ok);if(!a)return false;if(a===b)return true;if(b.length>=4&&(a.includes(b)||(a.length>=4&&b.includes(a)&&a.length>=b.length-1)))return true;const tol=b.length>=8?2:b.length>=4?1:0;return lev(a,b)<=tol;}
window.__R20={stage:'',log:[],parecido};
const ST=window.__R20;
const G=()=>window.__RLG;
let S=null;
const nuevoS=()=>({seg:{p:0,t:0},asp:null,aspNombre:'Diego'});
let root,layer,subEl,chatOpen=false,P3D=null;
const cam=(n,dur=6)=>{try{P3D&&P3D.shot(n,{dur:dur/Math.min(2,SPEED)});ST.plano=n;(ST.planos=ST.planos||[]).push(n);}catch(e){}};
const aspK=()=>((S&&S.asp)||'Diego').toLowerCase();
const pulsOK=k=>{if(!P3D)return;const i=P3D.pulsDe(k);if(i<0)return;P3D.puls(i,'#2bff6a');setTimeout(()=>P3D&&P3D.puls(i,null),900/SPEED);};
/* 2.3 · rótulo copiado del programa (refs de Iker rotulo1-7): bola del color del equipo, barra con el nombre y debajo
   dos píldoras (concursante: «67 Programas» · «66.600 €») o una con la profesión en cursiva (famosos) */
function rotulo(nom,sub2,o={}){nom=NM(nom);layer.querySelector('.r20-rot')?.remove();const team=o.team||'p';
 let pills=o.pills;if(!pills&&sub2){let s=NT(sub2);if(RNon()&&RLN.rot)s=RLN.rot(s);pills=[{t:s,prof:true}];}
 const ph=(pills||[]).map(p=>p.prof?`<div class="pl prof">${esc(String(p.t).toUpperCase())}</div>`:`<div class="pl">${p.n!=null?`<b>${esc(p.n)}</b> <small>${esc(p.t)}</small>`:`<b>${esc(p.t)}</b>`}</div>`).join('');
 const r=H('div','r20-rot '+team+((pills||[]).length>1?' dos':''),`<i class="bola"></i><div class="nom">${esc(String(nom).toUpperCase())}</div><div class="pls">${ph}</div>`);layer.appendChild(r);return r;}
const PROF={lorena:['presentador','presentadora'],alejandro:['diseñador','diseñadora'],arian:['actor','actriz'],rodrigo:['actor','actriz']};
const profDe=k=>{const x=PROF[k];if(!x)return '';const g=(window.RLN&&RLN.genero)?RLN.genero(k):({arian:'f',lorena:'f'}[k]||'m');return x[g==='f'?1:0];};
const progs=n=>`${n} Programa${n===1?'':'s'}`;
function ensureRoot(){if(root)return;const css=H('link');css.rel='stylesheet';css.href='css/rll20.css?v=2.4';document.head.appendChild(css);
 root=H('div','');root.id='r20';root.innerHTML=`<div class="bg"></div><div class="bubbles"></div><div class="layer"></div><div class="sub"></div><div class="hash">#RuedaLaLetra${+opt().numProg||66}</div><div class="t5m" aria-hidden="true"><svg class="t5m-ear" viewBox="0 0 40 52" aria-hidden="true"><path d="M12 48c-4-6-7-12-7-22C5 14 11 5 20 5s15 7 15 15c0 6-3 9-7 11-3 1.5-4 3-4 6 0 3-2 5-4.5 5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 25c0-6 3-10 7.5-10s7 3.5 7 7c0 3-2 4.5-4.5 5.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg><div class="t5m-main"><div class="t5m-ball"><svg class="t5m-5" viewBox="0 0 64 64" aria-hidden="true"><path fill="#fff" d="M24 13.5h24.5c1.6 0 2.6 1.6 1.8 3l-3.2 5.6c-.4.7-1.1 1.1-1.9 1.1H31.6l-1.6 6.2c2-.8 4.1-1.2 6.3-1.2 8.6 0 14.6 5.4 14.6 13.3 0 9-7.3 15.3-17.4 15.3-6.2 0-11.6-2.3-15.3-6.4-.8-.9-.7-2 .2-2.7l5.2-4.1c.8-.6 1.9-.5 2.6.3 1.8 2 4.2 3.1 6.9 3.1 3.6 0 6-2.1 6-5.1 0-2.9-2.3-4.8-5.8-4.8-2.2 0-4.2.8-5.7 2.2-.7.6-1.6.8-2.5.5l-5.3-1.7c-1.1-.4-1.7-1.5-1.4-2.6l5-21c.2-1 1.1-1.7 2.1-1.7z"/><circle cx="33.2" cy="41.6" r="2.6" fill="#fff"/></svg></div><img class="t5m-tp" src="img/tp-badge.png" alt=""><div class="t5m-txt"><b>CONTIGO</b> <i>Siempre</i></div></div></div><button class="r20-x" id="r20x">✖ Menú</button><button class="chatb" id="r20chat" title="Chat del plató">💬</button>`;document.body.appendChild(root);
 layer=root.querySelector('.layer');subEl=root.querySelector('.sub');
 try{P3D=crearPlato20({speed:SPEED});root.prepend(P3D.canvas);root.classList.add('p3d');window.__P3D=P3D;P3D.start();{let lp=null,lt=null;setInterval(()=>{try{if(!P3D||!S||!S.seg||!P3D.marcadorMesa)return;const p=Math.round(S.seg.p),t=Math.round(S.seg.t);if(p!==lp){lp=p;P3D.marcadorMesa('p',p);}if(t!==lt){lt=t;P3D.marcadorMesa('t',t);}}catch(e){}},500);}/* 2.1: marcador físico de las mesas siempre al día */}catch(e){console.error('plato20',e);P3D=null;}
 const bub=root.querySelector('.bubbles');'RUEDALALETRA'.split('').forEach((l,i)=>{const b=H('i','',l);b.style.left=(4+i*8)%96+'%';b.style.top=(8+((i*37)%80))+'%';b.style.animationDelay=(-i*.7)+'s';bub.appendChild(b);});
 $('#r20x').onclick=()=>salir();$('#r20chat').onclick=()=>chat();}
function bg(kind){root.querySelector('.bg').className='bg'+(kind==='pur'?' pur':'');}
function clear(){layer.innerHTML='';}
function tag(t){layer.querySelector('.r20-tag')?.remove();layer.appendChild(H('div','r20-tag',esc(t)));}
// ---------- audio ----------
let voz=null,bed=null,AC=null;
const opt=()=>{try{return JSON.parse(localStorage.rl_opt||'{}');}catch(e){return {};}};
// 2.0: sonidos reales por prueba (recortados de rueda_2026-10-08_programa.mp4; ver analisis_programa_real.md)
const SFXP={oportunidad:{ok:'r20s/op_ok',ko:'r20s/op_ko'},hedicho:{ok:'r20s/hd_ok',ko:'r20s/hd_ko'},cantando:{ok:'r20s/ce_ok',puls:'r20s/ce_puls',ko:'r20s/ce_ko'},condos:{ok:'r20s/cd_ok',pasa:'r20s/cd_pasa',ko:'r20s/cd_ko'},ocultas:{ok:'r20s/po_ok',ko:'r20s/po_ko'},rueda:{ok:'r20s/ru_ok',pasa:'r20s/ru_pasa',ko:'r20s/ru_ko'}};
/* ================= 2.4 · PÚBLICO DEL PLATÓ (como en el Programa 33) =================
   publico(tipo): 'corto' | 'suave' | 'medio' | 'ovacion' | 'risa' | 'oh' | 'tension' | 'ambiente_on' | 'ambiente_off'
   Sonido: variaciones de aplausos, ovaciones, risas, «ohh» y murmullo (aud/pub24/) + las reacciones de la 1.8.
   Grada 3D: plato20 → publico24.js. Respeta «👏 Público» (OPT.publicoOn) y su volumen (OPT.publico). */
const PUB24={corto:['aplauso_corto1','aplauso_corto2','aplauso_corto3'],suave:['aplauso_corto3','aplauso_corto1'],medio:['aplauso_medio1','aplauso_medio2','aplauso_medio3'],ovacion:['ovacion1','ovacion2'],risa:['risa1','risa2','risa3'],oh:['oh1','oh2'],tension:['murmullo']};
const PUBGRADA={corto:'aplauso',suave:'aplauso_suave',medio:'aplauso',ovacion:'ovacion',risa:'risa',oh:'oh',tension:'tension'};
const PUBDUR={corto:2.4,suave:2,medio:4.6,ovacion:8,risa:3.2,oh:2,tension:6};
let pubLast={},pubAmb=null,pubTen=null,pubPrev=null;
const pubOn=()=>{const o=opt();return o.publicoOn!==false&&(o.publico??1)>0;};
const pubVol=v=>Math.min(1,(opt().publico??1)*v);
function pubPlay(f,v){try{const a=new Audio('aud/pub24/'+f+'.mp3');a.volume=pubVol(v);a.play().catch(()=>{});return a;}catch(e){return null;}}
function publico(tipo,{dur=null,vol=1,minGap=900}={}){try{
  ST.pub=(ST.pub||[]);ST.pub.push(tipo);if(ST.pub.length>60)ST.pub.shift();
  if(tipo==='ambiente_on'){if(!pubOn()||pubAmb)return;pubAmb=pubPlay('ambiente',.16*vol);if(pubAmb){pubAmb.loop=true;}return;}
  if(tipo==='ambiente_off'){for(const a of [pubAmb,pubTen]){try{a&&a.pause();}catch(e){}}pubAmb=null;pubTen=null;return;}
  const now=performance.now();if(now-(pubLast[tipo]||-1e9)<minGap&&tipo!=='ovacion')return;pubLast[tipo]=now;
  const grada=PUBGRADA[tipo];const d=(dur??PUBDUR[tipo]??3);
  if(grada&&P3D&&P3D.publico)P3D.publico(grada,{dur:d/Math.min(2,SPEED)});
  if(!pubOn())return;
  const list=PUB24[tipo]||PUB24.corto;let f=pick(list);if(list.length>1&&f===pubPrev)f=pick(list.filter(x=>x!==pubPrev));pubPrev=f;
  if(tipo==='tension'){if(pubTen)return;pubTen=pubPlay(f,.22*vol);if(pubTen)pubTen.loop=true;setTimeout(()=>{try{pubTen&&pubTen.pause();}catch(e){}pubTen=null;},d*1000/SPEED);return;}
  const V={corto:.62,suave:.45,medio:.78,ovacion:.95,jaleo:.88,risa:.72,oh:.70}[tipo]??.6;
  pubPlay(f,V*vol);
  if(tipo==='ovacion'||tipo==='jaleo'){setTimeout(()=>{if(pubOn()){const b=new Audio(Math.random()<.5?'voz/r18/pub_bravo.mp3':'voz/r18/pub_ole.mp3');b.volume=pubVol(.45*vol);b.play().catch(()=>{});}},550/SPEED);}
 }catch(e){console.warn('publico',e);}}
window.__PUBLICO=publico;
const sfxApl=(v=.6,tipo=null)=>publico(tipo||(v>=.75?'ovacion':v>=.45?'medio':'corto'),{vol:Math.min(1.2,.6+v)});
function sfxP(pr,k,v=.8){const f=(SFXP[pr]||{})[k]||(k==='ok'?'acierto':k==='ko'?'fallo':null);ST.sfx=(ST.sfx||[]);ST.sfx.push(pr+':'+k+'→'+f);if(ST.sfx.length>40)ST.sfx.shift();try{reacPub(pr,k);}catch(e){}return f?sfx(f,v):null;}
/* reacciones del público según la prueba (tabla del Programa 33) */
let ruRacha=0;
function reacPub(pr,k){
 if(pr==='oportunidad'){if(k==='ok')publico('corto',{vol:.95});else if(k==='ko')publico('oh',{vol:.8});return;}
 if(pr==='hedicho'){if(k==='ok')publico('corto',{vol:.85});else if(k==='ko')publico('risa',{vol:.95});return;}
 if(pr==='cantando'){if(k==='ok')publico('jaleo',{vol:.95});else if(k==='ko')publico(Math.random()<.6?'risa':'oh',{vol:.85});return;}
 if(pr==='condos'){if(k==='ok')publico('corto',{vol:.9});else if(k==='ko')publico('risa',{vol:.95});return;}
 if(pr==='ocultas'){if(k==='ok')publico(Math.random()<.5?'corto':'suave',{vol:.85});else if(k==='ko')publico('oh',{vol:.8});return;}
 if(pr==='rueda'){if(k==='ok'){ruRacha++;if(ruRacha>=2)publico(ruRacha>=5?'jaleo':ruRacha>=4?'medio':'corto',{minGap:1800});}else if(k==='ko'){ruRacha=0;publico('oh',{vol:.85});}else if(k==='pasa'){ruRacha=0;}return;}}
function pleno(){ST.plenos=(ST.plenos||0)+1;ST.stage2='pleno';const a=sfx('r20s/pleno',.9);const e=H('div','r20-pleno','¡PLENO!');layer.appendChild(e);return W(2600).then(()=>{e.remove();ST.stage2='';});}
const VOZREAL=new Set(['r20s/bote','r20s/po_ok','r20s/hd_ok','r20s/op_ko','r20s/ru_ko']);/* 2.0 pre2: originales con voz real solo si «Voces del programa real» está activado */
function sfx(n,v=1){if(n==='aplausos'){sfxApl(v);return null;}try{const o=opt();if(o.vocesReales&&VOZREAL.has(n))n=n.replace('r20s/','r20s_voz/');const mus=/^(r20s\/cab_|cab|sintonia|bed)/.test(n);const a=new Audio('aud/'+n+'.mp3');a.volume=Math.min(1,(o.musica??.8)*(mus?(o.volMusica??.8)/.8:(o.volSfx??1))*v);a.play().catch(()=>{});return a;}catch(e){return null;}}
function bedOn(n,v=.3){bedOff();try{bed=new Audio('aud/'+n+'.mp3');bed.loop=true;bed.volume=Math.min(1,(opt().volMusica??.8)*v);bed.play().catch(()=>{});}catch(e){}}
function bedOff(){if(bed){bed.pause();bed=null;}}
function stopVoz(){if(voz){try{voz.pause();voz.removeAttribute('src');voz.load();}catch(e){}voz=null;}}
const WHO={C:'Carlos',F:'Fran',S:'Sara',L:'Lorena'};
function sub(t,who){subEl.innerHTML=(who?`<b>${esc(NM(who))}:</b>`:'')+esc(t)+'';subEl.style.display='block';subEl.classList.toggle('arriba',!!layer.querySelector('.r20-rot'));}
const SIN_NOMBRE=new Set(['rt8','hdr_a4']);/* nombres de famosos reales de las preguntas, no de concursantes */
/* 2.3 · texto final de la frase (nombres elegidos + concordancia de género) y grabación pregenerada si la hay */
function tFinal(k,L){let t=L[0];if(!RNon())return t;if(!SIN_NOMBRE.has(k))t=RLN.texto(t);return RLN.genera?RLN.genera(k,t):t;}
function preG(k,L){if(!RNon()||!window.RLG_DATA||!RLN.firma)return null;const sg=RLN.firma(k,L[1]);if(!sg)return null;const e=(RLG_DATA[k]||{})[sg];return e&&e[0]===tFinal(k,L)?e:null;}
function preI(k,L){const e=window.RLI_DATA&&RLN.modo()==='inventados'&&RLI_DATA[k];return !!(e&&e[0]===tFinal(k,L));}
function conNombre(k,L){return RNon()&&L[1]==='C'&&!!window.RLPiper&&!preG(k,L)&&!preI(k,L)&&tFinal(k,L)!==L[0];}
/* variante de la misma frase sin nombre (ok3 → ok5…) */
function altSin(k){return Object.keys(D.L).find(x=>x!==k&&x.replace(/\d+$/,'')===k.replace(/\d+$/,'')&&RLN.texto(D.L[x][0])===D.L[x][0]&&!(RLN.GEN&&RLN.GEN[x]));}
function say(k,o={}){const L=D.L[k];if(!L){console.warn('sin voz',k);return Promise.resolve();}
 if(RNon()&&window.RLI_DATA&&RLN.modo()==='inventados'){const e=RLI_DATA[k];if(e&&e[0]===tFinal(k,L)){ST.inv=(ST.inv||0)+1;return say2(k,[e[0],L[1],e[2]],'aud/rll20i/'+k+'.mp3',null,o);}}
 if(RNon()&&L[1]!=='C'&&!SIN_NOMBRE.has(k)&&RLN.texto(L[0])!==L[0]){const alt=altSin(k);if(alt)return say(alt,o);}
 const pg=preG(k,L);if(pg){ST.genero=(ST.genero||0)+1;return say2(k,[pg[0],L[1],pg[2]],'aud/rll20g/'+pg[3]+'.mp3',null,o);}
 if(conNombre(k,L)){const t=tFinal(k,L);ST.piper=(ST.piper||0)+1;return RLPiper.decir(t).then(u=>say2(k,L,u,t,o),e=>{console.warn('Piper',e);ST.piperErr=String(e);const alt=altSin(k);if(alt&&!o._alt)return say(alt,Object.assign({},o,{_alt:1}));return say2(k,L,null,null,o);});}
 return say2(k,L,null,null,o);}
function say2(k,L,url,texto,{wait=true,who=null}={}){
 stopVoz();const a=new Audio(url||('aud/rll20/'+k+'.mp3'));voz=a;a.volume=opt().voz??1;try{a.playbackRate=Math.min(2,SPEED);}catch(e){}
 const nm=who||(L[1]==='D'?(S&&S.aspNombre)||'Diego':WHO[L[1]]);sub(texto||L[0],nm);ST.log.push(k);
 const dur=(url&&texto?Math.max(L[2],(texto.length/L[0].length)*L[2])+1.5:L[2])*1000/Math.min(2,SPEED)+150;
 const p=new Promise(res=>{let done=false;const fin=()=>{if(done)return;done=true;res();};a.onended=fin;a.onerror=()=>setTimeout(fin,dur);setTimeout(fin,dur+400);a.play().catch(()=>{});});
 return wait?p.then(()=>{vivo();}):p;}
/* 2.4 · frase libre de Carlos con su voz Piper (si no está disponible, subtítulo durante unos segundos) */
async function sayLibre(texto,{who='Carlos'}={}){stopVoz();const t=NT(texto);sub(t,who);ST.log.push('libre:'+t);
 let ok=false;try{if(window.RLPiper){const u=await RLPiper.decir(t);vivo();const a=new Audio(u);voz=a;a.volume=opt().voz??1;try{a.playbackRate=Math.min(2,SPEED);}catch(e){}
   await new Promise(res=>{let d=false;const f=()=>{if(!d){d=true;res();}};a.onended=f;a.onerror=f;setTimeout(f,Math.max(2500,t.length*95)+1500);a.play().catch(()=>{});});ok=true;}}catch(e){if(e===ABORT)throw e;}
 if(!ok)await W(Math.max(1800,t.length*70));await W(150);vivo();}
const nomEq=()=>NM((S&&(S.aspNombre||S.asp))||'Diego');
async function sayN(...ks){for(const k of ks)await say(k);}
const num=n=>'n'+Math.max(0,Math.min(200,Math.round(n)));
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
function tono(f,t0,d,type='square',v=.08){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.02);g.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(g).connect(c.destination);o.start(t0);o.stop(t0+d+.05);}
const mf=m=>440*Math.pow(2,(m-69)/12);
function melodia(notas){const c=ac();if(!c)return;const t0=c.currentTime+.05,dt=.24/Math.min(2,SPEED);for(let rep=0;rep<3;rep++)notas.forEach((m,i)=>{const t=t0+(rep*notas.length+i)*dt;if(m){tono(mf(m),t,dt*.95,'triangle',.11);tono(mf(m-12),t,dt*.9,'square',.03);}if(i%2===0)tono(80,t,.08,'sine',.12);});}
function tension(seg){const c=ac();if(!c)return;const t0=c.currentTime;const o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(55,t0);o.frequency.exponentialRampToValueAtTime(220,t0+seg);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.07,t0+seg*.8);g.gain.exponentialRampToValueAtTime(.0001,t0+seg+.3);o.connect(g).connect(c.destination);o.start(t0);o.stop(t0+seg+.4);for(let i=0;i<seg*3;i++)tono(60,t0+i/3,.12,'sine',.18);}
function zumbido(){const c=ac();if(!c)return;tono(196,c.currentTime,.35,'sawtooth',.12);tono(392,c.currentTime,.25,'square',.05);}
// ---------- reacciones de los personajes a botones y vídeos ----------
const REAC={mic:['Carlos: «¡Micro abierto! Habla sin miedo, que aquí el único que muerde es el reloj.»','Público: «¡Venga, dilo que tú sabes!»'],puls:['Público: «¡UUUOOOH!» · Carlos: «¡Ha reventado el pulsador como si hubiera croquetas gratis!»','Carlos: «¡Pulsadorazo! Ese golpe lo han oído hasta en el plató de al lado.»','Público: «¡DALE, DALE!» · Carlos: «¡Qué reflejos de gacela en rebajas!»'],sobre:['Carlos: «Ese sobre lo ha elegido con más mimo que el décimo de Navidad de la oficina.»'],chat:['Carlos: «¿Al chat? ¡Pasad hasta la cocina, que esto está calentito!»'],paso:['Carlos: «¡PASO! Así me gusta, con elegancia: paso, ¡nunca otro!»']};
function react(k){const t=pick(REAC[k]||[]);if(!t||!root)return;root.querySelector('.r20-toast')?.remove();const e=H('div','r20-toast',esc(t));root.appendChild(e);setTimeout(()=>e.remove(),2500);}
// ---------- reloj circular (verde → naranja a mitad → rojo al acabar) + barra de tiempo ----------
function reloj(sec,parent,{x='3vh',bottom='3vh',size=null,bar=true,cls=''}={}){const R=45,C=2*Math.PI*R;
 const w=H('div','r20-ring '+cls,`<svg viewBox="0 0 100 100"><defs><radialGradient id="r20gl" cx=".35" cy=".3"><stop offset="0" stop-color="#f4fcff"/><stop offset=".4" stop-color="#8fd6ff"/><stop offset="1" stop-color="#2a78d8"/></radialGradient></defs><circle class="bk" cx="50" cy="50" r="${R}"/><circle class="fg" cx="50" cy="50" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg><div class="n">${sec}</div>`);w.style.left=x;w.style.bottom=bottom;if(size){w.style.width=w.style.height=size;}parent.appendChild(w);const tk=cls.includes('sphere')?H('div','tick'):null;if(tk)w.appendChild(tk);
 let b=null;if(bar){b=H('div','r20-bar','<i style="width:100%"></i>');b.style.left='3vh';b.style.right='3vh';b.style.top='5.2vh';parent.appendChild(b);}
 const t={tot:sec,rest:sec,run:false,ends:[],el:w,bar:b};const fg=w.querySelector('.fg'),n=w.querySelector('.n');
 const sph=cls.includes('sphere');const draw=()=>{const k=t.tot?Math.max(0,t.rest/t.tot):0;fg.setAttribute('stroke-dashoffset',sph?C*k:C*(1-k));n.textContent=Math.ceil(t.rest);const half=t.rest<=t.tot/2&&t.rest>0,end=t.rest<=0;w.classList.toggle('half',half);w.classList.toggle('end',end);if(tk){const ang=-k*360;tk.style.transform=`rotate(${ang}deg) translateY(-${w.offsetHeight*.45||40}px)`;}if(b){b.firstChild.style.width=(k*100)+'%';b.classList.toggle('half',half);b.classList.toggle('end',end);}};
 let last=performance.now();
 const tick=()=>{const now=performance.now(),dt=(now-last)/1000*SPEED;last=now;if(!t.run||t.rest<=0)return;t.rest=Math.max(0,t.rest-dt);draw();if(t.rest<=0){sfx('tiempo',.8);t.ends.slice().forEach(f=>f());t.run=false;}};
 t.iv=setInterval(tick,100);
 t.start=()=>{last=performance.now();t.run=true;if(!t.iv)t.iv=setInterval(tick,100);ST.clk=t;};t.pause=()=>{t.run=false;};t.stop=()=>{t.run=false;clearInterval(t.iv);t.iv=null;};t.set=(r,tot)=>{t.rest=r;if(tot!=null)t.tot=tot;draw();};t.draw=draw;draw();ST.clk=t;return t;}
// ---------- respuesta: texto, toque o VOZ del jugador (micrófono) ----------
const vozOn=()=>localStorage.rl20_voz==='1';
// resultado del programa anterior (La Oportunidad solo se juega si alguien perdió en La Rueda; con empate se salta)
const prevRes=()=>{try{const q=Q.get('r20prev');if(q)return {final:q};return JSON.parse(localStorage.rl20_prev||'null');}catch(e){return null;}};
const saveRes=o=>{try{localStorage.rl20_prev=JSON.stringify({...o,fecha:Date.now()});}catch(e){}};
const eurFmt=n=>Math.round(+n||0).toLocaleString('es-ES')+' €';
function eurosMap(){try{return JSON.parse(localStorage.rl26_euros||'{}')||{};}catch(e){return {};}}
function eurosDe(nombre){const m=eurosMap();if(m[nombre]!=null)return +m[nombre];return nombre==='Fran'?31200:0;}
function sumarEuros(nombre,inc){const m=eurosMap();const base=m[nombre]!=null?+m[nombre]:(nombre==='Fran'?31200:0);m[nombre]=base+(+inc||0);try{localStorage.rl26_euros=JSON.stringify(m);localStorage.rl26_euros_dia=String((+localStorage.rl26_euros_dia||0)+1);}catch(e){}return m[nombre];}
function apuntarRueda(gana,empate){const asp=(S&&S.asp)||'Diego';if(empate){sumarEuros('Fran',600);sumarEuros(asp,600);}else if(gana){sumarEuros(asp,1200);sumarEuros('Fran',600);}else{sumarEuros('Fran',1200);sumarEuros(asp,600);}}
function perdioRuedaAnterior(pr){return !!(pr&&(pr.final==='gana'||pr.final==='pierde'));}

function escuchar(){return new Promise((res,rej)=>{
 if(window.RLVoz&&RLVoz.disponible&&RLVoz.disponible()){window.__rlVozRes=j=>{try{res(JSON.parse(j));}catch(e){res([]);}};window.__rlVozErr=e=>rej(e);window.__rlVozParcial=t=>{const h=layer.querySelector('.r20-heard');if(h)h.textContent='🎤 '+t;};RLVoz.escuchar();return;}
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){rej('sin-voz');return;}
 try{const r=new SR();r.lang='es-ES';r.maxAlternatives=5;r.interimResults=false;let got=false;r.onresult=e=>{got=true;const out=[];for(const x of e.results[0])out.push(x.transcript);res(out);};r.onerror=e=>rej(e.error||'error');r.onend=()=>setTimeout(()=>{if(!got)rej('nada');},50);r.start();}catch(e){rej('sin-voz');}});}
function pedir({ok,opciones=null,pasar=true,ph='Escribe o dilo por voz 🎤',tiempo=null,extra=null,match=null,autoMic=false}={}){const clk=(tiempo&&typeof tiempo==='object'&&tiempo.ends)?tiempo:null;/* v2.3p2: el reloj es un objeto; no convertirlo a número (eso dejaba el turno colgado al acabarse el tiempo) */return new Promise(res=>{
 const box=H('div','r20-ans');const inp=H('input');inp.placeholder=ph;inp.autocomplete='off';inp.spellcheck=false;const go=H('button','r20-b gr','Responder');const mic=H('button','r20-b mic','🎤');mic.title='Responder con tu voz';
 box.append(mic,inp,go);let pb=null;if(pasar){pb=H('button','r20-b bl','Paso');box.appendChild(pb);}if(extra)box.appendChild(extra);layer.appendChild(box);let done=false;
 const fin=o=>{if(done)return;done=true;box.remove();layer.querySelector('.r20-heard')?.remove();try{window.RLVoz&&RLVoz.parar();}catch(e){}if(clk)clk.ends=clk.ends.filter(f=>f!==onT);ST.pedir=null;res(o);};
 const juzga=(v,via)=>{const t=norm(v);if(t==='PASO'||t==='PASAPALABRA'){react('paso');return fin({r:'pasa',v,via});}if(t==='OTRO'||t==='OTRA')return fin({r:'otro',v,via});if(match)return fin({r:match(v)?'ok':'mal',v,via});if(opciones&&!ok){const o=opciones.find(o=>parecido(v,o));return fin({r:'opcion',v:o||v,via});}return fin({r:ok?(parecido(v,ok)?'ok':'mal'):'texto',v,via});};
 go.onclick=()=>{if(inp.value.trim())juzga(inp.value.trim(),'texto');};inp.onkeydown=e=>{if(e.key==='Enter')go.onclick();};if(pb)pb.onclick=()=>{react('paso');fin({r:'pasa',via:'boton'});};
 mic.onclick=async()=>{react('mic');mic.classList.add('on');let h=layer.querySelector('.r20-heard');if(!h){h=H('div','r20-heard','🎤 Te escucho…');layer.appendChild(h);}
  try{const alts=await escuchar();mic.classList.remove('on');if(done)return;h.textContent='🎤 '+(alts[0]||'…');
   const t0=norm(alts[0]||'');if(t0==='PASO'||t0==='OTRO')return juzga(alts[0],'voz');
   if(match){const hit=alts.find(a=>match(a));return fin({r:hit?'ok':'mal',v:hit||alts[0]||'',via:'voz'});}if(opciones){for(const a of alts)for(const o of opciones)if(parecido(a,o))return fin({r:'opcion',v:o,via:'voz'});}
   if(ok){const hit=alts.find(a=>parecido(a,ok));return juzga(hit||alts[0]||'','voz');}
   inp.value=alts[0]||'';}catch(e){mic.classList.remove('on');h.textContent=e==='sin-voz'?'✍️ Carlos: «Aquí se juega a boli, como en los viejos tiempos. ¡Escríbemelo!» 👇':pick(['🎤 Carlos: «¡Con el jaleo del público no se oye ni el bote! Dímelo otra vez, más alto.»','🎤 Carlos: «Eso ha sonado a respuesta… o a estornudo. ¡Otra vez, con alegría!»','🎤 Carlos: «Se me ha ido el micro de vacaciones. ¡Grítamelo o escríbemelo, que aquí no se rinde nadie!»']);try{inp.focus();}catch(_){}}};
 const onT=()=>fin({r:'tiempo'});if(clk)clk.ends.push(onT);
 const micYa=autoMic&&(()=>{try{return !!(window.RLVoz&&RLVoz.disponible()&&RLVoz.permiso());}catch(e){return false;}})();if((vozOn()||micYa)&&!AUTO)setTimeout(()=>{if(!done)mic.onclick();},300);
 ST.pedir={ok,opciones,box,fin:o=>fin(o)};
 if(AUTO){const p=ST.autoP??.8;setTimeout(()=>{if(done)return;if(opciones&&!ok)fin({r:'opcion',v:Math.random()<p?ST.autoOK:pick(opciones),via:'auto'});else if(Math.random()<p)fin({r:'ok',v:ok,via:'auto'});else fin({r:Math.random()<.4?'pasa':'mal',v:'X',via:'auto'});},(ST.autoMs||1100)/SPEED);}
});}
// ---------- persona 2D (silueta) con chapa redonda del equipo ----------
function persona2d(nombre,{x='50%',ropa='#2d4a3a',pelo='#2a1a10',team='p',carta=false,h='46vh'}={}){const w=H('div','who',`<div class="bd"></div><div class="hd"></div>${carta?'<div class="carta">RUEDA<br>LA<br>LETRA</div>':''}<div class="chapa ${team==='t'?'tq':''}">${esc(NM(nombre))}</div>`);w.style.left=x;w.style.height=h;w.style.setProperty('--ropa',ropa);w.style.setProperty('--pelo',pelo);return w;}
// ---------- BOTE: rótulo gigante central (cápsula navy, borde magenta neón, anillos cian), aplausos y música épica ----------
/* 2.1 · BOTE REAL (dato de Iker): empieza en 200.000 €, +6.000 € por cada programa sin ganador, vuelve a 200.000 € al ganarse. Compartido con el clásico (localStorage.rl_bote) */
const BOTE_INC=6000;/* 2.1: bote inicial elegible en Opciones: 'real' = bote actual del programa real (626.000 € el 26-11-2026) · 'primero' = 200.000 € */
const boteIni=()=>opt().boteIni==='real'?626000:200000;
function boteVal(){try{if(localStorage.rl_bote_v!=='21'){localStorage.rl_bote=boteIni();localStorage.rl_bote_v='21';}const v=+localStorage.rl_bote;return v>0?v:boteIni();}catch(e){return boteIni();}}
const boteFmt=()=>{const v=boteVal();return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+'€';};
/* línea de Carlos con la cifra exacta si existe audio (200.000–500.000 €, de 6.000 en 6.000); si no, la genérica */
const boteK=(pre,gen)=>{const m=boteVal()/1000;return D.L[pre+m]?pre+m:gen;};
function boteCierre(gana){/* 2.6: el bote del programa sube siempre 6.000 € si nadie se lo lleva */try{localStorage.rl_bote=gana?boteIni():boteVal()+6000;localStorage.rl_bote_v='21';}catch(e){}}
async function bote(k,{low=false}={}){let fr=null;if(P3D){P3D.led('bote',{bote:boteFmt()});P3D.lateral(0,aspK());P3D.lateral(1,'fran');cam(low?'mp:fran':k==='bote_open'?'dron_bote':'final',low?6:8);}else if(low){fr=persona2d('Fran',{x:'50%',team:'p',ropa:'#e8dcd0',h:'62vh'});layer.appendChild(fr);}const b=H('div','r20-bote'+(low?' low':''),`<div class="rings"></div><div class="cap"><span>${boteFmt()}</span></div><div class="lb">BOTE EN JUEGO</div>`);b.style.top=low?'87%':'47%';if(low)b.style.transform='translate(-50%,-50%) scale(.62)';layer.appendChild(b);/* 2.1: la pantalla del fondo ya no se duplica, así que el bote va siempre en rótulo */
 const mf=k==='bote_open'?'r20s/bote':k==='bote_final'?'r20s/bote_final':null;const mus=(mf&&sfx(mf,.8))||null;/* 2.2: música real del bote (programa real 5:27 / 37:25) */sfx('aplausos',.8);await W(80);b.classList.add('on');ST.boteVisto=(ST.boteVisto||0)+1;ST.stage2='bote';
 const KM={bote_open:'ba',bote_final:'bf',bote_r1:'br'};await say(KM[k]?boteK(KM[k],k):k);/* bote_open: Carlos anuncia el bote acumulado (o recién estrenado) con la cifra */sfx('aplausos',.6);await W(900);b.classList.remove('on');await W(300);b.remove();fr&&fr.remove();ST.stage2='';if(P3D&&!low){P3D.led('logo');}try{mus&&mus.pause();}catch(e){}}
// ---------- RECUENTO: plano cenital del plató octogonal (atriles morados a la izquierda, turquesa a la derecha, discos en el suelo) + rótulo inferior ----------
function cenital(p,t){return `<svg viewBox="0 0 400 260" style="position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:96vh;max-width:96%;z-index:7">
<defs><radialGradient id="fl"><stop offset="0" stop-color="#3a5cff"/><stop offset="1" stop-color="#0a1060"/></radialGradient></defs>
<polygon points="120,10 280,10 390,80 390,180 280,250 120,250 10,180 10,80" fill="url(#fl)" stroke="#9fd8ff" stroke-width="3"/>
<polygon points="150,45 250,45 330,95 330,165 250,215 150,215 70,165 70,95" fill="none" stroke="#ffffff33" stroke-width="2"/>
${[0,1,2].map(i=>`<rect x="22" y="${70+i*42}" width="38" height="28" rx="8" fill="#8a3ef0" stroke="#e0c8ff" stroke-width="2"/><circle cx="41" cy="${84+i*42}" r="6" fill="#e0c8ff"/><rect x="340" y="${70+i*42}" width="38" height="28" rx="8" fill="#14c8c0" stroke="#bffff8" stroke-width="2"/><circle cx="359" cy="${84+i*42}" r="6" fill="#bffff8"/>`).join('')}
<circle cx="150" cy="130" r="54" fill="#7a2ae0" stroke="#e0c8ff" stroke-width="7"/><circle cx="250" cy="130" r="54" fill="#14b8a8" stroke="#bffff0" stroke-width="7"/>
<text x="150" y="152" text-anchor="middle" font-family="T" font-size="62" fill="#fff" class="cp">${p}</text><text x="250" y="152" text-anchor="middle" font-family="T" font-size="62" fill="#fff" class="ct">${t}</text></svg>`;}
const lowerThird=()=>`<div style="position:absolute;left:50%;bottom:2.5vh;transform:translateX(-50%);display:flex;gap:2vh;z-index:8"><div style="background:linear-gradient(#a066ff,#6a2ae0);border-radius:3vh;padding:.6vh .8vh .6vh 2vh;display:flex;align-items:center;gap:1.2vh;font-size:2.6vh;border:.3vh solid #e0c8ff">EQUIPO MORADO<span class="lp" style="width:6.4vh;height:6.4vh;border-radius:50%;background:#5a14c0;border:.4vh solid #fff;font-family:T;font-size:3.6vh;display:flex;align-items:center;justify-content:center">0</span></div><div style="background:linear-gradient(#3ff0e0,#0a9a9a);border-radius:3vh;padding:.6vh .8vh .6vh 2vh;display:flex;align-items:center;gap:1.2vh;font-size:2.6vh;border:.3vh solid #bffff0">EQUIPO TURQUESA<span class="lt2" style="width:6.4vh;height:6.4vh;border-radius:50%;background:#0a8a80;border:.4vh solid #fff;font-family:T;font-size:3.6vh;display:flex;align-items:center;justify-content:center">0</span></div></div>`;
function marcador(p,t){return `<div class="r20-mc"><div class="pq p"><div class="bola"><span class="cp">${p}</span></div></div><div class="pq t"><div class="bola"><span class="ct">${t}</span></div></div></div>`;}
// recuento cenital (ref Iker d131…): plano cenital del plató con la bola morada central con los segundos
function bolaCenital(v,team){return `<div class="r20-bc ${team}"><span>${v}</span></div>`;}
function carlosAtril(){const w=H('div','layer');w.style.zIndex=8;w.style.background='radial-gradient(ellipse at 50% 40%,#3a6aff,#1a1a9a 60%,#0a0640)';const arc=H('div','r20-arc');'RUEDALALETRA'.split('').forEach((l,i)=>{const a=Math.PI*(1.05+i/11*.9);const e=H('i','',l);e.style.left=Math.cos(a)*48+'vh';e.style.top=Math.sin(a)*30+'vh';e.style.background=i%2?'radial-gradient(circle at 35% 30%,#9ffff4,#14b8b0)':'radial-gradient(circle at 35% 30%,#d8b8ff,#7a2ae0)';arc.appendChild(e);});
 w.append(H('div','r20-backdrop','RUEDA<br>LA LETRA'),arc,persona2d('Carlos',{x:'50%',ropa:'#7a2a3a',pelo:'#c8c8c8',team:'p',h:'52vh'}),H('div','r20-lect','RUEDA LA LETRA'));return w;}
async function recuento(cuando){ST.ultimoRec=cuando;const prev=ST.stage;ST.stage='recuento';ST.recuentos=(ST.recuentos||0)+1;sfx('r20s/recuento',.75);/* 2.0b: golpe musical real del recuento (Maratón 0:18:55) */
 if(cuando==='antes'){let at=null;if(P3D)cam('cu:carlos',5);else{at=carlosAtril();layer.appendChild(at);}ST.stage2='atril';await say('rec_antes');at&&at.remove();ST.stage2='';}
 const P=S.seg.p,T=S.seg.t;const w=H('div','layer');w.style.zIndex=8;layer.appendChild(w);
 if(P3D){ /* 2.1 · copiado 1:1 del programa real (clip de Iker tras He dicho y programa del 18-11): NO hay pantalla de recuento.
   Carlos en su atril anuncia el recuento → plano general con las cintas LED de la prueba → grúa cenital → plano medio de la mesa morada: el marcador FÍSICO de la mesa (panel central) muestra los segundos → aplauso y plano del capitán → cenital → mesa turquesa → capitán y aplausos */
  w.style.background='transparent';const Wr=ms=>W(ms);const t0r=performance.now();
  /* 2.3 · duración del real: el recuento completo dura unos 40 s (dpW0 10:20-11:00) y el último 32 s (35:40-36:12) */
  const k=ST.recuentos<=2?1.22:.95;/* real: 40 s y 52 s los dos primeros; 24-48 s los demás (final 32 s) */const H2=ms=>Wr(ms*k);
  P3D.marcadorMesa&&P3D.marcadorMesa('p',P);P3D.marcadorMesa&&P3D.marcadorMesa('t',T);
  ST.stage2='rec_carlos';cam('mp:carlos',6);await say('rec_v'+(ST.recuentos%3));await H2(900);
  ST.stage2='rec_general';cam('frontal',6);sfx('aplausos',.25);await H2(3800);
  ST.stage2='rec_cenital';cam('cenital',7);await H2(3600);
  ST.stage2='rec_mesa_p';cam('mesa_p',8);await sayLibre(`El equipo de ${NM('Fran')}, ${Math.round(P)} segundos,`);publico('corto');await H2(2600);
  ST.stage2='rec_capitan_p';cam('mp:fran',6);await H2(4200);
  ST.stage2='rec_cenital';cam('cenital',6);await H2(3000);
  ST.stage2='rec_mesa_t';cam('mesa_t',8);await sayLibre(`y el equipo de ${nomEq()}, ${Math.round(T)}.`);publico('corto');await H2(2600);
  ST.stage2='rec_capitan_t';cam('mp:'+aspK(),6);await H2(4600);(ST.recDur=ST.recDur||[]).push(Math.round((performance.now()-t0r)/100)/10);}
 else{w.style.background='#0a0a40';w.innerHTML=`<div class="r20-rech">⏱️ RECUENTO DE SEGUNDOS</div>${cenital(0,0)}${lowerThird()}`;const set=(a,b)=>{w.querySelector('.cp').textContent=a;w.querySelector('.ct').textContent=b;w.querySelector('.lp').textContent=a;w.querySelector('.lt2').textContent=b;};
  const anim=(async()=>{for(let i=0;i<=20;i++){set(Math.round(P*i/20),Math.round(T*i/20));await sleep(45);}})();if(cuando!=='antes')await say('rec_desp');await anim;await sayLibre(`El equipo de ${NM('Fran')}, ${Math.round(P)} segundos, y el equipo de ${nomEq()}, ${Math.round(T)}.`);publico('corto');await W(400);}
 w.remove();ST.stage2='';ST.stage=prev;}
// ---------- Carlos enseña el panel y lee TODAS las opciones resaltándolas; solo después «¡Tiempo!»/«¡Adentro!» ----------
async function leerPanel(items,{tema=null,intro=null,cierre='tiempo',leer=false}={}){ST.leyendo=true;ST.controles=false;if(intro)await say(intro);if(tema)await say(tema);ST.leidas=(ST.leidas||0)+(leer?items.length:0);
 /* 2.0 final: como en la tele, Carlos SOLO lee las opciones en «He dicho»; en el resto se ven en pantalla (barrido visual rápido, sin voz) */
 for(const [el,k] of items){el.classList.add('hl');ST.resaltado=el.textContent;ST.stage2='lectura';if(leer)await say(k);else await W(260/Math.min(2,SPEED));el.classList.remove('hl');}
 ST.leyendo=false;ST.stage2='';if(cierre)await say(cierre);ST.controles=true;}
// ================= 1 · LA OPORTUNIDAD =================
async function oportunidad(){ST.stage='oportunidad';clear();bg();bedOn('bed_oportunidad',.22);tag('LA OPORTUNIDAD');
 if(P3D){P3D.lugar('diego','final0');P3D.lugar('sara','final1');}
 ST.opMirando=null;
 {const pr=prevRes();
  if(perdioRuedaAnterior(pr)&&P3D){
   const aspPrev=pr.asp||'Diego';
   if(pr.final==='pierde'){
    ST.opMirando='Fran';
    P3D.lugar('fran','p0');P3D.sentar&&P3D.sentar('fran',true);
    if(aspPrev==='Sara'){P3D.lugar('sara','final0');P3D.lugar('diego','final1');}
   }else{
    ST.opMirando=aspPrev;
    const mira=String(aspPrev).toLowerCase();
    const rival=mira==='sara'?'diego':'sara';
    P3D.lugar('fran','final0');
    P3D.lugar(rival,'final1');
    if(mira==='diego'||mira==='sara'){P3D.lugar(mira,'p3');P3D.sentar&&P3D.sentar(mira,true);}
   }
  }
 }
 cam('dos:diego,sara',10);
 if(ST.opMirando){cam(ST.opMirando==='Fran'?'mesa_p':'mesa_t',5);await sayLibre(NM(ST.opMirando)+' no perdió La Rueda del programa anterior, así que se sienta tranquilamente en su mesa a ver jugar a su compañero.');cam('dos:diego,sara',8);}
 const L=D.OPORT.map((x,i)=>({...x,b:D.OPORT2[i],est:null}));const strip=H('div','r20-strip');
 L.forEach((x,i)=>{strip.appendChild(H('div','r',`<div class="r20-dot" id="odd${i}"></div><div class="r20-lt" id="olt${i}">${x.l}</div><div class="r20-dot" id="ods${i}"></div>`));});layer.appendChild(strip);
 const scD=H('div','r20-sc','0');scD.style.left='8vh';const scS=H('div','r20-sc','0');scS.style.right='8vh';layer.append(scD,scS);
 cam('mp:carlos',6);await say('op_intro');S.aspNombre='Diego';cam('cu:diego',5);publico('medio');await say('op_diego');await say('op_diego_r');cam('cu:sara',5);publico('medio');await say('op_sara');await say('op_sara_r',{who:'Sara'});cam('dos:diego,sara',12);
 await leerPanel(L.map((x,i)=>[$('#olt'+i),'le_'+x.l]),{intro:'op_panel',cierre:'op_tiempo'});ST.stage='oportunidad_juego';
 const sc={d:0,s:0};let turn='d',rec5=false,fin6=false;const upd=()=>{scD.textContent=sc.d;scS.textContent=sc.s;};
 const META=6;/* 2.4: como en el Programa 33, el primero que llega a 6 aciertos gana la silla */
 const jugar=async(i,quien)=>{const x=L[i];const lt=$('#olt'+i);document.querySelectorAll('.r20-strip .r20-lt').forEach(e=>e.classList.remove('hl'));lt.classList.add('hl');
  const q=quien==='d'?x:x.b;const def=H('div','r20-def r20-pill',esc(q.d.toUpperCase()));layer.appendChild(def);const t=reloj(5,layer,{x:quien==='d'?'2vh':'calc(100% - 12vh)',bar:false,size:'10vh',bottom:'14vh'});
  await sayLibre(q.d,{who:'Carlos'});/* 2.8: La Oportunidad vuelve a las definiciones con humor (🆕 INVENTADO); diccionario solo en La Rueda */t.start();let r;
  if(quien==='d'){r=await pedir({ok:q.a,tiempo:t});}else{await W(900+Math.random()*1200);r=Math.random()<.62?{r:'ok'}:{r:Math.random()<.5?'pasa':'mal'};}
  t.stop();t.el.remove();def.remove();lt.classList.remove('hl');
  if(r.r==='ok'){sc[quien]++;if(sc[quien]>=META)fin6=true;x.est='ok';lt.classList.add('ok');$((quien==='d'?'#odd':'#ods')+i).classList.add('ok');sfxP('oportunidad','ok');upd();await say('ok'+Math.floor(Math.random()*D.NHIT));return true;}
  sfxP('oportunidad','ko');$((quien==='d'?'#odd':'#ods')+i).classList.add('ko');if(r.r==='pasa')await say('pa0');else await say('ko'+Math.floor(Math.random()*D.NFAIL));return false;};
  const nombre=q=>q==='d'?NM('Diego'):NM('Sara');
  const recMitad=async()=>{/* recuento a mitad con la fórmula real: «Raúl tienes cinco aciertos y Aitana tres. Un acierto más para clasificarte» */
   const lead=sc.d>=sc.s?'d':'s',otro=lead==='d'?'s':'d';const falta=META-sc[lead];
   const txt=`${nombre(lead)}, tienes ${sc[lead]} acierto${sc[lead]===1?'':'s'} y ${nombre(otro)} ${sc[otro]}.`+(falta>0?` ${falta===1?'Un acierto':falta+' aciertos'} más para clasificarte, ${nombre(lead)}.`:'');
   const prev=ST.stage;ST.stage='op_recuento';cam('mp:carlos',4);await sayLibre(txt);await recOport(sc,true);ST.stage=prev;};
 const ronda=async idx=>{for(const i of idx){if(fin6)return;if(L[i].est)continue;const first=turn;let okk=await jugar(i,first);
    if(fin6)return;
    if(!okk){const other=first==='d'?'s':'d';await say('op_reb'+Math.floor(Math.random()*3));okk=await jugar(i,other);if(okk)turn=other;}
    if(fin6)return;
    if(!rec5&&Math.max(sc.d,sc.s)>=4){rec5=true;await recMitad();}
    else if(rec5&&!ST.opRec2&&Math.max(sc.d,sc.s)===5&&Math.min(sc.d,sc.s)>=3){ST.opRec2=true;await recMitad();}}};
  ST.opRec2=false;
  await ronda(L.map((_,i)=>i));
  if(!fin6){await say('op_z');await recOport(sc);
   const pend=L.map((x,i)=>i).filter(i=>!L[i].est);if(pend.length){await say('op_vuelta');await ronda(pend);}}
  ST.opFin6=fin6;S.oport=sc;const gana=sc.d>=sc.s?'Diego':'Sara';S.asp=gana;S.aspNombre=gana;cam('cu:'+gana.toLowerCase(),5);await say(gana==='Diego'?'op_gana_d':'op_gana_s');publico('ovacion');bedOff();
 if(P3D&&ST.opMirando){try{P3D.sentar&&P3D.sentar(String(ST.opMirando).toLowerCase(),false);}catch(e){}try{P3D.reparto(aspK());}catch(e){}ST.opMirando=null;}
}
async function recOport(sc,sinVoz=false){const prev=ST.stage;ST.stage='op_recuento';cam('mp:carlos',4);if(!sinVoz)await say('op_recuerdo');cam('dos:diego,sara',8);const w=H('div','r20-card',`<h1>⏱️ Recuento</h1><div style="display:flex;gap:4vh;justify-content:center;font-size:3vh"><div>DIEGO<div style="font-family:T;font-size:9vh;color:#c8a8ff">${sc.d}</div></div><div>SARA<div style="font-family:T;font-size:9vh;color:#7ff0ff">${sc.s}</div></div></div>`);layer.appendChild(w);await sayN(num(sc.d),num(sc.s));await W(700);w.remove();ST.stage=prev;}
// ================= 2 · EQUIPOS Y BOTE =================
async function equipos(){ST.stage='equipos';clear();bg('pur');bedOn('sintonia',.16);tag('LOS EQUIPOS');
 const asp=S.asp;const T=H('div','r20-teams',`<div class="r20-team p"><div class="h" style="color:#d8b8ff">EQUIPO MORADO</div><div class="m" id="mfran"><span>🏆 Fran · campeón</span><span class="r20-money" id="money">0 €</span></div><div class="m" id="mlorena"><span>⭐ Lorena Castell</span></div><div class="m" id="malejandro"><span>⭐ Alejandro Palomo</span></div></div>
<div class="r20-team tq"><div class="h" style="color:#7ff0ff">EQUIPO TURQUESA</div><div class="m" id="masp"><span>🎯 ${esc(asp)} · aspirante</span><span class="r20-money" id="moneyasp">${eurFmt(eurosDe(asp))}</span></div><div class="m" id="marian"><span>⭐ Arianna Aragón</span></div><div class="m" id="mrodrigo"><span>⭐ Rodrigo Guirao</span></div></div>`);if(RNon())T.innerHTML=RLN.texto(T.innerHTML);if(RLN.rot)T.innerHTML=RLN.rot(T.innerHTML);layer.appendChild(T);
 if(P3D){P3D.reparto(aspK());T.style.display='none';}cam('general',8);await say('eq_intro');
 for(const [id,k,ck,nm] of [['mlorena','eq_lorena','lorena','Lorena Castell'],['malejandro','eq_alejandro','alejandro','Alejandro Palomo'],['marian','eq_arian','arian','Arianna Aragón'],['mrodrigo','eq_rodrigo','rodrigo','Rodrigo Guirao']]){const m=$('#'+id);m.classList.add('hl');cam('mp:'+ck,6);const r=P3D?rotulo(nm,profDe(ck),{team:ck==='lorena'||ck==='alejandro'?'p':'t'}):null;await say(k);r&&r.remove();m.classList.remove('hl');}
 const mf=$('#mfran');mf.classList.add('hl');cam('mp:fran',7);const dineroFran=eurosDe('Fran');const rf=P3D?rotulo('Fran',null,{team:'p',pills:[{n:String(+opt().numProg||66),t:'Programas'},{t:eurFmt(dineroFran)}]}):null;const mo=$('#money');ST.stage='equipos_fran';const anim=(async()=>{for(let i=0;i<=30;i++){mo.textContent=Math.round(dineroFran*i/30).toLocaleString('es-ES')+' €';await sleep(60);}})();await sayLibre('Y nuestro campeón, '+NM('Fran')+', que lleva acumulados '+eurFmt(dineroFran)+'. '+NM('Fran')+', tú aquí ya pagas comunidad.');await anim;mo.textContent=eurFmt(dineroFran);await say('fran_r');rf&&rf.remove();mf.classList.remove('hl');cam('mp:'+aspK(),5);const ra=P3D?rotulo(S.asp,null,{team:'t',pills:[{n:'1',t:'Programa'},{t:eurFmt(eurosDe(S.asp))}]}):null;
 $('#masp').classList.add('hl');await say('eq_aspirante');ra&&ra.remove();$('#masp').classList.remove('hl');
 bedOff();ST.stage='bote';await bote('bote_open');}
// ================= 3 · LAS 4 PRUEBAS =================
async function cabecera(n){ST.stage='cab_'+n;if(n==='condos'&&P3D)cam('atril_carlos',5);if(D.L&&D.L['pre_'+n]){/* 2.5: Carlos presenta la prueba en su atril y DESPUÉS entra la cabecera */ST.stage='pre_'+n;cam(n==='condos'?'atril_carlos':'mp:carlos',5);publico('medio',{vol:.75});await say('pre_'+n);ST.stage='cab_'+n;}if(Q.has('r20nocab')&&n!=='condos'){await W(300);return;}
 if(P3D&&tieneCab20(n)&&(n==='condos'||Q.has('r20cabnueva'))){clear();window.__P35PAUSE=true;P3D.__asp=aspK();try{await cab20(n,{P3D,cam,sfx,speed:SPEED,onStage:s=>{ST.stage2=s;}});}catch(e){console.warn('cab20',e);}ST.stage2='';P3D.luces&&P3D.luces('show',1);vivo();return;}
 const g=G();if(!g){await W(300);return;}root.classList.remove('on');document.body.classList.remove('r20on');window.__P35PAUSE=false;try{g.nuevo();await g.cabecera(n);}catch(e){console.warn('cabvieja',e&&e.stack||e);}window.__P35PAUSE=true;try{g.clearUI();}catch(e){}root.classList.add('on');document.body.classList.add('r20on');
 // 2.0b · como en la tele: tras el grafismo, plano del plató con las cintas LED del nombre de la prueba y el público aplaudiendo
 if(P3D){const CT={hedicho:'¡HE DICHO!',cantando:'CANTANDO ESPERO',condos:'CON DOS PALABRAS',ocultas:'PALABRAS OCULTAS',locas:'LETRAS LOCAS',medias:'PALABRA A MEDIAS'}[n];clear();const Wp=ms=>new Promise(r=>setTimeout(r,ms/Math.min(2,SPEED)));
  if(CT){P3D.cinta(CT);P3D.luces&&P3D.luces('show',1);cam(n==='condos'?'atril_carlos':n==='hedicho'?'publico':'general',4);publico(n==='condos'?'jaleo':'medio',{vol:.9});ST.stage2='plato';await Wp(1900);cam(n==='condos'?'condos':'dron',4);await Wp(1800);}
  else if(n==='rueda'){P3D.led&&P3D.led('larueda',{bote:boteFmt()});cam('general',4);sfx('aplausos',.45);ST.stage2='plato';await Wp(2600);P3D.led&&P3D.led('ola');}ST.stage2='';}
 vivo();}
let hdOkT=new Set(),hdRebT=new Set(),hdOkR=new Set();
async function heDicho(){/* 2.0 final: en la tele NO hay recuento antes de He dicho (el primero llega al acabar He dicho, 10:34 del programa analizado) */await cabecera('hedicho');ST.stage='hedicho';clear();bg();bedOn('bed_hedicho',.18);tag('¡HE DICHO!');layer.appendChild(H('div','r20-led','¡HE DICHO! · ¡HE DICHO! · ¡HE DICHO!'));
 cam('cu:carlos',8);
 const bar=H('div','r20-def ancho','¿QUIÉN LO HA DICHO?');bar.style.bottom='3.5vh';layer.appendChild(bar);
 const col0=H('div','r20-names p');layer.appendChild(col0);
 await turnoRival({col:col0,bar,t:null});col0.remove();
 hdOkT=new Set();hdRebT=new Set();hdOkR=new Set();
 const items=shuffle(D.HEDICHO.map((x,i)=>({...x,i})));const col=H('div','r20-names t');const pills=D.HEDICHO.map(x=>{const p=H('div','r20-pill cy',esc(x.n));col.appendChild(p);return p;});layer.appendChild(col);
 const t=reloj(90,layer,{x:'calc(30vw - 13.5vh)',bottom:'1.8vh',cls:'yg tq'});bar.classList.add('tq');
 await leerPanel(pills.map((p,i)=>[p,'hd_n'+i]),{intro:'hd_intro',tema:'hd_tema',leer:true});cam('cu:'+aspK(),10);sfx('r20s/hd_tiempo',.8);t.start();ST.stage='hedicho_juego';
 for(const x of items){if(t.rest<=0)break;bar.classList.remove('ok');bar.textContent='«'+x.q.toUpperCase()+'»';say('hd_q'+x.i,{wait:false});
  ST.autoOK=x.n;pills.forEach((p,i)=>{p.onclick=()=>{if(!p.classList.contains('ok'))ST.pedir&&ST.pedir.fin({r:'opcion',v:D.HEDICHO[i].n,via:'toque'});};});
  const r=await pedir({opciones:D.HEDICHO.map(h=>h.n),tiempo:t,ph:'Toca un nombre o dilo 🎤'});stopVoz();
  if(r.r==='tiempo')break;if(r.r==='pasa')continue;
  if(r.v===x.n){pulsOK(aspK());pills[x.i].classList.add('ok');bar.classList.add('ok');S.seg.t+=1;hdOkT.add(x.i);sfxP('hedicho','ok');await say('hd_ok');/* 2.4: 1 segundo por acierto, como en la tele */bar.classList.remove('ok');}
  else{const pi=D.HEDICHO.findIndex(h=>h.n===r.v);if(pi>=0){pills[pi].classList.add('ko');setTimeout(()=>pills[pi].classList.remove('ko'),700);}sfxP('hedicho','ko');t.pause();await say('hd_reb');t.start();if(Math.random()<.6){S.seg.p+=1;hdRebT.add(x.i);pills[x.i].classList.add('used');}}}
 t.stop();pills.forEach(p=>p.onclick=null);if(pills.every(p=>p.classList.contains('ok')))await pleno();
 await say('hd_fin');
 /* 2.4 · repaso de Carlos: las frases no acertadas, diciendo de quién eran (Programa 33, 9:56–10:35) */
 const revT=D.HEDICHO.map((h,i)=>({...h,i})).filter(h=>!hdOkT.has(h.i)&&!hdRebT.has(h.i));
 const revR=(D.HEDICHO_RIVAL||[]).map((h,i)=>({...h,i})).filter(h=>!hdOkR.has(h.i));
 ST.hdRepaso={t:revT.map(h=>h.n),p:revR.map(h=>h.n)};
 if(revT.length||revR.length){ST.stage='hedicho_repaso';clear();bg();cam('mp:carlos',6);
  await sayLibre('Vamos a repasar las frases que se han quedado sin respuesta.');
  const lista=H('div','r20-names t r20-repaso');layer.appendChild(lista);
  for(const h of revT.slice(0,6)){const p=H('div','r20-pill cy hl',esc(h.n));lista.appendChild(p);await sayLibre(`«${h.q}» Es de ${h.n}.`);}
  if(revR.length){lista.className='r20-names p r20-repaso';lista.innerHTML='';for(const h of revR.slice(0,6)){const p=H('div','r20-pill hl',esc(h.n));lista.appendChild(p);await sayLibre(`«${h.q}» Esta es de ${h.n}.`);}}
  lista.remove();}
 if(hdOkT.size===D.HEDICHO.length)publico('ovacion');else publico('medio');
 bedOff();clear();bg();await recuento('despues');}
/* 2.3: como en la tele, primero el equipo morado (Fran) y después el turquesa (aspirante) con su panel */
async function turnoRival({col,bar,t:t0}){const RV=D.HEDICHO_RIVAL||[];if(!RV.length){S.seg.p+=Math.round(5+Math.random()*5);return;}t0&&t0.el&&t0.el.remove();t0&&t0.bar&&t0.bar.remove();col.classList.add('fuera');
 ST.stage='hedicho_rival';const c2=H('div','r20-names p');const pr=RV.map(x=>{const p=H('div','r20-pill',esc(x.n));c2.appendChild(p);return p;});layer.appendChild(c2);
 const t=reloj(90,layer,{x:'calc(30vw - 13.5vh)',bottom:'1.8vh',cls:'yg'});bar.classList.remove('ok','tq');bar.textContent='TURNO DEL EQUIPO MORADO';let salta=false;const sk=H('button','r20-b r20-saltar','Saltar ⏭');sk.onclick=()=>{salta=true;sk.remove();};layer.appendChild(sk);
 cam('equipo_p',6);await say('hdr_intro');cam('cu:fran',10);t.start();const it=shuffle(RV.map((x,i)=>({...x,i})));let ac=0;
 for(const x of it){if(salta||t.rest<=0)break;bar.textContent='«'+x.q.toUpperCase()+'»';await say('hdr_q'+x.i);if(salta||t.rest<=0)break;pr[x.i].classList.add('hl');await W(400+Math.random()*700);
  const bien=Math.random()<.78;if(bien){await say('hdr_a'+x.i);pr[x.i].classList.remove('hl');pr[x.i].classList.add('ok');bar.classList.add('ok');pulsOK('fran');S.seg.p+=1;ac++;hdOkR.add(x.i);sfxP('hedicho','ok');await W(500);bar.classList.remove('ok');}
  else{pr[x.i].classList.remove('hl');const o=pr[(x.i+3)%pr.length];o.classList.add('ko');setTimeout(()=>o.classList.remove('ko'),700);sfxP('hedicho','ko');await say('hdr_ko');}}
 if(salta){const resto=it.filter(x=>!pr[x.i].classList.contains('ok')&&!pr[x.i].classList.contains('used'));const n=Math.round(resto.length*.6*(t.rest/90));resto.slice(0,n).forEach(x=>{pr[x.i].classList.add('ok');S.seg.p+=1;ac++;hdOkR.add(x.i);});}
 t.stop();sk.remove();bar.classList.remove('tq');ST.hdRival=ac;publico(ac>=RV.length?'ovacion':'medio');await W(600);t.el&&t.el.remove();t.bar&&t.bar.remove();}
async function cantando(){await cabecera('cantando');ST.stage='cantando';clear();bg('pur');tag('CANTANDO ESPERO');
 /* 2.1: sin marcos: pantalla partida limpia como en la tele */
 /* 2.3 · tres parejas como en la tele (dpW0 11:28-20:16): famosas, capitanes y por último famosos */
 const PAR=[{p:'arian',t:'lorena',k:'ce_par1',riv:'ce_riv',np:'Arianna',nt:'Lorena'},{p:aspK(),t:'fran',k:'ce_par2',riv:'ce_riv3',np:S.asp,nt:'Fran'},{p:'rodrigo',t:'alejandro',k:'ce_par3',riv:'ce_riv2',np:'Rodrigo',nt:'Alejandro'}].filter(x=>D.L[x.k]);
 const ponPar=x=>{if(P3D){P3D.split(x.p,x.t);}else{layer.querySelectorAll('.r20-ceper').forEach(e=>e.remove());const a=persona2d(x.np,{x:'17%',team:'t',h:'40vh'}),b=persona2d(x.nt,{x:'83%',team:'p',ropa:'#d02a3a',pelo:'#c89a5a',h:'40vh'});a.classList.add('r20-ceper');b.classList.add('r20-ceper');layer.append(a,b);}};ponPar(PAR[0]);
 const colP=H('div','r20-pcol t');const colT=H('div','r20-pcol p');layer.append(colP,colT);
 layer.appendChild(H('div','r20-led','CANTANDO ESPERO'));const grid=H('div','r20-songs');grid.style.top='13vh';const pills=D.CANTANDO.map(s=>{const p=H('div','r20-pill',esc(s.t));grid.appendChild(p);return p;});layer.appendChild(grid);/* panel de respuesta: solo aparece al pulsar, nadie lo lee */
 const pp=H('button','r20-puls tq','PULSA');pp.style.left='calc(30% - 5.5vh)';const pt=H('button','r20-puls p','');pt.style.right='calc(30% - 5.5vh)';root.classList.add('ce');layer.append(pp,pt);
 const eq=H('div','r20-eq');for(let i=0;i<14;i++)eq.appendChild(H('i'));layer.appendChild(eq);
 await say('ce_nombre');await say('ce_intro');/* 2.1: Carlos NO lee títulos: se adivina al oír la canción */
 const porG=g=>shuffle(D.CANTANDO.map((x,i)=>i).filter(i=>D.CANTANDO[i].g===g));const CE_PISTAS={ks:'¡Atención que viene dramón turco del bueno! Pañuelos preparados en la grada, ¿eh?',tv:'¡Sintonía mítica de la tele! Esta la tararea hasta tu vecino en la ducha.',lu:'¡Clásico con marcha para despertar al público! ¡A dar palmas!'};const fijos=[0,porG('tv')[0],porG('lu')[0]].filter(x=>x!=null);const resto=shuffle(D.CANTANDO.map((_,i)=>i).filter(i=>!fijos.includes(i)));
 const orden=Q.get('ceorden')?Q.get('ceorden').split(',').map(Number):[...fijos,...resto].slice(0,PAR.length*4);const POR=Math.ceil(orden.length/PAR.length);let par=PAR[0];let song=null;const para=()=>{if(song){try{song.pause();}catch(e){}song=null;}};
 for(let oi=0;oi<orden.length;oi++){const si=orden[oi];if(oi%POR===0){par=PAR[Math.floor(oi/POR)]||par;ponPar(par);ST.cePar=(ST.cePar||0)+1;ST.stage='cantando_pareja';await say(par.k);}ST.stage='cantando_juego';const s=D.CANTANDO[si];ST.cancion=s.t;if(oi===0&&CE_PISTAS[s.g]){publico('jaleo',{vol:.75});await sayLibre(CE_PISTAS[s.g]);}await say('ce_play');const t=reloj(15,layer,{x:'calc(50% - 7.5vh)',bottom:'2vh',bar:false,cls:'multi'});t.start();
  para();song=sfx(s.f,1);const eqT=setInterval(()=>eq.querySelectorAll('i').forEach(i=>i.style.height=(15+Math.random()*85)+'%'),120);
  const quien=await new Promise(res=>{let done=false;const f=w=>{if(done)return;done=true;clearTimeout(riv);res(w);};pp.onclick=()=>{react('puls');f('p');};const riv=setTimeout(()=>f('t'),(5000+Math.random()*6000)/SPEED);if(AUTO)setTimeout(()=>f(Math.random()<.6?'p':'t'),(4500+Math.random()*2500)/SPEED);t.ends.push(()=>f(null));});
  clearInterval(eqT);t.pause();para();sfxP('cantando','puls');t.el.style.transition='transform .4s,opacity .4s';t.el.style.transform='scale(.5)';t.el.style.opacity='0';
  const comprobar=async(ok,quienB)=>{await say('ce_tease'+Math.floor(Math.random()*3));await say('ce_comprueba');para();song=sfx(s.c||s.f,1);P3D&&P3D.cinta(s.t.toUpperCase(),'#ffffff','#7a1ad8');ST.stage2='comprobar';await W(4200/Math.min(2,SPEED));
   if(ok){(quienB==='p'?pp:pt).classList.add('verde');}await W(1800/Math.min(2,SPEED));para();ST.stage2='';};
  const resolver=async(w,reb)=>{if(w==='p'){pp.classList.add('lit');/* interruptor: lista de títulos al pulsar (por defecto) o respuesta libre hablada/escrita: opción ceLista=false o ?celista=0 */const CE_LISTA=Q.get('celista')==='1';/* Iker 19-11: sin lista; respuesta libre por voz o escrita (la lista solo queda para pruebas con ?celista=1) */let r;if(CE_LISTA){grid.classList.add('show');ST.autoOK=s.t;pills.forEach((p,i)=>p.onclick=()=>ST.pedir&&ST.pedir.fin({r:'opcion',v:D.CANTANDO[i].t,via:'toque'}));r=await pedir({opciones:D.CANTANDO.map(x=>x.t),pasar:false,ph:'Di o canta el título 🎤 (o tócalo)'});r={r:r.v===s.t?'ok':'mal',v:r.v};}else r=await pedir({ok:s.t,match:v=>ceAcierta(v,s),pasar:false,autoMic:true,ph:'¿Qué canción es? Dila 🎤 o escríbela'});ST.ceUltima={dicho:r.v,r:r.r,t:s.t};pp.classList.remove('lit');grid.classList.remove('show');
    const ok=r.r==='ok';await comprobar(ok,'p');if(ok){pulsOK(par.p);S.seg.t+=5;sfxP('cantando','ok');await say('ce_ok');pp.classList.remove('verde');return true;}sfxP('cantando','ko');await say('ce_ko');return false;}
   pt.classList.add('lit');await say(par.riv);pt.classList.remove('lit');const ok=Math.random()<(reb?.6:.75);await comprobar(ok,'t');pt.classList.remove('verde');if(ok){S.seg.p+=5;sfxP('cantando','ok',.5);return true;}sfxP('cantando','ko');return false;};
  if(quien){const ok=await resolver(quien,false);if(!ok)await resolver(quien==='p'?'t':'p',true);}
  para();pills.forEach(p=>p.onclick=null);t.stop();t.el.remove();P3D&&P3D.cinta('CANTANDO ESPERO');}
 P3D&&P3D.split(null);root.classList.remove('ce');clear();bg();await recuento('despues');}
async function conDos(){await cabecera('condos');ST.stage='condos';clear();bg('pur');tag('CON DOS PALABRAS · EN EL ATRIL');
 /* 2.5: Con dos palabras se juega en el atril de Carlos Sobera con nombres y frases originales llenas de humor (🆕 INVENTADO) */
 const CD_NOMS=[{k:'arian',n:'Lola Risas'},{k:'rodrigo',n:'Paco Chispas'},{k:'arian',n:'Nuria Salero'},{k:'rodrigo',n:'Dani Guasa'}];
 const cdPick=pick(CD_NOMS);const famoso=RNon()?NM(cdPick.k==='arian'?'Arianna':'Rodrigo'):cdPick.n;
 if(P3D){P3D.lugar('carlos','carlos');P3D.lugar(aspK(),'condos_p');P3D.lugar(cdPick.k,'condos_f');cam('atril_carlos',10);publico('jaleo',{vol:.8});}
 else layer.appendChild(persona2d(S.asp,{x:'50%',team:'t',carta:true,h:'30vh'}));
 const words=shuffle(D.CONDOS).slice(0,12);const list=H('div','r20-c2list');const tapa=w=>{const u=w.toUpperCase();return u[0]+u.slice(1).replace(/[^ ]/g,'·');};const pills=words.map((w,i)=>{const p=H('div','r20-pill',esc(tapa(w.w)));list.appendChild(p);return p;});layer.appendChild(list);
 const bar=H('div','r20-c2bar','CON DOS PALABRAS');layer.appendChild(bar);
 const cabFija=H('div','r20-c2cab','CON DOS PALABRAS');layer.appendChild(cabFija);/* 2.8: cabecera siempre visible durante toda la prueba Con dos palabras */const clue=H('div','r20-c2clue','');layer.appendChild(clue);
 const bA=H('div','r20-box a','<div class="k">APUESTA</div><div class="v" id="c2a">0</div>');const bC=H('div','r20-box c','<div class="k">CONSEGUIDO</div><div class="v" id="c2c">0</div>');layer.append(bA,bC);
 const t=reloj(90,layer,{x:'calc(27vw - 13.5vh)',bottom:'1.8vh',bar:false,cls:'yg tq'});ST.condosN=words.length;bar.classList.add('tq');
 await leerPanel(pills.map((p,i)=>[p,'cd_c'+i]),{intro:'cd_intro',cierre:null});
 clue.classList.add('tq');
 ST.stage='condos_apuesta';await sayLibre(`¡Venid conmigo al atril, ${famoso} y ${nomEq()}! Subasta de Con dos palabras: ¿cuántas os atrevéis a clavar sin poneros rojos?`);let ap=3,quien='p';const limRiv=4+Math.floor(Math.random()*4);$('#c2c').textContent='0';
 while(true){const v=await new Promise(res=>{const c=H('div','r20-card',`<h1>🤝 Subasta</h1><p style="font-size:3vh">Apuesta actual: <b style="font-family:T;font-size:5vh">${ap}</b> palabras (${quien==='p'?'vuestra':'del equipo morado'})</p>`);const bb=H('div','btns');
   const sube=H('button','r20-b gr','Subo a '+(ap+1));sube.disabled=ap>=11;sube.onclick=()=>{c.remove();res('sube');};const qh=H('button','r20-b bl',quien==='p'?'Nos la quedamos':'¡Que lo hagan!');qh.onclick=()=>{c.remove();res('para');};bb.append(sube,qh);c.appendChild(bb);layer.appendChild(c);$('#c2a').textContent=ap;if(AUTO)setTimeout(()=>{if(c.isConnected){c.remove();res(ap<6?'sube':'para');}},1000/SPEED);});
  if(v==='para'){if(quien==='t')await say('cd_quehagan');break;}
  ap++;quien='p';$('#c2a').textContent=ap;if(ap>=9)publico('corto',{vol:.7});if(ap<limRiv&&ap<11){ap++;quien='t';$('#c2a').textContent=ap;await say('cd_riv_sube');}else break;}
 if(AUTO&&Q.has('r20mio'))quien='p';
 $('#c2a').textContent=ap;let con=0;
 if(quien==='p'){ST.stage='condos_juego';await say('adentro');t.start();let r=null;
  for(let i=0;i<words.length&&t.rest>0&&con<ap;i++){const w=words[i];pills.forEach(p=>p.classList.remove('hl'));pills[i].classList.add('hl');bar.textContent=tapa(w.w);let pi=0;clue.innerHTML=`${esc(NM(famoso))}: <b>${esc(w.p[0].toUpperCase())}</b>`;
   const otra=H('button','r20-b','Otra pista');otra.onclick=()=>{pi=(pi+1)%w.p.length;clue.innerHTML=`${esc(NM(famoso))}: <b>${esc(w.p[pi].toUpperCase())}</b>`;};
   r=await pedir({ok:w.w,tiempo:t,extra:otra});pills[i].classList.remove('hl');pills[i].textContent=w.w.toUpperCase();bar.textContent=w.w.toUpperCase();
   if(r.r==='tiempo')break;
   if(r.r==='ok'){pulsOK(aspK());con++;$('#c2c').textContent=con;pills[i].classList.add('ok');bar.textContent=w.w.toUpperCase();sfxP('condos','ok');await W(350);}
   else if(r.r==='otro'){pills[i].classList.add('ko');/* 2.4: en la tele decir «otro» no resta segundos */sfxP('condos','ko',.7);t.pause();await say('cd_otro');t.start();}
   else{pills[i].classList.add('used');bar.textContent=w.w.toUpperCase();sfxP('condos','pasa');await W(250);}}
  t.stop();clue.innerHTML='';
  if(r&&r.r==='tiempo'){ST.stage='condos_tiempo';const rt=H('div','r20-tiempo','<b>¡TIEMPO!</b><span>Se acabó el tiempo</span>');layer.appendChild(rt);await say('cd_tiempo');rt.remove();S.seg.p+=3;/* 2.4: los 3 s se van al rival, sin restarlos al que jugaba */publico('oh');}
  else if(con>=ap){await pleno();publico('ovacion');S.seg.t+=5;await say('cd_ok');}else{S.seg.p+=3;await say('cd_ko');publico('oh');}}
 else{ST.stage='condos_rival';await say('cd_rivjuega');t.start();const okR=Math.random()<.5;for(let i=0;i<words.length&&con<(okR?ap:ap-1);i++){pills[i].classList.add('hl');bar.textContent=words[i].w.toUpperCase();await W(500);pills[i].classList.remove('hl');pills[i].textContent=words[i].w.toUpperCase();if(Math.random()<.75){con++;pills[i].classList.add('ok');$('#c2c').textContent=con;}else pills[i].classList.add('used');}
  t.stop();if(con>=ap){S.seg.p+=5;publico('ovacion');}else{S.seg.t+=3;await say('cd_ko');publico('oh');}}
 await condosRival({list,bar,clue,famoso,tP:t});
 if(P3D)P3D.reparto(aspK());
 clear();bg();await recuento('despues');}
/* 2.3: en la tele empieza el equipo turquesa (aspirante) con su panel; luego el morado (Fran) */
async function condosRival({list,bar,clue,tP}){const RW=D.CONDOS_RIV||[];if(RW.length<12)return false;ST.stage='condos_rival1';list.classList.add('fuera');
 const l2=H('div','r20-names p');const tapa=w=>{const u=w.toUpperCase();return u[0]+u.slice(1).replace(/[^ ]/g,'·');};const ws=shuffle(RW).slice(0,12);const pr=ws.map(w=>{const p=H('div','r20-pill',esc(tapa(w.w)));l2.appendChild(p);return p;});layer.appendChild(l2);
 if(P3D){P3D.lugar('fran','condos_p');P3D.lugar('lorena','condos_f');cam('condos',8);}await sayLibre('¡Turno ahora en mi atril para el equipo morado! A ver si superan el listón sin liarla, que el público no perdona.');publico('risa',{vol:.7});const ap=5+Math.floor(Math.random()*3);await say('cdr_ap'+ap);$('#c2a').textContent=ap;cam('atril_carlos',10);
 let salta=false;const sk=H('button','r20-b r20-saltar','Saltar ⏭');sk.onclick=()=>{salta=true;sk.remove();};layer.appendChild(sk);
 if(tP&&tP.el)tP.el.style.visibility='hidden';bar.classList.remove('tq');bar.classList.add('p');const t=reloj(90,layer,{x:'calc(27vw - 13.5vh)',bottom:'1.8vh',bar:false,cls:'yg'});clue.classList.remove('tq');clue.classList.add('p');await say('adentro');t.start();let con=0;
 for(let i=0;i<ws.length&&con<ap&&t.rest>0;i++){const w=ws[i];pr[i].classList.add('hl');bar.textContent=tapa(w.w);clue.innerHTML=`Pista: <b>${esc(w.p[0].toUpperCase())}</b>`;await W(salta?60:2800+Math.random()*1400);
  if(!salta&&Math.random()<.35){clue.innerHTML=`Pista: <b>${esc(w.p[1].toUpperCase())}</b>`;await W(2400);}pr[i].classList.remove('hl');pr[i].textContent=w.w.toUpperCase();bar.textContent=w.w.toUpperCase();
  if(Math.random()<.72){con++;pr[i].classList.add('ok');$('#c2c').textContent=con;pulsOK('fran');if(!salta)sfxP('condos','ok');await W(salta?40:350);}else{pr[i].classList.add('used');if(!salta)sfxP('condos','pasa');await W(salta?40:250);}}
 t.stop();sk.remove();clue.innerHTML='';if(con>=ap){S.seg.p+=5;await pleno();publico('ovacion');await say('cdr_ok');}else{S.seg.t+=3;await say('cdr_ko');publico('oh');}ST.cdRival={ap,con};
 await W(500);t.el&&t.el.remove();l2.remove();list.classList.remove('fuera');bar.classList.remove('p');bar.classList.add('tq');clue.classList.remove('p');clue.classList.add('tq');if(tP&&tP.el)tP.el.style.visibility='';bar.textContent='CON DOS PALABRAS';$('#c2a').textContent='0';return true;}
/* 2.4: en Palabras ocultas vale la forma exacta: sin tildes/mayúsculas, pero singular ≠ plural */
function poExacta(v,w){const a=norm(v),b=norm(w);if(!a)return false;if(a===b)return true;const sing=x=>x.replace(/(ES|S)$/,'');if(sing(a)===sing(b))return false;return b.length>=7&&lev(a,b)<=1&&a.slice(-1)===b.slice(-1);}
// Palabras ocultas: varios paneles 4×4 seguidos durante todo el tiempo de la prueba (90 s), sílabas a la derecha, definiciones con doble sentido
async function ocultas(){await cabecera('ocultas');ST.stage='ocultas';clear();bg();tag('PALABRAS OCULTAS');
 if(P3D)cam('cu:carlos',6);else layer.appendChild(persona2d(S.asp,{x:'26%',team:'t'}));await say('po_intro');cam('cu:'+aspK(),12);ST.paneles=0;
 const bar=H('div','r20-def r20-ocbar','');layer.appendChild(bar);const t=reloj(90,layer,{x:'calc(20vw - 13.5vh)',bottom:'1.8vh',bar:false,cls:'rojo'});
 const build=H('div','r20-build r20-ocbuild','');layer.appendChild(build);
 const orden=shuffle(D.OCULTAS.map((_,i)=>i));let primero=true;
 for(const pi of orden){if(t.rest<=0)break;const P=D.OCULTAS[pi];ST.paneles++;ST.stage='ocultas_panel'+ST.paneles;
  layer.querySelectorAll('.r20-grid,.pn').forEach(e=>e.remove());
  // 2.3 · cada equipo juega su panel: primero morado (Fran), luego turquesa (aspirante); fichas, barra y bola cambian de color
  const eqFran=ST.paneles%2===1;layer.classList.toggle('octeam-t',!eqFran);t.el.classList.toggle('verde',!eqFran);t.el.classList.toggle('rojo',eqFran);
  const pn=H('div','pn',`PANEL ${ST.paneles}`);pn.style.cssText='position:absolute;left:3vh;top:5.5vh;font-size:2vh;font-family:T;opacity:.85';layer.appendChild(pn);
  const grid=H('div','r20-grid r20-ocgrid');const tiles=P.sil.map(s=>{const e=H('div','s',esc(s));grid.appendChild(e);return e;});layer.appendChild(grid);
  bar.textContent='LANZAMOS LA SOPA DE SÍLABAS';t.pause();
  if(eqFran){layer.appendChild(grid);pn.textContent=`PANEL ${ST.paneles} · EQUIPO DE FRAN`;const rt=reloj(60,layer,{x:'calc(20vw - 13.5vh)',bottom:'1.8vh',bar:false,cls:'rojo'});t.el.style.visibility='hidden';cam('cu:fran',10);await say('po_sig');rt.start();
   for(const [w,d] of P.pal){if(rt.rest<=0)break;bar.textContent=d.toUpperCase();ST.pistaLeida=false;/* pista solo en pantalla */build.textContent='';await W(2600/Math.min(2,SPEED));stopVoz();
    if(Math.random()<.8){let rest=norm(w);const used=new Set();while(rest){const k=tiles.findIndex((e,i)=>!used.has(i)&&!e.classList.contains('used')&&rest.startsWith(norm(e.textContent)));if(k<0)break;used.add(k);rest=rest.slice(norm(tiles[k].textContent).length);}used.forEach(k=>{tiles[k].classList.add('used','hit');setTimeout(()=>tiles[k].classList.remove('hit'),1000);});document.querySelectorAll('#r20 .r20-ocbar').forEach(b=>{b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),1000);});build.textContent=w;pulsOK('fran');S.seg.p+=1;sfxP('ocultas','ok');await W(900/Math.min(2,SPEED));}else{sfxP('ocultas','ko',.5);await W(700/Math.min(2,SPEED));}}
   rt.stop();rt.el.remove();t.el.style.visibility='';layer.classList.remove('octeam-t');cam('cu:'+aspK(),10);continue;}
  await leerPanel(tiles.map((e,i)=>[e,'sy_'+P.sil[i]]),{intro:primero?'po_p0':'po_sig',cierre:primero?'adentro':null});primero=false;t.start();
  const cola=P.pal.map((x,i)=>i);
  while(cola.length&&t.rest>0){const wi=cola.shift();const [w,d]=P.pal[wi];bar.textContent=d.toUpperCase();ST.pistaLeida=false;/* pista solo en pantalla */build.textContent='';
   tiles.forEach(e=>e.onclick=()=>{if(e.classList.contains('used'))return;e.classList.toggle('sel');const sel=tiles.filter(x=>x.classList.contains('sel'));build.textContent=sel.map(x=>x.textContent).join('');if(parecido(build.textContent,w)&&norm(build.textContent)===norm(w))ST.pedir&&ST.pedir.fin({r:'ok',v:build.textContent,via:'toque'});});
   const r=await pedir({ok:w,match:v=>poExacta(v,w),tiempo:t,ph:'Toca sílabas, escribe o dilo 🎤'});stopVoz();tiles.forEach(e=>e.classList.remove('sel'));/* 2.4: cuenta la forma exacta (singular/plural) */
   if(r.r==='tiempo')break;
   if(r.r==='ok'){let rest=norm(w);const used=new Set();while(rest){const k=tiles.findIndex((e,i)=>!used.has(i)&&!e.classList.contains('used')&&rest.startsWith(norm(e.textContent)));if(k<0)break;used.add(k);rest=rest.slice(norm(tiles[k].textContent).length);}used.forEach(k=>{tiles[k].classList.add('used','hit');setTimeout(()=>tiles[k].classList.remove('hit'),1000);});document.querySelectorAll('#r20 .r20-ocbar').forEach(b=>{b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),1000);});
    build.textContent=w;pulsOK(aspK());S.seg.t+=1;sfxP('ocultas','ok');await say('po_ok');}
   else if(r.r==='pasa'){cola.push(wi);if(cola.length===1&&P.pal.length>1)break;}else{sfxP('ocultas','ko',.6);t.pause();await say('po_ko');t.start();}}
  tiles.forEach(e=>e.onclick=null);if(!cola.length&&t.rest>0){t.pause();await pleno();t.start();}}
 t.stop();/* 2.4: fuera los segundos aleatorios (5–11) que se sumaban al final al equipo de Fran */clear();bg();await recuento('despues');}
// ================= 4 · LA RUEDA =================
let R3=null;
const LET='ABCDEFGHIJLMNÑOPQRSTUVXYZ'.split('');
// 2.0 · el rosco es GRAFISMO (como en la tele): bolas repartidas en un aro grande alrededor de cabeza y hombros del concursante,
// en el plano corto del plató 3D. Nada de aro físico en el plató. «Subimos tu rueda»: las bolas suben desde abajo en espiral y se colocan.
function rueda3d(){if(R3)return R3;const cv=H('div','r20-rosco');const N=LET.length;
 const balls=LET.map((l,i)=>{const b=H('div','b',`<span>${l}</span>`);b.style.setProperty('--i',i);cv.appendChild(b);return b;});
 // aro: arriba por encima de la cabeza, abajo a la altura del pecho (centro 47 %, radio 41vh)
 const pos=i=>{const a=-Math.PI/2+i/N*Math.PI*2;return [Math.cos(a)*41,Math.sin(a)*41];};
 const st={run:false,anim:0,animando:false,cur:-1};
 const coloca=(k)=>{balls.forEach((b,i)=>{const [x,y]=pos(i);const e=Math.min(1,Math.max(0,k*1.4-i/N*.4));const ee=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;
   const a0=i/N*Math.PI*2+(1-ee)*5;const sx=Math.cos(a0)*30*(1-ee),sy=58*(1-ee);b.style.transform=`translate(calc(${x*ee+sx}vh - 50%),calc(${y*ee+sy}vh - 50%)) scale(${.4+.6*ee})`;b.style.opacity=Math.min(1,e*3);});};
 coloca(1);
 const setEst=(i,est)=>{const b=balls[i];if(!b)return;if(est==='cur'){balls.forEach(x=>x.classList.remove('cur'));b.classList.add('cur');st.cur=i;return;}b.classList.remove('ok','ko','cur','pas');if(est)b.classList.add(est);};
 R3={cv,setEst,st,start(){st.run=true;},stop(){st.run=false;},
  subir(){ST.stage2='subiendo';const T=3.2/Math.min(2,SPEED);const t0=performance.now();return new Promise(res=>{const f=()=>{const k=Math.min(1,(performance.now()-t0)/1000/T);coloca(k);if(k<1)requestAnimationFrame(f);else{ST.stage2='';res();}};requestAnimationFrame(f);});},
  reset(){balls.forEach(b=>b.classList.remove('ok','ko','cur','pas'));coloca(0);}};return R3;}
function planoGeneral(st,t){if(P3D){cam('lateral',6);P3D.lateral(0,aspK());P3D.lateral(1,'fran');return H('div','r20-wide p3dw');}const w=H('div','r20-wide');const scr=(nm,s,cls)=>{const m=H('div','');m.style.cssText=`position:absolute;top:8vh;width:22vh;height:46vh;border:.6vh solid ${cls==='p'?'#b67bff':'#3ff0e0'};border-radius:1.4vh;background:radial-gradient(circle,#4a7aff,#10208a);overflow:hidden`;m.appendChild(persona2d(nm,{x:'50%',team:cls,h:'30vh'}));const mm=mini(s.it);mm.style.cssText='position:absolute;left:50%;top:62%;transform:scale(.5)';m.appendChild(mm);return m;};
 const a=scr(S.asp,st.p,'t');a.style.left='calc(50% - 30vh)';const b=scr('Fran',st.t,'p');b.style.left='calc(50% + 8vh)';
 w.innerHTML=`<svg viewBox="0 0 400 140" style="position:absolute;left:0;right:0;bottom:0;width:100%;height:42%"><polygon points="110,20 290,20 390,70 390,140 10,140 10,70" fill="#1a3ac8" stroke="#9fd8ff" stroke-width="2"/><polygon points="150,40 250,40 310,75 90,75" fill="none" stroke="#ff2ad455" stroke-width="2"/><rect x="160" y="34" width="22" height="18" rx="4" fill="#8a3ef0"/><rect x="218" y="34" width="22" height="18" rx="4" fill="#14c8c0"/></svg>`;
 [['3vh','left'],['3vh','right']].forEach(([v,side])=>{const l=H('div','',`<div style="font-family:T;font-size:3.4vh">${boteFmt()}</div><div style="font-size:1.6vh">BOTE</div>`);l.style.cssText=`position:absolute;${side}:${v};top:14vh;width:16vh;height:30vh;border-radius:1vh;background:linear-gradient(#2a1a9a,#0a0a50);border:.4vh solid #ff2ad4;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center`;w.appendChild(l);});
 w.append(a,b);return w;}
function mini(items,R=17){const w=H('div','mini');items.forEach((x,i)=>{const a=-Math.PI/2+i/25*Math.PI*2;const e=H('i',x.est==='ok'||x.est==='ko'||x.est==='cur'||x.est==='pasa'?x.est:'',x.l);e.style.left=(Math.cos(a)*R*1.05)+'vh';e.style.top=(Math.sin(a)*R)+'vh';w.appendChild(e);});return w;}
// 2.0 pre2 · ENTRADA A LA RUEDA en el orden REAL (vídeo de Iker rueda_faltan_cosas.mp4):
// 1 recuento con las pastillas · 2 Carlos presenta ante el logo · 3 cabecera · 4 plano general · 5 Carlos ante la pantalla de arcos morados con el rótulo de casting · 6 LA PUERTA · 7 cada finalista en su atril
function rotuloCasting(){const r=H('div','r20-casting',`<div class="tab">¿QUIERES VENIR A JUGAR A RUEDA LA LETRA?</div><div class="bar"><span class="l1">LLAMA O MÁNDANOS UN WHATSAPP AL:</span><span class="tel">682 579 409</span><span class="l2">O ESCANEA ESTE QR:</span><i class="qr"></i></div>`);
 const q=r.querySelector('.qr');const c=document.createElement('canvas');c.width=c.height=29;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,29,29);g.fillStyle='#000';let sd=1711;const rn=()=>((sd=sd*16807%2147483647)/2147483647);
 for(let y=0;y<25;y++)for(let x=0;x<25;x++)if(rn()<.5)g.fillRect(x+2,y+2,1,1);[[2,2],[20,2],[2,20]].forEach(([x,y])=>{g.fillStyle='#000';g.fillRect(x,y,7,7);g.fillStyle='#fff';g.fillRect(x+1,y+1,5,5);g.fillStyle='#000';g.fillRect(x+2,y+2,3,3);});
 q.appendChild(c);return r;}
async function puertaNueva(){/* 2.0 pre2: la puerta recreada de los fotogramas reales (js/puerta20.js) con el audio real de la puerta */
 let mod;try{mod=await import('./puerta20.js');}catch(e){return puertaVieja();}
 document.body.classList.add('r20cine');const cv=H('canvas','r20-puerta');layer.appendChild(cv);const P=mod.crearPuerta20(cv,(opt().calidad||'baja'));const a=new Audio('vid/puerta.mp3');try{a.volume=Math.min(1,(opt().volSfx??1));a.play().catch(()=>{});}catch(e){}
 const t0=performance.now();let last=t0;await new Promise(res=>{const f=now=>{if(tok!==RUN||(now-t0)/1000*Math.min(2,SPEED)>=P.dur){res();return;}P.update(Math.min(.05,(now-last)/1000)*Math.min(2,SPEED));last=now;requestAnimationFrame(f);};requestAnimationFrame(f);});
 P.dispose();cv.remove();try{const v0=a.volume;let k=0;const iv=setInterval(()=>{k++;a.volume=Math.max(0,v0*(1-k/10));if(k>=10){clearInterval(iv);a.pause();}},80);}catch(e){}document.body.classList.remove('r20cine');}
async function puertaVieja(){const g=G();if(!g||!g.clip){await W(300);return;}root.classList.remove('on');document.body.classList.remove('r20on');window.__P35PAUSE=false;try{g.nuevo();await g.clip('puerta');}catch(e){console.warn('puerta',e);}window.__P35PAUSE=true;try{g.clearUI();}catch(e){}root.classList.add('on');document.body.classList.add('r20on');vivo();}
async function entradaRueda(){document.body.classList.add('r20cine');try{return await entradaRueda_();}finally{document.body.classList.remove('r20cine');}}
async function entradaRueda_(){
 ST.stage='rueda_presenta';clear();bg();if(P3D){P3D.led('logo');P3D.luces&&P3D.luces('show',1);}cam('mp:carlos',6);await say('ru_pres');vivo();
 await cabecera('rueda');
 /* 2.1 (programa real del 18-11, 36:24–36:48): tras la cabecera de La Rueda, Carlos despide a los famosos con un aplauso, y luego la puerta */
 ST.stage='rueda_famosos';clear();bg();if(P3D)cam('mp:carlos',5);const pf=say('ru_famosos');if(!P3D)publico('ovacion',{dur:10});await W(2600);if(P3D){publico('ovacion',{dur:10});for(const k of['arian','rodrigo','lorena','alejandro']){cam('mp:'+k,3);await W(1100);}cam('publico',4);}await pf;await W(700);vivo();
 ST.stage='rueda_casting';clear();bg('pur');if(P3D)P3D.led('anillos');cam('mp:carlos',8);layer.appendChild(rotuloCasting());await say('ru_cast');await W(600);
 if(P3D)cam('dos:'+aspK()+',fran',6);await W(1600);layer.querySelector('.r20-casting')?.remove();
 ST.stage='rueda_puerta';await say('ru_puerta');await puertaNueva();
 ST.stage='rueda_focos';clear();document.body.classList.add('r20cine');if(P3D){P3D.lugar(aspK(),'final0');P3D.lugar('fran','final1');P3D.led('larueda',{bote:boteFmt()});P3D.luces&&P3D.luces('show',1.4);try{P3D.puls&&P3D.puls();}catch(e){}}cam('final',3);sfx('r20s/ru_focos',1);/* 2.0 pre2: golpe musical real (85,3 s del vídeo de Iker): se encienden los focos sobre los finalistas con el logo LA RUEDA */{const fl=H('div','r20-focos','<i></i><i></i>');layer.appendChild(fl);await W(2600/Math.min(2,SPEED));fl.remove();}document.body.classList.remove('r20cine');
 ST.stage='rueda_finalistas';if(P3D)P3D.led('ola');
 const fondo=(c)=>{const f=H('div','r20-finbg '+c,'<b>A</b><b>M</b><b>S</b><b>G</b>');layer.appendChild(f);return f;};
 let f=fondo('mo');cam('mp:fran',5);rotulo('FRAN','Finalista',{team:'p'});await say('ru_finB');f.remove();
 f=fondo('tq');cam('mp:'+aspK(),5);rotulo((S.aspNombre||'Diego').toUpperCase(),'Finalista',{team:'t'});await say('ru_finA');f.remove();layer.querySelector('.r20-rot')?.remove();
 if(P3D)P3D.led('larueda',{bote:boteFmt()});cam('final',6);await W(1500);}
async function rueda(){if(ST.ultimoRec!=='despues')await recuento('antes');
 // bote antes de la final: rótulo gigante, aplausos y música épica
 await entradaRueda();
 ST.stage='bote_final';clear();bg();await bote('bote_final');ST.stage='bote_fran';clear();bg('pur');await bote('bote_r1',{low:true});
 ST.stage='charla';clear();bg('pur');tag('ANTES DE LA RUEDA');if(P3D){P3D.lugar(aspK(),'final0');P3D.lugar('fran','final1');cam('dos:'+aspK()+',fran',10);}else layer.append(persona2d('Fran',{x:'30%',team:'p',ropa:'#e8dcd0'}),persona2d(S.asp,{x:'70%',team:'t'}));
 for(let i=0;i<Math.min({poco:0,normal:2,mucho:4}[opt().comentarios||'normal']??2,D.BANTER);i++)await say('bt'+i,{who:D.L['bt'+i][1]==='D'?S.asp:null});
 clear();bg();tag('LA RUEDA');if(P3D)P3D.led('larueda',{bote:boteFmt()});cam('final',8);await say('ru_intro');
 const pS=85+S.seg.t,tS=85+S.seg.p;
 ST.stage='sobre';const so=H('div','r20-card',`<h1>✉️ Elige sobre</h1><p style="font-size:2.8vh">${S.seg.t>=S.seg.p?'Tienes más segundos: eliges tú.':'Fran tiene más segundos, pero te deja elegir por cortesía. Qué caballero.'}</p><div class="r20-sobres"><button class="r20-sobre" id="sob1">1</button><button class="r20-sobre" id="sob2">2</button></div>`);layer.appendChild(so);
 await say('ru_sobre');const sob=await new Promise(res=>{$('#sob1').onclick=()=>{react('sobre');res(1);};$('#sob2').onclick=()=>{react('sobre');res(2);};if(AUTO)setTimeout(()=>{$('#sob2')?.classList.add('hl');setTimeout(()=>res(2),900/SPEED);},1000/SPEED);});
 await say(sob===1?'ru_sobre1':'ru_sobre2');so.remove();
 const POOL=D.ROSCO;/* 2.6: La Rueda usa definiciones de diccionario *//* 2.1: por defecto, La Rueda de tele y concursos */const by=l=>POOL.filter(x=>x.l===l);const mk=o=>LET.map(l=>{const c=by(l);return {l,q:c[(o+(sob-1))%c.length],est:null};});const mio=mk(0),suyo=mk(1);
 // «¡Subimos tu rueda!»: el anillo A-Z de letras luminosas sube y envuelve al concursante en primer plano
 ST.stage='subimos';clear();P3D&&P3D.led('ola');cam('rueda:'+aspK(),30);const R=rueda3d();R.reset();layer.appendChild(R.cv);R.start();
 publico('medio',{dur:5});const sb=H('div','r20-tag','¡SUBIMOS TU RUEDA!');sb.style.top='4vh';sb.style.fontSize='5.5vh';layer.appendChild(sb);tension(6.5/SPEED);bedOn('rueda_intro',.3);
 const up=R.subir();await say('ru_subimos');await up;vivo();sb.remove();
 // recuento animado justo después: el contador circular suma en directo los segundos de las pruebas + los 85 del programa
 ST.stage='suma';const acb=H('div','r20-ac t',`<div class="bx"><span id="acn">0</span><small style="font-size:1.8vh;display:block;font-family:F">aciertos</small></div>`);layer.appendChild(acb);const t=reloj(0,acb,{bar:false,cls:'sphere'});t.el.style.position='relative';t.el.style.left='0';t.el.style.bottom='0';
 const lbl=H('div','r20-seglbl',`<b id="acl">0 aciertos</b> · <b id="sgl">0 segundos</b>`);layer.appendChild(lbl);
 const sm=H('div','r20-sum',`${S.seg.t} + 85`);layer.appendChild(sm);await say('ru_suma');
 for(let i=0;i<=24;i++){const v=Math.round(S.seg.t*Math.min(1,i/10)+85*Math.max(0,(i-10)/14));t.set(v,pS);$('#sgl').textContent=v+' segundos';sm.textContent=i<=10?`${Math.round(S.seg.t*i/10)}`:`${S.seg.t} + ${Math.round(85*(i-10)/14)} = ${v}`;await sleep(70);}
 t.set(pS,pS);sm.textContent=`${S.seg.t} + 85 = ${pS}`;$('#sgl').textContent=pS+' segundos';sfx('acierto_rueda',.6);await sayN(num(S.seg.t),'mas85',num(pS),'igual');await W(500);sm.remove();
 // la rueda en juego: contadores en vivo y barra de tiempo
 ST.stage='rueda_juego';bedOn('bed_rueda',.16);ruRacha=0;if(P3D&&P3D.publico)P3D.publico('tension',{dur:1e9});layer.appendChild(H('div','r20-botepill',`<small>BOTE</small><b>${boteFmt()}</b>`));
 const live=H('div','r20-live',`<div class="a">Aciertos <b id="lva">0</b></div><div class="f">Fallos <b id="lvf">0</b></div><div class="pe">Pendientes <b id="lvp">25</b></div><div class="ti">Tiempo <b id="lvt">${pS}</b></div>`);layer.appendChild(live);
 const tbar=H('div','r20-bar','<i style="width:100%"></i>');tbar.style.cssText+='left:3vh;right:24vh;top:5.2vh';tbar.style.display='none';layer.appendChild(tbar);
 const st={p:{it:mio,ac:0,fa:0,ptr:0,done:false},t:{it:suyo,rest:tS,tot:tS,ac:0,fa:0,ptr:0,done:false}};
 const flash=id=>{const e=$('#'+id).parentElement;e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash');};
 const updLive=()=>{const s=st.p;$('#lva').textContent=s.ac;$('#lvf').textContent=s.fa;$('#lvp').textContent=s.it.filter(x=>x.est!=='ok'&&x.est!=='ko').length;$('#acn').textContent=s.ac;$('#acl').textContent=s.ac+' aciertos';};
 let tenAviso=false;const lvI=setInterval(()=>{try{if(!tenAviso&&t.rest<=10&&t.rest>0&&ST.stage==='rueda_juego'){tenAviso=true;publico('tension',{dur:10});}const v=Math.ceil(t.rest);$('#lvt').textContent=v;$('#sgl').textContent=v+' segundos';const k=t.rest/t.tot;tbar.firstChild.style.width=k*100+'%';tbar.classList.toggle('half',k<=.5&&k>0);tbar.classList.toggle('end',k<=0);}catch(e){}},200);
 // Carlos presenta la rueda letra a letra antes de empezar
 {ST.stage='plano_general';const pg=planoGeneral(st,t);layer.appendChild(pg);await say('ru_empiezo');pg.remove();cam('rueda:'+aspK(),30);ST.stage='rueda_juego';}
 await say('ru_panel');for(let i=0;i<LET.length;i++){R.setEst(i,'cur');ST.resaltado=LET[i];ST.stage2='lectura';await W(120);R.setEst(i,null);}ST.stage2='';await say('ru_empieza');
 let respondidas=0,vuelta=0;
 let primeraVueltaHecha=false;const vistosVuelta={p:new Set(),t:new Set()};
 const marcaVuelta=(lado,i)=>{vistosVuelta[lado].add(i);};
 const recuentoPrimeraVuelta=async()=>{if(primeraVueltaHecha)return;if(vistosVuelta.p.size<25||vistosVuelta.t.size<25)return;primeraVueltaHecha=true;ST.recuentoPrimeraVuelta=(ST.recuentoPrimeraVuelta||0)+1;await situacion();};
 // DUELO a pantalla partida: las dos ruedas (verde/rojo), aciertos y segundos en vivo + «Situación: aciertos X frente a Y»
 const duelo=()=>{const sp=H('div','r20-split',`<div class="h tq"><div class="nm">${esc(S.asp.toUpperCase())}</div></div><div class="h p"><div class="nm">FRAN</div></div><div class="r20-situ"></div>`);
  const hs=sp.querySelectorAll('.h');if(P3D){P3D.split(aspK(),'fran');sp.classList.add('p3d');}else{hs[0].appendChild(persona2d(S.asp,{x:'50%',team:'t',h:'34vh'}));hs[1].appendChild(persona2d('Fran',{x:'50%',team:'p',ropa:'#e8dcd0',h:'34vh'}));}const rk={};[['p',hs[0]],['t',hs[1]]].forEach(([k,h])=>{const hb=H('div','hb',`<div class="bx">0</div>`);h.appendChild(hb);rk[k]=reloj(k==='p'?t.tot:st.t.tot,hb,{bar:false});rk[k].el.style.position='relative';rk[k].el.style.left='0';rk[k].el.style.bottom='0';});
  const draw=()=>{[['p',hs[0]],['t',hs[1]]].forEach(([k,h])=>{const s=st[k];h.querySelector('.mini')?.remove();h.appendChild(mini(s.it));h.querySelector('.hb .bx').textContent=s.ac;rk[k].set(Math.max(0,k==='p'?t.rest:s.rest));});sp.querySelector('.r20-situ').innerHTML=`SITUACIÓN: ACIERTOS <b>${st.p.ac}</b> FRENTE A <b>${st.t.ac}</b>`;};draw();layer.appendChild(sp);layer.classList.add('r20-duelo');return {sp,draw,quita(){rk.p.stop();rk.t.stop();sp.remove();layer.classList.remove('r20-duelo');P3D&&P3D.split(null);}};};
 const situacion=async()=>{/* v2.9 rival: recuento comparativo (pantalla partida) solo PUNTUAL y breve, ~3,5 s */const prev=ST.stage;ST.splits=(ST.splits||0)+1;ST.stage='split';const d=duelo();say('ru_split',{wait:false});await W(3500);stopVoz();d.quita();ST.stage=prev;};
 const siguiente=s=>{for(let k=0;k<25;k++){const i=(s.ptr+k)%25;if(s.it[i].est!=='ok'&&s.it[i].est!=='ko'){s.ptr=i;return i;}}return -1;};
 const turnoJugador=async()=>{cam('rueda:'+aspK(),30);t.start();while(t.rest>0){const i=siguiente(st.p);if(i<0){st.p.done=true;break;}marcaVuelta('p',i);const x=st.p.it[i];R.setEst(i,'cur');
   const def=H('div','r20-def r20-pill cy',esc(x.q.d.toUpperCase()));def.style.left='19vh';def.style.right='22vh';def.style.bottom='3vh';layer.appendChild(def);say(x.q.k,{wait:false});
   let r;while(true){const rb=H('button','r20-b r20-recbtn','🗣️ ¿Te podría pedir un recuento?');rb.onclick=()=>{ST.pedir&&ST.pedir.fin({r:'recuento'});};
     r=await pedir({ok:x.q.a,tiempo:t,extra:rb});
     if(r.r!=='recuento')break;
     /* 2.4: recuento a petición, como en el Programa 33 (46:39) */t.pause();ST.recPeticion=(ST.recPeticion||0)+1;const prevS=ST.stage;ST.stage='rueda_recuento';cam('mp:carlos',5);
     const ult=st.t.rest<=0||st.t.done?NM('Fran'):nomEq();
     await sayLibre(`¿Un recuento? Claro. Empiezo por ${ult}, que ha sido el último en acabar.`);
     await sayLibre(`${nomEq()}: ${st.p.ac} acierto${st.p.ac===1?'':'s'}, ${Math.max(0,Math.ceil(t.rest))} segundos y ${st.p.fa} fallo${st.p.fa===1?'':'s'}. ${NM('Fran')}: ${st.t.ac} acierto${st.t.ac===1?'':'s'}, ${Math.max(0,Math.ceil(st.t.rest))} segundos y ${st.t.fa} fallo${st.t.fa===1?'':'s'}.`);
     publico('corto');ST.stage=prevS;cam('rueda:'+aspK(),30);t.start();}
    stopVoz();def.remove();respondidas++;
   if(r.r==='tiempo'){R.setEst(i,null);break;}
   if(r.r==='ok'){x.est='ok';st.p.ac++;R.setEst(i,'ok');sfxP('rueda','ok');flash('lva');updLive();st.p.ptr=i+1;say('ok'+Math.floor(Math.random()*D.NHIT),{wait:false});await W(350);continue;}
   if(r.r==='pasa'||r.r==='otro'){x.est='pasa';R.setEst(i,'pas');sfxP('rueda','pasa');st.p.ptr=i+1;updLive();t.pause();await say('pa'+Math.floor(Math.random()*D.NPASA));return;}
   x.est='ko';st.p.fa++;R.setEst(i,'ko');sfxP('rueda','ko');flash('lvf');updLive();st.p.ptr=i+1;t.pause();
   const ex=H('div','r20-card r20-explica',`<h1 style="font-size:4vh">❌ Era <span style="color:#5aff8a">${esc(x.q.a)}</span></h1><p style="font-size:2.6vh">${esc(x.q.n?D.L[x.q.n][0]:D.L['ko0']?'':'')}</p>`);layer.appendChild(ex);const prev=ST.stage;ST.stage='explica';
   const kk=x.q.n||('ko'+Math.floor(Math.random()*D.NFAIL));ex.querySelector('p').textContent=D.L[kk][0];await say(kk);ex.remove();ST.stage=prev;return;}
  t.pause();};
 // v2.9 rival: el turno de Fran se ve como en la tele: SU rosco grande rodeándole, sus letras iluminándose en directo, su reloj bajando en tiempo real y sus aciertos. La pantalla partida solo sale un momento (~3,5 s) al cambiar de turno.
 const pintaRosco=it=>{it.forEach((x,i)=>R.setEst(i,x.est==='pasa'?'pas':(x.est==='cur'?null:(x.est||null))));const c=it.findIndex(x=>x.est==='cur');if(c>=0)R.setEst(c,'cur');else R.cv.querySelectorAll('.b.cur').forEach(b=>b.classList.remove('cur'));};
 const recuentoTurno=async voz=>{const prev=ST.stage;ST.splits=(ST.splits||0)+1;ST.recuentoTurno=(ST.recuentoTurno||0)+1;ST.stage='split_turno';const d=duelo();if(voz)say(voz,{wait:false});await W(3500);stopVoz();d.quita();try{subEl.style.display='none';}catch(e){}ST.stage=prev;};
 const turnoFran=async()=>{ST.stage='cambio_rival';t.pause();
  await recuentoTurno('ru_turno_riv');
  ST.stage='rival_juego';cam('rueda:fran',30);
  const pRest=t.rest,pTot=t.tot;acb.classList.remove('t');acb.classList.add('p');
  const hudRival=()=>{$('#acn').textContent=st.t.ac;t.set(Math.max(0,st.t.rest),st.t.tot);};
  pintaRosco(st.t.it);hudRival();
  let ult=performance.now();const rivI=setInterval(()=>{const now=performance.now(),dt=(now-ult)/1000*SPEED;ult=now;if(st.t.rest>0)st.t.rest=Math.max(0,st.t.rest-dt);hudRival();},100);
  try{while(st.t.rest>0){const i=siguiente(st.t);if(i<0){st.t.done=true;break;}marcaVuelta('t',i);const x=st.t.it[i];x.est='cur';pintaRosco(st.t.it);
   const t0=performance.now(),dur=(2600+Math.random()*1400);while(st.t.rest>0&&(performance.now()-t0)*SPEED<dur)await W(100);
   if(st.t.rest<=0){x.est=null;pintaRosco(st.t.it);break;}
   const r=Math.random();if(r<.78){x.est='ok';st.t.ac++;st.t.ptr=i+1;sfxP('rueda','ok',.35);pintaRosco(st.t.it);hudRival();await W(450);}
   else if(r<.9){x.est='pasa';st.t.ptr=i+1;sfxP('rueda','pasa',.4);pintaRosco(st.t.it);await W(500);break;}
   else{x.est='ko';st.t.fa++;st.t.ptr=i+1;sfxP('rueda','ko',.4);pintaRosco(st.t.it);await W(500);break;}}
  }finally{clearInterval(rivI);}
  st.t.rest=Math.max(0,st.t.rest);
  t.set(pRest,pTot);acb.classList.remove('p');acb.classList.add('t');pintaRosco(st.p.it);updLive();
  const sigueTu=st.p.it.some(x=>x.est!=='ok'&&x.est!=='ko')&&pRest>0&&st.p.ac!==25&&st.t.ac!==25;
  if(sigueTu){ST.stage='cambio_jugador';await recuentoTurno('ru_turno_tu');}
  cam('rueda:'+aspK(),30);ST.stage='rueda_juego';};
 for(;vuelta<40;vuelta++){const pv=t.rest>0&&!st.p.done&&st.p.it.some(x=>x.est!=='ok'&&x.est!=='ko');const tv=st.t.rest>0&&!st.t.done&&st.t.it.some(x=>x.est!=='ok'&&x.est!=='ko');if(!pv&&!tv)break;
  if(vuelta>0)await say('nv'+(vuelta%6)); // Carlos narra cada vuelta con tensión y humor
  if(pv)await turnoJugador();if(st.p.ac===25)break;if(tv)await turnoFran();if(st.p.ac!==25&&st.t.ac!==25)await recuentoPrimeraVuelta();}
 clearInterval(lvI);t.stop();bedOff();if(P3D&&P3D.publico)P3D.publico('ambiente');
 ST.stage='final';publico('tension',{dur:5});await situacion();ST.stage='final';const fin=H('div','r20-card',`<h1>🥁 Recuento final</h1><div style="display:flex;gap:5vh;justify-content:center;font-size:3vh"><div>${esc(S.asp.toUpperCase())}<div id="fa" style="font-family:T;font-size:10vh;color:#c8a8ff">0</div><small>${st.p.fa} fallos</small></div><div>FRAN<div id="ft" style="font-family:T;font-size:10vh;color:#7ff0ff">0</div><small>${st.t.fa} fallos</small></div></div>`);layer.appendChild(fin);
 const s1=say('ru_final');tension(3/SPEED);for(let i=0;i<=25;i++){$('#fa').textContent=Math.min(i,st.p.ac);$('#ft').textContent=Math.min(i,st.t.ac);await sleep(110);}await s1;
 const empate=st.p.ac===st.t.ac&&st.p.fa===st.t.fa;const gana=!empate&&(st.p.ac>st.t.ac||(st.p.ac===st.t.ac&&st.p.fa<st.t.fa));ST.resultado={ac:st.p.ac,fa:st.p.fa,riv:st.t.ac,gana,empate};saveRes({final:empate?'empate':(gana?'gana':'pierde'),/* 2.4: antes guardaba siempre «pierde» */perdedor:empate?null:(gana?'Fran':S.asp),asp:S.asp,ac:st.p.ac,riv:st.t.ac});apuntarRueda(gana,empate);
 publico('tension',{dur:4});
  const boteGanado=st.p.ac===25||st.t.ac===25;const ganador=gana?nomEq():NM('Fran');
  /* 2.4: resultado con la fórmula real: «Raúl, 12 aciertos… el programa se lo lleva Fran… con 20 aciertos» */
  if(!empate)await sayLibre(`${nomEq()}, ${st.p.ac} acierto${st.p.ac===1?'':'s'}. ${NM('Fran')}, ${st.t.ac}. ${empate?'':`El programa se lo lleva ${ganador}${boteGanado?'':', y los 1.200 € también'}, con ${Math.max(st.p.ac,st.t.ac)} aciertos.`}`);
  if(st.p.ac===25){sfx('gana');publico('ovacion');await say(boteK('bw','ru_bote'));}else if(gana){publico('ovacion');await say('ru_gana');}else{publico('ovacion');await say('ru_pierde');/* 2.4: ovación también si gana Fran */}boteCierre(boteGanado);ST.boteSiguiente=boteVal();await say(boteGanado?'ru_reinicia':'ru_acumula');
 await W(800);fin.remove();R.stop();R.cv.remove();}
// ================= chat del plató: nada de respuestas de contestador =================
const VOCAB=new Set('HOLA QUE TAL CARLOS FRAN BOTE RUEDA LETRA SEGUNDOS PRUEBA JUEGO GRACIAS ADIOS EURO EUROS QUIEN ERES COMO ESTAS BIEN MAL SI NO VALE GUAPO GUAPA DIEGO SARA LORENA ARIAN RODRIGO ALEJANDRO PALABRA PALABRAS CANTANDO OCULTAS DICHO RECUENTO MICRO VOZ AYUDA EQUIPO MORADO TURQUESA PASO OTRO ME TE LO LA EL DE Y A EN UN UNA ES MUY PERO MAS POR PARA CON SIN YA HOY QUIERO JUGAR VAMOS CUANTO HAY GANAR GANA'.split(' '));
function respuesta(txt){const t=norm(txt),pal=(txt||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^A-ZÑ]+/).filter(Boolean);
 if(/IKER|CREADOR/.test(t)){say('jefe',{wait:false}).catch(()=>{});return [['Carlos','¡¡QUE PAREN LAS MÁQUINAS!! ¡Ha llegado IKERIANO, el dueño absoluto de Showtime TV España! ¡Realización, todos los focos al jefe! ¡Público, en pie!'],['Lorena','¡Ay, que me desmayo! Jefe, ¿le traemos un café? ¿Un trono? ¿El bote envuelto para regalo?'],['Fran','Jefe, yo aquí llevo 31.200 euros, pero que conste que el plató es suyo. Hasta la silla en la que me siento.']];}
 if(!t)return [['Carlos','¿Un mensaje en blanco? Eso es como llegar a la rueda y quedarte callado en la A. ¡Algo dirás!']];
 if(/BOTE/.test(t))return [['Carlos',`¡${boteVal().toLocaleString('de-DE')} euros! Empezó en 200.000 y sube 6.000 por cada programa sin ganador. Fran ya lo ha contado dos veces.`]];
 if(/FRAN/.test(t))return [['Fran','¿Me llamabas? Estaba repasando la ye. Llevo tres noches soñando con la ye.'],['Carlos','Fran sueña con la ye; yo sueño con que alguien acierte la equis sin decir «extintor».']];
 if(/HOLA|BUENAS/.test(t))return [['Carlos','¡Muy buenas! Bienvenido al plató, donde los segundos valen oro y los chistes los pongo yo, por desgracia para todos.']];
 if(/CARLOS|SOBERA/.test(t))return [['Carlos','Presente. Guapo, simpático y modesto. Bueno, dos de tres.']];
 if(/SEGUNDO|RECUENTO|TIEMPO/.test(t))return [['Carlos','Ahora mismo: morado '+(S?S.seg.p:0)+', turquesa '+(S?S.seg.t:0)+'. Lo digo bajito, que los concursantes se ponen blancos cuando oyen «recuento».']];
 const raras=pal.filter(p=>p.length>2&&!VOCAB.has(p));const sinVocal=pal.some(p=>p.length>3&&!/[AEIOU]/.test(p)),repe=/(.)\1\1/.test(t);
 if(sinVocal||repe)return [['Carlos','«'+txt+'»… Eso no es una palabra, eso es lo que sale cuando el gato se sienta encima del teclado. ¿Lo repetimos con vocales?'],['Lorena','Carlos, déjale, que igual está escribiendo en élfico.']];
 if(raras.length&&raras.length>=pal.length-1)return [['Carlos','«'+txt+'». Me has dejado más descolocado que a un concursante cuando le toca la eñe. ¿Me lo repites despacito y con buena letra?']];
 return [['Carlos',pick(['¡Me encanta! Eso lo apunto para la próxima definición de la rueda.','Muy bien dicho. Si lo llegas a decir en la rueda, te llevas el bote y una ovación.','Pues eso mismo me dijo mi suegra, y ella tampoco tenía segundos.'])],['Lorena',pick(['¡Jajaja! Carlos, contrátale de guionista.','Yo eso lo firmo. Con boli de los buenos.'])]];}
function chat(){react('chat');if(chatOpen){root.querySelector('.r20-chat')?.remove();chatOpen=false;return;}chatOpen=true;const c=H('div','r20-chat','<div class="msgs"></div><form><input placeholder="Escribe al plató…"><button class="r20-b">➤</button></form>');root.appendChild(c);
 const ms=c.querySelector('.msgs');const add=(w,t,me)=>{const m=H('div','m'+(me?' me':''),(w?`<b>${esc(w)}:</b> `:'')+esc(t));ms.appendChild(m);ms.scrollTop=1e9;};
 add('Carlos','¡Bienvenido al chat del plató! Aquí se habla con gracia o no se habla.');
 c.querySelector('form').onsubmit=e=>{e.preventDefault();const i=c.querySelector('input');const v=i.value;i.value='';add(null,v||'(vacío)',true);respuesta(v).forEach(([w,tx],k)=>setTimeout(()=>add(w,tx),400+k*700));};
 ST.chat={add,respuesta};}
// ================= programa completo =================
function salir(){RUN++;try{publico('ambiente_off');}catch(e){}try{root&&root.classList.remove('ce');}catch(e){}try{P3D&&P3D.stop&&P3D.stop();}catch(e){}stopVoz();bedOff();try{window.pararTodo&&window.pararTodo();}catch(e){}if(R3){R3.stop();R3.cv.remove();}window.__P35PAUSE=false;if(root)root.classList.remove('on');document.body.classList.remove('r20on');ST.stage='menu';const g=G();try{g&&g.menu();}catch(e){}}
async function despedida(){ST.stage='despedida';clear();bg('pur');tag('RUEDA LA LETRA');if(P3D)cam('mp:carlos',8);publico('medio');await sayLibre('Nos vemos en el próximo programa… Un beso. ¡Gracias por estar ahí!');sfx('despedida',.6);publico('ovacion',{dur:9});await W(3500);publico('ambiente_off');}
async function programa(desde,solo){ensureRoot();try{if(RNon()&&window.RLPiper){const ks=Object.keys(D.L).filter(k=>conNombre(k,D.L[k]));const run=RUN;(async()=>{for(const k of ks){if(tok!==run)return;try{await RLPiper.decir(tFinal(k,D.L[k]));}catch(e){}await new Promise(r=>setTimeout(r,80));}})();}}catch(e){}try{root.querySelector('.hash').textContent='#RuedaLaLetra'+(+opt().numProg||66);}catch(e){}try{P3D&&P3D.start();}catch(e){}RUN++;tok=RUN;const miTok=RUN;S=nuevoS();ST.solo=solo||null;if(Q.get('r20seg')){const [a,b]=Q.get('r20seg').split(',');S.seg.p=+a;S.seg.t=+b;}ST.done=false;ST.err=null;ST.recuentos=0;ST.ultimoRec=null;ST.leidas=0;ST.splits=0;ST.boteVisto=0;
 const g=G();try{g&&g.ocultarMenu();}catch(e){}
 try{if(!desde&&g&&!Q.has('r20nocab')){ST.stage='cab_programa';window.__P35PAUSE=false;window.__CAB_HASTA=11.85;window.__CAB_FIN=()=>{root.classList.add('on');document.body.classList.add('r20on');window.__P35PAUSE=true;try{cam('dron',7);}catch(e){}};try{g.nuevo();await g.clip('cabecera');}catch(e){}window.__CAB_HASTA=null;window.__CAB_FIN=null;try{g.clearUI();}catch(e){}}
  root.classList.add('on');document.body.classList.add('r20on');window.__P35PAUSE=true;vivo();publico('ambiente_on');
  const pasos=[['inicio',async()=>{ST.stage='inicio';clear();bg();tag('RUEDA LA LETRA');if(P3D){P3D.reparto('diego');P3D.lugar('diego','final0');P3D.lugar('sara','final1');}cam('dron',7);publico('ovacion',{dur:7});setTimeout(()=>cam('mp:carlos',5),5200/Math.min(2,SPEED));await say('open');publico('medio');}],['oportunidad',async()=>{const pr=prevRes();ST.prev=pr;const juega=!!ST.solo||perdioRuedaAnterior(pr);ST.oportJugada=juega;ST.stage='op_decision';cam('mp:carlos',6);
   if(!juega){if(pr&&pr.final==='empate')await say('op_no');else await sayLibre('Hoy no jugamos La Oportunidad, porque en el programa anterior nadie perdió La Rueda.');if(pr&&pr.asp){S.asp=pr.asp;S.aspNombre=S.asp;}return;}
   await say(pr&&perdioRuedaAnterior(pr)?'op_si':'op_primera');await oportunidad();}],['equipos',equipos],['hedicho',heDicho],['rec',async()=>{try{P3D&&P3D.reparto(aspK());}catch(e){}await recuento('despues');}],['cantando',cantando],['condos',conDos],['ocultas',ocultas],['rueda',rueda],['despedida',despedida]];
  const DUR=opt().duracion||'normal',SALTA=DUR==='corto'?new Set(['cantando','ocultas']):new Set();/* 2.0 pre2: Corto = sin Cantando espero ni Palabras ocultas */
  if(solo){try{subEl.style.display='none';subEl.innerHTML='';}catch(e){}/* v2.3 ENTRENAMIENTO: una prueba suelta con todo lo del programa (Rueda azul, nombres, rótulos, pistas, recuento y bote) */ST.entreno=solo;if(!S.asp)S.asp='Diego';S.aspNombre=S.aspNombre||S.asp;
   if(solo!=='oportunidad'&&solo!=='rueda'){ST.stage='entreno_rotulos';clear();bg('pur');tag('ENTRENAMIENTO');try{P3D&&P3D.reparto(aspK());}catch(e){}
    cam('mp:fran',6);const rf=P3D?rotulo('Fran',null,{team:'p',pills:[{n:String(+opt().numProg||66),t:'Programas'},{t:eurFmt(eurosDe('Fran'))}]}):null;await W(2600);rf&&rf.remove();
    cam('mp:'+aspK(),5);const ra=P3D?rotulo(S.asp,null,{team:'t',pills:[{n:'1',t:'Programa'},{t:eurFmt(eurosDe(S.asp))}]}):null;await say('eq_aspirante');ra&&ra.remove();}
   const f=(pasos.find(x=>x[0]===solo)||[])[1];if(f){await f();vivo();}
   if(['hedicho','cantando','condos','ocultas'].includes(solo)){/* el recuento ya lo hace cada prueba al acabar, como en el programa */ST.stage='bote';await bote('bote_open');}
   ST.done=true;ST.entreno=null;if(miTok===RUN){salir();try{g&&g.menu('jugar');}catch(e){}}return;}
  let on=!desde;for(const [k,f] of pasos){if(k===desde)on=true;if(!on)continue;if(k==='rec'&&desde!=='rec')continue;/* paso de prueba: recuento suelto (r20=rec) */if(SALTA.has(k)&&k!==desde)continue;if(['condos','ocultas','rueda'].includes(k)&&k!==desde)await publicidad();/* 2.1: entre el recuento de He dicho y Cantando espero va seguido, como en la tele */if(!S.asp)S.asp='Diego';await f();vivo();}
  ST.done=true;}catch(e){if(e!==ABORT){ST.err=String(e&&e.stack||e);console.error(e);}}
 if(miTok===RUN)salir();}

// ================= 2.0 pre2 · COMENTARIOS GENERADOS (sin frases enlatadas, sin repetir en la sesión) =================
const COM_HIST=new Set();
function comenta(ev,c={}){const n=c.n||'el concursante',w=c.w?('«'+c.w+'»'):'eso',seg=c.seg,dif=c.dif,racha=c.racha||0,L=c.l?c.l.toUpperCase():null;
 const A={ok:[`¡${n} la clava!`,`${w}, ni dudarlo: ${n} va sobrado.`,`¡Pum! ${n} contesta antes de que acabe la pregunta.`,`${n} lo sabía, el público lo sabía y hasta el cámara lo sabía.`,`¡Correctísimo! ${n} hoy ha desayunado diccionario.`],
  ko:[`${w}… ${n}, eso no lo dice ni tu cuñado.`,`Uy, ${n}, ${w} suena bien pero no es.`,`${n} ha ido a por ${w} con toda la fe y la fe hoy no puntúa.`,`El público se lleva las manos a la cabeza: ${w}, ${n}, ¿en serio?`,`${n} lo ha dicho con mucho arte, pero arte no es acierto.`],
  raro:[`Carlos se pone la mano en la oreja: el público grita tanto que no se oye ni el bote.`,`Eso ha sonado a orden de presentador… o a estornudo. Sigue, que el plató es tuyo.`,`Con esa voz de presentador, hasta los focos se han girado.`],
  pub:[`¡Nos vamos a publicidad! No os mováis, que esto se pone interesante.`,`Publicidad. ${n} aprovecha para respirar, que le hace falta.`],
  sig:[`¡Siguiente! Que corra el reloj y los nervios.`,`Pasamos página, ${n}: esto no para.`]};
 const extra=[];if(seg!=null)extra.push(seg<=10?`Quedan ${seg} segundos y el sudor ya se ve desde casa.`:`Le quedan ${seg} segundos: hay tiempo hasta para un café.`);
 if(dif!=null&&dif!==0)extra.push(dif>0?`${n} saca ${dif} de ventaja: va lanzado.`:`${n} va ${-dif} por detrás, pero aquí se remonta hasta un lunes.`);
 if(racha>=3)extra.push(`¡Van ${racha} seguidas! ${n} está on fire.`);if(L)extra.push(`Con la ${L}, que es letra de valientes.`);if(c.bote)extra.push(`Y el bote mirando: ${c.bote}.`);
 const base=A[ev]||A.raro;const cands=[];shuffle(base).forEach(b=>{cands.push(b);shuffle(extra).forEach(x=>cands.push(b+' '+x));});
 for(const t of cands)if(!COM_HIST.has(t)){COM_HIST.add(t);return t;}
 const t=pick(base)+' '+(extra.length?pick(extra):'')+` (y van ${COM_HIST.size+1} comentarios, Carlos ya no sabe qué decir sin repetirse)`;COM_HIST.add(t);return t;}
window.__COMENTA=comenta;
// ================= 2.0 pre2 · MODO PRESENTADOR (beta) =================
// ================= 2.0 final · MODO PRESENTADOR POR VOZ: Iker es el presentador (como Carlos Sobera) =================
// Micro abierto sin parar (puente nativo RLVoz en el APK; Web Speech en navegador), Carlos callado, subtítulos «Presentador: Iker».
// Saludos → aplausos + sintonía + cámara al presentador · presentar concursantes → cámara + aplausos · preguntas → contestan en personaje
// «¡Correcto!/¡Fallo!» → marcador + SFX reales · órdenes: La Rueda, publicidad, siguiente prueba, recuento, despedida. Lo que no se entiende = charla: el público reacciona.
async function presentador(){ensureRoot();try{P3D&&P3D.start();}catch(e){}RUN++;tok=RUN;const mine=tok;S=nuevoS();S.asp='Diego';S.aspNombre='Diego';stopVoz();
 const g=G();try{g&&g.ocultarMenu();}catch(e){}root.classList.add('on');document.body.classList.add('r20on');window.__P35PAUSE=true;ST.stage='presentador';clear();bg();tag('EN DIRECTO · PRESENTA IKER');
 if(P3D){P3D.reparto('diego');P3D.lugar('diego','final0');P3D.lugar('fran','final1');P3D.led('logo');}cam('general',5);
 const J=[{k:'diego',n:'Diego',p:0,r:0,cls:'mo',v:'D'},{k:'fran',n:'Fran',p:0,r:0,cls:'tq',v:'F'}];let turno=0,ultimo=null,preg=null,ocupado=false,vivoMic=true,utt=0,hechoUtt=new Set();
 const PRU=['hedicho','cantando','condos','ocultas','rueda'],PNOM={hedicho:'¡HE DICHO!',cantando:'CANTANDO ESPERO',condos:'CON DOS PALABRAS',ocultas:'PALABRAS OCULTAS',rueda:'LA RUEDA'};let pi=-1,prueba='hedicho';
 const UI=H('div','r20-pres2',`<div class="mic on"><i></i><span>MICRO ABIERTO · EN DIRECTO</span></div><div class="sc"></div><div class="bur"></div>
  <details class="fb"><summary>⚙</summary><div class="pan"><input class="q" placeholder="Escribe lo que dices (si no hay micro)"><div class="row"><button data-c="ok">¡Correcto!</button><button data-c="ko">¡Fallo!</button><button data-c="ru">La Rueda</button></div><div class="row"><button data-c="pu">Publicidad</button><button data-c="si">Siguiente prueba</button><button data-c="re">Recuento</button></div><div class="row"><button data-c="de">Despedida</button><button data-c="out">✖ Salir</button></div></div></details>`);layer.appendChild(UI);
 const $u=c=>UI.querySelector(c),sc=$u('.sc'),bur=$u('.bur'),micEl=$u('.mic');
 const pinta=()=>{sc.innerHTML=J.map((j,i)=>`<span class="${j.cls}${i===turno?' t':''}">${esc(j.n)} <b>${j.p}</b></span>`).join('');};pinta();
 const dice=t=>{subEl.innerHTML=`<b>Presentador: Iker:</b> ${esc(t)}`;subEl.style.display='block';ST.pres_sub=t;};
 const aplauso=(v=.7)=>sfx('aplausos',v);
 const voz=(k)=>{try{if(D.L[k]){stopVoz();const a=new Audio('aud/rll20/'+k+'.mp3');a.volume=opt().voz??1;voz_=a;a.play().catch(()=>{});return new Promise(r=>{a.onended=r;a.onerror=r;setTimeout(r,6000);});}}catch(e){}return Promise.resolve();};let voz_=null;
 const lee=(t)=>{try{if(window.speechSynthesis&&(opt().voz??1)>0){const u=new SpeechSynthesisUtterance(t);u.lang='es-ES';u.rate=1.05;speechSynthesis.speak(u);}}catch(e){}};
 // --- respuesta en personaje generada a partir de la pregunta ---
 const BANCO=()=>{const a=[];(D.TVQ||[]).forEach(x=>a.push([x.q||x.d,x.a]));(D.ROSCO||[]).forEach(x=>a.push([x.d,x.a]));(D.OPORT||[]).forEach(x=>a.push([x.d,x.a]));return a;};
 const pals=t=>norm2(t).split(' ').filter(w=>w.length>3);const norm2=s=>(s||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-ZÑ0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 const busca=q=>{const W=new Set(pals(q));let best=null,bs=0;for(const [d,a] of BANCO()){const D2=pals(d);let s=0;D2.forEach(w=>{if(W.has(w))s++;});s=s/Math.max(3,Math.min(D2.length,W.size));if(s>bs){bs=s;best=a;}}return bs>=.34?best:null;};
 const pool=()=>BANCO().map(x=>String(x[1]).toUpperCase());
 const falla=ok=>{const O=String(ok).toUpperCase(),P=pool().filter(x=>x!==O&&x[0]===O[0]&&Math.abs(x.length-O.length)<=3);if(P.length&&Math.random()<.7)return pick(P);if(O.length>4){const i=1+Math.floor(Math.random()*(O.length-3));return O.slice(0,i)+O[i+1]+O[i]+O.slice(i+2);}return O+'S';};
 const esPregunta=t=>!/(¿|\b)(EH|NO|VERDAD)\?\s*$/i.test(t.trim())&&/[¿?]/.test(t)||/^(QUE|QUIEN|CUAL|CUALES|COMO|DONDE|CUANDO|CUANTO|CUANTOS|CUANTAS|POR ?QUE|EN QUE|DE QUE|CON LA|EMPIEZA|CONTIENE|DIME|SABRIAS|SABES)\b/.test(norm2(t));
 const contesta=async q=>{{const x=norm(q);if(/DIEGO/.test(x))turno=0;else if(/FRAN/.test(x))turno=1;pinta();}const j=J[turno];ultimo=j;preg={q};cam('cu:'+j.k,4);bur.className='bur '+j.cls;bur.textContent='🤔 …';ST.pres_last='pensando';
  await voz('pr_'+j.v.toLowerCase()+'_piensa'+Math.floor(Math.random()*4));if(tok!==mine)return;
  const sol=busca(q);let resp;const def=(()=>{const W=new Set(pals(q));for(const [d,a] of BANCO()){if(W.has(norm2(a)))return d;}return null;})();if(def&&!sol){resp=def.split(/[.,;]/)[0].toUpperCase();}else if(sol){resp=Math.random()<.68?String(sol).toUpperCase():falla(sol);}else{const k=pals(q).filter(w=>!/^(PARA|COMO|ESTA|ESTE|TIENE|QUIEN|CUAL|DONDE|CUANDO|CUANTO|SOBRE|PROGRAMA)$/.test(w));resp=k.length&&Math.random()<.5?pick(k)+(Math.random()<.5?'… ¿NO?':'… ME LA JUEGO'):pick(pool().filter(x=>x.length<11)||['PASO']);}
  preg.dicho=resp;bur.textContent='«'+resp+'»';ST.pres_last=resp;lee(resp.replace(/….*$/,''));};
 const C={
  ok:async()=>{const j=ultimo||J[turno];j.p++;j.r++;J.forEach(x=>{if(x!==j)x.r=0;});sfxP(prueba,'ok');pulsOK(j.k);aplauso(.55);if(P3D&&P3D.luces)P3D.luces('show',1.4);pinta();bur.textContent='✅ '+(preg&&preg.dicho||'');await voz('pr_'+j.v.toLowerCase()+'_bien'+Math.floor(Math.random()*2));},
  ko:async()=>{const j=ultimo||J[turno];j.r=0;sfxP(prueba,'ko');pinta();bur.textContent='❌ '+(preg&&preg.dicho||'');await voz('pr_'+j.v.toLowerCase()+'_mal'+Math.floor(Math.random()*2));turno=1-turno;ultimo=null;pinta();},
  saludo:async()=>{aplauso(.8);bedOn('sintonia',.25);setTimeout(()=>{if(tok===mine)bedOff();},6000);cam('mp:carlos',5);},
  presenta:async t=>{const x=norm(t);const j=/FRAN|CAMPEON|MORAD/.test(x)?J[1]:/DIEGO|ASPIRANTE|TURQUESA/.test(x)?J[0]:J[turno];turno=J.indexOf(j);pinta();cam('mp:'+j.k,4);aplauso(.7);},
  ru:async()=>{ocupado=true;UI.style.display='none';try{await cabecera('rueda');await puertaNueva();}catch(e){if(e!==ABORT)console.warn(e);}if(tok!==mine)return;layer.appendChild(UI);UI.style.display='';prueba='rueda';tag('LA RUEDA · PRESENTA IKER');if(P3D)P3D.led('larueda',{bote:boteFmt()});cam('final',5);ocupado=false;},
  pu:async()=>{ocupado=true;const h=PROMOS.filter(p=>!p.v);if(h.length){const nv=h.filter(p=>!PUB_VISTAS.has(p.f));const pr=pick(nv.length?nv:h);PUB_VISTAS.add(pr.f);await verPromo(pr,{titulo:'PUBLICIDAD'});}ocupado=false;},
  si:async()=>{ocupado=true;pi=(pi+1)%PRU.length;prueba=PRU[pi];UI.style.display='none';try{await cabecera(prueba);}catch(e){}if(tok!==mine)return;UI.style.display='';tag(PNOM[prueba]+' · PRESENTA IKER');turno=0;ultimo=null;pinta();cam('dos:diego,fran',5);ocupado=false;},
  re:async()=>{ocupado=true;sfx('r20s/recuento',.75);cam('cenital',6);const w=H('div','layer');w.style.zIndex=8;w.innerHTML=marcador(0,0);layer.appendChild(w);const cp=w.querySelector('.cp'),ct=w.querySelector('.ct');for(let i=0;i<=20;i++){cp.textContent=Math.round(J[0].p*i/20);ct.textContent=Math.round(J[1].p*i/20);await sleep(50);}await W(3500);w.remove();cam('dos:diego,fran',5);ocupado=false;},
  de:async()=>{ocupado=true;vivoMic=false;paraMic();sfx('despedida',.7);aplauso(.9);cam('general',8);const f=H('div','r20-fin2',`<h1>¡Hasta mañana!</h1><p>Presentador: <b>Iker</b></p><p>${J.map(j=>esc(j.n)+' '+j.p).join(' · ')}</p><small>Rueda la Letra · Telecinco · 🆕 INVENTADO</small>`);layer.appendChild(f);await W(7000);if(tok===mine)salir();},
  out:()=>{vivoMic=false;paraMic();salir();}};
 const ORD=[['de',/HASTAMANANA|NOSDESPEDIMOS|ADIOSAMIGOS|HASTALAPROXIMA|BUENASNOCHES|NOSVEMOSMANANA/],['ru',/VAMOSALARUEDA|ALARUEDA|LAGRANRUEDA|NOSVAMOSALARUEDA/],['pu',/PUBLICIDAD|ANUNCIOS|NOSVAMOSALAPUBLI/],['si',/SIGUIENTEPRUEBA|PASAMOSALASIGUIENTE|OTRAPRUEBA|SIGUIENTE/],['re',/RECUENTO|MARCADORES/],['ko',/INCORRECTO|FALLO|NOESCORRECTO|NOESESO|LOSIENTONO/],['ok',/CORRECTO|MUYBIEN|BIENDICHO|ESOES|EFECTIVAMENTE/],['saludo',/MUYBUENAS|BIENVENID|BUENASTARDES|BUENASNOCHESYBIENVENIDOS|HOLAATODOS/],['presenta',/OSPRESENTO|AQUITENEMOS|NUESTROCONCURSANTE|NUESTRACONCURSANTE|NUESTROSCONCURSANTES|EQUIPODE|VAMOSACONOCER|CAMPEON/]];
 const FZ={CORRECTO:'ok',INCORRECTO:'ko',FALLO:'ko',RUEDA:'ru',PUBLICIDAD:'pu',SIGUIENTE:'si',RECUENTO:'re'};
 const intento=t=>{const x=norm(t);for(const [k,r] of ORD)if(r.test(x))return k;const ws=norm2(t).split(' ');if(ws.length<=3)for(const w of ws){for(const [k,v] of Object.entries(FZ))if(w.length>4&&lev(w,k)<=2)return v;}return null;};
 const procesa=(t,final)=>{if(tok!==mine||!t)return;dice(t);const k=intento(t);if(k&&!hechoUtt.has(utt+':'+k)&&(!ocupado||k==='de')){hechoUtt.add(utt+':'+k);ST.pres_cmd=k;C[k](t);return;}
  if(!final)return;const usado=[...hechoUtt].some(h=>h.startsWith(utt+':'));utt++;if(usado||ocupado)return;
  if(esPregunta(t)){ST.pres_cmd='pregunta';contesta(t);return;}
  if(t.trim().length>3){ST.pres_cmd='charla';/* charla del presentador: el público reacciona, nunca mensajes de robot */const r=Math.random();if(r<.55)aplauso(.35+Math.random()*.3);else if(r<.8){cam('publico',4);aplauso(.5);}}};
 // --- micro continuo ---
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rv=null;const nat=!!(window.RLVoz&&RLVoz.disponible&&RLVoz.disponible());
 const estado=on=>{micEl.className='mic '+(on?'on':'off');ST.pres_mic=on;};
 function arrancaMic(){if(!vivoMic||tok!==mine)return;
  if(nat){window.__rlVozParcial=t=>procesa(t,false);window.__rlVozRes=j=>{let a=[];try{a=JSON.parse(j);}catch(e){}if(a[0])procesa(a[0],true);setTimeout(arrancaMic,120);};window.__rlVozErr=e=>{if(e==='permiso'){estado(false);$u('.fb').open=true;setTimeout(arrancaMic,2500);return;}setTimeout(arrancaMic,e==='7'||e==='6'?80:400);};window.__rlVozEstado=s=>estado(true);try{RLVoz.escuchar();estado(true);}catch(e){estado(false);}return;}
  if(SR){if(!rv){rv=new SR();rv.lang='es-ES';rv.continuous=true;rv.interimResults=true;rv.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)procesa(e.results[i][0].transcript,e.results[i].isFinal);};rv.onend=()=>{if(vivoMic&&tok===mine)setTimeout(()=>{try{rv.start();}catch(e){}},150);};rv.onerror=()=>{};}try{rv.start();estado(true);}catch(e){}return;}
  estado(false);$u('.fb').open=true;}
 function paraMic(){try{if(nat)RLVoz.parar();}catch(e){}try{if(rv){const r=rv;rv=null;r.onend=null;r.stop();}}catch(e){}estado(false);}
 UI.querySelectorAll('.fb button').forEach(b=>b.onclick=()=>{const c=b.dataset.c;if(C[c])C[c]();});
 $u('.q').onkeydown=e=>{if(e.key==='Enter'){procesa(e.target.value,false);procesa(e.target.value,true);e.target.value='';}};
 window.__PRES={C,J,procesa,intento,esPregunta,busca,get prueba(){return prueba;}};
 const vigila=setInterval(()=>{if(tok!==mine){clearInterval(vigila);paraMic();}},1000);
 if(nat&&!RLVoz.permiso())try{RLVoz.pedir();}catch(e){}arrancaMic();}

// ================= 2.0 pre2 · MEJORES MOMENTOS (clips cortos 480p del programa 3D, como «Lo mejor» de Ahora Caigo) =================
const MM=[{"id": "puerta", "t": "🚪 ¡Se abre la puerta!", "c": "Plató a oscuras, un foco blanco y una puerta de neón turquesa que se abre como si dentro estuviera el bote. Spoiler: casi."}, {"id": "cab_rueda", "t": "🎡 La Rueda entra a lo grande", "c": "Las letras giran en espiral, RUEDA se estampa contra el disco de bombillas… y Carlos ni pestañea."}, {"id": "casting", "t": "📞 Casting a pie de atril", "c": "Carlos invita a medio país a concursar mientras los finalistas sudan detrás: «¿Quieres venir a jugar a Rueda la Letra?»"}, {"id": "bote", "t": "💰 El bote, en grande", "c": "La pantalla gigante enseña el bote y los finalistas hacen cuentas mentales: hipoteca, coche y una paella para todo el plató."}, {"id": "cab_hedicho", "t": "💬 Lluvia de bocadillos", "c": "Cientos de bocadillos de cómic vuelan a cámara hasta que el gordo azul suelta su «¡He DICHO!»."}, {"id": "recuento", "t": "🧮 Hago recuento", "c": "Plano cenital, pastillas moradas y turquesas y el público conteniendo la respiración: aquí nadie se fía de nadie."}];
function momentos(){const ov=H('div','r20-mm',`<h2>⭐ Mejores momentos</h2><div class="g">${MM.map((m,i)=>`<button data-i="${i}"><b>${esc(m.t)}</b><small>${esc(m.c)}</small></button>`).join('')}</div><button class="x">✖ Volver</button>`);
 ov.style.cssText='position:fixed;inset:0;z-index:99999;';document.body.appendChild(ov);ov.querySelector('.x').onclick=()=>{ov.remove();try{G()&&G().menu('inicio');}catch(e){}};
 ov.querySelectorAll('.g button').forEach(b=>b.onclick=()=>{const m=MM[+b.dataset.i];const pl=H('div','r20-mmplay',`<video src="media/mm/${m.id}.mp4" autoplay playsinline controls></video><div class="cap"><b>${esc(m.t)}</b> ${esc(m.c)}</div><button>✖</button>`);ov.appendChild(pl);const v=pl.querySelector('video');const fin=()=>{try{v.pause();}catch(e){}pl.remove();};pl.querySelector('button').onclick=fin;v.onended=fin;});}

// ================= 2.0 pre4 · PROMOS (autopromos 480p) y PUBLICIDAD entre pruebas =================
function verPromo(pr,{titulo=''}={}){return new Promise(res=>{const pl=H('div','r20-mmplay r20-promo',`<video src="media/promos/${pr.f}" autoplay playsinline></video><div class="pubtag">${esc(titulo||'PUBLICIDAD')}</div><button>Saltar ⏭</button>`);pl.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:100001';document.body.appendChild(pl);/* pre5: pantalla completa real mientras suena la promo */try{const fe=pl.requestFullscreen||pl.webkitRequestFullscreen;if(fe&&!document.fullscreenElement){const pr=fe.call(pl,{navigationUI:'hide'});if(pr&&pr.catch)pr.catch(()=>{});}}catch(e){}const v=pl.querySelector('video');try{v.volume=Math.min(1,(opt().volMusica??.8)/.8);}catch(e){}
 let done=false;const fin=()=>{if(done)return;done=true;try{v.pause();}catch(e){}try{if(document.fullscreenElement===pl){const x=document.exitFullscreen();if(x&&x.catch)x.catch(()=>{});}}catch(e){}pl.remove();res();};pl.querySelector('button').onclick=fin;v.onended=fin;v.onerror=fin;setTimeout(fin,40000);});}
function promos(){const ov=H('div','r20-mm',`<h2>📺 Promos</h2><div class="g">${PROMOS.map((m,i)=>`<button data-i="${i}"><b>${esc(m.t)}</b><small>${m.v?'Formato historia (vertical)':'Autopromo de Telecinco · 16:9'}</small></button>`).join('')}</div><button class="x">✖ Volver</button>`);
 ov.style.cssText='position:fixed;inset:0;z-index:99999;';ov.id='r20promos';document.body.appendChild(ov);ov.querySelector('.x').onclick=()=>{ov.remove();try{G()&&G().menu('inicio');}catch(e){}};
 ov.querySelectorAll('.g button').forEach(b=>b.onclick=()=>verPromo(PROMOS[+b.dataset.i],{titulo:PROMOS[+b.dataset.i].t}));}
const PUB_VISTAS=new Set();
async function publicidad(){if(opt().publicidad!==true||!PROMOS.length)return;/* 2.4: promos inventadas entre pruebas, apagadas por defecto (como la emisión) */const h=PROMOS.filter(p=>!p.v&&!PUB_VISTAS.has(p.f));if(!h.length)return;/* sin repetir en la sesión */
 const pr=h[Math.floor(Math.random()*h.length)];PUB_VISTAS.add(pr.f);ST.stage='publicidad';ST.pub=pr.f;stopVoz();await verPromo(pr,{titulo:'PUBLICIDAD'});}

window.RLL20={state:ST,promos,publicidad,momentos,presentador,entradaRueda:async()=>{ensureRoot();RUN++;tok=RUN;S=nuevoS();S.asp='Diego';root.classList.add('on');document.body.classList.add('r20on');window.__P35PAUSE=true;try{await entradaRueda();}catch(e){}},programa,start:()=>programa(),desde:k=>programa(k),entreno:k=>programa(k,k),chat:()=>{ensureRoot();root.classList.add('on');document.body.classList.add('r20on');chat();},parecido,respuesta:t=>{S=S||nuevoS();return respuesta(t);},toggleVoz(){localStorage.rl20_voz=vozOn()?'0':'1';return vozOn();},vozOn};
if(Q.get('r20')==='pres'){const go=()=>window.__RLG?presentador():setTimeout(go,200);setTimeout(go,600);}else if(Q.get('r20')){const go=()=>window.__RLG?programa(Q.get('r20')==='1'?null:Q.get('r20')):setTimeout(go,200);setTimeout(go,600);}
