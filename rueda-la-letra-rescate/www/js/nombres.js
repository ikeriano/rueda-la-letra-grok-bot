/* Rueda la Letra 2.3 · Nombres de concursantes e invitados: Reales (por defecto) / Inventados 🆕 / Escritos por el jugador (estilo Buzz!) */
(function(){
const ROLES=[
 {k:'diego',  q:'Aspirante (equipo turquesa)', real:'Diego',            inv:'Rubén',        g:'m'},
 {k:'sara',   q:'Rival en La Oportunidad',    real:'Sara Tendero',     inv:'Marta Llorente',g:'f'},
 {k:'fran',   q:'Campeón (equipo morado)',  real:'Fran',             inv:'Nacho',        g:'m'},
 {k:'lorena', q:'Famosa · equipo morado',   real:'Lorena Castell',   inv:'Begoña Soler', g:'f'},
 {k:'alejandro',q:'Famoso · equipo morado', real:'Alejandro Palomo', inv:'Tomás Vidal',  g:'m'},
 {k:'arian',  q:'Famosa · equipo turquesa',     real:'Arianna Aragón',   inv:'Alba Ortega',  g:'f'},
 {k:'rodrigo',q:'Famoso · equipo turquesa',     real:'Rodrigo Guirao',   inv:'Hugo Montes',  g:'m'}];
const BY=Object.fromEntries(ROLES.map(r=>[r.k,r]));
const get=(k,d)=>{try{return localStorage.getItem(k)??d;}catch(e){return d;}};
const set=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
const limpia=t=>String(t||'').replace(/[<>{}\[\]\\"]/g,'').replace(/\s+/g,' ').trim().slice(0,24);
const RLN={ROLES,
 modo(){const m=get('rl_nombres_modo','reales');return ['reales','inventados','propios'].includes(m)?m:'reales';},
 setModo(m){set('rl_nombres_modo',m);},
 propios(){try{return JSON.parse(get('rl_nombres_propios','{}'))||{};}catch(e){return {};}},
 setPropios(o){const c={};for(const r of ROLES){const v=limpia(o[r.k]);if(v)c[r.k]=v;}set('rl_nombres_propios',JSON.stringify(c));},
 activo(){return this.modo()!=='reales';},
 /* nombre completo del papel según la opción */
 n(k){const r=BY[String(k||'').toLowerCase()];if(!r)return k;const m=this.modo();if(m==='inventados')return r.inv;if(m==='propios'){const p=this.propios()[r.k];if(p)return p;}return r.real;},
 /* nombre de pila (para frases tipo «¡Dentro, Fran!») */
 pila(k){const r=BY[String(k||'').toLowerCase()];if(!r)return k;const m=this.modo();const full=this.n(k);if(m==='propios'&&this.propios()[r.k])return full;return full.split(' ')[0];},
 /* sustituye en un texto los nombres reales por los elegidos (completos primero, luego de pila) */
 texto(t){if(!this.activo()||!t)return t;let s=t;const tok=[];
  for(const r of ROLES){const parts=r.real.split(' ');const full=r.real;const pila=parts[0];
   if(parts.length>1)s=s.split(full).join('\u0001'+r.k+'\u0002F');
   const alt=r.k==='arian'?['Arianna','Ariana','Arián','Arian']:[pila];
   for(const a of alt)s=s.replace(new RegExp('(^|[^\\p{L}])'+a+'(?![\\p{L}])','gu'),(m0,pre)=>pre+'\u0001'+r.k+'\u0002P');}
  return s.replace(/\u0001(\w+)\u0002([FP])/g,(m0,k,t)=>t==='F'?this.n(k):this.pila(k));},
 etiqueta(){const m=this.modo();return m==='reales'?'Reales (los del programa)':m==='inventados'?'Inventados 🆕':'Escritos por ti';}
};

/* ---- 2.3 · género: los nombres escritos por el jugador deciden «Bienvenido/Bienvenida», «el campeón/la campeona»… ---- */
const sinT=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const FEM=new Set('carmen isabel raquel pilar rocio belen mercedes ines beatriz sol luz nieves consuelo dolores ruth esther ester miriam maite irene rosario montserrat montse mar abril iris ingrid lourdes ainhoa itziar maider amparo flor maribel nicole chloe zoe noemi elisabet lis ana eva rut judit edurne arantxa leire uxue iratxe yolanda remedios asuncion concepcion encarnacion begonya merce nuria anabel soledad paz pau? ariadna gisele raquel jasmin yasmin carmen'.split(' ').filter(x=>!x.endsWith('?')));
const MASC_A=new Set('luca borja josema joshua nikita elia sasha andrea? juancarlos garcia bautista isaias jeremias tobias matias zacarias elias josue'.split(' ').filter(x=>!x.endsWith('?')));
/* frases que cambian si el papel cambia de género: [papel, forma del programa, forma del otro género] */
const GEN={
 op_diego:[['diego','es muy tranquilo','es muy tranquila']],
 eq_aspirante:[['fran','frente a él','frente a ella'],['diego','el aspirante','la aspirante'],['diego','Bienvenido','Bienvenida']],
 bt3:[['diego','¿Estás nervioso?','¿Estás nerviosa?']],
 ru_pierde:[['diego','como un campeón','como una campeona']],
 ce_enfr:[['diego','nuestro aspirante','nuestra aspirante']],
 ko4:[['diego','tranquilo','tranquila']],
 op_sara:[['sara','¿nerviosa?','¿nervioso?']],
 eq_fran:[['fran','nuestro campeón','nuestra campeona']],
 op_no:[['fran','el campeón repite','la campeona repite']],
 eq_alejandro:[['alejandro','que viene vestido tan','que viene vestida tan']],
 eq_rodrigo:[['rodrigo','para verle mejor','para verla mejor']],
 ce_riv:[['lorena','la canta afinada','la canta afinado']],
 ce_par2:[['diego','nuestro aspirante','nuestra aspirante']],
 ce_riv3:[['fran','El campeón también','La campeona también']],
 op_diego_r:[['diego','salgo guapo','salgo guapa']],
 bt4:[['diego','Tranquilísimo','Tranquilísima']],
 op_sara_r:[['sara','¿Nerviosa yo?','¿Nervioso yo?'],['sara','de tranquila','de tranquilo']],
 bt1:[['fran','frito','frita']],
 pr_f_piensa0:[['fran','Campeón, campeón','Campeona, campeona']],
 pr_f_mal0:[['fran','por listo','por lista']],
 pr_f_mal1:[['fran','el campeón','la campeona']]};
/* voces de los concursantes: quién habla y con qué voz si cambia de género (Piper es_ES: carlfm ↔ sharvard) */
const VOZROL={D:'diego',F:'fran',S:'sara'},VOZOTRA={D:'S',F:'L',S:'D'};
Object.assign(RLN,{GEN,VOZROL,VOZOTRA,
 generos(){try{return JSON.parse(get('rl_nombres_genero','{}'))||{};}catch(e){return {};}},
 setGenero(k,g){const o=this.generos();if(g==='m'||g==='f')o[k]=g;else delete o[k];set('rl_nombres_genero',JSON.stringify(o));},
 /* adivina el género de un nombre de pila escrito (lista + terminación en -a); null si no se sabe */
 detecta(nombre){const w=sinT(String(nombre||'').trim().split(/[\s-]+/)[0]).replace(/[^a-zñç]/g,'');if(!w)return null;
  if(MASC_A.has(w))return 'm';if(FEM.has(w))return 'f';if(/(a|ia|ela|ina)$/.test(w))return 'f';return 'm';},
 genero(k){const r=BY[k];if(!r)return 'm';const m=this.modo();
  if(m==='propios'){const p=this.propios()[k];if(p){const g=this.generos()[k];return g||this.detecta(p)||r.g;}}
  return r.g;},
 cambia(k){const r=BY[k];return !!r&&this.genero(k)!==r.g;},
 /* aplica las concordancias de la frase k */
 genera(k,t){const R=GEN[k];if(!R||!this.activo())return t;let s=t;for(const [rol,a,b] of R)if(this.cambia(rol))s=s.split(a).join(b);return s;},
 /* papeles de los que depende la frase (para elegir la grabación pregenerada) */
 roles(k,w){const o=new Set((GEN[k]||[]).map(x=>x[0]));if(VOZROL[w])o.add(VOZROL[w]);return [...o].sort();},
 firma(k,w){if(!this.activo())return '';return this.roles(k,w).filter(r=>this.cambia(r)).join('+');},
 voz(w){const r=VOZROL[w];return r&&this.activo()&&this.cambia(r)?VOZOTRA[w]:w;},
 /* rótulos y paneles: «Campeón» → «Campeona», etc. */
 rot(t){if(!t||!this.activo())return t;let s=String(t);if(this.cambia('fran'))s=s.replace(/Campeón/g,'Campeona').replace(/campeón/g,'campeona').replace(/CAMPEÓN/g,'CAMPEONA');return s;},
 bienvenida(k){return this.genero(k)==='f'?'Bienvenida':'Bienvenido';}
});
window.RLN=RLN;
})();
