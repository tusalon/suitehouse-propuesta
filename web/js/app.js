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

  /* Aparición al hacer scroll y contadores */
  var hasIO = 'IntersectionObserver' in window;
  if (hasIO) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.rv').forEach(function (el) { io.observe(el); });

    new IntersectionObserver(function (es) { tourVisible = es[0].isIntersecting; onScroll(); }, { threshold: .12 }).observe(tour);

    if (!quiet) {
      var cu = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          cu.unobserve(e.target);
          var b = e.target, n = +b.getAttribute('data-count'), t0 = null;
          (function step(t) {
            t0 = t0 || t;
            var k = Math.min(1, (t - t0) / 1200);
            b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
            if (k < 1) requestAnimationFrame(step);
          })(performance.now());
        });
      }, { threshold: .6 });
      $$('[data-count]').forEach(function (b) { cu.observe(b); });
    }
  } else {
    $$('.rv').forEach(function (el) { el.classList.add('on'); });
  }
  onScroll();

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
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); }); });
  var wanted = null;
  try { wanted = new URLSearchParams(location.search).get('lang') || localStorage.getItem('sh-lang'); } catch (e) { /* nada */ }
  if (wanted === 'es') setLang('es', false);

  /* «Solicitar esta suite» deja la suite elegida en el formulario */
  var form = $('#tour-form'), ok = $('#tour-ok'), err = $('#f-err');
  $$('[data-suite]').forEach(function (a) {
    a.addEventListener('click', function () { form.suite.value = a.getAttribute('data-suite'); showForm(); });
  });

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
      setSede(a.getAttribute('data-loc'));
      showForm();
      try {
        var u = new URL(location.href);
        u.searchParams.set('loc', SEDES[sede].slug);
        history.replaceState(null, '', u);
      } catch (e2) { /* sin historial */ }
    });
  });
  form.loc.addEventListener('change', function () { setSede(form.loc.value); });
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
    var box = ok.closest('.rv'); if (box) box.classList.add('on');
    ok.focus();
  });
  $('#ok-back').addEventListener('click', function () { form.reset(); form.loc.value = sede; showForm(); form.first.focus(); });

  /* Normas en una ventana */
  var dlg = $('#policies');
  $('#open-policies').addEventListener('click', function () {
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  });
  function closeDlg() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  $('#close-policies').addEventListener('click', closeDlg);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });
})();
