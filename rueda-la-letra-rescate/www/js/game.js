import {crearProgramas193} from './programas193.js';
import {cab20} from './cab20.js';
import {PRUEBAS_AUDIO192} from './pruebas192_audio.js';
import {CORTE20B} from './pruebas20b.js';
import {PRUEBAS191} from './pruebas191.js';
// Rueda la letra 1.0 — creado por Ikeriano (recreación por Grok Bot)
import * as THREE from './three.module.min.js';
import {crearPlato,PLANOS,P} from './plato.js';
import {crearCab} from './cab.js';
import {crearClip3D} from './clip3d.js';import {crearSet} from './set3d.js';import {crearPlato17} from './rll17_plato.js';import {crearPlato20Clasico} from './plato20.js';import {crearHUD17} from './rll17_hud.js';const HUD17=crearHUD17();import {crearMuseo} from './museo.js';import {crearExtras} from './extras.js';import {crearRLL16} from './rll16.js';let R16o=null;const R16=()=>R16o||(R16o=crearRLL16({SET,CAB,H,$,menuEl,clearUI,tv,sfx,programaLogo:()=>{const c=document.createElement('canvas');c.width=c.height=512;try{c.getContext('2d').drawImage(logoImg,0,0,512,512);}catch(e){}return c;},menu:p=>menu(p),mbtn,OPT,stopVoz,bedOff,speed:()=>SPEED,setOv:v=>{setOv=v;},setCab:v=>{cabOn=v;},cab:()=>cabOn,tvShow:on=>TVO.show(on),cabecera:n=>cabecera(n),R:P.R}));window.__R16=()=>R16();let EXo=null;window.__EX=()=>EX();const EX=()=>EXo||(EXo=crearExtras({SET,H,$,menuEl,clearUI,tv,sfx,shot,menu,logo:SETLC,speed:()=>SPEED,clip:n=>clip(n),OPT,setOv:v=>{setOv=v;},setCab:v=>{cabOn=v;}}));let MUS=null,setOv='';let CLIP=null,clipA=null,clipT0=0;
const D=window.DATOS,Q=new URLSearchParams(location.search);
const SPEED=+Q.get('speed')||1,TEST=Q.has('test');
const $=s=>document.querySelector(s),ui=$('#ui'),hud=$('#hud'),menuEl=$('#menu');
const OPT=Object.assign({sorpresa:true,musica:.8,voz:1,subs:true,dif:'normal',letras:25,calidad:'baja',nombre:'Iker',inventadas:false,notCab:1,notSin:4,vocesReales:false,volMusica:.8,volSfx:1,comentarios:'normal',presentador:true,pistas:'normal',duracion:'normal',boteIni:'primero',numProg:66,publicidad:false,tienda:false,multijugador:false,especial:'normal'}/* 2.4: promos inventadas entre pruebas apagadas por defecto */,(()=>{try{if(localStorage.rl_pub24!=='1'){const o=JSON.parse(localStorage.rl_opt||'{}');o.publicidad=false;localStorage.rl_opt=JSON.stringify(o);localStorage.rl_pub24='1';}}catch(e){}})(),(()=>{try{if(localStorage.rl_pub24!=='1'){const o=JSON.parse(localStorage.rl_opt||'{}');o.publicidad=false;localStorage.rl_opt=JSON.stringify(o);localStorage.rl_pub24='1';}}catch(e){}})(),JSON.parse(localStorage.rl_opt||'{}'));
if(Q.get('sorpresa')==='0')OPT.sorpresa=false;if(Q.get('sorpresa')==='1')OPT.sorpresa=true;if(Q.has("inv"))OPT.inventadas=Q.get("inv")==="1";
window.__RLOPT=OPT;const guardar=()=>localStorage.rl_opt=JSON.stringify(OPT);
const LET25='ABCDEFGHIJLMNÑOPQRSTUVXYZ'.split(''),LET27='ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];

function restOp(){if(!G.orig)return;const pb=P.gente.b[0],pp=P.gente.p[0];pb.position.copy(G.orig[0]);pb.rotation.copy(G.orig[1]);pp.position.copy(G.orig[2]);pp.rotation.copy(G.orig[3]);G.orig=null;}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const norm=s=>(s||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g,'').normalize('NFC').replace(/[^A-ZÑ0-9]/g,'');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const H=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
window.__ERR=[];
// ---------- rótulos de TV (módulo reutilizable tvoverlay/) ----------
const TVO=window.TVOverlay.init({base:'tvoverlay/',hashtag:'#RuedaLaLetra',numero:()=>(+OPT.numProg||66)/* 2.0 final: #RuedaLaLetra66 (o el de Opciones) en todo el juego, también en el clásico */,speed:SPEED,storageKey:'rl_tvoverlay',
 prohibidos:['01','02','11','14','15','16','17','18','19','20','28','29','30','32','33','34','35','36','37','38','41','42','47','48','49','52','56'],
 promos:[{logo:'12',titulo:'Rueda la Letra',lineas:['Cada tarde','El bote más loco','En Telecinco']},{logo:'08',titulo:'Reacción en cadena',lineas:['De lunes a viernes','Tras Rueda la Letra','En Telecinco']},
 {logo:'25',titulo:'Allá tú',lineas:['Gran regreso','Esta semana','En Telecinco']},{logo:'07',titulo:'Supervivientes',lineas:['Muy pronto','Nueva edición','En Telecinco']},
 {logo:'23',titulo:'Got Talent España',lineas:['Este sábado','El talento vuelve','En Telecinco']},{logo:'05',titulo:'First Dates',lineas:['Cada noche','¿Habrá match?','En Cuatro']},
 {logo:'24',titulo:'La Isla de las Tentaciones',lineas:['Nueva temporada','Muy pronto','En Telecinco']}]});
const LG=id=>(window.__LG16URL&&window.__LG16URL())||TVO.logoUrl(id);window.__PROMO=TVO.promoActual;
const tv=on=>TVO.show(on);
// ---------- control de partida ----------
let RUN=0;const ABORT={abort:1};let G={tok:0};
const sl=ms=>new Promise(r=>setTimeout(r,ms/SPEED));
async function W(ms){await sl(ms);if(G.tok!==RUN)throw ABORT;}
function vivo(){if(G.tok!==RUN)throw ABORT;}
// ---------- audio ----------
let bed=null,vozA=null;
function sfx(n,v=1){try{const pub=n==='aplausos';if(pub?OPT.publicoOn===false:OPT.efectosOn===false)return null;const a=new Audio('aud/'+n+'.mp3');a.volume=Math.min(1,(pub?(OPT.publico??1):OPT.musica)*v);a.play().catch(()=>{});return a;}catch(e){return null;}}
function bedOn(n,v=.45){bedOff();try{bed=new Audio('aud/'+n+'.mp3');bed.loop=true;bed.volume=OPT.musica*v;bed.play().catch(()=>{});}catch(e){}}
function bedOff(){if(bed){bed.pause();bed=null;}}
function stopVoz(){if(vozA){vozA.pause();vozA=null;}}
let subT=null;
function sub(txt,kind){const s=$('#sub');if(!OPT.subs&&kind!=='orig'){s.style.display='none';return;}
  $('#subl').className=kind==='orig'?'orig':'tts';$('#subl').textContent=kind==='orig'?'audio original':'voz TTS';$('#subt').textContent=txt;s.style.display='block';clearTimeout(subT);}
function subOff(ms){clearTimeout(subT);subT=setTimeout(()=>$('#sub').style.display='none',ms||0);}
function vozPlay(k,txt,kind){stopVoz();const d=kind==='orig'?({correcto:1.05,no_rebote:1.45,pasamos:1.3}[k]||1.2):(D.dur[k]||1.5);
  try{vozA=new Audio((kind==='orig'?'voz/orig/':'voz/')+k+'.mp3');vozA.volume=OPT.voz;vozA.play().catch(()=>{});}catch(e){}
  sub(txt,kind);subOff(d*1000/SPEED+400);window.__VOZ=(window.__VOZ||0)+1;return d;}
async function voz(k,txt,kind){const d=vozPlay(k,txt,kind);await W(d*1000+200);}
const host=k=>voz(D.host[k],D.hostText[k]);
const hostBg=k=>vozPlay(D.host[k],D.hostText[k]);
const orig=(k,t)=>voz(k,t,'orig');
// ---------- test hooks ----------
let needId=0;function need(o){if(o){o.id=++needId;}window.__NEED=o||null;}
async function shot(name){window.__SHOT=name;if(!TEST)return;const t0=Date.now();while(window.__SHOTOK!==name&&Date.now()-t0<4000)await sl(50*SPEED);}
// ---------- 3D ----------
const canvas=$('#c3d');crearPlato(canvas,OPT.calidad);const CAB=crearCab();
const logoImg=new Image();logoImg.src=LG(TVO.opts.logo)||'img/logo.png';logoImg.onload=()=>{P.ponerLogo(logoImg);window.__setLogo&&window.__setLogo();};
const camS={p:new THREE.Vector3(0,5,12),t:new THREE.Vector3(0,1,-3),fp:new THREE.Vector3(),ft:new THREE.Vector3(),tp:new THREE.Vector3(0,5,12),tt:new THREE.Vector3(0,1,-3),k:1,dur:1,orbit:false};
function cam(n,dur=1.1){const pl=PLANOS[n];camS.orbit=n==='menu';if(!pl)return;camS.fp.copy(camS.p);camS.ft.copy(camS.t);camS.tp.set(...pl[0]);camS.tt.set(...pl[1]);camS.k=0;camS.dur=Math.max(.05,dur);}
const PL2=document.getElementById('plato2d');PL2.style.display='none';const SETLC=document.createElement('canvas');SETLC.width=SETLC.height=512;const SET=/oldset/.test(location.hash)?crearSet(SETLC):/oldplato/.test(location.hash)?crearPlato17(SETLC):crearPlato20Clasico(SETLC);window.__SET=SET;const SETC=new THREE.PerspectiveCamera(50,1,.1,300);const setP=new THREE.Vector3(0,4.4,9.2),setT=new THREE.Vector3(0,4.3,-8),setTP=new THREE.Vector3(),setTT=new THREE.Vector3();
const setLogo=()=>{try{const g=SETLC.getContext('2d');g.clearRect(0,0,512,512);g.drawImage(logoImg,0,0,512,512);SET.S.traverse(o=>{if(o.material&&o.material.map&&o.material.map.image===SETLC)o.material.map.needsUpdate=true;});}catch(e){}};window.__setLogo=setLogo;if(logoImg.complete)setLogo();let PL2v='',cabWas=false,cabOn=null,cabT0=0,last=performance.now();
function resize(){const w=innerWidth,h=innerHeight;P.R.setSize(w,h,false);P.C.aspect=w/h;P.C.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
function loop(now){requestAnimationFrame(loop);if(window.__P35PAUSE)return;if(window.__LIB193&&now-(window.__LIB193FRAME||0)<33)return;if(window.__LIB193)window.__LIB193FRAME=now;const dt=Math.min(.1,(now-last)/1000);last=now;
  try{if(window.__LG16SET)window.__LG16SET(dt,P.R,cabOn);const vis=cabOn?'hidden':'visible';if(PL2v!==vis){PL2v=vis;PL2.style.visibility=vis;}if(cabOn==='escena'&&window.__ESC){window.__ESC.update(dt,innerWidth/innerHeight);P.R.render(window.__ESC.S,window.__ESC.C);return;}if(cabOn==='museo'){MUS.update(dt,innerWidth/innerHeight);P.R.render(MUS.S,MUS.C);return;}if(cabOn==='clip'){cabWas=true;const ct=clipA&&!clipA.paused&&clipA.currentTime>0?clipA.currentTime:(now-clipT0)/1000*SPEED;CLIP.update(ct,innerWidth/innerHeight);P.R.render(CLIP.R,CLIP.C);return;}if(cabOn){cabWas=true;{const CA=window.__CABAUD;const lt=CA&&!CA.error&&window.__CABN!=='programa'&&(CA.currentTime>0||now-cabT0<1500)?CA.currentTime:(now-cabT0)/1000*SPEED;/* 2.0b: el grafismo va pegado al reloj del audio */const L=window.__LG16CAB&&window.__LG16CAB(lt);if(L){if(window.__CABDBG&&!window.__CABDBG.f1)window.__CABDBG.f1=performance.now();L.update(window.__CABN!=='programa'&&typeof L.t==='number'?Math.max(0,Math.min(1,lt-L.t)):dt*SPEED,innerWidth/innerHeight);/* 2.0b: el grafismo sigue al reloj real, no se queda atrás si bajan los FPS */if(window.__CABN==='programa'&&window.__PROGRAM192?.active){window.__PROGRAM192.renderedTime=L.t;window.__PROGRAM192.renderedLogoId=L.programa?.logoId;}if(L.render)L.render(P.R);else P.R.render(L.S,L.C);return;}}CAB.update((now-cabT0)/1000*SPEED,innerWidth/innerHeight);P.R.render(CAB.S,CAB.C);return;}
    if(menuPag==='titulo'&&window.__LG16TIT&&!menuEl.classList.contains('hidden')){const L=window.__LG16TIT();L.update(dt,innerWidth/innerHeight);P.R.render(L.S,L.C);return;}
    if(camS.orbit){const a=now/1000*.06;camS.p.set(Math.sin(a)*11,4.5,Math.cos(a)*11);camS.t.set(0,1.5,-2);}
    else if(camS.k<1){camS.k=Math.min(1,camS.k+dt*SPEED/camS.dur);const e=camS.k<.5?2*camS.k*camS.k:1-Math.pow(-2*camS.k+2,2)/2;camS.p.lerpVectors(camS.fp,camS.tp,e);camS.t.lerpVectors(camS.ft,camS.tt,e);}
    P.C.position.copy(camS.p);P.C.lookAt(camS.t);P.banda.offset.x=(now/1000*.02)%1;
    P.host.rotation.y=Math.sin(now/1300)*.15;cabWas=false;const k=SET.CAMS[window.__CAMF||setOv||fondoAct]||SET.CAMS.plato;SET.rojo(fondoAct==='fondo_rueda_rojo');setTP.set(...k[0]);setTT.set(...k[1]);if(setP.distanceTo(setTP)>40){setP.copy(setTP);setT.copy(setTT);}const ke=Math.min(1,dt*SPEED*3);setP.lerp(setTP,ke);setT.lerp(setTT,ke);setP.x+=Math.sin(now/2400)*.004;if(window.__LIBRE)window.__LIBRE(setP,setT,dt);SETC.aspect=innerWidth/innerHeight;SETC.updateProjectionMatrix();SETC.position.copy(setP);SETC.lookAt(setT);SET.tick(now/1000);P.R.render(SET.S,SETC);window.__SETF=performance.now();window.__RINFO={c:P.R.info.render.calls,t:P.R.info.render.triangles};if(HUD17.update(dt))HUD17.render(P.R);}catch(e){window.__ERR.push(String(e));}}
requestAnimationFrame(loop);
// ---------- plató 2D: copia exacta de los fondos del sb3 v1.1 ----------
let fondoAct='';
function fondo(n){if(n===fondoAct)return;fondoAct=n;const u=`url(img/plato/${n}.jpg)`;PL2.querySelector('.pl-bg').style.backgroundImage=u;PL2.querySelector('.pl-main').style.backgroundImage=u;PL2.classList.toggle('conhaz',n!=='fondo_rueda'&&n!=='fondo_rueda_rojo');}
function fogonazo(){if(fondoAct!=='fondo_rueda')return;fondo('fondo_rueda_rojo');setTimeout(()=>{if(fondoAct==='fondo_rueda_rojo')fondo('fondo_rueda');},350);}
fondo('plato');
// ---------- UI helpers ----------
function clearUI(){ui.innerHTML='';hud.innerHTML='';need(null);}
function scores(){const s=H('div','scores',`<div class="sb">🔵 Equipo turquesa: ${G.seg.b} s</div><div class="sp">🟣 Equipo morado: ${G.seg.p} s</div>`);hud.querySelector('.scores')?.remove();hud.appendChild(s);}
function tagPrueba(t){hud.querySelector('.tag')?.remove();hud.appendChild(H('div','tag',esc(t)));}
function exitBtn(){const b=H('button','x','✖ Menú');b.onclick=()=>salir();ui.appendChild(b);}
function crono(sec){const t={rest:sec,tot:sec,run:true,ls:[]};t.iv=setInterval(()=>{if(!t.run)return;t.rest=Math.max(0,+(t.rest-.1).toFixed(2));if(t.rest===0&&t.tot>=15&&!t.bz){t.bz=1;sfx('tiempo',.9);}t.ls.forEach(f=>f(t));if(t.rest<=0){clearInterval(t.iv);t.run=false;t.end&&t.end();}},100/SPEED);t.stop=()=>{clearInterval(t.iv);t.run=false;};G.cronos.push(t);return t;}
function tball(cls){const e=H('div','tball '+(cls||''),'<b>0</b>');e.set=(t)=>{e.querySelector('b').textContent=Math.ceil(t.rest);e.style.setProperty('--p',(t.rest/t.tot*100)+'%');};return e;}
function bar(team,cls){const b=H('div','bar');const tb=tball(team==='p'?'p':'');const tx=H('div','txt'+(team==='p'?' p':''),'');b.append(tb,tx);b.tb=tb;b.tx=tx;return b;}
function big(t,ms=1200){const e=H('div','big',t);ui.appendChild(e);setTimeout(()=>e.remove(),ms/SPEED);}
function card(html,btns){const c=H('div','card',html);if(btns){const r=H('div','',null);r.style.marginTop='1.4vh';btns.forEach(([t,cls,f,id])=>{const b=H('button','b '+(cls||''),t);if(id)b.id=id;b.onclick=f;r.appendChild(b);r.append(' ');});c.appendChild(r);}ui.appendChild(c);return c;}
function rotuloTV(tit,lin,ms=3800){return new Promise(res=>{ui.querySelector('.tvrot')?.remove();const e=H('div','tvrot',`<b>${tit}</b>${lin?`<span>${lin}</span>`:''}`);ui.appendChild(e);setTimeout(()=>{e.classList.add('out');setTimeout(()=>{e.remove();res();},350);},ms/SPEED);});}
function esperaBoton(html,txt='Continuar ▶',id='cont'){return new Promise(res=>{const c=card(html,[[txt,'',()=>{c.remove();need(null);res();},id]]);need({kind:'click',sel:'#'+id});});}
// pedir texto: resuelve {r:'ok'|'mal'|'pasa'|'tiempo',v}
function pedirTexto(answer,{pasar=true,cr=null,ph='Escribe tu respuesta'}={}){return new Promise(res=>{
  const box=H('div','ans');const inp=H('input');inp.id='inp';inp.placeholder=ph;inp.autocomplete='off';inp.setAttribute('autocapitalize','characters');inp.spellcheck=false;
  const ok=H('button','b','Responder');ok.id='inpok';box.append(inp,ok);let pb=null;if(pasar){pb=H('button','b blue','Paso');pb.id='inppass';box.appendChild(pb);}
  ui.appendChild(box);setTimeout(()=>{try{inp.focus();}catch(e){}},30);let done=false;
  const fin=o=>{if(done)return;done=true;box.remove();need(null);if(cr)cr.ls=cr.ls.filter(f=>f!==w);res(o);};
  const enviar=()=>{const v=inp.value.trim();if(!v)return;fin({r:norm(v)===norm(answer)?'ok':'mal',v});};
  ok.onclick=enviar;inp.onkeydown=e=>{if(e.key==='Enter')enviar();};if(pb)pb.onclick=()=>fin({r:'pasa'});
  const w=t=>{if(t.rest<=0)fin({r:'tiempo'});};if(cr)cr.ls.push(w);
  G.cancel=()=>fin({r:'tiempo'});
  need({kind:'text',answer,input:'#inp',submit:'#inpok',pass:pasar?'#inppass':null});});}
// ---------- cabeceras ----------
const CABS={programa:{img:logoImg,ring:1,aud:'cab_programa',dur:8,tIn:3.0,lines:[]},
  hedicho:{lines:[{t:'¡HE'},{t:'DICHO!'}],aud:'cab_hedicho',dur:5.2},
  cantando:{lines:[{t:'CANTANDO'},{t:'ESPERO'}],aud:'cab_cantando',dur:4.7},
  condos:{lines:[{t:'CON',small:1},{t:'DOS'},{t:'PALABRAS'}],aud:'cab_condos',dur:5.1},
  ocultas:{lines:[{t:'PALABRAS'},{t:'OCULTAS'}],aud:'cab_ocultas',dur:5},
  locas:{lines:[{t:'LETRAS'},{t:'LOCAS'}],aud:'cab_ocultas',dur:5},
  medias:{lines:[{t:'PALABRA',small:1},{t:'A MEDIAS'}],aud:'cab_condos',dur:5.1},
  rueda:{lines:[{t:'LA',small:1},{t:'RUEDA'}],aud:'cab_final',dur:5.2,disco:1}};
for(const [n,c] of Object.entries(PRUEBAS191))Object.assign(CABS[n],{dur:c.duration,aud:c.aud});
Object.assign(CABS,{telecinco:{lines:[],aud:'cab_telecinco',dur:16.8},original:{lines:[],aud:'cab_rueda_original',dur:20.4},bumper:{lines:[],aud:'cab_rueda_bumper',dur:12.8}});
async function cabecera(n){
 if(n==='condos'||(['hedicho','cantando','ocultas','locas','medias'].includes(n)&&(location.hash+location.search).includes('cabnueva'))){clearUI();bedOff&&bedOff();window.__CABN=n;cabOn=true;try{await cab20(n,{sfx:(a,v)=>sfx(a,v),speed:SPEED});}catch(e){console.warn('cab20',e);}cabOn=false;return;}
 clearUI();window.__CABFREEZE=null;window.__CABN=n;
 const tvw=document.body.classList.contains('tvon');tv(false);
 const info=n==='programa'?R16().programaInfo():null,full=PRUEBAS_AUDIO192[n]||null;
 const c=info?{...CABS[n],dur:info.duration,aud:info.audio}:full?{...CABS[n],dur:full.duration,aud:full.audio}:CABS[n];
 if(info){bedOff();window.__PROGRAM192={...info,active:true,startedAt:Date.now()};}
 if(full)bedOff();CAB.start(c);cabOn=true;cabT0=performance.now();
 // 2.0b · precalentamiento: se construye y compila la escena ANTES de que suene la música (en móviles lentos el grafismo iba 3-5 s por detrás del audio)
 {const tw=performance.now();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))));try{const L=window.__LG16CAB&&window.__LG16CAB(0);if(L&&L.warm)L.warm(P.R);if(L&&L.reset)L.reset();}catch(e){}window.__CABWARM=Math.round(performance.now()-tw);cabT0=performance.now();window.__CABDBG={t0:tw,aud:performance.now()};}
 const a=sfx(c.aud,1.1);if((info||full)&&a)a.playbackRate=Math.min(4,SPEED);window.__CABAUD=full?a:null;
 let skip=false,ended=!!a?.ended,failed=false,shotDone=false,corte=false;
 const music=full?{name:n,audio:c.aud,expectedDuration:full.duration,sourceStart:full.sourceStart,sourceEnd:full.sourceEnd,startedAt:performance.now(),naturalEnded:false,endReason:null,transitionStartedAt:null,closedAt:null}:null;
 window.__CAB_AUDIO192=music;
 const onEnd=()=>{ended=true;if(music){music.naturalEnded=true;music.endedAt=performance.now();music.mediaTimeAtEnd=a.currentTime;music.mediaDuration=a.duration;}};
 const onError=()=>{failed=true;if(music)music.mediaError=a.error?.code||'playback';};
 if(a){a.addEventListener('ended',onEnd);a.addEventListener('error',onError);}
 const b=H('button','b skip','Saltar ⏭');b.onclick=()=>skip=true;ui.appendChild(b);
 const inv=(PRUEBAS191[n]?.inventada||info?.inventada)?H('div','cab191-inv',info?.inventada?'🆕 INVENTADO · Adaptación de cabecera':'🆕 INVENTADO'):null;if(inv)ui.appendChild(inv);
 const t0=Date.now();
 try{
  while(!skip){
   const elapsed=(Date.now()-t0)/1000*SPEED;
   if(n==='programa'&&window.__CAB_HASTA&&Math.max(a&&a.currentTime||0,(performance.now()-cabT0)/1000*SPEED)>=window.__CAB_HASTA){corte=true;break;}/* 2.0 pre2: tras el logo entra el plató NUEVO de rll20, nunca el antiguo */
   if(full&&CORTE20B[n]&&!(location.hash+location.search).includes('cab191')&&(window.__CABAUD&&window.__CABAUD.currentTime>0?window.__CABAUD.currentTime:(performance.now()-cabT0)/1000*SPEED-1.5)>=CORTE20B[n]){corte=true;break;}/* 2.0b: corte seco al plató como en la tele; la música sigue */
   if(full){
    // Native ended, not the graphic's former fixed timeout, unlocks the plató/next scene.
    if(a&&!failed){
     if(ended||a.ended)break;
     if(elapsed>1.5&&a.paused&&a.currentTime===0)failed=true;
     if(elapsed>c.dur+12)failed=true; // offline/decoder failure must not trap the player
    }
    if((!a||failed)&&elapsed>=c.dur)break;
   }else if(elapsed>=c.dur)break;
   await W(100);
   if(!shotDone&&(Date.now()-t0)*SPEED>c.dur*1000*.72){shotDone=true;await shot('cab_'+n);}
  }
  if(music){music.endReason=skip?'user-skip':music.naturalEnded?'native-ended':failed?'unavailable-audio-fallback':'audio-disabled';music.transitionStartedAt=performance.now();}
  if(a&&(skip||info)&&!corte)a.pause();
  if(!corte){$('#fade').style.opacity=1;await W(300);}
 }finally{
  if(a){a.removeEventListener('ended',onEnd);a.removeEventListener('error',onError);if(!a.ended&&(full||skip||info)&&!corte)a.pause();else if(corte){const aa=a;setTimeout(()=>{try{const v0=aa.volume;let k=0;const iv=setInterval(()=>{k++;aa.volume=Math.max(0,v0*(1-k/20));if(k>=20){clearInterval(iv);aa.pause();}},100);}catch(e){}},2500);}}
  if(info)window.__PROGRAM192.active=false;
  if(music){music.closedAt=performance.now();music.endReason=music.endReason||'abort';}
  if(corte&&n==='programa'&&window.__CAB_FIN){try{window.__CAB_FIN();}catch(e){}}/* 2.0 pre2: el plató nuevo entra ANTES de soltar la cabecera: el antiguo no llega a verse ni un fotograma */
  if(inv)inv.remove();cabOn=false;window.__CABAUD=null;b.remove();$('#fade').style.opacity=0;if(tvw)tv(true);
 }
}
// ---------- vídeos reales del programa del 11/10/2026 (cabecera 0:00–0:15 y puerta del logo 32:57,5–33:06) ----------
async function clip(n,shots){if(n==='cabecera')return cabecera('programa');clearUI();const tvw=document.body.classList.contains('tvon');bedOff&&bedOff();
  // Recreación 3D plano a plano (js/clip3d.js) con el audio original del episodio; rótulos de TV (mosca y promo) nítidos con TVOverlay
  if(!CLIP){const lc=document.createElement('canvas');lc.width=lc.height=512;try{lc.getContext('2d').drawImage(logoImg,0,0,512,512);}catch(e){}CLIP=crearClip3D(lc);}
  CLIP.set(n);const dur=CLIP.dur(n);tv(true);
  const v=new Audio('vid/'+n+'.mp3');clipA=v;v.volume=1;let skip=false,fin=false;const b=H('button','b skip','Saltar ⏭');b.style.zIndex=60;b.onclick=()=>skip=true;document.body.appendChild(b);
  v.onended=()=>fin=true;try{v.playbackRate=Math.min(4,SPEED);}catch(e){}
  clipT0=performance.now();cabOn='clip';try{await v.play();}catch(e){clipA=null;}
  const done=new Set();const t0=Date.now();const ct=()=>clipA&&clipA.currentTime>0?clipA.currentTime:(Date.now()-t0)/1000*SPEED;
  const lim=n==='cabecera'&&window.__CAB_HASTA?Math.min(dur,window.__CAB_HASTA):dur;/* 2.0 pre2: en el programa 2.0 la cabecera corta en el logo y entra el plató NUEVO (nunca el antiguo) */
  while(!skip&&!fin&&ct()<lim&&(Date.now()-t0)<40000){await W(100);for(const [t,nm] of (shots||[]))if(!done.has(nm)&&ct()>=t){done.add(nm);await shot(nm);}}
  if(lim<dur&&!skip){const vv=v;let k=0;const iv=setInterval(()=>{k++;try{vv.volume=Math.max(0,1-k/30);}catch(e){}if(k>=30){clearInterval(iv);vv.pause();}},100);clipA=null;cabOn=false;b.remove();tv(tvw);return;}
  $('#fade').style.opacity=1;await W(250);v.pause();clipA=null;cabOn=false;b.remove();$('#fade').style.opacity=0;tv(tvw);}
