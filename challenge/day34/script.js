/* Menú móvil */
(() => {
  const root = document.documentElement;
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('menu');
  if (!btn || !nav) return;
  const label = btn.querySelector('.menu-label');
  const behind = document.querySelectorAll('main, .foot');

  const toggle = (open) => {
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    label.textContent = open ? 'Cerrar' : 'Menú';
    behind.forEach((el) => { el.inert = open; });
    dispatchEvent(new CustomEvent('kizuna:menu', { detail: open }));
  };

  root.classList.add('js');
  btn.addEventListener('click', () => toggle(!root.classList.contains('menu-open')));
  document.querySelector('.top').addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) { toggle(false); btn.focus(); }
  });
  matchMedia('(min-width: 800px)').addEventListener('change', () => toggle(false));
})();

/* Movimiento: desplazamiento con inercia, texto con máscara, fotos con profundidad y el paso por la puerta */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('motion')) return;
  const $ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v) => Math.min(1, Math.max(0, v));

  // Parte el texto en palabras sin tocar lo que lee un lector de pantalla
  const split = (el, make) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((word, i) => { if (i) el.append(' '); el.append(make(word, i)); });
  };
  const span = (cls, text) => { const s = document.createElement('span'); s.className = cls; s.textContent = text; return s; };
  $('h1:not(.lockup), h2, .hero-line, .rows h3, .who h3, .j-feature h3, .j-list h3').forEach((el) => {
    split(el, (word, i) => {
      const outer = span('w', ''), inner = span('wi', word);
      inner.style.setProperty('--i', i);
      outer.append(inner);
      return outer;
    });
    el.classList.add('split');
  });
  const scrub = $('[data-scrub]').map((el) => {
    split(el, (word) => span('sw', word));
    return { el, words: $('.sw', el), shown: -1 };
  });

  // Entradas: una vez, al asomar
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    seen.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  $('h1:not(.lockup), h2, .hero-line, .who h3, .j-feature h3, .j-list li, .pull, .a-next, .ph, .rows li, .kanji, .steps li, .contact dl').forEach((el) => seen.observe(el));

  // Ligado al scroll: se mide una vez y luego solo se escribe
  const photos = $('.ph').map((el) => ({ el, img: el.querySelector('img') }));
  const hero = document.getElementById('inicio');
  const lockup = hero?.querySelector('.lockup');
  const contact = document.getElementById('contacto');
  const gateway = document.querySelector('.gateway');
  const pin = gateway?.firstElementChild;
  const g = pin?.querySelector('g');
  const top = (el) => el.getBoundingClientRect().top + scrollY;
  let vh = 0, m = {};

  const measure = () => {
    vh = innerHeight;
    photos.forEach((p) => { p.top = top(p.el); p.h = p.el.offsetHeight; });
    scrub.forEach((s) => { s.top = top(s.el); s.h = s.el.offsetHeight; });
    if (hero) m = { hero: hero.offsetHeight, gw: top(gateway), gwh: gateway.offsetHeight, W: pin.clientWidth, H: pin.clientHeight, head: parseFloat(getComputedStyle(pin).top), end: top(contact) - vh };
    paint();
  };

  const paint = () => {
    const y = scrollY;
    for (const p of photos) {
      const t = (y + vh - p.top) / (vh + p.h);
      if (t < -.1 || t > 1.1) continue;
      const wide = p.el.classList.contains('ph-tiza');
      const scale = wide ? 1.32 - .2 * clamp(t * 1.4) : 1.18;
      const room = (scale - 1) / 2 * 92;
      p.img.style.transform = `translate3d(0, ${((clamp(t) - .5) * 2 * room).toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
    }
    if (hero && y < m.hero) {
      const t = y / m.hero;
      lockup.style.transform = `translate3d(0, ${(y * .3).toFixed(1)}px, 0) scale(${(1 - t * .08).toFixed(4)})`;
    }
    for (const s of scrub) {
      const t = clamp((y + vh * .88 - s.top) / (vh * .45 + s.h)) * (s.words.length + 6);
      if (Math.abs(t - s.shown) < .02) continue;
      s.shown = t;
      s.words.forEach((word, i) => { word.style.opacity = (.22 + .78 * clamp((t - i) / 6)).toFixed(3); });
    }
    if (gateway && y + vh > m.gw && y < m.gw + m.gwh) {
      // La puerta crece de forma exponencial hasta que su hueco llena la pantalla
      const p = clamp((y + m.head - m.gw) / (m.end + m.head - m.gw));
      const e = clamp((p - .06) / .92), ease = e * e * (3 - 2 * e);
      const k0 = Math.min(m.W * .62 / 249, m.H * .6 / 266);
      const k1 = Math.max(m.W / 94, m.H / 108) * 1.1;
      const k = k0 * Math.pow(k1 / k0, ease);
      const cy = m.H / 2 + 79 * k0 * (1 - ease);
      g.setAttribute('transform', `translate(${m.W / 2} ${cy.toFixed(2)}) scale(${k.toFixed(4)}) translate(-754 -245)`);
    }
  };

  let queued = false;
  addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; paint(); });
  }, { passive: true });
  new ResizeObserver(measure).observe(document.body);
  addEventListener('resize', measure);
  measure();

  // Rueda con inercia (en táctil manda el scroll nativo). Sin CDN queda el desplazamiento suave del navegador.
  import('https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.mjs').then(({ default: Lenis }) => {
    const lenis = new Lenis({ lerp: .085, wheelMultiplier: .95 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    addEventListener('kizuna:menu', (e) => (e.detail ? lenis.stop() : lenis.start()));
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]:not(.skip)');
      const target = link && document.querySelector(link.hash);
      if (!target || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      try { history.pushState(null, '', link.hash); } catch { /* vista previa incrustada: la URL no se puede cambiar */ }
      const quint = (t) => (t < .5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2);
      lenis.scrollTo(target.id === 'inicio' ? 0 : target, { offset: 0, duration: 1.7, easing: quint });
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    });
  }).catch(() => {});
})();

/* Único detalle 3D: polvo de tiza en el hero.
   La puerta torii cae, se posa y levanta una nube de magnesio que se queda flotando.
   Si no hay WebGL, falla el CDN o se pide menos movimiento, el hero queda igual sin tiza. */
(() => {
  const host = document.getElementById('dust');
  const hero = document.getElementById('inicio');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!host || calm.matches || navigator.connection?.saveData) return;

  const start = async () => {
    let THREE;
    try {
      THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js');
    } catch { return; }

    const small = matchMedia('(max-width: 799px)').matches;
    const AMBIENT = small ? 500 : 1800;
    const PUFF = small ? 500 : 1400;
    const PUFFS = 4;
    const TOTAL = AMBIENT + PUFF * PUFFS;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
    host.append(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, 1, 0, 1, -1000, 1000); // unidades = px CSS

    // aO: origen, aV: velocidad, aR: (nacimiento, tamaño, semilla). Nacimiento < 0 = polvo ambiental.
    const o = new Float32Array(TOTAL * 3), v = new Float32Array(TOTAL * 3), r = new Float32Array(TOTAL * 3);
    for (let i = 0; i < TOTAL; i++) {
      const amb = i < AMBIENT;
      o[i * 3] = Math.random(); o[i * 3 + 1] = Math.random();
      r[i * 3] = amb ? -1 : 1e6;
      r[i * 3 + 1] = amb ? .45 + Math.pow(Math.random(), 6) * 1.6 : 1;
      r[i * 3 + 2] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(o, 3));
    geo.setAttribute('aV', new THREE.BufferAttribute(v, 3));
    geo.setAttribute('aR', new THREE.BufferAttribute(r, 3));

    const uniforms = {
      uT: { value: 0 }, uScroll: { value: 0 }, uSize: { value: new THREE.Vector2(1, 1) }, uDpr: { value: renderer.getPixelRatio() }
    };
    const mat = new THREE.ShaderMaterial({
      uniforms, transparent: true, depthTest: false, depthWrite: false,
      vertexShader: `
        attribute vec3 aV; attribute vec3 aR;
        uniform float uT, uDpr, uScroll; uniform vec2 uSize; varying float vA;
        void main() {
          vec2 p; float s = aR.y; float k = aR.z * 6.283;
          if (aR.x < 0.) {
            vec2 q = position.xy + vec2(uT * (.002 + .004 * aR.z), uT * (.003 + .006 * fract(aR.z * 7.)));
            p = fract(q) * uSize + vec2(sin(uT * .3 + k) * 14., cos(uT * .23 + k) * 10.);
            vA = .16 + .3 * fract(aR.z * 13.);
          } else {
            float t = uT - aR.x;
            float life = 4.5 + aR.z * 4.;
            p = position.xy + aV.xy * (1. - exp(-1.9 * t)) / 1.9;
            p += vec2(sin(t * .9 + k) * 9. * t * .4, t * t * 2.2 + cos(t * .7 + k) * 5. * t * .4);
            s *= 1. + t * .22;
            vA = t < 0. ? 0. : smoothstep(0., .12, t) * pow(max(0., 1. - t / life), 1.6) * (aR.y > 10. ? .06 : .7);
          }
          p.y -= uScroll * (.05 + .55 * fract(aR.z * 17.)); // cada mota a su profundidad
          gl_Position = projectionMatrix * vec4(p, 0., 1.);
          gl_PointSize = s * uDpr * 2.;
        }`,
      fragmentShader: `
        varying float vA;
        void main() {
          float d = length(gl_PointCoord - .5);
          gl_FragColor = vec4(.95, .935, .97, smoothstep(.5, .0, d) * vA);
        }`
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);

    let w = 1, h = 1;
    const resize = () => {
      w = host.clientWidth; h = host.clientHeight;
      renderer.setSize(w, h, false);
      camera.right = w; camera.bottom = h; camera.updateProjectionMatrix();
      uniforms.uSize.value.set(w, h);
    };
    new ResizeObserver(resize).observe(host);
    resize();

    let slot = 0;
    const puff = (x, y, power) => {
      const from = AMBIENT + slot * PUFF;
      slot = (slot + 1) % PUFFS;
      for (let i = from; i < from + PUFF; i++) {
        const a = Math.random() * Math.PI * 2, f = Math.pow(Math.random(), 1.7) * power;
        const j = i * 3;
        o[j] = x + (Math.random() - .5) * 26; o[j + 1] = y + (Math.random() - .5) * 26;
        v[j] = Math.cos(a) * f * 1.5; v[j + 1] = Math.sin(a) * f - power * .12;
        r[j] = uniforms.uT.value + Math.random() * .12;
        r[j + 1] = i % 9 === 0 ? 22 + Math.random() * 50 : .45 + Math.pow(Math.random(), 5) * 2; // 1 de cada 9 es nube
      }
      for (const n of ['position', 'aV', 'aR']) geo.attributes[n].needsUpdate = true;
    };

    let last = 0, raf = 0, visible = true;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      uniforms.uT.value += Math.min(.05, (now - last) / 1000);
      last = now;
      uniforms.uScroll.value = scrollY;
      renderer.render(scene, camera);
    };
    const sync = () => {
      cancelAnimationFrame(raf); raf = 0;
      if (visible && !document.hidden && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(frame); }
      host.classList.toggle('on', !calm.matches);
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(hero);
    document.addEventListener('visibilitychange', sync);
    calm.addEventListener('change', sync);

    // La nube sale cuando la puerta toca el suelo
    const gate = hero.querySelector('.lk-gate path');
    await Promise.all(gate.getAnimations().map((a) => a.finished.catch(() => {})));
    const box = hero.querySelector('.lockup > svg').getBoundingClientRect();
    const base = hero.getBoundingClientRect();
    puff(box.left - base.left + box.width * .504, box.top - base.top + box.height * .34, Math.min(w, 1300) * .62);
  };

  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300));
  document.readyState === 'complete' ? idle() : addEventListener('load', idle);
})();
