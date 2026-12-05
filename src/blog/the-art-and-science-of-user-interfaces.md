---
title: "Frameworks Change, People Don't"
date: 2026-02-24
description: "[bridge: Frameworks change every year. The person pressing the button doesn't.]"
tags: ["css", "accessibility", "design"]
layout: layouts/post.njk
hero: grid
heroSide: right
---

I have grown professionally accustomed to the general view of CSS and HTML as not real programming languages. While that is technically true for HTML, better defined as a markup language, the snobbery completely ignores what the two languages together build the base for: the final user experience.

These languages connect directly to the human using them, and translating behaviour goes through the craft of writing semantic HTML. [bridge: Every action a person takes on a page has to be written down in the markup first.]

I once built a nice full-background video, without a play and pause button. Someone opening the website had no way of stopping it.

I found out what reduced motion was for while working on a report on accessibility. [bridge: Some people get dizzy or sick from motion on a screen, and many of them turn on "Reduce motion" in their phone or computer settings.] [bridge: A page can read that choice through CSS, with the `prefers-reduced-motion` media query.] So I changed it: I added a button to play and pause, and made the video respect the reduced motion setting.

The best interfaces are invisible. They don't draw attention to themselves; they simply work. This requires deep empathy: understanding that some users navigate with keyboards, that some can't see color, that some are on slow connections with small screens.

Frameworks change every year. Build tools come and go. But the fundamentals (HTML, CSS, accessibility, performance) remain constant. [bridge: They last because the behaviour they translate does not change.]

[bridge: Somewhere on that page there is now a small button in the corner.] [bridge: Most visitors will never press it.] [bridge: The ones who need it can.]

It's about making the right thing the easy thing.
