/* Club de Tenis y Pádel Estepona
   1. Enlaces   2. Textos ES/EN   3. Mensajes   4. Movimiento   5. La bola (Three.js) */
(() => {
  'use strict';

  /* 1. Enlaces: cambiar aquí si cambian ------------------------------------ */
  const LINKS = {
    playtomic: 'https://playtomic.com/clubs/club-de-tenis-y-padel-estepona',
    whatsapp: 'https://wa.me/34676273473',
    email: 'oficina@tenisestepona.com',
  };
  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js';

  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  /* 2. Textos --------------------------------------------------------------
     El español vive en index.html (así funciona sin JS y lo leen los buscadores)
     y se copia al diccionario al cargar. El inglés está entero aquí. */
  const I18N = {
    es: {},
    en: {
      /* Las páginas del diario traen su título en inglés en <html data-title-en> */
      'meta.title': document.documentElement.dataset.titleEn || 'Club de Tenis y Pádel Estepona | Tennis, padel and pickleball',
      'meta.description': document.documentElement.dataset.descEn || 'Racket club open to the public in Forest Hills, Estepona: 20 tennis, padel and pickleball courts, an academy for children and adults, and booking on Playtomic. Open daily 8:00 to 23:00.',
      'skip': 'Skip to content',
      'menu.open': 'Menu',
      'menu.close': 'Close',
      'lang.label': 'Language',
      'nav.label': 'Sections',
      'nav.sports': 'Sports',
      'nav.academy': 'Academy',
      'nav.play': 'Matches',
      'nav.club': 'The club',
      'nav.journal': 'Journal',
      'nav.contact': 'Contact',

      'journal.title': 'The club journal',
      'journal.intro': 'Short reads for playing better, starting from zero or choosing a court.',
      'journal.all': 'See all articles',
      'journal.back': 'Back to the journal',
      'journal.more': 'Keep reading',
      'journal.ctaBook': 'Shall we play?',
      'journal.ctaAcademy': 'Shall we start?',
      'bar.label': 'Quick actions',

      'hero.line': '20 courts. Three sports. Since 1988.',
      'cta.book': 'Book a court',
      'cta.academy': 'Join the academy',

      'stats.label': 'The club in numbers',
      'stats.year': 'year founded',
      'stats.area': '24,000',
      'stats.areaNote': 'of club in Forest Hills',
      'stats.courts': '20 courts',
      'stats.courtsNote': '10 tennis, 6 padel, 4 pickleball',
      'stats.open': 'Open to the public',
      'stats.openNote': 'Every day from 8:00 to 23:00. No membership needed.',

      'sports.title': 'Three sports, twenty courts',
      'sports.intro': 'Here is every one of them, drawn to the same scale. Pick yours.',
      'link.book': 'Book',
      'link.classes': 'Classes',

      'tennis.title': 'Tennis',
      'tennis.alt': 'Ten tennis courts: five clay and five hard',
      'tennis.clay': '5 clay',
      'tennis.hard': '5 hard',
      'tennis.text': 'For first-timers, for people coming back to it and for competitors. Clay if you like long points, hard if you would rather finish them early.',
      'tennis.bookAria': 'Book tennis',
      'tennis.classAria': 'Tennis classes',

      'padel.title': 'Padel',
      'padel.alt': 'Six padel courts: five World Padel Tour glass courts and one synthetic grass court',
      'padel.wpt': '5 World Padel Tour, glass',
      'padel.syn': '1 synthetic grass',
      'padel.text': 'For groups of four, and for anyone who arrives without one: we find you a match at your level.',
      'padel.bookAria': 'Book padel',
      'padel.classAria': 'Padel classes',

      'pickle.title': 'Pickleball',
      'pickle.alt': 'Four pickleball courts',
      'pickle.key': '4 courts, new in 2024',
      'pickle.text': 'For anyone who has never held a paddle. Small court, simple rules, quick to learn.',
      'pickle.bookAria': 'Book pickleball',
      'pickle.classAria': 'Pickleball classes',

      'academy.title': 'Start January on court',
      'academy.lead': 'The Fernando Gil Academy is led by former professional Fernando Gil. It teaches tennis, padel and pickleball to children and adults, in groups or one to one.',
      'academy.level': 'You don’t need to know your level. We work it out together on your first visit and tell you which group or class suits you.',
      'signup.title': 'Tell us what you’re after',
      'signup.who': 'Who are the classes for?',
      'signup.adult': 'An adult',
      'signup.child': 'A child',
      'signup.how': 'What kind?',
      'signup.group': 'Group',
      'signup.private': 'Private',
      'signup.pick': 'Choose a sport and WhatsApp opens with your message written:',

      'play.title': 'Play this week',
      'play.alt': 'A padel court with four positions: yours and three that we fill',
      'play.you': 'You',
      'play.caption': 'You make one. We find the other three.',
      'play.mixT': 'Mix-ins',
      'play.mixD': 'For tennis, padel and pickleball. Sign up, turn up and play with different people.',
      'play.soloT': 'Matches by level',
      'play.soloD': 'If you come alone, we set up a match with people who play like you do.',
      'play.tourT': 'Tournaments',
      'play.tourD': 'All through the year, for when you want to test yourself against someone new.',
      'play.cta': 'See dates on Playtomic',

      'pic.tennis': 'Two clay courts among palm trees, seen from the air',
      'pic.padel': 'Three blue padel courts with matches in play, seen from above',
      'pic.pickle': 'Blue and green pickleball courts beside the hillside',
      'pic.academy': 'A group class on the club’s clay courts',
      'pic.house': 'The clubhouse, with its terrace above a clay court',
      'pic.terrace': 'The café terrace, looking out over the courts and palm trees',
      'pic.food': 'A burger, chicken skewers and chips at the restaurant',
      'pic.shop': 'Rackets, clothing and shoes in the club shop',
      'pic.c1': 'A tennis ball inside the shadow of a racket',
      'pic.c2': 'A ball in mid-bounce above a clay court',
      'pic.c3': 'The net of a blue padel court, seen from ground level',
      'pic.c4': 'A pickleball paddle and ball on the court line',
      'pic.shoes': 'A player’s shoes on a clay court',
      'pic.hard': 'The club’s green hard courts, between hills',
      'pic.kitchen': 'A pickleball court: the green strip by the net is the kitchen',

      'club.title': 'Come to play, stay to eat',
      'club.text': 'It’s a family club: some play, others watch from the café, and the children come out of class. If you’re missing something, it’s here.',
      'club.food': 'Restaurant and café',
      'club.parking': 'Free parking',
      'club.shop': 'Shop',
      'club.rental': 'Equipment rental',
      'club.h1': 'The club is founded: the start of more than thirty-five years of racket sport in Estepona.',
      'club.h2': 'Alberto Gil takes over as director and a new chapter begins. The four pickleball courts arrive.',

      'partners.title': 'Our partners',
      'partners.text': 'The brands on our side of the net.',
      'sponsor.title': 'Become a sponsor',
      'sponsor.text': 'Your brand at a club with 20 courts, tournaments all year and players from Estepona and abroad. Write to us and we’ll work out how.',
      'sponsor.mail': 'Send an email',
      'sponsor.wa': 'Talk on WhatsApp',

      'faq.title': 'Before you come',
      'faq.q1': 'Do I have to be a member?',
      'faq.a1': 'No. The club is open to the public: you book, you come, you play.',
      'faq.q2': 'How do I book?',
      'faq.a2': 'On Playtomic, in the app or on the web. It shows free times and current prices.',
      'faq.a2link': 'Open the club on Playtomic',
      'faq.q3': 'Can I come on my own?',
      'faq.a3': 'Yes. Tell us your level and we’ll find you a match, or join a mix-in.',
      'faq.q4': 'Are there classes for children?',
      'faq.a4': 'Yes, in tennis, padel and pickleball, in groups or one to one. We check their level on the first visit.',
      'faq.q5': 'Do you speak English?',
      'faq.a5': 'Yes. Classes are taught in Spanish and English.',
      'faq.q6': 'Where are you?',
      'faq.a6': 'In the Forest Hills development in Estepona, on Calle Sidney. Parking is free.',

      'foot.line': 'Tennis, padel and pickleball in Estepona. Founded in 1988.',
      'foot.explore': 'Explore',
      'foot.faq': 'Questions',
      'foot.play': 'Come and play',
      'foot.book': 'Book on Playtomic',
      'foot.sponsor': 'Become a sponsor',
      'foot.visit': 'Visit us',
      'foot.rights': 'All rights reserved.',
      'foot.legal': 'Legal notice and privacy',

      'contact.title': 'See you at Forest Hills',
      'contact.hours': 'Every day from 8:00 to 23:00',
      'contact.map': 'View on Google Maps',
      'contact.phone': 'Phone',
      'contact.email': 'Email',
    },
  };

  const description = document.querySelector('meta[name="description"]');
  I18N.es['meta.title'] = document.title;
  I18N.es['meta.description'] = description.content;
  $$('[data-i18n]').forEach(el => { I18N.es[el.dataset.i18n] = el.textContent; });
  $$('[data-i18n-aria]').forEach(el => { I18N.es[el.dataset.i18nAria] = el.getAttribute('aria-label'); });

  $$('[data-i18n-alt]').forEach(el => { I18N.es[el.dataset.i18nAlt] = el.alt; });

  /* 3. Mensajes de WhatsApp y email ---------------------------------------- */
  const MESSAGES = {
    es: {
      sport: { tennis: 'tenis', padel: 'pádel', pickle: 'pickleball' },
      how: { group: 'en grupo', private: 'particulares' },
      who: { adult: 'para un adulto', child: 'para un niño o una niña' },
      hello: 'Hola, os escribo desde la web del club.',
      academy: 'Hola, quiero apuntarme a la Fernando Gil Academy. ¿Cuándo puedo ir a una primera visita para ver mi nivel?',
      classes: (s, h, w) => `Hola, me interesan clases de ${s} ${h} ${w} en la Fernando Gil Academy. ¿Cuándo podemos ir a una primera visita para ver el nivel?`,
      sponsor: 'Hola, me interesa ser sponsor del club. ¿Podemos hablar?',
      subject: 'Quiero ser sponsor del club',
    },
    en: {
      sport: { tennis: 'tennis', padel: 'padel', pickle: 'pickleball' },
      how: { group: 'group', private: 'private' },
      who: { adult: 'for an adult', child: 'for a child' },
      hello: 'Hi, I’m writing from the club website.',
      academy: 'Hi, I’d like to join the Fernando Gil Academy. When could I come for a first visit to check my level?',
      classes: (s, h, w) => `Hi, I’m interested in ${h} ${s} classes ${w} at the Fernando Gil Academy. When could we come for a first visit to check the level?`,
      sponsor: 'Hi, I’m interested in sponsoring the club. Could we talk?',
      subject: 'Sponsoring the club',
    },
  };

  let lang = 'es';
  const form = document.getElementById('signup');

  function updateMessages() {
    const m = MESSAGES[lang];
    const data = form ? new FormData(form) : new Map([['how', 'group'], ['who', 'adult']]);
    $$('[data-wa]').forEach(a => {
      const kind = a.dataset.wa;
      const text = m.sport[kind]
        ? m.classes(m.sport[kind], m.how[data.get('how')], m.who[data.get('who')])
        : m[kind];
      a.href = `${LINKS.whatsapp}?text=${encodeURIComponent(text)}`;
    });
    $$('[data-mail]').forEach(a => {
      a.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.sponsor)}`;
    });
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'es';
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.title = t['meta.title'];
    description.content = t['meta.description'];
    $$('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
    $$('[data-i18n-alt]').forEach(el => { el.alt = t[el.dataset.i18nAlt]; });
    $$('[data-when]').forEach(el => { el.hidden = el.dataset.when !== lang; });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    updateMessages();
  }

  $$('[data-year]').forEach(el => { el.textContent = Math.max(2026, new Date().getFullYear()); });
  $$('[data-play]').forEach(a => { a.href = LINKS.playtomic; });
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => {
    setLang(b.dataset.lang);
    try { localStorage.setItem('lang', lang); } catch { /* sin almacenamiento */ }
  }));
  if (form) {
    form.addEventListener('change', updateMessages);
    form.addEventListener('submit', e => e.preventDefault());
  }

  /* ?lang=en permite compartir la versión inglesa */
  let saved = new URLSearchParams(location.search).get('lang');
  try { saved = saved || localStorage.getItem('lang'); } catch { /* sin almacenamiento */ }
  setLang(saved);

  /* Menú móvil: al abrirlo, el resto de la página queda inerte */
  const root = document.documentElement;
  const burger = document.getElementById('burger');
  const behind = $$('main, .foot, .skip, .bar');
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    behind.forEach(el => { el.inert = open; });
  }
  burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  $$('.nav a, .brand').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); burger.focus(); }
  });
  matchMedia('(min-width: 60rem)').addEventListener('change', () => setMenu(false));

  /* 4. Movimiento ----------------------------------------------------------
     Todo depende de .motion; sin ella la página es estática y completa. */
  window.siteReady = true;
  const moving = root.classList.contains('motion');

  if (moving) {
    const frameJobs = [];
    const mark = (selector, kind, group) => $$(selector).forEach(el => {
      el.dataset.rv = kind;
      if (group) el.style.setProperty('--i', [...el.parentElement.children].filter(c => c.matches(selector)).indexOf(el));
    });
    mark('main h2:not(.tease h2):not(.post__body h2)', 'title');
    mark('.head p, .sport__body, .academy__grid > div:first-child > p, .signup h3, .signup legend, .signup__pick, .ways > div, .club__intro p, .heritage li, .logos li, .sponsor h3, .sponsor p, .contact address, .contact__grid > div > p, .journal__head a, .tease a > div', 'text', true);
    mark('.frame', 'photo');
    $$('.album .frame, .trio .frame').forEach((el, i) => el.style.setProperty('--i', i % 4));
    mark('.signs li, .faq details, .lines div', 'rule', true);
    mark('.stats__court', 'stats');
    mark('.play__court svg', 'play');
    mark('.plan', 'courts');
    $$('.plan').forEach(svg => $$('use', svg).forEach((u, i) => u.style.setProperty('--n', i)));
    $$('.nav a').forEach((a, i) => a.style.setProperty('--i', i));
    document.querySelector('.lang').style.setProperty('--i', $$('.nav a').length);

    /* Se mide la caja, no la parte visible: un elemento enmascarado cuenta como
       invisible para IntersectionObserver y no llegaría a abrirse nunca. */
    const waiting = new Set($$('[data-rv]'));
    let turn = 0;
    frameJobs.push(() => {
      if (!waiting.size || turn++ % 4) return;
      waiting.forEach(el => {
        const r = el.getBoundingClientRect();
        if ((r.width || r.height) && r.top < innerHeight * 0.88) { el.classList.add('in'); waiting.delete(el); }
      });
    });

    /* Las fotos derivan un poco más despacio que la página */
    const drifting = $$('.shot, .academy__pic, .album .frame, .tease--lead .frame');
    drifting.forEach(el => el.classList.add('drift'));
    frameJobs.push(() => drifting.forEach(el => {
      const r = el.getBoundingClientRect();
      if (!r.height || r.bottom < -50 || r.top > innerHeight + 50) return;
      const p = Math.min(1, Math.max(0, r.bottom / (innerHeight + r.height)));
      el.firstElementChild.style.transform = `translate3d(0, ${(-12.28 * p).toFixed(3)}%, 0)`;
    }));

    /* Cabecera */
    let lastY = scrollY, hold = false;
    const limit = () => document.documentElement.scrollHeight - innerHeight;
    addEventListener('scroll', () => {
      const y = scrollY;
      if (hold || y < 240) root.classList.remove('top-away');
      else if (Math.abs(y - lastY) > 6) root.classList.toggle('top-away', y > lastY);
      if (Math.abs(y - lastY) > 6) lastY = y;
    }, { passive: true });

    /* Desplazamiento con inercia para rueda y trackpad. El táctil, el teclado
       y la barra siguen siendo los del navegador. */
    let glide = null, trip = null, put = 0;
    const go = y => { scrollTo({ top: y, behavior: 'instant' }); put = scrollY; };
    addEventListener('wheel', e => {
      if (e.ctrlKey || e.defaultPrevented || !e.cancelable || root.classList.contains('menu-open') || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const max = limit();
      const from = glide ? glide.to : scrollY;
      const step = e.deltaY * (e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? innerHeight : 1);
      const to = Math.min(max, Math.max(0, from + step));
      if (max < 2 || (Math.abs(to - from) < 1 && !glide)) return;
      e.preventDefault();
      trip = null; hold = false;
      if (glide) glide.to = to; else { glide = { at: scrollY, to }; put = scrollY; }
    }, { passive: false });
    ['touchstart', 'keydown', 'mousedown'].forEach(t => addEventListener(t, () => {
      glide = null;
      if (trip) { trip = null; hold = false; }
    }, { passive: true }));

    frameJobs.push((now, dt) => {
      if (glide) {
        if (Math.abs(scrollY - put) > 3) { glide = null; return; }
        glide.at += (glide.to - glide.at) * (1 - Math.exp(-dt * 7.5));
        if (Math.abs(glide.to - glide.at) < 0.5) { go(glide.to); glide = null; } else go(glide.at);
      } else if (trip) {
        const u = Math.min(1, Math.max(0, (now - trip.t0) / trip.ms));
        const k = u < 0.5 ? 8 * u ** 4 : 1 - (-2 * u + 2) ** 4 / 2;
        go(trip.from + (trip.to() - trip.from) * k);
        if (u === 1) { trip = null; setTimeout(() => { hold = false; }, 120); }
      }
    });

    /* Enlaces internos */
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const goal = document.getElementById(a.getAttribute('href').slice(1));
      if (!goal || !goal.getClientRects().length) return;
      e.preventDefault();
      const bar = document.querySelector('.top').offsetHeight - 1;
      const to = () => Math.min(limit(), Math.max(0, goal.id === 'inicio' ? 0 : goal.getBoundingClientRect().top + scrollY - bar));
      glide = null; hold = true;
      root.classList.remove('top-away');
      trip = { from: scrollY, to, t0: performance.now(), ms: Math.min(1700, 750 + Math.abs(to() - scrollY) * 0.22) };
      goal.setAttribute('tabindex', '-1');
      goal.focus({ preventScroll: true });
      try { history.pushState(null, '', a.getAttribute('href')); } catch { /* vista previa */ }
    });

    let before = performance.now();
    const beat = now => {
      const dt = Math.min(0.05, Math.max(0, (now - before) / 1000));
      before = now;
      frameJobs.forEach(job => job(now, dt));
      requestAnimationFrame(beat);
    };
    requestAnimationFrame(beat);
  }

  /* 5. La bola --------------------------------------------------------------
     Un peloteo lento sobre tierra. Si no hay WebGL, hay ahorro de datos o se
     pide menos movimiento, se queda el dibujo SVG del HTML. */
  const stage = document.getElementById('stage');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = navigator.connection && navigator.connection.saveData;

  if (stage && !calm.matches && !saveData && window.WebGLRenderingContext) {
    const start = () => import(THREE_URL).then(rally).catch(() => stage.classList.add('is-still'));
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 200));
    if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
    setTimeout(() => { if (!stage.classList.contains('is-live')) stage.classList.add('is-still'); }, 5000);
  } else if (stage) stage.classList.add('is-still');

  function rally(THREE) {
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    const BONE = 0xf1f0eb;

    /* Pista reglamentaria: 23,77 x 10,97 m. x = largo, z = ancho */
    const L = 11.885, S = 4.115, D = 5.485, T = 6.4, W = 0.09;
    const paint = new THREE.MeshBasicMaterial({ color: BONE, transparent: true, opacity: 0.9 });
    const lines = [];
    const strip = (x, z, w, d) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), paint);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0, z);
      m.userData = { x, z, w, d };
      lines.push(m);
      scene.add(m);
    };
    [-D, -S, S, D].forEach(z => strip(0, z, 2 * L + W, W));
    [-L, L].forEach(x => strip(x, 0, W, 2 * D));
    [-T, T].forEach(x => strip(x, 0, W, 2 * S));
    strip(0, 0, 2 * T, W);

    /* Red */
    const net = new THREE.Mesh(
      new THREE.PlaneGeometry(2 * D + 1.8, 0.92),
      new THREE.MeshBasicMaterial({ color: 0x3a1206, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false })
    );
    net.rotation.y = Math.PI / 2;
    net.position.y = 0.46;
    const tape = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 2 * D + 1.8), new THREE.MeshBasicMaterial({ color: BONE }));
    tape.position.y = 0.95;
    scene.add(net, tape);

    /* Bola, algo mayor que la real para que se lea */
    const R = 0.17;
    const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 24, 16), new THREE.MeshLambertMaterial({ color: 0xdce34f }));
    const sun = new THREE.DirectionalLight(0xfff2d8, 2.6);
    sun.position.set(6, 8, -3);
    scene.add(ball, sun, new THREE.AmbientLight(0xffffff, 2.6));

    const disc = new THREE.CircleGeometry(1, 24);
    const spot = (color) => {
      const m = new THREE.Mesh(disc, new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false }));
      m.rotation.x = -Math.PI / 2;
      scene.add(m);
      return m;
    };
    const shadow = spot(0x3a1206);

    /* Peloteo en bucle: golpe [x, y, z], bote [x, z] */
    const SHOTS = [
      { from: [-10.5, 0.9, 2.2], bounce: [8.2, -2.4] },
      { from: [11.2, 1.0, -3.0], bounce: [-7.6, -2.2] },
      { from: [-11.0, 0.9, -2.9], bounce: [8.6, 2.6] },
      { from: [11.4, 0.9, 3.4], bounce: [-7.9, 1.4] },
    ];
    const FLY = 2.5, RISE = 0.75, SHOT = FLY + RISE, LOOP = SHOT * SHOTS.length;
    const mix = (a, b, u) => a + (b - a) * u;

    function at(time, out) {
      const t = ((time % LOOP) + LOOP) % LOOP;
      const i = Math.floor(t / SHOT) % SHOTS.length;
      const { from, bounce } = SHOTS[i];
      const to = SHOTS[(i + 1) % SHOTS.length].from;
      const s = t - i * SHOT;
      if (s < FLY) {
        const u = s / FLY;
        return out.set(mix(from[0], bounce[0], u), mix(from[1], R, u) + 4 * 2.3 * u * (1 - u), mix(from[2], bounce[1], u));
      }
      const u = (s - FLY) / RISE;
      return out.set(mix(bounce[0], to[0], u), mix(R, to[1], u) + 4 * 0.45 * u * (1 - u), mix(bounce[1], to[2], u));
    }

    const marks = SHOTS.map(({ bounce }) => {
      const m = spot(0x6e230a);
      m.scale.set(0.34, 0.17, 1);
      m.position.set(bounce[0], 0.006, bounce[1]);
      return m;
    });

    /* Estela: cinta que se afina, siempre de cara a la cámara */
    const N = 72, TAIL = 1.7;
    const pos = new Float32Array(N * 6), col = new Float32Array(N * 8), idx = [];
    for (let i = 0; i < N; i++) {
      const a = Math.pow(1 - i / (N - 1), 1.6) * 0.75;
      col.set([1, 0.97, 0.86, a, 1, 0.97, 0.86, a], i * 8);
      if (i < N - 1) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2);
    }
    const ribbon = new THREE.BufferGeometry();
    ribbon.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    ribbon.setAttribute('color', new THREE.BufferAttribute(col, 4));
    ribbon.setIndex(idx);
    const trail = new THREE.Mesh(ribbon, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    trail.frustumCulled = false;
    scene.add(trail);

    const p = new THREE.Vector3(), q = new THREE.Vector3(), dir = new THREE.Vector3(), eye = new THREE.Vector3(), side = new THREE.Vector3();

    /* Entrada: se pintan las líneas, sube la red y empieza el peloteo */
    const PAINT = 2.6;
    const ease = u => 1 - (1 - Math.min(1, Math.max(0, u))) ** 4;
    let age = 0, painted = false;
    function paintCourt() {
      if (painted) return;
      lines.forEach((m, i) => {
        const k = Math.max(0.0001, ease((age - i * 0.13) / 1.2));
        const { x, z, w, d } = m.userData;
        if (w > d) { m.scale.x = k; m.position.x = x - (w / 2) * (1 - k); }
        else { m.scale.y = k; m.position.z = z - (d / 2) * (1 - k); }
      });
      const n = Math.max(0.0001, ease((age - 1.2) / 1.1));
      net.scale.y = n; net.position.y = 0.46 * n;
      tape.position.y = 0.95 * n; tape.scale.z = n;
      painted = age > PAINT + 0.6;
    }

    function draw(time) {
      paintCourt();
      /* La cámara se eleva un poco al bajar por la página */
      const lift = Math.min(1, Math.max(0, scrollY / (stage.clientHeight || 1)));
      camera.position.set(view.pos[0], view.pos[1] + lift * 4.5, view.pos[2]);
      camera.lookAt(...view.look);
      const on = ease((age - PAINT + 0.5) / 0.9);
      trail.material.opacity = on;
      at(time, p);
      ball.position.copy(p);
      ball.scale.setScalar(view.ball * Math.max(0.0001, on));
      shadow.position.set(p.x - p.y * 0.5, 0.01, p.z + p.y * 0.28);
      shadow.scale.set(R * 1.3 + p.y * 0.03, R + p.y * 0.02, 1);
      shadow.material.opacity = (0.42 - p.y * 0.07) * on;

      marks.forEach((m, i) => {
        const old = (((time - (i * SHOT + FLY)) % LOOP) + LOOP) % LOOP;
        m.material.opacity = 0.75 * on * Math.max(0, 1 - old / (LOOP * 0.8));
      });

      for (let i = 0; i < N; i++) {
        const back = time - (i / (N - 1)) * TAIL;
        at(back, p);
        at(back - 0.02, q);
        dir.subVectors(p, q);
        eye.subVectors(camera.position, p);
        side.crossVectors(dir, eye).normalize().multiplyScalar(R * 0.62 * (1 - i / N));
        pos.set([p.x + side.x, p.y + side.y, p.z + side.z, p.x - side.x, p.y - side.y, p.z - side.z], i * 6);
      }
      ribbon.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    }

    let view = { pos: [-23, 9, -7], look: [-1, 0, 0], ball: 1 };
    function fit() {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio, w < 768 ? 1.5 : 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      if (w < 768) {
        camera.fov = 26;
        view = { pos: [-23, 9, 13], look: [-1.5, 0.3, 0], ball: 1.5 };
        camera.clearViewOffset();
      } else {
        /* La pista queda a la derecha del título */
        camera.fov = 30;
        view = { pos: [-23, 9, -7], look: [-1, 0, 0], ball: 1 };
        camera.setViewOffset(w, h, -w * 0.27, h * 0.13, w, h);
      }
      camera.updateProjectionMatrix();
    }

    let clock = 0.35, last = 0, raf = 0, visible = true;
    const tick = now => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(Math.max(0, now - last) / 1000, 0.05);
      age += dt;
      if (age > PAINT - 0.5) clock += dt;
      last = now;
      draw(clock);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };

    stage.append(renderer.domElement);
    fit();
    draw(clock);
    stage.classList.add('is-live');
    new ResizeObserver(() => { fit(); draw(clock); }).observe(stage);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(stage);
    document.addEventListener('visibilitychange', run);
    calm.addEventListener('change', run);
    renderer.domElement.addEventListener('webglcontextlost', () => { cancelAnimationFrame(raf); stage.classList.remove('is-live'); });
    run();
  }
})();
