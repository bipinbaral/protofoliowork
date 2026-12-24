# SEO Implementation Report

**Branch:** `seo/foundation`, based on `master` at `d03e2ac`
**Status:** committed locally. **Not pushed, not deployed.**
**Date:** 24 December 2026

The design, colours, layout, animations and functionality are unchanged. Nothing was deleted: the sample collections and the old `/portfolio` page are still in the code; they are now redirected or noindexed.

---

## 1. Changes by file

| File | Change |
|---|---|
| `src/lib/constants.ts` | `SITE_NAME` changed from "Bipin Creates (Bipin Baral)" to **"Bipin Baral"**, which is used in every title suffix and as `og:site_name`. Added `BRAND_NAME = "Bipin Creates"`. |
| `src/lib/schema.ts` (new) | Shared structured-data helpers: one Person (`/#person`) and one WebSite (`/#website`) with stable `@id`s, the `sameAs` list, a breadcrumb builder and a JSON-LD serializer. |
| `src/app/layout.tsx` | New home title and description (name first). Added `applicationName`, `authors`, `creator`, `publisher`. Open Graph type is now `profile` (first and last name). Optional `GOOGLE_SITE_VERIFICATION` env var. Replaced the old Person JSON-LD with a WebSite + Person graph. Person changes: photo instead of logo, WhatsApp removed from `sameAs`, `knowsAbout`, region "Bagmati". |
| `src/app/page.tsx` | Removed the duplicate, conflicting Person JSON-LD. Added `ProfilePage` (mainEntity → `/#person`). |
| `src/components/Hero.tsx` | H1 text changed to "Bipin Baral — Graphic Designer, UI/UX & Web Developer in Nepal". Same style; on mobile it wraps to the same height as before (44 px). |
| `src/components/About.tsx` | Intro sentence now names you and ties you to the brand: "I'm Bipin Baral, the graphic designer, UI/UX designer and web developer behind Bipin Creates, based in Kathmandu, Nepal." |
| `src/data/serviceData.ts` | Rewrote all 6 service `metaTitle`s to match search phrasing (e.g. "Web Developer in Kathmandu, Nepal \| Bipin Baral"), and all 6 `metaDescription`s as natural sentences. |
| `src/app/services/[slug]/page.tsx` | JSON-LD is now a graph: `Service` (provider = you, area served Kathmandu and Nepal), `BreadcrumbList`, and the existing `FAQPage`. |
| `src/app/projects/[category]/page.tsx` | Fixed the wrong H1s ("Logo Design" on 3 unrelated pages, "Web" on web-design). Added a specific intro sentence per collection, also used as the meta description. Added `CollectionPage` + `ItemList` + `BreadcrumbList` JSON-LD. Unlinked sample collections are `noindex, follow`. |
| `src/app/projects/[category]/[id]/page.tsx` | Added `CreativeWork` (creator = you) + `BreadcrumbList` JSON-LD. Logo alt text changed from "Logo" to "<Project> logo". |
| `src/components/blog/BlogJsonLd.tsx` | Article author and publisher now reference `/#person`, so the separate "Bipin Creates" Person is gone. Added `isPartOf` the website. |
| `src/app/blog/page.tsx` | Title "Design & Web Development Blog \| Bipin Baral" and a rewritten description. |
| `src/app/sitemap.ts` | Excludes the 3 unlinked sample collections (and their items). 23 → 20 URLs. |
| `src/data/projects.ts` | Added `LISTED_COLLECTIONS` (collections linked from the site), used by the sitemap and the noindex rule. |
| `next.config.ts` | 308 redirects: `/portfolio` → `/#projects`; `/portfolio/brand-identity` → `/projects/logo-design`; `/portfolio/uiux-design` → `/projects/uiux-design`; `/portfolio/digital-marketing` → `/projects/print-media`. |

**Separate commit on the same branch:** `344ead1` adds Southern Pulse as the first card in the home page's Recent Work slider. You asked for this during this task; it's committed separately so it can ship on its own.

## 2. Verification (production build, `next start`)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run build` | Pass: 61 static pages, no new warnings |
| ESLint on the changed files | 5 problems before and 5 after: the same pre-existing ones (`any` in the project page, unused variables in `blog.ts` and services). None are new. |
| Titles on all 20 sitemap pages | All unique and end in "\| Bipin Baral". Home is 62 characters, service pages 37–54. Blog posts are 63–70 (left as they are). |
| H1 on every page | One per page, correct for every collection |
| Canonical on every page | Points to its own `https://www.baralbipin.com.np/...` URL |
| `robots` meta | `index, follow` on the 20 sitemap pages; `noindex, follow` on `/projects/path-study-in-usa` (same for the other two samples) |
| JSON-LD | Parsed on the home, service, collection, project and blog pages. All `@id` references resolve, with no dangling references. Types found: WebSite, Person, ProfilePage, Service, FAQPage, CollectionPage, ItemList, CreativeWork, BlogPosting, BreadcrumbList. |
| Redirects | `/portfolio` → 308 to `/#projects`; `/portfolio/brand-identity` → 308 to `/projects/logo-design` |
| Visual check | The desktop hero renders the new H1 on one line in the same pill style. On mobile the H1 is 44 px tall, the same as the live site. The Recent Work slider shows Southern Pulse first, and its viewer opens with the "View Casestudy" link to southernpulse.com.au. |
| Not checked | Google's Rich Results Test (needs a public URL; run it after deploying, see GOOGLE_SEARCH_CONSOLE_GUIDE.md Step 3). A new Lighthouse run (the changes add only about 1.5 KB of inline JSON and no JavaScript). |

