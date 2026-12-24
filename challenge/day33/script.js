/* Casa Veracruz. No build step. Three.js is the only dependency, and it is
   only downloaded on larger screens that allow motion. */
(() => {
  'use strict';

  // The hotel's own Amenitiz booking engine. Dates and guests travel in the link.
  const ENGINE = 'https://hotel-boutique-casa-veracruz.amenitiz.io';
  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const root = document.documentElement;
  root.classList.add('js');
  const desktop = matchMedia('(min-width: 1000px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------------------------------------------------------- *
   * Texts. Spanish page copy lives in index.html and is read from there.
   * `es` only holds what the script composes.
   * ---------------------------------------------------------------- */
  const T = {
    es: {
      closeMenu: 'Cerrar menú', pick: 'Elige fecha', pickRange: 'Elige tus fechas',
      adult: 'adulto', adultsN: 'adultos', child: 'niño', childrenN: 'niños',
      night: 'noche', nightsN: 'noches',
      askIn: 'Elige el día de entrada.', askOut: 'Ahora, el día de salida.'
    },
    en: {
      pick: 'Choose date', pickRange: 'Choose your dates',
      adult: 'adult', adultsN: 'adults', child: 'child', childrenN: 'children',
      night: 'night', nightsN: 'nights',
      closeMenu: 'Close menu', askIn: 'Choose your check-in day.', askOut: 'Now your check-out day.',

      title: 'Hotel Boutique Casa Veracruz | Hotel in the centre of Estepona',
      description: 'A boutique hotel of traditional Andalusian design, with a patio, in the centre of Estepona. Check availability and book direct, with no middlemen.',
      skip: 'Skip to content', homeLabel: 'Casa Veracruz, back to top', navLabel: 'Main', langLabel: 'Language', menu: 'Menu',
      navHouse: 'The house', navRooms: 'Rooms', navServices: 'Services', navTown: 'Estepona', navContact: 'Contact',
      book: 'Book', check: 'Check availability', pickDates: 'Choose dates', seePrice: 'See price',

      heroSub: 'A boutique hotel in the very heart of Estepona',
      heroLine: 'Book direct and get the best price, with no middlemen.',
      cue: 'Scroll and step inside', welcome: 'Come in, make yourself at home.', seeRooms: 'See the rooms',
      checkIn: 'Check-in', checkOut: 'Check-out', guests: 'Guests',

      st1: 'An Andalusian house of brick arches', st2: 'and wrought iron, set around a patio. Rooms with names of their own,', st3: 'a chessboard waiting for a game', st4: 'and Estepona just outside the door.',
      houseP: 'Casa Veracruz is a small hotel of traditional design, right in the centre. Things are personal from the first message: you write, we answer, and we’re here to welcome you when you arrive.',
      houseInvite: 'We can’t wait for you to visit.',

      roomsTitle: 'Six ways to stay',
      roomsIntro: 'Every room has its own name and decoration. The photos show one example of each type. All of them sleep two and have air conditioning and TV.',
      r1: 'Suite with terrace', r1d: 'For slow breakfasts, and for people who like to start the day outdoors.', r1s: '38 m², king bed, minibar',
      r2: 'Suite with balcony', r2d: 'For an unhurried break for two, with a balcony to lean out from.', r2s: '32 m², double bed, minibar',
      r3: 'Double room with balcony', r3d: 'For stepping out for some air without leaving your room.', r3s: '18 m², double bed',
      r4: 'Deluxe double room', r4d: 'For celebrating something, or for a treat that needs no excuse.', r4s: '18 m², double bed',
      r5: 'Twin room', r5d: 'For friends, siblings or travel companions who’d each like their own bed.', r5s: '18 m², two single beds',
      r6: 'Double room', r6d: 'For days spent out in Estepona and nights spent right in the centre.', r6s: '18 m², double bed',

      servTitle: 'What’s here for you',
      s1: 'Free high-speed Wi-Fi',
      s2: 'Complimentary 24-hour coffee corner', s2d: 'Pastries, snacks, coffee and water, in your room or on the patio.',
      s3: 'Courtesy bicycle', s3d: 'Free, for getting around Estepona at your own pace.',
      s4: 'Private parking', s5: 'Airport transfer', subject: 'Subject to availability and a supplement.',

      dirTitle: 'Book direct with the house',
      dirLead: 'The best price is with us. No middlemen, and personal attention from the people who’ll welcome you.',
      d1: 'Choose your dates', d1d: 'Check-in, check-out and how many of you.',
      d2: 'See what’s free', d2d: 'The hotel’s booking system shows you rooms, rates and conditions for those days.',
      d3: 'Book and come', d3d: 'You book with the hotel itself. You arrive and we welcome you.',

      townTitle: 'Estepona on foot', townIntro: 'You’re in the centre of the town they call the Garden of the Costa del Sol. Step out of the door and wander down towards the sea.',
      towerCap: 'The tower, from the Veracruz room', streetCap: 'And the same tower, from the street', photo: 'Photo:',
      t1: 'The old town', t1d: 'Narrow streets, white houses and squares to stop in.',
      t2: 'The flower streets', t2d: 'Flowerpots on the walls, street after street.',
      t3: 'La Rada beach', t3d: 'The beach in the centre of town. A towel and not much else.',
      t4: 'The promenade', t4d: 'Alongside the beach, for a walk or for the bike.',
      t5: 'The marina', t5d: 'Follow the coast and end up among the boats.',
      mapNote: 'Illustrative drawing, not to scale.',

      faqTitle: 'Frequently asked questions',
      q1: 'How do I book direct?', a1: 'Choose dates and guests on this page and we’ll take you to the hotel’s booking system. There you can see which rooms are free, with their rates and conditions, and book with no middlemen. If you’d rather talk to someone, call or write to us.',
      q2: 'Do you have parking?', a2: 'Yes, private parking, subject to availability and a supplement. Write to us before you come and we’ll confirm.',
      q3: 'Are there bicycles?', a3: 'Yes, we have a courtesy bicycle, free of charge, for exploring Estepona.',
      q4: 'Do you offer airport transfers?', a4: 'Yes, subject to availability and a supplement. Send us your flight details and we’ll confirm.',
      q5: 'Can I write to you in English?', a5: 'Write to us in Spanish or English, whichever is easier for you.',

      rights: 'All rights reserved.',

      // Journal
      j_flores_alt: 'Sloping street with yellow flowerpots on white walls and blue window grilles',
      j_flores_t: 'Every street has its colour',
      j_flores_l: 'In Estepona’s old town the flowerpots aren’t placed at random. Every street has its own colour: yellow here, blue around the corner, polka dots further on.',
      j_flores_0: 'Take Calle San Cayetano, the one in the photo. Yellow pots against white walls and blue window grilles, hung at different heights. Turn the corner and the colour changes.',
      j_flores_1: 'More than 130 streets',
      j_flores_2: 'The town has renovated more than 130 streets in the old quarter and spread thousands of flowerpots among them. Hence the name Estepona goes by: the Garden of the Costa del Sol.',
      j_flores_3: 'How to walk them',
      j_flores_4: 'You don’t need a map. Pick a colour and follow it until it runs out, then pick another. If you’d like a starting point, Plaza de las Flores is a good one, and the tourist office is there too, in the Casa de las Tejerinas.',
      j_flores_5: 'Along the way you’ll come across poems, sculptures and murals, because the town has a trail for each. One tip: go early, or late in the afternoon. The light comes in sideways and the white walls do the rest.',
      j_patio_alt: 'Patio gallery with brick arches, pale columns and an iron railing',
      j_patio_t: 'A house that looks inwards',
      j_patio_l: 'From the street, an Andalusian house gives little away. The good part is inside, around the patio.',
      j_patio_0: 'The idea is an old one. The Andalusian patio goes back to the Roman atrium, and the houses of al-Andalus made it their own: rooms turned towards an open space in the middle, sheltered from the sun and from view.',
      j_patio_1: 'A patio works for its living',
      j_patio_2: 'In the south, a patio isn’t decoration. It gives shade in summer, lets in light without the full force of the sun and helps air move through the house. That’s why so much of life has always happened in it.',
      j_patio_3: 'Ours',
      j_patio_4: 'At Casa Veracruz, the upper gallery gives you a fine view of the patio. Brick arches on pale columns, iron railings with a golden handrail, a lantern, ceramic plates on the wall and hanging plants. And a rider on horseback, keeping count of who goes up and who comes down.',
      j_patio_5: 'If you come, do what the place asks of you: get a coffee from the courtesy corner, sit down and take your time.',
      j_torre_alt: 'Yellow church tower with a blue and white zigzag spire above a white street',
      j_torre_t: 'The tower in the window',
      j_torre_l: 'There’s a room here where you draw back the curtain and find a yellow tower. It belongs to the church of Nuestra Señora de los Remedios.',
      j_torre_0: 'The church dates from the 18th century and was once part of a Franciscan convent. From outside it’s white and quiet, until you get to the doorway.',
      j_torre_1: 'Sun, moon and stars',
      j_torre_2: 'The doorway is Baroque and worth stopping for: among the carvings there’s a sun, a moon and stars. Look for them before you go in.',
      j_torre_3: 'So you don’t get lost',
      j_torre_4: 'The tower ends in a point, with a blue and white zigzag that shows above the rooftops. If you lose your bearings in the old town, look up.',
      j_torre_5: 'There’s another one worth knowing, the Torre del Reloj, or clock tower, in a square of its own: it was the belfry of a church that no longer exists. Once you’ve seen both, go back to your room and look at the first one again, now that you know its name.',
      jourTitle: 'The house journal',
      jourIntro: 'Short stories, so you arrive in Estepona already knowing a thing or two.',
      navJour: 'Journal',
      read: 'Read',
      more: 'Find out more:',
      next: 'Read next',

      conTitle: 'Talk to us any time', phone: 'Phone', writeWa: 'Write on WhatsApp', where: 'Where we are', centre: 'Centre of Estepona, Málaga', map: 'Search on Google Maps',

      bookTitle: 'Book your stay', close: 'Close', prevMonth: 'Previous month', nextMonth: 'Next month',
      adults: 'Adults', children: 'Children (0 to 17)', lessAd: 'Remove an adult', moreAd: 'Add an adult', lessCh: 'Remove a child', moreCh: 'Add a child',
      goPrices: 'See rooms and prices', bookNote: 'You continue in the hotel’s booking system, with your dates already filled in.',

      altPatio: 'Patio gallery with brick arches, pale columns, hanging plants and ceramic plates',
      alt1: 'Bed with an iron and brass headboard and a pale chaise longue in a grey suite',
      alt2: 'Large bed with a gilded headboard beside a door open to the balcony',
      alt3: 'Bed with a deep red canopy and a glazed door with an iron railing',
      alt4: 'Bed with a brown canopy under a ceiling of wooden beams',
      alt5: 'Two single beds beside a painted mural of a garden with palm trees',
      alt6: 'Bed with a white headboard between two gilt mirrors on a dark wall',
      altCar: 'Brick arches, columns and a brass railing in the patio gallery',
      altTower: 'A church tower and a pine tree seen through a bedroom window',
      altStreet: 'Cobbled street of white houses with flowerpots, and the yellow church tower at the end',
      altGranada: 'Dark-walled room with an amber headboard, long curtains and a floral bench'
    }
  };

  $('[data-year]').textContent = new Date().getFullYear();

  const nodes = $$('[data-i18n]');
  const attrNodes = $$('[data-i18n-attr]').map(el => {
    const [attr, key] = el.dataset.i18nAttr.split(':');
    return { el, attr, key };
  });
  const metaDesc = $('meta[name="description"]');
  T.es.title = document.title;
  T.es.description = metaDesc.content;
  nodes.forEach(n => { T.es[n.dataset.i18n] = n.textContent; });
  attrNodes.forEach(({ el, attr, key }) => { T.es[key] = el.getAttribute(attr); });

  let lang = 'es';
  const t = k => T[lang][k] ?? T.es[k] ?? '';
  const locale = () => (lang === 'en' ? 'en-GB' : 'es-ES');

  function setLang(next, save) {
    lang = next === 'en' ? 'en' : 'es';
    root.lang = lang;
    document.title = t('title');
    metaDesc.content = t('description');
    nodes.forEach(n => { n.textContent = t(n.dataset.i18n); });
    attrNodes.forEach(({ el, attr, key }) => el.setAttribute(attr, t(key)));
    splitStatement();
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    if (save) { try { localStorage.setItem('cv-lang', lang); } catch { /* private mode */ } }
    renderStay();
    renderCalendar();
    if (root.classList.contains('menu-lock')) $('.menu-toggle').setAttribute('aria-label', t('closeMenu'));
  }

  /* ---------------------------------------------------------------- *
   * The stay: dates and guests, shared by every booking control
   * ---------------------------------------------------------------- */
  // Dates are local calendar days (YYYY-MM-DD), never UTC instants.
  const parse = v => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const shift = (v, n) => { const d = parse(v); d.setDate(d.getDate() + n); return iso(d); };
  const today = iso(new Date());
  const last = shift(today, 540);
  const fmt = (v, o) => parse(v).toLocaleDateString(locale(), o);
  const short = v => fmt(v, { day: 'numeric', month: 'short' });

  const stay = { in: '', out: '', adults: 2, children: 0 };
  const LIMITS = { adults: [1, 10], children: [0, 6] };
  const ready = () => Boolean(stay.in && stay.out);

  function engineUrl() {
    const url = `${ENGINE}/${lang}/booking/room`;
    if (!ready()) return url;
    return `${url}?${new URLSearchParams({ start_date: stay.in, end_date: stay.out, adults: stay.adults, children: stay.children })}`;
  }

  function guestsText() {
    const a = `${stay.adults} ${t(stay.adults === 1 ? 'adult' : 'adultsN')}`;
    return stay.children ? `${a}, ${stay.children} ${t(stay.children === 1 ? 'child' : 'childrenN')}` : a;
  }

  const put = (sel, text) => $$(sel).forEach(n => { n.textContent = text; });

  function renderStay() {
    const long = { weekday: 'short', day: 'numeric', month: 'short' };
    put('[data-in]', stay.in ? fmt(stay.in, long) : t('pick'));
    put('[data-out]', stay.out ? fmt(stay.out, long) : t('pick'));
    put('[data-guests]', guestsText());
    put('[data-range]', ready() ? `${short(stay.in)} – ${short(stay.out)}` : t('pickRange'));
    let status = t('askIn');
    if (ready()) {
      const n = Math.round((parse(stay.out) - parse(stay.in)) / 864e5);
      status = `${n} ${t(n === 1 ? 'night' : 'nightsN')}, ${guestsText()}`;
    } else if (stay.in) status = t('askOut');
    put('[data-status]', status);
    $$('[data-book], [data-go], a[data-open]').forEach(a => { a.href = engineUrl(); });
    for (const k of ['adults', 'children']) {
      $(`[data-count="${k}"]`).textContent = stay[k];
      const [lo, hi] = LIMITS[k];
      $(`[data-guest="${k}"][data-by="-1"]`).disabled = stay[k] <= lo;
      $(`[data-guest="${k}"][data-by="1"]`).disabled = stay[k] >= hi;
    }
  }

  $$('[data-guest]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.guest;
    stay[k] = clamp(stay[k] + Number(b.dataset.by), ...LIMITS[k]);
    renderStay();
  }));

  /* Calendar ---------------------------------------------------------- */
  const months = $('.cal-months');
  let view = new Date(parse(today).getFullYear(), parse(today).getMonth(), 1);
  let cursor = today; // the one day reachable with Tab
  const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);

  function monthHtml(first) {
    const y = first.getFullYear(), m = first.getMonth();
    const count = new Date(y, m + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7; // weeks start on Monday
    // 1 January 2024 was a Monday
    const dow = Array.from({ length: 7 }, (_, i) => `<span>${new Date(2024, 0, 1 + i).toLocaleDateString(locale(), { weekday: 'narrow' })}</span>`).join('');
    let days = '';
    for (let d = 1; d <= count; d++) {
      const v = iso(new Date(y, m, d));
      const start = v === stay.in, end = v === stay.out;
      const cls = ['day'];
      if (stay.out && v >= stay.in && v <= stay.out) cls.push('in-range');
      if (start) cls.push('is-start');
      if (end) cls.push('is-end');
      const label = fmt(v, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (start ? `, ${t('checkIn')}` : end ? `, ${t('checkOut')}` : '');
      days += `<button type="button" class="${cls.join(' ')}" data-day="${v}" aria-label="${label}" aria-pressed="${start || end}" tabindex="${v === cursor ? 0 : -1}"${v < today || v > last ? ' disabled' : ''}${d === 1 && lead ? ` style="grid-column-start:${lead + 1}"` : ''}>${d}</button>`;
    }
    const name = first.toLocaleDateString(locale(), { month: 'long', year: 'numeric' });
    return `<div class="month" role="group" aria-label="${name}"><h3>${name}</h3><div class="dow" aria-hidden="true">${dow}</div><div class="days">${days}</div></div>`;
  }

  function renderCalendar(focus) {
    months.innerHTML = monthHtml(view) + monthHtml(addMonths(view, 1));
    $('[data-step="-1"]').disabled = iso(view) <= today;
    $('[data-step="1"]').disabled = iso(addMonths(view, 1)) > last;
    if (!months.querySelector('[tabindex="0"]:not(:disabled)')) {
      const first = months.querySelector('.day:not(:disabled)');
      if (first) first.tabIndex = 0;
    }
    if (focus) $(`[data-day="${cursor}"]`, months)?.focus();
  }

  months.addEventListener('click', e => {
    const b = e.target.closest('[data-day]');
    if (!b) return;
    const v = cursor = b.dataset.day;
    if (!stay.in || stay.out || v <= stay.in) { stay.in = v; stay.out = ''; } else stay.out = v;
    renderStay();
    renderCalendar(true);
  });
  // While choosing the way out, show the stay growing under the pointer.
  months.addEventListener('pointerover', e => {
    const b = e.target.closest('[data-day]');
    if (!b || !stay.in || stay.out) return;
    $$('.day', months).forEach(d => d.classList.toggle('in-range', b.dataset.day > stay.in && d.dataset.day >= stay.in && d.dataset.day <= b.dataset.day));
  });
  months.addEventListener('keydown', e => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const b = e.target.closest('[data-day]');
    if (!step || !b) return;
    e.preventDefault();
    const v = shift(b.dataset.day, step);
    if (v < today || v > last) return;
    cursor = v;
    const m = new Date(parse(v).getFullYear(), parse(v).getMonth(), 1);
    if (m < view || m > addMonths(view, desktop.matches ? 1 : 0)) view = step < 0 || !desktop.matches ? m : addMonths(m, -1);
    renderCalendar(true);
  });
  $$('[data-step]').forEach(b => b.addEventListener('click', () => { view = addMonths(view, Number(b.dataset.step)); renderCalendar(); slideMonths(Number(b.dataset.step)); }));
  function slideMonths(dir) {
    if (calm.matches) return;
    $$('.days', months).forEach(d => d.animate([{ opacity: 0, transform: `translateX(${dir * 22}px)` }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,.8,.24,1)' }));
  }

  /* Dialog ------------------------------------------------------------ */
  const dialog = $('#reserva');
  function openBooking(where) {
    if (menu.classList.contains('is-open')) { openMenu(false); menuBtn.focus(); }
    dialog.showModal();
    if (where === 'guests') $('[data-guest="adults"][data-by="1"]').focus();
    else (months.querySelector('.is-start') || months.querySelector('[tabindex="0"]'))?.focus();
  }
  $$('[data-open]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openBooking(b.dataset.open); }));
  // These go straight to the engine once there are dates, and ask for them first if not.
  $$('[data-book]').forEach(a => a.addEventListener('click', e => { if (!ready()) { e.preventDefault(); openBooking(); } }));
  $('[data-go]').addEventListener('click', e => {
    if (ready()) return;
    e.preventDefault();
    months.querySelector('[tabindex="0"]')?.focus();
  });
  function closeBooking() {
    if (calm.matches || !dialog.open) { dialog.close(); return; }
    dialog.classList.add('is-closing');
    setTimeout(() => { dialog.close(); dialog.classList.remove('is-closing'); }, 230);
  }
  $('.b-close', dialog).addEventListener('click', closeBooking);
  dialog.addEventListener('cancel', e => { e.preventDefault(); closeBooking(); });
  dialog.addEventListener('click', e => { if (e.target === dialog) closeBooking(); });

  /* ---------------------------------------------------------------- *
   * Menu, language, rooms
   * ---------------------------------------------------------------- */
  const menu = $('#menu'), menuBtn = $('.menu-toggle'), top = $('.top');
  function openMenu(open) {
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', t(open ? 'closeMenu' : 'menu'));
    top.classList.toggle('is-menu', open);
    root.classList.toggle('menu-lock', open);
    // The page behind a full-screen menu is out of reach until it closes.
    $$('main, .foot, .dock').forEach(el => { el.inert = open; });
  }
  menuBtn.addEventListener('click', () => openMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) openMenu(false); });
  $('.wordmark').addEventListener('click', () => openMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { openMenu(false); menuBtn.focus(); } });
  desktop.addEventListener('change', () => openMenu(false));
  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    const swap = () => { setLang(b.dataset.lang, true); light(); };
    // One soft cross-fade instead of every line jumping at once.
    if (document.startViewTransition && !calm.matches) {
      const v = document.startViewTransition(swap);
      // Switching again mid-fade skips the first one, which is fine.
      v.ready.catch(() => {}); v.finished.catch(() => {});
    } else swap();
  }));

  const rooms = $$('.room');
  function openRoom(room, focus) {
    rooms.forEach(r => {
      r.classList.toggle('is-active', r === room);
      $('.room-open', r).setAttribute('aria-expanded', String(r === room));
    });
    if (focus) $('.room-info .btn', room).focus({ preventScroll: true });
  }
  rooms.forEach(r => {
    let wait;
    $('.room-open', r).addEventListener('click', e => openRoom(r, e.detail === 0));
    r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && desktop.matches) wait = setTimeout(() => openRoom(r), 140); });
    r.addEventListener('pointerleave', () => clearTimeout(wait));
  });

  /* ---------------------------------------------------------------- *
   * Hero: scrolling walks through the centre arch of the patio.
   * ARCH is that opening in patio.jpg, as fractions of the image.
   * ---------------------------------------------------------------- */
  const ARCH = { l: .405, r: .589, t: .1326, b: .758, ratio: 1816 / 1210, posY: .4 };
  const hero = $('.hero'), pin = $('.pin'), patio = $('.patio'), inside = $('.inside');
  const copy = $('.hero-copy'), within = $('.hero-inside'), shadeEl = $('.shade'), veil = $('.veil');
  const route = $('.route'), map = $('.map'), cue = $('.cue');
  const stops = $$('.stops li'), REACHED = [.02, .3, .55, .74, .95];
  let settle = 0;

  function walk() {
    const W = pin.clientWidth, Hh = pin.clientHeight;
    const travel = hero.offsetHeight - Hh;
    top.classList.toggle('is-over', scrollY < travel + Hh - 90);
    if (travel < 10 || !W) return;
    const p = clamp(scrollY / travel);

    // Where object-fit: cover puts the photo, and the arch within it.
    const iw = Math.max(W, Hh * ARCH.ratio), ih = iw / ARCH.ratio;
    const ox = (W - iw) / 2, oy = (Hh - ih) * ARCH.posY;
    const aw = (ARCH.r - ARCH.l) * iw, ah = (ARCH.b - ARCH.t) * ih, r = aw / 2;
    const ax = ox + ARCH.l * iw, ay = oy + ARCH.t * ih;
    const fx = ax + r, fy = ay + r + (ah - r) / 2;

    const k = clamp(p / .78);
    const e = k * k * (3 - 2 * k);
    const s = Math.pow(Math.max(W / aw, Hh / (ah - r)) * 1.05, e);
    const cx = lerp(fx, W / 2, e), cy = lerp(fy, Hh / 2, e);
    // `settle` is the opening's last movement: the photo easing back into place.
    const z = 1 + settle * .12;
    patio.style.transform = `translate(${W / 2 * (1 - z)}px, ${Hh / 2 * (1 - z)}px) scale(${z}) translate(${cx - fx * s}px, ${cy - fy * s}px) scale(${s})`;

    const x = cx - r * s, y = cy - (fy - ay) * s, w = aw * s, h = ah * s;
    inside.style.clipPath = `inset(${y}px ${W - x - w}px ${Hh - y - h}px ${x}px round ${r * s}px ${r * s}px 0 0)`;
    inside.style.opacity = clamp((p - .02) / .12);
    inside.firstElementChild.style.transform = `scale(${lerp(1.16, 1, e)})`;

    const out = clamp((p - .04) / .2), arrive = clamp((p - .72) / .16);
    cue.style.opacity = 1 - clamp(p / .1);
    copy.style.opacity = 1 - out;
    copy.style.visibility = out === 1 ? 'hidden' : 'visible';
    copy.style.transform = `translateY(${-30 * out}px)`;
    shadeEl.style.opacity = 1 - clamp(p / .35);
    veil.style.opacity = 1 - .55 * Math.sin(Math.PI * clamp(p / .9));
    // Fade the welcome before it could slide under the header.
    const leave = clamp((scrollY - travel) / (Hh * .4));
    within.style.opacity = arrive * (1 - leave);
    within.style.visibility = arrive && leave < 1 ? 'visible' : 'hidden';
    within.style.transform = `translateY(${24 * (1 - arrive)}px)`;
  }

  // The walk to the harbour is drawn as the map scrolls up.
  function drawRoute() {
    if (calm.matches) return;
    const b = map.getBoundingClientRect();
    if (!b.height) return;
    const p = clamp((innerHeight * .8 - b.top) / (Math.min(b.height, innerHeight) * .9));
    route.style.strokeDashoffset = 1 - p;
    stops.forEach((s, i) => s.classList.toggle('is-ahead', p < REACHED[i]));
  }
  let queued = 0;
  const onScroll = () => { queued ||= requestAnimationFrame(() => { queued = 0; walk(); drawRoute(); light(); depth(); whereAmI(); }); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  addEventListener('load', onScroll);

  // ?lang=en gives the hotel a link to share with English-speaking guests.
  let saved = null;
  try { saved = localStorage.getItem('cv-lang'); } catch { /* private mode */ }
  setLang(new URLSearchParams(location.search).get('lang') || saved || 'es', false);
  walk();
  drawRoute();

  /* ---------------------------------------------------------------- *
   * Finish: reveals, depth, scroll and the opening
   * ---------------------------------------------------------------- */
  // The statement lights up word by word as it is read.
  function splitStatement() {
    $$('.statement [data-i18n]').forEach(n => {
      n.innerHTML = '';
      t(n.dataset.i18n).split(' ').forEach((word, i) => {
        if (i) n.append(' ');
        const w = document.createElement('span');
        w.className = 'w';
        w.textContent = word;
        n.append(w);
      });
    });
  }
  function light() {
    const box = $('.statement'), b = box.getBoundingClientRect();
    if (b.top > innerHeight || b.bottom < -innerHeight) return;
    const parts = $$('.w, img', box);
    const p = clamp((innerHeight * .86 - b.top) / (innerHeight * .34 + b.height * .6));
    parts.forEach((el, i) => el.classList.toggle('on', i < p * parts.length + .001));
  }

  // Photographs drift a few pixels inside their frames.
  const deep = [['.services-photo', '.services-photo img'], ['.town-window .frame', '.town-window img'], ['.town-street .frame', '.town-street img'], ['.contact', '.contact > img']].map(([f, i]) => [$(f), $(i)])
    .concat($$('.post .frame').map(f => [f, $('img', f)]));
  function depth() {
    if (calm.matches) return;
    deep.forEach(([frame, img]) => {
      const b = frame.getBoundingClientRect();
      if (b.top > innerHeight + 80 || b.bottom < -80) return;
      const c = clamp((b.top + b.height / 2 - innerHeight / 2) / (innerHeight / 2 + b.height / 2), -1, 1);
      img.style.translate = `0 ${(c * -.05 * img.offsetHeight).toFixed(1)}px`;
    });
  }

  // A fine line under the section you are in.
  const links = $$('.nav > a').map(a => [a, $(a.getAttribute('href'))]);
  function whereAmI() {
    let on = null;
    links.forEach(([a, s]) => { if (s.getBoundingClientRect().top < innerHeight * .4) on = a; });
    links.forEach(([a]) => (a === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }

  const strip = $('.strip'), stripBar = $('.strip-bar span');
  strip.addEventListener('scroll', () => {
    const p = strip.scrollLeft / Math.max(1, strip.scrollWidth - strip.clientWidth);
    stripBar.style.transform = `scaleX(${lerp(1 / rooms.length, 1, clamp(p))})`;
  }, { passive: true });

  if ('IntersectionObserver' in window && !calm.matches) {
    const seen = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      e.target.classList.add('is-in');
      if (e.target === strip) strip.classList.remove('is-closed');
      seen.unobserve(e.target);
    }), { rootMargin: '0px 0px -12% 0px' });
    const mark = (sel, cls) => $$(sel).forEach(el => {
      el.classList.add(cls);
      el.style.setProperty('--i', [...el.parentElement.children].indexOf(el));
      seen.observe(el);
    });
    mark('main h2:not(.small-title), .invite', 'r-title');
    mark('.services-photo, .frame', 'r-frame');
    mark('.services-list li, .faq details, .contact dl > div', 'r-row');
    mark('.steps li', 'r-step');
    strip.classList.add('is-closed');
    seen.observe(strip);
  }

  /* Journal ------------------------------------------------------------ *
   * Each story has its own address (#diario-…), so it can be shared, and the
   * browser's Back button closes it.                                      */
  const readers = $$('.reader');
  let pushed = false;
  const current = () => readers.find(r => r.open);
  function openStory(el, fromHistory) {
    const before = current();
    if (before === el) return;
    if (before) before.close();
    root.classList.add('menu-lock');
    el.showModal();
    el.scrollTop = 0;
    $('.reader-text', el).scrollTop = 0;
    $('h2', el).focus({ preventScroll: true });
    if (fromHistory) return;
    try {
      if (before) history.replaceState({ story: true }, '', `#${el.id}`);
      else { history.pushState({ story: true }, '', `#${el.id}`); pushed = true; }
    } catch { /* embedded previews */ }
  }
  function shutStory(el) {
    root.classList.remove('menu-lock');
    if (calm.matches) { el.close(); return; }
    el.classList.add('is-closing');
    setTimeout(() => { el.close(); el.classList.remove('is-closing'); }, 430);
  }
  function leaveStory(el) {
    if (pushed) {
      pushed = false;
      history.back(); // popstate does the closing
      setTimeout(() => { if (el.open && !el.classList.contains('is-closing')) shutStory(el); }, 350);
      return;
    }
    try { history.replaceState(null, '', '#diario'); } catch { /* embedded previews */ }
    shutStory(el);
  }
  readers.forEach(r => {
    $('.b-close', r).addEventListener('click', () => leaveStory(r));
    r.addEventListener('cancel', e => { if (e.target !== r) return; e.preventDefault(); leaveStory(r); });
  });
  addEventListener('popstate', () => {
    const wanted = readers.find(r => `#${r.id}` === location.hash), open = current();
    if (wanted) openStory(wanted, true);
    else if (open) { pushed = false; shutStory(open); }
  });
  const linked = readers.find(r => `#${r.id}` === location.hash);
  if (linked) { jump0($('#diario')); openStory(linked, true); }
  function jump0(el) { scrollTo({ top: el.getBoundingClientRect().top + scrollY - 70, behavior: 'instant' }); }

  /* Scroll: a little weight on the wheel, and an even glide to sections. */
  let gliding = 0, wheelTo = 0, wheelAt = 0, wheeling = 0;
  const jump = y => scrollTo({ top: y, behavior: 'instant' });
  const stopScroll = () => { cancelAnimationFrame(gliding); cancelAnimationFrame(wheeling); gliding = wheeling = 0; };
  const endOf = () => root.scrollHeight - innerHeight;

  function glide(el) {
    stopScroll();
    const from = scrollY;
    const goal = () => (el.id === 'inicio' ? 0 : clamp(el.getBoundingClientRect().top + scrollY - $('.top').offsetHeight + 1, 0, endOf()));
    const time = clamp(Math.abs(goal() - from) * .4, 600, 1700);
    let t0 = 0;
    const step = now => {
      t0 ||= now;
      const k = clamp((now - t0) / time);
      jump(lerp(from, goal(), k < .5 ? 8 * k ** 4 : 1 - (-2 * k + 2) ** 4 / 2));
      gliding = k < 1 ? requestAnimationFrame(step) : 0;
    };
    gliding = requestAnimationFrame(step);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    const el = a && document.getElementById(a.getAttribute('href').slice(1));
    if (!el || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (el.matches('.reader')) { openStory(el); return; }
    try { history.pushState(null, '', a.getAttribute('href')); } catch { /* embedded previews */ }
    if (calm.matches) el.scrollIntoView(); else glide(el);
    if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  });

  if (matchMedia('(pointer: fine)').matches) {
    addEventListener('wheel', e => {
      if (calm.matches || e.ctrlKey || e.shiftKey || e.defaultPrevented || $('dialog[open]') || root.classList.contains('menu-lock')) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      cancelAnimationFrame(gliding); gliding = 0;
      if (!wheeling) wheelTo = wheelAt = scrollY;
      wheelTo = clamp(wheelTo + e.deltaY * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight : 1), 0, endOf());
      if (wheeling) return;
      let was = performance.now();
      const step = now => {
        wheelAt = lerp(wheelAt, wheelTo, 1 - Math.exp(-Math.min(now - was, 50) / 105));
        was = now;
        if (Math.abs(wheelTo - wheelAt) < .5) { jump(wheelTo); wheeling = 0; return; }
        jump(wheelAt);
        wheeling = requestAnimationFrame(step);
      };
      wheeling = requestAnimationFrame(step);
    }, { passive: false });
  }
  // Keys, touch and the scrollbar always take over at once.
  ['pointerdown', 'touchstart', 'keydown'].forEach(n => addEventListener(n, stopScroll, { passive: true }));

  /* Opening ----------------------------------------------------------- */
  if (root.classList.contains('intro-on')) {
    const intro = document.createElement('div');
    intro.className = 'intro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML = `<svg viewBox="16 119 1179 665">${$('#logo').innerHTML}</svg>`;
    $$('g[stroke] path', intro).forEach(p => p.setAttribute('pathLength', '1'));
    $$('path, rect', intro).forEach((p, i) => { p.style.animationDelay = `${i * 55}ms`; });
    document.body.append(intro);
    root.classList.add('intro-ready', 'intro-wait');
    settle = 1;
    walk();
    let opened = false;
    const open = () => {
      if (opened) return;
      opened = true;
      intro.classList.add('is-opening');
      setTimeout(() => root.classList.remove('intro-wait'), 620);
      let t0 = 0;
      const ease = now => {
        t0 ||= now;
        const k = clamp((now - t0) / 2200);
        settle = (1 - k) ** 3;
        // An arch-shaped hole in the curtain, from nothing to the whole window.
        const g = clamp((now - t0) / 1250), W = innerWidth, H = innerHeight;
        if (g < 1) {
          const q = (g < .5 ? 4 * g ** 3 : 1 - (-2 * g + 2) ** 3 / 2) * Math.hypot(W, H) * .64;
          const x = W / 2, y = H / 2;
          intro.style.clipPath = `path(evenodd, "M0 0H${W}V${H}H0Z M${x - q} ${y + q * 1.3}V${y - q * .1}A${q} ${q} 0 0 1 ${x + q} ${y - q * .1}V${y + q * 1.3}Z")`;
        } else intro.remove();
        walk();
        if (k < 1) requestAnimationFrame(ease);
      };
      requestAnimationFrame(ease);
    };
    // Wait for the photograph, but never for long, and never against the visitor.
    const drawn = new Promise(r => setTimeout(r, 1550));
    Promise.all([drawn, Promise.race([patio.decode().catch(() => {}), new Promise(r => setTimeout(r, 2600))])]).then(open);
    ['pointerdown', 'wheel', 'touchmove', 'keydown'].forEach(n => addEventListener(n, open, { once: true, passive: true }));
  }

  light(); depth(); whereAmI();

  /* ---------------------------------------------------------------- *
   * Hero light. One drawing of patio plants is used twice:
   * as a still shadow (every device), and as the texture Three.js sways.
   * ---------------------------------------------------------------- */
  const W = 1600, H = 1000;

  function drawPlants() {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = g.strokeStyle = '#000';
    g.lineCap = 'round';

    const leaf = (x, y, a, len, w) => {
      g.save(); g.translate(x, y); g.rotate(a);
      g.beginPath(); g.moveTo(0, 0);
      g.quadraticCurveTo(len * .35, -w, len, 0);
      g.quadraticCurveTo(len * .35, w, 0, 0);
      g.fill(); g.restore();
    };
    // A stem that curves as it grows, calling `each` along the way.
    const stem = (x, y, a, bend, len, width, each) => {
      const n = 60, step = len / n;
      for (let i = 0; i < n; i++) {
        const nx = x + Math.cos(a) * step, ny = y + Math.sin(a) * step;
        g.lineWidth = width * (1 - i / n * .8);
        g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke();
        x = nx; y = ny; a += bend / n;
        each(i / n, x, y, a, i);
      }
    };
    const palm = (x, y, a, bend, len) => stem(x, y, a, bend, len, 7, (p, px, py, pa, i) => {
      if (p < .1 || i % 3) return;
      const l = len * .36 * Math.sin(Math.PI * Math.min(1, .16 + p * .84)) + 24;
      const open = 1.05 - p * .6;
      leaf(px, py, pa + open, l, l * .055 + 3);
      leaf(px, py, pa - open, l, l * .055 + 3);
    });
    const vine = (x, y, a, bend, len, size) => stem(x, y, a, bend, len, 4, (p, px, py, pa, i) => {
      if (i % 4) return;
      const side = i % 8 ? 1 : -1;
      leaf(px, py, pa + side * (.9 + Math.sin(i) * .25), size * (1.1 - p * .45), size * .42);
    });

    palm(1660, 330, Math.PI + .25, -.75, 900);
    palm(1650, 560, Math.PI - .12, -.7, 760);
    palm(1560, 1200, -Math.PI / 2 - .45, -.7, 780);
    vine(170, -20, 1.15, .5, 470, 74);
    vine(330, -20, 1.5, -.5, 330, 62);
    vine(60, -20, 1.4, .35, 620, 80);
    return c;
  }

  const plants = drawPlants();
  const shadeBox = $('.shade');
  const still = $('#shade-still');
  const SHADE = [22, 24, 30], STRENGTH = .42;

  // Cover-fit from the top right, so narrow screens keep the palm.
  function cover(w, h) {
    const s = Math.max(w / W, h / H);
    return { sw: w / s, sh: h / s };
  }

  function paintStill() {
    const w = shadeBox.clientWidth, h = shadeBox.clientHeight;
    if (!w || !h) return;
    // Blur by drawing small and letting the browser scale up: works everywhere.
    const k = w < 700 ? 3 : 6;
    still.width = Math.ceil(w / k); still.height = Math.ceil(h / k);
    const g = still.getContext('2d');
    const { sw, sh } = cover(w, h);
    g.imageSmoothingQuality = 'high';
    for (const [dx, dy, a] of [[0, 0, .5], [1.2, .8, .3], [-1, 1.2, .3]]) {
      g.globalAlpha = a;
      g.drawImage(plants, W - sw, 0, sw, sh, dx, dy, still.width, still.height);
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = `rgb(${SHADE.join(' ')} / ${STRENGTH})`;
    g.fillRect(0, 0, still.width, still.height);
  }
  paintStill();
  let rs;
  addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(paintStill, 150); });

  const saveData = navigator.connection && navigator.connection.saveData;
  if (desktop.matches && !calm.matches && !saveData) {
    const start = () => sway().catch(() => { /* the still shadow stays */ });
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
  }

  async function sway() {
    const THREE = await import(THREE_URL);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    // The image is all soft edges, so half resolution looks the same.
    renderer.setPixelRatio(.5);
    const canvas = renderer.domElement;
    canvas.style.opacity = '0';
    shadeBox.append(canvas);

    const tex = new THREE.CanvasTexture(plants);
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;

    const uniforms = {
      map: { value: tex },
      span: { value: new THREE.Vector2(1, 1) },
      time: { value: 0 },
      tint: { value: new THREE.Vector4(SHADE[0] / 255, SHADE[1] / 255, SHADE[2] / 255, STRENGTH) }
    };
    const scene = new THREE.Scene();
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms, transparent: true, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `
        varying vec2 v;
        uniform sampler2D map; uniform vec2 span; uniform float time; uniform vec4 tint;
        float plants(vec2 p, float r, float lod){
          float s = 0.;
          for (int i = 0; i < 10; i++) {
            float k = float(i), a = k * 2.39996, d = sqrt((k + .5) / 10.) * r;
            s += texture2D(map, p + vec2(cos(a) * .625, sin(a)) * d, lod).a;
          }
          return s / 10.;
        }
        void main(){
          vec2 p = vec2(1. - span.x * (1. - v.x), 1. - span.y * (1. - v.y));
          // Lower down, more movement, like a leaf at the end of its stem.
          float free = smoothstep(1.05, .3, p.y);
          vec2 wind = vec2(sin(time * .42 + p.y * 3.2) + .5 * sin(time * .71 + p.x * 5.),
                           .6 * sin(time * .33 + p.x * 4.1)) * .0085 * free;
          vec2 drift = vec2(sin(time * .05), cos(time * .04)) * .006;
          float near = plants(p + wind + drift, .006, 1.5);
          float far = plants(p * .94 + vec2(.045, .02) + wind * 1.7 + drift, .02, 3.);
          float s = clamp(near * .82 + far * .3, 0., 1.) * tint.a;
          gl_FragColor = vec4(tint.rgb * s, s);
        }`
    })));
    const camera = new THREE.Camera();

    const size = () => {
      const w = shadeBox.clientWidth, h = shadeBox.clientHeight, { sw, sh } = cover(w, h);
      renderer.setSize(w, h, false);
      uniforms.span.value.set(sw / W, sh / H);
    };
    size();
    addEventListener('resize', size);

    let visible = true, raf = 0, last = 0, clock = 0;
    const frame = now => {
      raf = requestAnimationFrame(frame);
      const dt = now - last;
      if (dt < 32) return; // about 30 fps is plenty for a slow breeze
      last = now;
      clock += Math.min(dt, 60) / 1000;
      uniforms.time.value = clock;
      renderer.render(scene, camera);
    };
    const update = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden && !calm.matches) raf = requestAnimationFrame(frame);
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }).observe(shadeBox);
    document.addEventListener('visibilitychange', update);
    calm.addEventListener('change', update);
    canvas.addEventListener('webglcontextlost', () => { canvas.remove(); still.style.opacity = '1'; });

    renderer.render(scene, camera);
    requestAnimationFrame(() => { canvas.style.opacity = '1'; still.style.opacity = '0'; });
  }
})();
