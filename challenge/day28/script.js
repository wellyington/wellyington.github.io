(() => {
  const NS = "http://www.w3.org/2000/svg";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = { siding:"#2F4A3C", sidingD:"#22382D", glass:"#14211B", silver:"#AEB5B0", silverL:"#C9CEC9", lit:"#E8D9A6", brass:"#C6A24A", ground:"#18201B" };

  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  /* ---------- Facade: McKinney Center elevation ---------- */
  const svg = document.getElementById("facade");
  if (svg) {
    const W = 1400, GROUND = 430, FH = 62, FLOORS = 6;
    const L = 100, R = 100 + 85 * 11;            // main body
    const TW = 64;                       // stair tower width
    const BAY = 85;                      // silver grid spacing

    const defs = el("defs", {}, svg);
    const pat = el("pattern", { id:"ribs", width:8, height:6, patternUnits:"userSpaceOnUse" }, defs);
    el("rect", { width:8, height:6, fill:C.siding }, pat);
    el("rect", { y:5, width:8, height:1, fill:C.sidingD }, pat);
    const patT = el("pattern", { id:"ribsT", width:6, height:8, patternUnits:"userSpaceOnUse" }, defs);
    el("rect", { width:6, height:8, fill:C.sidingD }, patT);
    el("rect", { x:5, width:1, height:8, fill:"#1b2e24" }, patT);

    // ground & street
    el("rect", { x:0, y:GROUND, width:W, height:40, fill:C.ground }, svg);
    el("rect", { x:0, y:GROUND + 18, width:W, height:2, fill:"#3a443e" }, svg);
    for (let x = 20; x < W; x += 70) el("rect", { x, y:GROUND + 28, width:36, height:3, fill:"#59625c" }, svg);

    const floors = [];
    const panes = [];

    for (let i = 0; i < FLOORS; i++) {
      const y = GROUND - (i + 1) * FH;
      const g = el("g", { class:"floor" }, svg);
      floors.push(g);

      // siding
      el("rect", { x:L, y, width:R - L, height:FH, fill:"url(#ribs)" }, g);
      // continuous window band
      const wy = y + 20, wh = 24;
      el("rect", { x:L, y:wy, width:R - L, height:wh, fill:C.glass }, g);
      // panes between mullions
      for (let x = L + 4; x < R - 4; x += BAY / 2) {
        const w = Math.min(BAY / 2 - 4, R - 4 - x);
        const p = el("rect", { x, y:wy + 3, width:w, height:wh - 6, fill:C.lit, opacity:0 }, g);
        panes.push(p);
      }
      // silver vertical grid
      for (let x = L; x <= R; x += BAY) el("rect", { x:x - 2, y, width:4, height:FH, fill:C.silver }, g);
      // silver floor band
      el("rect", { x:L - 4, y:y + FH - 5, width:R - L + 8, height:5, fill:C.silverL }, g);
      if (i === FLOORS - 1) el("rect", { x:L - 8, y:y - 8, width:R - L + 16, height:10, fill:C.silverL }, g);

      // stair towers (east + west projections)
      [L - TW, R].forEach((tx) => {
        el("rect", { x:tx, y, width:TW, height:FH + (i === FLOORS - 1 ? 0 : 0), fill:"url(#ribsT)" }, g);
        el("rect", { x:tx + TW / 2 - 5, y:y + 10, width:10, height:FH - 20, fill:C.glass }, g);
        el("rect", { x:tx, y:y + FH - 3, width:TW, height:3, fill:C.silver }, g);
      });
      if (i === FLOORS - 1) {
        [L - TW, R].forEach((tx) => el("rect", { x:tx - 4, y:y - 26, width:TW + 8, height:26, fill:C.sidingD }, g));
      }
      // entrance on ground floor (southwest)
      if (i === 0) {
        el("rect", { x:L + BAY * 1 + 2, y:y + 20, width:BAY * 2 - 4, height:FH - 20, fill:C.glass }, g);
        el("rect", { x:L + BAY * 1 - 6, y:y + 14, width:BAY * 2 + 12, height:6, fill:C.brass }, g);
      }
    }


    const caps = {};
    document.querySelectorAll("[data-cap]").forEach((c) => (caps[c.dataset.cap] = c));

    const show = (g) => { g.style.opacity = 1; g.style.transform = "none"; };

    if (reduce) {
      floors.forEach(show);
      panes.forEach((p, i) => { if (((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 < .28) p.setAttribute("opacity", .9); });
      Object.values(caps).forEach((c) => c.classList.add("on"));
    } else {
      floors.forEach((g) => {
        g.style.opacity = 0;
        g.style.transform = "translateY(24px)";
        g.style.transition = "opacity .7s cubic-bezier(.2,.7,.2,1), transform .7s cubic-bezier(.2,.7,.2,1)";
      });
      const T = [200, 380, 560, 740, 1500, 1680];
      floors.forEach((g, i) => setTimeout(() => show(g), T[i]));
      setTimeout(() => caps["1974"]?.classList.add("on"), 1000);
      setTimeout(() => { caps["1981"]?.classList.add("on"); }, 1950);

      // evening: windows come on, then the landmark caption
      const order = panes.map((p, i) => i).filter((i) => ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 < .28).sort(() => Math.random() - .5);
      order.forEach((idx, k) => {
        const p = panes[idx];
        p.style.transition = "opacity .5s";
        setTimeout(() => p.setAttribute("opacity", .9), 2500 + k * 28);
      });
      setTimeout(() => caps["2026"]?.classList.add("on"), 2500 + order.length * 28 + 200);
    }
  }

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    const nav = document.querySelector(".nav");
    const set = (open) => {
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.hidden = !open;
      document.documentElement.classList.toggle("menu-open", open);
      requestAnimationFrame(() => nav.classList.toggle("nav--open", open));
      if (open) menu.querySelector("a")?.focus({ preventScroll: true });
    };
    matchMedia("(min-width: 1101px)").addEventListener("change", (e) => { if (e.matches) set(false); });
    toggle.addEventListener("click", () => set(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href"));
      e.preventDefault();
      set(false);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!target) return;
        if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.2 });
        else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", a.getAttribute("href"));
      }));
    });
    addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }

  /* ---------- Logo returns to the top (when smooth scroll is off) ---------- */
  document.querySelectorAll('a.brand[href="#top"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      if (window.__lenis) return; // motion.js handles it
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", location.pathname + location.search);
    });
  });

  /* ---------- Journal entries ---------- */
  document.querySelectorAll(".entry__open").forEach((btn) => {
    const dlg = document.getElementById(btn.dataset.entry);
    if (!dlg) return;
    btn.addEventListener("click", () => dlg.showModal());
    dlg.querySelector(".entry__close")?.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => btn.focus());
  });

  /* ---------- Sign-up ---------- */
  const form = document.querySelector(".sign__form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const msg = form.querySelector(".sign__msg");
      if (!input.checkValidity()) {
        msg.textContent = "Enter an email address like name@example.com.";
        msg.classList.add("err");
        input.focus();
        return;
      }
      msg.classList.remove("err");
      msg.textContent = "Signed up. Look out for our next update.";
      form.reset();
    });
  }
})();
