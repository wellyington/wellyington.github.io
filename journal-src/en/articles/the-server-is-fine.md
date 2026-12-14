---
date: 2026-12-14 08:30:00 +0100
ref: the-server-is-fine
title: "the server is fine"
category: "Web Cafe"
tags: [web cafe, next.js, self-hosting, incident report, web security]
lede: "A website that kept dying while its server looked perfectly healthy: an old Next.js vulnerability, bots knocking on a door the site never used, five more weaknesses hiding in the walls, and what it took to make it reliable rather than merely running."
seo_title: "Next.js Site Hangs but the Server Is Fine: a Production Incident"
description: "A darkly funny incident report: a self-hosted Next.js 13.5.1 site on Google Cloud with Coolify, Docker and Traefik kept freezing with healthy CPU and memory. The cause was CVE-2024-56332, plus five other weaknesses, an upgrade to Next.js 15 and React 19, and the tests that proved the fix."
keywords:
  - "Next.js website hangs but server resources are fine"
  - "CVE-2024-56332 Next.js Server Actions denial of service"
  - "bots sending Next-Action header POST requests"
  - "self-hosted Next.js on Coolify Docker and Traefik"
  - "upgrade Next.js 13 to Next.js 15 and React 19"
  - "React 19 peer dependency errors without legacy-peer-deps"
  - "Supabase client request timeout in Next.js"
  - "disable Next.js image optimizer when not using next/image"
  - "Next.js middleware is not enough for authentication"
  - "web development horror stories"
image: https://wellyington.github.io/images/journal/the-server-is-fine/en/01-cover.webp
image_alt: "Illustration: a server dashboard with every vital sign in green, memory 312 MB, CPU negligible, restarts zero, container running, beside a browser window with a loading spinner that never stops, under the headline The server is fine."
image_caption: "Every light is green. Nobody can open the website."
---

There is a particular kind of silence that only happens in web development. It is the silence of a website that is not down, exactly. It is not throwing errors at visitors. It is not showing a sad cloud or a 502. It is simply not answering. You type the address, the little circle in the browser tab starts to spin, and it keeps spinning, politely, forever, like a waiter who has taken your order and then emigrated.

Then you open the server dashboard, and everything is fine.

Memory is fine. CPU is fine. The container is running. Nothing has restarted. Nothing has been killed. The monitoring is a field of green lights, the digital equivalent of a doctor telling the family that the patient's vital signs are excellent while the patient lies there not breathing.

This is the story of one of those websites, a client site I recently had to bring back from the dead. It is also the story of how a site can be killed by a feature it never used, why a bigger server would have changed nothing, and why "it builds and the homepage loads" is the web's most dangerous sentence.

## the crime scene

The site ran on a self-hosted virtual machine on Google Cloud, managed through Coolify, with the application in its own Docker container behind Traefik. A respectable setup. You control your own deployments, your own resources, your own network. You also control your own disasters, which is the part nobody puts on the landing page.

The symptoms were simple and cruel. Every so often, the website stopped responding. Pages stopped loading. Requests went in and nothing came out. Restarting the application brought everything back to life, which is the most suspicious thing a broken system can do. A website that recovers after a restart is not healed. It is just waiting for its next appointment.

The framework was Next.js 13.5.1.

Keep that number in mind. It is the murder weapon.

## the vital signs were excellent

The first instinct with a frozen website is to blame the machine. It must be out of memory. The CPU must be pinned at a hundred per cent. Something must be crashing and restarting in a loop. So you check, and the checks come back like a clean blood test:

- About 3.8 GB of server memory still available.
- Around 312 MB used by the affected application.
- Negligible CPU usage.
- No Docker container restarts.
- No sign of an out-of-memory kill.

The container stayed up even while the website was unreachable. That is the detail that matters. This was not a server crash. A crashed server at least has the decency to look dead. This was something inside the application, alive and well and holding the door shut.

![Infographic: the autopsy report. Memory available, 3.8 GB, normal. Application memory, 312 MB, normal. CPU, negligible, normal. Container restarts, zero, normal. Out-of-memory kills, zero, normal. Website, not answering, deceased. Cause of death: pending.](/images/journal/the-server-is-fine/en/02-autopsy.webp)
*The autopsy report. Everything normal, except the part anyone can see.*

This is where a lot of people do the expensive thing. They upgrade the server. More memory, more cores, a bigger machine, a bigger invoice. And for a few days it might even look as if it worked, because most problems take a while to come back. But if your request handler is waiting forever, a bigger server only gives it a more comfortable room to wait in.

## the clue in the logs

The application logs had one line that stood out from the noise:

`TypeError: Cannot read properties of undefined (reading 'workers')`

It is not a dramatic line. There is no screaming in it. It is the kind of message you scroll past fifty times on a normal day. But it pointed away from the machine and straight at the framework, and in this kind of investigation, that is the moment the detective puts down the coffee.

