/*
  DAMORPH — LANGUAGE SWITCH (English / العربية)
  ---------------------------------------------------------------
  Any element with data-t="key" is translated when Arabic is on.
  Keys missing from AR simply stay in English, so translation can
  grow over time: add a key here and data-t="key" in the page.
  The choice is remembered in the visitor's browser.
*/
(function () {
  var AR = {
    /* navigation */
    navWhy: "لماذا دامورف", navDisc: "خدماتنا", navWork: "أعمالنا", navContact: "تواصل معنا",
    langBtn: "English", menuOpen: "القائمة",
    /* hero */
    heroK: "وكالة إبداعية — الرياض والفجيرة",
    heroH: "النسخة الأفضل القادمة من <em>علامتك.</em>",
    heroL: "وكالة متكاملة الخدمات في <strong>الهوية التجارية، والمحتوى، والإعلام الرقمي والتقليدي، والذكاء الاصطناعي</strong>. انطلقت من الخليج.",
    ctaStart: "ابدأ مشروعك", ctaWork: "شاهد أعمالنا", cue: "مرّر للتحوّل",
    /* why */
    whyK: "لماذا دامورف",
    whyH: "التطوّر لا يعني مواكبة الزمن فحسب، بل إلهام التغيير.",
    p1h: "تحت سقف واحد", p1: "من الاستراتيجية إلى الإعلام، فريق واحد.",
    p2h: "صُنع في الخليج", p2: "استوديوهات في الرياض والفجيرة.",
    p3h: "مدعوم بالذكاء الاصطناعي", p3: "محتوى وفيديو بالذكاء الاصطناعي، بحرفية بشرية.",
    /* disciplines */
    discK: "خدماتنا", discH: "ست تخصصات. فريق واحد متجدد الشكل.",
    "d_Branding": "الهوية التجارية", "d_Communication": "الاتصال", "d_Content": "المحتوى",
    "d_Digital media": "الإعلام الرقمي", "d_Traditional": "الإعلام التقليدي", "d_AI": "الذكاء الاصطناعي",
    /* work */
    workK: "أعمال مختارة", workH: "علامات حرّكناها.", viewCase: "عرض المشروع",
    nextK: "التالي", nextH: "علامتك، التالية.",
    navTeam: "الفريق", navClients: "العملاء",
    teamK: "الفريق", teamH: "الفريق وراء التحوّل.",
    teamL: "استراتيجيون ومصممون وصنّاع أفلام ورسامو حركة في استوديوهين، في الرياض والفجيرة.",
    c1h: "الاستراتيجية", c1: "التموضع والتسمية والقصة التي ترويها العلامة.",
    c2h: "التصميم والرسم", c2: "الهويات والتغليف والرسومات الخطية التي تراها هنا.",
    c3h: "الأفلام والتصوير", c3: "أفلام الحملات وتصوير المنتجات وقصص العلامات.",
    c4h: "الموشن والثلاثي الأبعاد", c4: "الرسوم المتحركة والتصميم ثلاثي الأبعاد والموشن جرافيك.",
    c5h: "المحتوى والتواصل الاجتماعي", c5: "منشورات وقصص ومجتمع، كل يوم.",
    c6h: "الرقمي والذكاء الاصطناعي", c6: "الإعلام الأدائي والأتمتة والمحتوى المصنوع بالذكاء الاصطناعي.",
    clientsK: "عملاؤنا", clientsH: "علامات تثق بالتحوّل.",
    /* showreel */
    navReel: "عرض الأعمال", reelK: "عرض الأعمال", reelH: "شاهد التحوّل.",
    /* journal */
    navJournal: "المجلة", journalK: "المجلة", journalH: "ملاحظات من التحوّل.",
    journalL: "أفكار وكواليس وقصص من استوديوهاتنا.", readStory: "اقرأ القصة",
    jc_Branding: "الهوية التجارية", jc_Animation: "الرسوم المتحركة", jc_AI: "الذكاء الاصطناعي",
    allStories: "كل القصص", nextStory: "القصة التالية", byline: "بقلم",
    "s_Culture & tourism": "الثقافة والسياحة", "s_Government services": "الخدمات الحكومية", "s_Food": "الأغذية",
    "s_Environment": "البيئة", "s_Paints": "الدهانات", "s_Bakery & coffee": "المخبوزات والقهوة", "s_Pet supplies": "مستلزمات الحيوانات الأليفة",
    /* contact */
    contactK: "تواصل معنا", contactH: "لنبدأ التحوّل.",
    briefQ: "ماذا نحوّل؟", fName: "الاسم", fCo: "الشركة", fMsg: "الرسالة",
    sendMail: "أرسل الموجز بالبريد", sendWa: "أرسل عبر واتساب",
    riyadh: "الرياض", fujairah: "الفجيرة",
    copy: "© 2026 دامورف",
    /* case study page */
    caseK: "دراسة حالة", nextProject: "المشروع التالي", allWork: "كل الأعمال",
    playFilm: "شغّل الفيلم", watchYT: "شاهد على يوتيوب", watchVimeo: "شاهد على فيميو",
    "f_Client": "العميل", "f_Year": "السنة", "f_Services": "الخدمات", "f_Held in": "أُقيم في",
    "f_Location": "الموقع", "f_Formats": "الصيغ", "f_Concept": "الفكرة", "f_Range": "المجموعة",
    "f_Slogan": "الشعار", "f_Tagline": "الشعار"
  };

  var KEY = "dm-lang", lang = "en";
  try { lang = localStorage.getItem(KEY) === "ar" ? "ar" : "en"; } catch (e) {}

  function apply() {
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    var els = document.querySelectorAll("[data-t]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i], k = el.getAttribute("data-t");
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === "ar" && AR[k] ? AR[k] : el.dataset.en;
    }
    var ph = document.querySelectorAll("[data-t-label]");
    for (var j = 0; j < ph.length; j++) {
      var p = ph[j], lk = p.getAttribute("data-t-label");
      if (p.dataset.enLabel === undefined) p.dataset.enLabel = p.getAttribute("aria-label") || "";
      p.setAttribute("aria-label", lang === "ar" && AR[lk] ? AR[lk] : p.dataset.enLabel);
    }
    var btns = document.querySelectorAll(".lang");
    for (var b = 0; b < btns.length; b++) {
      btns[b].innerHTML = lang === "ar" ? '<span class="l-long">English</span><span class="l-short">EN</span>' : "عربي";
      btns[b].setAttribute("lang", lang === "ar" ? "en" : "ar");
      btns[b].setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    }
  }

  function set(l) {
    lang = l === "ar" ? "ar" : "en";
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
    window.dispatchEvent(new CustomEvent("dm:lang", { detail: lang }));
  }

  window.DM_LANG = {
    get: function () { return lang; },
    set: set,
    apply: apply,
    t: function (k, en) { return lang === "ar" && AR[k] ? AR[k] : en; }
  };

  /* set direction before first paint to avoid a flash */
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lang");
    if (b) { e.preventDefault(); set(lang === "ar" ? "en" : "ar"); }
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