// ---------- museo 3D ----------
function museo(){menuEl.classList.add('hidden');clearUI();tv(false);if(!MUS)MUS=crearMuseo(SETLC);const st=MUS.st;st.x=0;st.z=6;st.yaw=0;cabOn='museo';
  const pad=H('div','muspad',`<div class="mustit">🏛️ Museo de Rueda la letra</div><button data-k="tl">↺</button><button data-k="f">▲</button><button data-k="tr">↻</button><button data-k="l">◀</button><button data-k="b">▼</button><button data-k="r">▶</button><button id="musout" class="b">Salir</button>`);
  pad.style.cssText='position:fixed;left:10px;bottom:10px;z-index:70;display:grid;grid-template-columns:repeat(3,64px);gap:6px';pad.querySelector('.mustit').style.cssText='grid-column:1/4;color:#fff;font-weight:900;text-shadow:0 2px 4px #000';
  pad.querySelectorAll('[data-k]').forEach(b=>{b.style.cssText='height:56px;font-size:24px;border-radius:12px;border:0;background:#3a2ad8cc;color:#fff';const k=b.dataset.k;b.onpointerdown=e=>{e.preventDefault();st.keys[k]=1;};b.onpointerup=b.onpointerleave=()=>st.keys[k]=0;});
  const km={ArrowUp:'f',KeyW:'f',ArrowDown:'b',KeyS:'b',ArrowLeft:'tl',KeyA:'l',ArrowRight:'tr',KeyD:'r',KeyQ:'tl',KeyE:'tr'};const kd=e=>{if(km[e.code])st.keys[km[e.code]]=1;},ku=e=>{if(km[e.code])st.keys[km[e.code]]=0;};addEventListener('keydown',kd);addEventListener('keyup',ku);
  let drag=null;const cvs=$('#c3d');const pd=e=>{drag=[e.clientX,e.clientY];},pm=e=>{if(!drag)return;st.yaw-=(e.clientX-drag[0])*.005;st.pitch=Math.max(-.6,Math.min(.6,st.pitch-(e.clientY-drag[1])*.004));drag=[e.clientX,e.clientY];},pu=()=>drag=null;
  cvs.addEventListener('pointerdown',pd);addEventListener('pointermove',pm);addEventListener('pointerup',pu);
  pad.querySelector('#musout').style.cssText='grid-column:1/4';pad.querySelector('#musout').onclick=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku);cvs.removeEventListener('pointerdown',pd);removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);pad.remove();cabOn=false;menu('inicio');};
  document.body.appendChild(pad);window.__MUSEO=st;}
// ---------- normas sorpresa ----------
const NORMAS=[{id:'reloj',p:['hedicho','ocultas','condos','locas','medias'],t:'⏱️ Reloj generoso',d:'Tienes 15 segundos más en esta prueba.'},
 {id:'doble',p:['hedicho','ocultas','cantando','locas','medias'],t:'✖️2 Segundos dobles',d:'Los segundos que gane tu equipo en esta prueba valen el doble.'},
 {id:'comodin',p:['rueda','oportunidad'],t:'🍀 Comodín',d:'Tu primer fallo no cuenta: la letra se queda en paso.'},
 {id:'oro',p:['rueda'],t:'⭐ Letra de oro',d:'Si aciertas la letra dorada, ganas 10 segundos más.'}];
let normaN=0;
async function sorpresa(pr){if(!OPT.sorpresa)return null;const ok=NORMAS.filter(n=>n.p.includes(pr));if(!ok.length)return null;
  if(Q.get('sorpresa')!=='1'&&Math.random()>.45)return null;const n=Q.get('sorpresa')==='1'?ok[normaN++%ok.length]:pick(ok);
  hostBg('sorpresa');cam('host');const nv=(window.NS_VOZ||{})[n.i];const rp=rotuloTV('NORMA SORPRESA · '+n.t,n.d,((nv?nv[0]:3.2)*1000)+600);if(nv){D.dur['ns_'+n.i]=nv[0];vozPlay('ns_'+n.i,nv[1]);}else await host('sorpresa');await shot('norma_'+n.id);await rp;return n;}
