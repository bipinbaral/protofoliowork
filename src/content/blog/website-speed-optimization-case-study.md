---
title: "How I Made My Portfolio Load 17x Lighter: A Website Speed Case Study"
description: "A real Core Web Vitals case study: how I cut my portfolio's mobile page weight from 11 MB to 0.6 MB and its LCP from 28.5s to 4.3s, and what you can copy."
category: "Web Development"
author: "Bipin Baral"
publishedAt: "2026-12-24"
featuredImage: "/images/blogs/website-speed-case-study.webp"
---

Most "speed up your website" guides list twenty tips and leave you to guess which ones matter. This one is different: it's what I actually found and fixed on **this website**, the portfolio you're reading right now, with the numbers before and after.

The short version: my home page was downloading **11 MB on a phone**, and its main content took **28.5 seconds** to appear in a simulated mobile test. After a focused round of fixes, it downloads **0.64 MB** and shows its main content in about **4.3 seconds**. The design didn't change. Nothing was removed.

> A slow website isn't a technical detail. It's the first impression a client gets, and on mobile data in Nepal it can be the last one.

## The numbers before and after

All measurements below come from Lighthouse running a simulated mid-range phone on a throttled connection, against the same production build. Lab numbers like these are useful for comparing before and after; real visitors' numbers will differ.

| Page (mobile) | Before | After |
| --- | --- | --- |
| Home page download size | 11 MB | 0.64 MB |
| Home page LCP (main content visible) | 28.5 s | 4.3 s |
| A project case study page, LCP | 31.5 s | 4.5 s |
| Home page LCP on desktop | 4.3 s | 0.9 s |
| UI/UX projects page, layout shift (CLS) | 0.537 | 0 |

If you're new to the terms, the three **Core Web Vitals** Google uses are:

- **LCP (Largest Contentful Paint):** how long until the biggest piece of content, usually a hero image or headline, appears. Good is 2.5 seconds or less.
- **INP (Interaction to Next Paint):** how quickly the page reacts when someone taps or clicks. Good is 200 ms or less.
- **CLS (Cumulative Layout Shift):** how much things jump around while loading. Good is below 0.1.

## Problem 1: the whole page was invisible until JavaScript finished

This was the biggest issue, and it's extremely common on animated portfolio sites.

Every section faded in with a JavaScript animation library. To make the fade work, each section started at `opacity: 0` and waited for the script to load, run and start the animation. On a slow phone, that meant the content was technically there, but invisible, for many seconds. To a visitor it looks like a blank page. To Google's measurement it means the main content hasn't painted yet.

### The fix: let CSS do the entrance, not JavaScript

I kept the same fade-and-slide effect, but moved it into CSS so it can start the moment the HTML arrives:

```css
.reveal {
  animation: reveal-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

@keyframes reveal-up {
  from { opacity: 0; transform: translateY(24px); }
}

@media (prefers-reduced-motion: reduce) {
  .reveal { animation: none; }
}
```

For sections further down the page, a small `IntersectionObserver` marks them as "pending" only after the script runs, so they still animate as you scroll. The important rule: **if JavaScript is slow or fails, the content is still visible.** Animation should decorate content, never gate it.

## Problem 2: images were far bigger than they needed to be

Most of those 11 MB were images. A few examples of what I found:

- Project thumbnails displayed at roughly 320 px wide were being downloaded at full original size, one of them 4000 px wide.
- One case-study graphic was a **9.5 MB SVG**. SVG sounds lightweight, but this one had a huge photo embedded inside it. Converted to WebP it became **646 KB**, and the small cover version shown on cards is just **38 KB**.
- Images far below the fold were downloading immediately, competing with the hero image for bandwidth.

### The fix: serve the right size, in the right format, at the right time

On a Next.js site, the built-in image component does most of the work if you give it the right information:

```tsx
<Image
  src="/images/projects/cover.jpg"
  alt="Altiscale Lab brand identity on business cards"
  width={1200}
  height={800}
  sizes="(min-width: 768px) 320px, 280px"
/>
```

