/*
  DAMORPH — WORK DATA
  ---------------------------------------------------------------
  One entry per project, NEWEST FIRST. The home page slider shows
  the first 10. Each project opens at work.html#<slug>.

  Project fields
    slug      url name, lowercase-with-hyphens (unique)
    title     project name
    client    client name
    year      "2026"
    tags      ["Branding", "Film"]
    summary   one line for the slider card
    cover     { img, w, h, alt }  — slider card + top of the case page
              or { pattern: "waves" } for a drawn placeholder
    preview   optional muted MP4 that plays on the slider card
    hero      optional { video, poster } — film at the top of the case page
    facts     [ ["Client", "…"], ["Year", "…"], … ]
    blocks    the case study, in order. Types:
      { type:"text", title:"optional", body:["paragraph", "paragraph"], lead:true }
      { type:"image", img, w, h, alt, caption, size:"full" | "wide" | "inset" }
      { type:"gallery", items:[ { img, w, h, alt }, … ], caption }
      { type:"video", src:"video/film.mp4", poster, caption, size }   self-hosted MP4
      { type:"video", youtube:"VIDEO_ID", caption }                    or YouTube
      { type:"video", vimeo:"VIDEO_ID", caption }                      or Vimeo
    sample    true marks a template slot (shown with a "Sample" label)
*/
window.DAMORPH_WORK = [
  {
    slug: "the-echo-of-alula",
    title: "The Echo of AlUla",
    client: "Royal Commission for AlUla",
    year: "2019",
    tags: ["Naming", "Branding", "Event"],
    summary: "Naming and branding for a student summit held across the USA and the UK.",
    cover: { img: "img/echo-of-alula.webp", w: 1688, h: 690, alt: "The Echo of AlUla summit identity over AlUla's rock formations at night" },
    preview: "video/echo-of-alula-sample.mp4",
    hero: { video: "video/echo-of-alula-sample.mp4", poster: "img/echo-of-alula-film-poster.webp" },
    facts: [["Client", "Royal Commission for AlUla"], ["Year", "2019"], ["Services", "Naming, brand identity"], ["Held in", "USA · UK"]],
    blocks: [
      { type: "text", lead: true, body: ["Complete naming and branding for The Echo of AlUla, a student summit held across the USA and the UK in 2019."] },
      { type: "image", img: "img/echo-of-alula.webp", w: 1688, h: 690, alt: "Key visual for The Echo of AlUla", caption: "Key visual", size: "full" },
      { type: "text", title: "A name that carries a place", body: ["In English and in Arabic, صدى العلا, the name frames the summit as AlUla's voice heard far beyond the oasis."] },
      { type: "gallery", caption: "Bilingual wordmark, and the echo lines as a graphic system.", items: [
        { img: "img/echo-wordmark.webp", w: 860, h: 360, alt: "Bilingual Echo of AlUla wordmark" },
        { img: "img/echo-lines.webp", w: 1000, h: 400, alt: "Gold echo lines on plum" }
      ] },
      { type: "text", title: "Lines that echo", body: ["Fine gold lines step out from the wordmark like a sound wave, set against AlUla's sandstone and night sky."] },
      { type: "video", src: "video/echo-of-alula-sample.mp4", poster: "img/echo-of-alula-film-poster.webp", caption: "Sample film made from the key visual. Replace with the summit film.", size: "wide" }
    ]
  },
  {
    slug: "indomie-social-media",
    title: "Indomie social media",
    client: "Indomie",
    year: "",
    tags: ["Content", "Social media"],
    summary: "Social posts, stories and animations, including a back-to-school series.",
    cover: { img: "img/indomie-back-to-school.webp", w: 1280, h: 720, alt: "Indomie back-to-school social content" },
    facts: [["Client", "Indomie"], ["Services", "Content, social media"], ["Formats", "Posts, stories, animations"]],
    blocks: [
      { type: "text", lead: true, body: ["A collection of creative content for Indomie: social media posts, stories and animations."] },
      { type: "image", img: "img/indomie-back-to-school.webp", w: 1280, h: 720, alt: "Indomie back-to-school content grid", size: "full" },
      { type: "gallery", caption: "Back-to-school series.", items: [
        { img: "img/indomie-panel-bag.webp", w: 512, h: 480, alt: "School bag episode" },
        { img: "img/indomie-panel-host.webp", w: 512, h: 480, alt: "Series host" }
      ] }
    ]
  },
  {
    slug: "golden-chicken",
    title: "Golden Chicken",
    client: "Golden Chicken",
    year: "",
    tags: ["Campaign"],
    summary: "A character-driven back-to-school campaign, and the brand on the road.",
    cover: { img: "img/golden-chicken.webp", w: 1400, h: 700, alt: "Golden Chicken branded delivery truck" },
    facts: [["Client", "Golden Chicken"], ["Services", "Campaign"]],
    blocks: [
      { type: "text", lead: true, body: ["A character-driven back-to-school campaign, made to spark imagination and attract young audiences."] },
      { type: "image", img: "img/golden-chicken.webp", w: 1400, h: 700, alt: "Golden Chicken delivery truck", size: "full" },
      { type: "image", img: "img/golden-chicken-box.webp", w: 990, h: 465, alt: "Truck box with packaging and roast chicken", caption: "“Your creativity has no limit.” إبداعك ماله حدود", size: "inset" }
    ]
  }
];

