/* Rueda la Letra 2.3 · voz de Carlos generada en el móvil con Piper es_ES (davefx-medium) en WebAssembly.
   Se usa solo para las frases que dicen un nombre escrito por el jugador. Caché en IndexedDB. */
(function(){
const BASE='tts/';/* ONNX Runtime Web 1.20 necesita WebAssembly SIMD (WebView/Chrome ≥ 91; en ARM de 32 bits V8 lo hace con NEON) */
const SIMD=(()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]));}catch(e){return false;}})();let ortP=null,sesP=null,phP=null;const memo=new Map();
function loadScript(src){return new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>ko(new Error('no carga '+src));document.head.appendChild(s);});}
function ort(){return ortP||(ortP=loadScript(BASE+'ort.wasm.min.js').then(()=>{const o=window.ort;o.env.wasm.wasmPaths=new URL(BASE,location.href).href;o.env.wasm.numThreads=1;o.env.wasm.proxy=false;return o;}));}
function sesion(){return sesP||(sesP=ort().then(o=>o.InferenceSession.create(BASE+'carlos.onnx',{executionProviders:['wasm'],graphOptimizationLevel:'all'})));}
function phon(){return phP||(phP=loadScript(BASE+'piper_phonemize.js'));}
async function ids(text){await phon();return new Promise(async(ok,ko)=>{try{const m=await window.createPiperPhonemize({print:d=>{try{ok(JSON.parse(d).phoneme_ids);}catch(e){ko(e);}},printErr:e=>{},locateFile:u=>BASE+(u.endsWith('.wasm')?'piper_phonemize.wasm':u.endsWith('.data')?'piper_phonemize.data':u)});m.callMain(['-l','es','--input',JSON.stringify([{text:text.trim()}]),'--espeak_data','/espeak-ng-data']);}catch(e){ko(e);}});}
function wav(pcm,sr){const n=pcm.length,b=new ArrayBuffer(44+n*2),v=new DataView(b);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
 let mx=0;for(let i=0;i<n;i++)mx=Math.max(mx,Math.abs(pcm[i]));const g=mx>0?Math.min(4,.9/mx):1;
 w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){const s=Math.max(-1,Math.min(1,pcm[i]*g));v.setInt16(44+i*2,s<0?s*32768:s*32767,true);}return new Blob([b],{type:'audio/wav'});}
const DB=()=>new Promise((ok,ko)=>{const r=indexedDB.open('rl_voz',1);r.onupgradeneeded=()=>r.result.createObjectStore('w');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error);});
async function dbGet(k){try{const d=await DB();return await new Promise(ok=>{const q=d.transaction('w').objectStore('w').get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null);});}catch(e){return null;}}
async function dbPut(k,v){try{const d=await DB();d.transaction('w','readwrite').objectStore('w').put(v,k);}catch(e){}}
async function synthBlob(text){const key='c1|'+text;let b=await dbGet(key);if(b)return b;
 const t0=performance.now();const [o,s,ph]=await Promise.all([ort(),sesion(),ids(text)]);
 const feeds={input:new o.Tensor('int64',BigInt64Array.from(ph.map(BigInt)),[1,ph.length]),input_lengths:new o.Tensor('int64',BigInt64Array.from([BigInt(ph.length)]),[1]),scales:new o.Tensor('float32',Float32Array.from([.6,1.0,.8]),[3])};
 const out=await s.run(feeds);const pcm=out.output.data;b=wav(pcm,22050);window.__RLPiperLast={ms:Math.round(performance.now()-t0),seg:+(pcm.length/22050).toFixed(2)};dbPut(key,b);return b;}
window.RLPiper={_ids:t=>ids(t),
 simd:SIMD,
 async decir(text){if(!SIMD)throw new Error('WebAssembly SIMD no disponible en este WebView');if(!memo.has(text))memo.set(text,synthBlob(text).then(b=>URL.createObjectURL(b)).catch(e=>{memo.delete(text);throw e;}));return memo.get(text);},
 async preparar(lista,prog){let i=0;for(const t of lista){try{await this.decir(t);}catch(e){}prog&&prog(++i,lista.length);}},
 async disponible(){try{await sesion();await ids('hola');return true;}catch(e){console.warn('Piper WASM no disponible',e);return false;}}
};
})();
