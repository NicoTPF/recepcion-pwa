/**
 * Entrada web para la PWA. Archivo NUEVO: se agrega al proyecto de Apps Script junto a Codigo.js.
 * No cambia ninguna función existente; doGet sigue sirviendo la versión actual.
 * Requiere que la implementación web permita acceso anónimo (appsscript.json: "access": "ANYONE_ANONYMOUS").
 * La seguridad sigue siendo la de siempre: cada función pide el token de sesión (exigir_)
 * y «ingresar» limita los intentos de clave.
 */
var API_PERMITIDAS_ = [
  'ingresar', 'solicitarAcceso', 'salirSesion', 'datosIniciales', 'obtenerRecepcion',
  'guardarRecepcion', 'emitirActa', 'anularActa', 'eliminarRecepcion', 'subirEvidencia', 'verArchivo',
  'fotosRecepcion', 'elegirFotos', 'pdfActa', 'asignarItem', 'validarImputacion',
  'guardarItems', 'activarItem', 'eliminarItems', 'avanceP3', 'generarP3', 'guardarPlantillaP3',
  'borradorCierre', 'emitirCierre', 'verCierre', 'definirEnProceso',
  'resolverSolicitud', 'listarUsuarios', 'guardarUsuario', 'cerrarSesionesDe'
];

function doPost(e) {
  var sal = function (o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); };
  try {
    var p = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var fn = String(p.fn || '');
    if (API_PERMITIDAS_.indexOf(fn) < 0 || typeof globalThis[fn] !== 'function') return sal({ ok: false, error: 'Función no disponible: ' + fn });
    var args = Array.isArray(p.args) ? p.args : [];
    return sal({ ok: true, v: globalThis[fn].apply(null, args) });
  } catch (err) {
    return sal({ ok: false, error: String(err && err.message || err) });
  }
}