// ---------- equipos ----------
/* 2.3: con la opción de nombres (Inventados / escritos), el modo clásico usa los mismos nombres que el programa */
const RNon=()=>!!(window.RLN&&RLN.activo());
const RIV0={op:'Sara',main:'Marcos'};const RIV={get op(){return RNon()?RLN.pila('sara'):RIV0.op;},set op(v){RIV0.op=v;},get main(){return RNon()?RLN.pila('fran'):RIV0.main;},set main(v){RIV0.main=v;}};window.__RIV=RIV;
const FAM0={b:[['Lucía Vega','actriz'],['Toni Ruiz','humorista']],p:[['Carla Montes','cantante'],['Pablo Duarte','presentador']]};
const PROF={actriz:['actor','actriz'],actor:['actor','actriz'],presentador:['presentador','presentadora'],presentadora:['presentador','presentadora'],humorista:['humorista','humorista'],cantante:['cantante','cantante']};const profG=(p,k)=>{const x=PROF[p];return x?x[RLN.genero&&RLN.genero(k)==='f'?1:0]:p;};
const FAM={get b(){return RNon()&&!this._set?[[RLN.n('arian'),profG(FAM0.b[0][1],'arian')],[RLN.n('rodrigo'),profG(FAM0.b[1][1],'rodrigo')]]:FAM0.b;},get p(){return RNon()&&!this._set?[[RLN.n('lorena'),profG(FAM0.p[0][1],'lorena')],[RLN.n('alejandro'),profG(FAM0.p[1][1],'alejandro')]]:FAM0.p;}};window.__FAM=FAM;
function nuevo(){RUN++;G={tok:RUN,seg:{b:0,p:0},cronos:[],usados:{}};return G;}
const pAI=()=>({facil:.55,normal:.7,dificil:.82}[OPT.dif]||.7);
// ---------- LA OPORTUNIDAD ----------
function defDe(l,excl){const base=D.rosco;/* 2.8: La Oportunidad clásica con definiciones de humor; el diccionario (rosco_dicc) solo en La Rueda */const c=base.filter(x=>x.l===l&&!(excl||[]).includes(x));return pick(c.length?c:base.filter(x=>x.l===l));}
async function oportunidad(suelta){fondo('publico');clearUI();bedOn('bed_oportunidad',.35);cam('general');tagPrueba('La oportunidad');exitBtn();
  const norma=await sorpresa('oportunidad');let comodin=norma&&norma.id==='comodin';
  await host('oport_intro');
  const s=ri(0,LET25.length-10),L=LET25.slice(s,s+10).map(l=>({l,q:defDe(l),est:null}));
  const sc={b:0,p:0};const strip=H('div','strip tv');
  const fila=(x,i)=>H('div','srow',`<div class="dot" id="od-b-${i}"></div><div class="ln"></div><div class="lt" id="ol-${i}">${x.l}</div><div class="ln"></div><div class="dot" id="od-p-${i}"></div>`);
  L.forEach((x,i)=>strip.appendChild(fila(x,i)));ui.appendChild(strip);
  const nb=H('div','scores',`<div class="sb">🔵 ${esc(OPT.nombre)}: <span id="osb">0</span></div><div class="sp">🟣 ${RIV.op} (perdió ayer): <span id="osp">0</span></div>`);hud.appendChild(nb);
  // duelo en el plató: los dos de pie delante de la pantalla azul, con su chapa redonda
  const fb=P.gente.b[0],fp=P.gente.p[0];G.orig=[fb.position.clone(),fb.rotation.clone(),fp.position.clone(),fp.rotation.clone()];
  fb.position.set(-1.55,0,-5.3);fb.rotation.set(0,.12,0);fp.position.set(1.55,0,-5.3);fp.rotation.set(0,-.12,0);cam('duelo',1.2);
  const bjB=H('div','obadge',esc(OPT.nombre).toUpperCase());bjB.style.left='17vw';const bjP=H('div','obadge',RIV.op.toUpperCase());bjP.style.right='17vw';ui.append(bjB,bjP);
  const b={tb:tball(),tx:H('div','osub','')};b.tb.classList.add('otb');ui.append(b.tb,b.tx);
  const upd=()=>{$('#osb').textContent=sc.b;$('#osp').textContent=sc.p;};
  async function turno(who,i,reb){const x=L[i];document.querySelectorAll('.strip .srow').forEach(e=>{e.classList.remove('cur');e.querySelectorAll('.on').forEach(z=>z.classList.remove('on'));});document.querySelectorAll('.lt').forEach(e=>e.classList.remove('cur'));
    const row=$('#ol-'+i).parentNode;row.classList.add('cur');$('#ol-'+i).classList.add('cur');$(`#od-${who}-${i}`).classList.add('on');row.querySelectorAll('.ln')[who==='b'?0:1].classList.add('on');
    bjB.classList.toggle('act',who==='b');bjP.classList.toggle('act',who==='p');b.tb.className='tball otb'+(who==='p'?' p':'');
    b.tx.textContent=x.l+': '+(x.q.t==='C'?'(contiene) ':'')+x.q.d.charAt(0).toLowerCase()+x.q.d.slice(1);
    const d=vozPlay(x.q.v,(x.q.t==='E'?'Con la ':'Contiene la ')+x.l+'. '+x.q.d);
    let ok=false;if(!G.shOp){G.shOp=1;await W(400);await shot('p_oportunidad');}
    if(who==='b'){const cr={rest:5,tot:5};b.tb.set(cr);const wait=sl(d*1000);let r;const pr=pedirTexto(x.q.a,{pasar:false});
      // el tiempo de 5 s empieza al terminar de leer la definición; se puede escribir desde el principio
      const st=await Promise.race([pr.then(v=>({v})),wait.then(()=>null)]);
      if(st)r=st.v;else{const c=crono(5);c.ls.push(t=>b.tb.set(t));const tm=new Promise(rs=>c.end=()=>rs({r:'tiempo'}));r=await Promise.race([pr,tm]);c.stop();if(r.r==='tiempo'&&G.cancel)G.cancel();}
      vivo();ok=r.r==='ok';if(!ok&&comodin&&r.r==='mal'){comodin=false;big('🍀 Comodín');}
      b.tx.textContent=(r.v?norm(r.v)+' — ':'')+(ok?'¡CORRECTO!':(r.r==='tiempo'?'¡TIEMPO!':'NO'));}
    else{b.tb.set({rest:5,tot:5});await W(d*1000+rnd(700,2200));const k=Math.random()<pAI()-.05;const ans=k?x.q.a:pick(D.rosco.filter(z=>z.l===x.l&&z.a!==x.q.a)).a;b.tx.textContent=RIV.op.toUpperCase()+': '+ans;ok=k;await W(700);}
    if(ok){sfx('acierto');x.est=who;sc[who]++;$(`#od-${who}-${i}`).classList.add('g');upd();if(Math.random()<.5)await orig('correcto','Correcto.');else await W(900);}
    else{sfx('fallo');$(`#od-${who}-${i}`).classList.add('r');await W(700);}
    return ok;}
  let nat=0,pasadas=0;
  outer:while(true){let alguna=false;for(let i=0;i<L.length;i++){if(L[i].est)continue;alguna=true;const who=nat++%2===0?'b':'p';
      const ok=await turno(who,i);
      if(!ok){if(sc.b>=6||sc.p>=6)break outer;await orig('no_rebote','No, rebote.');const o=who==='b'?'p':'b';await turno(o,i,true);}
      if(sc.b>=6||sc.p>=6)break outer;}
    pasadas++;if(!alguna||pasadas>=3)break;if(L.some(x=>!x.est))await host('recuento');}
  while(sc.b===sc.p){const l=pick(LET25);L.push({l,q:defDe(l),est:null});const i=L.length-1;const r=fila({l},i);strip.appendChild(r);
    const okb=await turno('b',i);const i2=L.length;L.push({l,q:defDe(l,[L[i].q]),est:null});const r2=fila({l},i2);strip.appendChild(r2);const okp=await turno('p',i2);if(okb===okp)continue;}
  const gana=sc.b>sc.p;G.oport=gana;cam('host');
  if(gana){sfx('aplausos',.6);await host('oport_gana');}else await host('oport_pierde');
  await shot('oportunidad_fin');
  await rotuloTV(gana?'¡'+esc(OPT.nombre)+' se queda con el atril azul!':esc(RIV.op)+' conserva el atril azul',`La Oportunidad · ${esc(OPT.nombre)} ${sc.b} — ${sc.p} ${esc(RIV.op)}`);
  bedOff();return gana;}
// ---------- EQUIPOS ----------
async function equipos(){fondo('plato');restOp();clearUI();cam('general',1.6);bedOn('rueda_intro',.3);hostBg('equipos');
  cam('equipoB',1.2);await rotuloTV('🔵 '+esc(OPT.nombre)+' · aspirante',`${FAM.b[0][0]} (${FAM.b[0][1]}) · ${FAM.b[1][0]} (${FAM.b[1][1]})`,2600);await shot('equipos');
  cam('equipoP',1.2);await rotuloTV('🟣 '+esc(RIV.main)+' · campeón',`${FAM.p[0][0]} (${FAM.p[0][1]}) · ${FAM.p[1][0]} (${FAM.p[1][1]})`,2600);
  cam('general',1.2);sfx('aplausos',.6);const bt=H('div','tvbote',`<small>BOTE</small><b>${bote().toLocaleString('es-ES')} €</b>`);ui.appendChild(bt);await W(3200);bt.remove();bedOff();}
const boteIni=()=>OPT.boteIni==='real'?626000:200000;const bote=()=>{try{if(localStorage.rl_bote_v!=='21'){localStorage.rl_bote=boteIni();localStorage.rl_bote_v='21';}const v=+localStorage.rl_bote;return v>0?v:boteIni();}catch(e){return boteIni();}}; // 2.1: bote real (Iker): 200.000 € al empezar, +6.000 € por programa sin ganador, vuelve a 200.000 € al ganarse; compartido con la 2.0
// ---------- ¡HE DICHO! ----------
function usar(tipo,arr){const u=G.usados[tipo]=G.usados[tipo]||[];const libres=arr.filter((x,i)=>!u.includes(i));const ch=pick(libres.length?libres:arr);u.push(arr.indexOf(ch));return ch;}
async function simRival(txt,n,ms=2600){const c=card(`<h1>🟣 Equipo morado</h1><p>${txt}</p><p style="font-size:6vh;font-family:T" id="simn">0</p>`);for(let i=1;i<=n;i++){await W(ms/Math.max(1,n));$('#simn').textContent=i;sfx('acierto',.5);}await W(900);c.remove();}
async function heDicho(){restOp();await cabecera('hedicho');fondo('publico');clearUI();scores();tagPrueba('¡He dicho!');exitBtn();cam('equipoB');bedOn('bed_hedicho',.35);
  const norma=await sorpresa('hedicho');await host('hedicho_intro');
  const pack=usar('hd',D.hedicho);const names=shuffle(pack.map(x=>x.a));const box=H('div','names');
  // Keep the 3D pill graphic, with a native transparent button as its touch/keyboard target.
  // visibility:hidden on the HUD source must not hide the actual control.
  names.forEach((n,i)=>{const p=H('div','pill','<span>'+esc(n)+'</span>');p.id='hd-'+i;
    const hit=H('button','hud17-hit','');hit.type='button';hit.setAttribute('aria-label',n);p.appendChild(hit);box.appendChild(p);});ui.appendChild(box);
  const b=bar('b');ui.appendChild(b);const cr=crono(90+(norma&&norma.id==='reloj'?15:0));cr.ls.push(t=>b.tb.set(t));b.tb.set(cr);
  let q=shuffle(pack),ac=0,f1=true;
  while(q.length&&cr.rest>0){const x=q.shift();b.tx.textContent='«'+x.q+'»';vozPlay(x.v,'«'+x.q+'»');
    // Install handlers before yielding, so even the first visible question accepts an immediate tap.
    cr.run=true;
    const respuesta=new Promise(res=>{const pills=[...box.children];let done=false;
      const h=e=>{const p=e.currentTarget;if(p.classList.contains('ok'))return;fin(p);};
      const fin=p=>{if(done)return;done=true;cr.run=false;stopVoz();
        pills.forEach(pp=>{pp.onclick=null;pp.querySelector('button').disabled=true;});
        cr.ls=cr.ls.filter(f=>f!==w);need(null);res(p);};
      const w=t=>{if(t.rest<=0)fin(null);};cr.ls.push(w);
      pills.forEach(p=>{p.querySelector('button').disabled=p.classList.contains('ok');p.onclick=h;});
      const ci=names.indexOf(x.a);const wi=names.findIndex((n,i)=>i!==ci&&!$('#hd-'+i).classList.contains('ok'));
      need({kind:'click',sel:'#hd-'+ci,wrong:'#hd-'+(wi<0?ci:wi)});});
    if(f1){f1=false;void shot('p_hedicho');}
    const r=await respuesta;
    vivo();if(!r)break;
    if(r.textContent===x.a){r.classList.add('ok');ac++;sfx('acierto');big('+1 s',700);}
    else{r.classList.add('bad');sfx('fallo',.8);setTimeout(()=>r.classList.remove('bad'),600);q.push(x);}
    await W(500);}
  cr.stop();stopVoz();let s=ac+(ac===pack.length?5:0);if(ac===pack.length){await host('pleno');}
  if(norma&&norma.id==='doble')s*=2;G.seg.b+=s;scores();sfx('turno');
  card(`<h1>🔵 ${ac} aciertos</h1><p>${s} segundos para el equipo turquesa</p>`);await shot('hedicho_fin');await W(2200);clearUI();scores();
  cam('equipoP');await host('turno_rival');const n=Math.min(10,Math.max(2,Math.round(10*pAI()+rnd(-2.5,1.5))));await simRival('Adivinan quién lo dijo…',n);
  G.seg.p+=n+(n===10?5:0);scores();await host('fin_prueba');bedOff();}
// ---------- CANTANDO ESPERO ----------
const TITULOS=['Mi medicina','La flaca','Aprendiz','Barco a Venus','Bailando por ahí','Cuéntame','Corazón partío','Mediterráneo','Hijo de la luna','Princesas','Me colé en una fiesta','Sobreviviré','Cruz de navajas','La bamba','Devuélveme a mi chica','Bailar pegados','Chica de ayer','Insurrección'];
async function cantando(){await cabecera('cantando');fondo('cantando');clearUI();scores();tagPrueba('Cantando espero');exitBtn();cam('general');
  const norma=await sorpresa('cantando');await host('cantando_intro');
  const songs=shuffle(D.cantando);let lead=G.seg.b>=G.seg.p?'b':'p';
  for(let ronda=0;ronda<songs.length;ronda++){const so=songs[ronda];const excl=ronda%2===0?lead:(lead==='b'?'p':'b');
    clearUI();scores();tagPrueba('Cantando espero · canción '+(ronda+1)+'/'+songs.length);exitBtn();
    const pB=H('div','pul b1','<button id="pulB">PULSA</button><span>🔵 '+esc(OPT.nombre)+'</span>'),pP=H('div','pul p1','<button id="pulP" disabled>…</button><span>🟣 '+RIV.main+'</span>');ui.append(pB,pP);
    const tb=tball();tb.style.cssText='position:absolute;left:50%;bottom:4vh;transform:translateX(-50%)';ui.appendChild(tb);
    const info=H('div','defbar',excl==='b'?'Los 5 primeros segundos son solo para ti':'Los 5 primeros segundos son para '+RIV.main);info.style.bottom='22vh';ui.appendChild(info);
    cam(excl==='b'?'jugador':'rival',.8);await W(900);
    const au=sfx(so.f,1.1);const cr=crono(15);cr.ls.push(t=>tb.set(t));tb.set(cr);
    const sabe=Math.random()<pAI()-.1,tAI=sabe?rnd(2.5,8):rnd(9,16);
    const btn=$('#pulB');const libre=()=>excl==='b'||cr.tot-cr.rest>=5;btn.disabled=!libre();
    const quien=await new Promise(res=>{let fin=false;const end=v=>{if(fin)return;fin=true;cr.ls=cr.ls.filter(f=>f!==w);need(null);res(v);};
      btn.onclick=()=>{if(libre())end('b');};
      const w=t=>{btn.disabled=!libre();if(libre()&&!btn.dataset.n){btn.dataset.n=1;need({kind:'click',sel:'#pulB'});}const el=t.tot-t.rest;if(el>=tAI&&(excl==='p'||el>=5))end('p');if(t.rest<=0)end(null);};cr.ls.push(w);
      if(libre()){btn.dataset.n=1;need({kind:'click',sel:'#pulB'});}});
    vivo();cr.run=false;if(ronda===0)await shot('p_cantando');
    const opciones=()=>{const o=shuffle([so.t,...shuffle(TITULOS.filter(t=>t!==so.t)).slice(0,3)]);return new Promise(res=>{const g=H('div','opts');o.forEach((t,i)=>{const bb=H('button','b','🎵 '+esc(t));bb.id='op-'+i;bb.onclick=()=>{g.remove();need(null);res(t===so.t);};g.appendChild(bb);});ui.appendChild(g);
      need({kind:'click',sel:'#op-'+o.indexOf(so.t),wrong:'#op-'+o.findIndex(t=>t!==so.t)});});};
    let gan=null;
    const respAI=async(k)=>{info.textContent=RIV.main.toUpperCase()+': «'+(k?so.t:pick(TITULOS.filter(t=>t!==so.t)))+'»';await W(1300);return k;};
    if(quien==='b'){if(au)au.pause();sfx('turno',.6);info.textContent='¿Cómo se titula?';const ok=await opciones();vivo();if(ok)gan='b';else{sfx('fallo');await orig('no_rebote','No, rebote.');if(await respAI(Math.random()<.5))gan='p';}}
    else if(quien==='p'){if(au)au.pause();$('#pulP').classList.add('flash');const ok=await respAI(sabe);if(ok)gan='p';else{sfx('fallo');await orig('no_rebote','No, rebote.');info.textContent='¡Rebote! ¿Cómo se titula?';const ok2=await opciones();vivo();if(ok2)gan='b';}}
    else{if(au)au.pause();await host('tiempo');}
    cr.stop();if(gan){sfx('acierto');let s=5;if(norma&&norma.id==='doble'&&gan==='b')s*=2;G.seg[gan]+=s;scores();big('+'+s+' s',900);}else if(quien)sfx('fallo');
    info.textContent='La canción era «'+so.t+'», de '+so.art;await W(2200);}
  await host('fin_prueba');}
// ---------- CON DOS PALABRAS ----------
async function conDos(){await cabecera('condos');fondo('publico');clearUI();scores();tagPrueba('Con dos palabras');exitBtn();cam('host');bedOn('bed_condos',.3);
  const norma=await sorpresa('condos');await host('condos_intro');
  for(let ronda=0;ronda<3;ronda++){clearUI();scores();tagPrueba('Con dos palabras · ronda '+(ronda+1)+'/3');exitBtn();
    const lista=shuffle(usar('cd',D.condos));hostBg('apuesta');
    const bet=await new Promise(res=>{const c=card(`<h1>💰 La apuesta</h1><p>¿Cuántas de estas 12 palabras vas a adivinar en 30 segundos con las pistas de ${FAM.b[ronda%2][0]}?</p><div class="bets"></div>`);
      for(let i=1;i<=12;i++){const bb=H('button','b',String(i));bb.id='bet-'+i;bb.onclick=()=>{c.remove();need(null);res(i);};c.querySelector('.bets').appendChild(bb);}need({kind:'click',sel:'#bet-6',betLow:'#bet-3'});});
    vivo();const ab=ri(4,8);const juega=bet>=ab?'b':'p';const mb=juega==='b'?bet:ab;
    const c2=card(`<h1>${juega==='b'?'🔵 Juegas tú':'🟣 Juega el equipo morado'}</h1><p>Tu apuesta: ${bet} · Apuesta de ${RIV.main}: ${ab}</p>`);await W(2000);c2.remove();
    if(juega==='b'){cam('equipoB',.8);const b=bar('b');ui.appendChild(b);const tot=30+(norma&&norma.id==='reloj'?10:0);const cr=crono(tot);cr.ls.push(t=>b.tb.set(t));b.tb.set(cr);
      const lst=H('div','names');lista.forEach((x,i)=>{const p=H('div','pill','?');p.id='cd-'+i;lst.appendChild(p);});ui.appendChild(lst);
      const chips=H('div','',`<span class="chip"><small>APUESTA</small>${mb}</span><span class="chip"><small>CONSEGUIDO</small><span id="cdc">0</span></span>`);chips.style.cssText='position:absolute;right:2vw;bottom:13vh';ui.appendChild(chips);
      let n=0,qq=lista.map((x,i)=>({x,i})),f1=ronda===0;
      while(qq.length&&cr.rest>0&&n<mb){const {x,i}=qq.shift();$('#cd-'+i).classList.add('cur');b.tx.textContent=FAM.b[ronda%2][0]+': «'+x.p+'»';vozPlay(x.v,'«'+x.p+'»');if(f1){f1=false;await W(300);await shot('p_condos');}
        const r=await pedirTexto(x.a,{cr,ph:'¿Qué palabra es?'});vivo();$('#cd-'+i).classList.remove('cur');
        if(r.r==='ok'){n++;$('#cdc').textContent=n;sfx('acierto');const p=$('#cd-'+i);p.classList.add('ok');p.textContent=x.a;}
        else if(r.r==='tiempo')break;else{if(r.r==='mal')sfx('fallo',.7);qq.push({x,i});}}
      cr.stop();stopVoz();const ok=n>=mb;G.seg[ok?'b':'p']+=5;scores();await host(ok?'conseguido':'no_conseguido');}
    else{cam('equipoP',.8);await host('turno_rival');const n=Math.random()<Math.min(.9,1.25-ab*.09)?ab:ri(Math.max(0,ab-4),ab-1);await simRival('Apuesta: '+ab+' palabras',n,2400);
      G.seg[n>=ab?'p':'b']+=5;scores();await host(n>=ab?'fin_prueba':'no_conseguido');}
    await W(600);}
  bedOff();}
