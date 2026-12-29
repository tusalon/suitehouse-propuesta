/* Página del paseo: textos, botones y enlace entre la bajada de la página y la cámara */
(function () {
  'use strict';
  var T = window.TEXTOS3D, Q = new URLSearchParams(location.search), DENTRO = Q.get('dentro') === '1' && window.parent !== window;
  function avisa(m) { window.parent.postMessage(m, location.origin); }
  if (DENTRO) document.documentElement.classList.add('dentro');
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var L = 'es', modo = 'intro', parada = -1, serv = 1, R = null, paseo = $('#paseo'), escena = $('#escena'), lienzo = $('#lienzo'), mando = $('#mando'), intro = $('#intro'), entrar = $('#entrar'), dice = $('#dice'), pista = $('#pista');
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)'), movido = false, reloj, relojPista;

  function marca(g) { var b = g.querySelector('[aria-pressed=true],[aria-current]'); if (!b || !b.offsetWidth) return; g.style.setProperty('--x', b.offsetLeft + 'px'); g.style.setProperty('--w', b.offsetWidth + 'px'); }
  function marcas() { $$('.lang,.seg').forEach(marca); }
  function pulsa(g, i) { $$(g + ' button').forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); }); marca($(g)); }
  function foto(n) { var c = n === 4 ? '4' + (serv === 2 ? 'b' : '') + (L === 'en' ? 'e' : '') : n, F = window.FOTOS3D, u = function (o) { return F ? F[o + c] : 'img/' + o + c + '.jpg'; }; $('#cuadro source').srcset = u('v'); $('#cuadro img').src = u('h'); }
  function escribe(n) { var t = T[L].t[n]; $('#titulo').textContent = t[0]; $('#texto').textContent = n === 0 && modo === 'fotos' ? T[L].quieta : t[1]; }
  function muestra(n, ya) {
    if (n === parada && !ya) return; var antes = parada; parada = n; pulsa('#paradas', n);
    clearTimeout(reloj); if (ya || antes < 0) escribe(n); else { dice.classList.add('cambia'); reloj = setTimeout(function () { escribe(n); dice.classList.remove('cambia'); }, 190); }
    $('#muebles').classList.toggle('abre', n === 4); if (n === 4) requestAnimationFrame(function () { marca($('#servicio')); });
    paseo.classList.toggle('cima', n === 0); if (modo === 'fotos') foto(n); else margen();
  }
  function idioma(l) {
    L = l === 'en' ? 'en' : 'es'; var d = T[L]; document.documentElement.lang = L;
    $$('[data-t]').forEach(function (e) { e.textContent = d[e.dataset.t]; }); $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === L)); });
    if (entrar.getAttribute('aria-disabled') !== 'true') entrar.textContent = d.entrar; else entrar.textContent = d.cargando;
    $('#sedes').setAttribute('aria-label', d.sede); $$('#sedes a').forEach(function (a) { a.href = a.getAttribute('href').split('?')[0] + '?lang=' + L + (DENTRO ? '&dentro=1' : ''); });
    $('#paradas').setAttribute('aria-label', d.g); $('#servicio').setAttribute('aria-label', d.servicio); lienzo.setAttribute('aria-label', d.lienzo);
    $('#paradas').innerHTML = d.paradas.map(function (p, i) { return '<button type="button" data-ir="' + i + '" aria-pressed="' + (i === parada) + '">' + p + '</button>'; }).join('');
    $('#servicio').innerHTML = d.servicios.map(function (p, i) { return '<button type="button" data-serv="' + (i + 1) + '" aria-pressed="' + (i + 1 === serv) + '">' + p + '</button>'; }).join('');
    if (R) R.nombre(d.nombre); if (parada === 4 && modo === 'fotos') foto(4);
    if (parada >= 0) escribe(parada); marcas(); franja();
  }
  function toast(t) { var e = $('#toast'); e.textContent = t; e.classList.add('ve'); clearTimeout(toast.r); toast.r = setTimeout(function () { e.classList.remove('ve'); }, 3600); }

  /* Bajar por la página = caminar. En cada parada hay un tramo de descanso. */
  function tramo() { return Math.max(1, paseo.offsetHeight - escena.offsetHeight); }
  function arriba() { return paseo.getBoundingClientRect().top + window.scrollY; }
  function lee() { if (modo !== 'vivo') return; var p = Math.min(4, Math.max(0, (window.scrollY - arriba()) / tramo() * 4)), b = Math.floor(p), f = Math.min(1, Math.max(0, (p - b - .2) / .6)); R.meta(b + f * f * (3 - 2 * f)); }
  function ir(n) { if (modo === 'fotos') return muestra(n); movido = true; window.scrollTo(0, arriba() + tramo() * n / 4 + 1); lee(); }
  function margen() { if (!R) return; var alto = window.innerWidth <= 760 || window.innerHeight > window.innerWidth; var fila = $('#sedes').offsetTop > $('.marca').offsetTop + 20 && parada < 1 ? 90 : 0; R.margen(alto ? Math.max(2, mando.offsetHeight + 14 - fila) : 0, alto ? 0 : Math.min(190, (window.innerWidth - 700) * .3)); }

  function datos() { // en la versión de un solo archivo todo viene dentro
    if (!window.CODIGO3D) return import(new URL('recorrido.js', document.baseURI).href);
    if (!window.PASEO3D) { var s = document.createElement('script'); s.textContent = window.CODIGO3D(); document.head.appendChild(s); }
    return Promise.resolve(window.PASEO3D);
  }
  function abre() { intro.classList.add('sale'); setTimeout(function () { intro.hidden = true; }, 300); mando.hidden = false; marcas(); }
  function fotos(aviso) { var iba = modo === 'vivo'; modo = 'fotos'; paseo.classList.remove('vivo'); if (iba) window.scrollTo(0, arriba()); if (R) R.sigue(false); abre(); $('#ver3d').hidden = !!aviso; pista.hidden = true; muestra(Math.max(0, parada), true); if (aviso) toast(T[L].fallo); marcas(); }
  function empieza() {
    if (entrar.getAttribute('aria-disabled') === 'true') return; entrar.setAttribute('aria-disabled', 'true'); entrar.textContent = T[L].cargando; $('#ver3d').hidden = true;
    setTimeout(function () {
      datos().then(function (m) { return m.montar({ lienzo: lienzo, nombre: T[L].nombre, alMover: function (s) { if (modo === 'vivo') muestra(Math.min(4, Math.max(0, Math.round(s)))); } }); }).then(function (r) {
        R = window.paseo3d = r; modo = 'vivo'; parada = -1; paseo.classList.add('vivo'); lienzo.tabIndex = 0; lienzo.removeAttribute('aria-hidden'); lienzo.setAttribute('role', 'img'); abre(); muestra(0, true); margen();
        window.scrollTo(0, arriba()); lee(); R.sigue(true); R.encender(); movido = false; var y = window.scrollY;
        setTimeout(function () { if (modo === 'vivo' && !movido && Math.abs(window.scrollY - y) < 30) { ir(1); pista.hidden = false; relojPista = setTimeout(quita, 9000); } }, 2600);
        new IntersectionObserver(function (e) { if (modo === 'vivo') R.sigue(e[0].isIntersecting && !document.hidden); }).observe(escena);
      }).catch(function (e) { console.error(e); fotos(true); });
    }, 60);
  }
  function quita() { clearTimeout(relojPista); if (pista.hidden) return; pista.classList.add('sale'); setTimeout(function () { pista.hidden = true; }, 300); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.lang) idioma(b.dataset.lang);
    else if (b === entrar) quieto.matches ? fotos() : empieza();
    else if (b.id === 'ver3d') { entrar.removeAttribute('aria-disabled'); empieza(); }
    else if (b.dataset.ir) ir(+b.dataset.ir);
    else if (b.dataset.serv) { serv = +b.dataset.serv; pulsa('#servicio', serv - 1); if (modo === 'fotos') foto(4); else R.servicio(serv); }
    else if (b.id === 'visita') { if (DENTRO) avisa({ paseo: 'visita' }); else toast(T[L].visita); }
  });
  lienzo.addEventListener('pointermove', function (e) { if (e.buttons) quita(); });
  lienzo.addEventListener('keydown', function (e) { if (!R) return; var d = { ArrowLeft: .3, ArrowRight: -.3 }[e.key]; if (d) { e.preventDefault(); R.girar(d); quita(); } });
  lienzo.addEventListener('sin3d', function () { fotos(true); });
  window.addEventListener('scroll', lee, { passive: true });
  window.addEventListener('pageshow', marcas);
  if (DENTRO) {
    avisa({ sede: $('#sedes [aria-current]').textContent });
    $('#sedes').addEventListener('click', function (e) { var a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (!a.hasAttribute('aria-current')) location.replace(a.href); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') avisa({ paseo: 'cierra' }); });
  }
  document.addEventListener('visibilitychange', function () { if (modo === 'vivo') R.sigue(!document.hidden); });
  new ResizeObserver(function () { marcas(); margen(); }).observe(mando);
  function franja() { paseo.style.setProperty('--av', $('.aviso').offsetHeight + 'px'); }
  window.addEventListener('resize', function () { franja(); marcas(); margen(); lee(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(marcas);
  var pide; try { pide = new URLSearchParams(location.search).get('lang'); } catch (e) { /* nada */ }
  idioma(pide); foto(0); franja(); requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.add('lista'); }); });
  if (DENTRO && Q.get('entra') === '1') entrar.click();
})();
