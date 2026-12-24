# SEO Audit Report: baralbipin.com.np

**Site:** https://www.baralbipin.com.np (canonical host is `www`)
**Owner:** Bipin Baral, working as Bipin Creates
**Audit date:** 24 December 2026
**Method:**
- Read the source on branch `seo/foundation` (based on `master` at `d03e2ac`).
- Fetched every sitemap URL from the live site.
- Checked redirects and status codes with `curl`.
- Ran live Google searches in the browser (`gl=np`, `pws=0`, i.e. Nepal region, not personalised).
- Ran web searches for competitor research.

Severity scale: **Critical** (blocks ranking or indexing), **High** (clear ranking or click-through loss), **Medium** (weakens signals), **Low** (polish).
"Fixed" means it is fixed on branch `seo/foundation` and not yet deployed.

---

## 0. Where you stand today (evidence, not assumptions)

Live Google results on 24 December 2026 (Nepal region, non-personalised):

| Query | Your position | Notes |
|---|---|---|
| `Bipin Baral` | **#1 web result** | The other Bipin Baral (bipinbaral.com.np) appears below you. Google's AI Overview lists five different people with this name and describes you first. |
| `Bipin Creates` | **#1, with sitelinks** | The AI Overview correctly says "Bipin Creates is the creative brand and portfolio of Bipin Baral". Unrelated "Bipin creates" accounts (Birgunj Facebook, Instagram, YouTube) follow. |
| `graphic designer in nepal` | Not on page 1 | Page 1 is a Google Maps "local pack" of businesses with reviews, then Upwork, Twine, Behance, Facebook groups and agencies. |

**Why you may have seen the other site above yours:** Google results vary with location, device, search history and time. The competitor's domain is `bipinbaral.com.np`, an exact match for the name, and it ranks strongly for people searching from Pokhara or for software-engineering intent. The fixes below strengthen your position; they cannot guarantee it for every searcher.

---

## 1. Entity and personal-brand SEO

| ID | Issue | Severity | Evidence | Fix | Status |
|---|---|---|---|---|---|
| E1 | Titles led with "Bipin Creates", not your name | High | Home title: `Bipin Creates (Bipin Baral) — Graphics, UI/UX Designer & Web Developer in Nepal` (79 chars, truncated in results). Every other page ended in `\| Bipin Creates (Bipin Baral)` (29 chars). | Name first: `Bipin Baral — Graphic Designer, UI/UX & Web Developer in Nepal` (62). Suffix now `\| Bipin Baral`. | **Fixed** |
| E2 | Two conflicting `Person` objects on the home page | High | The layout and `page.tsx` each output a Person, with different `jobTitle` formats, no `@id`, and only one with `sameAs`. Google sees two people. | One Person with `@id: /#person`; every other schema references it. | **Fixed** |
| E3 | Person `image` was the logo, not a photo | Medium | `image: /images/logo-bipin-creates.png` | Now `/images/Profile.png` (your portrait). | **Fixed** |
| E4 | `sameAs` contained a WhatsApp link | Medium | `https://wa.me/9779843506305` is a chat link, not a profile. | Removed from `sameAs`. WhatsApp still works on the page. | **Fixed** |
| E5 | No `WebSite` or `ProfilePage` schema | Medium | Neither existed. | Added WebSite (name "Bipin Baral", alternateName "Bipin Creates") and ProfilePage on the home page. | **Fixed** |
| E6 | Home H1 did not contain your name | Medium | H1: `Graphic Designer, UI/UX & Web Developer in Kathmandu, Nepal` | H1: `Bipin Baral — Graphic Designer, UI/UX & Web Developer in Nepal`. Same style; wraps the same on mobile (44 px tall before and after). | **Fixed** |
| E7 | About text (used by Google as the snippet) said only "Bipin" | Medium | Google's snippet: "I'm Bipin, a passionate Graphic Designer…" | "I'm Bipin Baral, the graphic designer, UI/UX designer and web developer behind Bipin Creates, based in Kathmandu, Nepal." | **Fixed** |
| E8 | Your career history differs between the site and LinkedIn | Medium | The site lists Saraswati Arts ending "21-Nov 2022" and Valley Institute 2020–21. Google shows your LinkedIn as Saraswati Arts Jan 2020 – Oct 2022 and "Design Studio" 2022 – Jun 2024. Inconsistent facts weaken entity confidence. | Make the site, LinkedIn and Behance agree. Only you know the correct dates. | **Needs you** |
| E9 | Blog articles' author was a separate, unlinked Person; publisher was "Bipin Creates" as a Person | Low | `BlogJsonLd.tsx` | Author and publisher now point to `/#person`. | **Fixed** |

## 2. Technical SEO

