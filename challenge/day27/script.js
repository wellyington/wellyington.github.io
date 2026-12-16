/* Pilatus Engineering — Day 27 concept
   Plain JS. Three.js is lazy-loaded from a CDN only when the device can afford it. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conn = navigator.connection || {};
  var slowNet = !!conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '');

  /* ---------- Nav ---------- */
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu');

  function onScrollNav() { nav.classList.toggle('is-solid', window.scrollY > 40); }
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  var root = document.documentElement;
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (window.__lenis) { open ? window.__lenis.stop() : window.__lenis.start(); }
    if (open) { var first = menu.querySelector('a'); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 60); }
  }
  function closeMenu() { if (menu.classList.contains('is-open')) setMenu(false); }
  toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a[href^="#"]')) closeMenu(); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 960) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { closeMenu(); toggle.focus(); } });

  /* ---------- CTA → preselect enquiry topic ---------- */
  var topicSel = document.getElementById('f-topic');
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-topic]');
    if (!a || !topicSel) return;
    var t = a.getAttribute('data-topic');
    for (var i = 0; i < topicSel.options.length; i++) {
      if (topicSel.options[i].text === t) { topicSel.selectedIndex = i; break; }
    }
  });


  /* ---------- Vehicle catalogue: filters, show-all, enquiry prefill ---------- */
  var grid = document.getElementById('catalog-grid');
  if (grid) {
    var cars = [].slice.call(grid.querySelectorAll('.car'));
    var chips = [].slice.call(document.querySelectorAll('.catalog__filters .chip'));
    var more = document.getElementById('catalog-more');
    var filter = 'all';
    function applyFilter() {
      cars.forEach(function (c) {
        var ok = filter === 'all' || c.getAttribute('data-cat').split(' ').indexOf(filter) > -1;
        c.hidden = !ok;
      });
      var showAll = filter !== 'all' || grid.classList.contains('expanded');
      grid.classList.toggle('show-all', showAll);
      if (more) more.hidden = showAll;
    }
    chips.forEach(function (b) {
      b.addEventListener('click', function () {
        filter = b.getAttribute('data-filter');
        chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        applyFilter();
      });
    });
    if (more) more.addEventListener('click', function () { grid.classList.add('expanded'); applyFilter(); var f = grid.querySelector('.car.is-extra a'); if (f) f.focus({ preventScroll: true }); });
    applyFilter();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-vehicle]');
    if (!a) return;
    var v = document.getElementById('f-vehicle');
    if (v) v.value = a.getAttribute('data-vehicle').replace(/&amp;/g, '&');
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 45-year counter ---------- */
  var num = document.querySelector('[data-count]');
  if (num && 'IntersectionObserver' in window && !reduced) {
    var target = +num.getAttribute('data-count');
    num.textContent = '0';
    var cio = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      cio.disconnect();
      var t0 = performance.now(), dur = 1800;
      (function tick(now) {
        var k = Math.min(1, (now - t0) / dur);
        var e = 1 - Math.pow(1 - k, 4);
        num.textContent = String(Math.round(e * target));
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    }, { threshold: 0.5 });
    cio.observe(num);
  }

  /* ---------- Enquiry form → prefilled email / WhatsApp ---------- */
  var form = document.getElementById('enquiry');
  var PHONE_WA = '260957682392';
  var ROUTES = {
    'Service booking': 'servicemanager@pilatus.co.zm',
    'BMW service enquiry': 'servicemanager@pilatus.co.zm',
    'Bodyshop quote': 'servicemanager@pilatus.co.zm',
    'Parts enquiry': 'stores@pilatus.co.zm'
  };
  var DEFAULT_TO = 'salesone@pilatus.co.zm';

  if (form) {
    var err = document.getElementById('f-error');
    var status = document.getElementById('f-status');
    var nameIn = document.getElementById('f-name');
    var lastSubmitter = null;
    form.querySelectorAll('button[type=submit]').forEach(function (b) {
      b.addEventListener('click', function () { lastSubmitter = b; });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var via = (e.submitter || lastSubmitter || {}).value || 'email';
      var d = new FormData(form);
      var name = (d.get('name') || '').trim();

      if (!name) {
        err.textContent = 'Please add your name so the team knows who to reply to.';
        err.hidden = false;
        nameIn.setAttribute('aria-invalid', 'true');
        nameIn.focus();
        return;
      }
      err.hidden = true;
      nameIn.removeAttribute('aria-invalid');

      var topic = d.get('topic');
      var lines = [
        'Hello Pilatus Engineering,',
        '',
        'Enquiry: ' + topic,
        'Name: ' + name
      ];
      if (d.get('phone')) lines.push('Phone: ' + d.get('phone').trim());
      if (d.get('vehicle')) lines.push('Vehicle / model: ' + d.get('vehicle').trim());
      if (d.get('date')) lines.push('Preferred date: ' + d.get('date'));
      if ((d.get('message') || '').trim()) { lines.push('', d.get('message').trim()); }
      lines.push('', 'Thank you.');
      var body = lines.join('\n');

      var url;
      if (via === 'whatsapp') {
        url = 'https://wa.me/' + PHONE_WA + '?text=' + encodeURIComponent(body);
        window.open(url, '_blank', 'noopener');
        status.textContent = 'WhatsApp should now be open with your message ready. Nothing is sent until you press send there.';
      } else {
        var to = ROUTES[topic] || DEFAULT_TO;
        url = 'mailto:' + to + '?subject=' + encodeURIComponent(topic + ' — ' + name) + '&body=' + encodeURIComponent(body);
        window.location.href = url;
        status.textContent = 'Your email app should now be open with the message addressed to ' + to + '. Nothing is sent until you press send there.';
      }
    });
  }


  /* ---------- Smooth scroll (desktop pointers only) + scroll-linked details ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var lenis = null;
  var NAV_OFFSET = -72;

  function scrollToHash(hash) {
    var el = hash === '#top' ? 0 : document.querySelector(hash);
    if (el === null) return false;
    if (lenis) lenis.scrollTo(el, { offset: el === 0 ? 0 : NAV_OFFSET, duration: 1.4 });
    else if (el === 0) window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    return true;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    if (scrollToHash(a.getAttribute('href'))) {
      e.preventDefault();
      if (history.replaceState) history.replaceState(null, '', a.getAttribute('href'));
    }
  });

  if (!reduced && finePointer && !slowNet) {
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js';
    s.async = true;
    s.onload = function () {
      if (!window.Lenis) return;
      lenis = window.__lenis = new window.Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
      lenis.on('scroll', onScroll);
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    };
    document.head.appendChild(s);
  }

  var progress = document.querySelector('.progress');
  var heroMedia = document.querySelector('.hero__media');
  var timeline = document.querySelector('.timeline');
  var par = [
    { el: heroMedia, k: 0.22, self: true },
    { el: document.getElementById('gl'), k: 0.22, self: true },
    { el: document.querySelector('.electric__bg'), k: 0.12 },
    { el: document.querySelector('.aerial img'), k: 0.06 },
    { el: document.querySelector('.post--lead .post__img img'), k: 0.06 }
  ].filter(function (p) { return p.el; });

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY, vh = window.innerHeight;
      var max = document.documentElement.scrollHeight - vh;
      if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0).toFixed(4) + ')';
      if (reduced) return;
      par.forEach(function (p) {
        var r = (p.self ? p.el.parentNode : p.el.parentNode).getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var d = p.self ? Math.max(0, y) * p.k : ((r.top + r.height / 2) - vh / 2) * -p.k;
        if (p.self && y > vh * 1.2) return;
        p.el.style.transform = 'translate3d(0,' + d.toFixed(1) + 'px,0)';
      });
      if (timeline) {
        var tr = timeline.getBoundingClientRect();
        var t = (vh * 0.7 - tr.top) / tr.height;
        timeline.style.setProperty('--tl', Math.min(1, Math.max(0, t)).toFixed(3));
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* nav scrollspy: the last section whose top has passed 45% of the viewport */
  var spyLinks = [].slice.call(document.querySelectorAll('.nav__menu a[href^="#"]:not(.btn)'))
    .map(function (a) { return { a: a, el: document.getElementById(a.getAttribute('href').slice(1)) }; })
    .filter(function (x) { return x.el; });
  var current = null;
  function spyUpdate() {
    var line = window.innerHeight * 0.45, hit = null;
    spyLinks.forEach(function (x) { if (x.el.getBoundingClientRect().top <= line) hit = x; });
    if (hit && hit.el.getBoundingClientRect().bottom < line) hit = null;
    if (hit === current) return;
    if (current) current.a.classList.remove('is-active');
    if (hit) hit.a.classList.add('is-active');
    current = hit;
  }
  window.addEventListener('scroll', function () { requestAnimationFrame(spyUpdate); }, { passive: true });
  spyUpdate();

  /* ---------- Three.js hero: vehicle silhouette + headlight sweep ---------- */
  var canvas = document.getElementById('gl');
  var hero = document.getElementById('hero');
  var hasGL = (function () {
    try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
    catch (x) { return false; }
  })();

  if (canvas && hasGL && !reduced && !slowNet && document.documentElement.classList.contains('anim')) {
    var start = function () {
      import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js')
        .then(function (THREE) { initHero(THREE); })
        .catch(function () { /* photo hero stands on its own */ });
    };
    var defer = function () { ('requestIdleCallback' in window) ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 600); };
    if (document.readyState === 'complete') defer(); else window.addEventListener('load', defer);
  }

  function initHero(THREE) {
    var img = document.getElementById('hero-img');
    if (!img) return;
    var late = performance.now() > 3000;          /* photo already woke up via CSS: don't re-dim it */
    hero.classList.add('gl-live');
    var mobile = window.innerWidth < 760;
    var PER = mobile ? 3.2 : 2.2;                  /* px between sampled points (in 900-px image space) */

    /* Front-view trace of the BT-50 in the hero photo, in 900 x 628 image coordinates. */
    function ring(cx, cy, r, n) { var p = []; for (var k = 0; k <= n; k++) { var a = k / n * Math.PI * 2; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
    var PATHS = [
      [[185,382],[176,330],[182,272],[205,250],[232,203],[407,204],[448,250],[495,270],[510,305],[511,365],[505,378],[240,377],[185,382]],
      [[240,250],[255,212],[400,212],[445,250],[240,250]],
      [[237,270],[495,272]],
      [[179,242],[218,240],[220,262],[181,263],[179,242]],
      [[450,240],[476,242],[477,255],[452,256],[450,240]],
      [[237,280],[297,282],[295,297],[245,296],[237,280]],
      [[470,280],[505,278],[504,296],[472,296],[470,280]],
      [[300,280],[470,280],[460,327],[315,327],[300,280]],
      [[300,387],[310,322],[470,320],[482,388]],
      [[349,345],[432,345],[432,364],[349,364],[349,345]],
      ring(389, 294, 13, 18)
    ];
    var LAMPS = [[267, 289], [488, 288]];

    var src = [], seg = [];
    PATHS.forEach(function (p) {
      var base = src.length;
      for (var k = 1; k < p.length; k++) {
        var ax = p[k-1][0], ay = p[k-1][1], bx = p[k][0], by = p[k][1];
        var n = Math.max(2, Math.ceil(Math.hypot(bx - ax, by - ay) / PER));
        for (var m = (k === 1 ? 0 : 1); m <= n; m++) src.push([ax + (bx - ax) * m / n, ay + (by - ay) * m / n]);
      }
      for (var q = base + 1; q < src.length; q++) seg.push(q - 1, q);
    });
    var N = src.length;

    var pos = new Float32Array(N * 3), tgt = new Float32Array(N * 2), off = new Float32Array(N * 3), delay = new Float32Array(N);
    for (var i = 0; i < N; i++) {
      var a = Math.random() * Math.PI * 2, r = 140 + Math.random() * 520;
      off[i*3] = Math.cos(a) * r; off[i*3+1] = Math.sin(a) * r * 0.7; off[i*3+2] = Math.random();
      delay[i] = (src[i][1] - 200) / 190 * 0.35 + Math.random() * 0.1;   /* assemble roof → bumper */
    }

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !mobile, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75));
    var scene = new THREE.Scene();
    var camera = new THREE.OrthographicCamera(0, 1, 1, 0, -10, 10);

    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setIndex(seg);

    var dc = document.createElement('canvas'); dc.width = dc.height = 64;
    var dx = dc.getContext('2d'), g = dx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    dx.fillStyle = g; dx.fillRect(0, 0, 64, 64);
    var dot = new THREE.CanvasTexture(dc);

    var ptsMat = new THREE.PointsMaterial({ color: 0xdad7cd, size: mobile ? 3 : 3.4, sizeAttenuation: false, map: dot, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    var lineMat = new THREE.LineBasicMaterial({ color: 0xa3b18a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    scene.add(new THREE.LineSegments(geo, lineMat), new THREE.Points(geo, ptsMat));

    /* headlight flares: a soft core + a long anamorphic streak per lamp */
    var flares = LAMPS.map(function () {
      var core = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0xfff4e6, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      var streak = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0xffd9b0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      scene.add(core, streak);
      return { core: core, streak: streak };
    });

    /* map image-space (900 x 628) → hero pixels, following object-fit: cover + object-position */
    var map = { s: 1, x: 0, y: 0 }, W = 1, H = 1;
    function layout() {
      W = hero.clientWidth; H = hero.clientHeight;
      renderer.setSize(W, H, false);
      camera.left = 0; camera.right = W; camera.top = 0; camera.bottom = -H; camera.updateProjectionMatrix();
      var hr = img.parentNode.getBoundingClientRect(), ir = img.getBoundingClientRect();
      var nw = img.naturalWidth || 1600, nh = img.naturalHeight || 1117;
      var sc = Math.max(ir.width / nw, ir.height / nh);
      var op = getComputedStyle(img).objectPosition.split(' ');
      var px = parseFloat(op[0]) / 100, py = parseFloat(op[1] || '50') / 100;
      var k = nw / 900;                              /* image-space → natural pixels */
      map.s = sc * k;
      map.x = ir.left - hr.left + (ir.width - nw * sc) * px;
      map.y = ir.top - hr.top + (ir.height - nh * sc) * py;
      for (var i = 0; i < N; i++) { tgt[i*2] = map.x + src[i][0] * map.s; tgt[i*2+1] = map.y + src[i][1] * map.s; }
      mobile = W < 760;
    }

    function ease(t) { return t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3); }
    function scrollAmt() { var r = hero.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height * 0.5))); }

    var t0 = performance.now(), visible = true, raf = 0, last = 0, minDt = mobile ? 1000 / 30 : 0, shown = false;
    var INTRO = late ? 1800 : 2600;

    function frame(now) {
      if (!visible || document.hidden) { raf = 0; return; }
      raf = requestAnimationFrame(frame);
      if (now - last < minDt) return;
      last = now;

      var t = (now - t0) / INTRO;                     /* 0..1 assemble, then ignite */
      var p = Math.min(1, t);
      var ign = ease((t - 1.0) / 0.35);               /* headlights ignite after assembly */
      var sc = scrollAmt();
      var tt = now * 0.001;

      for (var i = 0; i < N; i++) {
        var k = ease((p - delay[i]) / 0.55), i3 = i * 3;
        var jitter = (1 - k) * 0;
        pos[i3] = tgt[i*2] + off[i3] * (1 - k) + jitter;
        pos[i3+1] = -(tgt[i*2+1] + off[i3+1] * (1 - k));
        pos[i3+2] = 0;
      }
      geo.attributes.position.needsUpdate = true;

      /* once lit, the trace dissolves so the photo leads; scrolling brings a faint echo back */
      var fade = 1 - ign * 0.82 + sc * 0.25;
      ptsMat.opacity = Math.min(1, fade);
      lineMat.opacity = Math.min(0.55, ease((p - 0.55) / 0.45) * 0.55) * fade;

      if (!late) hero.style.setProperty('--dim', (0.3 + 0.7 * ign).toFixed(3));

      var glow = ign * (0.85 + Math.sin(tt * 2.3) * 0.05) + sc * 0.5;
      flares.forEach(function (f, n) {
        var x = map.x + LAMPS[n][0] * map.s, y = -(map.y + LAMPS[n][1] * map.s);
        var base = 46 * map.s;
        f.core.position.set(x, y, 1); f.core.scale.set(base * (1 + sc), base * (1 + sc), 1);
        f.core.material.opacity = Math.min(1, glow);
        var sweep = Math.sin(tt * 0.7 + n) * 0.06 + (sc - 0.5) * 0.12;
        f.streak.position.set(x, y, 1); f.streak.material.rotation = sweep;
        f.streak.scale.set(base * (7 + sc * 9), base * 0.32, 1);
        f.streak.material.opacity = Math.min(0.9, glow * 0.75);
      });

      renderer.render(scene, camera);
      if (!shown) { canvas.classList.add('is-on'); shown = true; }
    }
    function kick() { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); }

    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; kick(); }, { threshold: 0 }).observe(hero);
    document.addEventListener('visibilitychange', kick);
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 150); });
    if (!img.complete) img.addEventListener('load', layout);
    layout();
    kick();
  }
})();
