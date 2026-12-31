# Rescate de Rueda la Letra v2.9 + trío (Muse, 31-12-2026)

Autorizado por ikeriano: «Y lo mismo con Rueda La Letra. Rescata el código y mete dentro todo lo nuevo».

## Lo que había en GitHub (comprobado)
- Repo `ikeriano/rueda-la-letra-grok-bot`: `main` solo trae `README.md` (commit `682091f`, 23-10-2026) y las etiquetas v2.2–v2.9 apuntan a ese mismo commit. **El código vive solo dentro del APK publicado**, igual que en Ahora Caigo y Pasapalabra 3D.
- Última release: **Rueda la Letra v2.9** (26-12-2026), APK de 225.177.359 bytes + vídeo demo.
- APK descargado y verificado: SHA-256 `8893fe5390ec092160a8325a86765556b5ddcebbfd2e004d1953fa3fb9ac649a`, paquete `com.ikeriano.ruedalaletra`, versionCode 32, versionName 2.9, minSdk 21, targetSdk 34.
- Firma original: CN=Ikeriano Rueda la Letra, cert SHA-256 `baa6400e…e63db` (la permanente que guarda Grok; no está en esta máquina).
- Extracción original intacta en `extraido-original/` (4.976 archivos de `assets/www`, ~240 MB); se trabajó en copia `trabajo/www`.

## Lo nuevo metido en el juego entero (🆕 INVENTADO, apagado por defecto)
Módulo nuevo `js/trio_rueda.js` + sprites `img/trio/`, cargado desde `index.html`. Clásico y menú intactos; estado inicial comprobado todo `false`.
- **El trío en el plató**: ikeriano tal cual, Muse peludito crema tal cual y **Grok Bot violeta tal cual, sin marca INVENTADO sobre él**, presentándose con bocadillo y voz es-ES.
- **MUSE PRESENTADOR** con auriculares/micro.
- **Rueda la Letra Noticias**: telediario de ikeriano y Muse con mesa, EN DIRECTO, titulares y ticker.
- **Grafismos vivos**: #RuedaLaLetra, autopromo «A CONTINUACIÓN · La Rueda» y mosca HD.
- Interruptores en Opciones (tarjeta «El trío en el plató + grafismos de tele») y botones en el menú principal solo si están encendidos.

## Verificado en pantalla (800×360, web local, no móvil real)
Título, menú clásico, Opciones con todo apagado, trío, Muse presentador, Noticias, Opciones encendido, menú con trío+grafismos y partida de La Rueda con Carlos y grafismos. Capturas `rueda-la-letra-01…09` y vídeo de 60,0 s con sonido y movimiento real (cama musical y aplausos sintetizados, **sin voces grabadas**; las voces es-ES están en el juego) en `files/`.

## APK de prueba
- `files/RuedaLaLetra-v2.10-prueba-Muse.apk`: juego v2.9 entero (vídeos/audios sin bajar calidad) + lo nuevo apagado por defecto, versionCode 33, zipalign OK, apksigner OK.
- ⚠️ **Firma de prueba nueva de Muse** (CN=Rueda la Letra PRUEBA Muse, cert `de61f1d8…9d6bf`), NO la permanente de Grok: **no instala encima de la v2.9**; hay que desinstalar antes (puede borrar datos) o re-firmar con la firma de siempre. Keystore de prueba guardado en local, no subido a GitHub.
- versionName interno sigue «2.9» (no se pudo alargar la cadena del manifiesto binario sin reconstruirlo); la etiqueta en pantalla dice 2.10-prueba.

## GitHub
- Rama de prueba `v2.10-prueba-muse` con el código rescatado (js/css/index/sprites; los medios pesados siguen en el APK oficial) sin pisar `main` ni releases.
- APK como pre-release si la subida entra entera; si GitHub corta, quedan preparados trozos de 95 MB sin publicar enlaces directos sin aprobación de ikeriano.

## Pendientes honestos
1. Probar en el Redmi A2 real de ikeriano (WebGL, voces, rendimiento).
2. Firma permanente de Grok para que instale encima de la v2.9.
3. Integrar el trío dentro de las pruebas/partidas (ahora entra desde Opciones/menú como escenas), y voces Piper grabadas para el trío si se quiere.
4. Guardar en GitHub también los medios rescatados si ikeriano quiere el código completo en el repo (son ~240 MB).
