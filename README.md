# Segundo mes 💙

Página estática (HTML + CSS + JS), sin dependencias ni build.

## Ejecutar en VS Code
1. Abre la carpeta `segundo-mes` en VS Code.
2. Instala la extensión **Live Server** y pulsa "Go Live" sobre `index.html`.
3. Para verla en el iPhone, conéctalo a la misma red Wi-Fi y abre `http://IP-DEL-PC:5500`.

## Agregar tus fotos
- Copia entre 5 y 10 fotos a `assets/fotos/` con los nombres `foto1.jpg` … `foto10.jpg` (solo .jpg; empieza por foto1 y sigue en orden).
- Reduce cada una a ~1200 px de lado (menos de 400 KB) para que cargue rápido.
- Descripciones opcionales: en `js/script.js`, edita `const CAPT = {}` (ej. `{1:'Nuestro día en la playa'}`).
- Las fotos que no existan se omiten sin romper nada (la consola del navegador puede mostrar un 404 por cada una; es normal).

## Publicar en Vercel
1. Sube la carpeta a un repositorio de GitHub.
2. En vercel.com: **Add New → Project**, importa el repositorio.
3. Framework Preset: **Other**, sin comando de build. Pulsa **Deploy**.
   (Alternativa: `npm i -g vercel` y ejecuta `vercel` dentro de la carpeta.)

## Notas
- Música: botón ♪ arriba a la derecha. Spotify no permite sonar automáticamente; ella debe pulsar play en el reproductor. Si no carga, queda un enlace a la playlist.
- Textos: las diez frases y la carta final están en `js/script.js` (`CARDS`, `LETTER`).
