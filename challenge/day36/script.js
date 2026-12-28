/* Estepona Language School: ES/EN toggle, mobile menu, motion, woven hero edge */
(function () {
  'use strict';

  /* ---------- Dictionary ---------- */
  var T = {
    es: {
      metaTitle: 'Clases de inglés y español en Estepona | Estepona Language School',
      metaDesc: 'Escuela de idiomas en el centro de Estepona: inglés para niños, adolescentes y adultos, y español para extranjeros. Centro examinador registrado de Trinity College London.',
      status: 'Página en español',
      skip: 'Saltar al contenido',
      navLabel: 'Secciones',
      navEnglish: 'Inglés',
      navSpanish: 'Español',
      navExams: 'Exámenes',
      navStart: 'Empieza en enero',
      navSchool: 'La escuela',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      navFaq: 'Preguntas',
      navContact: 'Contacto',
      toggleLabel: 'Idioma de la página',
      line1: 'Dos idiomas.',
      line2: 'Una escuela.',
      doorEnTitle: 'Aprende inglés',
      doorEnText: 'Niños, adolescentes y adultos',
      doorEsTitle: 'Learn Spanish',
      doorEsText: 'For people new to Estepona',
      enTitle: 'Inglés para tod@s',
      enIntro: 'El inglés de un niño de primaria no es el de quien tiene una reunión el lunes. Por eso cada grupo tiene su manera de aprender.',
      kidsT: 'Niños',
      kidsP: 'Aprenden con juegos y canciones, que es como mejor se les queda.',
      teensT: 'Adolescentes',
      teensP: 'Apoyo escolar para quien necesita que el inglés del instituto se lo expliquen de otra manera.',
      adultsT: 'Adultos y profesionales',
      adultsP: 'Para quien necesita el inglés en el trabajo o tiene un objetivo profesional concreto.',
      convT: 'Conversación',
      convP: 'Para quien estudió inglés durante años y lo que le falta es hablarlo.',
      enAlso: 'También damos cursos para trabajadores y cursos a medida, con clases individuales o en grupo.',
      enCta: 'Pregunta por las clases de inglés',
      esTitle: 'Español bajo el sol',
      esIntro: '¿Acabas de mudarte a Estepona? Aquí aprendes el español que vas a usar al salir por la puerta.',
      esAT: 'Hablas desde la primera semana',
      esAP: 'La gramática está, pero al servicio de la conversación. Empiezas a hablar desde el principio, con errores y todo.',
      esBT: 'Cultura y costumbres incluidas',
      esBP: 'Historia, tradiciones y maneras de hacer las cosas. Entender el idioma es también entender a tus vecinos.',
      esCT: 'Intercambios con gente de aquí',
      esCP: 'En la misma escuela hay quien aprende inglés y quien aprende español. En los intercambios os ayudáis mutuamente.',
      esCta: 'Pregunta por las clases de español',
      phrT: 'Tres frases para estrenar esta semana',
      phr1: 'En la cafetería',
      phr2: 'Al llegar a la cola del mercado',
      phr3: 'Al conocer a tus vecinos',
      exTitle: 'Exámenes oficiales',
      exIntro: 'Tu título, sin salir de Estepona.',
      exBadge: 'Centro examinador registrado',
      exPrep: 'También te preparamos para',
      exColExam: 'Examen',
      exColWhat: 'Qué certifica',
      exKet: 'Cambridge, inglés nivel A2',
      exPet: 'Cambridge, inglés nivel B1',
      exFce: 'Cambridge, inglés nivel B2',
      exDele: 'Diploma oficial de español como lengua extranjera',
      stTitle: 'Empieza en enero',
      stIntro: 'Del propósito de Año Nuevo a la primera clase hay tres pasos.',
      st1T: 'Escríbenos por WhatsApp',
      st1P: 'Dinos qué idioma quieres aprender y para quién son las clases.',
      st2T: 'Vemos tu nivel',
      st2P: 'Una prueba de nivel y una conversación, sin compromiso.',
      st3T: 'Encuentra tu clase',
      st3P: 'En grupo o individual, según tu objetivo.',
      stCta: 'Pide tu prueba de nivel',
      scTitle: 'Una escuela donde se habla',
      scP1: 'El ambiente es agradable y distendido, porque nadie se suelta a hablar otro idioma con miedo a equivocarse.',
      scP2: 'Nuestros profesores enseñan el idioma y la cultura que lo acompaña: cómo se saluda, de qué se ríe la gente, qué se dice y qué no.',
      scP3: 'Y estamos en el centro de Estepona, así que lo que aprendes en clase lo puedes practicar en la calle nada más salir.',
      fqTitle: 'Preguntas frecuentes',
      q1: '¿Desde qué edad?',
      a1: 'Damos clase a niños, adolescentes y adultos. Dinos por WhatsApp la edad del alumno y te confirmamos qué opción le encaja.',
      q2: '¿Clases individuales o en grupo?',
      a2: 'Las dos cosas. También preparamos cursos a medida. Lo decidimos contigo después de la prueba de nivel, según tu objetivo.',
      q3: '¿Preparáis exámenes oficiales?',
      a3: 'Sí. Somos centro examinador registrado de Trinity College London y preparamos el ISE. También preparamos KET, PET y FCE de Cambridge, y el DELE de español.',
      q4: '¿Puedo empezar español desde cero?',
      a4: 'Sí. Cuéntanos que empiezas de cero y te orientamos sobre las clases. No hace falta que nos escribas en español.',
      q5: '¿Dónde estáis?',
      a5: 'En la calle Cuartel 1, en el centro de Estepona. La entrada principal está en la calle Blasco Ibáñez.',
      coTitle: 'Ven a vernos o escríbenos',
      coPhone: 'Teléfono',
      coMail: 'Correo',
      coEntrance: 'La entrada principal está en la calle Blasco Ibáñez.',
      coMap: 'Abrir en Google Maps',
      barLabel: 'Contacto rápido',
      barCall: 'Llamar',
      credits: 'Fotos de personas: Unsplash. Calle Aurora, recortada:',
      heroLead: 'Inglés para ti y para tus hijos, y español para quien acaba de llegar. En pleno centro de Estepona.',
      crCam: 'Preparación de KET, PET y FCE',
      crDele: 'Preparación del diploma de español',
      altHero: 'Cuatro estudiantes conversan y sonríen alrededor de una mesa con libros abiertos',
      altKids: 'Una niña dibuja en clase delante de una estantería con libros de inglés',
      altTeens: 'Una adolescente estudia con un cuaderno y un libro abierto',
      altWork: 'Cuatro adultos trabajan juntos alrededor de una mesa',
      altTalk: 'Una mujer escucha con atención durante una conversación',
      altCafe: 'Dos mujeres charlan al sol en la terraza de una cafetería',
      altExam: 'Una estudiante escribe en un libro de ejercicios junto a una ventana',
      altAurora: 'Calle Aurora, en Estepona, con balcones y fachadas blancas cubiertas de flores',
      capAurora: 'Calle Aurora, en el casco antiguo de Estepona',
      navJournal: 'Cuaderno',
      jrTitle: 'El cuaderno de la escuela',
      jrIntro: 'Ideas cortas y útiles para aprender inglés y español, dentro y fuera de clase.',
      jrAll: 'Ver todos los artículos',
      jrMore: 'Sigue leyendo',
      jrCrumb: 'Volver al cuaderno',
      jr1T: 'Tu primera semana en español',
      jr1X: 'Lo que vas a oír, y lo que puedes contestar, en la cafetería, en el mercado y en el portal de casa.',
      jr1Alt: 'Calle del centro de Estepona llena de macetas azules y flores',
      jr1Cta: 'Pregunta por las clases de español',
      jr2T: '¿Qué nivel de inglés tengo?',
      jr2X: 'Del A1 al C2, explicado con cosas que puedes hacer y no con siglas.',
      jr2Alt: 'Tres estudiantes hablan alrededor de una mesa con un libro abierto',
      jr2Cta: 'Pide tu prueba de nivel',
      jr3T: 'Inglés en casa con niños',
      jr3X: 'Cinco ideas sencillas que funcionan aunque tú no hables inglés.',
      jr3Alt: 'Una profesora cuenta con los dedos delante de un niño en clase',
      jr3Cta: 'Pregunta por las clases de inglés',
      footPlace: 'En pleno centro de Estepona.',
      footLearn: 'Aprende',
      footSchool: 'Conócenos',
      footRights: 'Todos los derechos reservados.',
      creditsShort: 'Fotos de personas: Unsplash'
    },
    en: {
      metaTitle: 'Spanish and English classes in Estepona | Estepona Language School',
      metaDesc: 'Language school in the centre of Estepona: Spanish for foreign residents, and English for children, teenagers and adults. Trinity College London registered exam centre.',
      status: 'Page in English',
      skip: 'Skip to content',
      navLabel: 'Sections',
      navEnglish: 'English',
      navSpanish: 'Spanish',
      navExams: 'Exams',
      navStart: 'Start in January',
      navSchool: 'The school',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      navFaq: 'Questions',
      navContact: 'Contact',
      toggleLabel: 'Page language',
      line1: 'Two languages.',
      line2: 'One school.',
      doorEnTitle: 'Learn English',
      doorEnText: 'Children, teens and adults',
      doorEsTitle: 'Learn Spanish',
      doorEsText: 'For people new to Estepona',
      enTitle: 'English for everyone',
      enIntro: 'The English a seven-year-old needs isn’t the English you need for Monday’s meeting. So each group learns in its own way.',
      kidsT: 'Children',
      kidsP: 'They learn through games and songs, which is how it sticks best.',
      teensT: 'Teenagers',
      teensP: 'Support for anyone who needs their secondary-school English explained a different way.',
      adultsT: 'Adults and professionals',
      adultsP: 'For anyone who needs English at work or has a specific professional goal.',
      convT: 'Conversation',
      convP: 'For anyone who studied English for years and just needs to start speaking it.',
      enAlso: 'We also run courses for company staff and tailor-made courses, with one-to-one or group classes.',
      enCta: 'Ask about English classes',
      esTitle: 'Spanish under the sun',
      esIntro: 'Just moved to Estepona? Learn the Spanish you’ll use as soon as you step out of the door.',
      esAT: 'You speak from week one',
      esAP: 'There is grammar, but it’s there to serve the conversation. You start talking from the beginning, mistakes and all.',
      esBT: 'Culture and customs included',
      esBP: 'History, traditions and how things are done here. Understanding the language also means understanding your neighbours.',
      esCT: 'Language exchanges with locals',
      esCP: 'Some people come to this school to learn English, others to learn Spanish. In the intercambios, you help each other.',
      esCta: 'Ask about Spanish classes',
      phrT: 'Three phrases to try out this week',
      phr1: 'At the café: “A coffee with milk, please.”',
      phr2: 'Joining the queue at the market: “Who’s last in line?”',
      phr3: 'Meeting your neighbours: “I’ve just moved here.”',
      exTitle: 'Official exams',
      exIntro: 'Your certificate, without leaving Estepona.',
      exBadge: 'Registered exam centre',
      exPrep: 'We also prepare you for',
      exColExam: 'Exam',
      exColWhat: 'What it certifies',
      exKet: 'Cambridge, English at A2 level',
      exPet: 'Cambridge, English at B1 level',
      exFce: 'Cambridge, English at B2 level',
      exDele: 'Official diploma in Spanish as a foreign language',
      stTitle: 'Start in January',
      stIntro: 'It takes three steps to get from New Year’s resolution to first class.',
      st1T: 'Message us on WhatsApp',
      st1P: 'Tell us which language you want to learn and who the classes are for.',
      st2T: 'We check your level',
      st2P: 'A level test and a conversation, with no obligation.',
      st3T: 'Find your class',
      st3P: 'In a group or one-to-one, depending on your goal.',
      stCta: 'Ask for your level check',
      scTitle: 'A school where people talk',
      scP1: 'The atmosphere is friendly and relaxed, because nobody opens up in another language when they’re afraid of getting it wrong.',
      scP2: 'Our teachers teach the language and the culture that comes with it: how to greet people, what makes them laugh, what to say and what not to.',
      scP3: 'And we’re in the centre of Estepona, so you can practise what you learn in class the moment you step outside.',
      fqTitle: 'Common questions',
      q1: 'What age can you start?',
      a1: 'We teach children, teenagers and adults. Send us the student’s age on WhatsApp and we’ll confirm which option suits them.',
      q2: 'One-to-one or group classes?',
      a2: 'Both. We also put together tailor-made courses. We decide with you after the level test, depending on your goal.',
      q3: 'Do you prepare students for official exams?',
      a3: 'Yes. We’re a Trinity College London registered exam centre and prepare students for the ISE. We also prepare students for Cambridge KET, PET and FCE, and for the DELE in Spanish.',
      q4: 'Can I start Spanish from scratch?',
      a4: 'Yes. Tell us you’re a complete beginner and we’ll advise you on classes. You don’t need to write to us in Spanish.',
      q5: 'Where are you?',
      a5: 'At Calle Cuartel 1, in the centre of Estepona. The main entrance is on Calle Blasco Ibáñez.',
      coTitle: 'Drop in or message us',
      coPhone: 'Phone',
      coMail: 'Email',
      coEntrance: 'The main entrance is on Calle Blasco Ibáñez.',
      coMap: 'Open in Google Maps',
      barLabel: 'Quick contact',
      barCall: 'Call',
      credits: 'Photos of people: Unsplash. Calle Aurora, cropped:',
      heroLead: 'English for you and your children, and Spanish for people who have just arrived. Right in the centre of Estepona.',
      crCam: 'Preparation for KET, PET and FCE',
      crDele: 'Preparation for the Spanish diploma',
      altHero: 'Four students talking and smiling around a table with open books',
      altKids: 'A girl drawing in class in front of a shelf of English course books',
      altTeens: 'A teenager studying with a notebook and an open book',
      altWork: 'Four adults working together around a table',
      altTalk: 'A woman listening closely during a conversation',
      altCafe: 'Two women chatting in the sun outside a café',
      altExam: 'A student writing in a workbook beside a window',
      altAurora: 'Calle Aurora in Estepona, its balconies and white walls covered in flowers',
      capAurora: 'Calle Aurora, in Estepona’s old town',
      navJournal: 'Journal',
      jrTitle: 'The school journal',
      jrIntro: 'Short, useful ideas for learning English and Spanish, in class and out of it.',
      jrAll: 'See all articles',
      jrMore: 'Keep reading',
      jrCrumb: 'Back to the journal',
      jr1T: 'Your first week in Spanish',
      jr1X: 'What you’ll hear, and what you can say back, at the café, at the market and by your own front door.',
      jr1Alt: 'Street in the centre of Estepona full of blue flowerpots and blooms',
      jr1Cta: 'Ask about Spanish classes',
      jr2T: 'What’s my English level?',
      jr2X: 'From A1 to C2, explained through things you can do rather than initials.',
      jr2Alt: 'Three students talking around a table with an open book',
      jr2Cta: 'Ask for your level check',
      jr3T: 'English at home with children',
      jr3X: 'Five simple ideas that work even if you don’t speak English.',
      jr3Alt: 'A teacher counting on her fingers in front of a boy in class',
      jr3Cta: 'Ask about English classes',
      footPlace: 'Right in the centre of Estepona.',
      footLearn: 'Learn',
      footSchool: 'About us',
      footRights: 'All rights reserved.',
      creditsShort: 'Photos of people: Unsplash'
    }
  };

  /* WhatsApp openers. The two hero doors keep the fixed message set in the HTML. */
  var WA = {
    es: {
      english: 'Hola, quiero información sobre clases de inglés',
      spanish: 'Hola, quiero información sobre clases de español para extranjeros',
      level: 'Hola, quiero hacer una prueba de nivel'
    },
    en: {
      english: 'Hi, I\'d like information about English classes',
      spanish: 'Hi, I\'d like information about Spanish classes',
      level: 'Hi, I\'d like to do a level check'
    }
  };
  var WA_BASE = 'https://wa.me/34627872678?text=';

  /* Copyright year moves on by itself */
  var year = document.getElementById('year');
  year.textContent = Math.max(new Date().getFullYear(), +year.textContent);

  /* ---------- Toggle ---------- */
  var root = document.documentElement;
  var hero = document.getElementById('hero');
  var swap = document.getElementById('swap');
  var status = document.getElementById('lang-status');
  var lenis = null; // smooth wheel scrolling, desktop only

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function page(what, lang) { return document.body.getAttribute('data-' + what + '-' + lang); }

  function render(lang) {
    var t = T[lang];
    root.lang = lang;
    // journal pages carry their own title and description on <body>
    document.title = page('title', lang) ? page('title', lang) + ' | Estepona Language School' : t.metaTitle;
    document.querySelector('meta[name="description"]').content = page('desc', lang) || t.metaDesc;
    each('[data-i18n]', function (el) { el.textContent = t[el.getAttribute('data-i18n')]; });
    each('[data-i18n-attr]', function (el) {
      var p = el.getAttribute('data-i18n-attr').split(':');
      el.setAttribute(p[0], t[p[1]]);
    });
    each('[data-wa]', function (el) { el.href = WA_BASE + encodeURIComponent(WA[lang][el.getAttribute('data-wa')]); });
    each('[data-set-lang]', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang)); });
    if (!swap) return;
    swap.textContent = lang === 'es' ? 'Read this in English' : 'Leer en español';
    swap.lang = lang === 'es' ? 'en' : 'es';
  }

  /* The two languages run to different lengths, so hold the reader's place. */
  function anchor() {
    var found = null;
    each('main [data-i18n], [data-lang-block] > *', function (el) {
      var r = el.getBoundingClientRect();
      if (!found && r.height > 1 && r.top >= 64) found = el; // first text below the header
    });
    return found;
  }

  /* Articles hold both languages side by side: find the same paragraph in the other one. */
  function twin(el) {
    var block = el.parentNode;
    if (!block.hasAttribute('data-lang-block')) return el;
    var i = Array.prototype.indexOf.call(block.children, el);
    var other = block.parentNode.querySelector('[data-lang-block][lang="' + root.lang + '"]');
    return other.children[i] || el;
  }

  function setLang(lang, held) {
    if (lang === root.lang) return;
    var a = held || (window.scrollY > 8 ? anchor() : null);
    var before = a && a.getBoundingClientRect().top;
    render(lang);
    if (a) a = twin(a);
    if (a) jump(window.scrollY + a.getBoundingClientRect().top - before);
    status.textContent = T[lang].status;
    try { localStorage.setItem('els-lang', lang); } catch (e) { /* storage blocked: toggle still works */ }
  }

  each('[data-set-lang]', function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); });
  });
  if (swap) swap.addEventListener('click', function () { setLang(root.lang === 'es' ? 'en' : 'es', swap); });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  menuBtn.hidden = false;

  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    if (lenis) lenis[open ? 'stop' : 'start']();
    menuBtn.setAttribute('aria-expanded', String(open));
    var key = open ? 'menuClose' : 'menuOpen';
    menuBtn.setAttribute('data-i18n-attr', 'aria-label:' + key); // the toggle keeps it translated
    menuBtn.setAttribute('aria-label', T[root.lang][key]);
    each('main, .foot, .bar', function (el) { el.inert = open; }); // keep focus out of the page behind
  }
  function menuIsOpen() { return root.classList.contains('menu-open'); }

  menuBtn.addEventListener('click', function () { setMenu(!menuIsOpen()); });
  each('.nav a, .brand', function (a) {
    a.addEventListener('click', function () { if (menuIsOpen()) setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuIsOpen()) { setMenu(false); menuBtn.focus(); }
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', function (e) {
    if (e.matches && menuIsOpen()) setMenu(false);
  });

  /* Opening language: ?lang=en in the link, then the visitor's last choice, then Spanish. */
  var first = new URLSearchParams(location.search).get('lang');
  if (!T.hasOwnProperty(first)) { try { first = localStorage.getItem('els-lang'); } catch (e) { first = null; } }
  if (first === 'en') render('en');

  /* ---------- Scrolling ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var LENIS_URL = 'https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.mjs';

  function jump(y) {
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo({ top: y, behavior: 'instant' });
  }

  // Eased wheel scrolling for mouse users. Touch keeps the phone's own scrolling, which is already smooth.
  if (!reduce.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    import(LENIS_URL).then(function (m) {
      lenis = new m.default({ autoRaf: true, lerp: .11 });
      root.classList.add('lenis-on');
      reduce.addEventListener('change', function () { if (reduce.matches && lenis) { lenis.destroy(); lenis = null; root.classList.remove('lenis-on'); } });
    }).catch(function () { /* CDN unreachable: native scrolling */ });
  }

  // In-page links: ease to the section, then move focus there as the browser would.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var id = a.getAttribute('href').slice(1), t = id && document.getElementById(id);
    if (!t) return;
    e.preventDefault();
    // some embedded previews forbid changing the address; the link must still work there
    try { history.pushState(null, '', '#' + id); } catch (err) { /* address stays as it was */ }
    var arrive = function () { if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); };
    if (!lenis) {
      if (id === 'main') window.scrollTo(0, 0); else t.scrollIntoView();
      arrive();
      return;
    }
    lenis.scrollTo(id === 'main' ? 0 : t, { // allows for the sticky header by itself
      duration: 1.3, force: true,
      easing: function (x) { return 1 - Math.pow(1 - x, 4); },
      onComplete: arrive
    });
  });

  /* ---------- Header: hairline once the page moves, and a mark on the current section ---------- */
  var top = document.querySelector('.top');
  function edge() { top.classList.toggle('is-moved', window.scrollY > 8); }
  window.addEventListener('scroll', edge, { passive: true });
  edge();

  if (window.IntersectionObserver) {
    var here = new IntersectionObserver(function (list) {
      list.forEach(function (x) {
        var link = document.querySelector('.nav a[href="#' + x.target.id + '"]');
        if (!link) return;
        if (x.isIntersecting) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -54% 0px' });
    each('main section[id]', function (s) { here.observe(s); });
  }

  /* ---------- Entrances ----------
     Only what is still below the screen gets hidden, and only once this script runs,
     so nothing can stay invisible if the script fails. Buttons are never animated. */
  var ENTER = {
    'r-veil': '.frame',
    'r-title': 'main section:not(.hero) h2',
    'r-draw': '.weave, .weave-foot',
    'r-rise': '.head p, .spanish-copy .lead, .spanish dl > div, .phrases li, .exams .lead, .badge, .exams tbody tr, .steps li, .school-copy p, .school figcaption, .courses h3, .courses p, .posts h2, .posts h3, .posts p, .faq details, .contact address, .ways > div, .foot-grid > *'
  };
  if (!reduce.matches && window.IntersectionObserver) {
    var enter = new IntersectionObserver(function (list) {
      list.forEach(function (x) {
        if (!x.isIntersecting && x.boundingClientRect.top > 0) return;
        x.target.classList.add('r-in');
        enter.unobserve(x.target);
      });
    }, { rootMargin: '0px 0px -9% 0px' });
    Object.keys(ENTER).forEach(function (kind) {
      each(ENTER[kind], function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * .92) return;
        var row = el.parentNode.matches('.courses li, .posts li, .posts a') ? el.closest('li') : el;
        var i = Array.prototype.indexOf.call(row.parentNode.children, row);
        el.style.setProperty('--i', Math.min(Math.max(i, 0), 5) % (row.closest('.courses') ? 2 : 6));
        el.classList.add(kind);
        enter.observe(el);
      });
    });
  }

  /* ---------- Hero (Three.js): the two strands drift slowly along the edge of the photo ----------
     Same curve as the static SVG in index.html, so the page looks right before, or without, WebGL. */
  var THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 900px)');
  var saveData = navigator.connection && navigator.connection.saveData;
  var started = false;

  var FRAG = [
    'precision highp float;',
    'uniform sampler2D map; uniform vec2 size; uniform float imgRatio; uniform float t; uniform vec2 focus; uniform float shift;',
    'uniform vec3 sun; uniform vec3 sky;',
    'varying vec2 vUv;',
    'const float TAU = 6.2831853;',
    'float edge(float v) { return .13 + .05 * sin(TAU * .9 * v + .35 * sin(t * .23)); }',
    'float sway(float v) { return .035 * sin(TAU * 1.5 * v + .6 + t * .32); }',
    // distance in pixels from a strand, corrected for its slope so the width stays even
    'float strand(float v, float x, float s) {',
    '  float h = .002;',
    '  float c = edge(v) + s * sway(v);',
    '  float d = (edge(v + h) + s * sway(v + h) - c) * size.x / (h * size.y);',
    '  return abs(x - c) * size.x / sqrt(1. + d * d);',
    '}',
    'void main() {',
    '  float v = 1. - vUv.y, x = vUv.x;',
    '  float r = size.x / size.y;',
    '  vec2 k = r > imgRatio ? vec2(1., imgRatio / r) : vec2(r / imgRatio, 1.);',
    '  vec2 o = vec2(focus.x, .5);',
    '  vec2 p = (vUv - o) / 1.075 + o;', // same 7.5% zoom as the static photo, which leaves room to drift
    '  vec2 uv = p * k + (1. - k) * vec2(focus.x, 1. - focus.y) + vec2(0., shift);',
    '  vec4 c = vec4(texture2D(map, uv).rgb, 1.);',
    '  c *= smoothstep(-1., 1., (x - edge(v)) * size.x);',
    '  float a = 1. - smoothstep(5.8, 7.2, strand(v, x, 1.));',
    '  float b = 1. - smoothstep(5.8, 7.2, strand(v, x, -1.));',
    '  float over = step(0., cos(TAU * 1.5 * v + .6 + t * .32));',
    '  c = mix(c, vec4(sun, 1.), a * (1. - over));',
    '  c = mix(c, vec4(sky, 1.), b);',
    '  c = mix(c, vec4(sun, 1.), a * over);',
    '  gl_FragColor = c;',
    '}'
  ].join('\n');

  function startHero(THREE) {
    var canvas = document.getElementById('hero-canvas');
    var img = document.getElementById('hero-img');
    var box = canvas.parentNode;
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false, powerPreference: 'low-power' }); }
    catch (e) { return; } // no WebGL: the static photo and strands stay
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // colours go straight through
    var tex = new THREE.Texture(img);
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    var u = {
      map: { value: tex }, size: { value: new THREE.Vector2(1, 1) }, imgRatio: { value: img.naturalWidth / img.naturalHeight },
      t: { value: 0 }, focus: { value: new THREE.Vector2(.57, .5) }, shift: { value: 0 },
      sun: { value: new THREE.Vector3(1, 183 / 255, 3 / 255) }, sky: { value: new THREE.Vector3(142 / 255, 202 / 255, 230 / 255) }
    };
    var scene = new THREE.Scene();
    var cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: u, fragmentShader: FRAG, transparent: true, premultipliedAlpha: true, depthTest: false,
      blending: THREE.NoBlending,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }'
    })));

    var raf = 0, last = 0, lastY = window.scrollY, visible = true;
    function size() {
      if (!box.clientWidth || !wide.matches) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(box.clientWidth, box.clientHeight, false);
      u.focus.value.x = window.innerWidth < 1100 ? .45 : .57; // keep faces clear of the strands
      u.size.value.set(box.clientWidth, box.clientHeight);
      renderer.render(scene, cam);
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (now - last < 30) return; // slow drift: 30 frames a second is plenty
      u.t.value += Math.min(now - last, 60) / 1000;
      last = now;
      // scrolling nudges the strands along and lets the photo lag slightly behind the page
      var y = window.scrollY;
      u.t.value += Math.min(Math.abs(y - lastY), 80) * .004;
      lastY = y;
      u.shift.value = Math.min(y / box.clientHeight, 1) * .032;
      renderer.render(scene, cam);
    }
    function play() {
      var on = visible && !document.hidden && !calm.matches && wide.matches;
      hero.classList.toggle('hero-live', wide.matches && !calm.matches);
      if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
    }
    size();
    new ResizeObserver(size).observe(box);
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; play(); }).observe(box);
    document.addEventListener('visibilitychange', play);
    calm.addEventListener('change', play);
    wide.addEventListener('change', function () { size(); play(); });
    play();
  }

  function loadHero() {
    var img = document.getElementById('hero-img');
    // Phones keep the static version. Browsers also block WebGL photos on pages opened straight from disk.
    if (!img || started || calm.matches || !wide.matches || saveData || !window.ResizeObserver || !window.IntersectionObserver) return;
    if (location.protocol === 'file:' && img.src.slice(0, 5) !== 'data:') return;
    started = true;
    Promise.all([import(THREE_URL), img.decode()])
      .then(function (r) { startHero(r[0]); })
      .catch(function () { /* CDN unreachable: the static hero is complete */ });
  }

  window.addEventListener('load', function () {
    setTimeout(loadHero, 1700); // after the entrance has finished
  });
  calm.addEventListener('change', loadHero);
  wide.addEventListener('change', loadHero);
})();
