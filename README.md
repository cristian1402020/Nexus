# NEXUS — Stremio Addon

Scaffold inicial de un addon de Stremio basado en `stremio-addon-sdk`.

## Estado real
- Servidor y manifiesto: implementados.
- Endpoint de streams: implementado.
- Adaptadores: creados como módulos independientes, pero **todavía no integrados**.
- No se prometen streams hasta que cada proveedor tenga una integración compatible, autorizada y probada.
- No incluye subtítulos; puedes seguir usando tu addon de subtítulos separado.

## Requisitos
- Node.js 18 o superior.

## Ejecutar localmente
```bash
npm install
npm start
```
Abre `http://localhost:7000/manifest.json` para comprobar el manifiesto.
Para probar desde otro dispositivo de tu red, configura el servidor y la red para permitir acceso local.

## Publicar en Render
1. Sube este proyecto a un repositorio GitHub.
2. En Render, crea un **New Web Service** y conecta el repositorio.
3. Render detectará `render.yaml`; confirma el plan Free.
4. Cuando termine el despliegue, prueba `https://TU-SERVICIO.onrender.com/manifest.json`.
5. En Stremio, instala el addon usando esa URL.

Los servicios gratuitos de Render pueden suspenderse tras un periodo de inactividad y tardar en despertar. Revisa sus límites vigentes antes de compartir públicamente.

## Añadir un proveedor
Edita el módulo correspondiente en `src/providers/`. Implementa `searchEpisode(args)` usando una API oficial o una integración expresamente permitida por el sitio. La función debe devolver un array de objetos stream válidos de Stremio, por ejemplo:
```js
[
  {
    name: "Nombre de la fuente",
    title: "1080p · Español (si está verificado)",
    url: "https://servidor-autorizado.example/video.mp4"
  }
]
```
No uses URLs de ejemplo como streams reales. No evadas DRM, autenticación, paywalls, CAPTCHA o controles de acceso.

## Protocolo
NEXUS usa el SDK oficial de Stremio. Consulta:
https://github.com/Stremio/stremio-addon-sdk
