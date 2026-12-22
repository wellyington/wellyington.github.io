(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. Language
     Spanish lives in index.html and is read from there into the dictionary.
     English lives here. T.es below only holds strings that are not in the page.
     ------------------------------------------------------------------ */
  var PHONE = "34646731421";
  var T = {
    es: {
      play: "Reanudar animación", close: "Cerrar",
      waHello: "Hola Julia, me gustaría pedir una primera consulta.",
      waIntro: "Hola Julia, te escribo desde tu página web.",
      waName: "Nombre", waReach: "Contacto", waTopic: "Asunto",
      errName: "Escribe tu nombre.",
      errReach: "Escribe un correo o un teléfono válido para poder responderte.",
      errMsg: "Escribe unas líneas sobre tu consulta."
    },
    en: {
      title: "Julia Crespo Biehler | Family Lawyer in Málaga",
      desc: "Family lawyer in Málaga, Spain. Family law, international families, family-related criminal law and gender-based violence. Close, personal attention in English and Spanish.",
      skip: "Skip to content",
      navLabel: "Main", logoAlt: "Crespo Biehler, lawyer", langLabel: "Language",
      menu: "Menu", close: "Close", navAreas: "Practice areas", navMethod: "How I work", navAbout: "About Julia", navFaq: "Questions", navContact: "Contact",
      heroRole: "Family Lawyer in Málaga",
      hl1: "International families", hl2: "Close, personal attention", hl3: "English spoken",
      ctaConsult: "Request a first consultation", opensWa: " (opens WhatsApp)", ctaAreas: "Practice areas",
      pause: "Pause animation", play: "Resume animation",
      areasTitle: "Practice areas",
      areasIntro: "Every family arrives with a different story. These are the matters I can help you with.",
      a1Title: "Family Law",
      a1Text: "When life at home changes and what comes next needs to be put in order, above all if there are children.",
      a1i1: "Divorce", a1i2: "Custody", a1i3: "Visitation arrangements", a1i4: "Maintenance and child support", a1i5: "Changes to existing court measures",
      a2Title: "International Families",
      a2Text: "When one family involves more than one country, more than one language or more than one law.",
      a2i1: "International divorce", a2i2: "International child abduction", a2i3: "Recognition of foreign judgments",
      a2Note: "In English and in Spanish.",
      a3Title: "Family Criminal Law and Gender-Based Violence",
      a3Text: "When being safe comes first, and you need to understand calmly which steps exist.",
      a3i1: "Protection", a3i2: "Restraining orders", a3i3: "Support throughout the process",
      altFamily: "A family's hands together, with a child's hand among them", altIntl: "Open passport with stamps from several countries",
      altCalm: "Window light on a pale wall", altJulia: "Julia Crespo Biehler, smiling, seated at a table in a bright office",
      methodTitle: "How I work",
      methodIntro: "From the first day you will know where you stand and what comes next.",
      s1Title: "First consultation", s1Text: "You tell me what is happening and I listen. No obligation.",
      s2Title: "A clear strategy", s2Text: "You receive your options and the costs in writing, before you decide anything.",
      s3Title: "By your side", s3Text: "You speak directly with me, not with a call centre.",
      aboutTitle: "About Julia",
      aboutLead: "I am a lawyer in Málaga and I work with families, including those who live between two countries.",
      aboutText: "My attention is close and personal: you deal with me from beginning to end, in English or in Spanish, and I explain each step in words that make sense.",
      aboutReg: "Registered lawyer no. 5757, Málaga Bar Association (Ilustre Colegio de Abogados de Málaga).",
      faqTitle: "Frequently asked questions",
      q1: "Is there a charge for the first consultation?", r1: "Ask me and I will confirm it before you book, so you know in advance.",
      q2: "Do you work in English?", r2: "Yes. You can write and speak to me in English or in Spanish, whichever is more comfortable for you.",
      q3: "Where is the office?", r3: "In the city of Málaga: Avenida Manuel Agustín Heredia 2, 5º2, 29001 Málaga.", map: "View on the map",
      q4: "Can the first meeting be a video call?", r4: "Tell me when you write, along with where you would be calling from, and I will confirm how we can do it.",
      contactTitle: "Contact",
      contactLead: "Write to me whenever suits you. A few lines are enough to begin.",
      lPhone: "Phone and WhatsApp", lEmail: "Email", lOffice: "Office",
      formTitle: "Tell me what is happening",
      fName: "Name", fReach: "Email or phone", fTopic: "Subject (optional)", fMsg: "Message",
      fSubmit: "Open in WhatsApp",
      fNote: "WhatsApp will open with your message already written. Nothing is sent until you send it from there.",
      danger: "If you are in danger, call",
      footReg: "Registered lawyer no. 5757, Ilustre Colegio de Abogados de Málaga", toTop: "Back to top", footNav: "Footer",
      waHello: "Hello Julia, I would like to request a first consultation.",
      waIntro: "Hello Julia, I am writing from your website.",
      waName: "Name", waReach: "Contact", waTopic: "Subject",
      errName: "Enter your name.",
      errReach: "Enter a valid email or phone number so I can reply.",
      errMsg: "Write a few lines about your question."
    }
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var metaDesc = $('meta[name="description"]');
  var lang = "es";
  var calm = matchMedia("(prefers-reduced-motion: reduce)");
  var moves = !calm.matches;
  window.siteReady = true;

  T.es.title = document.title;
  T.es.desc = metaDesc.content;
  $$("[data-i18n]").forEach(function (el) { T.es[el.dataset.i18n] = el.textContent; });
  $$("[data-i18n-alt]").forEach(function (el) { T.es[el.dataset.i18nAlt] = el.alt; });
  $$("[data-i18n-label]").forEach(function (el) { T.es[el.dataset.i18nLabel] = el.getAttribute("aria-label"); });

  function t(k) { return T[lang][k]; }
  function wa(text) { return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text); }

  function setLang(next) {
    lang = next === "en" ? "en" : "es";
    document.documentElement.lang = lang;
    document.title = t("title");
    metaDesc.content = t("desc");
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-label]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });
    $$("[data-i18n-alt]").forEach(function (el) { el.alt = t(el.dataset.i18nAlt); });
    $$("[data-wa]").forEach(function (el) { el.href = wa(t("waHello")); });
    $$("[data-err]").forEach(function (el) { if (el.textContent) el.textContent = t(el.dataset.err); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
  }

  $$("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.lang === lang) return;
      setLang(b.dataset.lang);
      // The words change at once; the new ones fade in. Buttons are left alone.
      if (moves && b.animate) $$("[data-i18n]").forEach(function (el) {
        if (!el.closest("button, .btn")) el.animate([{ opacity: 0 }, {}], { duration: 600, easing: "ease-out" });
      });
      try { localStorage.setItem("lang", b.dataset.lang); } catch (e) {}
    });
  });

  // ?lang=en gives a shareable English link; otherwise the visitor's last choice; otherwise Spanish.
  var wanted = new URLSearchParams(location.search).get("lang");
  if (!wanted) { try { wanted = localStorage.getItem("lang"); } catch (e) {} }
  if (wanted === "en") setLang("en");

  /* ------------------------------------------------------------------
     Navigation: full-screen menu, eased scrolling, current section
     ------------------------------------------------------------------ */
  var bar = $(".top"), menuBtn = $(".menu"), menuLabel = $("span", menuBtn), menu = $("#menu"), behind = $$("main, .foot, .skip");
  function isOpen() { return menu.classList.contains("open"); }
  function openMenu(on) {
    menu.classList.toggle("open", on);
    document.documentElement.classList.toggle("menu-open", on);
    menuBtn.setAttribute("aria-expanded", String(on));
    menuLabel.dataset.i18n = on ? "close" : "menu";
    menuLabel.textContent = t(menuLabel.dataset.i18n);
    behind.forEach(function (el) { el.inert = on; });
  }
  menuBtn.addEventListener("click", function () { openMenu(!isOpen()); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) { openMenu(false); menuBtn.focus(); }
  });
  matchMedia("(min-width: 60rem)").addEventListener("change", function () { if (isOpen()) openMenu(false); });

  var gliding = 0;
  function stopGlide() { if (gliding) { cancelAnimationFrame(gliding); gliding = 0; } }
  ["wheel", "touchstart", "keydown", "mousedown"].forEach(function (n) { addEventListener(n, stopGlide, { passive: true }); });
  function ease(p) { return p < 0.5 ? 8 * p * p * p * p : 1 - Math.pow(-2 * p + 2, 4) / 2; }
  function glideTo(el, now) {
    stopGlide();
    var goal = function () { return el.id === "inicio" ? 0 : Math.max(0, Math.min(el.getBoundingClientRect().top + scrollY - bar.offsetHeight + 1, document.documentElement.scrollHeight - innerHeight)); };
    if (now || !moves) { scrollTo(0, goal()); return; }
    var from = scrollY, start = performance.now();
    var time = Math.min(1500, 750 + Math.abs(goal() - from) * 0.16);
    gliding = requestAnimationFrame(function step(ts) {
      var p = Math.min(1, Math.max(0, (ts - start) / time));
      scrollTo(0, from + (goal() - from) * ease(p));
      gliding = p < 1 ? requestAnimationFrame(step) : 0;
    });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var el = document.getElementById(a.getAttribute("href").slice(1));
    if (!el) return;
    e.preventDefault();
    var fromMenu = isOpen();
    if (fromMenu) openMenu(false);
    glideTo(el, fromMenu); // from the menu: arrive first, then the curtain lifts
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    try { history.pushState(null, "", a.getAttribute("href")); } catch (err) { /* embedded previews */ }
  });

  function onScroll() { bar.classList.toggle("stuck", scrollY > 8); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if ("IntersectionObserver" in window) {
    var links = $$(".top__nav a");
    var here = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var a = links.filter(function (l) { return l.getAttribute("href") === "#" + e.target.id; })[0];
        if (a) e.isIntersecting ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -54% 0px" });
    $$("main > section").forEach(function (sec) { here.observe(sec); });

    var show = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add("in"); show.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.01 });
    $$("[data-reveal]").forEach(function (el) { show.observe(el); });
  } else document.documentElement.classList.remove("motion-ok");

  /* FAQ: answers open and close at their own height */
  $$(".faq details").forEach(function (d) {
    var q = $("summary", d), run = null;
    q.addEventListener("click", function (e) {
      if (!moves || !d.animate) return;
      e.preventDefault();
      var from = d.offsetHeight, closing = d.open && !d.classList.contains("closing");
      if (run) run.cancel();
      d.classList.toggle("closing", closing);
      if (!closing) d.open = true;
      var edge = d.offsetHeight - d.clientHeight;
      var to = closing ? q.offsetHeight + edge : d.offsetHeight;
      run = d.animate({ height: [from + "px", to + "px"] }, { duration: 550, easing: "cubic-bezier(.65, 0, .35, 1)" });
      run.onfinish = function () { if (closing) { d.open = false; d.classList.remove("closing"); } run = null; };
    });
  });

  /* ------------------------------------------------------------------
     2. Form: builds a WhatsApp message. Nothing is stored or sent from here.
     ------------------------------------------------------------------ */
  var form = $("#form");
  function valid(input) {
    var v = input.value.trim();
    if (input.name === "reach") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
        (/^[+\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 7);
    }
    return v.length > 0;
  }
  function check(input) {
    var ok = valid(input), err = $("#" + input.getAttribute("aria-describedby"));
    input.setAttribute("aria-invalid", String(!ok));
    err.textContent = ok ? "" : t(err.dataset.err);
    return ok;
  }
  var required = $$("[required]", form);
  required.forEach(function (i) {
    i.addEventListener("input", function () { if (i.getAttribute("aria-invalid") === "true") check(i); });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = required.filter(function (i) { return !check(i); });
    if (bad.length) { bad[0].focus(); return; }
    var f = form.elements, topic = f.topic.value.trim();
    var lines = [t("waIntro"), "", t("waName") + ": " + f.name.value.trim(), t("waReach") + ": " + f.reach.value.trim()];
    if (topic) lines.push(t("waTopic") + ": " + topic);
    lines.push("", f.msg.value.trim());
    var a = document.createElement("a");
    a.href = wa(lines.join("\n")); a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ------------------------------------------------------------------
     3. The thread: two strands, tangled, that settle into two calm parallel lines.
     One function draws the hero (SVG still + Three.js) and the three steps.
     k = 1 tangled, k = 0 settled.
     ------------------------------------------------------------------ */
  var TAU = Math.PI * 2;
  function ss(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }

  // o: { W, y, cx, R, Ry, gap, wave }  returns [x, y, depth]
  function strand(i, u, k, time, o) {
    var p = i * 2.1, c = o.cx;
    var env = ss(0.1, 0.36, u) * (1 - ss(0.64, 0.9, u)) * k;
    var held = c * ss(0, 0.42, u) + (1 - c) * ss(0.58, 1, u);
    var x = u + (held - u) * Math.min(1, k * 1.15);
    var d = time * 0.12;
    var dx = 0.7 * Math.sin(TAU * 5.4 * u + p + d) + 0.42 * Math.sin(TAU * 1.9 * u + p * 1.7 - d);
    var dy = 0.66 * Math.cos(TAU * 5.4 * u + p + d) + 0.4 * Math.sin(TAU * 2.6 * u + p * 1.3 + d * 1.4);
    var dz = Math.sin(TAU * 3.7 * u + p * 2.3);
    var drift = o.wave * (1 - 0.6 * k) * Math.sin(TAU * 1.15 * u + d * 2.2 + i * 0.35);
    return [x * o.W + dx * o.R * env, o.y + (i ? o.gap : -o.gap) + dy * o.Ry * env + drift, dz * env];
  }

  function path(i, k, o) {
    var s = "", n = 320, q;
    for (var j = 0; j <= n; j++) { q = strand(i, j / n, k, 0, o); s += (j ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }
    return s;
  }

  // Updates the two paths in place, so a drawing in progress is not restarted.
  function drawInto(svg, k, o) {
    if (!svg.firstChild) svg.innerHTML = '<path class="thread" pathLength="1"/><path class="thread" pathLength="1"/>';
    svg.children[0].setAttribute("d", path(0, k, o));
    svg.children[1].setAttribute("d", path(1, k, o));
  }

  $$(".steps svg").forEach(function (svg) {
    var k = parseFloat(svg.dataset.k), o = { W: 400, y: 95, cx: 0.42, R: 84, Ry: 66, gap: 5, wave: 0 };
    drawInto(svg, k, o);
  });

  var hero = $(".hero"), art = $(".hero__art"), still = $("svg", art), band = $(".hero__band"), motion = $(".motion");
  var geo;
  function measure() {
    var h = hero.getBoundingClientRect(), b = band.getBoundingClientRect();
    var wide = h.width >= 960;
    var Ry = wide ? Math.min(h.height * 0.225, 195, b.height * 0.55) : b.height * 0.36;
    geo = {
      W: h.width, H: h.height, y: b.top - h.top + b.height * (wide ? 0.42 : 0.5),
      cx: wide ? 0.8 : 0.56, Ry: Ry, R: Math.min(Ry * 1.15, h.width * (wide ? 0.145 : 0.3)),
      gap: wide ? 9 : 5, wave: wide ? 20 : 8
    };
  }
  // Scrolling away from the hero also loosens the knot.
  function pull() { return moves ? 1 - ss(0.04, 0.85, scrollY / (hero.offsetHeight || 1)) : 1; }
  function drawStill() {
    measure();
    still.setAttribute("viewBox", "0 0 " + geo.W + " " + geo.H);
    drawInto(still, pull(), geo);
  }
  drawStill();

  var redraw = drawStill, live = false, queued = false;
  addEventListener("scroll", function () {
    if (live || !moves || queued || scrollY > hero.offsetHeight) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; drawInto(still, pull(), geo); });
  }, { passive: true });
  if ("ResizeObserver" in window) {
    var watch = new ResizeObserver(function () { redraw(); });
    watch.observe(hero); watch.observe(band); // the band also moves when fonts load or the language changes
  }
  else addEventListener("resize", function () { redraw(); });

  /* Three.js only where it earns its weight. Phones, reduced motion, data saver
     and browsers without WebGL keep the still drawing. */
  var big = matchMedia("(min-width: 60rem)");
  var saver = navigator.connection && navigator.connection.saveData;
  if (!calm.matches && big.matches && !saver) {
    var go = function () {
      import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js").then(animate).catch(function () { /* keep the still */ });
    };
    var idle = function () { "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 2000 }) : setTimeout(go, 400); };
    document.readyState === "complete" ? idle() : addEventListener("load", idle);
  }

  function animate(THREE) {
    var N = 900, SETTLE = 22; // points per strand, seconds to untangle
    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    var scene = new THREE.Scene();
    var cam = new THREE.OrthographicCamera(0, 1, 0, -1, 0.1, 100);
    cam.position.z = 50;

    // Each strand is a flat ribbon, plus a wider page-coloured one just behind it,
    // which opens a small gap wherever one thread passes over another.
    function ribbon(color, half, back) {
      var g = new THREE.BufferGeometry();
      var pos = new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3).setUsage(THREE.DynamicDrawUsage);
      var idx = [];
      for (var j = 0; j < N; j++) { var a = j * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      g.setAttribute("position", pos); g.setIndex(idx);
      var m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: color, side: THREE.DoubleSide }));
      m.frustumCulled = false; scene.add(m);
      return { pos: pos, half: half, back: back };
    }
    var strands = ["#339989", "#7DE2D1"].map(function (c) { return [ribbon(c, 0.95, 0), ribbon("#FFFAFB", 4.5, 2)]; });
    var pts = new Float32Array((N + 1) * 3);

    function render(time) {
      var k = Math.min(1 - ss(1.2, SETTLE, time), pull());
      strands.forEach(function (pair, i) {
        var j, q;
        for (j = 0; j <= N; j++) { q = strand(i, j / N, k, time, geo); pts[j * 3] = q[0]; pts[j * 3 + 1] = -q[1]; pts[j * 3 + 2] = q[2] * 20; }
        pair.forEach(function (r) {
          for (j = 0; j <= N; j++) {
            var a = Math.max(0, j - 1) * 3, b = Math.min(N, j + 1) * 3;
            var tx = pts[b] - pts[a], ty = pts[b + 1] - pts[a + 1], l = Math.hypot(tx, ty) || 1;
            var w = r.half * (r.back ? 1 : 1 + pts[j * 3 + 2] * 0.016), nx = -ty / l * w, ny = tx / l * w, x = pts[j * 3], y = pts[j * 3 + 1], z = pts[j * 3 + 2] - r.back;
            r.pos.setXYZ(j * 2, x + nx, y + ny, z); r.pos.setXYZ(j * 2 + 1, x - nx, y - ny, z);
          }
          r.pos.needsUpdate = true;
        });
      });
      renderer.render(scene, cam);
    }

    var time = 0, last = 0, raf = 0, paused = false, seen = true, ready = false;
    function size() {
      drawStill();
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(geo.W, geo.H, false);
      cam.right = geo.W; cam.bottom = -geo.H; cam.updateProjectionMatrix();
      render(time);
    }
    function frame(now) {
      time += Math.min(0.05, (now - last) / 1000); last = now;
      render(time); raf = requestAnimationFrame(frame);
    }
    function sync() {
      var run = ready && !paused && seen && !document.hidden && !calm.matches && big.matches;
      if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
      motion.hidden = !ready || calm.matches || !big.matches;
    }

    art.appendChild(renderer.domElement);
    redraw = size; size();
    // Let the drawing finish before the moving version takes over.
    setTimeout(function () { ready = live = true; render(0); art.classList.add("live"); sync(); }, Math.max(0, 2900 - performance.now()));
    renderer.domElement.addEventListener("webglcontextlost", function () {
      art.classList.remove("live"); live = false; paused = true; sync(); motion.hidden = true;
    });
    motion.addEventListener("click", function () {
      paused = !paused;
      motion.dataset.i18n = paused ? "play" : "pause";
      motion.textContent = t(motion.dataset.i18n);
      sync();
    });
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; sync(); }).observe(hero);
    document.addEventListener("visibilitychange", sync);
    calm.addEventListener("change", sync); big.addEventListener("change", sync);
    sync();
  }
})();
