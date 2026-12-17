/* CDCPDA — motion layer
   Smooth scroll (Lenis), masked headline reveals, floor-by-floor image reveals,
   parallax on aerials, drawn rules, count-ups, header hide/show, reading progress.
   Buttons and the cursor are deliberately left without animation. */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { root.classList.remove("js-anim"); return; }

  const EASE = (t) => 1 - Math.pow(1 - t, 4);
  root.classList.add("motion-ready");

  /* ---------- 1. Smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: 0.9 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    window.__lenis = lenis;

    // anchor links (desktop nav, hero and in-page links); the mobile menu handles its own
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.closest("#mobile-menu")) return;
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const toTop = id === "#top";
      const target = toTop ? 0 : document.querySelector(id);
      if (!toTop && !target) return;
      e.preventDefault();
      // "#top" is the sticky header, which moves with the page, so scroll to 0 instead
      lenis.scrollTo(target, { duration: toTop ? 1.6 : 1.4 }); // html scroll-padding-top sets the landing offset
      history.replaceState(null, "", toTop ? location.pathname + location.search : id);
    });

    // pause while the menu or a journal entry is open
    const sync = () => {
      const locked = root.classList.contains("menu-open") || !!document.querySelector("dialog[open]");
      locked ? lenis.stop() : lenis.start();
    };
    new MutationObserver(sync).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["class"] });
  }

  /* ---------- 2. Split headlines into masked words ---------- */
  const splitWords = (el) => {
    if (el.dataset.split) return;
    el.dataset.split = "1";
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words.map((w, i) =>
      `<span class="w" aria-hidden="true"><span style="transition-delay:${(i * 0.045).toFixed(3)}s">${w}</span></span>`
    ).join(" ");
  };
  document.querySelectorAll(".hero h1, main section h2").forEach((h) => {
    splitWords(h);
    h.setAttribute("data-reveal", "words");
  });

  /* ---------- 3. Tag everything else ---------- */
  const tag = (sel, type, stagger = 0) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.setAttribute("data-reveal", type);
      if (stagger) el.style.setProperty("--d", `${(i % 4) * stagger}s`);
    });
  };
  tag(".hero__lede", "fade");
  tag(".about__body > p, .mck__head p, .name .grid > div:last-child > p, .comm__head p, .jrnl__head p", "fade");
  tag(".pillars", "rule");
  tag(".pillars li", "fade", 0.08);
  tag(".facts", "rule");
  tag(".facts > div", "fade", 0.08);
  tag(".uses li", "fade", 0.06);
  tag(".name__years", "fade");
  tag(".timeline", "rule");
  tag(".timeline li", "fade", 0.07);
  tag(".entry", "fade", 0.1);
  tag(".jrnl__list", "rule");
  tag(".faq details", "fade", 0.05);
  tag(".visit__cols > div", "fade", 0.07);
  tag(".mck__photo, .visit__photo", "image");
  tag(".mosaic", "mosaic");
  document.querySelectorAll(".mosaic img").forEach((img, i) => img.style.setProperty("--d", `${i * 0.09}s`));

  /* ---------- 4. Reveal on enter ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
      if (en.target.matches(".facts")) countUp(en.target);
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (el.closest(".hero")) return; // hero runs on load
    io.observe(el);
  });

  // hero choreography: words rise while the facade builds
  requestAnimationFrame(() => setTimeout(() => {
    document.querySelectorAll(".hero [data-reveal]").forEach((el) => el.classList.add("in"));
  }, 120));

  /* ---------- 5. Count-ups ---------- */
  function countUp(scope) {
    scope.querySelectorAll("dd").forEach((dd) => {
      const node = dd.firstChild;
      if (!node || node.nodeType !== 3) return;
      const raw = node.textContent.trim();
      const target = parseInt(raw.replace(/,/g, ""), 10);
      if (!target || raw.length === 4) return; // leave years as written
      const comma = raw.includes(",");
      const t0 = performance.now(), dur = 1600;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const v = Math.round(target * EASE(p));
        node.textContent = comma ? v.toLocaleString("en-US") : String(v);
        if (p < 1) requestAnimationFrame(step);
      };
      node.textContent = "0";
      requestAnimationFrame(step);
    });
  }

  /* ---------- 6. Scroll-linked: parallax, header, progress ---------- */
  const nav = document.querySelector(".nav");
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  nav.appendChild(bar);

  const parallax = [...document.querySelectorAll(".mck__photo img, .visit__photo img")];
  let lastY = window.scrollY, ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? (y / max).toFixed(4) : 0})`;

    // header: hide going down, return going up
    if (!root.classList.contains("menu-open")) {
      const down = y > lastY + 2, up = y < lastY - 2;
      if (down && y > 420) nav.classList.add("nav--hide");
      else if (up || y < 120) nav.classList.remove("nav--hide");
    }
    nav.classList.toggle("nav--scrolled", y > 24);
    lastY = y;

    // parallax
    const vh = innerHeight;
    parallax.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const prog = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
      img.style.setProperty("--py", `${(prog * -6).toFixed(3)}%`);
    });
    ticking = false;
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  if (lenis) lenis.on("scroll", request); else addEventListener("scroll", request, { passive: true });
  addEventListener("resize", request);
  onScroll();
})();
