/* Clínica Kalèa — language switch, WhatsApp links, form, hero light */
(function () {
  'use strict';

  var WA = 'https://wa.me/34645190421?text=';

  /* ---------- Language ---------- */
  var DICT = {
    es: {
      'meta.title': 'Clínica Kalèa | Clínica dental y estética en Estepona',
      'meta.desc': 'Clínica dental y de medicina estética en Estepona. Implantes, alineadores invisibles, estética dental y armonización facial. Atención en español e inglés.',
      'wa.hello': 'Hola, Kalèa. Me gustaría pedir información o una cita.',
      'wa.treat': 'Hola, Kalèa. Me gustaría recibir información sobre: {t}.',
      'wa.form': 'Hola, Kalèa. Soy {name}.\nTeléfono: {phone}\nTratamiento de interés: {treat}',
      'form.err.name': 'Escribe tu nombre para que sepamos quién eres.',
      'form.err.phone': 'Escribe un teléfono con al menos 9 cifras.'
      /* The rest of the Spanish copy lives in index.html and is read into this object on load. */
    },
    en: {
      'meta.title': 'Clínica Kalèa | Dental and aesthetic clinic in Estepona',
      'meta.desc': 'Dental and aesthetic medicine clinic in Estepona, Spain. Implants, clear aligners, cosmetic dentistry and facial harmonisation. We speak English and Spanish.',
      'wa.hello': 'Hello Kalèa, I would like some information or an appointment.',
      'wa.treat': 'Hello Kalèa, I would like some information about: {t}.',
      'wa.form': 'Hello Kalèa, my name is {name}.\nPhone: {phone}\nTreatment I am interested in: {treat}',
      'form.err.name': 'Enter your name so we know who you are.',
      'form.err.phone': 'Enter a phone number with at least 9 digits.',

      'skip': 'Skip to content',
      'home': 'Kalèa Dental Care & Aesthetic, home',
      'menu': 'Menu',
      'nav.label': 'Main',
      'nav.treatments': 'Treatments',
      'nav.visit': 'First visit',
      'nav.journal': 'Journal',
      'nav.faq': 'Questions',
      'nav.contact': 'Contact',
      'lang.label': 'Language',
      'cta.book': 'Book a visit',
      'cta.call': 'Call',
      'dock.label': 'Quick contact',

      'hero.a': 'Smile with',
      'hero.sub': 'Dental and aesthetic clinic in Estepona — your best version starts here',
      'hero.langs': 'We speak English and Spanish.',

      'team.alt': 'Four members of the Kalèa team, smiling',

      'worlds.h': 'Two worlds, one clinic',
      'worlds.p': 'Choose a treatment and ask us on WhatsApp. We have started the message for you.',
      'worlds.dental': 'Dental health',
      'worlds.aesthetic': 'Aesthetic medicine',
      't.general': 'General and preventive dentistry',
      't.orto': 'Orthodontics and clear aligners',
      't.implantes': 'Surgery and implants',
      't.estetica': 'Cosmetic dentistry',
      't.deportiva': 'Sports dentistry',
      't.atm': 'TMJ (jaw joint)',
      't.infantil': 'Children’s orthodontics',
      't.toxina': 'Botulinum toxin',
      't.hialuronico': 'Hyaluronic acid',
      't.rejuv': 'Facial rejuvenation',
      't.polinuc': 'Polynucleotides',
      't.meso': 'Mesotherapy',
      't.rino': 'Non-surgical nose reshaping',
      't.colageno': 'Collagen stimulators',

      'feat.h': 'Featured treatments',
      'feat.1.alt': 'Model of a dental implant with its crown',
      'feat.2.alt': 'Clear dental aligner',
      'feat.3.alt': 'Close-up of a smile in profile',
      'feat.4.alt': 'A hand beside the chin and neck in soft light',
      'feat.1.h': 'Implants',
      'feat.1.p': 'For people who have lost one or more teeth and want a fixed solution, provided a prior study of the bone and gums allows it.',
      'feat.2.h': 'Clear aligners',
      'feat.2.p': 'For people who want to straighten their teeth without braces and are ready to wear the aligners consistently. Not every case is suitable.',
      'feat.3.h': 'Cosmetic dentistry',
      'feat.3.p': 'For people with a healthy mouth who want to work on the colour, shape or proportion of their teeth. If something needs treating, that comes first.',
      'feat.4.h': 'Facial harmonisation',
      'feat.4.p': 'For people who would rather have the face assessed as a whole, with medical judgement, than retouch one isolated spot.',

      'visit.1.alt': 'A Kalèa professional and a patient looking at a dental scan on screen together',
      'visit.2.alt': 'A member of the team explaining a document to a patient at a desk',
      'visit.3.alt': 'Hands passing a Kalèa bag to a patient',
      'place.alt': 'Kalèa reception: a curved, sand-coloured desk and a patient talking to the team',
      'visit.h': 'What your first visit is like',
      'visit.1.h': 'Listening and diagnosis',
      'visit.1.p': 'You tell us what worries you and what you would like. Then we examine you and explain what we see.',
      'visit.2.h': 'A clear plan, in writing',
      'visit.2.p': 'You get the options and the steps in writing, so you can decide calmly.',
      'visit.3.h': 'Treatment at your pace',
      'visit.3.p': 'We start when you decide, and arrange the appointments with you.',

      'why.h': 'Why Kalèa',
      'why.meaning': 'Kalèa is a word of Hawaiian origin that means light, bright. That is how we want coming here to feel: clear.',
      'why.1.h': 'Warmth and empathy',
      'why.1.p': 'We listen without rushing, and without judging how you arrive.',
      'why.2.h': 'Excellence in the detail',
      'why.2.p': 'We take care of what shows, and of what doesn’t.',
      'why.3.h': 'Honesty',
      'why.3.p': 'We tell you what you need and what you don’t.',
      'why.4.h': 'Support throughout',
      'why.4.p': 'You know where you stand before, during and after.',

      'j.h': 'The Kalèa journal',
      'j.intro': 'Clear answers to questions worth asking before you decide. The articles are in Spanish.',
      'j.all': 'See all articles',
      'j.1.alt': 'A gloved hand holding a dental implant with its crown',
      'j.1.h': 'How long does a dental implant last? What matters and how it is checked',
      'j.1.p': 'Before talking about years, it helps to know which part is meant: the one fixed to the bone, the connection or the crown.',
      'j.2.alt': 'Dental model fitted with braces',
      'j.2.h': 'Your first orthodontic visit in Estepona: what to ask',
      'j.2.p': 'What to tell us and what to bring on the first day, especially if you have had braces before.',
      'j.3.alt': 'Two wooden toothbrushes in a glass jar',
      'j.3.h': 'Teeth whitening: three questions before you start',
      'j.3.p': 'Lightening the whole smile is not the same as treating a single darkened tooth.',
      'j.4.alt': 'Unmade bed with white sheets',
      'j.4.h': 'Do you clench your teeth? What to consider besides a splint',
      'j.4.p': 'What to mention at your appointment if you wake up with a tired jaw.',
      'j.5.alt': 'Glasses with light passing through them',
      'j.5.h': 'Why do teeth turn see-through at the tips?',
      'j.5.p': 'Causes, risks and what can be done about how they look.',

      'faq.h': 'Frequently asked questions',
      'faq.1.q': 'Do you speak English?',
      'faq.1.a': 'Yes. We can look after you in English or in Spanish.',
      'faq.2.q': 'Where are you, and how do I park nearby?',
      'faq.2.a': 'We are in the centre of Estepona, at C. Policía Nacional 17, local 4. Before you set off, open the map to see the parking options in the area. If you can’t find the clinic, call us.',
      'faq.3.q': 'How do I book an appointment?',
      'faq.3.a': 'You can book online on Doctoralia, message us on WhatsApp at +34 645 190 421, or call +34 951 543 752 during clinic hours.',
      'faq.3.link': 'Book on Doctoralia',
      'faq.4.q': 'Do you offer children’s orthodontics?',
      'faq.4.a': 'Yes, it is one of our treatments. Tell us your child’s age when you book.',

      'contact.h': 'Contact',
      'contact.phone': 'Phone',
      'contact.email': 'Email',
      'map.open': 'Open in Google Maps',
      'hours.h': 'Opening hours',
      'hours.mt': 'Monday to Thursday',
      'hours.f': 'Friday',
      'hours.ss': 'Saturday and Sunday',
      'hours.closed': 'Closed',

      'form.h': 'Write to us',
      'form.note': 'Continuing opens WhatsApp with your message ready. You check it and send it. This page does not store your details.',
      'form.name': 'Name',
      'form.phone': 'Phone',
      'form.treat': 'Treatment you are interested in',
      'form.unsure': 'I’m not sure yet',
      'form.msg': 'Message (optional)',
      'form.send': 'Continue in WhatsApp',

      'tagline': 'Your best version starts here',
      'foot.label': 'Footer',
      'foot.rights': 'All rights reserved.',
      'foot.legal': 'Legal notice',
      'foot.privacy': 'Privacy'
    }
  };

  var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = 'es';
  var calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* [selector, key attribute, read, write] for text, aria-label and optgroup label */
  var KINDS = [
    ['data-i18n', function (el) { return el.textContent; }, function (el, v) { el.textContent = v; }],
    ['data-i18n-aria', function (el) { return el.getAttribute('aria-label'); }, function (el, v) { el.setAttribute('aria-label', v); }],
    ['data-i18n-alt', function (el) { return el.alt; }, function (el, v) { el.alt = v; }],
    ['data-i18n-label', function (el) { return el.label; }, function (el, v) { el.label = v; }]
  ];

  KINDS.forEach(function (k) {
    $('[' + k[0] + ']').forEach(function (el) {
      var key = el.getAttribute(k[0]);
      if (!(key in DICT.es)) DICT.es[key] = k[1](el).trim();
    });
  });

  function t(key, vars) {
    var s = DICT[lang][key] || DICT.es[key] || '';
    return s.replace(/\{(\w+)\}/g, function (m, n) { return vars && n in vars ? vars[n] : m; });
  }
  function wa(text) { return WA + encodeURIComponent(text); }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'es';
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    document.querySelector('meta[name="description"]').content = t('meta.desc');
    KINDS.forEach(function (k) {
      $('[' + k[0] + ']').forEach(function (el) { k[2](el, t(el.getAttribute(k[0]))); });
    });
    $('[data-wa]').forEach(function (a) { a.href = wa(t(a.getAttribute('data-wa'))); });
    $('[data-wa-treatment]').forEach(function (a) {
      a.href = wa(t('wa.treat', { t: t(a.getAttribute('data-wa-treatment')) }));
    });
    $('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    $('.err').forEach(function (p) { if (!p.hidden) p.textContent = t(p.getAttribute('data-key')); });
  }

  /* Spanish by default; ?lang=en opens in English; the choice is remembered. */
  var first = new URLSearchParams(location.search).get('lang');
  if (!first) { try { first = localStorage.getItem('kalea-lang'); } catch (e) { /* storage blocked */ } }
  setLang(first);

  $('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-lang');
      if (next === lang) return;
      if (document.startViewTransition && !calm.matches) document.startViewTransition(function () { setLang(next); });
      else setLang(next);
      try { localStorage.setItem('kalea-lang', next); } catch (e) { /* storage blocked */ }
    });
  });

  /* ---------- Mobile menu ---------- */
  var top = document.querySelector('.top'), menuBtn = document.getElementById('menu-btn');

  /* The open menu covers the screen: the page behind stops scrolling and leaves the tab order. */
  function setMenu(open) {
    top.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    $('#main, .foot, .dock').forEach(function (el) { el.inert = open; });
  }
  function isOpen() { return top.classList.contains('open'); }

  menuBtn.addEventListener('click', function () { setMenu(!isOpen()); });
  $('.top a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) { setMenu(false); menuBtn.focus(); }
  });
  matchMedia('(min-width: 70rem)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });

  /* ---------- Moving around the page ---------- */
  var gliding = 0;
  function stopGlide() { cancelAnimationFrame(gliding); gliding = 0; }
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (e) { addEventListener(e, stopGlide, { passive: true }); });

  /* One even glide whatever the distance. The goal is measured on every frame, so late images cannot throw it off,
     and any wheel, touch or key hands control straight back. */
  function glideTo(el) {
    var from = scrollY, began = performance.now();
    var pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    function goal() {
      var y = el.id === 'inicio' ? 0 : el.getBoundingClientRect().top + scrollY - pad;
      return Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight));
    }
    var time = Math.max(700, Math.min(1500, 600 + Math.abs(goal() - from) * 0.18));
    stopGlide();
    gliding = requestAnimationFrame(function step(now) {
      var p = Math.min(1, Math.max(0, (now - began) / time));
      var e = p < 0.5 ? 8 * p * p * p * p : 1 - Math.pow(-2 * p + 2, 4) / 2;
      scrollTo({ top: from + (goal() - from) * e, behavior: 'instant' });
      gliding = p < 1 ? requestAnimationFrame(step) : 0;
    });
  }

  $('a[href^="#"]:not(.skip)').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var el = document.getElementById(a.getAttribute('href').slice(1));
      if (!el || calm.matches || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      try { history.pushState(null, '', a.getAttribute('href')); } catch (err) { /* sandboxed preview */ }
      el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
      glideTo(el);
    });
  });

  /* Header: clear over the hero, with its own ground after that; the menu marks the section being read. */
  function onScroll() { top.classList.toggle('scrolled', scrollY > 24); }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var links = $('.nav a');
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      links.forEach(function (a) {
        if (a.getAttribute('href') !== '#' + e.target.id) return;
        if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  links.forEach(function (a) { var el = document.getElementById(a.getAttribute('href').slice(1)); if (el) spy.observe(el); });

  /* ---------- Reveals ---------- */
  if (!calm.matches) {
    $('.worlds-head p, .journal-head p, .meaning, .feat-grid article > div, .steps .num, .steps h3, .steps p, .lead-art > div, .addr, .info h3, .hours, .form').forEach(function (el) { el.classList.add('fade'); });
    $('.row, .values > div, .journal article:not(.lead-art), .qa details, .ways div').forEach(function (el) { el.classList.add('line'); });
    document.documentElement.classList.add('anim');

    var seen = new IntersectionObserver(function (entries) {
      var n = 0, row = -1, lastTop = -1;
      entries.sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
      entries.forEach(function (e) {
        var box = e.boundingClientRect, el = e.target;
        /* Also reveal what a fast jump has already left above the window. */
        if (!e.isIntersecting && box.top > 0) return;
        /* Lines go down the page together, side by side; pictures go one after another. */
        if (el.classList.contains('line')) {
          if (box.top - lastTop > 8) row++;
          lastTop = box.top;
          el.style.setProperty('--i', Math.min(Math.max(row, 0), 7) * 0.7);
        } else el.style.setProperty('--i', e.isIntersecting && el.matches('article, li') ? n++ : 0);
        el.classList.add('in');
        seen.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    $('.worlds-head, .split, .half, .feat-grid article, .steps li, .why-in, .journal-head, .faq-in, .hours, .line, .lead-art, .addr, .info h3, .form, .head, .meaning').forEach(function (el) { seen.observe(el); });
    addEventListener('beforeprint', function () { document.documentElement.classList.remove('anim'); });
  }

  /* ---------- Form ---------- */
  var form = document.getElementById('form');

  function check(input, key, ok) {
    var p = document.getElementById(input.getAttribute('aria-describedby'));
    input.setAttribute('aria-invalid', String(!ok));
    p.hidden = ok;
    p.setAttribute('data-key', key);
    p.textContent = ok ? '' : t(key);
    return ok;
  }
  function checkName() { return check(form.elements.name, 'form.err.name', form.elements.name.value.trim() !== ''); }
  function checkPhone() { return check(form.elements.phone, 'form.err.phone', form.elements.phone.value.replace(/\D/g, '').length >= 9); }

  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') !== 'true') return;
    if (e.target.name === 'name') checkName(); else checkPhone();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var okName = checkName(), okPhone = checkPhone(), f = form.elements;
    if (!okName || !okPhone) { (okName ? f.phone : f.name).focus(); return; }
    var text = t('wa.form', { name: f.name.value.trim(), phone: f.phone.value.trim(), treat: f.treatment.value });
    if (f.message.value.trim()) text += '\n\n' + f.message.value.trim();
    var a = document.createElement('a');
    a.href = wa(text); a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* The copyright year keeps itself current */
  document.getElementById('year').textContent = Math.max(2026, new Date().getFullYear());

  /* ---------- Today's hours ---------- */
  var names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var day = names.indexOf(new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Europe/Madrid' }).format(new Date()));
  $('[data-days]').forEach(function (r) {
    if (r.getAttribute('data-days').split(' ').indexOf(String(day)) > -1) r.classList.add('today');
  });

  /* ---------- Tan accent: only once the real typeface is in, since the cut depends on its metrics ---------- */
  if (document.fonts && document.fonts.load) {
    document.fonts.load('400 100px "Ibarra Real Nova"', 'è').then(function (f) {
      if (f.length) document.documentElement.classList.add('fonts');
    }, function () { /* accent stays ink */ });
  }

  /* ---------- Hero light: caustics through shallow water ---------- */
  var THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
  var host = document.getElementById('water');
  var still = calm;
  var small = matchMedia('(max-width: 47.99rem)').matches;
  var saver = navigator.connection && navigator.connection.saveData;
  var weak = navigator.deviceMemory && navigator.deviceMemory < 4;

  /* Data saver and low-memory devices keep the CSS light and never download Three.js. */
  if (!saver && !weak && window.WebGLRenderingContext) {
    var go = function () { (window.requestIdleCallback || setTimeout)(function () { import(THREE_URL).then(light).catch(function () { /* CSS light stays */ }); }); };
    if (document.readyState === 'complete') go(); else addEventListener('load', go);
  }

  function light(THREE) {
    var renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'low-power' });
    var scale = small ? 0.6 : 0.75;   /* the light is soft, so it never needs full resolution */
    var gap = 1000 / (small ? 24 : 30);
    renderer.setPixelRatio(scale);

    var uniforms = { uT: { value: 0 }, uR: { value: new THREE.Vector2(1, 1) } };
    var material = new THREE.ShaderMaterial({
      uniforms: uniforms,
      depthTest: false, depthWrite: false,
      vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: [
        'precision highp float;',
        'uniform float uT; uniform vec2 uR;',
        /* One travelling wave: adds its slope to g and its curvature to h (xx, yy, xy). */
        'void wave(vec2 p, vec2 d, float f, float a, float s, inout vec2 g, inout vec3 h){',
        '  float ph = dot(p, d) * f + uT * s;',
        '  g += a * f * d * cos(ph);',
        '  h -= a * f * f * sin(ph) * vec3(d.x * d.x, d.y * d.y, d.x * d.y);',
        '}',
        /* Where the surface focuses light, the area it lands on shrinks: brightness = 1 / |det|. */
        'float caustic(vec2 p, float depth){',
        '  vec2 g = vec2(0.0); vec3 h = vec3(0.0);',
        '  p += 0.22 * vec2(sin(p.y * 1.3 + uT * 0.11), sin(p.x * 1.1 - uT * 0.09));',
        '  wave(p, vec2( 0.92, 0.39), 2.3, 0.110, 0.31, g, h);',
        '  wave(p, vec2(-0.42, 0.91), 2.9, 0.080, 0.27, g, h);',
        '  wave(p, vec2( 0.64,-0.77), 3.7, 0.052, 0.36, g, h);',
        '  wave(p, vec2( 0.17, 0.98), 5.1, 0.027, 0.42, g, h);',
        '  wave(p, vec2(-0.88, 0.47), 6.3, 0.018, 0.49, g, h);',
        '  float det = (1.0 + depth * h.x) * (1.0 + depth * h.y) - depth * depth * h.z * h.z;',
        '  return 1.0 / (abs(det) + 0.16);',
        '}',
        'void main(){',
        '  vec2 uv = gl_FragCoord.xy / uR;',
        '  vec2 p = (gl_FragCoord.xy - 0.5 * uR) / min(uR.y, uR.x * 1.4) * 3.5;',
        '  float c = caustic(p, 0.95);',
        '  c = smoothstep(0.55, 5.2, c);',
        '  float shaft = exp(-pow((uv.x - 0.66 + (uv.y - 0.5) * 0.34) * 2.6, 2.0));',
        '  vec3 base = mix(vec3(0.850, 0.935, 0.938), vec3(0.925, 0.973, 0.973), uv.y * 0.55 + shaft * 0.45);',
        '  vec3 lit  = mix(vec3(1.0, 0.995, 0.990), vec3(0.975, 0.895, 0.855), shaft * 0.6);',
        '  vec3 col = mix(base, lit, clamp(c * (0.62 + 0.5 * shaft) + shaft * 0.28, 0.0, 1.0));',
        '  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0;',
        '  gl_FragColor = vec4(col, 1.0);',
        '}'
      ].join('\n')
    });

    var scene = new THREE.Scene();
    var camera = new THREE.Camera();
    var mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    mesh.frustumCulled = false;
    scene.add(mesh);

    var raf = 0, last = 0, clock = 40, visible = true;

    function draw() { uniforms.uT.value = clock; renderer.render(scene, camera); }
    function size() {
      renderer.setSize(host.clientWidth, host.clientHeight, false);
      renderer.getDrawingBufferSize(uniforms.uR.value);
      draw();
    }
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (now - last < gap - 2) return;
      clock += Math.min(now - last, 100) / 1000;
      last = now;
      draw();
    }
    /* Runs only while the hero is on screen, the tab is open and motion is welcome. */
    function sync() {
      var run = visible && !document.hidden && !still.matches;
      if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    }

    host.appendChild(renderer.domElement);
    renderer.domElement.addEventListener('webglcontextlost', function () { renderer.domElement.classList.remove('on'); });
    size();
    requestAnimationFrame(function () { renderer.domElement.classList.add('on'); });
    new ResizeObserver(size).observe(host);
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; sync(); }).observe(host);
    document.addEventListener('visibilitychange', sync);
    if (still.addEventListener) still.addEventListener('change', sync);
    sync();
  }
})();
