---
date: 2026-12-08 14:00:00 +0100
ref: every-website-starts-with-a-cube
title: "every website starts with a cube"
category: "Web Cafe"
tags: [web cafe, satire, three.js, 3d websites, web performance]
lede: "A short, slightly bitter history of every Three.js project ever made: the innocent cube, the camera that escapes, the sixteen milliseconds you have to live, the 480 MB model, and the client who loves it all and would like the logo a little bigger."
seo_title: "Three.js Satire: How a Simple Website Becomes a Space Mission"
description: "A darkly funny look at building 3D websites with Three.js, from the first rotating cube to the camera, mobile performance, giant glTF files and client feedback, with a serious checklist for when 3D is worth it and when it isn't."
keywords:
  - "funny Three.js stories for web developers"
  - "web development satire about client feedback"
  - "is Three.js worth it for a business website"
  - "Three.js performance optimization on mobile phones"
  - "when not to use 3D on a website"
  - "glTF file size too large for the web"
  - "WebGL fallback for older phones"
  - "scope creep in web design projects"
  - "make the logo bigger client feedback"
  - "web design humour blog"
about:
  type: "SoftwareApplication"
  name: "Three.js"
  url: "https://threejs.org/"
image: https://wellyington.github.io/images/journal/three-js-cube/en/01-cover.webp
image_alt: "Illustration: a glass cube with a glowing orange core inside two wireframe cubes, circled by orbit lines like a satellite, under the headline Every website starts with a cube, with mission telemetry reading 9 fps and a yellow sticky note from the client asking for the logo to be slightly bigger."
image_caption: "Mission status: one cube, nine frames per second, one open ticket."
---

Every Three.js project begins in the same mood, and it is the mood of someone who has not yet opened Three.js.

There is a client. There is a brief. The brief is reasonable. A modern website, clean, with one beautiful 3D element on the first screen, maybe something that moves a little when you scroll. Nothing crazy. Those two words have been spoken at the start of more doomed projects than any other phrase in the language, with the possible exception of "it should only take a day".

You open your editor. You install the library. You make a scene, a camera, a renderer and a light. You add a cube, because everybody adds a cube, and the cube appears on your screen and turns slowly in the dark, minding its own business.

It is a lovely moment. Enjoy it. You will not have another one for some time.

This is a Web Cafe piece, which means it is mostly jokes. But I have built a fair amount of 3D in the browser this autumn, for a challenge where I design a website for a real business every day, and every joke below has a true story somewhere underneath it. At the end there is a serious part, with a checklist, for anyone who is about to say yes to 3D and would like to survive it.

## the cube is innocent

The cube asks for nothing. It has six faces, eight corners and no opinions. If websites were all cubes, developers would be a calm and well-rested people, and the coffee industry would be in serious trouble.

Then somebody asks for shadows.

Shadows are fair. Things in the real world have shadows, and a cube without one looks like it was cut out of a magazine and glued to your monitor. So you add a directional light, you switch on shadow maps, you tell the cube to cast and the floor to receive, and you discover that your shadow has jagged edges, like it was drawn by a nervous child. You learn the words "shadow bias" and "shadow acne", and only one of them sounds like a medical condition, and it is not the one you expect.

Then somebody asks for reflections.

So you learn about environment maps, which are photographs of an entire room wrapped around your scene so that shiny things have something to be shiny about. You download a few. One makes the cube look like a hotel lobby. One makes it look like an operating theatre. You choose the lobby, because nobody wants a homepage that smells of disinfectant.

Then the client sends a reference. It is a glass cube. Not too transparent, though. Realistic refraction, subtle reflections, a slightly futuristic feel, and could it glow a bit from the inside, like it knows something?

And that is how, at twenty to three in the morning, you find yourself reading about physically based rendering, the index of refraction of window glass, and something called transmission thickness, which sounds like a gearbox problem. Your cube now has more settings than the car you drive. It has a roughness, a clearcoat, an iridescence and an attenuation colour. It still looks, if you are being honest, like a boiled sweet that has been in a pocket.

But you keep going, because you have already told the client it is possible, and because somewhere around three o'clock it starts to look good. That is the trap. It always starts to look good just before it starts to go wrong.

