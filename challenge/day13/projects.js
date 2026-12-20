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
    preview   optional MP4 that plays when a desktop visitor hovers the card
    sample    true marks a template slot (shown with a "Sample" label)

  Films hosted on the current Webflow site (cdn.prod.website-files.com)
  should be downloaded into video/ before that site is closed.
*/
window.DAMORPH_WORK = [
  {
    slug: "indomie-social-media",
    title: "Indomie social media",
    client: "Indomie",
    year: "",
    tags: ["Content creation"],
    summary: "Social media posts, stories and animations for Indomie.",
    cover: { img: "img/indomie-spicy.webp", w: 1200, h: 1200, alt: "Indomie Spicy Gourmet Noodles pack in flames" },
    facts: [["Client", "Indomie"], ["Services", "Content creation"], ["Formats", "Posts, stories, animations"]],
    blocks: [
      { type: "text", lead: true, body: ["A collection of creative content for Indomie: social media posts, stories and animations."] },
      { type: "image", img: "img/indomie-spicy.webp", w: 1200, h: 1200, alt: "Indomie Spicy Gourmet Noodles key visual", caption: "Spicy Gourmet Noodles", size: "inset" }
    ]
  },
  {
    slug: "gov-sa",
    title: "GOV.SA animation",
    client: "GOV.SA",
    year: "",
    tags: ["Animation"],
    summary: "Animation for GOV.SA, the Unified Government Services platform.",
    cover: { img: "img/gov-sa.webp", w: 1600, h: 900, alt: "GOV.SA Unified Government Services logo" },
    facts: [["Client", "GOV.SA"], ["Services", "Animation"]],
    blocks: [
      { type: "text", lead: true, body: ["An animation for GOV.SA, the Unified Government Services platform (الخدمات الحكومية الموحدة)."] },
      { type: "image", img: "img/gov-sa.webp", w: 1600, h: 900, alt: "GOV.SA logo frame from the animation", caption: "Frame from the animation", size: "wide" }
    ]
  },
  {
    slug: "the-echo-of-alula",
    title: "The Echo of AlUla",
    client: "Royal Commission for AlUla",
    year: "2019",
    tags: ["Naming", "Branding", "Event"],
    summary: "Naming and branding for a student summit held across the UK and the USA.",
    cover: { img: "img/echo-of-alula.webp", w: 1688, h: 690, alt: "The Echo of AlUla summit identity over AlUla's rock formations at night" },
    preview: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F67e95fcce2ee3679ea2d7ee5_Project-header-transcode.mp4",
    hero: { video: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F67e95fcce2ee3679ea2d7ee5_Project-header-transcode.mp4" },
    facts: [["Client", "Royal Commission for AlUla"], ["Year", "2019"], ["Services", "Naming, visual identity, print, venue and transport graphics"], ["Held in", "UK · USA"]],
    blocks: [
      { type: "text", lead: true, body: ["For the Royal Commission for AlUla's scholarship initiative, Damorph created the complete naming and branding for the Echo of AlUla Student Summit, held across the UK and the USA in 2019."] },
      { type: "image", img: "img/echo-of-alula.webp", w: 1688, h: 690, alt: "Key visual for The Echo of AlUla", caption: "Key visual", size: "full" },
      { type: "text", title: "An echo of home", body: ["Inspired by AlUla's landscape and heritage, the name casts the students as cultural ambassadors: an echo of their homeland abroad. In Arabic, صدى العلا."] },
      { type: "gallery", caption: "Bilingual wordmark, and the echo lines as a graphic system.", items: [
        { img: "img/echo-wordmark.webp", w: 860, h: 360, alt: "Bilingual Echo of AlUla wordmark" },
        { img: "img/echo-lines.webp", w: 1000, h: 400, alt: "Gold echo lines on plum" }
      ] },
      { type: "text", title: "From print to venue", body: ["The identity ran through print collateral and venue and transport graphics, in line with RCU's vision to empower local youth in archaeology, tourism and agriculture, as part of Saudi Vision 2030."] }
    ]
  },
  {
    slug: "golden-chicken-back-to-school",
    title: "Golden Chicken back to school",
    client: "Golden Chicken KSA",
    year: "",
    tags: ["Campaign", "Animation", "Social media"],
    summary: "A character-driven back-to-school campaign that sparks imagination in young audiences.",
    cover: { img: "img/golden-chicken.webp", w: 1400, h: 700, alt: "Golden Chicken branded delivery truck" },
    facts: [["Client", "Golden Chicken KSA"], ["Services", "Campaign, animated film, social media competition"]],
    blocks: [
      { type: "text", lead: true, body: ["A playful back-to-school campaign built on custom-illustrated characters and one insight: every child behaves differently, and there is a Golden Chicken product to match."] },
      { type: "video", youtube: "9piEc2eC07M", poster: "img/golden-chicken.webp", caption: "The animated film", size: "wide" },
      { type: "text", title: "Their Behavior Makes You Win", body: ["The film brings these personalities to life and puts product variety and innovation front and centre. The campaign continued as a social media competition in which mothers answered fun questions with emojis, drawing strong participation and community engagement."] },
      { type: "video", src: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F686f9bfba545005c9dd60d69_Competition%20Layouts-transcode.mp4", poster: "img/golden-chicken-box.webp", caption: "Competition layouts", size: "inset" },
      { type: "image", img: "img/golden-chicken.webp", w: 1400, h: 700, alt: "Golden Chicken truck", caption: "“Your creativity has no limit.” إبداعك ماله حدود", size: "full" }
    ]
  },
  {
    slug: "sepco",
    title: "SEPCO corporate communication",
    client: "SEPCO Environment",
    year: "",
    tags: ["Campaign", "Corporate communication"],
    summary: "“The Guardians of Earth”: giving a voice to the elements SEPCO protects.",
    cover: { img: "img/sepco.webp", w: 1200, h: 800, alt: "SEPCO campaign posters with speech bubbles made of clouds, water and earth" },
    facts: [["Client", "SEPCO Environment"], ["Services", "Corporate communication, campaign"], ["Concept", "The Guardians of Earth"]],
    blocks: [
      { type: "text", lead: true, body: ["SEPCO Environment is an innovative waste management company with integrated environmental solutions, established to play a vital role in development and quality of life in Saudi Arabia."] },
      { type: "image", img: "img/sepco.webp", w: 1200, h: 800, alt: "SEPCO campaign poster series", size: "wide" },
      { type: "text", title: "The Guardians of Earth", body: ["Damorph built SEPCO's corporate communication around one concept, The Guardians of Earth, drawn as a speech bubble that gives a voice to the elements connected to the company's work: sky, sea, land and water."] },
      { type: "gallery", items: [
        { img: "img/sepco-sky.webp", w: 490, h: 408, alt: "Cloud speech bubble poster" },
        { img: "img/sepco-drop.webp", w: 400, h: 360, alt: "Water drop speech bubble poster" }
      ], ratio: "4/3" },
      { type: "video", youtube: "FZ17bWHcII4", poster: "img/sepco.webp", caption: "Campaign film", size: "wide" }
    ]
  },
  {
    slug: "al-tanfeethi",
    title: "Al Tanfeethi",
    client: "Al Tanfeethi",
    year: "",
    tags: ["Animation", "3D"],
    summary: "A 3D animated presentation of the brand's purpose and the meaning of its logo.",
    cover: { img: "img/al-tanfeethi.webp", w: 1600, h: 900, alt: "Al Tanfeethi Executive Terminal, 3D render" },
    preview: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F67f630a0bf2b02f4ebb82132_Al_Tanfeethi_1080_HighRes-transcode.mp4",
    hero: { video: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F67f630a0bf2b02f4ebb82132_Al_Tanfeethi_1080_HighRes-transcode.mp4" },
    facts: [["Client", "Al Tanfeethi"], ["Services", "3D animation, storytelling"]],
    blocks: [
      { type: "text", lead: true, body: ["An animated presentation of Al Tanfeethi's brand purpose, woven together with the story behind its logo."] },
      { type: "video", src: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F67f630a0bf2b02f4ebb82132_Al_Tanfeethi_1080_HighRes-transcode.mp4", poster: "img/al-tanfeethi.webp", caption: "Al Tanfeethi brand film", size: "wide" },
      { type: "text", title: "Purpose, in three dimensions", body: ["3D visuals and storytelling trace the journey that shaped the brand's identity, and the values and aspirations it stands for."] }
    ]
  },
  {
    slug: "dessert-room",
    title: "Dessert Room",
    client: "Dessert Room, Jeddah",
    year: "",
    tags: ["Branding", "Packaging"],
    summary: "“Delicious Unlocked”: branding for a bakery and coffee shop in the heart of Jeddah.",
    cover: { img: "img/dessert-room.webp", w: 800, h: 800, alt: "Dessert Room packaging with key pattern" },
    facts: [["Client", "Dessert Room"], ["Location", "Jeddah"], ["Services", "Branding, packaging"], ["Tagline", "Delicious Unlocked"]],
    blocks: [
      { type: "text", lead: true, body: ["A distinctive bakery and coffee shop in the heart of Jeddah. The identity is built around its name, with the key carried into every part of the brand."] },
      { type: "image", img: "img/dessert-room.webp", w: 800, h: 800, alt: "Dessert Room bags with key pattern", size: "inset" },
      { type: "text", title: "Delicious Unlocked", body: ["The tagline comes from the moment of tasting: like turning a key, each bite unlocks flavour and appetite.", "A pattern of keys reflects that everyone has their own favourite treat, and the brand becomes a sensory journey that blends design and flavour."] }
    ]
  },
  {
    slug: "pup-culture",
    title: "Pup Culture",
    client: "Pup Culture",
    year: "",
    tags: ["Branding", "Packaging"],
    summary: "Branding for a vibrant online store for pet supplies.",
    cover: { img: "img/pup-culture.webp", w: 1600, h: 900, alt: "Pup Culture wrapping paper and gift packaging" },
    facts: [["Client", "Pup Culture"], ["Services", "Brand strategy, identity, patterns, packaging"]],
    blocks: [
      { type: "text", lead: true, body: ["A brand strategy built to reflect Pup Culture's character, turned into a lively identity for pet owners looking for high-quality, unique supplies."] },
      { type: "image", img: "img/pup-culture.webp", w: 1600, h: 900, alt: "Pup Culture pattern on wrapping paper", size: "full" },
      { type: "text", title: "Fun at every touchpoint", body: ["Eye-catching patterns and carefully designed packaging carry the same playful energy across every touchpoint: Loyal, Fluffy, Frisky, Cuddly."] },
      { type: "image", img: "img/pup-culture-gift.webp", w: 380, h: 545, alt: "Pup Culture gift wrap with ribbon", size: "inset" }
    ]
  },
  {
    slug: "golden-chicken-frozen",
    title: "Golden Chicken frozen range",
    client: "Golden Chicken KSA",
    year: "",
    tags: ["Packaging", "Campaign"],
    summary: "Standout packaging for the frozen range, with a bold launch campaign.",
    cover: { img: "img/golden-chicken-frozen.webp", w: 1600, h: 900, alt: "Golden Chicken frozen burger, nuggets and strips packaging" },
    preview: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F686e305c4f82a31a1f415362_Video%203-transcode.mp4",
    facts: [["Client", "Golden Chicken KSA"], ["Range", "Burgers, nuggets, strips"], ["Services", "Packaging, illustration, launch campaign"], ["Slogan", "Better from Your Hands"]],
    blocks: [
      { type: "text", lead: true, body: ["Mothers want their children to enjoy fun, tasty meals like burgers and nuggets without giving up health or safety. That insight shaped the packaging and launch of Golden Chicken's frozen range."] },
      { type: "image", img: "img/golden-chicken-frozen.webp", w: 1600, h: 900, alt: "Frozen range packaging line-up", size: "full" },
      { type: "text", title: "A mother's touch", body: ["Hand-drawn illustrations on every pack stand for a mother's touch, so the products feel as trustworthy as food made at home. The launch slogan, Better from Your Hands, carries the same message of care."] },
      { type: "gallery", items: [
        { img: "img/golden-chicken-burger.webp", w: 500, h: 490, alt: "Premium chicken burger pack" },
        { img: "img/golden-chicken-strips.webp", w: 415, h: 465, alt: "Premium chicken strips pack" }
      ], ratio: "1/1" },
      { type: "video", src: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F686fd0b2a922396b06a9ad04__0000004-0140-transcode.mp4", poster: "img/golden-chicken-frozen.webp", caption: "Launch film", size: "wide" },
      { type: "video", youtube: "78riLm91S-Y", poster: "img/golden-chicken-burger.webp", caption: "Campaign film", size: "inset" }
    ]
  },
  {
    slug: "indomie-back-to-school",
    title: "Indomie back to school",
    client: "Indomie",
    year: "",
    tags: ["Campaign", "Social media"],
    summary: "Student-focused campaigns that turn the season into an exciting experience.",
    cover: { img: "img/indomie-back-to-school.webp", w: 1280, h: 720, alt: "Indomie back-to-school social content" },
    facts: [["Client", "Indomie"], ["Services", "Campaign, social media"]],
    blocks: [
      { type: "text", lead: true, body: ["Each year, Damorph designs dynamic, student-focused campaigns for Indomie that turn back to school into an exciting, engaging experience."] },
      { type: "image", img: "img/indomie-back-to-school.webp", w: 1280, h: 720, alt: "Indomie back-to-school content grid", size: "full" },
      { type: "gallery", caption: "School essentials, one by one.", items: [
        { img: "img/indomie-panel-bag.webp", w: 512, h: 480, alt: "School bag episode" },
        { img: "img/indomie-panel-host.webp", w: 512, h: 480, alt: "Series host" }
      ] }
    ]
  }
];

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

/*
  SHOWREEL
  ---------------------------------------------------------------
  film   a dedicated showreel (e.g. "video/showreel.mp4"). When set, it plays
         on its own, looping. Until then the reel cuts between the clips below.
  cut    seconds each clip plays before the next one takes over.
  clips  in order: { slug (case study it links to), label, src (MP4), poster }
  The clips are the films already on damorph.com (Webflow). Download them into
  video/ and point src there before that site is closed.
*/
window.DAMORPH_REEL = {
  film: null,
  poster: "img/echo-of-alula.webp",
  cut: 7,
  clips: [
    { slug: "the-echo-of-alula", label: "The Echo of AlUla", src: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F67e95fcce2ee3679ea2d7ee5_Project-header-transcode.mp4", poster: "img/echo-of-alula.webp" },
    { slug: "al-tanfeethi", label: "Al Tanfeethi", src: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F67f630a0bf2b02f4ebb82132_Al_Tanfeethi_1080_HighRes-transcode.mp4", poster: "img/al-tanfeethi.webp" },
    { slug: "golden-chicken-frozen", label: "Golden Chicken Frozen", src: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F686fd0b2a922396b06a9ad04__0000004-0140-transcode.mp4", poster: "img/golden-chicken-frozen.webp" },
    { slug: "golden-chicken-back-to-school", label: "Golden Chicken Back to School", src: "https://cdn.prod.website-files.com/67dbc0848b961bdee802f854%2F686f9bfba545005c9dd60d69_Competition%20Layouts-transcode.mp4", poster: "img/golden-chicken-box.webp" }
  ]
};
