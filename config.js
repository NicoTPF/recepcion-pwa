// Dirección del servidor (implementación web de Apps Script, termina en /exec).
// NO se escribe aquí: este archivo es público. Se guarda una vez en cada teléfono
// abriendo la app con  .../index.html#api=<dirección>  y queda en el equipo.
(function () {
  var k = 'rs_api_url', url = '';
  try {
    var m = /[#&]api=([^&]+)/.exec(location.hash);
    if (m) { localStorage.setItem(k, decodeURIComponent(m[1])); history.replaceState(null, '', location.pathname + location.search); }
    url = localStorage.getItem(k) || '';
  } catch (e) {}
  // Cada servidor guarda lo suyo: la sesión y lo pendiente de uno no se envían a otro.
  var h = 0;
  for (var i = 0; i < url.length; i++) h = (h * 31 + url.charCodeAt(i)) >>> 0;
  window.RS_CONFIG = { API_URL: url, NS: url ? '_' + h.toString(36) : '' };
})();