![Infographic: the mission log of a 3D homepage. Day 1, a cube. Day 2, shadows. Day 4, reflections. Day 6, glass, but not too glassy. Day 9, a camera that can go anywhere, including under the floor. Day 14, the client's 480 MB model. Day 21, the logo, ten per cent bigger.](/images/journal/three-js-cube/en/02-mission-log.webp)
*The mission log. Every entry was a perfectly reasonable request at the time.*

## houston, we have a camera

The next request is always about the camera. "Can people move around it?"

Of course they can. Three.js comes with a ready-made set of controls that let anyone drag to orbit an object, scroll to zoom and right-click to pan. You switch them on, and in about five seconds the client has rotated the scene upside down, zoomed through the cube, panned under the floor and left the camera floating in an empty grey void where no light has ever been. They send you a screenshot of the void. It is, they say, "a bit broken".

It is not broken. It is doing exactly what you told it to do. That is the worst kind of bug, the one where the computer is right.

So you add limits. The camera cannot go below the floor. It cannot zoom closer than a certain distance, or further away than another. It cannot spin past a certain angle. You add damping, so it glides instead of jerking. You add a target, so it always looks at the thing it is supposed to look at. After a day of this, you have a camera that behaves perfectly, as long as nobody touches it.

When Apollo 13's oxygen tank failed in 1970, the crew radioed "Houston, we've had a problem," and the world quietly turned it into "Houston, we have a problem," a line that has been misquoted by every developer since. The astronauts had a damaged spacecraft two hundred thousand miles from home. You have a camera that a marketing manager has driven into the floor. Keep perspective. Theirs got home.

On phones, the camera has an extra enemy: the thumb. A thumb dragging across a 3D scene could mean "turn the car around" or "I would like to scroll down the page now, please", and the browser has to guess. Guess wrong, and the visitor is trapped on your first screen, spinning a car forever, like a ghost in a showroom. On Day 18, the Marbella VIP Ride site, I gave up on that fight entirely. [On a computer you can drag the Maybach to look around it; on a phone it just drifts a little on its own](https://wellyington.github.io/journal/en/articles/arrive-unhurried/), and your thumb goes back to doing what thumbs do.

You slowly understand that the hard part of 3D on the web is not building the object. It is convincing the visitor that they are supposed to be looking at it, and then letting them leave.

## sixteen milliseconds to live

Eventually, it all works. The glass is glassy. The camera is tame. On your desk, on a machine with a graphics card that cost more than your first car, it runs like silk.

Then you open it on a phone.

Here is the only number in this article you should remember. For an animation to look smooth, the screen needs a new picture about sixty times a second. That gives the browser roughly 16.7 milliseconds to draw each frame: every shadow, every reflection, every glint on the glass, plus the rest of the page, plus whatever the chat widget is doing. Miss that window and the animation stutters. Miss it badly and your beautiful cube moves like a slideshow at a funeral.

On your mid-range phone, it is a funeral. The phone gets warm in your hand. The battery drops while you watch. Somewhere in the distance, a fan you did not know the phone had spins up and sounds like a small aircraft asking for permission to land.

So you start optimising, which is like dieting, in that every expert gives you a different list and all of them start with "remove everything you enjoy". Fewer polygons. Smaller textures. Fewer lights. Softer shadows, or no shadows. Instancing, so a thousand copies of the same thing cost almost the same as one. Fewer draw calls. Lower resolution on small screens. You spend a whole afternoon shaving off milliseconds the way a monk shaves his head: carefully, with great devotion, and with very little to show for it at the end.

The result is two extra frames per second. You stare at them for a long time. You think about other careers. Beekeeping is out, because the bees would also want the logo bigger.

![Infographic: the 16.7 millisecond frame budget at 60 frames per second, split between shadows, glass refraction, post-processing glow, the client's 480 MB model, a chat widget, and a tiny sliver left for your actual content. Not to scale. Emotionally accurate.](/images/journal/three-js-cube/en/03-frame-budget.webp)
*The frame budget. Not to scale, but emotionally accurate.*

The trick, it turns out, is not to make one perfect version. It is to make the scene know how much it can afford, and quietly spend less. On Day 18 the page watches its own frame rate, and if the device is struggling, [it gives up the reflection on the floor first, then a little sharpness, long before it would ever stutter](https://wellyington.github.io/journal/en/articles/arrive-unhurried/). On Day 15, the DISC.ORDER site, [the 3D DJ booth is drawn at a lower resolution on phones and stops drawing completely when it scrolls out of view](https://wellyington.github.io/journal/en/articles/order-in-the-mix/), because a booth nobody is looking at does not need to keep playing to an empty room. On Day 14, for Coolclima, [phones get fewer lines and fewer streams of air](https://wellyington.github.io/journal/en/articles/designing-the-air/). Nobody has ever written to complain that a wireframe air-conditioning unit had slightly fewer wires.

None of this is glamorous. It is the 3D equivalent of turning off the lights in rooms you are not using. But it is the difference between a site that impresses on a laptop and a site that works in the hands of the person who is actually going to book something.

## the model arrives by courier

Then, three days before launch, the client sends the model.

"Our designer made this. You can just use it."

The file is 480 megabytes. You did not know a car could weigh that much on a computer. You open it in Blender, which takes long enough for you to make a coffee, drink it and start to reflect on your life. The model has millions of polygons, including, as far as you can tell, every individual screw in the engine. There are forty materials. Three of them are called "Material.001". The textures are so large you could print them and use them to wallpaper a block of flats, with enough left over for the lift.

You export it to glTF, the format its makers like to call the JPEG of 3D, which is meant to be lean and quick to load on the web. You load it into your scene.

It is upside down.

You rotate it. Now it is the right way up, and invisible.

You open the console. There is a warning about a material the browser does not support, an error about a texture it cannot find, and then a short, chilling message saying that the WebGL context has been lost. This is a real thing that can happen. The browser, having looked at your scene, has decided it needs some time alone, and has taken the graphics with it.

Getting a model like that onto a website is mostly subtraction. You delete the screws nobody will see. You merge forty materials into four. You shrink textures from billboard size to something a phone can hold in its memory. You compress the geometry. If you are lucky and patient, the 480 megabytes become a few, and a phone on a beach on the Costa del Sol can download it before the visitor gets bored and goes swimming.

And while it downloads, you tell the visitor what is happening. On Day 18, the page opens on a black screen with one quiet line, [preparing your car, and a counter that runs to a hundred while the model loads](https://wellyington.github.io/journal/en/articles/arrive-unhurried/). It is the web version of a chauffeur saying "two minutes, sir", and it buys the same patience.

## the final boss is a png

Three weeks later, it is ready.

The lighting is right. The glass bends the light the way glass should. The camera glides between sections like it went to finishing school. It runs smoothly on your phone, your partner's phone, and a five-year-old tablet you borrowed from a neighbour and have not given back. You send the preview link and sit back.

Twenty minutes later, the reply arrives. "Wow!! This looks amazing!!" Two exclamation marks each time. You feel a rare warmth. Recognition. Art. Perhaps a future.

Then the second message: "Can we make the logo slightly bigger?"

The logo is a PNG. It sits in the top left corner of the page, in a normal HTML image tag, nowhere near the scene. It has not been touched by a single shader. After a hundred and twenty hours inside a virtual universe, you have been defeated by a flat picture with a transparent background.

You reply, "Absolutely."

You reply "absolutely" because that is what we do. Then you make the logo ten per cent bigger, and the client says it is perfect, and to be fair to the client, it does look slightly better.

![Infographic: the five stages of a 3D project. Denial: it's just a cube. Anger: why is it upside down? Bargaining: what if we bake the lighting? Depression: nine frames per second. Acceptance: absolutely, I'll make the logo bigger.](/images/journal/three-js-cube/en/04-five-stages.webp)
*The five stages of a 3D project. Most of us go through all of them before lunch.*

## the part where I defend it

Behind the jokes, I like Three.js a great deal, and I would build with it again tomorrow. Probably will.

It is a free, open-source JavaScript library, first published by Ricardo Cabello, better known as Mr.doob, in 2010. It sits on top of WebGL, the part of the browser that can talk to the graphics card, and turns what would be pages of low-level graphics code into something a web designer can reason about: a scene, a camera, some lights, some objects. Anyone with a modern browser can see the result. Nobody has to install anything.

And used with some judgement, it lets a website explain things that a photo cannot.

On Day 16, for Leonidas Ritual, a Belgian chocolate boutique in Marbella, [a single praline comes apart layer by layer as you scroll, like an exploded diagram in a watchmaker's catalogue](https://wellyington.github.io/journal/en/articles/by-weight-by-hand/), so you can see what is inside before you choose a box. On Day 14, Coolclima's air-conditioning units are drawn as fine blue wireframes, with the air they move drawn as streams of light, because a technical trade deserves better than a stock photo of a white box on a white wall. On Day 13, for Damorph, [a red line form changes shape as you scroll through the agency's disciplines](https://wellyington.github.io/journal/en/articles/a-brand-that-keeps-moving/), so the idea of a brand that keeps moving is something you watch rather than read. On Day 15, the first screen is a club, a DJ behind the decks in front of a crowd, at 124 beats per minute.

In each case, the 3D has a job. It shows what is inside, or how something works, or what a place feels like. That is the whole test, and it is a simple one: if you removed the 3D, would the visitor understand less? If the answer is no, you have built a very expensive screensaver.

Building in 3D also changes how you think about a page. You stop arranging boxes and start arranging space. You think about where the visitor's eye is, where the light comes from, what is in front of what. It is closer to set design than to layout, and that is where most of the fun is, and also most of the danger.

## when the cube should stay in the box

Here is the unfashionable part. Most websites do not need 3D, and some are worse for it.

Of the last eight sites I built for the challenge, three had no 3D at all, and they were none the worse for it. On Day 17, Marcco Imóveis, [the city that turns from day to night is a flat, layered drawing](https://wellyington.github.io/journal/en/articles/the-right-address/), and it loads quickly on a phone in Brazil. On Day 20, [Marbella Superhost's first screen is a photograph of one of their homes with a booking search across the bottom](https://wellyington.github.io/journal/en/articles/hosted-like-home/), because that is what a guest came for. Nobody planning a holiday wants to orbit a villa. They want to know if it is free in August.

Three things to think about before you say yes. First, speed. Google measures how long a page takes to show its main content, and a library of nearly seven hundred kilobytes, plus a model, plus its textures, can push that past the two and a half seconds it considers good. I wrote about that, and nine other ways a website quietly loses clients, in [ten reasons your website isn't bringing in clients](https://wellyington.github.io/journal/en/articles/why-your-website-isnt-bringing-clients/). Second, upkeep. A 3D scene is one more thing that browsers, phones and libraries will change underneath you, and one more thing someone has to look after, which I wrote about in [the website that looks after itself](https://wellyington.github.io/journal/en/articles/the-website-that-looks-after-itself/). Third, everyone who cannot see it: old phones, blocked graphics, people who have asked their device to reduce motion. They are your visitors too, and they deserve a page that works.

So before any 3D goes live on a site of mine, it gets the same pre-flight check.

![Infographic: a pre-flight checklist for a 3D website. Does the 3D do a job? Is there a fallback if the device cannot draw 3D? Does it draw less on phones? Does it stop when it scrolls out of view? Does it respect reduce motion? Has the model been put on a diet? Are the library and fonts served from your own site? Does the page still work without it?](/images/journal/three-js-cube/en/05-preflight.webp)
*The pre-flight checklist. Eight questions, and every one has been learned the hard way.*

Does it do a job? If the answer is "it looks cool", try harder. Is there a fallback? On Days 13 and 14, if a device cannot draw 3D at all, [the scene is replaced by a deep gradient and the page works just the same](https://wellyington.github.io/journal/en/articles/designing-the-air/). Does it draw less on phones? Does it stop drawing when nobody can see it? Does it respect reduce motion? On Day 18, for anyone who has asked, the road stops streaming, the wheels stop turning and the camera cuts straight to each shot. Has the model been on a diet? Are the library and the fonts served from your own site, so that opening the page does not tell a third party who is visiting? And finally, the most important one: if you switched the whole scene off, would the page still sell, explain and convert? If not, the problem is not the 3D. The problem is the page, and the cube was hiding it.

## I'll just add one more animation

Three.js is not for the faint-hearted. It is for people who look at a perfectly good website and think, "but what if it were a world?" It is for people who will happily bring physics, lighting and graphics-card arithmetic into a project that could have been finished with a decent CSS fade, and then complain about it at length, in articles like this one.

And it is worth it. Because there is a moment, usually very late, when the light falls on the glass just right, the camera eases into place, the phone stays cool in your hand and the whole thing turns in the browser like it was always meant to be there. A normal website rarely gives you that feeling. It is the closest web design comes to a rocket clearing the tower.

Then the client asks for a slightly bigger logo, and it is back to the launch pad.

The cube does not mind. The cube will be fine. It will still be turning slowly in the dark long after your weekend has been declared legally dead, long after this article has been forgotten, long after the client has changed the logo again. It does not judge. It does not hurry. It just rotates, indifferent, like the planet, like the deadline.

I am a web designer in Estepona, on the Costa del Sol, and I build websites for businesses in Spain and beyond, some of them with cubes, most of them without. If you are wondering whether your site needs 3D, or whether it simply needs to load faster and say what you do, write to me from [the main site](https://wellyington.github.io/). I will tell you honestly, in plain language, which one it is. And if you would like to see the cubes in their natural habitat, the whole run is in the [100 Days archive](https://wellyington.github.io/journal/en/archive/).