## the door nobody installed

The culprit was CVE-2024-56332, a denial-of-service vulnerability in older Next.js releases.

It concerns Server Actions, a Next.js feature that lets a form or a button call code on the server directly. Requests for Server Actions carry a special header called `Next-Action`. Automated bots, which spend their whole lives trying every door handle on the internet, send POST requests with that header to see what happens. On the affected versions, what happens is that Next.js runs into an internal error while handling the request and leaves the connection open. Not for a while. Indefinitely.

Here is the dark part. This application did not use Server Actions. Not once. Nobody had built a single one.

It did not matter. The old framework still exposed the request path that handled them. It is like being burgled through a back door you never had installed, in a house you were told came without back doors, by someone who only found it because they try every wall in the street.

One hanging request is nothing. Bots, however, do not send one. As those requests piled up, each one holding a connection open and going nowhere, the application slowly ran out of room for real visitors. The container stayed alive. The memory graph stayed calm. The CPU had a quiet day. And the website, from the outside, was dead.

![Infographic: how an unused feature kills a website. Step one, a bot sends a POST request with a Next-Action header. Step two, Next.js 13.5.1 hits an internal error. Step three, the connection stays open forever. Step four, the bot sends another one. Step five, real visitors wait in a queue that never moves. Server Actions used by the site: none.](/images/journal/the-server-is-fine/en/03-hanging-request.webp)
*How a feature you never used can still take you down.*

The fix existed. The vulnerability was patched in Next.js 13.5.8 and later releases. The site was sitting on 13.5.1, a few small numbers away from safety, the way people always are in horror films: one door, one flight of stairs, one patch release.

So upgrading the framework was not optional. But when you open up a wall to fix one pipe, you tend to find other things in there.

## five more bodies in the walls

The security audit turned up five other weaknesses. None of them caused the freeze on their own, but each one either gave the server work it did not need or left a window open for abuse. A good incident is never just one thing. It is one thing and a supporting cast.

**One: an image optimiser nobody was using.** Next.js has a built-in image optimisation endpoint. On this site it was configured to accept images from wildcard Supabase hostnames, with a cache lifetime of thirty days. The application did not use `next/image` at all. Its images were already being turned into WebP files during the build and served directly. So the site was running a public service that resized pictures for anyone who asked, for no benefit to itself. It is the server equivalent of leaving the shop open all night with the lights on and nobody inside. It was switched off.

**Two: database requests with no timeout.** The Supabase client had no explicit request timeout. If a database request got stuck, the application would wait. And wait. There was no point at which it would give up, which is admirable in a dog and catastrophic in a web server. An eight-second timeout went in, so a stuck request now fails, cleanly, instead of holding a connection open until the heat death of the universe.

**Three: a cache with no sense of proportion.** The content management system was clearing the cache for the entire website after ordinary content updates. Fix a typo in one article, and the whole site was told to forget everything it knew and start again. The caching was redesigned around targeted revalidation: cache tags per database table and more careful invalidation of specific paths, so a change only refreshes what it actually touches. Shared database readers were also wrapped in React's `cache()`, so the same query is not run three times in a single request by three parts of the page that never talk to each other.

**Four: a journal that answered every knock.** Unknown journal addresses were rendered on the fly, which meant every made-up URL triggered a database query. Bots love made-up URLs. The routing was changed so an unknown article slug simply returns a 404 without asking the database anything. There is one honest trade-off here: publishing a brand new journal address now needs a redeployment. Editing existing articles still works without rebuilding anything.

**Five: a lock with the key taped to it.** The private studio, the area where content is edited, was using a fixed cookie value for its login. Some of its API routes did not check whether the person calling them was logged in at all; they trusted the middleware to have done it. Middleware alone was not enough, because of a known Next.js middleware-bypass vulnerability. If the only guard is at the gate, and the gate has a known way round it, you do not have a guard. You have a decoration.

The studio login was rebuilt around signed HMAC-SHA256 sessions with an expiry time. Protected pages and API routes now check the session on the server, each one, every time. That was not a performance tweak. That was a security fix that happened to be found during a performance investigation, which is how most security fixes are found: while looking for something else.

![Infographic: the line-up of five other suspects, before and after. Image optimiser: public, wildcard Supabase, thirty-day cache, then disabled. Database requests: no timeout, then eight seconds. Cache invalidation: the whole site, then targeted tags and paths. Unknown journal URLs: a database query each, then a 404. Studio login: fixed cookie value, then signed HMAC-SHA256 sessions checked on the server.](/images/journal/the-server-is-fine/en/04-line-up.webp)
*The supporting cast. None of them did it alone. All of them were in the room.*

## the upgrade, or how to move house without packing

The framework upgrade was not a patch-level nudge. It was a move.

