// Builds /challenge/index.html: the link-in-bio page for the 100 Days,
// 100 Websites challenge, with every prototype from day 1 to the latest.
//
// To add a day: add one entry to scripts/data/challenge-days.json, put a
// 560x315 thumbnail at challenge/thumbs/dayN.webp, and run
// `node scripts/build-pages.js` (it calls this script). The link to the
// day's journal story is found automatically: it is the English 100 Days
// note that links to /challenge/dayN/.
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const origin = "https://wellyington.github.io";
const TOTAL = 100;

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// dayN -> { slug, date } of the English 100 Days note that presents the day
function stories() {
  const dir = path.join(root, "journal-src", "en", "articles");
  const out = {};
  if (!fs.existsSync(dir)) return out;
  fs.readdirSync(dir).forEach((file) => {
    if (!file.endsWith(".md")) return;
    const text = fs.readFileSync(path.join(dir, file), "utf8");
    const date = text.match(/^date:\s*(\d{4}-\d{2}-\d{2})/m);
    if (!date || !/^category:\s*"?100 Days"?\s*$/m.test(text)) return;
    // the day a note presents is the prototype it links most often
    const count = {};
    (text.match(/\/challenge\/day\d+\//g) || []).forEach((m) => {
      const d = m.slice(11, -1);
      count[d] = (count[d] || 0) + 1;
    });
    const day = Object.keys(count).sort((x, y) => count[y] - count[x])[0];
    if (!day) return;
    if (!out[day] || date[1] < out[day].date) out[day] = { slug: file.replace(/\.md$/, ""), date: date[1] };
  });
  return out;
}

const fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function card(d, story, latest) {
  const n = d.day;
  const thumb = fs.existsSync(path.join(root, "challenge", "thumbs", "day" + n + ".webp"));
  const label = "Day " + n + ": " + d.name + ", " + d.kind + ", " + d.place;
  return `
      <li class="card${latest ? " is-latest" : ""}" id="day${n}" data-day="${n}" data-q="${esc(fold("day " + n + " " + d.name + " " + d.kind + " " + d.place))}">
        <a class="card__main" href="/challenge/day${n}/" aria-label="${esc(label)}">
          <span class="card__img">${thumb ? `<img src="/challenge/thumbs/day${n}.webp" width="560" height="315" alt="" loading="${latest ? "eager" : "lazy"}" decoding="async">` : ""}</span>
          <span class="card__body">
            <span class="card__day">Day ${String(n).padStart(2, "0")}${latest ? '<em>Latest</em>' : ""}</span>
            <span class="card__name">${esc(d.name)}</span>
            <span class="card__meta">${esc(d.kind)} · ${esc(d.place)}</span>
          </span>
          <svg class="card__go" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7.5 6H14v6.5"/></svg>
        </a>${story ? `
        <a class="card__story" href="/journal/en/articles/${story.slug}/">Read the story<span aria-hidden="true"> →</span></a>` : ""}
      </li>`;
}

