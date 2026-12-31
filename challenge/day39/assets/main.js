// Everything on the page works without this file. It adds the live opening
// status, tidies the journal, and loads the heartbeat line last.

// Opening hours, in minutes after midnight. Index 0 is Sunday.
const HOURS = {
  rosia: [null, [510, 1140], [510, 1140], [510, 1140], [510, 1140], [510, 1140], [540, 780]],
  icc:   [null, [600, 780], [600, 780], [600, 780], [600, 780], [600, 780], [600, 780]],
};
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const inGibraltar = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Gibraltar', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

function updateStatus() {
  const part = Object.fromEntries(inGibraltar.formatToParts(new Date()).map((p) => [p.type, p.value]));
  const day = DAYS.indexOf(part.weekday);
  const now = Number(part.hour) * 60 + Number(part.minute);
  const until = {};

  for (const clinic of ['rosia', 'icc']) {
    const today = HOURS[clinic][day];
    until[clinic] = today && now >= today[0] && now < today[1] ? clock(today[1]) : null;
    document.querySelectorAll(`[data-clinic="${clinic}"]`).forEach((el) => {
      el.classList.toggle('is-closed', !until[clinic]);
      el.querySelector('[data-state]').textContent = until[clinic] ? `Open until ${until[clinic]}` : 'Closed now';
    });
  }

  let text = 'Both clinics are closed. The emergency line is open.';
  if (until.rosia && until.icc) text = 'Both clinics are open.';
  else if (until.rosia) text = `Our Rosia clinic is open until ${until.rosia}.`;

  const line = `It’s ${clock(now)} in Gibraltar. ${text}`;
  const status = document.getElementById('status-text');
  if (status.textContent !== line) status.textContent = line;
  document.querySelector('.hero').classList.toggle('is-night', !until.rosia && !until.icc);
}
updateStatus();
setInterval(updateStatus, 20000);

// Copyright year
document.getElementById('year').textContent = Math.max(2026, new Date().getFullYear());

let lenis = null; // smooth scrolling, set up below

// Mobile menu
const menuButton = document.querySelector('.menu-button');
const header = document.querySelector('.top');
const setMenu = (open) => {
  header.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
  document.documentElement.classList.toggle('menu-lock', open);
  if (open) lenis?.stop(); else lenis?.start();
};
const menuIsOpen = () => header.classList.contains('menu-open');
menuButton.addEventListener('click', () => setMenu(!menuIsOpen()));
document.getElementById('menu').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
const masthead = document.querySelector('.masthead');
masthead.addEventListener('focusout', (e) => { if (e.relatedTarget && !masthead.contains(e.relatedTarget)) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuIsOpen()) { setMenu(false); menuButton.focus(); }
});
matchMedia('(min-width: 48rem)').addEventListener('change', () => setMenu(false));

// Smooth scrolling. Wheel and trackpad get eased scrolling; touch screens keep
// their own momentum. Reduced motion switches all of it off.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && matchMedia('(pointer: fine)').matches) {
  import('./lenis.min.js').then(({ default: Lenis }) => {
    lenis = new Lenis({ lerp: 0.085, autoRaf: true });
    if (menuIsOpen()) lenis.stop();
  }).catch(() => {}); // normal scrolling stays
}
const glideTo = (el, extra = 0) => {
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const y = el.id === 'main' ? 0 : Math.max(0, el.getBoundingClientRect().top + scrollY - padding - extra);
  if (lenis) lenis.scrollTo(y, { duration: 1.4, easing: (t) => 1 - (1 - t) ** 4 });
  else scrollTo({ top: y, behavior: calm ? 'instant' : 'smooth' });
};
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  const target = link && document.getElementById(link.hash.slice(1));
  if (!target || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  try { history.pushState(null, '', link.hash); } catch {}
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  glideTo(target);
});

// Reveals. The emergency number, opening status and call buttons are never part of this.
const setInLines = (el) => {
  const text = el.textContent.trim();
  el.innerHTML = text.split(/\s+/).map((w) => `<span>${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
  const lines = [];
  let top = null;
  for (const word of el.children) {
    if (top === null || Math.abs(word.offsetTop - top) > 4) { lines.push([]); top = word.offsetTop; }
    lines.at(-1).push(word.textContent);
  }
  el.replaceChildren(...lines.map((words, i) => {
    const line = document.createElement('span');
    const inner = document.createElement('span');
    line.className = 'line';
    line.style.setProperty('--i', i);
    inner.textContent = words.join(' ') + ' ';
    line.append(inner);
    return line;
  }));
  setTimeout(() => { el.textContent = text; }, 1300 + lines.length * 110);
};
if (!calm) {
  document.documentElement.classList.add('motion');
  const watch = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    watch.unobserve(target);
    target.classList.add('seen');
    if (target.matches('h2, .travel-advice')) setInLines(target);
  }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('h2, .travel-advice, .frame, .steps li, .stats > div, .route li, .service-pair').forEach((el) => watch.observe(el));
}

// Journal: one article open at a time, brought to the top when it opens.
const articles = [...document.querySelectorAll('.article')];
articles.forEach((article) => article.addEventListener('toggle', () => {
  if (!article.open) return;
  articles.forEach((other) => { if (other !== article) other.open = false; });
  glideTo(article, 16);
}));

// Heartbeat line: skipped for reduced motion and data saver.
const wantsLess = calm || navigator.connection?.saveData;
if (!wantsLess) {
  addEventListener('load', () => {
    const load = () => import('./heartbeat.min.js')
      .then((m) => m.start(document.getElementById('heartbeat')))
      .catch(() => {}); // the still line stays in place
    'requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 600);
  });
}
