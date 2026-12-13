/* Sart Obra — concepto día 24/100 · Wellyington
   Plain classic script (works from file:// too). Three.js is loaded from a CDN only for the hero;
   the rest of the page works even if it fails to load. */

const root = document.documentElement;
root.classList.remove('no-js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const easeOutBack = t => { const c1 = 1.25, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

(() => {
/* ---------------- i18n: ES (from the HTML) · EN · DE ---------------- */
const UI = {
  es: {
    title: document.title,
    desc: (document.querySelector('meta[name="description"]') || {}).content || '',
    phases: ['Replanteo', 'Cimentación', 'Estructura', 'Cubiertas', 'Carpintería', 'Piscina', 'Exteriores'],
    built: 'Llave en mano', hintScroll: 'Desliza para construir', hintTap: 'Toca para volver a construir',
    menuOpen: 'Abrir menú', menuClose: 'Cerrar menú',
    errName: 'Escribe tu nombre.', errMsg: 'Cuéntanos brevemente tu proyecto.',
    waHello: n => `Hola, Sart Obra. Soy ${n}.`, waType: 'Proyecto', waZone: 'Zona',
    toDark: 'Cambiar a modo oscuro', toLight: 'Cambiar a modo claro'
  },
  en: {
    title: 'Sart Obra · Family builders in Jávea (Xàbia) · Marina Alta',
    desc: 'Sart Obra, a family construction company in Jávea with over 60 years and three generations of craft. New builds, villas, full renovations, pools and turnkey projects across the Marina Alta.',
    phases: ['Setting out', 'Foundations', 'Structure', 'Roofs', 'Joinery', 'Pool', 'Landscaping'],
    built: 'Turnkey', hintScroll: 'Scroll to build', hintTap: 'Tap to build again',
    menuOpen: 'Open menu', menuClose: 'Close menu',
    errName: 'Please enter your name.', errMsg: 'Tell us briefly about your project.',
    waHello: n => `Hello Sart Obra, I'm ${n}.`, waType: 'Project', waZone: 'Area',
    toDark: 'Switch to dark mode', toLight: 'Switch to light mode'
  },
  de: {
    title: 'Sart Obra · Familienbauunternehmen in Jávea (Xàbia) · Marina Alta',
    desc: 'Sart Obra, Familienbauunternehmen in Jávea mit über 60 Jahren Erfahrung und drei Generationen Handwerk. Neubau, Villen, Komplettsanierungen, Pools und schlüsselfertige Projekte in der Marina Alta.',
    phases: ['Absteckung', 'Fundament', 'Rohbau', 'Dächer', 'Fenster & Türen', 'Pool', 'Außenanlagen'],
    built: 'Schlüsselfertig', hintScroll: 'Scrollen zum Bauen', hintTap: 'Tippen zum Neubauen',
    menuOpen: 'Menü öffnen', menuClose: 'Menü schließen',
    errName: 'Bitte geben Sie Ihren Namen ein.', errMsg: 'Beschreiben Sie kurz Ihr Projekt.',
    waHello: n => `Hallo Sart Obra, ich bin ${n}.`, waType: 'Projekt', waZone: 'Gebiet',
    toDark: 'Dunkelmodus aktivieren', toLight: 'Hellmodus aktivieren'
  }
};

const STR = {
  en: {
    skip: 'Skip to content', nServ: 'Services', nProj: 'Projects', nProc: 'Process', nZon: 'Areas', nCon: 'Contact',
    h1: 'We build<br><em>your vision</em>',
    lead: 'Over 60 years and three generations of craft building villas, homes and renovations across the Marina Alta, from Jávea.',
    heroBtn: 'Chat with us on ', heroLink: 'View projects', phase: 'Phase',
    srIll: 'Animated illustration of a Mediterranean villa being built piece by piece.',
    st1: 'years building', st2: 'generations of craft', st3: 'our land, our work',
    man: 'We are a <em>family business</em>. The craft has passed from grandparents to parents and from parents to children, and with it a way of working: stone, lime and Mediterranean light, and our word to every client.',
    e1: '01 — Services', t1: 'From plot to <em>keys</em>',
    i1: 'We handle the entire build or just the part you need, always with the same team and the same care.',
    s1t: 'New builds', s1p: 'Building from scratch on your plot: foundations, structure, walls and installations, coordinated by a single company.',
    s2t: 'Villas &amp; homes', s2p: 'Detached homes designed for the climate, light and landscape of the Mediterranean coast.',
    s3t: 'Full renovations', s3p: 'We completely transform existing homes, from the layout to the finishes.',
    s4t: 'Pools', s4p: 'Built-in pools integrated into the architecture and the terrain, including infinity pools.',
    x1: '<strong>Turnkey</strong> — a single point of contact from start to finish.',
    x2: '<strong>Maintenance</strong> — we look after what we build after handover.',
    e2: '02 — Projects', t2: 'Finished <em>work</em>',
    cat1: 'Detached home', cat2: 'Hospitality', cat3: 'Exterior renovation',
    e3: '03 — Process', t3: 'Four steps, <em>one team</em>',
    p1t: 'We listen', p1p: 'We get to know your plot, the way you live and what you imagine. Everything starts with a good conversation.',
    p2t: 'We plan', p2p: 'We turn the idea into a clear plan: building solutions, materials and project scheduling.',
    p3t: 'We build', p3p: 'We build with skill and keep you informed at every stage, from foundations to finishes.',
    p4t: 'We hand over <em>turnkey</em>', p4p: 'You receive your finished home, ready to live in. And we stay close for maintenance.',
    e4: '04 — Where we work', t4: 'All of the <em>Marina Alta</em>',
    i4: 'From our base in Xàbia we work across the whole district, in the province of Alicante.',
    home: '· Xàbia · head office',
    e5: '06 — Contact', t5: 'Let’s talk about <em>your home</em>',
    dt1: 'Phone · WhatsApp', dt3: 'Office', dir: 'Get directions', cbtn: 'Message us on WhatsApp',
    ft: 'Tell us about your project', lname: 'Name', ltype: 'Project type', lzone: 'Area', lmsg: 'Message',
    o0: 'Choose an option', o1: 'New build', o2: 'Villa or house', o3: 'Full renovation', o4: 'Pool', o5: 'Turnkey', o6: 'Maintenance', o7: 'Other',
    oz0: 'Choose an area', oz1: 'Other',
    send: 'Send via WhatsApp', note: 'Sending opens WhatsApp with your message already written. Just tap send.',
    fmeta: 'Building in Jávea and the Marina Alta for more than 60 years.',
    rights: 'All rights reserved.',
    e6: '05 — FAQ', t6: 'What you <em>ask us</em>',
    i6: 'The most common questions before starting a build. If yours isn’t here, get in touch.',
    fq1: 'Which areas do you work in?', fa1: 'We work across the whole Marina Alta from our base in Xàbia: Jávea, Dénia, Moraira, Benissa, Calpe, Altea, Teulada, Benitachell, Ondara and Gata de Gorgos.',
    fq2: 'What kind of work do you do?', fa2: 'New builds, villas and houses, full renovations and pools. We also work turnkey and offer maintenance after handover.',
    fq3: 'What does building “turnkey” mean?', fa3: 'It means we take care of the build from start to finish with a single point of contact, and hand over your home finished and ready to live in.',
    fq4: 'Do you build pools for existing homes?', fa4: 'Yes. We build pools both in new builds and in exterior renovations; our Piscina Infinity is one example.',
    fq5: 'Are you still around after the build is finished?', fa5: 'Yes. Maintenance is one of our services: we look after what we build after handover too.',
    fq6: 'How much experience do you have?', fa6: 'More than 60 years. We are a family business and the craft has passed through three generations.',
    fq7: 'How much does a build cost and how long does it take?', fa7: 'It depends on each project: the plot, the type of work and the finishes. Tell us what you have in mind and we’ll guide you.',
    fq8: 'How can I get in touch?', fa8: 'By WhatsApp or phone on <a href="tel:+34655678499">655 67 84 99</a>, by email at <a href="mailto:sartobra@sartobra.com">sartobra@sartobra.com</a> or at our office at Calle Molí de Safranera 11, 1º 1ª, Xàbia. You can also use the <a href="#contacto">contact form</a>.',
    aBrand: 'Sart Obra, home', aNav: 'Main', aStats: 'Sart Obra in numbers', aMan: 'About us', aExtra: 'Also',
    ph: 'Plot, timing, what you have in mind…',
    a1: 'Mediterranean villa built by Sart Obra', a2: 'Sart Obra build in the Marina Alta', a3: 'Villa Residencial by Sart Obra',
    a4: 'Divino Boutique Hotel, built by Sart Obra', a5: 'Piscina Infinity by Sart Obra',
    pa1: 'Villa Residencial, a Sart Obra project', pa2: 'Divino Boutique Hotel, a Sart Obra project',
    pa3: 'Piscina Infinity, a Sart Obra project', pa4: 'Villa Mediterránea, a Sart Obra project'
  },
  de: {
    skip: 'Zum Inhalt springen', nServ: 'Leistungen', nProj: 'Projekte', nProc: 'Ablauf', nZon: 'Gebiete', nCon: 'Kontakt',
    h1: 'Wir bauen<br><em>Ihre Vision</em>',
    lead: 'Seit über 60 Jahren und in drei Generationen bauen wir Villen, Häuser und Renovierungen in der Marina Alta – von Jávea aus.',
    heroBtn: 'Schreiben Sie uns per ', heroLink: 'Projekte ansehen', phase: 'Phase',
    srIll: 'Animierte Illustration einer mediterranen Villa, die Stück für Stück entsteht.',
    st1: 'Jahre Bauerfahrung', st2: 'Generationen Handwerk', st3: 'unsere Heimat, unser Werk',
    man: 'Wir sind ein <em>Familienunternehmen</em>. Das Handwerk ging von den Großeltern an die Eltern und von den Eltern an die Kinder – und mit ihm eine Arbeitsweise: Stein, Kalk und mediterranes Licht, und das Wort, das wir jedem Kunden geben.',
    e1: '01 — Leistungen', t1: 'Vom Grundstück zum <em>Schlüssel</em>',
    i1: 'Wir übernehmen das gesamte Bauvorhaben oder nur den Teil, den Sie brauchen – immer mit demselben Team und derselben Sorgfalt.',
    s1t: 'Neubau', s1p: 'Bauen von Grund auf auf Ihrem Grundstück: Fundament, Rohbau, Außenhülle und Installationen, koordiniert von einem einzigen Unternehmen.',
    s2t: 'Villen &amp; Häuser', s2p: 'Einfamilienhäuser, entworfen für das Klima, das Licht und die Landschaft der Mittelmeerküste.',
    s3t: 'Komplettsanierungen', s3p: 'Wir verwandeln bestehende Häuser komplett – vom Grundriss bis zu den Oberflächen.',
    s4t: 'Pools', s4p: 'Gemauerte Pools, integriert in Architektur und Gelände – auch Infinity-Pools.',
    x1: '<strong>Schlüsselfertig</strong> — ein einziger Ansprechpartner von Anfang bis Ende.',
    x2: '<strong>Wartung</strong> — wir kümmern uns auch nach der Übergabe um das Gebaute.',
    e2: '02 — Projekte', t2: 'Fertige <em>Projekte</em>',
    cat1: 'Einfamilienhaus', cat2: 'Hotellerie', cat3: 'Außensanierung',
    e3: '03 — Ablauf', t3: 'Vier Schritte, <em>ein Team</em>',
    p1t: 'Wir hören zu', p1p: 'Wir lernen Ihr Grundstück, Ihre Lebensweise und Ihre Vorstellungen kennen. Alles beginnt mit einem guten Gespräch.',
    p2t: 'Wir planen', p2p: 'Wir machen aus der Idee einen klaren Plan: bauliche Lösungen, Materialien und Bauzeitenplanung.',
    p3t: 'Wir bauen', p3p: 'Wir bauen mit Handwerkskunst und halten Sie in jeder Phase auf dem Laufenden – vom Fundament bis zum Feinschliff.',
    p4t: 'Wir übergeben <em>schlüsselfertig</em>', p4p: 'Sie erhalten Ihr fertiges, bezugsbereites Zuhause. Und wir bleiben für die Wartung in Ihrer Nähe.',
    e4: '04 — Einsatzgebiete', t4: 'Die ganze <em>Marina Alta</em>',
    i4: 'Von unserem Sitz in Xàbia aus arbeiten wir in der gesamten Region, in der Provinz Alicante.',
    home: '· Xàbia · Firmensitz',
    e5: '06 — Kontakt', t5: 'Sprechen wir über <em>Ihr Zuhause</em>',
    dt1: 'Telefon · WhatsApp', dt3: 'Büro', dir: 'Route planen', cbtn: 'Schreiben Sie uns auf WhatsApp',
    ft: 'Erzählen Sie uns von Ihrem Projekt', lname: 'Name', ltype: 'Art des Projekts', lzone: 'Gebiet', lmsg: 'Nachricht',
    o0: 'Bitte wählen', o1: 'Neubau', o2: 'Villa oder Haus', o3: 'Komplettsanierung', o4: 'Pool', o5: 'Schlüsselfertig', o6: 'Wartung', o7: 'Sonstiges',
    oz0: 'Gebiet wählen', oz1: 'Andere',
    send: 'Per WhatsApp senden', note: 'Beim Absenden öffnet sich WhatsApp mit Ihrer fertigen Nachricht. Sie müssen nur noch auf Senden tippen.',
    fmeta: 'Bauen in Jávea und der Marina Alta seit mehr als 60 Jahren.',
    rights: 'Alle Rechte vorbehalten.',
    e6: '05 — FAQ', t6: 'Was Sie uns <em>fragen</em>',
    i6: 'Die häufigsten Fragen vor Baubeginn. Wenn Ihre nicht dabei ist, schreiben Sie uns.',
    fq1: 'In welchen Gebieten arbeiten Sie?', fa1: 'Wir arbeiten in der gesamten Marina Alta, von unserem Sitz in Xàbia aus: Jávea, Dénia, Moraira, Benissa, Calpe, Altea, Teulada, Benitachell, Ondara und Gata de Gorgos.',
    fq2: 'Welche Arbeiten führen Sie aus?', fa2: 'Neubauten, Villen und Häuser, Komplettsanierungen und Pools. Außerdem bauen wir schlüsselfertig und bieten Wartung nach der Übergabe an.',
    fq3: 'Was bedeutet „schlüsselfertig“ bauen?', fa3: 'Dass wir das Bauvorhaben von Anfang bis Ende mit einem einzigen Ansprechpartner übernehmen und Ihnen das Haus fertig und bezugsbereit übergeben.',
    fq4: 'Bauen Sie auch Pools bei bestehenden Häusern?', fa4: 'Ja. Wir bauen Pools sowohl bei Neubauten als auch bei Außensanierungen; unsere Piscina Infinity ist ein Beispiel dafür.',
    fq5: 'Sind Sie auch nach Fertigstellung noch für uns da?', fa5: 'Ja. Wartung gehört zu unseren Leistungen: Wir kümmern uns auch nach der Übergabe um das Gebaute.',
    fq6: 'Wie viel Erfahrung haben Sie?', fa6: 'Mehr als 60 Jahre. Wir sind ein Familienunternehmen, und das Handwerk wurde über drei Generationen weitergegeben.',
    fq7: 'Was kostet ein Bauvorhaben und wie lange dauert es?', fa7: 'Das hängt vom jeweiligen Projekt ab: vom Grundstück, von der Art der Arbeiten und von den Oberflächen. Erzählen Sie uns, was Sie vorhaben, und wir beraten Sie.',
    fq8: 'Wie kann ich Sie kontaktieren?', fa8: 'Per WhatsApp oder Telefon unter <a href="tel:+34655678499">655 67 84 99</a>, per E-Mail an <a href="mailto:sartobra@sartobra.com">sartobra@sartobra.com</a> oder in unserem Büro in der Calle Molí de Safranera 11, 1º 1ª, Xàbia. Sie können auch das <a href="#contacto">Kontaktformular</a> nutzen.',
    aBrand: 'Sart Obra, Startseite', aNav: 'Hauptmenü', aStats: 'Sart Obra in Zahlen', aMan: 'Über uns', aExtra: 'Außerdem',
    ph: 'Grundstück, Zeitrahmen, Ihre Vorstellungen…',
    a1: 'Von Sart Obra gebaute mediterrane Villa', a2: 'Bauprojekt von Sart Obra in der Marina Alta', a3: 'Villa Residencial von Sart Obra',
    a4: 'Divino Boutique Hotel, gebaut von Sart Obra', a5: 'Piscina Infinity von Sart Obra',
    pa1: 'Villa Residencial, ein Projekt von Sart Obra', pa2: 'Divino Boutique Hotel, ein Projekt von Sart Obra',
    pa3: 'Piscina Infinity, ein Projekt von Sart Obra', pa4: 'Villa Mediterránea, ein Projekt von Sart Obra'
  }
};

const LANGS = ['es', 'en', 'de'];
let lang = 'es';
const ui = () => UI[lang];
const langListeners = [];
const onLang = fn => langListeners.push(fn);

(() => {
  // Spanish lives in the HTML: capture it once so switching back is lossless.
  STR.es = {};
  document.querySelectorAll('[data-i18n]').forEach(el => { STR.es[el.dataset.i18n] = el.innerHTML; });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const [attr, key] = el.dataset.i18nAttr.split(':');
    STR.es[key] = el.getAttribute(attr);
  });
  const metaDesc = document.querySelector('meta[name="description"]');
  const buttons = document.querySelectorAll('[data-lang]');

  function apply(next) {
    if (!LANGS.includes(next)) next = 'es';
    lang = next;
    const dict = STR[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = dict[el.dataset.i18n];
      if (v != null && el.innerHTML !== v) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const [attr, key] = el.dataset.i18nAttr.split(':');
      if (dict[key] != null) el.setAttribute(attr, dict[key]);
    });
    document.title = UI[lang].title;
    if (metaDesc) metaDesc.content = UI[lang].desc;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    langListeners.forEach(fn => fn(lang));
  }

  let saved = null;
  try { saved = localStorage.getItem('sartobra-lang'); } catch (e) {}
  const browser = (navigator.language || 'es').slice(0, 2).toLowerCase();
  const initial = LANGS.includes(saved) ? saved : (LANGS.includes(browser) ? browser : 'es');
  if (initial !== 'es') apply(initial);

  buttons.forEach(b => b.addEventListener('click', () => {
    apply(b.dataset.lang);
    try { localStorage.setItem('sartobra-lang', lang); } catch (e) {}
  }));
})();