function build() {
  const days = JSON.parse(fs.readFileSync(path.join(root, "scripts", "data", "challenge-days.json"), "utf8"))
    .filter((d) => fs.existsSync(path.join(root, "challenge", "day" + d.day, "index.html")))
    .sort((a, b) => b.day - a.day);
  if (!days.length) return;
  const st = stories();
  // the GA4 id the main site uses, so both always report to the same property
  const ga = (fs.readFileSync(path.join(root, "index.html"), "utf8").match(/consent\.js"[^>]*data-ga="(G-[A-Z0-9]+)"/) || [])[1];
  const done = days.length;
  const last = days[0];
  const doneSet = new Set(days.map((d) => d.day));
  const cells = Array.from({ length: TOTAL }, (_, i) => {
    const n = i + 1;
    return doneSet.has(n)
      ? `<a href="#day${n}" class="cell is-done${n === last.day ? " is-now" : ""}" aria-label="Day ${n}"></a>`
      : `<span class="cell" aria-hidden="true"></span>`;
  }).join("");
  const title = "100 Days, 100 Websites · Wellyington";
  const desc = `One business a day, one website each, built by hand. ${done} of ${TOTAL} so far: every prototype from Day 1 to Day ${last.day}, by Wellyington, web designer in Estepona.`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "100 Days, 100 Websites",
    url: origin + "/challenge/",
    description: desc,
    author: { "@type": "Person", name: "Wellington Almeida", alternateName: "Wellyington", url: origin + "/" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: done,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      itemListElement: days.map((d, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: "Day " + d.day + ": " + d.name,
        url: origin + "/challenge/day" + d.day + "/",
      })),
    },
  };

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="Wellington Almeida">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${origin}/challenge/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Wellyington">
<meta property="og:url" content="${origin}/challenge/">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${origin}/images/journal/100-days-day-${last.day}/${fs.readdirSync(path.join(root, "images", "journal", "100-days-day-" + last.day)).filter((f) => /landscape|cover/.test(f)).pop() || ""}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f2f33" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#e3fdfd" media="(prefers-color-scheme: light)">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">
<link rel="preload" href="/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
${ga ? `<script src="/js/consent.js" data-ga="${ga}" data-bg="var(--fg)" data-fg="var(--bg)" defer></script>
` : ""}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
<style>
@font-face{font-family:"Space Grotesk";font-weight:300 700;font-display:swap;src:url(/fonts/space-grotesk-latin.woff2) format("woff2")}
:root{--bg:#0f2f33;--bg2:#17484d;--fg:#e3fdfd;--mut:rgba(227,253,253,.68);--acc:#71c9ce;--acc2:#a6e3e9;--card:rgba(227,253,253,.045);--line:rgba(227,253,253,.12);--cell:rgba(227,253,253,.1);--shadow:0 18px 40px -24px rgba(0,0,0,.6);color-scheme:dark}
@media (prefers-color-scheme:light){:root{--bg:#e3fdfd;--bg2:#cbf1f5;--fg:#12383c;--mut:rgba(18,56,60,.7);--acc:#17484d;--acc2:#2c7a80;--card:#fff;--line:rgba(18,56,60,.12);--cell:rgba(18,56,60,.1);--shadow:0 18px 40px -26px rgba(18,56,60,.45);color-scheme:light}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:16px}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
body{margin:0;min-height:100vh;font:400 16px/1.5 "Space Grotesk",system-ui,sans-serif;color:var(--fg);background:radial-gradient(120% 60% at 50% -10%,var(--bg2),var(--bg) 70%) fixed,var(--bg);-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:6px}
.wrap{width:min(100% - 32px,640px);margin:0 auto;padding:calc(28px + env(safe-area-inset-top)) 0 calc(40px + env(safe-area-inset-bottom))}
.skip{position:absolute;left:-999px}.skip:focus{left:16px;top:16px;background:var(--fg);color:var(--bg);padding:8px 14px;border-radius:999px;z-index:9}
header{text-align:center}
.top{display:flex;justify-content:flex-end;margin-bottom:-36px}
.icon-btn{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--card);display:grid;place-items:center;color:var(--fg);cursor:pointer}
.icon-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.avatar{width:96px;height:96px;border-radius:50%;object-fit:cover;border:2px solid var(--acc);padding:3px;background:var(--bg)}
h1{font-size:26px;line-height:1.15;font-weight:600;letter-spacing:-.02em;margin:14px 0 4px}
.handle{color:var(--mut);font-size:14px;margin:0}
.bio{max-width:30em;margin:14px auto 0;color:var(--mut);font-size:15px}
.bio b{color:var(--fg);font-weight:500}
.progress{margin:26px 0 0;padding:18px;border:1px solid var(--line);border-radius:20px;background:var(--card);box-shadow:var(--shadow)}
.progress__head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:14px}
.progress__count{font-size:34px;font-weight:600;letter-spacing:-.03em;line-height:1}
.progress__count small{font-size:16px;color:var(--mut);font-weight:400;letter-spacing:0}
.progress__label{font-size:13px;color:var(--mut);text-align:right}
.grid{display:grid;grid-template-columns:repeat(20,1fr);gap:4px}
.cell{aspect-ratio:1;border-radius:3px;background:var(--cell)}
.cell.is-done{background:var(--acc)}
.cell.is-done:hover{background:var(--fg)}
.cell.is-now{animation:now 2.4s ease-in-out infinite}
@keyframes now{50%{box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 35%,transparent)}}
.links{display:grid;gap:10px;margin:18px 0 0;padding:0;list-style:none}
.links a{display:flex;align-items:center;gap:14px;min-height:56px;padding:10px 18px;border:1px solid var(--line);border-radius:16px;background:var(--card);font-weight:500;transition:transform .2s,border-color .2s}
.links a:hover{transform:translateY(-2px);border-color:var(--acc)}
.links a span{flex:1}
.links a small{display:block;font-weight:400;color:var(--mut);font-size:13px}
.links svg{width:22px;height:22px;flex:none;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;color:var(--acc)}
.links .is-primary{background:var(--acc);color:var(--bg);border-color:transparent}
.links .is-primary svg,.links .is-primary small{color:inherit;opacity:.85}
h2.sec{font-size:13px;letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:var(--acc2);margin:34px 0 12px}
.tools{display:flex;gap:8px;position:sticky;top:0;z-index:2;padding:10px 16px;margin:0 -16px 6px;background:color-mix(in srgb,var(--bg) 82%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.search{flex:1;position:relative}
.search svg{position:absolute;left:14px;top:50%;width:17px;height:17px;transform:translateY(-50%);fill:none;stroke:var(--mut);stroke-width:1.7;stroke-linecap:round}
.search input{width:100%;height:46px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--fg);font:inherit;font-size:16px;padding:0 16px 0 40px}
.search input::placeholder{color:var(--mut)}
.search input:focus{outline:none;border-color:var(--acc)}
.sort{height:46px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--fg);font:inherit;font-size:14px;padding:0 16px;cursor:pointer;white-space:nowrap}
.status{font-size:13px;color:var(--mut);margin:0 0 12px;min-height:1.5em}
.list{list-style:none;margin:0;padding:0;display:grid;gap:14px}
@media (min-width:560px){.list{grid-template-columns:1fr 1fr}}
.card{position:relative;border:1px solid var(--line);border-radius:18px;background:var(--card);overflow:hidden;box-shadow:var(--shadow);transition:transform .25s,border-color .25s}
.card:hover{transform:translateY(-3px);border-color:var(--acc)}
.card:target{border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 40%,transparent)}
.card.is-latest{border-color:var(--acc)}
.card__main{display:block}
.card__img{display:block;aspect-ratio:16/9;background:var(--cell);overflow:hidden}
.card__img img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s}
.card:hover .card__img img{transform:scale(1.03)}
.card__body{display:block;padding:14px 16px 10px}
.card__day{display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--acc2);font-weight:600}
.card__day em{font-style:normal;letter-spacing:.06em;font-size:11px;padding:2px 8px;border-radius:999px;background:var(--acc);color:var(--bg)}
.card__name{display:block;font-size:19px;font-weight:600;letter-spacing:-.01em;line-height:1.25;margin-top:4px}
.card__meta{display:block;font-size:14px;color:var(--mut);margin-top:2px}
.card__go{position:absolute;top:10px;right:10px;width:32px;height:32px;padding:8px;border-radius:50%;background:rgba(8,28,31,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s}
.card:hover .card__go{transform:translate(2px,-2px)}
.card__story{display:inline-block;margin:0 16px 14px;font-size:13px;color:var(--mut);border-bottom:1px solid var(--line);padding-bottom:1px}
.card__story:hover{color:var(--fg);border-color:var(--acc)}
.card[hidden]{display:none}
.cta{margin:36px 0 0;padding:24px;border-radius:20px;text-align:center;background:var(--acc);color:var(--bg)}
.cta p{margin:0 0 4px;font-size:22px;font-weight:600;letter-spacing:-.02em}
.cta span{display:block;opacity:.8;font-size:15px}
.cta a{display:inline-block;margin-top:16px;padding:12px 22px;border-radius:999px;background:var(--bg);color:var(--fg);font-weight:500}
footer{margin-top:32px;text-align:center;font-size:13px;color:var(--mut)}
footer a{border-bottom:1px solid var(--line)}
.toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translate(-50%,20px);opacity:0;background:var(--fg);color:var(--bg);padding:10px 18px;border-radius:999px;font-size:14px;pointer-events:none;transition:.25s}
.toast.on{opacity:1;transform:translate(-50%,0)}
</style>
</head>
<body>
<a class="skip" href="#work">Skip to the websites</a>
<div class="wrap">
  <header>
    <div class="top"><button class="icon-btn" id="share" type="button" aria-label="Share this page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg></button></div>
    <img class="avatar" src="/images/welly-portrait-480.webp" width="96" height="96" alt="Wellyington">
    <h1>100 Days, 100 Websites</h1>
    <p class="handle">by Wellyington · web designer in Estepona</p>
    <p class="bio">One business a day, one website each. <b>No templates</b>, built by hand, from the Costa del Sol to Seattle.</p>
    <section class="progress" aria-label="Challenge progress">
      <div class="progress__head">
        <div class="progress__count">${done}<small> / ${TOTAL}</small></div>
        <div class="progress__label">${TOTAL - done} to go<br>Latest: Day ${last.day}</div>
      </div>
      <div class="grid">${cells}</div>
    </section>
  </header>

  <ul class="links">
    <li><a class="is-primary" href="/challenge/day${last.day}/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg><span>Day ${last.day}: ${esc(last.name)}<small>The latest website</small></span></a></li>
    <li><a href="/"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg><span>My website<small>Web design and development</small></span></a></li>
    <li><a href="/journal/en/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h6"/></svg><span>The journal<small>The story behind every day</small></span></a></li>
    <li><a href="https://wa.me/34613455834" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/></svg><span>WhatsApp<small>Want your business to be next?</small></span></a></li>
  </ul>

  <main id="work">
    <h2 class="sec">Every website so far</h2>
    <div class="tools">
      <label class="search"><span class="skip">Search the websites</span><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg><input id="q" type="search" placeholder="Search a name or place" autocomplete="off"></label>
      <button class="sort" id="sort" type="button" aria-pressed="false">Newest first</button>
    </div>
    <p class="status" id="status" role="status" aria-live="polite">${done} websites</p>
    <ol class="list" id="list" reversed>${days.map((d) => card(d, st["day" + d.day], d.day === last.day)).join("")}
    </ol>
  </main>

  <aside class="cta">
    <p>Want yours to be Day ${last.day + 1 <= TOTAL ? last.day + 1 : TOTAL}?</p>
    <span>Tell me what you do and where. I answer in plain language.</span>
    <a href="https://wa.me/34613455834" rel="noopener">Message me on WhatsApp</a>
  </aside>

  <footer>
    <p>© ${new Date().getFullYear()} <a href="/">Wellyington</a> · <a href="https://instagram.com/wellyington" rel="noopener">@wellyington</a></p>
    <p><a href="/cookies/">Cookie policy</a> · <a href="#" data-cookie-settings>Cookie settings</a></p>
  </footer>