| ID | Issue | Severity | Evidence | Fix | Status |
|---|---|---|---|---|---|
| T1 | `/portfolio` is indexable and every link on it is a 404 | High | `/portfolio` returns 200; `/portfolio/brand-identity`, `/portfolio/digital-marketing` and `/portfolio/uiux-design` all return 404. | 308 redirects: `/portfolio` → `/#projects`, and each subpage → the matching `/projects/...` collection. | **Fixed** |
| T2 | Three unlinked collections with placeholder content were in the sitemap | High | `/projects/path-study-in-usa` contains items titled "Sample Path Study Project 1"; the same applies to `programs-in-aus` and `poster-designs`. No page links to them. | Removed from the sitemap and set to `noindex, follow`. The content is not deleted. | **Fixed** |
| T3 | Wrong H1s on collection pages | High | `poster-designs`, `path-study-in-usa` and `programs-in-aus` all had the H1 "Logo Design". `web-design` had "Web". | Each page now has its own H1 (e.g. "Website Design & Development"). | **Fixed** |
| T4 | Apex domain uses a **temporary** redirect | Medium | `https://baralbipin.com.np/` returns **307** to `www`. A temporary redirect tells Google the move may not last. | In Vercel → Settings → Domains, set `baralbipin.com.np` to redirect to `www` with **308 Permanent**. | **Needs you** (Vercel) |
| T5 | Root layout sets `canonical: "/"` for any page without its own | Low | Every current page overrides it, so nothing is broken today. A new page added without metadata would declare itself a copy of the home page. | Keep in mind when adding pages; every page should set `alternates.canonical`. | Noted |
| T6 | No custom 404 page | Low | The default Next.js 404 page has no navigation. It returns status 404 correctly. | Optional: add `app/not-found.tsx` with links to projects and the blog. | Open |
| T7 | Sitemap `lastModified` is the build time for every page | Low | All non-blog entries use `new Date()`. Google ignores `lastmod` values it can't trust. | Optional: use real content dates. | Open |
| T8 | No Search Console verification hook | Low | No `google-site-verification` meta and no environment variable for one. | Optional `GOOGLE_SITE_VERIFICATION` env var added. DNS verification (recommended) needs no code. | **Fixed** |
| ✓ | HTTPS, HSTS, trailing-slash handling (`/blog/` → `/blog`, 308), `robots.txt`, a sitemap that `robots.txt` points to, server-rendered HTML that crawlers can read without JavaScript, `lang="en"` | — | Verified with `curl` | — | OK |

## 3. On-page SEO

| ID | Issue | Severity | Evidence | Fix | Status |
|---|---|---|---|---|---|
| O1 | Service page titles didn't match how people search | High | `Web Development Services in Nepal \| Bipin Creates (Bipin Baral)`. People search "web developer in Nepal". | e.g. `Web Developer in Kathmandu, Nepal \| Bipin Baral` and `Graphic Designer in Kathmandu, Nepal \| Bipin Baral`. The full mapping is in KEYWORD_STRATEGY.md. | **Fixed** |
| O2 | Service meta descriptions were keyword lists | Medium | "Custom Next.js, React, & WordPress web development services … by Bipin Creates (Bipin Baral). Fast, mobile-responsive, SEO-optimized websites." | Rewritten as plain sentences, 130–160 characters. | **Fixed** |
| O3 | Collection pages had generic descriptions and filler intro text | Medium | Meta: "Explore X case studies, visual design portfolios…". Visible intro: "Brand Identity projects for this category". | A specific, human sentence per collection, used for both. | **Fixed** |
| O4 | Blog index title was just "Blog" | Medium | `Blog \| Bipin Creates (Bipin Baral)` | `Design & Web Development Blog \| Bipin Baral` | **Fixed** |
| O5 | Project page logo alt text was "Logo" | Low | `[id]/page.tsx` | `"<Project> logo"` | **Fixed** |
| O6 | Blog post titles exceed 60 characters | Low | e.g. "UI/UX Best Practices for Premium Web Experiences in 2026 \| Bipin Baral" (70). Google truncates around 60. | Optional: shorter SEO titles for posts. | Open |
| O7 | The same Open Graph image is used on every page except blog posts | Low | `work-with-bipin.png` everywhere | Optional: use project covers on collection and project pages. | Open |
| ✓ | Images have alt text (checked on every sitemap page; 3 empty `alt=""` on `/blog` are decorative avatars) | — | Script check | — | OK |

## 4. Structured data (after the fixes)

| Page | Schema output | Linked to `/#person` |
|---|---|---|
| Every page | `WebSite` + `Person` | — |
| Home | `ProfilePage` (mainEntity = Person) | ✓ |
| Services (6) | `Service` (provider = Person, area served: Kathmandu, Nepal), `BreadcrumbList`, `FAQPage` | ✓ |
| Collections (9) | `CollectionPage` + `ItemList`, `BreadcrumbList` | ✓ |
| Project pages | `CreativeWork` (creator = Person), `BreadcrumbList` | ✓ |
| Blog posts (3) | `BlogPosting` (author and publisher = Person), `BreadcrumbList` | ✓ |

Every JSON-LD block was parsed from the production build, and every `@id` reference resolves (no dangling references).
**Deliberately not added:**
- `ProfessionalService` / `LocalBusiness`: these need a real street address, and you don't have a public business address.
- `Review` / `AggregateRating` for your own testimonials: Google treats self-serving reviews as ineligible, and they could be seen as misleading.

## 5. Local SEO

| ID | Issue | Severity | Evidence | Recommendation |
|---|---|---|---|---|
| L1 | No Google Business Profile | High (for service keywords) | Page 1 for "graphic designer in nepal" opens with a Maps local pack: Damsole Technologies (54 reviews), Happy Design & Printing (141), Genius Designs (29). | Create a **service-area** Business Profile: hide the address, set the service area to Kathmandu, Lalitpur and Bhaktapur, choose the categories "Graphic designer" and "Website designer", and collect genuine reviews from real clients. Don't invent an address. |
| L2 | Location is stated only as "Kathmandu" | Low | — | Mentioning Lalitpur and Bhaktapur naturally where you've actually worked there is fine. Don't create a page per city with the same content. |

## 6. Performance (summary; details in WEBSITE_AUDIT.md)

Already improved in Phases 1–2 (live):
- The mobile home page went from 11 MB to 0.64 MB.
- Mobile LCP went from 28.5 s to about 4.3 s.
- The UI/UX page's layout-shift score (CLS) is now 0.

Still open:
- The mobile home page freezes for about 1 s while loading in lab tests (main-thread blocking).
- Vercel Speed Insights is installed and needs to be **enabled in the Vercel dashboard** before it records real visitors' INP.
- These SEO changes add about 1.5 KB of JSON-LD per page and no JavaScript.