// ---------- PALABRAS OCULTAS ----------
function panel(){for(let k=0;k<200;k++){let tot=0;const ws=[];for(const w of shuffle(D.ocultas)){if(tot+w.s.length<=16&&!ws.some(z=>z.s.join('')===w.s.join(''))){ws.push(w);tot+=w.s.length;}if(tot===16)break;}if(tot===16)return ws;}return null;}
async function ocultas(){await cabecera('ocultas');fondo('publico');clearUI();scores();tagPrueba('Palabras ocultas');exitBtn();cam('equipoB');bedOn('bed_condos',.3);
  const norma=await sorpresa('ocultas');await host('ocultas_intro');
  const ws=panel();const syl=shuffle(ws.flatMap((w,wi)=>w.s.map(s=>({s,wi}))));const grid=H('div','grid');
  syl.forEach((x,i)=>{const e=H('div','syl',esc(x.s));e.id='sy-'+i;grid.appendChild(e);});ui.appendChild(grid);
  const b=bar('b');ui.appendChild(b);const cr=crono(90+(norma&&norma.id==='reloj'?15:0));cr.ls.push(t=>b.tb.set(t));b.tb.set(cr);
  const comp=H('div','compose','<div class="w" id="ocw"></div><button class="b blue" id="ocdel">Borrar</button><button class="b" id="ocok">OK</button><button class="b pur" id="ocpas">Paso</button>');ui.appendChild(comp);
  let q=shuffle(ws),ac=0,f1=true;
  while(q.length&&cr.rest>0){const w=q.shift();const word=w.s.join('');b.tx.textContent=w.d;vozPlay(w.v,w.d);let sel=[];$('#ocw').textContent='';if(f1){f1=false;await W(300);await shot('p_ocultas');}
    const r=await new Promise(res=>{const cells=[...grid.children];let fin=false;const end=v=>{if(fin)return;fin=true;cells.forEach(c=>c.onclick=null);cr.ls=cr.ls.filter(f=>f!==tw);need(null);res(v);};
      cells.forEach(c=>c.onclick=()=>{if(c.classList.contains('done'))return;if(c.classList.contains('sel')){c.classList.remove('sel');sel=sel.filter(z=>z!==c);}else{c.classList.add('sel');sel.push(c);}$('#ocw').textContent=sel.map(z=>z.textContent).join('');});
      $('#ocdel').onclick=()=>{sel.forEach(c=>c.classList.remove('sel'));sel=[];$('#ocw').textContent='';};
      $('#ocok').onclick=()=>{if(sel.length)end(sel.map(z=>z.textContent).join('')===word?'ok':'mal');};$('#ocpas').onclick=()=>end('pasa');
      const tw=t=>{if(t.rest<=0)end('tiempo');};cr.ls.push(tw);
      const used=new Set(),ids=[];for(const s of w.s){const c=cells.find(c=>!c.classList.contains('done')&&!used.has(c)&&c.textContent===s);if(c){used.add(c);ids.push('#'+c.id);}}
      const wrong=cells.filter(c=>!c.classList.contains('done')).slice(0,2).map(c=>'#'+c.id);
      need({kind:'seq',sels:ids,wrong,submit:'#ocok',pass:'#ocpas'});});
    vivo();
    if(r==='ok'){sel.forEach(c=>{c.classList.remove('sel');c.classList.add('done');});ac++;sfx('acierto');big('+1 s',700);}
    else{sel.forEach(c=>c.classList.remove('sel'));if(r==='tiempo')break;if(r==='mal'){sfx('fallo',.8);grid.classList.add('flash');setTimeout(()=>grid.classList.remove('flash'),500);}q.push(w);}
    await W(400);}
  cr.stop();stopVoz();let s=ac;if(norma&&norma.id==='doble')s*=2;G.seg.b+=s;scores();sfx('turno');
  card(`<h1>🔵 ${ac} palabras</h1><p>${s} segundos para el equipo turquesa</p>`);await shot('ocultas_fin');await W(2000);clearUI();scores();
  cam('equipoP');await host('turno_rival');const n=Math.max(1,Math.min(ws.length,Math.round(ws.length*pAI()+rnd(-1.5,1))));await simRival('Buscan las palabras ocultas…',n);G.seg.p+=n;scores();await host('fin_prueba');bedOff();}
// ---------- PRUEBAS INVENTADAS (opcionales; no salen en la tele) ----------
async function inventada(tipo){fondo('publico');const T={locas:['Letras locas','Te leo una definición y ves las letras de la respuesta desordenadas. Ordénalas y escríbela. Sesenta segundos, un segundo por acierto.'],
    medias:['Palabra a medias','Te leo una definición y ves la palabra con huecos. Escríbela entera. Sesenta segundos, un segundo por acierto.']}[tipo];
  await cabecera(tipo);clearUI();scores();tagPrueba(T[0]+' (inventada)');exitBtn();cam('equipoB');bedOn('bed_hedicho',.3);
  const norma=await sorpresa(tipo);const c0=card(`<h1>🆕 ${T[0]}</h1><p>${T[1]}</p><p style="opacity:.7">Prueba inventada para el juego</p>`);await host('comenzamos');await W(1800);c0.remove();
  const ws=shuffle(D.rosco.filter(x=>x.t==='E'&&/^[A-ZÑ]{5,9}$/.test(x.a)));const b=bar('b');ui.appendChild(b);
  const tiles=H('div','grid');tiles.style.cssText='grid-template-columns:repeat(9,auto);width:auto;left:50%;transform:translateX(-50%);top:16vh';ui.appendChild(tiles);
  const cr=crono(60+(norma&&norma.id==='reloj'?15:0));cr.ls.push(t=>b.tb.set(t));b.tb.set(cr);let ac=0,k=0,f1=true;
  while(cr.rest>0&&k<ws.length){const x=ws[k++];let L=x.a.split('');
    if(tipo==='locas'){do{L=shuffle(L);}while(L.join('')===x.a&&x.a.length>1);}else{const idx=shuffle(L.map((_,i)=>i)).slice(0,Math.ceil(L.length/2));L=L.map((c,i)=>idx.includes(i)&&i>0?'_':c);}
    tiles.innerHTML=L.map(c=>`<div class="syl">${c}</div>`).join('');b.tx.textContent=x.d;vozPlay(x.v,x.d);
    if(f1){f1=false;await W(300);await shot('p_'+tipo);}
    const r=await pedirTexto(x.a,{cr,ph:'Escribe la palabra'});vivo();
    if(r.r==='ok'){ac++;sfx('acierto');big('+1 s',600);}else if(r.r==='tiempo')break;else{if(r.r==='mal')sfx('fallo',.7);b.tx.textContent='Era «'+x.a+'»';await W(900);}
    await W(300);}
  cr.stop();stopVoz();let sg=ac;if(norma&&norma.id==='doble')sg*=2;G.seg.b+=sg;scores();sfx('turno');
  card(`<h1>🔵 ${ac} aciertos</h1><p>${sg} segundos para el equipo turquesa</p>`);await W(2000);clearUI();scores();
  cam('equipoP');await host('turno_rival');const n=Math.max(1,Math.round(9*pAI()+rnd(-2,1.5)));await simRival(T[0]+'…',n);G.seg.p+=n;scores();await host('fin_prueba');bedOff();}
// ---------- LA RUEDA ----------
function setRueda(){const L=OPT.letras==27?LET27:LET25;const sb=[],sp=[];const ROS=(D.rosco_dicc&&D.rosco_dicc.length)?D.rosco_dicc:D.rosco;for(const l of L){const c=shuffle(ROS.filter(x=>x.l===l));sb.push({l,q:c[0],est:null});sp.push({l,q:c[1]||c[0],est:null});}return [sb,sp];}
function ringUI(items,team,nombre){const r=H('div','ring');r.id='ring';const n=items.length;
  items.forEach((x,i)=>{const a=-Math.PI/2+i/n*Math.PI*2;const e=H('div','L'+(x.est?' '+x.est:'')+(x.gold?' gold':''),x.l);e.id='rl-'+i;
    e.style.left='calc(50% + '+(Math.cos(a)*41)+'vh)';e.style.top='calc(46% + '+(Math.sin(a)*41)+'vh)';r.appendChild(e);});
  r.appendChild(H('div','badge '+(team==='b'?'b1':'p1'),esc(nombre)));return r;}
// 2.0 final · recuento de marcadores del programa clásico: justo al acabar cada prueba (He dicho, Cantando espero, Con dos palabras, Palabras ocultas), como en la tele
function audP(src,max=7000){return new Promise(r=>{try{const a=new Audio(src);a.volume=Math.min(1,OPT.voz??1);let ok=false;const f=()=>{if(!ok){ok=true;r();}};a.onended=f;a.onerror=f;a.play().catch(f);setTimeout(f,max);}catch(e){r();}});}
async function recuento19(){clearUI();cam('general',2);window.__REC19=(window.__REC19||0)+1;try{const a=new Audio('aud/r20s/recuento.mp3');a.volume=Math.min(1,(OPT.musica??.8)*.9);a.play().catch(()=>{});}catch(e){}
 const b=Math.round(G.seg.b),p=Math.round(G.seg.p);const w=H('div','rec19',`<div class="t">⏱️ RECUENTO DE MARCADORES</div><div class="pq"><div class="mo"><small>MORADO</small><b class="vp">0</b></div><div class="tq"><small>TURQUESA</small><b class="vb">0</b></div></div>`);
 w.style.cssText='position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3vh;background:radial-gradient(circle,#2a1a8a,#08082a);z-index:30;font-family:F,sans-serif;color:#fff';ui.appendChild(w);
 w.querySelector('.t').style.cssText='font-size:5vh;font-weight:900;letter-spacing:.06em';w.querySelector('.pq').style.cssText='display:flex;gap:6vh';
 w.querySelectorAll('.pq>div').forEach(d=>{d.style.cssText='width:24vh;height:24vh;border-radius:4vh;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 4vh #fff6;border:.6vh solid #fff;background:'+(d.className==='mo'?'linear-gradient(#b05cff,#6a1ad8)':'linear-gradient(#5ef0ff,#16a8c8)');});
 w.querySelectorAll('b').forEach(e=>e.style.fontSize='11vh');w.querySelectorAll('small').forEach(e=>e.style.cssText='font-size:2.6vh;font-weight:900');
 for(let i=0;i<=20;i++){w.querySelector('.vp').textContent=Math.round(p*i/20);w.querySelector('.vb').textContent=Math.round(b*i/20);await W(45);}
 sub('Carlos: ¡Se acabó! Venga, recuento, que me muero por saberlo.');await audP('aud/rll20/rec_desp.mp3');
 sub(`Carlos: Equipo turquesa, ${b} segundos. Equipo morado, ${p} segundos.`);for(const k of ['azul','n'+Math.min(200,b),'segundos','morado','n'+Math.min(200,p),'segundos'])await audP('aud/rll20/'+k+'.mp3',3000);
 await W(500);w.remove();sub('');}
async function rueda(puerta){/* 2.0 final: orden real (como en el juego 2.0): primero la cabecera de La Rueda y después se abre la puerta */window.__RUEDA_SEQ=['cabecera'];await cabecera('rueda');if(puerta){window.__RUEDA_SEQ.push('puerta');await clip('puerta',[[0.5,'pta_v00_oscuro'],[2.0,'pta_v02_puerta'],[4.6,'pta_v05_luces'],[6.2,'pta_v06_abre'],[7.8,'pta_v08_rueda']]);}window.__RUEDA_SEQ.push('juego');fondo('fondo_rueda');clearUI();scores();tagPrueba('La rueda');bedOn('rueda_intro',.35);cam('final',1.5);
  // colocar a los finalistas en los atriles
  restOp();const pb=P.gente.b[0],pp=P.gente.p[0];G.orig=[pb.position.clone(),pb.rotation.clone(),pp.position.clone(),pp.rotation.clone()];
  pb.position.set(P.atril.b.x,0,P.atril.b.z-.5);pb.rotation.set(0,0,0);pp.position.set(P.atril.p.x,0,P.atril.p.z-.5);pp.rotation.set(0,0,0);
  const norma=await sorpresa('rueda');await host('rueda_intro');
  const [sb,sp]=setRueda();const st={b:{it:sb,t:85+G.seg.b,ac:0,fa:0,done:false,ptr:0},p:{it:sp,t:85+G.seg.p,ac:0,fa:0,done:false,ptr:0}};
  let comodin=norma&&norma.id==='comodin';if(norma&&norma.id==='oro'){const g=pick(sb.filter(x=>x.l!=='A'));g.gold=true;}
  await rotuloTV(`RECUENTO · 🔵 ${esc(OPT.nombre)} ${st.b.t} s · 🟣 ${esc(RIV.main)} ${st.p.t} s`,`85 + ${G.seg.b} acumulados · 85 + ${G.seg.p} acumulados · Bote ${bote().toLocaleString('es-ES')} €`,3600);
  await host('rueda_sobre');
  if(st.b.t>st.p.t){const sob=await new Promise(res=>{const c=card(`<h1>✉️ Elige sobre</h1><p>Tienes más segundos: eliges sobre y empiezas tú.</p>`,[['✉️ Sobre 1','',()=>{c.remove();need(null);res(1);},'sobre1'],['✉️ Sobre 2','pur',()=>{c.remove();need(null);res(2);},'sobre2']]);need({kind:'click',sel:'#sobre1'});});
    if(sob===2){const t=st.b.it;st.b.it=st.p.it;st.p.it=t;if(norma&&norma.id==='oro'){st.p.it.forEach(x=>x.gold=false);pick(st.b.it.filter(x=>x.l!=='A')).gold=true;}}}
  else{const c=card(`<h1>✉️ ${RIV.main} elige sobre</h1><p>${st.b.t===st.p.t?'Empate a segundos: elige y empieza el ganador del programa anterior.':'Tiene más segundos: elige sobre y empieza.'}</p>`);await W(2200);c.remove();}
  bedOn('bed_rueda',.3);
  let turn=st.b.t>st.p.t?'b':'p';let primera=true;
  const pend=s=>s.it.some(x=>!x.est);
  while(!(st.b.done&&st.p.done)){const s=st[turn];
    if(!s.done){clearUI();exitBtn();cam(turn==='b'?'finalB':'finalP',.9);await W(500);
      const ring=ringUI(s.it,turn,turn==='b'?OPT.nombre:RIV.main);ui.appendChild(ring);
      const rs=H('div','rstat',`<div class="ac" id="rac">${s.ac}</div>`);const tb=tball(turn==='p'?'p':'');rs.appendChild(tb);ui.appendChild(rs);
      const dbar=H('div','defbar','');ui.appendChild(dbar);
      await host(turn==='b'?'tu_turno':'turno_rival');
      const cr=crono(s.t);cr.ls.push(t=>tb.set(t));tb.set(cr);
      let seguir=true;
      while(seguir&&pend(s)&&cr.rest>0){let i=s.ptr;for(let k=0;k<s.it.length;k++){const j=(s.ptr+k)%s.it.length;if(!s.it[j].est){i=j;break;}}
        const x=s.it[i];document.querySelectorAll('.ring .L').forEach(e=>e.classList.remove('cur'));$('#rl-'+i).classList.add('cur');
        dbar.textContent=(x.q.t==='E'?'Con la ':'Contiene la ')+x.l+': '+x.q.d;const d=vozPlay(x.q.v,(x.q.t==='E'?'Con la ':'Contiene la ')+x.l+'. '+x.q.d);
        if(primera&&turn==='b'){primera=false;await shot('p_rueda');}
        let r;
        if(turn==='b'){r=await pedirTexto(x.q.a,{cr});}
        else{await new Promise(rs=>{const t0=cr.rest;const f=t=>{if(t0-t.rest>=d+rnd(.8,2.6)||t.rest<=0){cr.ls=cr.ls.filter(z=>z!==f);rs();}};cr.ls.push(f);});
          if(cr.rest<=0)r={r:'tiempo'};else{const u=Math.random();const pa=pAI();r=u<pa?{r:'ok',v:x.q.a}:u<pa+.14?{r:'pasa'}:{r:'mal',v:pick(D.rosco.filter(z=>z.l===x.l&&z.a!==x.q.a)).a};}}
        vivo();s.ptr=(i+1)%s.it.length;
        if(r.r==='ok'){x.est='g';s.ac++;$('#rl-'+i).className='L g';$('#rac').textContent=s.ac;sfx('acierto_rueda');dbar.textContent=(turn==='p'?RIV.main+': ':'')+x.q.a+' ✔';
          if(x.gold){cr.rest+=10;cr.tot+=10;big('⭐ +10 s',900);}await W(450);}
        else if(r.r==='pasa'){stopVoz();dbar.textContent=(turn==='p'?RIV.main+': ':'')+'¡Paso!';$('#rl-'+i).classList.remove('cur');await orig('pasamos','Pasamos.');seguir=false;}
        else if(r.r==='mal'){stopVoz();if(turn==='b'&&comodin){comodin=false;big('🍀 Comodín',1000);dbar.textContent='Comodín: la '+x.l+' se queda en paso';await W(1200);seguir=false;}
          else{x.est='r';s.fa++;$('#rl-'+i).className='L r';fogonazo(),sfx('fallo');dbar.textContent=(turn==='p'?RIV.main+': '+r.v+' — ':(r.v?norm(r.v)+' — ':''))+'No. Era «'+x.q.a+'»';if(turn==='b'&&s.fa===1)await shot('rueda_fallo');await W(2200);seguir=false;}}
        else{seguir=false;}}
      cr.stop();stopVoz();s.t=Math.max(0,Math.round(cr.rest));if(s.t<=0){s.done=true;await host('tiempo');}if(!pend(s))s.done=true;
      if(turn==='b'&&s.ac>0&&s.fa>0)await shot('rueda_verde_rojo');
      await W(600);}
    turn=turn==='b'?'p':'b';if(st[turn].done)turn=turn==='b'?'p':'b';}
  bedOff();clearUI();
  const comp=st.b.ac===st.b.it.length;let res;if(comp)res='bote';else if(st.b.ac!==st.p.ac)res=st.b.ac>st.p.ac?'gana':'pierde';else if(st.b.fa!==st.p.fa)res=st.b.fa<st.p.fa?'gana':'pierde';else res='empate';
  if(st.p.ac===st.p.it.length&&!comp)res='pierde';
  G.res=res;window.__RES={res,b:{ac:st.b.ac,fa:st.b.fa},p:{ac:st.p.ac,fa:st.p.fa}};try{const fin=res==='empate'?'empate':(res==='pierde'?'pierde':'gana');localStorage.rl20_prev=JSON.stringify({final:fin,perdedor:fin==='empate'?null:(fin==='gana'?((typeof RIV!=='undefined'&&RIV.main)||'Fran'):(OPT.nombre||'Diego')),asp:OPT.nombre||'Diego',fecha:Date.now()});}catch(e){}
  const bt=bote();if(res==='bote'||st.p.ac===st.p.it.length)localStorage.rl_bote=boteIni();else localStorage.rl_bote=bt+6000;
  pb.position.copy(G.orig[0]);pb.rotation.copy(G.orig[1]);pp.position.copy(G.orig[2]);pp.rotation.copy(G.orig[3]);
  cam('host',1.2);sfx(res==='pierde'?'turno':'aplausos',.8);
  if(window.__R18)try{await window.__R18.fin(res,bt);}catch(e){window.__ERR.push(String(e));}
  if(res==='gana'||res==='bote')sfx('gana',.9);const tit={bote:'🏆 ¡HAS GANADO EL BOTE!',gana:'🎉 ¡Has ganado el programa!',pierde:'😔 Hoy gana '+RIV.main,empate:'🤝 ¡Empate!'}[res];
  const c=card(`<h1>${tit}</h1><div class="teams"><div class="team b1"><div>🔵 ${esc(OPT.nombre)}</div><div style="font-size:4.5vh;font-family:T">${st.b.ac} aciertos</div><div>${st.b.fa} fallos</div></div><div class="team p1"><div>🟣 ${RIV.main}</div><div style="font-size:4.5vh;font-family:T">${st.p.ac} aciertos</div><div>${st.p.fa} fallos</div></div></div><p>${res==='bote'?'Te llevas '+bt.toLocaleString('es-ES')+' €':res==='gana'?'Te llevas 1.200 € y vuelves mañana. El bote sube 6.000 €.':res==='empate'?'Os repartís 1.200 € y volvéis los dos mañana.':'El bote sube 6.000 €.'}</p>`);
  await shot('final_'+(res==='pierde'?'derrota':'victoria'));
  await host(res==='bote'?'gana_bote':res==='gana'?'gana':res==='empate'?'empate':'pierde');c.remove();}
