/* Paseo 3D: el selector de sede y la ventana donde se abre. El 3D vive en ../paseos-3d/ y no se descarga hasta tocar el botón. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  var sec = $('#walk'), hoja = $('#walk-sheet'); if (!sec || !hoja) return;
  var abrir = $('#walk-open'), equis = $('#walk-x'), seg = $('.walk-seg', sec), botones = $$('button', seg), escena = $('.walk-stage', sec), marco = null, sede = '', espera;

  function direccion(dentro) {
    return '../paseos-3d/' + (sede === 'Doral' ? 'doral/' : '') + 'index.html?lang=' + (root.lang === 'es' ? 'es' : 'en') + (dentro ? '&dentro=1&entra=1' : '');
  }
  function marca() {
    var b = $('[aria-pressed=true]', seg); if (!b || !b.offsetWidth) return;
    seg.style.setProperty('--x', b.offsetLeft + 'px'); seg.style.setProperty('--w', b.offsetWidth + 'px');
  }
  function pon(nombre) {
    if (nombre !== 'Doral') nombre = 'Pembroke Pines';
    var cambia = sede && nombre !== sede; sede = nombre;
    botones.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.walk === sede)); });
    $$('.walk-pic', escena).forEach(function (p) { p.classList.toggle('on', p.dataset.walk === sede); });
    if (cambia) { escena.classList.add('cambia'); seg.classList.add('viva'); }
    abrir.href = direccion(false); marca();
  }
  seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pon(b.dataset.walk); });
  /* Sigue a la sede y al idioma elegidos arriba */
  d.addEventListener('sh:sede', function (e) { pon(e.detail); });
  d.addEventListener('sh:lang', function () { abrir.href = direccion(false); marca(); });
  if (window.ResizeObserver) new ResizeObserver(marca).observe(seg); else window.addEventListener('resize', marca);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(marca);
  var arriba = $('.sedes a[aria-current]');
  pon(arriba ? arriba.getAttribute('data-loc') : '');

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); escena.classList.add('in'); } }, { threshold: .25 }).observe(escena);
  } else escena.classList.add('in');

  if (!hoja.showModal) return; /* sin ventanas, el botón abre la página del paseo */

  function abre() {
    var r = escena.getBoundingClientRect(), alto = window.innerHeight;
    hoja.style.setProperty('--t', Math.max(0, Math.min(alto * .6, r.top)) + 'px');
    hoja.style.setProperty('--b', Math.max(0, Math.min(alto * .6, alto - r.bottom)) + 'px');
    marco = d.createElement('iframe');
    marco.title = hoja.getAttribute('aria-label'); marco.src = direccion(true);
    hoja.appendChild(marco); hoja.classList.remove('sale'); hoja.showModal(); root.classList.add('walk-abierto'); equis.focus({ preventScroll: true });
    try { history.pushState({ paseo: 1 }, ''); } catch (e) { /* sin historial */ }
  }
  function cierra() {
    if (!hoja.open || hoja.classList.contains('sale')) return;
    hoja.classList.add('sale'); setTimeout(function () { hoja.close(); }, 230);
  }
  /* La X, Escape y el botón «atrás» del teléfono hacen lo mismo */
  function sal() {
    clearTimeout(espera);
    if (history.state && history.state.paseo) { history.back(); espera = setTimeout(cierra, 350); } else cierra();
  }
  function visita() {
    try { history.replaceState(null, ''); } catch (e) { /* sin historial */ }
    var t = $('.sedes a[data-loc="' + sede + '"]'); if (t && !t.hasAttribute('aria-current')) t.click();
    root.classList.remove('walk-abierto'); $('#book').scrollIntoView({ behavior: 'instant', block: 'start' });
    abrir.dataset.visita = '1'; cierra();
  }
  abrir.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (!hoja.open) abre(); });
  equis.addEventListener('click', sal);
  hoja.addEventListener('cancel', function (e) { e.preventDefault(); sal(); });
  hoja.addEventListener('close', function () {
    clearTimeout(espera); if (marco) marco.remove(); marco = null; hoja.classList.remove('sale'); root.classList.remove('walk-abierto');
    if (abrir.dataset.visita) delete abrir.dataset.visita; else abrir.focus({ preventScroll: true });
  });
  window.addEventListener('popstate', cierra);
  /* Lo que avisa la página del paseo: cambio de sede, «Reserva tu visita» y Escape */
  window.addEventListener('message', function (e) {
    if (!marco || e.source !== marco.contentWindow || e.origin !== location.origin || !e.data) return;
    if (e.data.sede) pon(e.data.sede);
    if (e.data.paseo === 'cierra') sal(); else if (e.data.paseo === 'visita') visita();
  });
})();