The `sizes` attribute is the part people skip. Without it, the browser assumes the image might be as wide as the screen and downloads a large version. With it, a 320 px card gets a 320 px-class image, converted to WebP automatically.

Then two rules:

1. **Lazy-load everything below the fold.** The image component does this by default.
2. **Load the one main image early.** Mark the hero or first visible image with `preload` (`priority` in Next.js 15 and earlier) so it isn't queued behind everything else.

If you're not using Next.js, the same ideas apply with plain HTML: `srcset` and `sizes`, `loading="lazy"` on lower images, and `fetchpriority="high"` on the main one.

## Problem 3: the layout jumped while loading

The UI/UX projects page had a layout shift score of 0.537, more than five times the "poor" threshold. Cards loaded without a reserved height, so as each image arrived, everything below it was pushed down. If you've ever tapped a button and hit the wrong thing because the page moved, this is why.

### The fix: reserve the space before the image arrives

Giving every image container a fixed aspect ratio solves it:

```css
.card-image {
  aspect-ratio: 16 / 10;
}
```

The box is the right size from the first frame, so nothing moves when the image fills it. After this change, the page's CLS dropped to 0.

## Problem 4: animations that never stopped

My portfolio has a custom cursor trail and a softly glowing background that follows the mouse. They're part of the design, so removing them wasn't an option. But both were running an animation loop 60 times a second, **all the time**, even when nothing was moving.

### The fix: animate only when something changes

Both effects now start their loop when the mouse moves and stop once everything has settled. They look identical, but an idle page now does almost no work. They also respect the **reduce motion** setting on phones and computers, which is an accessibility win as well as a performance one.

```js
let running = false;

function onMove() {
  if (!running) {
    running = true;
    requestAnimationFrame(tick);
  }
}

function tick() {
  const settled = updatePositions();
  if (settled) {
    running = false;
    return;
  }
  requestAnimationFrame(tick);
}
```

## Problem 5: small things that add up

- **An analytics script was included twice.** One line removed.
- **Navigation links were plain `<a>` tags** in a few places, so moving between pages reloaded the whole site. Switching them to the framework's link component made page changes near-instant.

None of these were dramatic alone, but together they made the site feel noticeably snappier.

## What's still not perfect

I'd rather be honest than present a perfect score. On a simulated low-end phone, the home page still has a short period, roughly a second, where the main thread is busy and taps can feel delayed. It's a home page with a lot going on: logo marquees, sliders and many images.

Lab tests on one laptop are noisy for this kind of problem, so I'm now measuring **real visitors' INP** with Vercel Speed Insights before deciding what to change. That's my general advice too: fix the big, obvious problems from lab tests, then let real-user data guide the fine-tuning.

## A checklist you can use on your own site

Run your site through [PageSpeed Insights](https://pagespeed.web.dev/) on mobile, then work through this list in order. The first items usually give the biggest wins.

1. **Is your main content visible without JavaScript?** If sections start invisible and fade in via script, fix that first.
2. **What's your page weight on mobile?** If it's several megabytes, images are almost always the reason.
3. **Are images sized for how they're displayed?** Use `sizes`/`srcset` and modern formats (WebP or AVIF).
4. **Are below-the-fold images lazy-loaded, and the main image loaded early?**
5. **Does anything jump while loading?** Give images and embeds a fixed aspect ratio.
6. **Do animations run when nothing is happening?** Pause loops when idle; respect reduced motion.
7. **Are scripts duplicated, or loaded on pages that don't need them?**
8. **Does moving between pages reload everything?** Use your framework's client-side links.

Speed work doesn't have to mean a redesign. Every fix above kept the website looking exactly the same, and that's usually possible if you find the real bottleneck instead of guessing.

If you'd like a fast, well-built website for your business, take a look at my [web development services](/services/web-development) or browse the [websites I've designed and built](/projects/web-design). For the design side of performance, my article on [UI/UX best practices](/blog/ui-ux-best-practices-2026) covers why speed is part of the user experience.
