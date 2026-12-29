# Recepción de suministros como PWA (etapa 1, copia de trabajo)

Copia aparte de `Recepcion_Suministros`. No modifica ese proyecto ni ninguna versión oficial.

## Qué cambia respecto de la versión actual
- `index.html` = `Recepcion_Suministros/Index.html` con solo estos cambios:
  1. `api()` usa `fetch` hacia el servidor (en vez de `google.script.run`). Es el único punto de conexión.
  2. Sin «Entrar con Google» automático (solo correo y clave).
  3. Manifest, íconos y registro del service worker.
- `servidor/ApiWeb.js`: archivo NUEVO para el proyecto de Apps Script. Agrega `doPost` con lista blanca de funciones.
- `sw.js`: guarda la app en el teléfono para abrirla sin internet. No guarda las llamadas al servidor.
- `config.js`: guarda la dirección `/exec` en el teléfono (se entrega una vez con `index.html#api=<dirección>`). Así la dirección real no queda en el repositorio público.

## Pasos pendientes (los hace Nico)
1. Copiar `servidor/ApiWeb.js` al proyecto de Apps Script del entorno personal.
2. En `appsscript.json` del servidor: `"access": "ANYONE_ANONYMOUS"` (hoy «ANYONE» exige cuenta Google y bloquea a la PWA).
3. Publicar nueva versión de la implementación y pegar su URL `/exec` en `config.js`.
4. Servir la carpeta por HTTPS (para probar: localhost o GitHub Pages).

## Probado
- Carga la pantalla de ingreso; `api()` envía y recibe JSON contra un servidor simulado. No probado contra Apps Script real ni sin señal en celular.
