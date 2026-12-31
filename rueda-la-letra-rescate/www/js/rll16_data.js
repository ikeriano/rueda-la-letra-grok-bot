/* Rueda la letra 1.6 · 🆕 INVENTADO · Datos del generador de escenas detrás de las cámaras.
   Making of, Entresijos, Entrenamientos, Fuera de cámaras y Tomas falsas: 10.752 escenas completas por sección
   (8 personajes × 7 compañeros × 12 zonas × 16 situaciones), siempre iguales para el mismo número (semilla).
   Cada frase es un «trozo» con voz Piper es_ES grabada una vez (voz/r16/<fnv(voz|trozo)>.mp3). Personajes inventados. */
(function(root){
'use strict';
const PJ={ // id: [nombre, cargo, voz Piper es_ES, ropa, mujer]
 adrian:['Carlos Sobera','presentador','davefx','#1a1a2a',0],
 lola:['Lola','directora del programa','mls_10246','#c03ad0',1],
 rober:['Rober','técnico de sonido','carlfm@0.93','#2a3a5a',0],
 nuria:['Nuria','maquilladora','sharvard:1','#ff5ab0',1],
 sergio:['Sergio','realizador','sharvard:0@1.08','#203060',0],
 ines:['Inés','guionista de las definiciones','mls_10246@0.88','#2ad0e0',1],
 paco:['Paco','regidor','carlfm','#303030',0],
 toni:['Toni','jefe de decorados','sharvard:0@0.88','#8a5a2a',0],
 carmen:['Carmen','productora','mls_9972@1.07','#7a2bd9',1]};
const CREW=['lola','rober','nuria','sergio','ines','paco','toni','carmen'];
const SECS=['making','entresijos','entrenos','fuera','tomas'];
const NOM={making:'Making of',entresijos:'Entresijos',entrenos:'Entrenamientos',fuera:'Fuera de cámaras',tomas:'Tomas falsas'};
const EMO={making:'🎬',entresijos:'🔍',entrenos:'🏋️',fuera:'🎥',tomas:'😂'};
// zonas del plató del juego: [nombre, frase, cámara, medio del reportaje]
const ZONAS=[
 ['La pantalla grande','Estamos delante de la pantalla grande, la de los anillos de colores.','plato','v:vid/r16/cabecera.mp4'],
 ['Los atriles de la final','Estamos junto a los dos atriles de la final, el azul y el morado.','rueda','v:vid/r16/rueda.mp4'],
 ['La rueda de letras','Estamos al lado de la rueda de las veinticinco letras.','rueda','i:img/r16/rueda_letras.jpg'],
 ['La mesa del equipo azul','Estamos en la mesa del equipo azul, con sus pulsadores.','plato','v:vid/r16/hedicho.mp4'],
 ['La mesa del equipo morado','Estamos en la mesa del equipo morado, la de los famosos.','plato','i:img/r16/equipos.jpg'],
 ['Los pulsadores de Cantando espero','Estamos en la zona de Cantando espero, con los pulsadores cilíndricos.','cantando','v:vid/r16/cantando.mp4'],
 ['La grada del público','Estamos en la grada del público, con los asientos azules.','publico','i:img/r16/grada.jpg'],
 ['El atril del presentador','Estamos en el atril de Carlos, justo en el centro del plató.','host','v:vid/r16/presentador.mp4'],
 ['El panel de Palabras ocultas','Estamos ante el panel morado de Palabras ocultas.','plato','v:vid/r16/ocultas.mp4'],
 ['Las tabletas de Con dos palabras','Estamos donde se guardan las tabletas de Con dos palabras.','plato','v:vid/r16/condos.mp4'],
 ['El suelo de cristal','Estamos encima del suelo de cristal, que se ilumina por debajo.','general','i:img/r16/plato_real.jpg'],
 ['La columna de La oportunidad','Estamos junto a la columna de letras de La oportunidad.','plato','v:vid/r16/oportunidad.mp4']];
const SAL_H=['¡Hola a todos!','¡Muy buenas, amigos de Rueda la letra!','¡Bienvenidos, bienvenidas!','¡Hola, hola, qué alegría veros!','¡Buenas tardes a todos!','¡Ya estamos aquí otra vez!'];
const INTRO={making:['Hoy os enseño cómo se hace Rueda la letra.','Vamos a ver cómo se prepara el programa.','Esto es el making of del programa.'],
 entresijos:['Hoy os cuento un secreto del programa.','Vamos a descubrir los entresijos del plató.','Os enseño lo que nunca sale en la tele.'],
 entrenos:['Hoy toca entrenar antes de grabar.','Vamos a ver cómo se entrena para la rueda.','Es la hora del entrenamiento.'],
 fuera:['Las cámaras están apagadas, pero nosotros seguimos aquí.','Esto es lo que pasa cuando no grabamos.','Vamos a ver qué pasa fuera de cámaras.'],
 tomas:['Hoy os enseño las tomas falsas más divertidas.','Preparaos para reír con nuestras tomas falsas.','Vamos con los despistes del plató.']};
const SAL_C=['¡Hola, Carlos!','¡Buenas, buenas!','¡Hola a todos!','¡Qué tal, equipo!','¡Hola! ¡Qué ilusión!','¡Muy buenas!'];
const PRES=p=>'Soy '+PJ[p][0]+', '+PJ[p][1]+'.';
// situaciones: [título, frase del personaje, frase del compañero, reacción de Carlos]
const SIT={
 making:[
  ['El montaje de la rueda','Primero montamos la rueda, letra a letra, de la A a la Z.','Son veinticinco letras, sin la K ni la W.','¡Qué trabajo tan bonito!'],
  ['Las luces de la pantalla','Las luces de la pantalla grande tardan diez minutos en encenderse.','Y cada anillo tiene su propio color.','¡Por eso brilla tanto!'],
  ['Ensayo con dobles','Antes de grabar, ensayamos con dobles en los atriles.','Los dobles responden despacio para medir los tiempos.','¡Gracias, dobles, sois los mejores!'],
  ['Prueba de pulsadores','Probamos todos los pulsadores, uno por uno.','Si uno no suena, lo cambiamos enseguida.','¡Que no falle ninguno!'],
  ['El reloj de la final','Ajustamos el aro verde, que hace de reloj en la final.','Se vacía poco a poco, segundo a segundo.','¡Qué nervios da ese aro!'],
  ['Las definiciones','Las definiciones se imprimen y se revisan tres veces.','Si hay una duda, la cambiamos por otra.','¡Así nunca hay errores!'],
  ['El público entra','El público entra media hora antes de grabar.','Les explicamos cuándo aplaudir y cuándo guardar silencio.','¡Sin vosotros no hay programa!'],
  ['Cámaras en su sitio','Colocamos seis cámaras alrededor del plató.','Una de ellas va colgada del techo.','¡Desde ahí se ve la rueda entera!'],
  ['Los micrófonos','Cada concursante lleva un micrófono pequeñito.','Y lo probamos antes de entrar al plató.','¡Probando, probando, uno, dos, tres!'],
  ['La sintonía','Ensayamos la entrada con la sintonía a todo volumen.','Las luces bailan al ritmo de la música.','¡Me encanta esta canción!'],
  ['El suelo brillante','Limpiamos el suelo de cristal antes de cada programa.','Así se reflejan las luces y el logo.','¡Parece un espejo!'],
  ['El atril del presentador','Ponemos las tarjetas de Carlos en su atril.','Están ordenadas por pruebas, una detrás de otra.','¡Sin ellas me perdería!'],
  ['La cuenta atrás','Hacemos la cuenta atrás para empezar a grabar.','Cinco, cuatro, tres, dos, uno.','¡Bienvenidos a Rueda la letra!'],
  ['Los colores de los equipos','El equipo azul y el morado tienen su luz propia.','Las mesas se iluminan cuando aciertan.','¡Qué bonito queda en la tele!'],
  ['El bote','Preparamos el marcador del bote para el final.','Y cada programa que nadie se lo lleva, sube seis mil euros más.','¡Ojalá se lo lleve alguien!'],
  ['Final de la grabación','Cuando acaba la grabación, apagamos las luces poco a poco.','Y guardamos la rueda hasta mañana.','¡Mañana, más y mejor!']],
 entresijos:[
  ['¿Cómo gira la rueda?','La rueda no gira de verdad: son luces que se encienden en orden.','Por eso parece que da vueltas.','¡Qué truco tan bueno!'],
  ['La letra verde','Cuando alguien acierta, un técnico pulsa el botón verde.','Y la letra se pone verde al momento.','¡Qué rapidez!'],
  ['El fogonazo rojo','El fogonazo rojo del fallo lo controla el realizador.','Dura menos de medio segundo.','¡Pero se nota muchísimo!'],
  ['El banco de preguntas','Tenemos más de trescientas definiciones guardadas.','Y cada semana escribimos más.','¡Nunca se repiten!'],
  ['Las canciones','Las canciones de Cantando espero se eligen con cuidado.','Tienen que ser conocidas por todo el mundo.','¡Yo las canto todas!'],
  ['Las sílabas ocultas','El panel de Palabras ocultas tiene dieciséis casillas.','Las sílabas se mezclan con un programa.','¡Por eso es tan difícil!'],
  ['El pinganillo','El presentador lleva un pinganillo en la oreja.','Así le avisamos de los tiempos.','¡Me ayudáis muchísimo!'],
  ['Los segundos','Los segundos de cada prueba se suman para la final.','Lo apunta un ordenador y lo revisamos a mano.','¡Cuentas claras!'],
  ['Las tabletas','Las tabletas de Con dos palabras están conectadas al control.','Vemos las pistas antes que nadie.','¡Sois unos espías!'],
  ['El suelo con luz','Debajo del suelo de cristal hay cientos de luces.','Y forman remolinos verdes y morados.','¡Parece magia!'],
  ['Los famosos','Los famosos ensayan las pruebas antes de grabar.','Pero nunca ven las respuestas.','¡Juego limpio!'],
  ['La pantalla grande','La pantalla grande está hecha de muchas piezas pequeñas.','Si una se apaga, se cambia en un minuto.','¡Como un puzle!'],
  ['El sonido de acierto','El sonido de acierto es siempre el mismo.','Así el público lo reconoce enseguida.','¡Suena a victoria!'],
  ['El paso','En la final, el botón dice paso, no pasapalabra.','Es una de las normas del programa.','¡Paso, y seguimos!'],
  ['Los aros de luz','Los aros de luz de los atriles cambian de color.','Azul para un equipo y morado para el otro.','¡Así no hay dudas!'],
  ['La despedida','La música de la despedida dura dieciocho segundos.','Y Carlos siempre termina a tiempo.','¡Tengo mucha práctica!']],
 entrenos:[
  ['Calentar la voz','Primero calentamos la voz: a, e, i, o, u.','Con la voz caliente se responde mejor.','¡A, e, i, o, u!'],
  ['La rueda rápida','Entrenamos la rueda con definiciones muy fáciles.','El objetivo es contestar en menos de dos segundos.','¡Rapidísimo!'],
  ['Pulsar a tiempo','Practicamos el pulsador con una luz que se enciende.','Hay que pulsar justo cuando se pone verde.','¡Reflejos de campeón!'],
  ['Las letras difíciles','Repasamos las letras más difíciles: la Ñ, la X y la Y.','Con la Ñ siempre hay algún despiste.','¡Ñu, ñandú y ñoño!'],
  ['Cantar sin miedo','En Cantando espero, hay que cantar sin vergüenza.','Lo importante es acertar el título.','¡Yo canto fatal, pero acierto!'],
  ['Pensar en dos palabras','Entrenamos pistas de dos palabras con un cronómetro.','Treinta segundos pasan volando.','¡Agua, fría!'],
  ['Buscar sílabas','Practicamos Palabras ocultas con un panel de papel.','Las sílabas pueden estar separadas.','¡Hay que mirar bien!'],
  ['Respirar hondo','Antes de la final, respiramos hondo tres veces.','Los nervios se van poco a poco.','¡Calma y a por la rueda!'],
  ['El rebote','Ensayamos el rebote: si el otro falla, tú contestas.','Hay que estar atento todo el rato.','¡Ojo al rebote!'],
  ['Decir paso','Practicamos cuándo decir paso y cuándo arriesgar.','A veces es mejor pasar y volver luego.','¡Paso, y respiro!'],
  ['Memoria','Hacemos juegos de memoria con las letras del abecedario.','Así no se olvida ninguna.','¡De la A a la Z!'],
  ['El tiempo','Entrenamos con el aro verde para ver cómo baja el tiempo.','Al principio da un poco de miedo.','¡Pero luego te acostumbras!'],
  ['Equipo azul','El equipo azul entrena junto, como una piña.','Se dan ánimos todo el rato.','¡Vamos, azules!'],
  ['Equipo morado','El equipo morado prefiere entrenar en silencio.','Cada uno repasa sus palabras.','¡Concentración morada!'],
  ['Simulacro','Hacemos un programa de prueba de principio a fin.','Sin público y sin cámaras.','¡Casi como de verdad!'],
  ['Último repaso','El último repaso es cinco minutos antes de grabar.','Después, solo queda disfrutar.','¡A disfrutar!']],
 fuera:[
  ['El café de la mañana','Lo primero del día es un café bien calentito.','Sin café no arranca ni la rueda.','¡Para mí, con leche!'],
  ['Las risas','Entre prueba y prueba, nos reímos muchísimo.','Carlos cuenta chistes de letras.','¿Qué letra es la más fría? ¡La del hielo!'],
  ['El cumpleaños','Hoy celebramos el cumpleaños de un cámara.','Le hemos traído una tarta con forma de rueda.','¡Feliz cumpleaños!'],
  ['Selfis','Los concursantes se hacen selfis con la rueda.','Es la foto más pedida del plató.','¡Patata!'],
  ['El bocadillo','A media tarde, bocadillo para todo el equipo.','El de tortilla vuela en un segundo.','¡Que me guarden uno!'],
  ['La familia','La familia de los concursantes espera en la grada.','Llevan pancartas con su nombre.','¡Qué bonito!'],
  ['La siesta','Entre grabaciones, alguno se echa una siestecita.','En el sofá del camerino.','¡Shh, que duerme!'],
  ['El baile','Cuando suena la sintonía, todo el equipo baila.','Hasta los técnicos de sonido.','¡Qué marcha tenéis!'],
  ['Los autógrafos','Los famosos firman autógrafos al público.','Algunos firman hasta en las camisetas.','¡Yo quiero uno!'],
  ['La lluvia','Hoy llueve fuera y el público llega mojado.','Les damos toallas en la entrada.','¡Aquí dentro hace calorcito!'],
  ['El perro','El perro de una productora vino de visita.','Se sentó en el atril azul.','¡Guau, un nuevo concursante!'],
  ['Las zapatillas','Carlos graba con zapatillas cómodas.','En la tele no se ven los pies.','¡Secreto revelado!'],
  ['El juego del equipo','En los descansos, el equipo juega a su propia rueda.','Gana quien acierta más letras.','¡Hoy he ganado yo!'],
  ['La pizza','El viernes, pizza para todos.','Cortada en forma de rueda, claro.','¡Veinticinco porciones!'],
  ['Los nervios','Un concursante tenía nervios antes de grabar.','Le dimos agua y un abrazo.','¡Y luego lo hizo genial!'],
  ['La despedida del día','Al final del día, nos despedimos con un aplauso.','Mañana volvemos a empezar.','¡Hasta mañana, equipo!']],
 tomas:[
  ['El nombre del programa','Carlos dice Rueda la lechuga en vez de Rueda la letra.','¡Repetimos!','¡Uy, perdón! Rueda la letra, ¡letra!'],
  ['El pulsador rebelde','Un pulsador suena solo, sin que nadie lo toque.','¡Repetimos!','¡Ese pulsador quiere concursar!'],
  ['La tarjeta al revés','Carlos lee una tarjeta al revés y no entiende nada.','¡Repetimos!','¡Ah, era así! ¡Qué despiste!'],
  ['El estornudo','Justo en la pregunta, un estornudo enorme.','¡Repetimos!','¡Salud! Bueno, seguimos.'],
  ['La rueda apagada','La rueda se apaga en mitad de la final.','¡Repetimos!','¡Ha sido el gato de la luz!'],
  ['La letra equivocada','Carlos pregunta por la B cuando toca la C.','¡Repetimos!','¡Me he saltado una letra!'],
  ['El micro abierto','Alguien se deja el micro abierto y se oye cantar.','¡Repetimos!','¡Qué voz tan bonita!'],
  ['El atril equivocado','Carlos se coloca en el atril morado por error.','¡Repetimos!','¡Hoy juego con los morados!'],
  ['La risa contagiosa','A una famosa le entra la risa y no puede parar.','¡Repetimos!','¡Es que es muy contagiosa!'],
  ['El confeti','El confeti cae antes de tiempo.','¡Repetimos!','¡Ya hemos ganado, y sin jugar!'],
  ['El tropiezo','Carlos tropieza con un cable al entrar.','¡Repetimos!','¡Estoy bien, estoy bien!'],
  ['La canción equivocada','En Cantando espero suena una canción de cumpleaños.','¡Repetimos!','¡Cumpleaños feliz, te deseamos a ti!'],
  ['El reloj loco','El aro verde se vacía en dos segundos.','¡Repetimos!','¡Qué final tan corta!'],
  ['La tarjeta voladora','Una tarjeta sale volando por el aire acondicionado.','¡Repetimos!','¡Que alguien la atrape!'],
  ['El aplauso adelantado','El público aplaude antes de la respuesta.','¡Repetimos!','¡Gracias, pero todavía no!'],
  ['La palabra imposible','Carlos no consigue decir otorrinolaringólogo.','¡Repetimos!','¡Otorrino… lo que sea!']]};
const CIERRE={
 making:['Y así se hace Rueda la letra.','Todo está listo para grabar.','Ha sido un trabajo de equipo.','Mañana lo montamos otra vez.','Gracias por acompañarnos en el making of.','¡Qué bien ha quedado todo!'],
 entresijos:['Y ese es nuestro secreto.','Ahora ya sabéis cómo funciona.','No se lo contéis a nadie.','Hay muchos más secretos por descubrir.','Gracias por venir a los entresijos.','¡Qué curioso es todo!'],
 entrenos:['Con este entrenamiento, ya estamos listos.','La práctica hace al maestro.','Mañana entrenamos otra vez.','¡Todo preparado para la rueda!','Gracias por entrenar con nosotros.','¡Así da gusto!'],
 fuera:['Y esto es lo que pasa fuera de cámaras.','Somos como una gran familia.','Volvemos al trabajo enseguida.','¡Qué buen ambiente hay aquí!','Gracias por acompañarnos.','¡Qué día tan bonito!'],
 tomas:['Al final salió perfecto.','Nos reímos mucho con estas cosas.','La segunda toma fue la buena.','¡Hasta los mejores se equivocan!','Gracias por reír con nosotros.','¡Qué divertido!']};
const DESP=['¡Hasta la próxima!','¡Nos vemos en el próximo programa!','¡Un abrazo muy fuerte!','¡Gracias por estar ahí!','¡Hasta mañana, amigos!','¡Chao, chao!'];
// Ediciones especiales (Halloween y Navidad): frase extra del personaje y saludo de Carlos
const ESP={
 halloween:{emoji:'🎃',nombre:'Halloween',sal:['¡Feliz Halloween a todos!','¡Bienvenidos al especial de Halloween!','¡Truco o trato, amigos!'],
  frases:{making:['Hoy decoramos el plató con calabazas y telarañas.','Ponemos una calabaza con luz delante de cada atril.','Las telarañas son de algodón y se quitan en un minuto.'],
   entresijos:['Las calabazas llevan una lucecita que no quema.','Las luces del plató cambian a naranja y morado.','Las telarañas se guardan para el año que viene.'],
   fuera:['Hoy el equipo ha venido disfrazado de fantasma.','Hemos traído caramelos de calabaza para el público.','Hasta la rueda lleva un sombrero de bruja.'],
   entrenos:['Entrenamos con definiciones de Halloween, como calabaza.','Hoy la Ñ es de ñam, ñam, caramelos.','Los concursantes practican con un sombrero de bruja.'],
   tomas:['A Paco se le cae la calabaza en mitad de la toma.','Una telaraña se le pega a Carlos en el pelo.','El fantasma del público se ríe muy fuerte.']}},
 navidad:{emoji:'🎄',nombre:'Navidad',sal:['¡Feliz Navidad a todos!','¡Bienvenidos al especial de Navidad!','¡Felices fiestas, amigos!'],
  frases:{making:['Hoy montamos el árbol de Navidad con sus luces.','Debajo del árbol ponemos regalos con lazos de colores.','Las luces del árbol se encienden con la sintonía.'],
   entresijos:['Los regalos del árbol tienen turrón de verdad.','Las luces del árbol se controlan desde realización.','El árbol se monta en una hora.'],
   fuera:['El equipo canta villancicos en el descanso.','Hacemos el amigo invisible en la cafetería.','Hoy hay polvorones para todos.'],
   entrenos:['Entrenamos con definiciones navideñas, como turrón.','La R de reno es la favorita de hoy.','Los concursantes practican con gorro de Papá Noel.'],
   tomas:['Las luces del árbol se apagan en plena final.','A Carlos se le cae el gorro de Papá Noel.','Un regalo vacío se cae del árbol.']}}};
const N_ORD=[8,7,12,16],TOTAL=8*7*12*16; // 10.752
function fnv(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return ('0000000'+h.toString(16)).slice(-8);}
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const voz=who=>PJ[who][2];
// escena n (1..TOTAL) de la sección sec; esp = null | 'halloween' | 'navidad'
function escena(sec,n,esp){n=Math.max(1,Math.min(TOTAL,n|0));const k=((n-1)*7919+SECS.indexOf(sec)*131)%TOTAL; // permutación (7919 es primo con 10.752)
 let x=k;const iP=x%8;x=Math.floor(x/8);const iC=x%7;x=Math.floor(x/7);const iZ=x%12;x=Math.floor(x/12);const iS=x%16;
 const p=CREW[iP],c=CREW.filter(q=>q!==p)[iC],z=ZONAS[iZ],s=SIT[sec][iS],r=rng(parseInt(fnv(sec+'|'+n+'|'+(esp||'')),16));
 const E=esp&&ESP[esp];const pasos=[]; // [quien, [trozos], cámara, gesto, medio]
 const camH=['host','plato','general'][Math.floor(r()*3)];
 pasos.push(['adrian',[E?pick(r,E.sal):pick(r,SAL_H),pick(r,INTRO[sec])],camH,'saluda','i:img/r16/logo_rueda.png']);
 pasos.push([p,[pick(r,SAL_C),PRES(p)],z[2],'saluda',z[3]]);
 pasos.push([p,[z[1]],z[2],'senala',z[3]]);
 if(E&&E.frases[sec])pasos.push([p,[pick(r,E.frases[sec])],'general','senala','i:img/r16/esp_'+esp+'.jpg']);
 if(sec==='tomas'){pasos.push([p,[s[1]],z[2],'habla',z[3]]);pasos.push(['paco',[s[2]],'general','arriba','']);pasos.push(['adrian',[s[3]],'host','aplaude','']);}
 else{pasos.push([p,[s[1]],z[2],'habla',z[3]]);pasos.push([c,[s[2]],z[2],'habla',z[3]]);pasos.push(['adrian',[s[3]],'host','aplaude',z[3]]);}
 pasos.push([pick(r,[p,c]),[pick(r,CIERRE[sec])],'general','habla','']);
 pasos.push(['adrian',[pick(r,DESP)],camH==='host'?'plato':'host','saluda','i:img/r16/logo_rueda.png']);
 /* 2.1: el bote ya no es fijo → fuera la frase con 404.000 € */for(let i=pasos.length-1;i>=0;i--)if(pasos[i][1].join(' ').includes('cuatrocientos cuatro mil'))pasos.splice(i,1);
 return {sec,n,esp:esp||null,titulo:'Escena '+n+' · '+s[0]+(E?' '+E.emoji:''),sub:PJ[p][0]+' y '+PJ[c][0]+' · '+z[0],zona:z[0],pj:[p,c],pasos};}
const API={PJ,CREW,SECS,NOM,EMO,ZONAS,SIT,ESP,TOTAL,fnv,rng,voz,escena,url:(who,t)=>'voz/r16/'+fnv(voz(who)+'|'+t)+'.mp3'};
// Todas las frases posibles (para grabar las voces): [voz, texto]
API.todas=function(){const S=new Map(),add=(w,t)=>S.set(fnv(voz(w)+'|'+t),[voz(w),t]);
 for(const a of[...SAL_H,...Object.values(INTRO).flat(),...DESP,...Object.values(SIT).flat().map(s=>s[3]),...Object.values(ESP).flatMap(e=>e.sal)])add('adrian',a);
 for(const sec of SECS)for(const s of SIT[sec])add('paco',s[2]);
 for(const w of CREW){for(const a of[...SAL_C,PRES(w),...ZONAS.map(z=>z[1]),...Object.values(CIERRE).flat(),...Object.values(ESP).flatMap(e=>Object.values(e.frases).flat())])add(w,a);
  for(const sec of SECS)for(const s of SIT[sec]){add(w,s[1]);if(sec!=='tomas')add(w,s[2]);}}
 return [...S.entries()];};
root.RLL16D=API;if(typeof module!=='undefined')module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