/* ---------------- Light / dark mode ---------------- */
let mode = document.documentElement.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
const themeListeners = [];
const onTheme = fn => themeListeners.push(fn);
(() => {
  const btn = document.querySelector('[data-theme-toggle]');
  const meta = document.querySelector('meta[name="theme-color"]');
  const sync = () => {
    if (btn) {
      btn.setAttribute('aria-pressed', String(mode === 'dark'));
      btn.setAttribute('aria-label', mode === 'dark' ? ui().toLight : ui().toDark);
      btn.title = btn.getAttribute('aria-label');
    }
    if (meta) meta.content = mode === 'dark' ? '#1A1C16' : '#F3EEE4';
  };
  const set = next => {
    mode = next;
    document.documentElement.setAttribute('data-mode', mode);
    sync();
    themeListeners.forEach(fn => fn(mode));
  };
  sync();
  onLang(sync);
  if (btn) btn.addEventListener('click', () => {
    set(mode === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem('sartobra-theme', mode); } catch (e) {}
  });
  // Follow the system setting until the visitor picks a mode themselves.
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystem = e => {
    let saved = null;
    try { saved = localStorage.getItem('sartobra-theme'); } catch (err) {}
    if (!saved) set(e.matches ? 'dark' : 'light');
  };
  if (mq.addEventListener) mq.addEventListener('change', onSystem);
})();

