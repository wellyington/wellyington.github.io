/*
  DAMORPH — JOURNAL DATA
  ---------------------------------------------------------------
  One entry per story, NEWEST FIRST. The home page shows the first 3.
  Each story opens at journal.html#<slug>.

  Story fields
    slug      url name, lowercase-with-hyphens (unique)
    title     headline
    category  "Branding", "Animation", "AI" …
    date      "12 Dec 2026"
    read      "4 min read"
    author    byline
    excerpt   one or two lines for the home page card
    cover     { img, w, h, alt }  or { pattern: "waves" } for a drawn placeholder
    blocks    the story, in order. Same types as the case studies:
      { type:"text", title:"optional", body:["paragraph", …], lead:true }
      { type:"quote", text:"…", by:"optional" }
      { type:"image", img, w, h, alt, caption, size:"full" | "wide" | "inset" }
      { type:"gallery", items:[ { img, w, h, alt }, … ], caption }
      { type:"video", src:"video/film.mp4" | youtube:"ID" | vimeo:"ID", poster, caption }
      { type:"placeholder", label:"…" }   an empty media slot

  The three stories below are draft copy written for the concept,
  ready for the Damorph team to edit or replace.
*/
window.DAMORPH_JOURNAL = [
  {
    slug: "a-name-is-the-first-frame",
    title: "A name is the first frame",
    category: "Branding",
    date: "12 Dec 2026",
    read: "4 min read",
    author: "Damorph Studio",
    excerpt: "Before a logo, a film or a campaign, there is a word. Why we treat naming as the first piece of design.",
    cover: { img: "img/echo-of-alula.webp", w: 1688, h: 690, alt: "The Echo of AlUla identity" },
    blocks: [
      { type: "text", lead: true, body: [
        "Every brand we build starts the same way: with a word on a blank page. Long before colour, type or motion, the name sets the tone for everything that follows."
      ]},
      { type: "text", title: "Start with the feeling", body: [
        "When the Royal Commission for AlUla asked us to name and brand a student summit held across the UK and the USA, the brief was a place, not a product. The name had to carry AlUla to students who had never stood there.",
        "“The Echo of AlUla” came from that idea: a voice that travels and comes back changed. Once the name existed, the identity almost drew itself."
      ]},
      { type: "image", img: "img/echo-wordmark.webp", w: 860, h: 360, alt: "The Echo of AlUla wordmark", caption: "The Echo of AlUla: the wordmark grew out of the name.", size: "inset" },
      { type: "quote", text: "A good name doesn’t describe the brand. It gives the brand something to become.", by: "Damorph Studio" },
      { type: "text", title: "Test it out loud", body: [
        "We read every shortlist aloud, in Arabic and English, before anything is drawn. If a name works in a sentence, a headline and a hashtag, it is ready for design."
      ]}
    ]
  },
  {
    slug: "characters-that-carry-a-campaign",
    title: "Characters that carry a campaign",
    category: "Animation",
    date: "28 Nov 2026",
    read: "3 min read",
    author: "Damorph Studio",
    excerpt: "A character can say what a product can’t. Notes from our animation desk on giving brands a face.",
    cover: { img: "img/golden-chicken.webp", w: 1400, h: 700, alt: "Golden Chicken back to school campaign" },
    blocks: [
      { type: "text", lead: true, body: [
        "Audiences forget slogans. They remember who said them. That is why so many of our campaigns begin with a character sketch rather than a headline."
      ]},
      { type: "text", title: "Give the season a hero", body: [
        "For Golden Chicken’s back-to-school campaign we built the story around characters that spark imagination in young audiences, so the product could sit inside a world children already wanted to play in."
      ]},
      { type: "gallery", items: [
        { img: "img/sepco-sky.webp", w: 490, h: 408, alt: "SEPCO, The Guardians of Earth" },
        { img: "img/sepco-drop.webp", w: 400, h: 360, alt: "SEPCO, a water drop character" }
      ], caption: "SEPCO, “The Guardians of Earth”: the elements the company protects, given a voice." },
      { type: "text", title: "Let the elements speak", body: [
        "With SEPCO Environment we went further and gave a voice to the elements themselves. Corporate communication became a cast of guardians, which is far easier to love than a list of services."
      ]},
      { type: "quote", text: "If it can blink, it can tell a story." }
    ]
  },
  {
    slug: "ai-in-the-studio",
    title: "AI in the studio: faster drafts, human finish",
    category: "AI",
    date: "14 Nov 2026",
    read: "3 min read",
    author: "Damorph Studio",
    excerpt: "How we use AI to explore more ideas in less time, and where the human hand still decides.",
    cover: { pattern: "waves" },
    blocks: [
      { type: "text", lead: true, body: [
        "AI has changed how fast we can explore. It hasn’t changed who decides. Our rule is simple: machines draft, people direct."
      ]},
      { type: "text", title: "More routes, earlier", body: [
        "In the first days of a project we use AI to open up many directions at once: moodboards, storyboard frames and copy variations. Clients see more options sooner, and the conversation moves from guessing to choosing."
      ]},
      { type: "placeholder", label: "Film slot: an AI-assisted storyboard (self-hosted MP4, YouTube or Vimeo)" },
      { type: "quote", text: "AI content and video, with human craft at the finish." },
      { type: "text", title: "The finish is ours", body: [
        "Every frame that ships passes through a designer, an animator or an editor. Taste, culture and context, in Arabic and English, are still human work."
      ]}
    ]
  }
];