</div>
<div class="toast" id="toast" role="status"></div>
<script>
(function(){
  var list=document.getElementById("list"),cards=[].slice.call(list.children),q=document.getElementById("q"),
      sort=document.getElementById("sort"),status=document.getElementById("status"),total=cards.length,newest=true;
  function filter(){
    var v=q.value.trim().toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/^day\\s*0*/, "day "),terms=v.split(/\\s+/).filter(Boolean),shown=0;
    cards.forEach(function(c){
      var hay=c.getAttribute("data-q"),ok=terms.every(function(t){return /^\\d+$/.test(t)?c.getAttribute("data-day")===t:hay.indexOf(t)>-1});
      c.hidden=!ok;if(ok)shown++;
    });
    status.textContent=terms.length?(shown?shown+" of "+total+" websites":"Nothing found. Try a place, like Málaga, or a day number."):total+" websites";
  }
  q.addEventListener("input",filter);
  sort.addEventListener("click",function(){
    newest=!newest;
    cards.slice().sort(function(a,b){return newest?b.dataset.day-a.dataset.day:a.dataset.day-b.dataset.day}).forEach(function(c){list.appendChild(c)});
    list.reversed=newest;sort.textContent=newest?"Newest first":"Oldest first";sort.setAttribute("aria-pressed",String(!newest));
  });
  // a tap on the progress grid clears the search, so the day is always there
  document.querySelector(".grid").addEventListener("click",function(e){if(e.target.closest("a")&&q.value){q.value="";filter()}});
  // Google Analytics events (only sent if the visitor accepted analytics:
  // consent.js defines window.gtag after "Accept", never before)
  function track(name,params){if(typeof window.gtag==="function")window.gtag("event",name,params)}
  document.addEventListener("click",function(e){
    var a=e.target.closest("a");if(!a)return;
    var card=a.closest(".card"),day=card&&card.getAttribute("data-day");
    if(a.classList.contains("card__main"))track("select_content",{content_type:"prototype",item_id:"day"+day});
    else if(a.classList.contains("card__story"))track("select_content",{content_type:"journal_story",item_id:"day"+day});
    else if(a.closest(".links,.cta"))track("select_content",{content_type:"link",item_id:a.getAttribute("href")});
    else if(a.classList.contains("cell"))track("select_content",{content_type:"progress_cell",item_id:a.getAttribute("href").slice(1)});
  });
  var searchTimer;
  q.addEventListener("input",function(){clearTimeout(searchTimer);var v=q.value.trim();if(v.length>1)searchTimer=setTimeout(function(){track("search",{search_term:v})},1200)});
  sort.addEventListener("click",function(){track("select_content",{content_type:"sort",item_id:newest?"newest":"oldest"})});
  var toast=document.getElementById("toast");
  function say(t){toast.textContent=t;toast.classList.add("on");setTimeout(function(){toast.classList.remove("on")},1800)}
  document.getElementById("share").addEventListener("click",function(){
    var url=location.origin+"/challenge/";
    track("share",{method:navigator.share?"native":"copy_link",content_type:"page",item_id:"challenge"});
    if(navigator.share){navigator.share({title:document.title,url:url}).catch(function(){})}
    else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){say("Link copied")},function(){say(url)})}
    else say(url);
  });
})();
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(root, "challenge", "index.html"), html);
  return { url: origin + "/challenge/", lastmod: (st["day" + last.day] || {}).date };
}

module.exports = { build };
if (require.main === module) {
  build();
  console.log("Built challenge/index.html");
}
