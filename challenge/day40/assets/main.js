(function () {
  // Journal articles: open in a dialog, each with its own shareable #link
  function open(id) {
    var d = id && document.getElementById(id);
    if (d && d.matches('dialog:not(.menu)') && !d.open) { d.showModal(); d.scrollTop = 0; }
  }
  document.querySelectorAll('[data-open]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      history.replaceState(null, '', '#' + a.dataset.open);
      open(a.dataset.open);
    });
  });
  document.querySelectorAll('dialog:not(.menu)').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d && e.offsetX < 0) d.close(); });
    d.addEventListener('close', function () { history.replaceState(null, '', location.pathname + location.search); });
  });
  open(location.hash.slice(1));
  addEventListener('hashchange', function () { open(location.hash.slice(1)); });

  // Full-screen mobile menu: native dialog, so focus and Escape are handled
  var menu = document.getElementById('menu');
  document.querySelectorAll('[data-menu]').forEach(function (b) {
    b.addEventListener('click', function () { menu.showModal(); menu.scrollTop = 0; });
  });
  menu.querySelectorAll('[data-close], a[href^="#"]').forEach(function (x) {
    x.addEventListener('click', function (e) {
      menu.close();
      // after a tap, don't leave a focus ring on the button that opened the menu (keyboard users keep it)
      if (e.detail && document.activeElement) document.activeElement.blur();
    });
  });
  matchMedia('(min-width:860px)').addEventListener('change', function (e) { if (e.matches && menu.open) menu.close(); });

  // The "6 languages" stat opens its answer
  document.querySelector('a[href="#languages"]').addEventListener('click', function () {
    document.getElementById('languages').open = true;
  });

  // Mobile booking bar: steps aside while the hero buttons are on screen
  var bar = document.getElementById('bar'), cta = document.getElementById('hero-cta');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { bar.classList.toggle('away', e[0].isIntersecting || e[0].boundingClientRect.top > 0); }).observe(cta);
  }

  // Scroll reveals: pictures wait until they have loaded, then unveil
  var root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!calm.matches && 'IntersectionObserver' in window) {
    var soft = '.services .hair dl>div, .beauty .plain, .bridal .lead, .bridal li, .newyear .lead, .newyear li, .faq details, .foot-grid>*, .stats li';
    var all = [].slice.call(document.querySelectorAll('.frame, main h2'));
    document.querySelectorAll('main h2').forEach(function (e) { e.setAttribute('data-r', ''); });
    document.querySelectorAll(soft).forEach(function (e) {
      e.classList.add('soft');
      e.style.setProperty('--i', [].indexOf.call(e.parentNode.children, e));
      all.push(e);
    });
    document.querySelectorAll('.beauty .frame, .cards .frame').forEach(function (e) {
      e.style.setProperty('--i', innerWidth < 860 ? 0 : [].indexOf.call(e.parentNode.parentNode.children, e.parentNode));
    });
    document.querySelectorAll('.hair>.frame, .bridal>.frame, .newyear .frame').forEach(function (e) { e.classList.add('drift'); });
    var show = function (e) { e.classList.add('in'); };
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (x) {
        // anything already scrolled past is shown too, so a jump never leaves gaps
        if (!x.isIntersecting && x.boundingClientRect.top > 0) return;
        io.unobserve(x.target);
        var img = x.target.classList.contains('frame') && x.target.querySelector('img');
        if (img && !img.complete) {
          img.addEventListener('load', function () { show(x.target); }, { once: true });
          img.addEventListener('error', function () { show(x.target); }, { once: true });
        } else show(x.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    // a clipped picture never triggers native lazy loading, so fetch each one a screen ahead
    var ahead = new IntersectionObserver(function (list) {
      list.forEach(function (x) {
        if (!x.isIntersecting && x.boundingClientRect.top > 0) return;
        ahead.unobserve(x.target); x.target.querySelector('img').loading = 'eager';
      });
    }, { rootMargin: '100% 0px' });
    document.querySelectorAll('.frame').forEach(function (e) { ahead.observe(e); });
    root.classList.add('motion');
    all.forEach(function (e) { io.observe(e); });
    // the last stretch of the page can't reach the trigger line, so finish it at the bottom
    addEventListener('scroll', function end() {
      if (innerHeight + scrollY > root.scrollHeight - 80) { document.querySelectorAll('.foot-grid>*').forEach(show); removeEventListener('scroll', end); }
    }, { passive: true });
  }

  // Smooth wheel scrolling on desktop; phones keep their native scroll
  if (!calm.matches && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var sc = document.createElement('script');
    sc.src = 'assets/scroll.js';
    sc.onload = function () { smooth(); };
    document.body.appendChild(sc);
  }
  function smooth() {
    if (!window.Lenis) return;
    var lenis = new Lenis({ autoRaf: true, lerp: 0.085, wheelMultiplier: 0.95 });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (!t || t.tagName === 'DIALOG') return;
      e.preventDefault();
      history.pushState(null, '', a.getAttribute('href'));
      lenis.scrollTo(t, { duration: 1.7, easing: function (x) { return x < .5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2; } });
      if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
      t.focus({ preventScroll: true });
    });
    new MutationObserver(function () {
      document.querySelector('dialog[open]') ? lenis.stop() : lenis.start();
    }).observe(document.body, { subtree: true, attributeFilter: ['open'] });
  }

  // The strand of light loads last, after everything that matters
  var net = navigator.connection;
  if (net && net.saveData) return;
  function strand() {
    var s = document.createElement('script');
    s.src = 'assets/strand.js';
    document.body.appendChild(s);
  }
  function later() { (window.requestIdleCallback || function (f) { setTimeout(f, 300); })(strand); }
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
})();