## 3. Before → after: key titles

| Page | Before | After |
|---|---|---|
| Home | Bipin Creates (Bipin Baral) — Graphics, UI/UX Designer & Web Developer in Nepal (79) | Bipin Baral — Graphic Designer, UI/UX & Web Developer in Nepal (62) |
| Web development | Web Development Services in Nepal \| Bipin Creates (Bipin Baral) | Web Developer in Kathmandu, Nepal \| Bipin Baral |
| Graphic design | Graphic Design Services in Nepal \| Bipin Creates (Bipin Baral) | Graphic Designer in Kathmandu, Nepal \| Bipin Baral |
| UI/UX | UI/UX Design Services in Nepal \| Bipin Creates (Bipin Baral) | UI/UX Designer in Nepal \| Bipin Baral |
| Web projects | Web Design Projects \| Bipin Creates (Bipin Baral), H1 "Web" | Website Design & Development Projects \| Bipin Baral, H1 "Website Design & Development" |
| Poster collection | H1 "Logo Design" (wrong), indexed, in sitemap | H1 "Poster Design", noindexed, out of sitemap |

## 4. Not done in code, and why

| Item | Reason | Where it's covered |
|---|---|---|
| Vercel apex redirect 307 → 308 | Dashboard setting; I don't have access | GOOGLE_SEARCH_CONSOLE_GUIDE.md Step 0 |
| Search Console verification, sitemap submission, indexing requests | Needs your Google account | GOOGLE_SEARCH_CONSOLE_GUIDE.md |
| Google Business Profile | Needs your account and a real verification | GOOGLE_SEARCH_CONSOLE_GUIDE.md Step 6 |
| Career-date mismatch (site vs LinkedIn) | Only you know the correct dates | SEO_AUDIT_REPORT.md E8 |
| New blog articles | Must use your real prices and experience; writing them for you would mean inventing facts | KEYWORD_STRATEGY.md §3 |
| `LocalBusiness` / review schema | You have no public address; self-published review markup is ineligible and risky | SEO_AUDIT_REPORT.md §4 |
| Custom 404 page, shorter blog titles, per-page OG images | Low impact; optional | SEO_AUDIT_REPORT.md T6, O6, O7 |
| Home mobile main-thread freeze | Waiting on real-visitor data from Speed Insights (enable it in Vercel) | WEBSITE_AUDIT.md |

**Please confirm one thing:** the `sameAs` list includes `https://www.behance.net/bipinbaral`. Google's results show it's your profile, but Behance blocked my direct check, so it's worth a glance.

## 5. To deploy

When you approve, merge `seo/foundation` into `master` and push; Vercel deploys automatically. Then follow GOOGLE_SEARCH_CONSOLE_GUIDE.md Steps 0–3.

---

## 6. Update: connecting "Bipin Baral" and "Bipin Creates" (branch `seo/brand-identity`)

**Goal:** Bipin Baral stays the primary identity; Bipin Creates is his professional brand, and both lead to this site.

**Already in place:**
- The footer reads "Bipin Creates, by Bipin Baral".
- The copyright line says "© Bipin Baral".
- The About intro says "…the developer behind Bipin Creates".
- Every title ends with "| Bipin Baral".

**Changes:**

| Area | Change |
|---|---|
| Structured data | New `Organization` "Bipin Creates" (`/#bipincreates`) with logo, `founder` and `member` set to Bipin Baral, and the same social profiles. The Person now has `brand` and `worksFor` set to Bipin Creates, plus `givenName`/`familyName`, "Frontend Developer" in `jobTitle`, and Frontend development and React in `knowsAbout`. The WebSite has `author` and `copyrightHolder` set to Bipin Baral, `publisher` set to Bipin Creates, and alternate names "Bipin Creates" and "Bipin Baral \| Bipin Creates". The ProfilePage `mentions` Bipin Creates. |
| Home title and OG | "Bipin Baral (Bipin Creates) — Graphic Designer & Web Developer in Nepal". The name stays first. |
| Home description | "Bipin Baral is a graphic designer, UI/UX designer and web developer in Kathmandu, Nepal. Bipin Creates is his design and web development brand." |
| Hero text | Fixed the missing full stop: "Hi, I'm Bipin Baral. I craft…" |
| Web development service | The description now says "web and frontend developer". |

**Unchanged on purpose:**
- `og:site_name` and the title suffix stay "Bipin Baral", and the H1 still leads with your name.
- No `LocalBusiness`, because there's no public address.
- No second website or duplicate pages.

**Verified on a local production build:** WebSite, Person, Organization and ProfilePage are present, and every reference resolves.

**Keep the profiles consistent (you):**
- Use "Bipin Baral" as the person's name and "Bipin Creates" as the brand everywhere: LinkedIn headline, Behance, Facebook page "Bipin Creates", Instagram bio "Bipin Baral · Bipin Creates".
- Each profile should link to https://www.baralbipin.com.np/.
