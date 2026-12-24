# Google Search Console Guide: baralbipin.com.np

I can't sign in to your Google account, so I couldn't check whether a Search Console property already exists. These steps work in either case.

**What's ready on the site:**
- `https://www.baralbipin.com.np/robots.txt` allows crawling and points to the sitemap.
- `https://www.baralbipin.com.np/sitemap.xml` lists 20 indexable URLs after this update (23 before; the 3 sample collections were removed).
- Every page has a canonical URL on `https://www.` and structured data.

**What "indexed" means:** being listed in the sitemap does **not** mean a page is indexed. Only Search Console (or a `site:` search) shows that.

---

## Step 0: fix the domain redirect in Vercel (5 minutes, do this first)

`https://baralbipin.com.np` (without www) currently redirects with **307 Temporary**. It should be permanent.

1. Go to vercel.com → your **protofoliowork** project → **Settings → Domains**.
2. Find `baralbipin.com.np` (the one without www). Click **Edit**.
3. Make sure it **redirects to `www.baralbipin.com.np`** and choose **308 Permanent Redirect**. Save.
4. Check: open https://baralbipin.com.np. It should land on `https://www.baralbipin.com.np/`.

## Step 1: verify the whole domain (recommended: Domain property, DNS)

A **Domain** property covers http/https and www/non-www in one place.

1. Open https://search.google.com/search-console and sign in with your Google account.
2. Click **Add property** → choose **Domain** (left box) → type `baralbipin.com.np` → **Continue**.
3. Google shows a TXT record like `google-site-verification=abc123…`. **Copy it.**
4. Add it where your DNS is managed:
   - **If the domain's nameservers point to Vercel:** Vercel → **Settings → Domains** → `baralbipin.com.np` → **DNS Records** → **Add**. Type `TXT`, Name `@` (or leave blank), Value: the full `google-site-verification=…` text. Save.
   - **If DNS is managed at your .np registrar or Cloudflare:** add the same TXT record there, with host `@`.
5. Back in Search Console, click **Verify**. DNS can take from a few minutes up to 24 hours. If it fails, wait and retry.

### Alternative: URL-prefix property with an HTML tag

Use this only if you can't edit DNS.

1. **Add property** → **URL prefix** → `https://www.baralbipin.com.np/`.
2. Choose **HTML tag**. Copy only the `content="…"` value.
3. In Vercel → **Settings → Environment Variables**, add `GOOGLE_SITE_VERIFICATION` with that value, for **Production**.
4. Redeploy. The site now outputs `<meta name="google-site-verification" …>` automatically; this code is included in this update.
5. Click **Verify**.

## Step 2: submit the sitemap

1. In the property, open **Indexing → Sitemaps** in the left menu.
2. Enter `https://www.baralbipin.com.np/sitemap.xml` (with a Domain property, type the full URL) → **Submit**.
3. Status should become **Success**, with "Discovered pages: 20". If it says "Couldn't fetch", wait a day and resubmit.

## Step 3: request indexing for the key pages

After this update is deployed, use **URL Inspection** (search bar at the top) on each URL below:
1. Paste the URL.
2. Click **Test live URL** and confirm "URL is available to Google".
3. Click **Request indexing**.

Requests are limited to about 10 a day, so do the most important first:

1. `https://www.baralbipin.com.np/`
2. `https://www.baralbipin.com.np/services/web-development`
3. `https://www.baralbipin.com.np/services/graphic-design`
4. `https://www.baralbipin.com.np/services/ui-ux-design`
5. `https://www.baralbipin.com.np/services/brand-identity-design`
6. `https://www.baralbipin.com.np/projects/web-design`
7. `https://www.baralbipin.com.np/projects/logo-design`
8. `https://www.baralbipin.com.np/blog`

**Check structured data:** for the home page, open https://search.google.com/test/rich-results and test the URL. It should detect **Profile page**, and also show Breadcrumbs and FAQ on service pages.

## Step 4: check indexing status (in 3–14 days)

**Indexing → Pages** shows indexed and not-indexed URLs with reasons. Expected and fine:

| Reason in Search Console | URLs | Why it's fine |
|---|---|---|
| Excluded by 'noindex' tag | `/projects/path-study-in-usa`, `/projects/programs-in-aus`, `/projects/poster-designs`, and project pages without a case study | Intentional: sample or thin content |
| Page with redirect | `/portfolio`, `/portfolio/*`, `http://…`, non-www | Intentional permanent redirects |
| Not found (404) | Old URLs, if any | Fine if they were never real pages |

**Investigate if you see:**
- "Duplicate, Google chose different canonical"
- "Crawled – currently not indexed" on a service page
- "Server error (5xx)"

Quick check without Search Console: search Google for `site:baralbipin.com.np`. The count is approximate.

## Step 5: monitor search performance

**Performance → Search results** (data appears after about 2–3 days and builds over weeks):
- **Queries tab:** watch "bipin baral", "bipin creates" and your service terms. Note impressions, clicks and average position.
- **Pages tab:** see which pages earn impressions.
- **Filter → Country → Nepal:** your most important audience.
- **Compare** date ranges (last 28 days vs previous) monthly.

**Also check:**
- **Experience → Core Web Vitals:** needs enough real traffic. Vercel Speed Insights (enable it in the Vercel dashboard) gives faster feedback.
- **Enhancements:** shows Breadcrumbs, FAQ and Profile page validity.

### Monthly routine (15 minutes)

1. Performance: top queries, any drops?
2. Pages report: new "not indexed" errors?
3. After publishing a blog post: URL Inspection → Request indexing.
4. Check that the sitemap status is still Success.

## Step 6: Google Business Profile (optional, recommended)

For "graphic designer in Kathmandu"-type searches:
1. Go to https://business.google.com → **Add business** → name "Bipin Creates".
2. Category: **Graphic designer**; add "Website designer".
3. When asked about a location customers can visit, choose **No**. Add a **service area** (Kathmandu, Lalitpur, Bhaktapur).
4. Add your website, phone and opening hours, and complete Google's verification (usually video or postcard).
5. Ask satisfied real clients to leave a review. Don't offer incentives, and never write reviews yourself.

## Realistic expectations

- Title and snippet changes usually appear within days to two weeks after Google recrawls.
- Name and brand queries: you're already #1 in the Nepal test; these changes strengthen and stabilise that.
- Service keywords: expect months, driven mostly by a Business Profile, reviews, quality content and links from real profiles and clients. No one can guarantee first place.