/* Seven template slots so the slider shows its full run of 10. Replace with real projects. */
["waves", "steps", "rays", "grid", "echo", "zig", "horizon"].forEach(function (p, i) {
  var n = i + 4;
  window.DAMORPH_WORK.push({
    slug: "sample-" + n,
    title: "Project title",
    client: "Client name",
    year: "",
    tags: ["Category"],
    summary: "Sample slot. Replace with a real project.",
    cover: { pattern: p },
    sample: true,
    facts: [["Client", "Client name"], ["Year", "—"], ["Services", "—"]],
    blocks: [
      { type: "text", lead: true, body: ["This is a sample slot. Add the project to projects.js with a cover, a one-line summary and any mix of text, image, gallery and video blocks."] },
      { type: "placeholder", label: "Image or film" }
    ]
  });
});

/* Drawn covers for projects without an image (red lines, no fills). */
window.DAMORPH_PATTERN = function (kind) {
  var W = 1600, H = 1000, g = "", k, x, d, s;
  if (kind === "waves") for (k = 0; k < 28; k++) { d = ""; for (x = 0; x <= W; x += 20) d += (x ? "L" : "M") + x + "," + (60 + k * 33 + 26 * Math.sin(x * 0.006 + k * 0.42)).toFixed(1); g += '<path d="' + d + '"/>'; }
  if (kind === "steps") for (k = 0; k < 22; k++) { s = 30 + k * 34; g += '<polyline points="0,' + (H - s) + " " + (W * 0.3) + "," + (H - s) + " " + (W * 0.3) + "," + (H - s * 0.6) + " " + (W * 0.65) + "," + (H - s * 0.6) + " " + (W * 0.65) + "," + (H - s * 0.3) + " " + W + "," + (H - s * 0.3) + '"/>'; }
  if (kind === "rays") for (k = 0; k < 48; k++) { var a = k / 48 * Math.PI; g += '<line x1="' + W / 2 + '" y1="' + H + '" x2="' + (W / 2 + Math.cos(a) * 1400).toFixed(0) + '" y2="' + (H - Math.sin(a) * 1400).toFixed(0) + '"/>'; }
  if (kind === "grid") { for (k = 0; k <= 24; k++) { x = W / 2 + (k - 12) * 160; g += '<line x1="' + (W / 2 + (k - 12) * 30) + '" y1="420" x2="' + x + '" y2="' + H + '"/>'; } for (k = 0; k < 14; k++) { var y = 420 + Math.pow(k / 13, 2) * 580; g += '<line x1="0" y1="' + y.toFixed(0) + '" x2="' + W + '" y2="' + y.toFixed(0) + '"/>'; } }
  if (kind === "echo") for (k = 1; k <= 24; k++) { s = k * 60; g += '<rect x="' + (W / 2 - s / 2) + '" y="' + (H / 2 - s / 2 * 0.62) + '" width="' + s + '" height="' + (s * 0.62).toFixed(0) + '" transform="rotate(' + k * 2 + " " + W / 2 + " " + H / 2 + ')"/>'; }
  if (kind === "zig") for (k = 0; k < 18; k++) { d = ""; var am = 8 + k * 2.4; for (x = 0; x <= W; x += 50) d += x + "," + (70 + k * 50 + ((x / 50) % 2 ? am : -am)).toFixed(1) + " "; g += '<polyline points="' + d + '"/>'; }
  if (kind === "horizon") for (k = 0; k < 30; k++) { var yy = 500 + Math.pow(k / 29, 1.8) * 500 * (k % 2 ? 1 : -1) * 0.9; g += '<line x1="0" y1="' + yy.toFixed(0) + '" x2="' + W + '" y2="' + yy.toFixed(0) + '"/>'; }
  return '<svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2" vector-effect="non-scaling-stroke">' + g + "</g></svg>";
};