/* ---------------- Footer year ---------------- */
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = String(new Date().getFullYear()); });

/* ---------------- Nav ---------------- */
(() => {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('menu');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? ui().menuClose : ui().menuOpen;
    menu.classList.toggle('is-open', open);
    nav.classList.toggle('is-scrolled', open || window.scrollY > 12);
  };
  onLang(() => { toggle.querySelector('.sr-only').textContent = toggle.getAttribute('aria-expanded') === 'true' ? ui().menuClose : ui().menuOpen; });
  toggle.querySelector('.sr-only').textContent = ui().menuOpen;
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
})();

/* ---------------- Reveals ---------------- */
(() => {
  const items = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      // small stagger for siblings revealed together
      const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 4) * 90}ms`;
      el.classList.add('is-in');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  items.forEach(el => io.observe(el));
})();

/* ---------------- Counters (that actually count) ---------------- */
(() => {
  const counters = document.querySelectorAll('[data-count]');
  if (reduceMotion || !('IntersectionObserver' in window)) return; // final values already in the HTML
  counters.forEach(el => { el.textContent = '0'; });
  const run = el => {
    const end = Number(el.dataset.count);
    const dur = end > 10 ? 1800 : 1100;
    const t0 = performance.now();
    const tick = now => {
      const t = clamp((now - t0) / dur);
      el.textContent = String(Math.round(easeOutCubic(t) * end));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  counters.forEach(el => io.observe(el));
})();

/* ---------------- Missing photos → tidy placeholder ---------------- */
document.querySelectorAll('figure img').forEach(img => {
  const mark = () => img.closest('figure').classList.add('is-missing');
  if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) mark();
  img.addEventListener('error', mark, { once: true });
});

/* ---------------- Form → WhatsApp ---------------- */
(() => {
  const form = document.querySelector('[data-form]');
  if (!form) return;
  const showError = (input, msg) => {
    const field = input.closest('.field');
    field.classList.toggle('has-error', !!msg);
    field.querySelector('.field__error').textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.elements.nombre;
    const msg = form.elements.mensaje;
    let ok = true;
    if (!name.value.trim()) { showError(name, ui().errName); ok = false; } else showError(name);
    if (!msg.value.trim()) { showError(msg, ui().errMsg); ok = false; } else showError(msg);
    if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }

    const lines = [ui().waHello(name.value.trim())];
    if (form.elements.tipo.value) lines.push(`${ui().waType}: ${form.elements.tipo.value}`);
    if (form.elements.zona.value) lines.push(`${ui().waZone}: ${form.elements.zona.value}`);
    lines.push('', msg.value.trim());
    const url = `https://wa.me/34655678499?text=${encodeURIComponent(lines.join('\n'))}`;
    const win = window.open(url, '_blank');
    if (win) win.opener = null; else window.location.href = url;
  });
})();

