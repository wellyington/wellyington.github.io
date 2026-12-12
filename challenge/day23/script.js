/* Davies Automotive Equipment — Day 23
   Plain script, no modules: works from file:// and on GitHub Pages. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobileQuery = window.matchMedia('(max-width: 820px), (pointer: coarse) and (max-width: 1024px)');

  /* ---------------- Header ---------------- */
  var header = document.querySelector('.site-header');
  var nav = document.getElementById('nav');
  var menuBtn = document.querySelector('.menu-btn');

  function onScrollHeader() { header.classList.toggle('scrolled', window.scrollY > 10); }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  function closeMenu() {
    nav.classList.remove('open');
    document.documentElement.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
  }
  menuBtn.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  window.matchMedia('(min-width: 921px)').addEventListener('change', function (m) { if (m.matches) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Active nav link
  if ('IntersectionObserver' in window) {
    var links = {};
    nav.querySelectorAll(':scope > a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = links[en.target.id];
        if (a && en.isIntersecting) {
          nav.querySelectorAll(':scope > a').forEach(function (x) { x.classList.remove('active'); });
          a.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var el = document.getElementById(id); if (el) navIO.observe(el); });
  }

  /* ---------------- Loader → hero intro ---------------- */
  var root = document.documentElement;
  var loaderEl = document.getElementById('loader');
  var loaderPct = document.getElementById('loader-pct');
  var loaderStatus = document.getElementById('loader-status');
  var STEPS = [[0, 'Levelling the posts'], [30, 'Fitting the arms'], [60, 'Locating the lift points'], [85, 'Raising the car'], [100, 'Ready']];
  var shown = 0, target = 0, loaderDone = false, released = false;
  var loadStart = performance.now(), MIN_SHOW = 1700; // long enough to see the lift, short enough not to annoy
  if (reduceMotion) root.classList.add('skip-loader');

  function setProgress(v) { target = Math.max(target, v); }
  (function tick() {
    if (loaderDone) return;
    // ease toward the real progress, but never faster than the minimum display time allows
    var cap = Math.min(100, ((performance.now() - loadStart) / MIN_SHOW) * 100);
    var goal = released ? 100 : Math.min(target, cap, 99);
    shown += (goal - shown) * (released ? 0.16 : 0.08);
    if (released && shown > 99.5) shown = 100;
    var n = Math.round(shown);
    if (loaderEl) loaderEl.style.setProperty('--p', (shown / 100).toFixed(3));
    if (loaderPct) loaderPct.textContent = n;
    if (loaderStatus) { for (var s = STEPS.length - 1; s >= 0; s--) if (n >= STEPS[s][0]) { if (loaderStatus.textContent !== STEPS[s][1]) loaderStatus.textContent = STEPS[s][1]; break; } }
    if (released && n === 100) { loaderDone = true; setTimeout(function () { root.classList.add('loaded'); }, 220); return; }
    requestAnimationFrame(tick);
  })();
  function finishLoading() {
    if (released) return;
    if (root.classList.contains('skip-loader')) { released = true; loaderDone = true; root.classList.add('loaded'); return; }
    var wait = Math.max(0, MIN_SHOW - (performance.now() - loadStart));
    setTimeout(function () { released = true; }, wait);
  }
  if (reduceMotion) setTimeout(finishLoading, 0);
  setProgress(20);
  if (document.readyState !== 'loading') setProgress(35); else document.addEventListener('DOMContentLoaded', function () { setProgress(35); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setProgress(60); });
  window.addEventListener('load', function () { setProgress(85); });
  window.addEventListener('davies:scene', finishLoading);                              // first 3D frame drawn
  window.addEventListener('load', function () { setTimeout(finishLoading, 900); });    // no WebGL / slow GPU
  setTimeout(finishLoading, 4000);                                                     // never hold the page hostage

  /* ---------------- Reveal on scroll (text, photos, rules — never buttons) ---------------- */
  var revealGroups = [
    ['.section-head .kicker, .feature-copy .kicker, .fitout .kicker, .contact .kicker', 'reveal'],
    ['.h2, .display', 'reveal-clip'],
    ['.year', 'reveal-clip'],
    ['.lead, .card, .plate, .contact-list div', 'reveal'],
    ['.faq-group', 'reveal'],
    ['.services li', 'reveal'],
    ['.card-media, .feature-photo, .fitout-frame, .shot', 'reveal-img']
  ];
  if ('IntersectionObserver' in window && !reduceMotion) {
    var rIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        rIO.unobserve(en.target);
        var c = en.target.querySelector('[data-count]');
        if (c) countUp(c);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    revealGroups.forEach(function (g) {
      document.querySelectorAll(g[0]).forEach(function (el) {
        if (el.closest('.hero')) return;
        el.classList.add(g[1]);
        // stagger siblings that sit side by side (cards, gallery tiles, service rows)
        var sibs = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (x) { return x.matches(g[0]); }) : [];
        el.style.transitionDelay = (Math.max(0, sibs.indexOf(el)) % 4) * 90 + 'ms';
        rIO.observe(el);
      });
    });
  }

  function countUp(el) {
    var to = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '', t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(to * e).toLocaleString('en-AU') + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------------- Lazy images fade in once decoded ---------------- */
  document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
    img.classList.add('lz');
    function ok() { img.classList.add('ok'); }
    if (img.complete && img.naturalWidth) ok();
    else { img.addEventListener('load', ok); img.addEventListener('error', ok); }
  });

  /* ---------------- Scroll progress + photo parallax (one rAF loop) ---------------- */
  var progressBar = document.getElementById('scroll-progress');
  var plxImgs = Array.prototype.slice.call(document.querySelectorAll('img[data-parallax]'));
  var ticking = false;
  function onFrame() {
    ticking = false;
    var doc = document.documentElement, max = doc.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    if (reduceMotion) return;
    var vh = window.innerHeight;
    plxImgs.forEach(function (img) {
      var r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1 across the viewport
      img.style.transform = 'translate3d(0,' + (p * -6).toFixed(2) + '%,0) scale(1.14)';
    });
  }
  function requestFrame() { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } }
  window.addEventListener('scroll', requestFrame, { passive: true });
  window.addEventListener('resize', requestFrame);
  requestFrame();

  /* ---------------- Enquiry form (front-end only) ---------------- */
  var form = document.getElementById('enquiry');
  var formBody = form.querySelector('.form-body');
  var thanks = document.getElementById('form-thanks');
  var errBox = document.getElementById('form-error');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name, email = form.elements.email;
    [name, email].forEach(function (f) { f.classList.remove('invalid'); f.removeAttribute('aria-invalid'); });
    var bad = [];
    if (!name.value.trim()) bad.push(name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) bad.push(email);
    if (bad.length) {
      bad.forEach(function (f) { f.classList.add('invalid'); f.setAttribute('aria-invalid', 'true'); });
      errBox.textContent = bad.length === 2 ? 'Please add your name and a valid email.' : (bad[0] === name ? 'Please add your name.' : 'Please add a valid email.');
      errBox.hidden = false;
      bad[0].focus();
      return;
    }
    errBox.hidden = true;
    formBody.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* =====================================================================
     SHOP + CART  (front-end only; cart persists in localStorage)
     Products and prices from daviesautomotiveequipment.com.au/shop
     ===================================================================== */
  var JACK = 'Jacking beam', RAMP = 'Ramps';
  var PRODUCTS = [
    { id: 'base-plate', cat: 'hoists', type: '2-post hoist', name: 'Davies 4.5T Base Plate', img: 'images/shop/base-plate.jpg', price: 3850, stock: 6 },
    { id: 'clear-floor', cat: 'hoists', type: '2-post hoist', name: 'Davies 4.5T Clear Floor Hoist', img: 'images/shop/clear-floor.jpg', out: true,
      options: [{ name: 'Height', values: ['Standard Height', '600mm Height Extension'] }, { name: 'Motor voltage', values: ['240V', '415V'] }],
      priceFor: function (o) { return o['Height'] === '600mm Height Extension' ? 4466 : 3960; } },
    { id: 'mid-rise', cat: 'hoists', type: 'Scissor lift', name: 'Davies 3.5T Mid Rise Scissor Lift', img: 'images/shop/mid-rise.jpg', price: 3600, out: true },
    { id: 'stacker-std', cat: 'stackers', type: 'Car storage', name: 'Davies 2 Car Stacker – Standard Height', img: 'images/shop/stacker.jpg',
      options: [{ name: JACK, values: ['No Jack', '1 Manual Jack', '2 Manual Jacks', '1 Air Jack', '2 Air Jacks'] }, { name: RAMP, values: ['Steel Ramps', 'Aluminium Ramps'] }],
      table: { 'No Jack': [4190, 4690], '1 Manual Jack': [5190, 5690], '2 Manual Jacks': [6190, 6690], '1 Air Jack': [5390, 5890], '2 Air Jacks': [6590, 7090] } },
    { id: 'stacker-xhl', cat: 'stackers', type: 'Car storage', name: 'Davies 2 Car Stacker – Extra High and Long', img: 'images/shop/stacker.jpg',
      options: [{ name: JACK, values: ['No Jack', '1 Manual Jack', '2 Manual Jacks', '1 Air Jack', '2 Air Jacks'] }, { name: RAMP, values: ['Steel Ramps', 'Aluminium Ramps'] }],
      table: { 'No Jack': [4490, 4990], '1 Manual Jack': [5490, 5990], '2 Manual Jacks': [6490, 6990], '1 Air Jack': [5690, 6190], '2 Air Jacks': [6890, 7390] } },
    { id: 'stacker-wide', cat: 'stackers', type: 'Car storage', name: 'Davies 4T Extra Wide Stacker', img: 'images/4post-hoist.jpg', sale: true,
      options: [{ name: JACK, values: ['No Jack', '1 Jack', '2 Jacks'] }, { name: RAMP, values: ['Steel Ramps', 'Aluminium Ramps'] }],
      table: { 'No Jack': [4800, 5400], '1 Jack': [4800, 5400], '2 Jacks': [6000, 6600] },
      was: { 'No Jack': [5200, 5800], '1 Jack': [6400, 7000], '2 Jacks': [7600, 8200] } },
    { id: 'adaptor-kit', cat: 'accessories', type: 'Accessory', name: '4×4/SUV Adaptor Kit', img: 'images/shop/adaptor-kit.jpg', price: 499, stock: 14 },
    { id: 'ramp-kit', cat: 'accessories', type: 'Accessory', name: 'Mid Rise Ramp Kit', img: 'images/shop/ramp-kit.jpg', price: 665, stock: 18 },
    { id: 'wheel-lifter', cat: 'accessories', type: 'Accessory', name: 'Wheel Lifter', img: 'images/shop/wheel-lifter.jpg', price: 660 },
    { id: 'bead-blaster', cat: 'accessories', type: 'Accessory', name: 'Bead Blaster', img: 'images/shop/bead-blaster.jpg', price: 600 },
    { id: 'wheel-roller', cat: 'accessories', type: 'Accessory', name: 'Floor Plate, Wheel Roller', img: 'images/shop/wheel-roller.jpg', price: 190 }
  ];
  var ENQUIRE = ['Davies DA46 4.6T Clear Floor Hoist', 'Davies DA53 5.3T Clear Floor Hoist', 'DA50F 4 Post Hoist', 'DA60Z Wheel Aligner Hoist',
    'Davies DA33s Full Rise Scissor', 'Davies DA50S Wheel Alignment Scissor Lift', 'Davies Full Rise 3.6t Scissor Lift',
    'Davies 2 Post Parker', 'Davies Scissor Parker', 'Davies Triple Stacker', 'Davies Turntable', 'Davies Custom Parking'];
  var MAX_QTY = 10;

  function money(n) { return '$' + n.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; }
  function unitPrice(p, o) {
    if (p.table) return p.table[o[JACK]][o[RAMP] === 'Aluminium Ramps' ? 1 : 0];
    if (p.priceFor) return p.priceFor(o);
    return p.price;
  }
  function wasPrice(p, o) { return p.was ? p.was[o[JACK]][o[RAMP] === 'Aluminium Ramps' ? 1 : 0] : 0; }
  function minPrice(p) {
    if (p.table) { var m = Infinity; Object.keys(p.table).forEach(function (k) { m = Math.min(m, p.table[k][0], p.table[k][1]); }); return m; }
    if (p.priceFor) return p.priceFor({});
    return p.price;
  }
  function maxFor(p) { return Math.min(MAX_QTY, p.stock || MAX_QTY); }

  /* ---- render product cards ---- */
  var grid = document.getElementById('products');
  if (grid) {
    grid.innerHTML = PRODUCTS.map(function (p) {
      var tag = p.out ? '<span class="p-tag out mono">Out of stock</span>' : (p.sale ? '<span class="p-tag sale mono">On sale</span>' : '');
      var opts = (p.options || []).map(function (o) {
        return '<label class="mono">' + esc(o.name) + '<select data-opt="' + esc(o.name) + '"' + (p.out ? ' disabled' : '') + '>' +
          o.values.map(function (v) { return '<option>' + esc(v) + '</option>'; }).join('') + '</select></label>';
      }).join('');
      return '<article class="product" data-id="' + p.id + '" data-cat="' + p.cat + '">' +
        '<div class="p-media">' + tag + '<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"></div>' +
        '<p class="p-type mono">' + esc(p.type) + '</p>' +
        '<h3 class="p-name">' + esc(p.name) + '</h3>' +
        '<p class="p-price" data-price></p>' +
        (p.stock && !p.out ? '<p class="p-stock mono">' + p.stock + ' in stock</p>' : '') +
        (opts ? '<div class="p-opts">' + opts + '</div>' : '') +
        (p.out
          ? '<div class="p-buy" style="grid-template-columns:1fr"><button type="button" class="btn btn-primary" disabled>Out of stock</button></div>' +
            '<a class="p-enquire mono" href="#contact" data-enquire="' + esc(p.name) + '">Enquire about availability →</a>'
          : '<div class="p-buy"><div class="qty"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><output>1</output><button type="button" data-step="1" aria-label="Increase quantity">+</button></div>' +
            '<button type="button" class="btn btn-primary" data-add>Add to cart</button></div>') +
        '</article>';
    }).join('');

    function readOpts(card) {
      var o = {};
      card.querySelectorAll('select[data-opt]').forEach(function (s) { o[s.getAttribute('data-opt')] = s.value; });
      return o;
    }
    function refreshCard(card) {
      var p = byId(card.getAttribute('data-id')), o = readOpts(card), el = card.querySelector('[data-price]');
      var now = (p.options && !p.out) ? unitPrice(p, o) : (p.options ? minPrice(p) : p.price);
      var was = p.was && !p.out ? wasPrice(p, o) : 0;
      el.innerHTML = (p.options && p.out ? '<span class="mono" style="font-size:11px;color:var(--text-dim)">From</span> ' : '') +
        money(now) + (was > now ? ' <s>' + money(was) + '</s>' : '');
    }
    grid.querySelectorAll('.product').forEach(refreshCard);

    grid.addEventListener('change', function (e) { if (e.target.matches('select[data-opt]')) refreshCard(e.target.closest('.product')); });
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.product'); if (!card) return;
      var p = byId(card.getAttribute('data-id'));
      var step = e.target.closest('[data-step]');
      if (step) {
        var out = card.querySelector('.qty output'), q = +out.textContent + +step.getAttribute('data-step');
        out.textContent = Math.max(1, Math.min(maxFor(p), q));
        return;
      }
      if (e.target.closest('[data-add]')) {
        var qty = +card.querySelector('.qty output').textContent;
        addToCart(p, readOpts(card), qty);
        card.querySelector('.qty output').textContent = '1';
        openCart();
      }
    });
  }

  /* ---- filters ---- */
  var filterBtns = document.querySelectorAll('.filter');
  function applyFilter(f) {
    filterBtns.forEach(function (b) { var on = b.getAttribute('data-filter') === f; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    if (grid) grid.querySelectorAll('.product').forEach(function (c) { c.hidden = !(f === 'all' || c.getAttribute('data-cat') === f); });
  }
  filterBtns.forEach(function (b) { b.addEventListener('click', function () { applyFilter(b.getAttribute('data-filter')); }); });
  document.querySelectorAll('a[data-filter]').forEach(function (a) { a.addEventListener('click', function () { applyFilter(a.getAttribute('data-filter')); }); });

  /* ---- enquire-only list → prefill the contact form ---- */
  var enqList = document.getElementById('enquire-list');
  if (enqList) enqList.innerHTML = ENQUIRE.map(function (n) { return '<li><a href="#contact" data-enquire="' + esc(n) + '">' + esc(n) + '<span>Enquire →</span></a></li>'; }).join('');
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-enquire]'); if (!a) return;
    var msg = document.getElementById('f-msg');
    if (msg) msg.value = "Hi, I'd like pricing and availability for the " + a.getAttribute('data-enquire') + '.';
    closeCart(true);
  });

  /* ---- cart state ---- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('davies-cart') || '[]') || []; } catch (e) { cart = []; }
  cart = cart.filter(function (l) { return byId(l.id) && !byId(l.id).out; });
  function save() { try { localStorage.setItem('davies-cart', JSON.stringify(cart)); } catch (e) {} }
  function keyOf(id, o) { return id + '|' + Object.keys(o).sort().map(function (k) { return k + '=' + o[k]; }).join('&'); }
  function addToCart(p, o, qty) {
    var k = keyOf(p.id, o), line = null;
    cart.forEach(function (l) { if (l.key === k) line = l; });
    if (line) line.qty = Math.min(maxFor(p), line.qty + qty);
    else cart.push({ key: k, id: p.id, opts: o, qty: Math.min(maxFor(p), qty) });
    save(); renderCart();
  }
  function totals() {
    var sub = 0;
    cart.forEach(function (l) { sub += unitPrice(byId(l.id), l.opts) * l.qty; });
    return { sub: sub, gst: sub / 11 };
  }

  var cartEl = document.getElementById('cart'), scrim = document.getElementById('cart-scrim');
  var itemsEl = document.getElementById('cart-items'), emptyEl = document.getElementById('cart-empty');
  var countEl = document.getElementById('cart-count'), openBtn = document.getElementById('cart-open');
  var footEl = document.getElementById('cart-foot'), nextBtn = document.getElementById('cart-next');
  var subEl = document.getElementById('cart-subtotal'), gstEl = document.getElementById('cart-gst');
  var checkoutForm = document.getElementById('checkout');
  var view = 'items', lastFocus = null;

  function renderCart() {
    var n = cart.reduce(function (a, l) { return a + l.qty; }, 0);
    countEl.textContent = n; countEl.setAttribute('data-n', n);
    openBtn.setAttribute('aria-label', 'Open cart, ' + n + (n === 1 ? ' item' : ' items'));
    itemsEl.innerHTML = cart.map(function (l, i) {
      var p = byId(l.id), u = unitPrice(p, l.opts);
      var optTxt = Object.keys(l.opts).map(function (k) { return esc(k) + ': ' + esc(l.opts[k]); }).join('<br>');
      return '<li class="ci" data-i="' + i + '">' +
        '<div class="ci-img"><img src="' + p.img + '" alt=""></div>' +
        '<div><p class="ci-name">' + esc(p.name) + '</p>' + (optTxt ? '<p class="ci-opts mono">' + optTxt + '</p>' : '<p class="ci-opts mono">' + money(u) + ' each</p>') +
        '<div class="qty"><button type="button" data-cstep="-1" aria-label="Decrease quantity"' + (l.qty <= 1 ? ' disabled' : '') + '>−</button><output>' + l.qty + '</output>' +
        '<button type="button" data-cstep="1" aria-label="Increase quantity"' + (l.qty >= maxFor(p) ? ' disabled' : '') + '>+</button></div></div>' +
        '<div class="ci-right"><span class="ci-price">' + money(u * l.qty) + '</span><button type="button" class="ci-remove" data-remove>Remove</button></div>' +
        '</li>';
    }).join('');
    emptyEl.hidden = cart.length > 0;
    var t = totals();
    subEl.textContent = money(t.sub); gstEl.textContent = money(t.gst);
    footEl.hidden = cart.length === 0 || view === 'done';
    nextBtn.textContent = view === 'checkout' ? 'Place order · ' + money(t.sub) : 'Checkout';
  }

  itemsEl.addEventListener('click', function (e) {
    var li = e.target.closest('.ci'); if (!li) return;
    var l = cart[+li.getAttribute('data-i')];
    if (e.target.closest('[data-remove]')) cart.splice(+li.getAttribute('data-i'), 1);
    var s = e.target.closest('[data-cstep]');
    if (s) l.qty = Math.max(1, Math.min(maxFor(byId(l.id)), l.qty + +s.getAttribute('data-cstep')));
    save(); renderCart();
  });

  function setView(v) {
    view = v;
    cartEl.querySelectorAll('.cart-view').forEach(function (el) { el.hidden = el.getAttribute('data-view') !== v; });
    document.getElementById('cart-title').textContent = v === 'checkout' ? 'Checkout' : (v === 'done' ? 'Thank you' : 'Your cart');
    renderCart();
    var first = v === 'checkout' ? document.getElementById('c-name') : (v === 'done' ? cartEl.querySelector('.cart-done') : null);
    if (first) first.focus();
  }

  function openCart() {
    if (cartEl.classList.contains('open')) return;
    lastFocus = document.activeElement;
    if (view === 'done') setView('items');
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('on'); });
    cartEl.classList.add('open'); cartEl.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('cart-open');
    setTimeout(function () { document.getElementById('cart-close').focus(); }, 60);
  }
  function closeCart(silent) {
    if (!cartEl.classList.contains('open')) return;
    cartEl.classList.remove('open'); cartEl.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('on');
    setTimeout(function () { scrim.hidden = true; }, 350);
    document.documentElement.classList.remove('cart-open');
    if (view === 'done') setView('items');
    if (!silent && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  openBtn.addEventListener('click', function () { closeMenu(); openCart(); });
  document.getElementById('cart-close').addEventListener('click', function () { closeCart(); });
  scrim.addEventListener('click', function () { closeCart(); });
  document.addEventListener('keydown', function (e) {
    if (!cartEl.classList.contains('open')) return;
    if (e.key === 'Escape') { closeCart(); return; }
    if (e.key === 'Tab') { // keep focus inside the drawer
      var f = Array.prototype.filter.call(cartEl.querySelectorAll('button, a[href], input, select, textarea, [tabindex="0"]'), function (x) { return !x.disabled && x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  cartEl.addEventListener('click', function (e) {
    if (e.target.closest('[data-close-cart]')) closeCart(true);
    var g = e.target.closest('[data-goto]'); if (g) setView(g.getAttribute('data-goto'));
  });

  var errBoxC = document.getElementById('checkout-error');
  nextBtn.addEventListener('click', function () {
    if (view === 'items') { if (cart.length) setView('checkout'); return; }
    // validate checkout
    var f = checkoutForm.elements, bad = [];
    ['name', 'email', 'phone', 'address', 'suburb', 'postcode'].forEach(function (n) { f[n].classList.remove('invalid'); if (!f[n].value.trim()) bad.push(f[n]); });
    if (f.email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) bad.push(f.email);
    if (f.postcode.value.trim() && !/^\d{4}$/.test(f.postcode.value.trim())) bad.push(f.postcode);
    if (bad.length) {
      bad.forEach(function (x) { x.classList.add('invalid'); });
      errBoxC.textContent = 'Please check the highlighted fields.'; errBoxC.hidden = false; bad[0].focus();
      return;
    }
    errBoxC.hidden = true;
    var t = totals(), ref = 'DAE-' + Date.now().toString().slice(-6);
    document.getElementById('order-ref').textContent = 'Order ' + ref;
    document.getElementById('done-items').innerHTML = cart.map(function (l) {
      var p = byId(l.id); return '<li><span>' + l.qty + ' × ' + esc(p.name) + '</span><span>' + money(unitPrice(p, l.opts) * l.qty) + '</span></li>';
    }).join('') + '<li><span>Total incl. GST</span><span>' + money(t.sub) + '</span></li>';
    cart = []; save(); checkoutForm.reset();
    setView('done');
  });
  checkoutForm.addEventListener('submit', function (e) { e.preventDefault(); nextBtn.click(); });
  checkoutForm.addEventListener('input', function (e) { e.target.classList.remove('invalid'); });
  renderCart();

  /* ---------------- FAQ: smooth open/close for <details> (works without JS too) ---------------- */
  document.querySelectorAll('.faq-item').forEach(function (d) {
    var sum = d.querySelector('summary'), body = d.querySelector('.faq-a'), anim = null;
    sum.addEventListener('click', function (e) {
      if (reduceMotion || !body.animate) return;
      e.preventDefault();
      if (anim) anim.cancel();
      if (d.open) {
        anim = body.animate({ height: [body.offsetHeight + 'px', '0px'], opacity: [1, 0] }, { duration: 320, easing: 'cubic-bezier(.4,0,.2,1)' });
        anim.onfinish = function () { d.open = false; anim = null; };
      } else {
        d.open = true;
        var hgt = body.offsetHeight;
        anim = body.animate({ height: ['0px', hgt + 'px'], opacity: [0, 1] }, { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
        anim.onfinish = function () { anim = null; };
      }
    });
  });

  /* ---------------- Mobile hero: fit scene + copy + both buttons in the first screen ---------------- */
  var heroCanvas = document.getElementById('hero-canvas');
  var heroContent = document.querySelector('.hero-content');
  var fitW = 0;
  function fitHero(force) {
    if (!heroCanvas || !heroContent) return;
    if (!mobileQuery.matches) { heroCanvas.style.height = ''; fitW = 0; return; }
    // Only refit on width changes, so the address bar hiding on scroll doesn't make the hero jump
    if (!force && window.innerWidth === fitW) return;
    fitW = window.innerWidth;
    var overlap = -parseFloat(getComputedStyle(heroContent).marginTop) || 0;
    var h = window.innerHeight - heroContent.offsetHeight + overlap;
    heroCanvas.style.height = Math.round(Math.max(190, Math.min(600, h))) + 'px';
  }
  fitHero(true);
  window.addEventListener('resize', function () { fitHero(false); });
  window.addEventListener('orientationchange', function () { setTimeout(function () { fitHero(true); window.dispatchEvent(new Event('resize')); }, 250); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { fitHero(true); window.dispatchEvent(new Event('resize')); });
  }

  /* ---------------- Hero: Three.js workshop + 2-post hoist ---------------- */
  function startHero() {
    var canvas = document.getElementById('hero-canvas');
    var hero = document.getElementById('hero');
    var fill = document.getElementById('lift-fill');
    if (!canvas || typeof THREE === 'undefined') return;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
    } catch (err) { return; } // no WebGL: the hero copy still stands on its own

    var BG = 0x250902, ACCENT = 0xAD2831, DEEP = 0x640D14;
    var isMobile = mobileQuery.matches;
    renderer.setClearColor(BG, 1);
    renderer.outputEncoding = THREE.LinearEncoding; // keep brand hex colours exact
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    var scene = new THREE.Scene();
    scene.fog = new THREE.Fog(BG, 11, 26);
    var camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

    /* ---------- Materials ---------- */
    function std(color, rough, metal, flat) {
      return new THREE.MeshStandardMaterial({ color: color, roughness: rough, metalness: metal, flatShading: flat !== false });
    }
    var M = {
      steel: std(0x5d646b, 0.42, 0.75),
      steelLight: std(0x8a9096, 0.35, 0.8),
      steelDark: std(0x2a1414, 0.6, 0.55),
      chrome: std(0xd8d8d8, 0.15, 1.0, false),
      accent: std(ACCENT, 0.45, 0.25),
      deep: std(DEEP, 0.5, 0.3),
      body: std(0x1e0a08, 0.58, 0.45),
      trim: std(0x0c0505, 0.7, 0.3),
      glass: std(0x0b0405, 0.06, 0.9),
      tyre: std(0x0a0909, 0.92, 0.05, false),
      rim: std(0x9a9ea2, 0.28, 0.9),
      rubber: std(0x111111, 0.95, 0.0),
      wall: std(0x200805, 0.95, 0.0),
      head: new THREE.MeshBasicMaterial({ color: 0xF5ECE8 }),
      tail: new THREE.MeshBasicMaterial({ color: 0xE0303A }),
      led: new THREE.MeshBasicMaterial({ color: 0xff3b46 }),
      plate: std(0xcfc8c2, 0.6, 0.1)
    };

    function mesh(geo, mat, parent, x, y, z, cast, receive) {
      var m = new THREE.Mesh(geo, mat);
      m.position.set(x || 0, y || 0, z || 0);
      m.castShadow = cast !== false; m.receiveShadow = !!receive;
      if (parent) parent.add(m);
      return m;
    }
    function box(w, h, d, mat, parent, x, y, z, cast) { return mesh(new THREE.BoxGeometry(w, h, d), mat, parent, x, y, z, cast); }
    // A straight bar between two points in the XY plane (used for pillars)
    function bar(parent, mat, x1, y1, x2, y2, thick, depth, z) {
      var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
      var m = box(len, thick, depth, mat, parent, (x1 + x2) / 2, (y1 + y2) / 2, z, false);
      m.rotation.z = Math.atan2(dy, dx);
      return m;
    }
    function shapeFrom(pts) {
      var s = new THREE.Shape();
      pts.forEach(function (p, i) { if (i === 0) s.moveTo(p[0], p[1]); else s.lineTo(p[0], p[1]); });
      s.closePath();
      return s;
    }
    function extrude(pts, depth, mat, parent, bevel) {
      var geo = new THREE.ExtrudeGeometry(shapeFrom(pts), bevel ?
        { depth: depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 } :
        { depth: depth, bevelEnabled: false });
      geo.translate(0, 0, -depth / 2);
      return mesh(geo, mat, parent);
    }

    var rig = new THREE.Group();
    scene.add(rig);

    /* ---------- Workshop floor (tiled epoxy, drawn once to a canvas) ---------- */
    var fc = document.createElement('canvas'); fc.width = fc.height = 512;
    var g = fc.getContext('2d');
    g.fillStyle = '#170503'; g.fillRect(0, 0, 512, 512);
    for (var i = 0; i < 2600; i++) {
      var v = Math.random();
      g.fillStyle = v > 0.5 ? 'rgba(255,220,210,0.035)' : 'rgba(0,0,0,0.12)';
      g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }
    g.fillStyle = '#120403';
    for (var t = 0; t < 512; t += 256) { g.fillRect(t, 0, 3, 512); g.fillRect(0, t, 512, 3); }
    var floorTex = new THREE.CanvasTexture(fc);
    floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(20, 20);
    floorTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    var floor = mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.9, metalness: 0 }), scene, 0, 0, 0, false, true);
    floor.rotation.x = -Math.PI / 2;

    // Painted bay markings
    var paint = new THREE.MeshStandardMaterial({ color: ACCENT, roughness: 0.6, metalness: 0 });
    [-2.7, 2.7].forEach(function (x) {
      var l = mesh(new THREE.PlaneGeometry(0.1, 10), paint, rig, x, 0.003, 0.5, false, true);
      l.rotation.x = -Math.PI / 2;
    });
    var stop = mesh(new THREE.PlaneGeometry(5.4, 0.1), paint, rig, 0, 0.003, -3.0, false, true);
    stop.rotation.x = -Math.PI / 2;
    // Hatched keep-clear boxes around each post
    [-1, 1].forEach(function (s) {
      for (var k = 0; k < 5; k++) {
        var h = mesh(new THREE.PlaneGeometry(0.06, 0.55), paint, rig, s * 1.62 + (k - 2) * 0.13, 0.003, 0.55, false, true);
        h.rotation.x = -Math.PI / 2; h.rotation.z = Math.PI / 4;
      }
    });

    /* ---------- Back wall, cabinet, tyres, strip lights ---------- */
    mesh(new THREE.PlaneGeometry(30, 9), M.wall, scene, 0, 4.5, -7.5, false, true);
    var ribs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 9, 0.1), M.wall, 50);
    var dm = new THREE.Object3D();
    for (var r = 0; r < 50; r++) { dm.position.set(-15 + r * 0.6, 4.5, -7.4); dm.updateMatrix(); ribs.setMatrixAt(r, dm.matrix); }
    scene.add(ribs);

    var cab = new THREE.Group(); cab.position.set(-4.6, 0, -6.2); scene.add(cab);
    box(1.8, 1.05, 0.6, M.deep, cab, 0, 0.6, 0);
    box(1.84, 0.05, 0.64, M.steelDark, cab, 0, 1.15, 0);
    for (var d = 0; d < 5; d++) box(1.7, 0.012, 0.02, M.trim, cab, 0, 0.3 + d * 0.18, 0.315, false);
    box(1.6, 0.04, 0.05, M.steelLight, cab, 0, 1.3, 0.1);
    [-0.7, 0.7].forEach(function (x) { mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 10), M.rubber, cab, x, 0.04, 0.2); });

    var tyreStack = new THREE.Group(); tyreStack.position.set(4.4, 0, -5.9); scene.add(tyreStack);
    var stackGeo = new THREE.TorusGeometry(0.3, 0.13, 10, 22);
    for (var ts = 0; ts < 4; ts++) {
      var tt = mesh(stackGeo, M.tyre, tyreStack, (ts % 2) * 0.04, 0.13 + ts * 0.25, 0);
      tt.rotation.x = Math.PI / 2;
    }


    /* ---------- 2-post hoist ---------- */
    var POST_X = 1.62, POST_H = 3.9;
    var teethGeo = new THREE.BoxGeometry(0.03, 0.025, 0.12);
    var teeth = new THREE.InstancedMesh(teethGeo, M.trim, 56);
    var boltGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.05, 8);
    var bolts = new THREE.InstancedMesh(boltGeo, M.steelLight, 8);
    var ti = 0, bi = 0;

    [-1, 1].forEach(function (s) {
      var px = s * POST_X;
      box(0.26, POST_H, 0.42, M.steel, rig, px, POST_H / 2, 0);
      // inner flanges forming the carriage channel
      box(0.06, POST_H - 0.1, 0.05, M.steelLight, rig, px - s * 0.15, POST_H / 2, 0.18);
      box(0.06, POST_H - 0.1, 0.05, M.steelLight, rig, px - s * 0.15, POST_H / 2, -0.18);
      for (var k = 0; k < 28; k++) {
        dm.position.set(px - s * 0.14, 0.5 + k * 0.11, 0); dm.updateMatrix(); teeth.setMatrixAt(ti++, dm.matrix);
      }
      box(0.36, 0.06, 0.52, M.accent, rig, px, POST_H + 0.03, 0);
      box(0.6, 0.04, 0.7, M.steelDark, rig, px, 0.02, 0, false).receiveShadow = true;
      [[-0.22, -0.27], [0.22, -0.27], [-0.22, 0.27], [0.22, 0.27]].forEach(function (b) {
        dm.position.set(px + b[0], 0.06, b[1]); dm.updateMatrix(); bolts.setMatrixAt(bi++, dm.matrix);
      });
    });
    rig.add(teeth, bolts);

    // Overhead beam + safety shut-off bar
    box(POST_X * 2 + 0.3, 0.16, 0.22, M.steel, rig, 0, POST_H + 0.14, 0);
    var shut = mesh(new THREE.CylinderGeometry(0.025, 0.025, POST_X * 2 - 0.5, 10), M.steelLight, rig, 0, POST_H - 0.12, 0.16);
    shut.rotation.z = Math.PI / 2;
    box(0.5, 0.07, 0.07, M.accent, rig, 0, POST_H - 0.12, 0.16);

    // Power unit + control box on the left post
    var pu = new THREE.Group(); pu.position.set(-POST_X - 0.13, 0, 0); rig.add(pu);
    box(0.08, 0.5, 0.3, M.steelDark, pu, -0.04, 1.05, 0);
    var motor = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.34, 16), M.deep, pu, -0.17, 1.2, 0);
    motor.rotation.x = Math.PI / 2;
    box(0.16, 0.34, 0.2, M.steelLight, pu, -0.17, 0.88, 0);
    var ctrl = new THREE.Group(); ctrl.position.set(-POST_X, 1.3, 0.25); rig.add(ctrl);
    box(0.18, 0.24, 0.06, M.trim, ctrl, 0, 0, 0);
    var btn = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 12), M.accent, ctrl, 0, -0.04, 0.04);
    btn.rotation.x = Math.PI / 2;
    var led = mesh(new THREE.SphereGeometry(0.014, 8, 6), M.led, ctrl, 0.05, 0.07, 0.035, false);

    // Hydraulic hose looping over the beam
    var hosePts = [
      new THREE.Vector3(-POST_X - 0.26, 1.15, 0.08), new THREE.Vector3(-POST_X - 0.2, 2.6, 0.13),
      new THREE.Vector3(-POST_X - 0.05, POST_H + 0.28, 0.14), new THREE.Vector3(0, POST_H + 0.3, 0.14),
      new THREE.Vector3(POST_X + 0.05, POST_H + 0.28, 0.14), new THREE.Vector3(POST_X + 0.18, 2.6, 0.13),
      new THREE.Vector3(POST_X + 0.16, 0.5, 0.1)
    ];
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hosePts), 90, 0.018, 6, false), M.rubber, rig, 0, 0, 0, false);

    // Hydraulic cylinders on the outside of each post (rod extends with lift)
    var rods = [];
    [-1, 1].forEach(function (s) {
      var x = s * POST_X, z = -0.28;
      mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 14), M.steelDark, rig, x, 0.95, z);
      var rod = mesh(new THREE.CylinderGeometry(0.028, 0.028, 1, 10), M.chrome, rig, x, 0, z, false);
      var cap = box(0.12, 0.06, 0.12, M.steel, rig, x, 0, z);
      rods.push({ rod: rod, cap: cap });
    });

    /* ---------- Moving assembly: carriages, swing arms, pads, car ---------- */
    var lift = new THREE.Group();
    rig.add(lift);

    var SILL = 0.30, ARM_Y = 0.17;
    var arms = [];
    [-1, 1].forEach(function (s) {
      var cx = s * (POST_X - 0.26);
      box(0.24, 0.72, 0.46, M.accent, lift, cx, 0.46, 0);
      box(0.25, 0.08, 0.48, M.deep, lift, cx, 0.78, 0);
      box(0.03, 0.4, 0.3, M.trim, lift, cx - s * 0.125, 0.5, 0, false);

      [-1, 1].forEach(function (f) {
        var pivot = new THREE.Group();
        var from = new THREE.Vector3(s * (POST_X - 0.32), ARM_Y, f * 0.16);
        // Pads land on the sill pinch points, between the wheel arches
        var to = new THREE.Vector3(s * 0.72, ARM_Y, f * (f > 0 ? 0.72 : 0.78));
        var L = Math.hypot(to.x - from.x, to.z - from.z);
        pivot.position.copy(from);
        lift.add(pivot);
        mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 12), M.steelLight, lift, from.x, ARM_Y, from.z);

        box(0.42, 0.09, 0.15, M.accent, pivot, 0.21, 0, 0);         // outer arm
        box(0.04, 0.095, 0.16, M.deep, pivot, 0.41, 0, 0);          // collar
        var inner = box(1, 0.065, 0.11, M.steelLight, pivot, 0, 0, 0); // telescoping inner arm
        var padG = new THREE.Group(); pivot.add(padG);
        var screw = mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 10), M.chrome, padG, 0, 0, 0, false);
        var pad = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16), M.rubber, padG, 0, 0, 0);
        box(0.16, 0.03, 0.16, M.steelDark, padG, 0, 0.035, 0, false);

        arms.push({
          pivot: pivot, inner: inner, padG: padG, screw: screw, pad: pad, L: L,
          angIn: -Math.atan2(to.z - from.z, to.x - from.x),
          angOut: -Math.atan2(f, s * 0.18) // parked: folded along the drive direction, clear of the car
        });
      });
    });

    /* ---------- Low-poly car (nose toward the camera) ---------- */
    var car = new THREE.Group();
    var W = 1.8, WC = 1.56;

    // Body profile with wheel arches cut into the sill line
    var prof = [[2.15, 0.30], [2.30, 0.36], [2.35, 0.56], [2.30, 0.76], [2.12, 0.86], [1.6, 0.92], [0.9, 0.98],
                [-1.7, 1.01], [-2.18, 0.99], [-2.33, 0.86], [-2.36, 0.56], [-2.28, 0.34], [-2.2, 0.30]];
    function arch(cx) {
      var R = 0.46;
      prof.push([cx - R, 0.30]);
      for (var a = 0; a <= 10; a++) {
        var th = Math.PI - (a / 10) * Math.PI;
        prof.push([cx + R * Math.cos(th), 0.34 + R * Math.sin(th)]);
      }
      prof.push([cx + R, 0.30]);
    }
    arch(-1.42); arch(1.38);
    extrude(prof, W, M.body, car, true);

    // Glass cabin (narrower than the body, so no faces overlap → no flicker)
    extrude([[0.94, 0.88], [0.06, 1.39], [-0.98, 1.41], [-1.86, 0.88]], WC, M.glass, car, false).castShadow = false;
    // Roof panel sits over the glass top
    extrude([[0.16, 1.36], [0.02, 1.44], [-1.0, 1.46], [-1.12, 1.38]], WC + 0.06, M.body, car, false);
    // Pillars, just proud of the glass on each side
    [-1, 1].forEach(function (s) {
      var z = s * (WC / 2 + 0.016);
      bar(car, M.body, 0.93, 0.92, 0.07, 1.4, 0.07, 0.035, z);
      bar(car, M.body, -0.42, 0.96, -0.44, 1.43, 0.09, 0.035, z);
      bar(car, M.body, -1.0, 1.41, -1.8, 0.94, 0.2, 0.035, z);
      bar(car, M.trim, 0.9, 1.0, -1.75, 1.0, 0.03, 0.035, z); // window sill trim

      var sz = s * (W / 2 + 0.042);
      [0.72, -0.48].forEach(function (x) { box(0.012, 0.56, 0.012, M.trim, car, x, 0.66, sz, false); });   // door seams
      [0.42, -0.78].forEach(function (x) { box(0.14, 0.025, 0.02, M.steelLight, car, x, 0.86, sz + 0.004, false); }); // handles
      box(1.86, 0.07, 0.05, M.trim, car, -0.02, 0.34, s * (W / 2 + 0.05), false); // side skirt between the arches

      var mir = new THREE.Group(); mir.position.set(0.74, 1.0, s * (W / 2 + 0.13)); car.add(mir);
      box(0.15, 0.1, 0.2, M.body, mir, 0, 0, 0);
      box(0.06, 0.03, 0.08, M.trim, mir, 0.02, -0.04, -s * 0.11, false);

      box(0.07, 0.07, 0.42, M.head, car, 2.33, 0.73, s * 0.56, false);          // headlights
      box(0.04, 0.018, 0.4, M.head, car, 2.36, 0.66, s * 0.56, false);          // DRL strip
      box(0.06, 0.07, 0.48, M.tail, car, -2.37, 0.86, s * 0.53, false);         // tail lights
    });
    box(0.06, 0.17, 0.95, M.trim, car, 2.38, 0.5, 0, false);                     // grille
    box(0.02, 0.11, 0.34, M.plate, car, 2.415, 0.5, 0, false);                   // front plate
    box(0.05, 0.025, 0.62, M.tail, car, -2.39, 0.86, 0, false);                  // light bar
    box(0.02, 0.12, 0.36, M.plate, car, -2.41, 0.56, 0, false);                  // rear plate
    box(0.04, 0.09, 1.5, M.trim, car, -2.36, 0.4, 0, false);                     // rear diffuser

    // Underside — visible once the car is in the air
    box(3.9, 0.04, 1.3, M.trim, car, -0.05, 0.27, 0, false);
    var exhaust = mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.0, 10), M.steelLight, car, -0.85, 0.22, 0.38, false);
    exhaust.rotation.z = Math.PI / 2;
    box(0.5, 0.16, 0.3, M.steelLight, car, -1.85, 0.21, 0.38, false);           // muffler
    var tip = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 12), M.chrome, car, -2.38, 0.24, 0.38, false);
    tip.rotation.z = Math.PI / 2;
    [-1.42, 1.38].forEach(function (x) {
      var ax = mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 8), M.steelDark, car, x, 0.34, 0, false);
      ax.rotation.x = Math.PI / 2;
    });
    box(0.6, 0.1, 1.1, M.steelDark, car, 1.4, 0.25, 0, false);                   // front subframe

    // Wheels: tyre with shoulder, five-spoke rim, hub
    var tyreGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.25, 28);
    var shoulderGeo = new THREE.TorusGeometry(0.3, 0.045, 8, 28);
    var rimGeo = new THREE.CylinderGeometry(0.215, 0.215, 0.27, 20);
    var wheels = [];
    function makeWheel(x, s) {
      var wg = new THREE.Group();
      wg.position.set(x, 0.34, s * (W / 2 - 0.1));
      var t = mesh(tyreGeo, M.tyre, wg); t.rotation.x = Math.PI / 2;
      var sh = mesh(shoulderGeo, M.tyre, wg, 0, 0, s * 0.11, false);
      var rim = mesh(rimGeo, M.steelDark, wg, 0, 0, 0, false); rim.rotation.x = Math.PI / 2;
      var face = new THREE.Group(); face.position.z = s * 0.145; wg.add(face);
      for (var k = 0; k < 5; k++) {
        var sp = box(0.2, 0.05, 0.02, M.rim, face, 0, 0, 0, false);
        sp.rotation.z = k * (Math.PI * 2 / 5);
        sp.position.set(Math.cos(sp.rotation.z) * 0.1, Math.sin(sp.rotation.z) * 0.1, 0);
      }
      var ring = mesh(new THREE.TorusGeometry(0.205, 0.018, 6, 24), M.rim, face, 0, 0, 0, false);
      var hub = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 10), M.chrome, face, 0, 0, 0, false);
      hub.rotation.x = Math.PI / 2;
      car.add(wg);
      wheels.push(wg);
    }
    makeWheel(1.38, 1); makeWheel(1.38, -1); makeWheel(-1.42, 1); makeWheel(-1.42, -1);

    car.rotation.y = -Math.PI / 2;   // nose toward +z (the viewer)
    lift.add(car);

    /* ---------- Lighting ---------- */
    var hemi = new THREE.HemisphereLight(0xa08a88, 0x0a0201, 0.35);
    scene.add(hemi);

    var key = new THREE.SpotLight(0xffffff, 2.2, 30, Math.PI / 7, 0.75, 1);
    key.position.set(3, 9, 6);
    key.target.position.set(0, 1, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.02;
    key.shadow.camera.near = 4; key.shadow.camera.far = 20;
    rig.add(key, key.target);

    var rimL = new THREE.DirectionalLight(0xffe9e4, 2.4);
    rimL.position.set(-6, 2.4, -8);
    var rimR = new THREE.DirectionalLight(0xffe9e4, 1.8);
    rimR.position.set(8, 2, -6);
    rig.add(rimL, rimR);

    var warm = new THREE.PointLight(ACCENT, 3, 9, 2);
    warm.position.set(0, 0.25, -3.6);
    rig.add(warm);


    /* ---------- Dust drifting through the light ---------- */
    var DUST = isMobile ? 90 : 220;
    var dustPos = new Float32Array(DUST * 3), dustSpd = new Float32Array(DUST);
    for (var q = 0; q < DUST; q++) {
      dustPos[q * 3] = (Math.random() - 0.5) * 7;
      dustPos[q * 3 + 1] = Math.random() * 4.6;
      dustPos[q * 3 + 2] = (Math.random() - 0.5) * 6;
      dustSpd[q] = 0.04 + Math.random() * 0.08;
    }
    var dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    var dc = document.createElement('canvas'); dc.width = dc.height = 32;
    var dg = dc.getContext('2d'); dg.beginPath(); dg.arc(16, 16, 14, 0, Math.PI * 2); dg.fillStyle = '#fff'; dg.fill();
    var dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
      size: 0.035, map: new THREE.CanvasTexture(dc), color: 0xffd8cf, transparent: true, opacity: 0.45, depthWrite: false
    }));
    rig.add(dust);

    /* ---------- Layout ---------- */
    var lookY = 1.2, camBase = new THREE.Vector3(), camEnd = new THREE.Vector3();

    function layout() {
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      if (isMobile) {
        camera.fov = camera.aspect < 0.75 ? 40 : 34;
        camera.setViewOffset(w, h, 0, -h * 0.07, w, h); // clear the header bar
        camBase.set(6.3, 1.7, 8.6); camEnd.set(5.8, 2.7, 8.2); lookY = 1.75;
        scene.fog.near = 8; scene.fog.far = 17;
        key.angle = Math.PI / 9; key.penumbra = 0.85; hemi.intensity = 0.18;
      } else {
        camera.fov = 26;
        scene.fog.near = 11; scene.fog.far = 26;
        key.angle = Math.PI / 7; key.penumbra = 0.75; hemi.intensity = 0.35;
        // Shift the projection (not the model) so the hoist sits right of the headline
        camera.setViewOffset(w, h, -w * (camera.aspect > 1.3 ? 0.25 : 0.18), 0, w, h);
        camBase.set(8.2, 1.8, 11.6); camEnd.set(7.6, 3.1, 10.8); lookY = 1.75;
      }
      camera.updateProjectionMatrix();
    }

    /* ---------- Animation ---------- */
    var MAX_LIFT = 1.75;
    var target = 0, current = 0;
    var autoStart = null, AUTO_DUR = 4600;
    var visible = true, idleT = 0, idleOn = false, clock = 0;

    function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function smooth(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
    function lerpAngle(a, b, t) { var d = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return a + d * t; }

    function scrollProgress() {
      var r = hero.getBoundingClientRect();
      var span = hero.offsetHeight - window.innerHeight;
      if (span <= 0) return 0;
      return Math.min(1, Math.max(0, -r.top / span));
    }
    function onScroll() { if (!isMobile && !reduceMotion) target = scrollProgress(); }

    // p: 0..1 → arms swing in, pads screw up to the sills, then the car lifts
    function apply(p) {
      var swing = smooth(0, 0.14, p), padUp = smooth(0.12, 0.2, p);
      var e = ease(Math.min(1, Math.max(0, (p - 0.2) / 0.8)));
      var liftY = e * MAX_LIFT;

      arms.forEach(function (a) {
        a.pivot.rotation.y = lerpAngle(a.angOut, a.angIn, swing);
        var len = 0.62 + (a.L - 0.62) * swing;
        var innerLen = len - 0.3;
        a.inner.scale.x = innerLen; a.inner.position.x = 0.3 + innerLen / 2;
        var padTop = (SILL - 0.045) + 0.045 * padUp;      // clears the sill while swinging
        var screwH = padTop - 0.025 - (ARM_Y + 0.03);
        a.padG.position.set(len, 0, 0);
        a.screw.scale.y = screwH; a.screw.position.y = 0.03 + screwH / 2;
        a.pad.position.y = padTop - ARM_Y - 0.025;
      });

      lift.position.y = liftY;
      // Suspension droop: wheels stay on the floor for the first few centimetres
      var droop = Math.min(0.05, liftY);
      wheels.forEach(function (w) { w.position.y = 0.34 - droop; });
      car.position.y = 0;

      rods.forEach(function (rd) {
        var len = 0.25 + liftY * 0.95;
        rd.rod.scale.y = len; rd.rod.position.y = 1.8 + len / 2;
        rd.cap.position.y = 1.8 + len;
      });

      camera.position.lerpVectors(camBase, camEnd, e);
      if (idleT) {
        var ang = Math.sin(idleT / 2800) * 0.28, cx = camera.position.x, cz = camera.position.z;
        camera.position.x = cx * Math.cos(ang) - cz * Math.sin(ang);
        camera.position.z = cx * Math.sin(ang) + cz * Math.cos(ang);
      }
      camera.lookAt(0, lookY + e * 0.55, 0);
      if (fill) { var pc = (p * 100).toFixed(1) + '%'; fill.style.height = pc; fill.style.setProperty('--lift', pc); }
    }

    var last = performance.now();
    function frame(now) {
      requestAnimationFrame(frame);
      var dt = Math.min(64, now - last); last = now;
      if (!visible || document.hidden) return;
      clock += dt;

      if (autoStart !== null) {
        var tp = (now - autoStart) / AUTO_DUR;
        current = target = Math.min(1, Math.max(0, tp));
        if (tp >= 1) { autoStart = null; idleOn = !reduceMotion; }
      } else if (Math.abs(target - current) > 0.0004) {
        current += (target - current) * (1 - Math.pow(0.0015, dt / 1000)); // frame-rate independent smoothing
      }
      if (idleOn && isMobile) idleT += dt;

      if (!reduceMotion) {
        for (var n = 0; n < DUST; n++) {
          var iy = n * 3 + 1;
          dustPos[iy] += dustSpd[n] * dt / 1000;
          dustPos[iy - 1] += Math.sin(clock / 1700 + n) * 0.0006;
          if (dustPos[iy] > 4.6) dustPos[iy] = 0;
        }
        dustGeo.attributes.position.needsUpdate = true;
        // Status LED on the control box blinks while the lift moves
        var moving = Math.abs(target - current) > 0.002 || autoStart !== null;
        M.led.color.setHex(moving && Math.floor(clock / 260) % 2 ? 0x3a0a0c : 0xff3b46);
      }

      apply(current);
      renderer.render(scene, camera);
    }

    function setMode() {
      isMobile = mobileQuery.matches;
      layout();
      if (reduceMotion) { target = current = 1; }
      else if (isMobile) {
        if (!setMode.played) {
          setMode.played = true;
          target = current = 0;
          setTimeout(function () { autoStart = performance.now(); }, 700);
        }
      } else {
        target = current = scrollProgress();
      }
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    var rT;
    window.addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(setMode, 120); });

    setMode();
    apply(current);
    renderer.render(scene, camera);
    canvas.classList.add('ready');
    window.dispatchEvent(new Event('davies:scene'));
    requestAnimationFrame(frame);

    // Tiny hook for testing poses: window.__daviesLift(0..1)
    window.__daviesLift = function (p) { autoStart = null; idleOn = false; idleT = 0; target = current = p; apply(p); renderer.render(scene, camera); };
  }

  if (document.readyState === 'complete') startHero();
  else window.addEventListener('load', startHero);
})();
