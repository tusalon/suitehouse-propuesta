/* Suite House & Co — propuesta · LR Agency. Sin librerías. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  var quiet = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var TXT = {
    en: {
      title: 'Salon Suites for Lease in Pembroke Pines | Suite House & Co',
      desc: 'Luxury salon suites for beauty and wellness professionals in Pembroke Pines, FL. 35 suites, 6 sizes, 24/7 access, all utilities included. Book a tour today.',
      okTitle: 'Thank you, {name}!',
      okText: 'We received your request for {what} in {loc}. A leasing agent will contact you shortly to schedule your {meet}.',
      descDoral: 'Luxury salon suites for beauty and wellness professionals in Doral, FL. Book a tour today.',
      any: 'a suite', one: 'the {s} suite', tour: 'in-person tour', call: 'phone call',
      errReq: 'Please fill in your name, phone and email.',
      errEmail: 'Please enter a valid email address.'
    },
    es: {
      title: 'Suites de belleza en renta en Pembroke Pines | Suite House & Co',
      desc: 'Suites de lujo para profesionales de la belleza y el bienestar en Pembroke Pines, FL. 35 suites, 6 tamaños, acceso 24/7 y servicios incluidos. Agenda tu visita.',
      okTitle: '¡Gracias, {name}!',
      okText: 'Recibimos tu solicitud de {what} en {loc}. Un agente de leasing te contactará pronto para agendar tu {meet}.',
      descDoral: 'Suites de lujo para profesionales de la belleza y el bienestar en Doral, FL. Agenda tu visita.',
      any: 'una suite', one: 'la suite {s}', tour: 'visita en persona', call: 'llamada',
      errReq: 'Completa tu nombre, teléfono y correo.',
      errEmail: 'Escribe un correo electrónico válido.'
    }
  };
  var lang = 'en', paintSede = function () {};

  /* Año */
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* Navegación */
  var nav = $('#nav'), burger = $('#burger'), links = $('#links');
  function setMenu(open) {
    if (open) root.style.setProperty('--nav-bottom', Math.round(nav.getBoundingClientRect().bottom) + 'px');
    links.classList.toggle('open', open);
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); burger.focus(); } });
  window.addEventListener('resize', function () { if (window.innerWidth > 1100) setMenu(false); });

  /* Barra fija de móvil: aparece al pasar la portada y se quita al llegar al formulario */
  var bar = $('#bar'), tour = $('#tour'), tourVisible = false;
  function onScroll() {
    nav.classList.toggle('solid', window.scrollY > 10);
    if (bar) bar.classList.toggle('show', window.scrollY > 520 && !tourVisible);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { tourVisible = es[0].isIntersecting; onScroll(); }, { threshold: .12 }).observe(tour);
  }
  onScroll();

  /* La marca que se desliza entre opciones (sedes, idioma) */
  var thumbs = [];
  function addThumb(box, sel) {
    var t = d.createElement('span');
    t.className = 'thumb'; t.setAttribute('aria-hidden', 'true');
    box.insertBefore(t, box.firstChild);
    box.classList.add('thumbed');
    thumbs.push({ box: box, sel: sel, el: t });
  }
  function moveThumbs(live) {
    thumbs.forEach(function (t) {
      var on = $(t.sel, t.box); if (!on) return;
      t.el.classList.toggle('live', !!live);
      t.el.style.width = on.offsetWidth + 'px';
      t.el.style.height = on.offsetHeight + 'px';
      t.el.style.transform = 'translate(' + on.offsetLeft + 'px,' + on.offsetTop + 'px)';
    });
  }
  function replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  /* Idioma: el inglés vive en el HTML; el español, en js/es.js */
  var ES = window.SH_ES || {};
  var nodes = $$('[data-i18n]'), attrNodes = $$('[data-i18n-attrs]');
  nodes.forEach(function (el) { el._en = el.innerHTML; });
  attrNodes.forEach(function (el) {
    el._attrs = el.getAttribute('data-i18n-attrs').split(';').map(function (p) {
      var a = p.split(':'); return { name: a[0], key: a[1], en: el.getAttribute(a[0]) };
    });
  });
  var metaDesc = $('meta[name="description"]');
  function setLang(l, save) {
    lang = l === 'es' ? 'es' : 'en';
    nodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      el.innerHTML = lang === 'es' && ES[k] != null ? ES[k] : el._en;
    });
    attrNodes.forEach(function (el) {
      el._attrs.forEach(function (a) { el.setAttribute(a.name, lang === 'es' && ES[a.key] != null ? ES[a.key] : a.en); });
    });
    root.lang = lang;
    paintSede();
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false'); });
    if (save) { try { localStorage.setItem('sh-lang', lang); } catch (e) { /* sin almacenamiento */ } }
  }
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); moveThumbs(true); }); });
  var wanted = null;
  try { wanted = new URLSearchParams(location.search).get('lang') || localStorage.getItem('sh-lang'); } catch (e) { /* nada */ }
  if (wanted === 'es') setLang('es', false);

  /* «Solicitar esta suite» deja la suite elegida en el formulario */
  var form = $('#tour-form'), ok = $('#tour-ok'), err = $('#f-err');
  $$('[data-suite]').forEach(function (a) {
    a.addEventListener('click', function () { form.suite.value = a.getAttribute('data-suite'); showForm(); markSuite(); });
  });

  /* Al llegar al formulario, el campo de la suite avisa de que ya está elegida */
  function markSuite() {
    if (quiet || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect(); replay(form.suite, 'picked');
    }, { threshold: 1 });
    io.observe(form.suite);
  }

  /* Sedes: las dos pestañas de arriba. ?loc=doral abre Doral directamente (ficha de Google, anuncios) */
  var SEDES = {
    'Pembroke Pines': { slug: 'pines', map: '10350+Pines+Blvd+Suite+D106A,+Pembroke+Pines,+FL+33026' },
    'Doral': { slug: 'doral', map: '7901+NW+36th+St+Suite+102,+Doral,+FL+33166' }
  };
  var sede = 'Pembroke Pines', tabs = $$('.sedes a'), map = $('.map iframe');
  paintSede = function () {
    $$('.js-sede').forEach(function (el) { el.textContent = sede; });
    d.title = TXT[lang].title.replace('Pembroke Pines', sede);
    if (metaDesc) metaDesc.setAttribute('content', sede === 'Doral' ? TXT[lang].descDoral : TXT[lang].desc);
  };
  function setSede(name) {
    sede = SEDES.hasOwnProperty(name) ? name : 'Pembroke Pines';
    tabs.forEach(function (a) {
      if (a.getAttribute('data-loc') === sede) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    $$('[data-sede]').forEach(function (el) { el.hidden = el.getAttribute('data-sede') !== sede; });
    var src = 'https://www.google.com/maps?q=' + SEDES[sede].map + '&output=embed';
    if (map.getAttribute('src') !== src) map.setAttribute('src', src);
    form.loc.value = sede;
    paintSede();
  }
  tabs.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (a.getAttribute('data-loc') !== sede) {
        setSede(a.getAttribute('data-loc'));
        moveThumbs(true);
        $$('[data-sede]:not([hidden]),.hero-place').forEach(function (el) { replay(el, 'swap'); });
      }
      showForm();
      try {
        var u = new URL(location.href);
        u.searchParams.set('loc', SEDES[sede].slug);
        history.replaceState(null, '', u);
      } catch (e2) { /* sin historial */ }
    });
  });
  form.loc.addEventListener('change', function () { setSede(form.loc.value); moveThumbs(true); });
  var slug = null;
  try { slug = new URLSearchParams(location.search).get('loc'); } catch (e) { /* nada */ }
  setSede(slug === 'doral' ? 'Doral' : 'Pembroke Pines');

  /* Formulario (demostración: valida y confirma, no envía nada) */
  function showForm() { ok.hidden = true; form.hidden = false; }
  function fail(field, msg) {
    err.textContent = msg; err.hidden = false;
    field.setAttribute('aria-invalid', 'true'); field.focus();
  }
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var t = TXT[lang];
    err.hidden = true;
    ['first', 'last', 'phone', 'email'].forEach(function (n) { form[n].removeAttribute('aria-invalid'); });
    var missing = ['first', 'last', 'phone', 'email'].filter(function (n) { return !form[n].value.trim(); });
    if (missing.length) return fail(form[missing[0]], t.errReq);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.value.trim())) return fail(form.email, t.errEmail);
    var what = form.suite.value ? t.one.replace('{s}', form.suite.value) : t.any;
    $('#ok-title').textContent = t.okTitle.replace('{name}', form.first.value.trim());
    $('#ok-text').textContent = t.okText.replace('{what}', what).replace('{loc}', form.loc.value).replace('{meet}', form.meet.value === 'call' ? t.call : t.tour);
    /* El botón del calendario abre el tour de la sede elegida en el Calendly actual de Suite House.
       Solo aparece si se pidió visita en persona. */
    var cal = $('#ok-cal'), calNote = $('#ok-cal-note'), inPerson = form.meet.value !== 'call';
    cal.href = 'https://calendly.com/suitehouse/' + (form.loc.value === 'Doral' ? 'tour-suite-house-doral' : 'tour-suite-house-pines');
    cal.hidden = !inPerson; calNote.hidden = !inPerson;
    form.hidden = true; ok.hidden = false;
    ok.focus();
  });
  $('#ok-back').addEventListener('click', function () { form.reset(); form.loc.value = sede; showForm(); form.first.focus(); });

  /* Movimiento: la entrada de la portada y las dos fotos que se abren */
  addThumb($('.sedes'), 'a[aria-current="true"]');
  addThumb($('.lang'), 'button[aria-pressed="true"]');
  moveThumbs(false);
  window.addEventListener('resize', function () { moveThumbs(false); });
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { moveThumbs(false); });
  $$('#links > *').forEach(function (el, i) { el.style.setProperty('--i', i); });

  var h1 = $('#h-hero'), photo = $('.hero-photo');
  function whenLoaded(img, fn) {
    if (img.complete) return fn();
    img.addEventListener('load', fn, { once: true });
    img.addEventListener('error', fn, { once: true });
  }
  if (!quiet) {
    var words = h1.textContent.trim().split(/\s+/);
    h1.textContent = '';
    words.forEach(function (w, i) {
      var out = d.createElement('span'), inn = d.createElement('span');
      out.className = 'w'; inn.textContent = w; inn.style.setProperty('--i', i);
      out.appendChild(inn);
      if (i) h1.appendChild(d.createTextNode(' '));
      h1.appendChild(out);
    });
    /* Espera a la letra de la marca, pero nunca más de 0,4 s */
    var go = function () { h1.classList.add('ready'); };
    if (d.fonts && d.fonts.load) d.fonts.load('1em "SH Leony"').then(go, go);
    setTimeout(go, 400);
  } else { h1.classList.add('ready'); }
  whenLoaded($('img', photo), function () { photo.classList.add('on'); });

  var curtains = $$('.curtain');
  if ('IntersectionObserver' in window) {
    /* Se observa el marco, no la foto: el navegador no ve lo que está recortado por su propia cortina */
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        whenLoaded($('img', e.target), function () { e.target.classList.add('on'); });
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: .15 });
    curtains.forEach(function (el) { cio.observe(el); });
  } else { curtains.forEach(function (el) { el.classList.add('on'); }); }

  /* Normas en una ventana */
  var dlg = $('#policies');
  $('#open-policies').addEventListener('click', function () {
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  });
  function closeDlg() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  $('#close-policies').addEventListener('click', closeDlg);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });
})();