/* ---------------- Hero: wireframe villa ---------------- */
initHero();

async function initHero() {
  const hero = document.querySelector('[data-hero]');
  const stage = document.querySelector('[data-stage]');
  const canvas = document.querySelector('[data-canvas]');
  const phaseLabel = document.querySelector('[data-phase-label]');
  const phaseBar = document.querySelector('[data-phase-bar]');
  if (!hero || !canvas) return;

  let THREE;
  try {
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
  } catch (err) { stage.classList.add('no-webgl'); return; }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (err) { stage.classList.add('no-webgl'); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  const lookAt = new THREE.Vector3(0, 2.3, 0.3);
  const villa = new THREE.Group();
  scene.add(villa);

  const COL = { terra: 0xB5542D, olive: 0x5C6448, soft: 0xB3B49D, fill: 0xF3EEE4, water: 0xCBD5C6 };
  const pieces = [];

  /* helpers */
  function addPiece(phase, object, mats, { rise = 4.5, scaleFrom = 1, fills = [] } = {}) {
    const holder = new THREE.Group();
    holder.position.copy(object.position); // scale/drop each piece about its own origin
    object.position.set(0, 0, 0);
    holder.add(object);
    villa.add(holder);
    pieces.push({ phase, holder, mats, fills, rise, scaleFrom, home: holder.position.clone(), t: -1 });
    return holder;
  }
  function lineMat(color, opacity = 1) {
    const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0 });
    m.userData.base = opacity;
    m.userData.role = Object.keys(COL).find(k => COL[k] === color);
    return m;
  }
  function box(phase, [w, h, d], [x, y, z], { color = COL.terra, fill = true, opacity = 1, rise } = {}) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const group = new THREE.Group();
    const mat = lineMat(color, opacity);
    group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), mat));
    const fills = [];
    if (fill) {
      // Opaque limewash faces hide the lines behind: a clean hidden-line drawing.
      const fm = new THREE.MeshBasicMaterial({ color: COL.fill, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
      fm.userData.role = 'fill';
      const mesh = new THREE.Mesh(geo, fm);
      mesh.visible = false;
      group.add(mesh);
      fills.push(mesh);
    }
    group.position.set(x, y, z);
    return addPiece(phase, group, [mat], { rise, fills });
  }

  /* 0 · Replanteo: site grid + plot outline */
  {
    const pts = [];
    const W = 7.5, D = 6;
    for (let x = -W; x <= W + 0.001; x += 1) pts.push(x, 0, -D, x, 0, D);
    for (let z = -D; z <= D + 0.001; z += 1) pts.push(-W, 0, z, W, 0, z);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const m = lineMat(COL.soft, 0.55);
    addPiece(0, new THREE.LineSegments(g, m), [m], { rise: 0, scaleFrom: 0.6 });

    const outline = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-6.6, 0.01, -5), new THREE.Vector3(6.6, 0.01, -5),
      new THREE.Vector3(6.6, 0.01, 5.6), new THREE.Vector3(-6.6, 0.01, 5.6)
    ]);
    const om = lineMat(COL.terra, 0.9);
    addPiece(0, new THREE.LineLoop(outline, om), [om], { rise: 0, scaleFrom: 1.15 });
  }

  /* 1 · Cimentación: terrace plinth + steps */
  box(1, [12, 0.5, 9], [0, 0.25, 0], { color: COL.olive, rise: 2.5 });
  for (let i = 0; i < 3; i++) {
    const h = 0.5 - (i + 1) * 0.125;
    box(1, [1.6, h, 0.4], [-4.4, h / 2, 4.7 + i * 0.4], { color: COL.olive, rise: 2 });
  }

  /* 2 · Estructura: volumes */
  box(2, [7, 3, 5], [-1.8, 2.0, -1.6]);              // main ground-floor volume
  box(2, [3.2, 2.6, 3.6], [3.4, 1.8, -2.3]);         // side volume
  box(2, [5.6, 2.6, 4.4], [-0.6, 5.02, -1.0], { rise: 6 }); // cantilevered upper volume

  /* 3 · Cubiertas: flat roofs */
  box(3, [7.4, 0.22, 5.4], [-1.8, 3.61, -1.6], { rise: 5 });
  box(3, [3.6, 0.2, 4.0], [3.4, 3.2, -2.3], { rise: 5 });
  box(3, [6.0, 0.24, 4.8], [-0.6, 6.44, -1.0], { rise: 5 });
  box(3, [0.6, 0.9, 0.6], [-2.6, 7.01, -2.6], { rise: 4 }); // chimney

  /* 4 · Carpintería: openings */
  [-2.95, -1.6, -0.25].forEach(x => box(4, [1.25, 2.3, 0.06], [x, 1.75, 0.93], { fill: false, rise: 2 }));
  box(4, [4.2, 1.3, 0.06], [-0.6, 5.02, 1.23], { fill: false, rise: 2 });
  box(4, [1.1, 2.1, 0.06], [2.9, 1.55, -0.47], { fill: false, rise: 2 });
  box(4, [0.9, 0.9, 0.06], [4.3, 2.0, -0.47], { fill: false, rise: 2 });
  box(4, [0.06, 2.0, 0.8], [-5.33, 1.75, -1.6], { fill: false, rise: 2 });
  box(4, [0.06, 1.3, 2.4], [-3.43, 5.02, -1.0], { fill: false, rise: 2 });

  /* 5 · Piscina */
  box(5, [6, 0.08, 2.6], [1.6, 0.54, 2.9], { fill: false, rise: 2.5 });
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(5.8, 2.4),
    new THREE.MeshBasicMaterial({ color: COL.water, transparent: true, opacity: 0, depthWrite: false })
  );
  water.material.userData.base = 0.75;
  water.material.userData.role = 'water';
  water.rotation.x = -Math.PI / 2;
  water.position.set(1.6, 0.52, 2.9);
  addPiece(5, water, [water.material], { rise: 0, scaleFrom: 0.2 });

  const ripples = [];
  {
    const group = new THREE.Group();
    const m = lineMat(COL.olive, 0.5);
    for (let k = 0; k < 4; k++) {
      const n = 28, arr = new Float32Array(n * 3);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      const line = new THREE.Line(g, m);
      group.add(line);
      ripples.push({ arr, g, n, z0: -0.8 + k * 0.55, k });
    }
    group.position.set(1.6, 0.53, 2.9);
    addPiece(5, group, [m], { rise: 0, scaleFrom: 0.4 });
  }
  box(5, [0.6, 0.15, 1.6], [5.2, 0.58, 2.0], { color: COL.olive, rise: 2 });
  box(5, [0.6, 0.15, 1.6], [5.2, 0.58, 3.7], { color: COL.olive, rise: 2 });

  /* 6 · Exteriores: pergola + olive trees */
  [[-5.4, 1.4], [-5.4, 3.8], [-3.0, 1.4], [-3.0, 3.8]].forEach(([x, z]) =>
    box(6, [0.12, 2.6, 0.12], [x, 1.8, z], { color: COL.olive, fill: false, rise: 3 }));
  box(6, [0.12, 0.18, 2.8], [-5.4, 3.19, 2.6], { color: COL.olive, fill: false, rise: 3 });
  box(6, [0.12, 0.18, 2.8], [-3.0, 3.19, 2.6], { color: COL.olive, fill: false, rise: 3 });
  for (let i = 0; i < 6; i++) box(6, [2.8, 0.06, 0.1], [-4.2, 3.31, 1.35 + i * 0.5], { color: COL.terra, fill: false, rise: 2.5 });

  function oliveTree([x, y, z], trunkH, r) {
    const g = new THREE.Group();
    const tm = lineMat(COL.olive, 1);
    const trunk = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.1, trunkH * 0.5, 0.05), new THREE.Vector3(-0.05, trunkH, 0)
    ]);
    g.add(new THREE.Line(trunk, tm));
    const crown = new THREE.IcosahedronGeometry(r, 0);
    const cm = lineMat(COL.olive, 0.9);
    const c = new THREE.LineSegments(new THREE.EdgesGeometry(crown), cm);
    c.position.y = trunkH + r * 0.55;
    c.scale.set(1.2, 0.78, 1.1);
    g.add(c);
    g.position.set(x, y, z);
    addPiece(6, g, [tm, cm], { rise: 0, scaleFrom: 0.1 });
  }
  oliveTree([7.0, 0, -1.2], 1.3, 0.9);
  oliveTree([-7.0, 0, -3.2], 1.4, 1.05);

  /* stagger windows across the timeline */
  /* faint blueprint of the finished villa, so the hero is never empty */
  const ghostMat = new THREE.LineBasicMaterial({ color: COL.olive, transparent: true, opacity: 0.16, depthWrite: false });
  ghostMat.userData.role = 'olive';
  const ghost = new THREE.Group();
  villa.updateMatrixWorld(true);
  villa.traverse(o => {
    if (!(o.isLineSegments || o.isLineLoop)) return;
    if (o.material && o.material.userData.role === 'soft') return; // skip the site grid
    const g = o.isLineLoop ? new THREE.LineLoop(o.geometry, ghostMat) : new THREE.LineSegments(o.geometry, ghostMat);
    g.applyMatrix4(o.matrixWorld);
    ghost.add(g);
  });
  villa.add(ghost);

  pieces.sort((a, b) => a.phase - b.phase);
  const N = pieces.length;
  const DUR = 0.14;
  pieces.forEach((p, i) => { p.start = (i / (N - 1)) * (1 - DUR); });

  /* progress → scene */
  let lastPhase = -1;
  function applyProgress(prog) {
    let phase = 0;
    for (const p of pieces) {
      const t = clamp((prog - p.start) / DUR);
      if (t > 0) phase = Math.max(phase, p.phase);
      if (t === p.t) continue;
      p.t = t;
      p.holder.visible = t > 0;
      const e = easeOutCubic(t);
      p.holder.position.y = p.home.y + p.rise * (1 - (p.rise ? easeOutBack(t) : 1));
      const s = p.scaleFrom + (1 - p.scaleFrom) * e;
      p.holder.scale.setScalar(s);
      const o = clamp(t * 1.8);
      p.mats.forEach(m => { m.opacity = m.userData.base * o; });
      p.fills.forEach(f => { f.visible = t > 0.55; });
    }
    const label = prog >= 0.999 ? ui().built : ui().phases[phase];
    if (phaseLabel.textContent !== label) phaseLabel.textContent = label;
    lastPhase = phase;
    ghostMat.opacity = 0.16 * (1 - clamp((prog - 0.75) / 0.25));
    ghost.visible = ghostMat.opacity > 0.002;
    phaseBar.style.transform = `scaleX(${prog.toFixed(3)})`;
    hero.classList.toggle('is-built', prog >= 0.98);
  }

  const scrollMQ = window.matchMedia('(min-width: 900px) and (pointer: fine)');
  const hint = document.querySelector('[data-hint]');
  const setHint = () => { if (hint) hint.textContent = scrollMQ.matches ? ui().hintScroll : ui().hintTap; };
  setHint();

  /* camera framing */
  function frameCamera(aspect) {
    const base = scrollMQ.matches ? 31 : 27.5; // tighter framing on phones
    const dist = base / Math.pow(Math.min(1.15, aspect), 0.85);
    const az = 0.78, el = 0.4;
    camera.position.set(
      lookAt.x + dist * Math.cos(el) * Math.sin(az),
      lookAt.y + dist * Math.sin(el),
      lookAt.z + dist * Math.cos(el) * Math.cos(az)
    );
    camera.lookAt(lookAt);
  }
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    frameCamera(camera.aspect);
    if (!running) render(performance.now());
  }

  /* drive: scroll on desktop, autoplay once on touch / small screens */
  let progress = reduceMotion ? 1 : 0;
  let target = progress;
  let autoStart = null;
  let introStart = null;
  const INTRO = 0.42;
  let idle = 0;
  let last = performance.now();
  let running = false;
  let visible = false;
  let raf = 0;

  function computeTarget(now) {
    if (reduceMotion) { target = 1; return; }
    if (scrollMQ.matches) {
      const r = hero.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const scrolled = span > 0 ? clamp((-r.top / span) / 0.8) : 1;
      // intro: grid, foundations and structure build on their own; scrolling finishes the house
      if (introStart === null) introStart = now + 300;
      const intro = easeOutCubic(clamp((now - introStart) / 2600)) * INTRO;
      target = Math.max(scrolled, intro);
    } else {
      if (autoStart === null) autoStart = now + 250;
      target = Math.max(target, clamp((now - autoStart) / 4200));
    }
  }

  function updateRipples(time) {
    for (const r of ripples) {
      for (let i = 0; i < r.n; i++) {
        const x = -2.75 + (5.5 * i) / (r.n - 1);
        r.arr[i * 3] = x;
        r.arr[i * 3 + 1] = 0;
        r.arr[i * 3 + 2] = r.z0 + Math.sin(x * 1.9 + time * 1.4 + r.k * 1.3) * 0.07;
      }
      r.g.attributes.position.needsUpdate = true;
    }
  }

  function render(now) {
    const time = now / 1000;
    applyProgress(progress);
    if (!reduceMotion) {
      updateRipples(time);
      // Front-facing sway, never a full turn: rocks ±0.3 rad around a three-quarter front view.
      const ramp = clamp(idle / 3);
      villa.rotation.y = -0.35 + progress * 0.6 + Math.sin(idle * 0.45) * 0.3 * ramp;
    } else {
      updateRipples(0);
      villa.rotation.y = 0.25;
    }
    renderer.render(scene, camera);
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    computeTarget(now);
    const k = scrollMQ.matches ? 1 - Math.pow(0.002, dt) : 1;
    progress += (target - progress) * k;
    if (Math.abs(target - progress) < 0.0004) progress = target;
    if (progress > 0.97) idle += dt; // seconds since the villa was finished (drives the sway)
    render(now);
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (running || reduceMotion) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }
  const sync = () => (visible && !document.hidden ? start() : stop());

  /* tap to rebuild (touch / small screens) */
  stage.addEventListener('click', () => {
    if (reduceMotion || scrollMQ.matches || progress < 0.98) return;
    progress = 0; target = 0; idle = 0;
    autoStart = performance.now() + 120;
    start();
  });
  /* light / dark palettes for the drawing */
  const PALETTE = {
    light: COL,
    dark: { terra: 0xDA7444, olive: 0xA7B08A, soft: 0x4A4E40, fill: 0x1A1C16, water: 0x34443E }
  };
  function applyTheme(m) {
    const pal = PALETTE[m] || PALETTE.light;
    scene.traverse(o => {
      const mat = o.material;
      if (mat && mat.userData && mat.userData.role) mat.color.setHex(pal[mat.userData.role]);
    });
    if (!running) render(performance.now());
  }
  onTheme(applyTheme);

  const onMode = () => { setHint(); resize(); };
  onLang(() => { setHint(); if (!running) render(performance.now()); });
  if (scrollMQ.addEventListener) scrollMQ.addEventListener('change', onMode);

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0 }).observe(stage);
  document.addEventListener('visibilitychange', sync);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);
  applyTheme(mode);
  resize();
  render(performance.now());
}
})();
