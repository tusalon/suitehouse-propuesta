/* Our members: directorio de ejemplo. Todos los negocios, personas, fotos, notas y precios son inventados. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  var quiet = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var box = $('#members');
  if (!box) return;

  var T = {
    en: {
      esp: 'Specialty', sede: 'Location', tipo: 'Type of business',
      ambas: 'Both', todos: 'All', salones: 'Salons', solos: 'Independents',
      titulo: 'All professionals', en: ' in ', uno: '1 business', varios: '{n} businesses',
      verTodos: 'See all {n}', busca: 'Name or service',
      desde: 'From ${p}', reservar: 'Book', ver: 'See {n}’s page', suite: 'Suite', equipo: 'Team of {k}', atiende: 'With {p}',
      nota: '{r} out of 5, {k} reviews', ejemplo: 'Made-up business, for design purposes only.',
      volver: 'Back to the directory', cerrar: 'Close', servicios: 'Services', galeria: 'Photos from {n}',
      donde: 'Where', horario: 'Hours', idiomas: 'Languages', min: '{m} min',
      toast: 'On the real site, this button opens {n}’s booking page.'
    },
    es: {
      esp: 'Especialidad', sede: 'Sede', tipo: 'Tipo de negocio',
      ambas: 'Ambas', todos: 'Todos', salones: 'Salones', solos: 'Independientes',
      titulo: 'Todos los profesionales', en: ' en ', uno: '1 negocio', varios: '{n} negocios',
      verTodos: 'Ver los {n}', busca: 'Nombre o servicio',
      desde: 'Desde ${p}', reservar: 'Reservar', ver: 'Ver la ficha de {n}', suite: 'Suite', equipo: 'Equipo de {k}', atiende: 'Atiende {p}',
      nota: '{r} sobre 5, {k} reseñas', ejemplo: 'Negocio inventado, solo para enseñar el diseño.',
      volver: 'Volver al directorio', cerrar: 'Cerrar', servicios: 'Servicios', galeria: 'Fotos de {n}',
      donde: 'Dónde', horario: 'Horario', idiomas: 'Idiomas', min: '{m} min',
      toast: 'En la web real, este botón abre la reserva de {n}.'
    }
  };

  var ESP = [
    { id: 'unas', es: 'Uñas', en: 'Nails', img: 'camila-2' },
    { id: 'cabello', es: 'Cabello', en: 'Hair', img: 'dani-2' },
    { id: 'barberia', es: 'Barbería', en: 'Barber', img: 'marcus-2' },
    { id: 'cejas', es: 'Cejas y pestañas', en: 'Brows and lashes', img: 'renata-2' },
    { id: 'piel', es: 'Piel', en: 'Skin', img: 'noor-2' },
    { id: 'maquillaje', es: 'Maquillaje', en: 'Makeup', img: 'valeria-2' }
  ];
  var SEDES = { 'Pembroke Pines': '10350 Pines Blvd, Pembroke Pines', 'Doral': '7901 NW 36th St, Doral' };
  var H = {
    a: { es: 'Martes a sábado, de 10:00 a 18:00', en: 'Tuesday to Saturday, 10 am to 6 pm' },
    b: { es: 'Lunes a viernes, de 9:00 a 17:00', en: 'Monday to Friday, 9 am to 5 pm' },
    c: { es: 'Miércoles a domingo, de 11:00 a 19:00', en: 'Wednesday to Sunday, 11 am to 7 pm' }
  };
  var I = { ee: { es: 'Español e inglés', en: 'Spanish and English' }, pe: { es: 'Portugués, español e inglés', en: 'Portuguese, Spanish and English' }, i: { es: 'Inglés', en: 'English' }, ae: { es: 'Inglés y árabe', en: 'English and Arabic' } };

  /* servicios: [español, inglés, minutos, precio] */
  var P = [
    { id: 'lirio', n: 'Lirio Nail Atelier', eq: 3, e: 'unas', s: 'Pembroke Pines', su: 4, r: '4.9', k: 112, h: 'a', i: 'ee', g: ['lirio-1', 'lirio-2'],
      b: { es: 'Tres manicuristas y una mesa larga junto a la ventana. Trabajan en gel, acrílico y uña natural, con cita y sin prisa.', en: 'Three nail artists and one long table by the window. Gel, acrylic and natural nails, by appointment and unhurried.' },
      v: [['Manicura en gel', 'Gel manicure', 50, 48], ['Uñas acrílicas', 'Acrylic set', 90, 75], ['Pedicura completa', 'Full pedicure', 60, 62]] },
    { id: 'camila', n: 'Camila Nails', p: 'Camila', e: 'unas', s: 'Pembroke Pines', su: 12, r: '5.0', k: 86, h: 'a', i: 'ee', g: ['camila-1', 'camila-2', 'camila-3'],
      b: { es: 'Camila hace uñas naturales, cortas y bien cuidadas. La francesa fina es lo que más le piden.', en: 'Camila does natural nails, short and well kept. Her thin French tip is the most requested.' },
      v: [['Manicura natural', 'Natural manicure', 45, 40], ['Francesa en gel', 'Gel French', 60, 55], ['Refuerzo con gel', 'Builder gel', 75, 60]] },
    { id: 'marcus', n: 'Marcus Fades', p: 'Marcus', e: 'barberia', s: 'Doral', su: 7, r: '5.0', k: 91, h: 'c', i: 'i', g: ['marcus-1', 'marcus-2', 'marcus-3'],
      b: { es: 'Marcus se dedica al degradado limpio y a la barba con navaja. Atiende a una persona cada vez.', en: 'Marcus specializes in clean fades and straight-razor beards. One client at a time.' },
      v: [['Degradado', 'Fade', 45, 38], ['Corte y barba', 'Cut and beard', 60, 52], ['Barba con navaja', 'Razor beard', 30, 28]] },
    { id: 'dani', n: 'Dani Rizos', p: 'Dani', e: 'cabello', s: 'Pembroke Pines', su: 18, r: '4.9', k: 64, h: 'a', i: 'ee', g: ['dani-1', 'dani-2', 'dani-3'],
      b: { es: 'Dani corta y define cabello rizado en seco, rizo a rizo, y enseña a cuidarlo en casa.', en: 'Dani cuts and shapes curly hair dry, curl by curl, and teaches you to care for it at home.' },
      v: [['Corte para rizos', 'Curly cut', 75, 70], ['Definición y secado', 'Wash and define', 60, 55], ['Hidratación profunda', 'Deep conditioning', 40, 45]] },
    { id: 'valeria', n: 'Valeria Makeup', p: 'Valeria', e: 'maquillaje', s: 'Pembroke Pines', su: 15, r: '5.0', k: 38, h: 'c', i: 'ee', g: ['valeria-1', 'valeria-2', 'valeria-3'],
      b: { es: 'Valeria maquilla novias e invitadas con un acabado natural que aguanta toda la noche.', en: 'Valeria does brides and guests with a natural finish that lasts all night.' },
      v: [['Maquillaje social', 'Event makeup', 60, 85], ['Prueba de novia', 'Bridal trial', 90, 120], ['Novia', 'Bridal', 90, 190]] },
    { id: 'mareva', n: 'Estudio Mareva', eq: 2, e: 'cabello', s: 'Doral', su: 3, r: '4.8', k: 147, h: 'b', i: 'ee', g: ['mareva-1', 'mareva-2'],
      b: { es: 'Dos estilistas para corte, color y balayage. Empiezan siempre con una consulta corta delante del espejo.', en: 'Two stylists for cuts, color and balayage. Every visit starts with a short talk in front of the mirror.' },
      v: [['Corte y peinado', 'Cut and blow-dry', 60, 65], ['Balayage', 'Balayage', 180, 220], ['Retoque de raíz', 'Root touch-up', 90, 95]] },
    { id: 'norte', n: 'Norte Barber Room', eq: 3, e: 'barberia', s: 'Pembroke Pines', su: 21, r: '4.9', k: 203, h: 'c', i: 'ee', g: ['norte-1', 'norte-2'],
      b: { es: 'Barbería pequeña de tres sillas. Corte clásico, degradado y toalla caliente.', en: 'A small three-chair barber room. Classic cuts, fades and hot towels.' },
      v: [['Corte clásico', 'Classic cut', 40, 35], ['Corte y barba', 'Cut and beard', 60, 50], ['Corte infantil', 'Kids’ cut', 30, 25]] },
    { id: 'renata', n: 'Arco Cejas', p: 'Renata', e: 'cejas', s: 'Pembroke Pines', su: 9, r: '4.9', k: 78, h: 'b', i: 'pe', g: ['renata-1', 'renata-2', 'renata-3'],
      b: { es: 'Renata mide y dibuja cada ceja antes de tocar un solo pelo. Diseño, laminado y tinte.', en: 'Renata measures and draws each brow before touching a single hair. Shaping, lamination and tint.' },
      v: [['Diseño de cejas', 'Brow shaping', 30, 25], ['Laminado', 'Brow lamination', 50, 65], ['Diseño y tinte', 'Shape and tint', 45, 42]] },
    { id: 'ines', n: 'Inés Lashes', p: 'Inés', e: 'cejas', s: 'Doral', su: 10, r: '5.0', k: 55, h: 'a', i: 'ee', g: ['ines-1', 'ines-2', 'ines-3'],
      b: { es: 'Inés pone pestañas ligeras, pelo a pelo, pensadas para que parezcan tuyas.', en: 'Inés applies light lashes, one by one, made to look like your own.' },
      v: [['Pestañas clásicas', 'Classic set', 100, 90], ['Relleno', 'Refill', 60, 55], ['Lifting de pestañas', 'Lash lift', 50, 70]] },
    { id: 'noor', n: 'Noor Skincare', p: 'Noor', e: 'piel', s: 'Doral', su: 5, r: '4.8', k: 43, h: 'b', i: 'ae', g: ['noor-1', 'noor-2', 'noor-3'],
      b: { es: 'Noor trabaja pieles sensibles con mascarillas de arcilla y productos sin perfume.', en: 'Noor works with sensitive skin, using clay masks and fragrance-free products.' },
      v: [['Facial calmante', 'Calming facial', 60, 80], ['Limpieza profunda', 'Deep cleanse', 75, 95], ['Masaje facial', 'Facial massage', 40, 60]] },
    { id: 'thais', n: 'Estudio Thaís', p: 'Thaís', e: 'maquillaje', s: 'Doral', su: 14, r: '4.9', k: 47, h: 'c', i: 'pe', g: ['thais-1', 'thais-2', 'thais-3'],
      b: { es: 'Thaís es brasileña y le gusta el color: ojos ahumados, labios intensos y piel con luz.', en: 'Thaís is Brazilian and loves color: smoky eyes, bold lips and glowing skin.' },
      v: [['Maquillaje de noche', 'Evening makeup', 60, 75], ['Maquillaje y peinado', 'Makeup and hair', 100, 130], ['Clase individual', 'One-to-one lesson', 90, 110]] },
    { id: 'salvia', n: 'Salvia Skin Room', eq: 2, e: 'piel', s: 'Pembroke Pines', su: 26, r: '4.9', k: 69, h: 'b', i: 'ee', g: ['salvia-1', 'salvia-2'],
      b: { es: 'Una sala tranquila para faciales y cuidado de la piel, con dos esteticistas y luz natural.', en: 'A quiet room for facials and skin care, with two estheticians and natural light.' },
      v: [['Facial de la casa', 'House facial', 60, 85], ['Exfoliación suave', 'Gentle peel', 45, 98], ['Facial y masaje', 'Facial and massage', 90, 135]] }
  ];

  var L = 'en', F = { e: '', s: '', t: '', q: '' }, todo = false, cambios = 0, abierto = null, origen = null, reloj;
  function t(k, v) { var x = T[L][k]; for (var a in v || {}) x = x.replace('{' + a + '}', v[a]); return x; }
  function esp(id) { return ESP.filter(function (e) { return e.id === id; })[0]; }
  function uno(id) { return P.filter(function (p) { return p.id === id; })[0]; }
  function desde(p) { return Math.min.apply(null, p.v.map(function (x) { return x[3]; })); }
  function limpio(x) { return x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function foto(f, tam) {
    return '<img src="img/miembros/' + f + '-400.webp" srcset="img/miembros/' + f + '-400.webp 400w,img/miembros/' + f + '.webp 760w" sizes="' + tam + '" alt="" width="760" height="950" loading="lazy" decoding="async">';
  }
  function nota(p) {
    return '<span class="m-nota"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.3 5.8.8-4.2 4.1 1 5.8L10 14.8l-5.1 2.8 1-5.8L1.7 7.7l5.8-.8z" fill="currentColor"/></svg><span aria-hidden="true">' + p.r + ' (' + p.k + ')</span><span class="sr">' + t('nota', { r: p.r, k: p.k }) + '</span></span>';
  }
  function boton(p, cls, que) {
    return '<button type="button" class="btn ' + cls + '" data-reserva="' + p.id + '" aria-label="' + t('reservar') + ', ' + (que || p.n) + '">' + t('reservar') + '</button>';
  }

  /* ---------- Pintar ---------- */
  var ventanas = $('#m-ventanas'), rejilla = $('#m-rejilla'), filas = $('#m-filas'), vista = $('#m-vista'), hoja = $('#m-hoja'), ficha = $('#m-ficha'), aviso = $('#m-toast'), buscar = $('#m-q'), mas = $('#m-mas');

  function pintar() {
    ventanas.setAttribute('aria-label', t('esp'));
    ventanas.innerHTML = ESP.map(function (e, i) {
      return '<button type="button" class="m-ventana" data-e="' + e.id + '" aria-pressed="false" style="--i:' + i + '"><span class="m-marco">' + foto(e.img, '(max-width:760px) 30vw, 180px') + '</span><span>' + e[L] + '</span></button>';
    }).join('');

    [['#m-sede', 'sede', [['', t('ambas')], ['Pembroke Pines', 'Pembroke Pines'], ['Doral', 'Doral']]],
     ['#m-tipo', 'tipo', [['', t('todos')], ['salon', t('salones')], ['solo', t('solos')]]]].forEach(function (g) {
      var el = $(g[0]);
      el.setAttribute('aria-label', t(g[1]));
      el.innerHTML = g[2].map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="false">' + o[1] + '</button>'; }).join('');
    });
    buscar.placeholder = t('busca');

    rejilla.innerHTML = P.map(function (p) {
      var solo = '(max-width:760px) 46vw, (max-width:1000px) 31vw, 270px';
      var fotos = p.eq
        ? '<span>' + foto(p.g[0], solo) + '</span><span>' + foto(p.g[1], solo) + '</span>'
        : '<span>' + foto(p.g[0], solo) + '</span><span class="m-cara"' + (p.id === 'renata' ? ' style="--cara:-42%"' : '') + '>' + foto(p.g[2], '128px') + '</span>';
      return '<article class="m-tarjeta' + (p.eq ? ' m-salon' : '') + '" data-id="' + p.id + '" style="--vt:m-' + p.id + '"><div class="m-fotos">' + fotos + '</div><div class="m-txt">' +
        '<h4><button type="button" data-abre="' + p.id + '" aria-label="' + t('ver', { n: p.n }) + '">' + p.n + '</button></h4>' +
        '<p class="m-que">' + esp(p.e)[L] + ', ' + p.s + '</p>' +
        '<p class="m-datos"><span>' + t('desde', { p: desde(p) }) + '</span>' + nota(p) + '</p>' + boton(p, 'outline small') + '</div></article>';
    }).join('');

    filas.innerHTML = Object.keys(SEDES).map(function (s) {
      return '<div class="m-sede-lista"><h4>' + s + '</h4><ul>' + P.filter(function (p) { return p.s === s; }).sort(function (a, b) { return a.su - b.su; }).map(function (p, i) {
        return '<li style="--i:' + i + '"><button type="button" class="m-fila" data-abre="' + p.id + '"><span class="m-n">' + (p.su < 10 ? '0' : '') + p.su + '</span><span class="m-nom">' + p.n + '</span><span class="m-esp">' + esp(p.e)[L] + '</span></button></li>';
      }).join('') + '</ul></div>';
    }).join('');
    if (!vista.children.length) {
      vista.innerHTML = P.map(function (p) { return foto(p.g[p.eq ? 0 : 2], '300px').replace('<img', '<img data-id="' + p.id + '"' + (p.id === 'lirio' ? ' class="on"' : '')); }).join('');
    }
  }
  function mirar(id) {
    var ya = $('.on', vista), va = $('[data-id="' + id + '"]', vista);
    if (!va || va === ya) return;
    $$('.antes', vista).forEach(function (x) { x.classList.remove('antes'); });
    if (ya) { ya.classList.remove('on'); ya.classList.add('antes'); }
    va.classList.add('on');
  }

  /* ---------- Filtrar ---------- */
  function pasa(p) {
    if ((F.e && p.e !== F.e) || (F.s && p.s !== F.s)) return false;
    if (F.t && (F.t === 'salon') !== !!p.eq) return false;
    if (!F.q) return true;
    var e = esp(p.e), texto = [p.n, p.p || '', e.es, e.en].concat(p.v.map(function (x) { return x[0] + ' ' + x[1]; })).join(' ');
    return limpio(texto).indexOf(limpio(F.q)) > -1;
  }
  function aplicar(suave) {
    function hacer() {
      var n = 0, filtrado = !!(F.e || F.s || F.t || F.q);
      P.forEach(function (p) { var si = pasa(p); n += si; $('[data-id="' + p.id + '"]', rejilla).hidden = !si; });
      /* Sin filtros se enseñan las primeras filas; el resto sale con el botón */
      rejilla.classList.toggle('m-corta', !filtrado && !todo);
      mas.hidden = filtrado || todo;
      mas.textContent = t('verTodos', { n: P.length });
      $('#m-titulo').textContent = (F.e ? esp(F.e)[L] : t('titulo')) + (F.s ? t('en') + F.s : '');
      $('#m-cuenta').textContent = n === 1 ? t('uno') : t('varios', { n: n });
      $('#m-vacio').hidden = n > 0;
      /* En el teléfono, un independiente sin pareja ocupa la fila entera: su trabajo y su retrato, lado a lado */
      $$('.m-ancha', rejilla).forEach(function (x) { x.classList.remove('m-ancha'); });
      var solos = $$('.m-tarjeta:not(.m-salon):not([hidden])', rejilla);
      if (solos.length % 2) solos[solos.length - 1].classList.add('m-ancha');
      $('#m-limpiar').hidden = !filtrado;
      /* Al filtrar se mueven con la transición, no con la entrada */
      if (suave) $$('.m-tarjeta:not([hidden])', rejilla).forEach(function (x) { x.classList.add('in', 'ya'); });
    }
    $$('.m-ventana').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.e === F.e)); });
    ventanas.classList.toggle('m-con', !!F.e);
    [['#m-sede', F.s], ['#m-tipo', F.t]].forEach(function (g) {
      $$('button', $(g[0])).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === g[1])); });
      marca($(g[0]));
    });
    if (!suave || !d.startViewTransition || quiet) return hacer();
    /* Los nombres de la transición solo existen mientras dura */
    root.classList.add('m-cambia'); cambios++;
    var fin = function () { if (!--cambios) root.classList.remove('m-cambia'); };
    var paso = d.startViewTransition(hacer);
    paso.ready.catch(function () { /* otro filtro llegó antes de terminar: se salta sin error */ });
    paso.finished.then(fin, fin);
  }
  /* La pastilla oscura se recorta sobre la opción elegida */
  function marca(c) {
    var b = $('[aria-pressed="true"]', c); if (!b) return;
    c.style.setProperty('--x', b.offsetLeft + 'px'); c.style.setProperty('--w', b.offsetWidth + 'px');
  }
  function limpiar() { F = { e: '', s: '', t: '', q: '' }; buscar.value = ''; aplicar(true); }

  /* ---------- Página de cada negocio ---------- */
  function pintarFicha(p) {
    var k = p.g.length, tam = '(max-width:760px) 78vw, ' + (k === 2 ? '500px' : '330px');
    hoja.innerHTML =
      '<div class="m-cab"><button type="button" class="m-enlace" data-cierra>' + t('volver') + '</button><button type="button" class="m-cerrar" data-cierra aria-label="' + t('cerrar') + '"></button></div>' +
      '<div class="m-galeria" style="--k:' + k + (k === 2 ? ';--a:1' : '') + '" role="group" tabindex="0" aria-label="' + t('galeria', { n: p.n }) + '">' + p.g.map(function (f) { return foto(f, tam).replace(' loading="lazy"', ''); }).join('') + '</div>' +
      '<div class="m-cuerpo"><div><h2 id="m-nombre">' + p.n + '</h2>' +
      '<p class="m-sub"><span>' + esp(p.e)[L] + '</span><span>' + (p.eq ? t('equipo', { k: p.eq }) : t('atiende', { p: p.p })) + '</span>' + nota(p) + '</p>' +
      '<p>' + p.b[L] + '</p><p class="demo-note">' + t('ejemplo') + '</p><h3>' + t('servicios') + '</h3><ul class="m-serv">' +
      p.v.map(function (x) { var s = x[L === 'es' ? 0 : 1]; return '<li><div>' + s + '<small>' + t('min', { m: x[2] }) + '</small></div><span class="m-precio">$' + x[3] + '</span>' + boton(p, 'outline small', s) + '</li>'; }).join('') +
      '</ul></div><aside class="m-lado">' + boton(p, '') + '<dl>' +
      '<div><dt>' + t('donde') + '</dt><dd>' + t('suite') + '&nbsp;' + p.su + ', ' + SEDES[p.s] + '</dd></div>' +
      '<div><dt>' + t('horario') + '</dt><dd>' + H[p.h][L] + '</dd></div>' +
      '<div><dt>' + t('idiomas') + '</dt><dd>' + I[p.i][L] + '</dd></div></dl></aside></div>' +
      '<div class="m-barra"><span>' + t('desde', { p: desde(p) }) + '</span>' + boton(p, '') + '</div>';
  }
  /* Cada negocio tiene su propia dirección: #member-marcus */
  function direccion(h) {
    try { var u = new URL(location.href); u.hash = h; history.replaceState(null, '', h ? u : u.pathname + u.search); } catch (e) { /* sin historial */ }
  }
  function abrir(id) {
    var p = uno(id);
    if (!p || !ficha.showModal) return;
    abierto = id; pintarFicha(p); ficha.classList.remove('sale');
    if (!ficha.open) { origen = d.activeElement; ficha.showModal(); root.classList.add('m-quieta'); }
    hoja.scrollTop = 0; $('.m-cerrar', ficha).focus({ preventScroll: true });
    direccion('member-' + id);
  }
  function cerrar() {
    if (!ficha.open || ficha.classList.contains('sale')) return;
    callar();
    var fin = function () { ficha.classList.remove('sale'); ficha.close(); };
    if (quiet) return fin();
    ficha.classList.add('sale'); setTimeout(fin, 215);
  }
  ficha.addEventListener('close', function () {
    if (ficha.open) return;
    abierto = null; root.classList.remove('m-quieta'); direccion('');
    if (origen && origen.isConnected) origen.focus({ preventScroll: true });
  });
  ficha.addEventListener('cancel', function (e) { e.preventDefault(); cerrar(); });

  function callar() { if (aviso.hidePopover && aviso.matches(':popover-open')) aviso.hidePopover(); }
  function avisar(id) {
    callar();
    aviso.textContent = t('toast', { n: uno(id).n });
    if (aviso.showPopover) aviso.showPopover();
    clearTimeout(reloj); reloj = setTimeout(callar, 3800);
  }

  /* ---------- Toques ---------- */
  function toque(e) {
    if (e.target === ficha) return cerrar();
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.reserva) return avisar(b.dataset.reserva);
    if (b.dataset.abre) return abrir(b.dataset.abre);
    if ('cierra' in b.dataset) return cerrar();
    if (b.id === 'm-limpiar' || b.id === 'm-limpiar2') return limpiar();
    if (b === mas) {
      var sexta = $$('.m-tarjeta', rejilla).filter(function (x) { return !x.offsetHeight; })[0];
      todo = true; aplicar(false); llegan();
      if (sexta) $('h4 button', sexta).focus({ preventScroll: true });
      return;
    }
    if (b.dataset.e) {
      F.e = F.e === b.dataset.e ? '' : b.dataset.e; aplicar(false);
      if (F.e) $('#m-lista').scrollIntoView({ behavior: quiet ? 'auto' : 'smooth' });
      return;
    }
    if (b.parentNode.id === 'm-sede') { F.s = b.dataset.v; aplicar(true); }
    if (b.parentNode.id === 'm-tipo') { F.t = b.dataset.v; aplicar(true); }
  }
  box.addEventListener('click', toque);
  ficha.addEventListener('click', toque);
  buscar.addEventListener('input', function () { F.q = buscar.value.trim(); aplicar(false); });
  ['pointerover', 'focusin'].forEach(function (ev) { filas.addEventListener(ev, function (e) { var f = e.target.closest('.m-fila'); if (f) mirar(f.dataset.abre); }); });

  /* ---------- Movimiento: cada pieza se marca con .in al llegar a la pantalla ---------- */
  var visto = null, sueltos = [ventanas, filas, vista];
  function llega(el, n) { el.style.setProperty('--d', n); el.classList.add('in'); }
  function llegan() {
    if (!visto) return;
    $$('.m-tarjeta:not(.in)', rejilla).forEach(function (el) { visto.observe(el); });
  }
  if (!quiet && 'IntersectionObserver' in window) {
    visto = new IntersectionObserver(function (es) {
      var n = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting && !(e.boundingClientRect.height && e.boundingClientRect.bottom < 0)) return;
        visto.unobserve(e.target); llega(e.target, n++);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: [0, .12] });
    box.classList.add('m-mov');
    sueltos.forEach(function (el) { visto.observe(el); });
  }

  /* ---------- Idioma y sede: los avisa app.js ---------- */
  function idioma() {
    L = root.lang === 'es' ? 'es' : 'en';
    var llegadas = $$('.m-tarjeta.in', rejilla).map(function (x) { return x.dataset.id; });
    pintar(); aplicar(false);
    /* Lo que ya se había visto se queda puesto, sin repetir la entrada */
    llegadas.forEach(function (id) { $('[data-id="' + id + '"]', rejilla).classList.add('in', 'ya'); });
    sueltos.forEach(function (el) { if (el.classList.contains('in')) el.classList.add('ya'); });
    llegan();
    if (abierto) pintarFicha(uno(abierto));
  }
  d.addEventListener('sh:lang', idioma);
  d.addEventListener('sh:sede', function (e) { F.s = e.detail; aplicar(false); });

  try { var sl = new URLSearchParams(location.search).get('loc'); F.s = sl === 'doral' ? 'Doral' : sl === 'pines' ? 'Pembroke Pines' : ''; } catch (e) { /* nada */ }
  idioma();
  var segs = [$('#m-sede'), $('#m-tipo')];
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(function (x) { x.forEach(function (y) { marca(y.target); }); }); segs.forEach(function (c) { ro.observe(c); }); }
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { segs.forEach(marca); });
  /* Enlace directo a una ficha: espera a que estén sus estilos */
  function directo() {
    var id = location.hash.indexOf('#member-') === 0 && location.hash.slice(8);
    if (id && uno(id) && !abierto) { box.scrollIntoView({ behavior: 'instant' }); abrir(id); }
  }
  if (d.readyState === 'complete') directo(); else window.addEventListener('load', directo);
})();