async function despedida(){fondo('plato');clearUI();cam('general',2);sfx('despedida',.9);await host('despedida');
  await esperaBoton(`<h1>¡Hasta mañana!</h1><p>Gracias por jugar a Rueda la letra.</p>`,'Volver al menú','fin');}
// ---------- ejecución ----------
async function correr(f){window.__PROGN=(window.__PROGN||0)+1;clearUI();menuEl.classList.add('hidden');nuevo();window.__FIN=null;tv(true);
  try{await f();window.__FIN='ok';}catch(e){if(e!==ABORT){window.__ERR.push(String(e&&e.stack||e));console.error(e);}}
  G.cronos.forEach(c=>c.stop());stopVoz();bedOff();cabOn=false;tv(false);if(f===MODOS.programa&&window.__FIN==='ok')localStorage.rl_prog=+(localStorage.rl_prog||34)+1;if(G.tok===RUN)menu();}
function salir(){RUN++;tv(false);G.cronos&&G.cronos.forEach(c=>c.stop());stopVoz();bedOff();try{window.pararTodo&&window.pararTodo();}catch(e){}cabOn=false;clearUI();if(G.orig){const pb=P.gente.b[0],pp=P.gente.p[0];pb.position.copy(G.orig[0]);pb.rotation.copy(G.orig[1]);pp.position.copy(G.orig[2]);pp.rotation.copy(G.orig[3]);G.orig=null;}menu();}
const MODOS={programa:async()=>{if(window.RLL20){menuEl.classList.add('hidden');return window.RLL20.programa();}await MODOS.programa19();},programa19:async()=>{await clip('cabecera',[[1.0,'cab_v01_destello'],[3.5,'cab_v03_burbujas'],[5.5,'cab_v05_flash'],[7.0,'cab_v07_letra'],[9.0,'cab_v09_logo'],[11.5,'cab_v11_grua'],[14.5,'cab_v14_plato']]);clearUI();cam('host');await host('bienvenida');{const pr=(()=>{try{return JSON.parse(localStorage.rl20_prev||'null');}catch(e){return null;}})();const perdio=pr&&(pr.final==='gana'||pr.final==='pierde');if(perdio)await oportunidad();}await equipos();await heDicho();await recuento19();await cantando();await recuento19();await conDos();await recuento19();await ocultas();await recuento19();if(OPT.inventadas){await inventada('locas');await inventada('medias');}await rueda(1);await despedida();},
  locas:async()=>{await inventada('locas');await fin1();},medias:async()=>{await inventada('medias');await fin1();},
  oportunidad:async()=>{await oportunidad(true);},hedicho:async()=>{G.seg={b:0,p:0};await heDicho();await fin1();},cantando:async()=>{await cantando();await fin1();},
  condos:async()=>{await conDos();await fin1();},ocultas:async()=>{await ocultas();await fin1();},rueda:async()=>{G.seg={b:10,p:10};await rueda(1);await despedida();}};