| Component | Before | After |
|---|---|---|
| Next.js | 13.5.1 | 15.5.29 |
| React | 18.2.0 | 19.3.1 |
| Node.js | not explicitly pinned | 22.x |

"Not explicitly pinned" deserves its own moment of silence. It means the version of Node.js running the site was whatever the build environment felt like that day. Most of the time that works. Most of the time.

Moving to React 19 did what major upgrades always do: it found the one old package that still thinks it is 2023. The first deployment through Coolify failed because an older version of `cmdk` declared a React 18 peer dependency and refused to cooperate.

There is a famous way around that. You add `--legacy-peer-deps` to the install, npm stops complaining, the build goes green and everybody goes to lunch. It is the software equivalent of taking the batteries out of the smoke alarm because it keeps beeping. It did not go in. The incompatible packages were updated to versions that support React 19, and the new set of dependencies was tested with a normal npm install, strict peer-dependency checks and full production builds.

The successful deployment went out through Coolify using Railpack.

And here is the one piece of good news in this whole story that nobody had to fight for: the failed build did not take the website offline. Coolify kept the previous container serving traffic until the replacement built successfully. Visitors never saw the failure. Somewhere in the infrastructure, something was being sensible, quietly, without being asked.

## the tests, or checking the body is really dead

A fix you have not tested is a theory. So the updated application was poked with exactly the kinds of requests that used to hurt it, and some ordinary ones to make sure nothing normal had broken.

| Test | Result after the fix |
|---|---|
| Invalid Server Action request | 404 in about 4 ms |
| Public image optimiser endpoint | 404 |
| Unknown journal article | 404 in about 18 ms |
| Unauthenticated write to the studio API | 401 |
| Normal public pages | 200 |

Look at that first line again. The same kind of request that used to hang the site forever now gets told no in about four milliseconds. That is the whole incident in one row: the difference between a door that swallows people and a door that is simply locked.

![Infographic: the toe tags. Invalid Server Action request, 404, about 4 ms. Public image optimiser, 404. Unknown journal article, 404, about 18 ms. Unauthenticated studio API write, 401. Normal public pages, 200. Redeployed and confirmed live on 14 December 2026.](/images/journal/the-server-is-fine/en/05-toe-tags.webp)
*The test results. Four polite refusals and one welcome.*

The site was redeployed and confirmed live on 14 December 2026.

To be precise about what is and is not done: the full incident report also lists extra protections at the proxy, healthchecks and resource limits as follow-up work. Not all of them were confirmed as deployed at the time of the report. I would rather say that plainly than let a tidy ending imply a finished one. The fire is out. The fire alarms are on the shopping list.

## what the green lights don't tell you

Running your own infrastructure is a lot like owning a house instead of renting. You choose everything. You also fix everything, including the things you did not know a house could have.

A container marked as running does not mean the application inside it is healthy. It means a process exists. A dead website can be a perfectly running container, in the same way a shop can be open with the door jammed shut. Low CPU does not mean everything is working; sometimes it means nothing is working and the machine is very relaxed about it. And adding capacity will never fix a request that waits forever. It just gives the waiting more space.

The lesson I keep coming back to is the boring one. Investigate the application, not just the machine it lives on. For a production Next.js site, keeping the framework up to date, keeping dependencies compatible, putting timeouts on the database, caching with some discipline and enforcing authentication on the server are not chores you do after the infrastructure. They are the infrastructure.

I wrote a while ago about [the website that looks after itself](https://wellyington.github.io/journal/en/articles/the-website-that-looks-after-itself/), and about what is actually worth paying for once a site is live. This is the less glamorous side of that same idea. A website does not look after itself because it was built well once. It looks after itself because somebody keeps the framework current, closes the doors nobody uses and checks the locks on the ones they do.

It is also a useful counterweight to my own [every website starts with a cube](https://wellyington.github.io/journal/en/articles/every-website-starts-with-a-cube/), where the danger was a 3D scene that wanted too much. Here the danger was the opposite: a site that looked calm and simple and was quietly being strangled by requests it was never meant to receive.

## the takeaway

A deployment is not finished because the build succeeded and the homepage loaded. That is just the moment the patient sits up. The real question is what happens at three in the morning, when the site is alone with the internet, and a bot that never sleeps starts trying every handle on every door, including the ones you forgot you had.

This website did not need a bigger server. It needed a safer framework, database requests that know when to give up, a cache that only forgets what it should, routes that say no quickly, and a login that checks who you are every single time.

That is the difference between getting a website running and making it reliable enough to run in production. One of them looks fine on the dashboard. The other one is fine.

I am a web designer in Estepona, on the Costa del Sol, and I build and look after websites for businesses in Spain and beyond, including the unglamorous part that happens after launch. If your site keeps falling over while your server swears it is fine, write to me from [the main site](https://wellyington.github.io/). I will tell you in plain language whether it needs a bigger machine, or, much more likely, a better look at what is running inside it.