async function fin1(){fondo('plato');clearUI();await esperaBoton(`<h1>Fin de la prueba</h1><p>🔵 Equipo turquesa: ${G.seg.b} s · 🟣 Equipo morado: ${G.seg.p} s</p>`,'Volver al menú','fin');}
window.__jugar=m=>correr(MODOS[m]);
// ---------- MODO SORPRESA (modo nuevo e inventado; no cambia el programa real) ----------
const S=window.SORPRESA||{normas:[],conds:[],effs:[],pruebas:[],eventos:[],logros:[],voz:{},vozText:{},ultsil:{}};
const NMS=(()=>{const a=S.normas.map(r=>({f:r.f,t:r.t,d:r.d,p:r.p}));for(const [c,cp,ct] of S.conds)for(const [e,ep,et,ed] of S.effs)a.push({f:'cond',t:`${et}: palabras ${ct}`,d:`Las palabras ${ct} ${ed}.`,p:{c,cp,e,ep}});a.forEach((r,i)=>r.i=i+1);return a;})();
window.__NMS=NMS.length;
let MSR=Math.random;
function msSeed(n){let a=n>>>0;MSR=()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
const mpick=a=>a[Math.floor(MSR()*a.length)],mshuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(MSR()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const MW=D.rosco.map(x=>({...x,w:norm(x.a)})).filter(x=>/^[A-ZÑ]{3,12}$/.test(x.w));
const LS=(k,d)=>{try{return JSON.parse(localStorage['rl_ms_'+k]);}catch(e){return d;}},LSset=(k,v)=>{localStorage['rl_ms_'+k]=JSON.stringify(v);};
function hoy(){const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();}
function msVoz(k){const v=S.voz[k];if(!v)return 0;stopVoz();try{vozA=new Audio('voz/'+v[0]+'.mp3');vozA.volume=OPT.voz;vozA.play().catch(()=>{});}catch(e){}sub(S.vozText[k],'tts');subOff(v[1]*1000/SPEED+400);return v[1];}
async function msVozW(k){const d=msVoz(k);await W(d*1000+200);}
function vista(v,w){if(v==='reves')return w.split('').reverse().join('');if(v==='ultima')return '…'+(S.ultsil[w]||w.slice(-2));
  if(v==='sinvoc')return w.replace(/[AEIOU]/g,'·');if(v==='vocales')return w.replace(/[^AEIOU]/g,'·');if(v==='extremos')return w[0]+'·'.repeat(Math.max(0,w.length-2))+w.slice(-1);
  if(v==='desorden'){let s;let k=0;do{s=mshuf(w.split('')).join('');}while(s===w&&k++<9);return s;}if(v==='alterna')return w.split('').map((c,i)=>i%2?'·':c).join('');
  if(v==='huecos')return w.split('').map((c,i)=>i%2?'_':c).join('');if(v==='alfabeto')return w.split('').sort((a,b)=>LET27.indexOf(a)-LET27.indexOf(b)).join('');
  if(v==='mitad1')return w.slice(0,Math.ceil(w.length/2))+'…';if(v==='mitad2')return '…'+w.slice(Math.floor(w.length/2));return w;}
function msCond(c,cp,w){if(c==='ini')return w[0]===cp;if(c==='cont')return w.includes(cp);if(c==='fin')return w.slice(-1)===cp;
  if(c==='rango'){const i=LET25.indexOf(w[0]);return i>=0&&i>=LET25.indexOf(cp[0])&&i<=LET25.indexOf(cp[1]);}if(c==='largo')return w.length>=cp;if(c==='corto')return w.length<=cp;
  if(c==='vocal')return 'AEIOU'.includes(w[0]);if(c==='consonante')return !'AEIOU'.includes(w[0]);if(c==='doble')return /(.)\1/.test(w);return false;}
const GRUPO=n=>n.f==='vista'?'vista':n.f==='reloj'?'reloj':n.f==='cond'?'cond':'otra';
const POR_G={vista:NMS.filter(n=>n.f==='vista'),reloj:NMS.filter(n=>n.f==='reloj'),cond:NMS.filter(n=>n.f==='cond'),otra:NMS.filter(n=>GRUPO(n)==='otra')};
function sortearNormas(k,conVista){const forz=Q.get('norma');if(forz){return forz.split(',').map(i=>NMS[+i-1]).filter(Boolean);}
  const n=10;const gs=mshuf(['reloj','otra',...(conVista?['vista']:[])]);gs.push(...Array(12).fill('cond'));const out=[];
  for(const g of gs){if(out.length>=n)break;if(g!=='cond'&&out.some(x=>GRUPO(x)===g))continue;let pool=POR_G[g].filter(x=>!out.includes(x)&&!(g==='cond'&&out.some(o=>o.p&&x.p&&o.p.e===x.p.e)));if(!pool.length)pool=POR_G[g].filter(x=>!out.includes(x));if(!pool.length)continue;if(g==='vista'&&k==='cadena')pool=pool.filter(x=>['reves','extremos','espejo','alterna','huecos','mitad1'].includes(x.p.v));out.push(mpick(pool));}return out;}
let ST=null;
function msNuevo(diario){ST={pts:0,riv:0,racha:0,maxr:0,com:0,turbo:0,pista:0,eventos:0,esq:0,ac1:false,diario,pruebas:[],log:[],detrasAntesRueda:false};}
function hudMS(){hud.querySelector('.scores')?.remove();hud.appendChild(H('div','scores',`<div class="sb">⭐ ${esc(OPT.nombre||'Tú')}: ${ST.pts} puntos</div><div class="sp">🟣 Rival: ${ST.riv} puntos</div>`));}
function logro(id){const L=LS('logros',{});if(L[id])return;L[id]=hoy();LSset('logros',L);const l=S.logros.find(x=>x[0]===id);if(!l)return;sfx('aplausos',.6);
  const t=H('div','mslogro',`🏆 ¡Logro! <b>${esc(l[1])}</b><small>${esc(l[2])}</small>`);document.body.appendChild(t);setTimeout(()=>t.remove(),3200/SPEED);ST&&ST.log.push('LOGRO '+id);}
function vistos(ns){const v=new Set(LS('vistas',[]));ns.forEach(n=>v.add(n.i));LSset('vistas',[...v]);if(v.size>=50)logro('normas50');if(v.size>=200)logro('normas200');}
async function anunciarNormas(ns){if(!ns.length)return;vistos(ns);if(ns.length>=3)logro('tres');
  // El presentador (figura 3D) gesticula en el plató y cada norma sale en un rótulo grande. Sin voz: solo texto y efectos del programa.
  const fa=fondoAct;fondo('plato');setOv='host';SET.gesto=true;sfx('turno',.8);let skip=false;
  const c=card(`<h1>🎁 ¡${ns.length} normas sorpresa!</h1><div id="msrot" class="msrotulo"></div>`,[['¡Vamos! ▶','',()=>{skip=true;},'msgo']]);
  need({kind:'click',sel:'#msgo'});const rot=c.querySelector('#msrot');
  for(let i=0;i<ns.length&&!skip&&c.isConnected;i++){const n=ns[i];rot.innerHTML=`<div class="msnorma big"><i>Norma ${i+1} de ${ns.length}</i><b>${esc(n.t)}</b><span>${esc(n.d)}</span><i>Norma nº ${n.i} de ${NMS.length}</i></div>`;sfx(i%2?'acierto':'turno',.5);
    if(i===0)await shot('ms_normas_'+ns.map(n=>n.i).join('_'));const t0=performance.now();while(!skip&&c.isConnected&&performance.now()-t0<2600/SPEED)await W(80);}
  rot.innerHTML=ns.map(n=>`<div class="msnorma"><b>${esc(n.t)}</b></div>`).join('');const t0=performance.now();while(!skip&&c.isConnected&&performance.now()-t0<3000/SPEED)await W(100);
  c.remove();need(null);SET.gesto=false;setOv='';fondo(fa||'plato');}
function chipsNormas(ns){const c=$('#acnormas');if(!c)return;c.classList.toggle('hidden',!ns.length);c.innerHTML=`<button>🎲 ${ns.length} normas</button><div class="acnlist hidden">${ns.map(n=>`<span>${esc(n.t)}</span>`).join('')}</div>`;c.firstChild.onclick=()=>c.lastChild.classList.toggle('hidden');}
// --- puntuación según normas ---
function msResultado(r,x,ctx){const w=x.w,ns=ctx.normas,cs=ns.filter(n=>n.f==='cond'&&msCond(n.p.c,n.p.cp,w)),has=f=>ns.find(n=>n.f===f);let d=0,dr=0,msg='';
  const pro=cs.find(n=>n.p.e==='prohibida');
  if(pro){if(r==='pasa'){d=1;ST.esq++;msg='🧯 ¡Esquivada! +1';if(ST.esq>=3)logro('prohibida');}else if(r==='ok'||r==='mal'){d=-pro.p.ep;msg='🚫 ¡Era prohibida! −'+pro.p.ep;sfx('fallo',.6);}ST.pts+=d;return {d,dr,msg};}
  if(r==='ok'){let v=1;cs.filter(n=>n.p.e==='bonus').forEach(n=>v+=n.p.ep);cs.filter(n=>n.p.e==='mult').forEach(n=>v*=n.p.ep);
    const pg=has('puntos');if(pg)v*=pg.p.m;if(!ST.ac1){ST.ac1=true;const a=has('arranque');if(a)v+=a.p.b;}
    if(has('remontada')&&ST.pts<ST.riv)v*=2;if(has('suspiro')&&ctx.cr&&ctx.cr.rest<=10)v*=2;if(ST.turbo){v*=3;ST.turbo=0;}
    ST.racha++;ST.maxr=Math.max(ST.maxr,ST.racha);if(ST.racha>=5)logro('racha5');if(ST.racha>=10)logro('racha10');
    const rc=has('racha');if(rc&&ST.racha%rc.p.k===0){v+=rc.p.b;msg='🔥 ¡Racha! ';}
    const te=cs.find(n=>n.p.e==='tiempo');if(te&&ctx.cr){ctx.cr.rest+=te.p.ep;ctx.cr.tot=Math.max(ctx.cr.tot,ctx.cr.rest);msg+='⏳ +'+te.p.ep+' s ';}
    d=v;msg+='+'+v;}
  else if(r==='mal'||r==='tiempo'){
    if(ST.com>0){ST.com--;msg='🍀 Comodín: no cuenta';}
    else{ST.racha=0;if(!cs.some(n=>n.p.e==='escudo')){const mu=has('multa');if(mu){d=-mu.p.n;msg='💸 −'+mu.p.n;}
      const rb=has('rebote');if(rb){dr+=rb.p.n;msg+=' 🏓 Rival +'+rb.p.n;}cs.filter(n=>n.p.e==='rebote').forEach(n=>{dr+=n.p.ep;msg+=' 🏓 Rival +'+n.p.ep;});}else msg='🛡️ Escudo: no resta';}}
  ST.pts=Math.max(0,ST.pts+d);ST.riv+=dr;return {d,dr,msg};}
function pistaDe(x,ctx){const w=x.w,ps=ctx.normas.filter(n=>n.f==='cond'&&n.p.e==='pista'&&msCond(n.p.c,n.p.cp,w)).map(n=>n.p.ep);if(ST.pista){ps.push('primera');ST.pista=0;}
  const pro=ctx.normas.some(n=>n.f==='cond'&&n.p.e==='prohibida'&&msCond(n.p.c,n.p.cp,w));
  return (pro?'<span class="msprohib">🚫 ¡PALABRA PROHIBIDA! Pulsa Paso</span>':'')+[...new Set(ps)].map(p=>`<span class="mspista">🔦 ${p==='primera'?'Empieza por '+w[0]:p==='ultima'?'Acaba en '+w.slice(-1):w.length+' letras'}</span>`).join('');}
async function evento(ctx){if(MSR()>.13)return;const e=mpick(S.eventos);ST.eventos++;const ev=LS('ev',0)+1;LSset('ev',ev);if(ev>=5)logro('evento5');ST.log.push('EVENTO '+e[0]);
  if(ctx.cr)ctx.cr.run=false;msVoz('evento');const c=card(`<h1>${esc(e[1])}</h1><p>${esc(e[2])}</p>`);await shot('ms_evento_'+e[0]);await W(1900);c.remove();
  if(e[0]==='lluvia')ST.pts+=2;else if(e[0]==='turbo')ST.turbo=1;else if(e[0]==='publico'){ST.pts+=1;sfx('aplausos',.5);}else if(e[0]==='remolino')ST.riv=Math.max(0,ST.riv-1);
  else if(e[0]==='trebol')ST.com++;else if(e[0]==='linterna')ST.pista=1;else if(e[0]==='cambio'){const n=mpick(POR_G[ctx.vista?'cond':'cond']);ctx.normas=ctx.normas.filter(x=>x.f!=='cond').concat([n]);vistos([n]);chipsNormas(ctx.normas);big('🔄',700);}
  else if(e[0]==='hielo'&&ctx.cr){big('🧊 5 s',900);await W(5000);}
  if(ctx.cr)ctx.cr.run=ctx.cr.rest>0;hudMS();}
function opciones(labels,ok,{cr,cls='',cols=2,pro=false}={}){return new Promise(res=>{const box=H('div','opts msopts '+cls);box.style.gridTemplateColumns=`repeat(${cols},1fr)`;let done=false;
  const fin=r=>{if(done)return;done=true;box.querySelectorAll('button').forEach(b=>b.disabled=true);if(cr)cr.ls=cr.ls.filter(f=>f!==w);need(null);
    const bo=box.querySelector('#mo'+ok);if(bo&&r.r!=='pasa')bo.classList.add('okb');if(r.i!=null&&r.i!==ok)box.querySelector('#mo'+r.i)?.classList.add('badb');setTimeout(()=>{box.remove();res(r);},650/SPEED);};
  labels.forEach((t,i)=>{const b=H('button','b msop',t);b.id='mo'+i;b.onclick=()=>fin({r:i===ok?'ok':'mal',i});box.appendChild(b);});
  const p=H('button','b blue mspaso','Paso');p.id='mopass';p.onclick=()=>fin({r:'pasa'});box.appendChild(p);ui.appendChild(box);
  const w=t=>{if(t.rest<=0)fin({r:'tiempo'});};if(cr)cr.ls.push(w);G.cancel=()=>fin({r:'tiempo'});
  const wr=labels.findIndex((_,i)=>i!==ok);need({kind:'click',sel:pro?'#mopass':'#mo'+ok,wrong:pro?'#mo'+ok:'#mo'+wr});});}
function otras(x,n,f){return mshuf(MW.filter(y=>y.w!==x.w&&(!f||f(y)))).slice(0,n);}
const VISTA_OK=['ruleta','sino','escribe','cadena','bomba'];
async function pruebaMS(k,ctx0){fondo('publico');const P=S.pruebas.find(p=>p[0]===k);clearUI();hudMS();tagPrueba(P[1]+' · Modo Sorpresa');exitBtn();cam(mpick(['equipoB','host','general']));bedOn(mpick(['bed_hedicho','bed_condos','bed_oportunidad']),.3);
  const pv=new Set(LS('pruebas',[]));pv.add(k);LSset('pruebas',[...pv]);if(pv.size>=8)logro('pruebas');
  const c0=card(`<h1>${esc(P[1])}</h1><p>${esc(P[2])}</p><p style="opacity:.7">🆕 Prueba inventada · Modo Sorpresa</p>`);await msVozW('p_'+k);await shot('ms_p_'+k);await W(600);c0.remove();
  const ctx={normas:sortearNormas(k,VISTA_OK.includes(k)),vista:VISTA_OK.includes(k)};ST.pruebas.push({k,normas:ctx.normas.map(n=>n.i)});ST.log.push('PRUEBA '+k+' normas '+ctx.normas.map(n=>n.i+':'+n.t).join(' | '));
  await anunciarNormas(ctx.normas);chipsNormas(ctx.normas);ctx.normas.filter(n=>n.f==='comodin').forEach(n=>ST.com+=n.p.n);
  const vs=ctx.normas.find(n=>n.f==='vista'),rl=ctx.normas.find(n=>n.f==='reloj');const V=w=>vs?vista(vs.p.v,w):w,vcls=vs&&vs.p.v==='espejo'?'msespejo':'';
  const T=Math.round((k==='bomba'?30:40)*(rl?rl.p.x:1)*(vs?vs.p.tf:1));const b=bar('b');ui.appendChild(b);const cr=crono(T);ctx.cr=cr;cr.ls.push(t=>b.tb.set(t));b.tb.set(cr);
  const ini=ST.pts,inir=ST.riv;let nq=0,prev=mpick(MW),first=true;const ins=H('div','msinfo');ui.appendChild(ins);
  while(cr.rest>0&&nq<8){vivo();if(!first)await evento(ctx);if(cr.rest<=0)break;nq++;
    let x=mpick(MW),r,labels,ok,txt='',show='';
    if(k==='cadena'){const L=prev.w.slice(-1),cand=MW.filter(y=>y.w[0]===L&&y.w!==prev.w);if(cand.length){x=mpick(cand);txt=`Anterior: <b>${prev.w}</b> → busca una que empiece por <b>${L}</b>`;}else{txt=`¡Cadena rota! Nueva palabra: empieza por <b>${x.w[0]}</b>`;}}
    else if(k==='inicial'||k==='escondida'||k==='intrusa')txt=esc(x.d);else txt=esc(x.d);
    b.tx.innerHTML=txt;ins.innerHTML=pistaDe(x,ctx);const pro=/PROHIBIDA/.test(ins.innerHTML);
    if(['ruleta','bomba','escondida','intrusa','sino','escribe'].includes(k)&&k!=='intrusa')vozPlay(x.v,x.d);
    if(first){first=false;}
    if(k==='ruleta'||k==='bomba'||k==='cadena'){const o=mshuf([x,...otras(x,3,k==='cadena'?y=>y.w[0]!==x.w[0]:y=>Math.abs(y.w.length-x.w.length)<=2)]);ok=o.indexOf(x);labels=o.map(y=>V(y.w));
      const sh=nq===1;const pr=opciones(labels,ok,{cr,cls:vcls,pro});if(sh){await W(300);await shot('ms_'+k+'_juego');}r=await pr;}
    else if(k==='sino'){const si=MSR()<.5,y=si?x:otras(x,1)[0];show=V(y.w);const tl=H('div','mstiles '+vcls,show.split('').map(c=>`<div class="syl">${c}</div>`).join(''));ui.appendChild(tl);
      const pr=opciones(['👍 Sí','👎 No'],si?0:1,{cr,pro});if(nq===1){await W(300);await shot('ms_sino_juego');}r=await pr;tl.remove();}
    else if(k==='escondida'){const i=1+Math.floor(MSR()*(x.w.length-1)),c=x.w[i];const tl=H('div','mstiles',x.w.split('').map((ch,j)=>`<div class="syl">${j===i?'?':ch}</div>`).join(''));ui.appendChild(tl);
      const o=mshuf([c,...mshuf(LET25.filter(l=>l!==c)).slice(0,3)]);ok=o.indexOf(c);const pr=opciones(o,ok,{cr,cols:4,pro});if(nq===1){await W(300);await shot('ms_escondida_juego');}r=await pr;tl.remove();}
    else if(k==='intrusa'){const ex=mpick(LET25.filter(l=>!x.w.includes(l))),pos=1+Math.floor(MSR()*(x.w.length-1)),L=x.w.split('');L.splice(pos,0,ex);
      const pr=opciones(L,pos,{cr,cols:Math.min(7,L.length),cls:'mslet',pro});if(nq===1){await W(300);await shot('ms_intrusa_juego');}r=await pr;}
    else if(k==='inicial'){const o=mshuf([x.w[0],...mshuf(LET25.filter(l=>l!==x.w[0])).slice(0,5)]);ok=o.indexOf(x.w[0]);const pr=opciones(o,ok,{cr,cols:3,pro});if(nq===1){await W(300);await shot('ms_inicial_juego');}r=await pr;}
    else if(k==='escribe'){const v=vs?vs.p.v:'desorden';show=vista(v,x.w);const tl=H('div','mstiles '+(v==='espejo'?'msespejo':''),show.split('').map(c=>`<div class="syl">${c}</div>`).join(''));ui.appendChild(tl);
      const pt=pedirTexto(x.a,{cr,ph:'Escribe la palabra'});if(pro)need({kind:'click',sel:'#inppass',wrong:'#inppass'});if(nq===1){await W(300);await shot('ms_escribe_juego');}r=await pt;tl.remove();r={r:r.r};}
    vivo();if(k==='bomba'&&r.r==='mal'){cr.rest=Math.max(0,cr.rest-3);big('💣 −3 s',700);}
    const o=msResultado(r.r,x,ctx);if(r.r==='ok'){sfx('acierto');}else if(r.r==='mal'&&!o.msg.includes('prohibida'))sfx('fallo',.7);
    big(o.msg||(r.r==='ok'?'+1':r.r==='pasa'?'Paso':'✖'),800);if(r.r!=='ok')b.tx.innerHTML='Era «'+esc(x.a)+'»';hudMS();ST.log.push(` ${k} ${x.w} ${r.r} ${o.msg}`);prev=x;await W(r.r==='ok'?350:900);}
  cr.stop();stopVoz();ins.remove();const gan=ST.pts-ini;
  const sil=ctx.normas.find(n=>n.f==='silencio');let rv=Math.max(0,Math.round(nq*pAI()*.9+rnd(-1.5,1.5))-(sil?sil.p.n:0));ST.riv+=rv;sfx('turno');
  card(`<h1>⭐ ${gan>=0?'+':''}${gan} puntos</h1><p>El rival suma ${ST.riv-inir-rv} por rebotes y ${rv} en su turno.</p>`);hudMS();await shot('ms_fin_'+k);await W(2200);clearUI();bedOff();}
async function ruedaMS(){fondo('fondo_rueda');clearUI();hudMS();tagPrueba('Rueda sorpresa · Modo Sorpresa');exitBtn();cam('final',1.5);bedOn('bed_rueda',.35);
  const c0=card('<h1>🔵 Rueda sorpresa</h1><p>12 letras. Escribe la respuesta o pulsa «Paso» para volver luego. Cada acierto suma según las normas.</p>');await msVozW('rueda');await W(500);c0.remove();
  const ctx={normas:sortearNormas('rueda',false)};ST.log.push('RUEDA normas '+ctx.normas.map(n=>n.i+':'+n.t).join(' | '));ST.pruebas.push({k:'rueda',normas:ctx.normas.map(n=>n.i)});await anunciarNormas(ctx.normas);chipsNormas(ctx.normas);ctx.normas.filter(n=>n.f==='comodin').forEach(n=>ST.com+=n.p.n);
  if(ST.pts<ST.riv)ST.detrasAntesRueda=true;
  const Ls=mshuf(LET25).slice(0,12).sort((a,b)=>LET25.indexOf(a)-LET25.indexOf(b)),it=Ls.map(l=>({l,x:mpick(MW.filter(y=>y.l===l))||mpick(MW),e:null}));
  const rl=ctx.normas.find(n=>n.f==='reloj');const cr=crono(Math.round(90*(rl?rl.p.x:1)));ctx.cr=cr;const ring=ringUI(it.map(i=>({l:i.l,est:null})),'b','');ui.appendChild(ring);
  const b=bar('b');ui.appendChild(b);cr.ls.push(t=>b.tb.set(t));b.tb.set(cr);const ins=H('div','msinfo');ui.appendChild(ins);let cola=it.map((_,i)=>i),okn=0,f1=true;
  const pinta=()=>ring.querySelectorAll('.L').forEach((e,i)=>{e.classList.toggle('g',it[i].e==='ok');e.classList.toggle('r',it[i].e==='mal');e.classList.toggle('cur',i===cola[0]);});
  while(cola.length&&cr.rest>0){vivo();await evento(ctx);if(cr.rest<=0)break;const i=cola.shift();cola.unshift(i);pinta();const x=it[i].x;b.tx.textContent=(x.t==='E'?'Con la ':'Contiene la ')+x.l+': '+x.d;ins.innerHTML=pistaDe(x,ctx);vozPlay(x.v,x.d);
    const pt=pedirTexto(x.a,{cr});if(/PROHIBIDA/.test(ins.innerHTML))need({kind:'click',sel:'#inppass',wrong:'#inppass'});if(f1){f1=false;await W(300);await shot('ms_rueda_juego');}const r=await pt;vivo();cola.shift();
    if(r.r==='pasa'){cola.push(i);hostBg('pasapalabra');const o=msResultado('pasa',x,ctx);if(o.msg){it[i].e='ok';cola=cola.filter(z=>z!==i);big(o.msg,800);}}
    else if(r.r==='tiempo'){cola.unshift(i);break;}
    else{const o=msResultado(r.r,x,ctx);it[i].e=r.r==='ok'?'ok':'mal';if(r.r==='ok'){okn++;sfx('acierto_rueda');}else{fogonazo(),sfx('fallo',.7);b.tx.textContent='Era «'+x.a+'»';}big(o.msg||'✖',800);await W(r.r==='ok'?300:900);}
    hudMS();ST.log.push(` rueda ${x.w} ${r.r}`);}
  cr.stop();stopVoz();pinta();if(okn===12)logro('rueda');const rv=Math.max(0,Math.round(12*pAI()*.85+rnd(-2,2))-(ctx.normas.find(n=>n.f==='silencio')?.p.n||0));ST.riv+=rv;hudMS();
  card(`<h1>🔵 ${okn} de 12 letras</h1><p>El rival hace ${rv} aciertos en su rueda.</p>`);await W(2200);clearUI();bedOff();}
async function finMS(){fondo('plato');clearUI();hudMS();cam('general',2);const g=ST.pts>ST.riv,e=ST.pts===ST.riv;sfx(g?'gana':'despedida',.8);window.__RES={modo:'sorpresa',pts:ST.pts,riv:ST.riv,gana:g,pruebas:ST.pruebas,log:ST.log};
  const tot=LS('total',0)+ST.pts;LSset('total',tot);if(tot>=100)logro('cien');if(g){logro('primera');if(ST.detrasAntesRueda)logro('remonta');}else if(!e)logro('pierde');
  if(ST.diario){logro('diario');if(g)logro('diario_win');const dd=LS('diario',{});dd[hoy()]=Math.max(dd[hoy()]||0,ST.pts);LSset('diario',dd);}
  sfx(g?'aplausos':'fallo',g?1:.6);msVoz(g?'gana':e?'empate':'pierde');
  await esperaBoton(`<h1>${g?'🏆 ¡HAS GANADO!':e?'🤝 ¡Empate!':'😅 Gana el rival'}</h1><p style="font-size:3.4vh">⭐ ${ST.pts} puntos · 🟣 Rival ${ST.riv}</p><p>Normas jugadas: ${ST.pruebas.reduce((a,p)=>a+p.normas.length,0)} · Mejor racha: ${ST.maxr} · Eventos: ${ST.eventos}</p>${ST.diario?'<p>📅 Reto del día '+hoy()+'</p>':''}`,'Volver al menú','fin');
  MSR=Math.random;}
async function partidaMS(diario){msNuevo(diario);if(diario)msSeed(hoy());else MSR=Math.random;await clip('cabecera');clearUI();cam('host');await msVozW(diario?'diario':'intro');
  const forz=Q.get('pruebas');const ps=forz?forz.split(','):mshuf(S.pruebas.map(p=>p[0])).slice(0,diario?4:Number(Q.get('np')||4));
  for(const k of ps)await pruebaMS(k);await ruedaMS();await finMS();}
async function sueltaMS(k){msNuevo(false);MSR=Math.random;await pruebaMS(k);window.__RES={modo:'suelta',k,pts:ST.pts,riv:ST.riv,log:ST.log};await esperaBoton(`<h1>Fin de la prueba</h1><p>⭐ ${ST.pts} puntos · 🟣 Rival ${ST.riv}</p>`,'Volver al menú','fin');}
MODOS.sorpresa=()=>partidaMS(false);MODOS.sorpresa_diario=()=>partidaMS(true);for(const p of S.pruebas)MODOS['ms_'+p[0]]=()=>sueltaMS(p[0]);MODOS.ms_rueda=async()=>{msNuevo(false);await ruedaMS();await finMS();};
let msPag=0;
function menuMS(col,pag,back){if(pag==='sorpresa'){col.append(H('h2','','🎁 Modo Sorpresa'),H('p','msnota',`¡Nuevo e inventado! ${S.pruebas.length} pruebas nuevas, ${NMS.length.toLocaleString('es-ES')} normas sorpresa, eventos, logros y un reto cada día. El programa de siempre no cambia.`),
    mbtn('🎲','Partida sorpresa','4 pruebas al azar + la Rueda sorpresa',()=>correr(MODOS.sorpresa),'ms-partida'),
    mbtn('📅','Reto del día',(LS('diario',{})[hoy()]!=null?'Tu mejor hoy: '+LS('diario',{})[hoy()]+' puntos':'Las mismas pruebas y normas para todos hoy'),()=>correr(MODOS.sorpresa_diario),'ms-diario'),
    mbtn('🧪','Pruebas sueltas','Juega una prueba sorpresa',()=>menu('mspruebas'),'ms-pruebas'),mbtn('📜','Ver normas',`Explora las ${NMS.length.toLocaleString('es-ES')} normas`,()=>{msPag=0;menu('msnormas');},'ms-normas'),
    mbtn('🏆','Logros',Object.keys(LS('logros',{})).length+' de '+S.logros.length+' conseguidos',()=>menu('mslogros'),'ms-logros'),back());}
  else if(pag==='mspruebas'){col.append(H('h2','','🧪 Pruebas sorpresa'));for(const p of S.pruebas){const[em,...t]=p[1].split(' ');col.append(mbtn(em,t.join(' '),p[2],()=>correr(MODOS['ms_'+p[0]]),'msp-'+p[0]));}col.append(mbtn('🔵','Rueda sorpresa','12 letras con normas locas',()=>correr(MODOS.ms_rueda),'msp-rueda'),bk('sorpresa'));}
  else if(pag==='msnormas'){col.className='col text';const v=new Set(LS('vistas',[]));const sel=[];for(let i=0;i<12;i++)sel.push(NMS[(msPag*12+i)%NMS.length]);
    col.append(H('h2','',`📜 Normas sorpresa (${NMS.length.toLocaleString('es-ES')})`),H('p','msnota',`Has descubierto ${v.size}. Se crean combinando plantillas (letra prohibida, puntos x2, rebote, reloj doble, letras al revés…) con letras y números.`),
      H('div','mtext msnlist',sel.map(n=>`<div class="msnorma"><b>${v.has(n.i)?'✅':'❔'} nº ${n.i} · ${esc(n.t)}</b><span>${esc(n.d)}</span></div>`).join('')));
    const r=H('div','');const b1=H('button','tbtn','◀ Anteriores'),b2=H('button','tbtn','Siguientes ▶'),b3=H('button','tbtn','🎲 Al azar');b2.id='msn-sig';b1.onclick=()=>{msPag=(msPag-1+Math.ceil(NMS.length/12))%Math.ceil(NMS.length/12);menu('msnormas');};b2.onclick=()=>{msPag++;menu('msnormas');};b3.onclick=()=>{msPag=Math.floor(Math.random()*NMS.length/12);menu('msnormas');};r.append(b1,b2,b3);col.append(r,bk('sorpresa'));}
  else if(pag==='mslogros'){col.className='col text';const L=LS('logros',{});col.append(H('h2','','🏆 Logros'),H('div','mtext msnlist',S.logros.map(l=>`<div class="msnorma ${L[l[0]]?'':'off'}"><b>${L[l[0]]?l[1]:'🔒 '+l[1].split(' ').slice(1).join(' ')}</b><span>${esc(l[2])}</span></div>`).join('')),bk('sorpresa'));}
  function bk(p){const b=H('button','tbtn back','← Volver');b.id='mback';b.onclick=()=>menu(p);return b;}}

// ---------- menú ----------
const EDIC=[['11/10/2026 · #RuedaLaLetra35','#RuedaLaLetra35'],['20/09/2026 · #RuedaLaLetra14','#RuedaLaLetra14']];let edic=+localStorage.rl_edic||0;if(!EDIC[edic])edic=0;
// Botones de arriba a la derecha (menú, ojo, bombilla), chip de normas y barra de luces, como en ¡Ahora Caigo!
let uiOculta=false;function topbar(){if($('#acbar'))return;const tb=H('div','actop',`<div id="achash" class="achash"></div><div class="acbtns"><button id="ac-menu" title="Menú">☰</button><button id="ac-ojo" title="Ocultar interfaz">👁</button><button id="ac-luz" title="Luces">💡</button></div><div id="acnormas" class="acnormas hidden"></div>`);tb.id='acbar';document.body.appendChild(tb);
  const lb=H('div','acluces hidden',['heads:Heads','linebars:LineBars','washes:Washes','leds:LEDs','auto:AUTO'].map(x=>{const [k,t]=x.split(':');return `<button data-l="${k}" class="on">${t}</button>`}).join('')+'<button id="acluzx">✕</button>');lb.id='acluces';document.body.appendChild(lb);
  lb.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{b.classList.toggle('on');SET.luz(b.dataset.l,b.classList.contains('on'));});$('#acluzx').onclick=()=>lb.classList.add('hidden');
  $('#ac-luz').onclick=()=>lb.classList.toggle('hidden');$('#ac-ojo').onclick=()=>{uiOculta=!uiOculta;document.body.classList.toggle('uioff',uiOculta);};
  $('#ac-menu').onclick=()=>{if(cabOn==='museo'){$('#musout')?.click();return;}if(menuPag!=='inicio'||menuEl.classList.contains('hidden')){if(menuEl.classList.contains('hidden')){if(confirm('¿Salir de la partida al menú?'))location.reload();}else menu('inicio');}};
  setInterval(()=>{$('#achash').textContent=EDIC[edic][1];$('#acbar').style.display=(menuPag==='titulo'&&!menuEl.classList.contains('hidden'))?'none':'';},500);}

let menuPag='titulo';
function mbtn(em,t,s,f,id,gold){const b=H('button','mbtn'+(gold?' gold':''),`<span class="ball">R</span><span><span class="em">${em}</span>${t}<small>${s}</small></span>`);if(id)b.id=id;b.onclick=f;return b;}
function menu(p){topbar();if(window.__restOpt){window.__restOpt();window.__restOpt=null;}fondo('plato');menuPag=p||(menuPag==='titulo'?'titulo':'inicio');cam('menu');clearUI();menuEl.classList.remove('hidden');menuEl.style.background='transparent';
  if(menuPag==='titulo'){menuEl.innerHTML=`<div class="title" id="tit"><img class="tlogo" style="visibility:hidden" src="${LG(TVO.opts.logo)||'img/logo.png'}" alt="Rueda la letra"><div class="tsub">EL JUEGO · 3D</div><div class="ttap">Toca para empezar</div></div>`;
    $('#tit').onclick=()=>{sfx('sintonia',.6);menu('inicio');};return;}
  menuEl.innerHTML=`<div class="mbox"><div class="logo"><img src="img/logo.png" alt="Rueda la letra"><button class="mtag" id="m-edicion">🏆 ${esc(EDIC[edic][0])}</button></div><div class="col" id="mcol"></div></div>`;
  menuEl.querySelectorAll('img[src="img/logo.png"]').forEach(i=>i.src=LG(TVO.opts.logo)||'img/logo.png');const col=$('#mcol');const back=()=>{const b=H('button','tbtn back','← Volver');b.id='mback';b.onclick=()=>menu('inicio');return b;};
  $('#m-edicion').onclick=()=>{edic=(edic+1)%EDIC.length;localStorage.rl_edic=edic;menu('inicio');};
  if(menuPag==='inicio'){col.append(mbtn('🎡','Rueda la Letra 2.0 · Programa completo','v2.9 · Plató Roblox, cortinilla animada fiel de Con dos palabras, humor en La Oportunidad, Kara Sevda y público a tope · 🆕 INVENTADO',()=>{menuEl.classList.add('hidden');window.RLL20.programa();},'m-rll20',1),...(OPT.tienda===true&&window.RL29?[mbtn('🛍️','Tienda de monedas · 🪙 '+window.RL29.monedas(),'Estilo Gossip Harbor · Sin dinero real · 🆕 INVENTADO',()=>window.RL29.abrirTienda(),'m-tienda',1)]:[]),...(OPT.multijugador===true&&window.RL29?[mbtn('👥','Multijugador (elige concursantes)','2 a 4 jugadores por turnos · Carlos dice vuestros nombres (Piper es_ES) · 🆕 INVENTADO',()=>window.RL29.abrirMultijugador(),'m-multi')]:[]),...(window.RLN?[mbtn('✍️','Escribe tus nombres','Como en Buzz!: pon los nombres de los concursantes y los famosos. Carlos los dirá con su voz y saldrán en los rótulos',()=>{window.__abrirNombres=1;menu('opciones');},'m-nombres')]:[]),...(OPT.presentador!==false?[mbtn('🎙️','Modo Presentador (por voz)','Tú eres el presentador: habla y el programa reacciona. Saludos, preguntas, «¡Correcto!», «¡Fallo!», «vamos a La Rueda», «publicidad», «siguiente prueba», «recuento», «hasta mañana»',()=>{menuEl.classList.add('hidden');window.RLL20.presentador();},'m-pres')]:[]),mbtn('⭐','Mejores momentos','Clips cortos del programa 3D: la puerta, la cabecera de La Rueda, el casting, el bote… con comentario',()=>{menuEl.classList.add('hidden');window.RLL20.momentos();},'m-mm'),mbtn('📺','Promos','Las autopromos de Rueda la Letra (casting, «el único», La Rueda, las pruebas…)',()=>{menuEl.classList.add('hidden');window.RLL20.promos();},'m-promos'),mbtn('📺','Programas del canal de Iker','1 programa completo en 480p · Carlos los comenta con Piper es_ES · 🆕 INVENTADO',()=>window.RLL193.show(),'m-programas193',1),mbtn('🎮','Jugar','Programa completo, cada prueba suelta…',()=>menu('jugar'),'m-jugar'),...R16().botones(),mbtn('⚙️','Opciones','Sonido, normas sorpresa, dificultad, logos…',()=>menu('opciones'),'m-opciones'),
      mbtn('📜','La historia de Rueda la letra','Lo que sabemos del programa por los vídeos',()=>EX().historiaVideo(),'m-historia'),mbtn('📖','Cómo se juega','Las reglas del concurso',()=>menu('reglas'),'m-reglas'),mbtn('🎬','Créditos','Quién lo ha hecho y de dónde sale el audio',()=>menu('creditos'),'m-creditos'),
      mbtn('🎁','Modo Sorpresa','Extra: normas locas, eventos, logros y reto diario',()=>menu('sorpresa'),'m-sorpresa'),mbtn('⭐','Lo mejor de Rueda la letra','Mejores pruebas, la final, el especial y el museo',()=>menu('lomejor'),'m-lomejor',1),
      mbtn('🌟','Los mejores momentos','Resumen en 3D del programa del 11/10/2026',()=>{menuEl.classList.add('hidden');EX().momentos();},'m-momentos'),
      mbtn('🎞️','Recreaciones e historias','La cabecera y la puerta del logo en 3D, y la historia del programa',()=>menu('recreaciones'),'m-recreaciones'),
      mbtn('🏛️','Museo de Rueda la letra','Pasea en 3D por el logo, las pruebas, los atriles y la rueda',()=>museo(),'m-museo',1),
      mbtn('📱','App clásica','El programa completo como en la tele: sin normas sorpresa ni pruebas inventadas',()=>{const a=OPT.sorpresa,b=OPT.inventadas;OPT.sorpresa=false;OPT.inventadas=false;window.__restOpt=()=>{OPT.sorpresa=a;OPT.inventadas=b;};correr(MODOS.programa);},'m-clasica',1),
      mbtn('📣','Promos','Promos 3D con Carlos Sobera: esta noche, gran anuncio, casting…',()=>EX().escena('promos'),'m-promos'),
      mbtn('🎤','Promos de Carlos','Carlos Sobera presenta Rueda la letra en el plató: próximo programa, bote, especiales',()=>EX().escena('promosAdrian'),'m-promosadrian'),
      mbtn('📺','Publicidad','Pausa: anuncios inventados y cortinillas',()=>EX().escena('publicidad'),'m-publicidad'),
      mbtn('🕵️','Cámara oculta','Bromas a Carlos en el plató… ¡Inocente, inocente!',()=>EX().escena('camara'),'m-camara'),
      mbtn('🎬','Tomas falsas','Lapsus, ruedas impacientes y «¡Repetimos!»',()=>EX().escena('tomas'),'m-tomas'),
      mbtn('🎥','Fuera de cámaras','Maquillaje, ensayos, técnicos y la pausa',()=>EX().escena('fuera'),'m-fuera'),
      mbtn('🚶','Paseo','Pasea por el plató y entre el público',()=>EX().paseo(),'m-paseo'),
      mbtn('📝','Casting','Apúntate y sal como concursante en las partidas',()=>menu('casting'),'m-casting'),
      mbtn('💰','Elige los valores','Elige el bote con el que empieza La rueda',()=>menu('valores'),'m-valores'),
      mbtn('🎥','Cámara libre','Vuela por el plató y graba tu toma',()=>EX().libre(),'m-libre'),
      mbtn('📰','Rueda la letra Noticias','Telediario 3D: titulares, deportes y el tiempo',()=>EX().noticias(),'m-noticias'));}
  if(menuPag==='recreaciones'){col.append(H('h2','','🎞️ Recreaciones e historias'),mbtn('▶','La cabecera en 3D','Recreación plano a plano, con el audio original',async()=>{menuEl.classList.add('hidden');await clip('cabecera');menu('recreaciones');},'r-cab'),mbtn('🚪','La puerta del logo en 3D','La pantalla del logo se abre antes de La rueda',async()=>{menuEl.classList.add('hidden');await clip('puerta');menu('recreaciones');},'r-puerta'),mbtn('📜','La historia del programa','Lo que sabemos por los vídeos de Iker',()=>menu('historia'),'r-hist'),back());}
  if(menuPag==='casting'){col.className='col text';col.append(H('h2','','📝 Casting'),H('div','mtext','<p>Escribe tu nombre: saldrás así en las partidas.</p>'));const r=H('div','orow',`<label>🙂 Nombre</label><input id="c-nombre" maxlength="14" value="${esc(OPT.nombre)}" style="font:800 16px F;width:9em;border-radius:10px;border:2px solid #8fc4ff;background:#071a5c;color:#fff;padding:4px 8px"><button class="tbtn sel" id="c-ok">¡Apuntarme!</button>`);col.appendChild(r);
    r.querySelector('#c-ok').onclick=()=>{OPT.nombre=r.querySelector('input').value.trim()||'Iker';guardar();sfx('aplausos',.6);r.querySelector('#c-ok').textContent='✔ ¡Apuntado, '+OPT.nombre+'!';};col.appendChild(back());}
  if(menuPag==='valores'){col.className='col text';col.append(H('h2','','💰 Elige los valores'),H('div','mtext','<p>Bote actual: <b>'+bote().toLocaleString('es-ES')+' €</b>. Elige con cuánto empieza:</p>'));const r=H('div','orow','<label>Bote</label>'+[200000,250000,500000,626000,1000000].map(v=>`<button class="tbtn" data-v="${v}">${v.toLocaleString('es-ES')} €</button>`).join(''));col.appendChild(r);
    r.querySelectorAll('button').forEach(b=>b.onclick=()=>{localStorage.rl_bote=b.dataset.v;menu('valores');});col.appendChild(back());}
  if(menuPag==='historia'){col.className='col text';col.append(H('h2','','📜 La historia de Rueda la letra'),H('div','mtext',`<p><b>Rueda la letra</b> es un concurso de <b>Telecinco</b> presentado por <b>Carlos Sobera</b>.</p>
<p>Juegan dos equipos, uno <b>turquesa</b> y otro <b>morado</b>, en atriles sobre una tarima de cristal frente a la gran pantalla del logo.</p>
<p>Pruebas del programa: <b>La oportunidad</b>, <b>¡He dicho!</b>, <b>Cantando espero</b>, <b>Con dos palabras</b> y <b>Palabras ocultas</b>. Al final, la pantalla del logo se abre como una puerta y se juega <b>La rueda</b>, de la A a la Z.</p>
<p>Programas de los vídeos de Iker: <b>20/09/2026</b> (#RuedaLaLetra14) y <b>11/10/2026</b> (#RuedaLaLetra35).</p>`),back());}
  if(menuPag==='lomejor'){col.append(H('h2','','⭐ Lo mejor de Rueda la letra'),mbtn('▶','Ver el especial completo','La cabecera y la puerta del logo en 3D',async()=>{menuEl.classList.add('hidden');await clip('cabecera');await clip('puerta');menu('lomejor');},'lm-todo'),mbtn('🏅','Las mejores pruebas','Juega una prueba del programa al azar',()=>correr(MODOS[['hedicho','cantando','condos','ocultas'][Math.floor(Math.random()*4)]]),'lm-pruebas'),mbtn('🔵','La mejor final','La rueda, tras la puerta del logo',()=>correr(MODOS.rueda),'lm-final'),mbtn('🏛️','El museo','Sala 3D del programa',()=>museo(),'lm-museo'),back());}
  else if(menuPag==='jugar'){col.append(H('h2','','🎮 Jugar'),mbtn('📺','Programa completo 2.0','Como en Telecinco: Oportunidad, equipos, bote, 4 pruebas con recuentos y La Rueda',()=>{menuEl.classList.add('hidden');window.RLL20.programa();},'j-programa'),mbtn('🎤','Responder por voz: '+(window.RLL20&&window.RLL20.vozOn()?'SÍ':'NO'),'Contesta con tu voz en todas las pruebas (micrófono)',()=>{window.RLL20.toggleVoz();menu('jugar');},'j-voz'),mbtn('💬','Chat del plató','Habla con Carlos, Lorena y Fran',()=>{menuEl.classList.add('hidden');window.RLL20.chat();},'j-chat'),mbtn('📼','Programa clásico 1.9','La versión anterior del programa completo',()=>correr(MODOS.programa19),'j-programa19'),
      H('h3','','🏋️ Entrenamiento · cada prueba con todo lo del Programa completo 2.0'),mbtn('🎯','La oportunidad','10 letras, 5 segundos, rebote',()=>{if(window.RLL20&&window.RLL20.entreno){menuEl.classList.add('hidden');window.RLL20.entreno('oportunidad');}else correr(MODOS.oportunidad);},'j-oportunidad'),mbtn('💬','¡He dicho!','¿Qué famoso lo dijo?',()=>{if(window.RLL20&&window.RLL20.entreno){menuEl.classList.add('hidden');window.RLL20.entreno('hedicho');}else correr(MODOS.hedicho);},'j-hedicho'),
      mbtn('🎵','Cantando espero','Pulsa y adivina la canción',()=>{if(window.RLL20&&window.RLL20.entreno){menuEl.classList.add('hidden');window.RLL20.entreno('cantando');}else correr(MODOS.cantando);},'j-cantando'),mbtn('✌️','Con dos palabras','Apuesta y adivina con pistas de dos palabras',()=>{if(window.RLL20&&window.RLL20.entreno){menuEl.classList.add('hidden');window.RLL20.entreno('condos');}else correr(MODOS.condos);},'j-condos'),
      mbtn('🧩','Palabras ocultas','Forma palabras con 16 sílabas',()=>{if(window.RLL20&&window.RLL20.entreno){menuEl.classList.add('hidden');window.RLL20.entreno('ocultas');}else correr(MODOS.ocultas);},'j-ocultas'),mbtn('🔵','La rueda','La final: de la A a la Z',()=>{if(window.RLL20&&window.RLL20.entreno){menuEl.classList.add('hidden');window.RLL20.entreno('rueda');}else correr(MODOS.rueda);},'j-rueda'),
      mbtn('🔀','Letras locas','Inventada: ordena las letras',()=>correr(MODOS.locas),'j-locas'),mbtn('🕳️','Palabra a medias','Inventada: rellena los huecos',()=>correr(MODOS.medias),'j-medias'),mbtn('🎁','Modo Sorpresa','¡Nuevo! Pruebas inventadas y '+NMS.length.toLocaleString('es-ES')+' normas locas',()=>menu('sorpresa'),'j-sorpresa'),back());}
  else if(['sorpresa','mspruebas','msnormas','mslogros'].includes(menuPag)){menuMS(col,menuPag,back);}
  else if(menuPag==='reglas'){col.className='col text';col.append(H('h2','','📖 Reglas'),H('div','mtext',`
<p><b>La oportunidad.</b> Es la repesca: tú eres el nuevo aspirante y juegas contra quien perdió en el programa anterior. Quien gane ocupa el atril azul. Diez letras seguidas del abecedario, una definición por letra y cinco segundos para responder desde que se termina de leer (puedes escribir mientras se lee). Si fallas o se acaba el tiempo, hay <b>rebote</b> para el rival; si acierta el rebote, suma el punto y sigue en su turno natural. Gana el primero que llega a <b>seis aciertos</b>.</p>
<p><b>¡He dicho!</b> Aparecen diez famosos y se leen diez frases. Toca el famoso que dijo cada frase. 90 segundos. Cada acierto es <b>1 segundo</b> para tu equipo y, si aciertas las diez, <b>5 segundos extra</b>.</p>
<p><b>Cantando espero.</b> Suena una canción y tienes 15 segundos. Los 5 primeros son solo para un equipo (el que va ganando en la primera canción; en la siguiente se cambia). Pulsa y elige el título. Si fallas, rebote. Cada acierto, <b>5 segundos</b>.</p>
<p><b>Con dos palabras.</b> Tres rondas con 12 palabras. Apuesta cuántas vas a adivinar; juega quien apuesta más. Tu famoso te da pistas de solo dos palabras y tienes 30 segundos. Si llegas a lo apostado, <b>5 segundos</b> para tu equipo; si no, para el otro.</p>
<p><b>Palabras ocultas.</b> Un panel de 16 sílabas desordenadas. Te leo una definición y tocas las sílabas en orden para formar la palabra, aunque estén separadas. 90 segundos, <b>1 segundo</b> por acierto.</p>
<p><b>La rueda.</b> 25 letras (como en la tele, sin K ni W; en Opciones puedes jugar con 27). Tienes <b>85 segundos más los acumulados</b> por tu equipo. Si aciertas, sigues; si dices <b>Paso</b>, se para tu reloj y juega el rival; si fallas, la letra se pone roja y cambia el turno. Si completas la rueda, te llevas el bote. Si no, gana quien más acierte y, si empatáis, quien menos falle.</p>
<p><b>Pruebas inventadas</b> (no salen en la tele; se activan en Opciones): <b>Letras locas</b> (ordena las letras desordenadas de la respuesta) y <b>Palabra a medias</b> (completa la palabra con huecos). 60 segundos y 1 segundo por acierto. Si están activadas, se juegan antes de La rueda; si no, el programa es igual que en la tele.</p>\n<p><b>Normas sorpresa</b> (si están activadas): a veces, antes de una prueba, aparece una norma especial: reloj generoso, segundos dobles, comodín o letra de oro.</p>`),back());}
  else if(menuPag==='opciones'){col.className='col text';col.append(H('h2','','⚙️ Opciones'));
    let tgt=null;const row=(lab,html)=>{const r=H('div','orow','<label>'+lab+'</label>'+html);(tgt||col).appendChild(r);return r;};
    const tog=(lab,key,id)=>{const r=row(lab,`<button class="tbtn ${OPT[key]?'sel':''}" id="${id}">${OPT[key]?'Sí':'No'}</button>`);r.querySelector('button').onclick=e=>{OPT[key]=!OPT[key];guardar();e.target.className='tbtn '+(OPT[key]?'sel':'');e.target.textContent=OPT[key]?'Sí':'No';};};
    tog('🎁 Normas sorpresa','sorpresa','o-sorpresa');tog('💬 Subtítulos','subs','o-subs');tog('🆕 Pruebas inventadas en el programa completo (No = como en la tele)','inventadas','o-inventadas');
    const ch=(lab,key,vals,id)=>{const r=row(lab,vals.map(([v,t])=>`<button class="tbtn ${OPT[key]==v?'sel':''}" data-v="${v}">${t}</button>`).join(''));r.id=id;r.querySelectorAll('button').forEach(b=>b.onclick=()=>{OPT[key]=isNaN(+b.dataset.v)?b.dataset.v:+b.dataset.v;guardar();r.querySelectorAll('button').forEach(z=>z.className='tbtn '+(z===b?'sel':''));if(key==='calidad'){P.setCalidad(OPT.calidad);resize();}});};
    const ruedaPic=n=>{const c=document.createElement('canvas');c.width=c.height=120;const g=c.getContext('2d');g.fillStyle='#0a2fa8';g.fillRect(0,0,120,120);for(let i=0;i<n;i++){const a=i/n*6.283-1.57;g.fillStyle=i%2?'#ff5cf0':'#3af0ff';g.beginPath();g.arc(60+Math.cos(a)*44,60+Math.sin(a)*44,5.5,0,7);g.fill();}g.fillStyle='#fff';g.font='900 30px Arial';g.textAlign='center';g.fillText(n,60,70);return c.toDataURL();};
    const sec=H('div','ocard','<h3>🔵 Letras de la rueda</h3><div class="ocards">'+[[25,'La de la tele (por defecto)','25 letras, como en el programa'],[27,'La larga','27 letras (con K y W)']].map(([v,t,d])=>`<button class="opic ${OPT.letras==v?'sel':''}" data-v="${v}" id="o-letras-${v}">${OPT.letras==v?'<i>✔</i>':''}<img src="${ruedaPic(v)}"><b>${t}</b><span>${d}</span></button>`).join('')+'</div>');col.appendChild(sec);
    sec.querySelectorAll('.opic').forEach(b=>b.onclick=()=>{OPT.letras=+b.dataset.v;guardar();menu('opciones');});
    const vr=(lab,on,vol,id)=>{const r=row(lab,`<button class="tbtn ${OPT[on]!==false?'sel':''}" id="${id}">${OPT[on]!==false?'Sí':'No'}</button><input type="range" min="0" max="1" step="0.1" value="${OPT[vol]??1}">`);r.classList.add('ovol');
      r.querySelector('button').onclick=e=>{OPT[on]=OPT[on]===false;guardar();e.target.className='tbtn '+(OPT[on]!==false?'sel':'');e.target.textContent=OPT[on]!==false?'Sí':'No';};r.querySelector('input').oninput=e=>{OPT[vol]=+e.target.value;guardar();};};
    ch('📰 Cabecera de Noticias','notCab',[[1,'🌍 Globo'],[2,'🌃 Ciudad'],[3,'🗞️ Titulares']],'o-notcab');{const r=H('div','orow','<label>🎼 Sintonía de Noticias</label>'+[[4,'Sintonía de Federico'],[1,'Clásica'],[2,'Moderna'],[3,'Informativa']].map(([v,t])=>`<button class="tbtn ${(OPT.notSin||4)==v?'sel':''}" data-v="${v}">${t}</button>`).join(''));r.id='o-notsin';col.appendChild(r);let st=null;r.querySelectorAll('button').forEach(b=>b.onclick=()=>{OPT.notSin=+b.dataset.v;guardar();r.querySelectorAll('button').forEach(z=>z.className='tbtn '+(z===b?'sel':''));if(st)st();st=EX().sintonia(OPT.notSin,6);});}
    vr('🔊 Efectos','efectosOn','musica','o-efectos');vr('👏 Público','publicoOn','publico','o-publico');
    {const s2=H('div','ocard o20','<h3>🎡 Rueda la Letra 2.0</h3>');col.appendChild(s2);tgt=s2;
     tog('🎙️ Voces del programa real (No = voces del juego; los efectos y la música siempre son los reales)','vocesReales','o-vocesreales');
     const sl3=(lab,key,id)=>{const r=row(lab,`<input type="range" min="0" max="1" step="0.05" value="${OPT[key]??1}">`);r.id=id;r.classList.add('ovol');r.querySelector('input').oninput=e=>{OPT[key]=+e.target.value;guardar();};};
     sl3('🎼 Volumen de la música','volMusica','o-volmus');sl3('💥 Volumen de los efectos','volSfx','o-volsfx');sl3('🗣️ Volumen de las voces','voz','o-volvoz');
     ch('🖥️ Calidad gráfica','calidad',[['baja','Baja (Redmi A2)'],['media','Media'],['alta','Alta']],'o-cal');
     ch('😂 Comentarios del plató','comentarios',[['poco','Poco'],['normal','Normal'],['mucho','Mucho']],'o-coment');
     tog('🎤 Modo Presentador (beta) en el menú','presentador','o-pres');tog('📺 Publicidad entre pruebas (una promo, se puede saltar)','publicidad','o-pub');
     tog('🛍️ Tienda de monedas estilo Gossip Harbor (sin dinero real · 🆕 INVENTADO)','tienda','o-tienda');
     tog('👥 Multijugador eligiendo concursantes (🆕 INVENTADO)','multijugador','o-multi');
     {const er=row('🎉 Especial decorado del plató (🆕 INVENTADO)',[['normal','Normal'],['navidad','🎄 Navidad'],['halloween','🎃 Halloween'],['verano','☀️ Verano'],['nochevieja','🎆 Nochevieja']].map(([v,t])=>`<button class="tbtn ${(OPT.especial||'normal')===v?'sel':''}" data-v="${v}">${t}</button>`).join(''));er.id='o-especial';
      er.querySelectorAll('button').forEach(b=>b.onclick=()=>{OPT.especial=b.dataset.v;guardar();er.querySelectorAll('button').forEach(z=>z.className='tbtn '+(z===b?'sel':''));if(window.RL29)window.RL29.aplicarEspecial(OPT.especial);});}
     ch('🧩 Dificultad de las pistas','pistas',[['facil','Fácil'],['normal','Normal'],['dificil','Difícil']],'o-pistas');
     ch('⏱️ Duración del programa','duracion',[['corto','Corto'],['normal','Normal'],['completo','Completo']],'o-dur');
     {const bi=row('💰 Bote · ahora <b id="o-boteahora" style="white-space:nowrap">'+bote().toLocaleString('es-ES')+' €</b><br><small style="font-size:.7em;opacity:.8">+6.000 € por programa sin ganador</small>',[['real','Bote actual del programa real (626.000 €)'],['primero','Desde el primer programa (200.000 €)']].map(([v,t])=>`<button class="tbtn ${(OPT.boteIni||'primero')===v?'sel':''}" data-v="${v}">${t}</button>`).join(''));bi.id='o-boteini';
      bi.querySelectorAll('button').forEach(b=>b.onclick=()=>{OPT.boteIni=b.dataset.v;guardar();localStorage.rl_bote=boteIni();localStorage.rl_bote_v='21';bi.querySelectorAll('button').forEach(z=>z.className='tbtn '+(z===b?'sel':''));const e=bi.querySelector('#o-boteahora');if(e)e.textContent=bote().toLocaleString('es-ES')+' €';});}
     {/* 2.3: nombres de concursantes e invitados (por defecto, los reales) */
      const RL=window.RLN;if(RL){const nb=row('👥 Nombres de concursantes e invitados<br><small style="font-size:.7em;opacity:.8">Rótulos y voz de Carlos</small>',[['reales','Reales (los del programa)'],['inventados','Inventados 🆕'],['propios','✍️ Escribe tus nombres']].map(([v,t])=>`<button class="tbtn ${RL.modo()===v?'sel':''}" data-v="${v}">${t}</button>`).join(''));nb.id='o-nombres';
       const pan=document.createElement('div');pan.id='o-nombres-pan';pan.style.cssText='display:none;grid-column:1/-1;background:#1a0c5a;border:2px solid #8fe6fa;border-radius:14px;padding:10px;margin:4px 0 8px';
       const pro=RL.propios();pan.innerHTML='<div style="font:800 15px F;margin-bottom:6px">✍️ Escribe los nombres (como en Buzz!). Carlos los dirá con su voz.</div>'+RL.ROLES.map(r=>`<label style="display:flex;align-items:center;gap:6px;margin:4px 0;font:700 13px F"><span style="flex:0 0 11em">${esc(r.q)}</span><input data-k="${r.k}" maxlength="24" placeholder="${esc(r.real)}" value="${esc(pro[r.k]||'')}" style="font:800 15px F;width:10em;border-radius:10px;border:2px solid #8fc4ff;background:#071a5c;color:#fff;padding:3px 8px"><button class="tbtn" data-gen="${r.k}" title="Chico o chica (Carlos dirá «Bienvenido» o «Bienvenida»)" style="min-width:4.6em"></button><button class="tbtn" data-oir="${r.k}" title="Oír a Carlos">🔊</button></label>`).join('')+'<div id="o-nombres-est" style="font:700 12px F;opacity:.85;margin-top:4px"></div>';
       nb.after(pan);const est=pan.querySelector('#o-nombres-est');
       const guardaP=()=>{const o={};pan.querySelectorAll('input[data-k]').forEach(i=>o[i.dataset.k]=i.value);RL.setPropios(o);};
       const pintaG=()=>pan.querySelectorAll('button[data-gen]').forEach(b=>{const k=b.dataset.gen;const n=(RL.propios()[k]);const g=n?RL.genero(k):RL.ROLES.find(r=>r.k===k).g;b.textContent=(g==='f'?'♀ Ella':'♂ Él');b.style.opacity=n?1:.45;b.disabled=!n;});
       pan.querySelectorAll('input[data-k]').forEach(i=>i.oninput=()=>{RL.setGenero(i.dataset.k,null);guardaP();pintaG();});
       pan.querySelectorAll('input[data-k]').forEach(i=>i.onchange=()=>{if(i.value.trim()){const b=pan.querySelector(`button[data-oir="${i.dataset.k}"]`);b&&b.click();}});/* al terminar de escribir, Carlos dice el nombre */
       pan.querySelectorAll('button[data-gen]').forEach(b=>b.onclick=()=>{guardaP();const k=b.dataset.gen;RL.setGenero(k,RL.genero(k)==='f'?'m':'f');pintaG();});pintaG();
       pan.querySelectorAll('button[data-oir]').forEach(b=>b.onclick=async()=>{guardaP();const k=b.dataset.oir;const n=(RL.propios()[k])||RL.ROLES.find(r=>r.k===k).real;if(!window.RLPiper){est.textContent='Voz no disponible';return;}est.textContent='Carlos está preparando la voz…';try{const u=await RLPiper.decir(`¡${n}! ${(RL.propios()[k]?RL.genero(k):RL.ROLES.find(r=>r.k===k).g)==='f'?'Bienvenida':'Bienvenido'} a Rueda la Letra.`);const a=new Audio(u);a.volume=OPT.voz??1;a.play();est.textContent='🔊 '+n;}catch(e){est.textContent='No se ha podido generar la voz en este móvil';}});
       const pinta=()=>{pan.style.display=RL.modo()==='propios'?'block':'none';nb.querySelectorAll('button').forEach(z=>z.className='tbtn '+(z.dataset.v===RL.modo()?'sel':''));};
       nb.querySelectorAll('button').forEach(b=>b.onclick=()=>{RL.setModo(b.dataset.v);pinta();});pinta();
       if(window.__abrirNombres){window.__abrirNombres=0;RL.setModo('propios');pinta();const d=nb.closest('details');if(d)d.open=true;setTimeout(()=>{nb.scrollIntoView({block:'start'});const i=pan.querySelector('input[data-k]');try{i&&i.focus({preventScroll:true});}catch(e){}},80);}}}
     const np=row('#️⃣ Número de programa (#RuedaLaLetraNN)',`<input id="o-numprog" type="number" min="1" max="999" value="${+OPT.numProg||66}" style="font:800 16px F;width:5em;border-radius:10px;border:2px solid #8fe6fa;background:#2a1070;color:#fff;padding:4px 8px">`);np.querySelector('input').oninput=e=>{const v=Math.max(1,Math.min(999,Math.round(+e.target.value||66)));OPT.numProg=v;guardar();};
     tgt=null;}
    const mas=document.createElement('details');mas.className='omas';mas.id='o-mas';mas.innerHTML='<summary>⚙️ Más opciones (rival, gráficos, voz, tu nombre, bote, logos…)</summary>';col.appendChild(mas);
    tgt=mas;{
    ch('🤖 Rival','dif',[['facil','Fácil'],['normal','Normal'],['dificil','Difícil']],'o-dif');
    const sl2=(lab,key)=>{const r=row(lab,`<input type="range" min="0" max="1" step="0.1" value="${OPT[key]}">`);r.querySelector('input').oninput=e=>{OPT[key]=+e.target.value;guardar();};};sl2('🗣️ Voz','voz');
    const nr=row('🙂 Tu nombre',`<input id="o-nombre" maxlength="14" value="${esc(OPT.nombre)}" style="font:800 16px F;width:9em;border-radius:10px;border:2px solid #8fc4ff;background:#071a5c;color:#fff;padding:4px 8px">`);nr.querySelector('input').oninput=e=>{OPT.nombre=e.target.value.trim()||'Iker';guardar();};
    const rb=row('💰 Bote actual: '+bote().toLocaleString('es-ES')+' €','<button class="tbtn">Reiniciar</button>');rb.querySelector('button').onclick=()=>{localStorage.rl_bote=boteIni();localStorage.rl_bote_v='21';menu('opciones');};
    const rb2=row('📺 Rótulos de TV y logos','<button class="tbtn" id="o-logos">Cambiar ▶</button>');rb2.querySelector('button').onclick=()=>menu('logos');
    }
    col.appendChild(back());}
  else if(menuPag==='logos'){col.className='col text';col.append(H('h2','','📺 Rótulos de TV y logos'));const pn=H('div');col.appendChild(pn);
    TVO.panel(pn,{onLogo:(k,id)=>{if(k==='logo')logoImg.src=LG(id)||'img/logo.png';}});
    const bk=H('button','tbtn back','← Volver');bk.id='mback';bk.onclick=()=>menu('opciones');col.appendChild(bk);}
  else if(menuPag==='creditos'){col.className='col text';col.append(H('h2','','🎬 Créditos'),H('div','mtext',`
<p><b>Rueda la letra 2.4</b> (base 1.0) · Creado por <b>Ikeriano</b>. Recreación hecha con Grok Bot.</p><p><b>2.4:</b> el programa actúa como la emisión real (Programa 33): público del plató animado que aplaude, ríe y se levanta; La Oportunidad hasta 6 aciertos; ¡He dicho! a 1 segundo por acierto con repaso de frases; fórmulas reales de recuento y despedida.</p>
<p>Basado en el concurso <b>Rueda la letra</b> de Telecinco (2026), presentado por Carlos Sobera. Juego de fans, sin relación oficial con Mediaset ni Bulldog TV.</p>
<p><b>Música y efectos:</b> recortados tal cual del programa del 11/10/2026 (sintonía, cabeceras, fondos, acierto, fallo, cambio de turno, aplausos, despedida y tres canciones de «Cantando espero»).</p>
<p><b>Voces:</b> las frases nuevas del presentador, las definiciones y las pistas son <b>voz TTS</b> (Piper: es_ES-davefx y es_ES-sharvard). No se ha clonado ninguna voz. Tres frases cortas de Carlos Sobera («Correcto», «No, rebote», «Pasamos») son <b>audio original</b> recortado del programa y salen marcadas así.</p>
<p><b>Inventado para el juego:</b> el plató 3D (recreado de fotos y del vídeo), las cabeceras 3D, la cabecera y la puerta del logo recreadas en 3D plano a plano (con el audio original), el plató 3D de juego (plató, público, Cantando espero y rueda), los nombres de rivales y famosos, las preguntas, frases, pistas y paneles, y las normas sorpresa.</p>
<p><b>Rótulos de TV:</b> el #RuedaLaLetra, la mosca de Telecinco (recreada) y la autopromoción imitan la emisión; la autopromo anuncia los otros juegos de Ikeriano (se pueden quitar en Opciones).</p><p>Gráficos 3D con three.js. Fuentes Fredoka y Titan One (OFL).</p>`),back());}
  need({kind:'menu',pag:menuPag});}
window.__rlAtras=()=>{if(!menuEl.classList.contains('hidden')){if(menuPag!=='inicio'&&menuPag!=='titulo'){menu('inicio');return true;}return false;}salir();return true;};
addEventListener('error',e=>window.__ERR.push(String(e.message)));addEventListener('unhandledrejection',e=>{if(e.reason!==ABORT)window.__ERR.push('rej:'+String(e.reason&&e.reason.stack||e.reason));});
Promise.all([document.fonts.load('900 40px T'),document.fonts.load('700 20px F')]).catch(()=>{}).finally(()=>{menu('titulo');window.__LISTO=true;});
;try{R16().boot();}catch(e){window.__ERR.push('r16 '+e);}

crearProgramas193({SET,clearUI,menuEl,menu,tv,setCab:v=>cabOn=v,setOv:v=>setOv=v,initScreen:()=>R16(),stop:()=>{bedOff();stopVoz();}});

window.__RLG={nuevo,cabecera,clip,clearUI,rueda,ruedaMS,menu:p=>menu(p),ocultarMenu:()=>{menuEl.classList.add('hidden');clearUI();}};
