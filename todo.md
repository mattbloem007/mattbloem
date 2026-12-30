# TODO — Matthew Bloemetje site

Last updated: 2026-12-30

## Current status
- [x] Style direction: **s3b "Swiss Sheet, soft"**, raw linen edition (dark linen hero band `#443b2f`, raw linen `#ebe4d7` canvas, cut-paper cards, single light theme)
- [x] Linen background revision complete and verified
- [x] **Copy pass (2026-12-29)**: promise-first voice across all pages; repetitive "what I don't do" lists removed; honest ecological footprint + tool-choice message added (no carbon numbers / no green overclaim)
- [x] **Project screenshot refresh (2026-12-29)**: replaced Vee/Ra, Bushman's Blessing, Iboga.org, Gershan Lombard and Alchemy of Remembrance with fully loaded 1600×1200 captures; Nicolene Burger kept as-is per request
- [x] **On-site SEO + AI-search foundation (2026-12-29)**: canonicals, robots meta, OG/Twitter cards, `og-image.png`, JSON-LD graph + per-page schema, generated `robots.txt`, `/llms.txt`, keyword-led titles/descriptions, shared pricing data
- [x] **Deploy prep (2026-12-29)**: `site.json` url → `https://mattbloem.netlify.app`; socials → real GitHub (`mattbloem007`) + LinkedIn; `netlify.toml` (build `npm run build`, publish `dist`, Node 22); `.gitignore`; LICENSE not added; local git repo on `main`
- [x] **GitHub push (2026-12-30)**: remote `origin` → `https://github.com/mattbloem007/mattbloem.git`; `main` pushed (public repo, default branch `main`); GitHub CLI authenticated as `mattbloem007` with `gh auth setup-git`
- [x] **Regional pricing (2026-12-30)**: IP-based region detection via Netlify Edge Function `/api/geo`; US/UK/EU see local-market USD/GBP/EUR ranges, everyone else ZAR; indicative ranges + fixed written quote copy; region switcher, localStorage + `?region=` override, geo failure fallback; intake budget selector regionalised; FAQ, privacy, llms.txt, OfferCatalog schema and README updated; unit + Playwright tests passing
- [x] **Custom domain + analytics (2026-12-30)**: `mattbloem.dev` live (www → apex); `site.json` `url` → `https://mattbloem.dev`; Umami analytics added via `site.json` `analytics` + `Layout.astro` (`b8adce45-3cc2-4c7f-ac42-10cb006fc24e`, self-hosted at `mattbloemanalytics.netlify.app`), restricted to production domains, DNT on, query strings excluded; privacy policy + FAQ + README updated; Playwright Umami tests passing
- [ ] **Deploy latest commits to Netlify**: live `mattbloem.dev` still serves the pre-regional-pricing build as of 2026-12-30 08:15 UTC (`/api/geo` 404, old pricing title). Verify after deploy:
  - `curl -i https://mattbloem.dev/api/geo` → `{"country":"..."}` with `cache-control: private, no-store`
  - `/pricing/` shows regional ranges, region bar and USD/GBP/EUR switching
  - homepage head includes the Umami script; a visit appears in the Umami dashboard
  - `https://mattbloem.netlify.app` redirects to `https://mattbloem.dev`
- [ ] **Verify regional pricing live** (after Netlify deploy): `curl https://mattbloem.dev/api/geo` should return `{"country":"..."}` with `cache-control: private, no-store`; test `/pricing/` from a US/UK/EU IP or with `?region=us|uk|eu`; confirm edge function is included in the deploy (auto-detected from `netlify/edge-functions/`)
- [ ] **Review regional price points with Matthew** (see benchmarks in regional pricing notes; adjust `prices` in `src/data/pricing.ts` if needed)
- [ ] **Publish to Netlify**: GitHub repo `mattbloem007/mattbloem` has `main`; domain `mattbloem.dev` is live but still serving the pre-2026-12-30 build. Link the repo / trigger deploy on Netlify site `mattbloem`, verify live (including `/api/geo` edge function and Umami script)
- [ ] User inputs needed for off-site SEO + content strategy (see "SEO next steps" below)

## Screenshot refresh (2026-12-29)
Replaced in `public/images/projects/` (originals backed up in `/tmp/opencode/orig-project-shots/`; capture scripts in `/tmp/opencode/pw/`; finals in `/tmp/opencode/final-shots/`):

| File | Source | Notes |
| --- | --- | --- |
| `vee-ra.webp` | https://vee-ra.netlify.app/ | waited for images/fonts; 1600×1200, 97 KB, q88 |
| `bushmans-blessing.webp` | https://bushman-blessing.netlify.app/ | hero gradient + type loaded; 42 KB, q88 |
| `iboga-org.webp` | https://www.iboga.org/ | live site's JS chunks return 404; captured with **JS disabled** so the `<noscript>` hero background/style renders (static page looks correct). 152 KB, q65 |
| `gershan-lombard.webp` | https://gershan.netlify.app/ | injected 0.001s transition kill + waited for a slide aligned at viewport, image loaded; 82 KB, q88 |
| `alchemy-remember.webp` | https://alchemyremember.me/ | hid `.rn_surface::before/::after` intro-reveal overlays (they covered the About image with black); 102 KB, q88 |
| `nicolene-burger.webp` | unchanged | 75 KB |

- Verified on built site: all 3 home images + all 6 work-page images load at 1600×1200 and render in page screenshots (`/tmp/opencode/final-shots/site-home-full.png`, `site-work-full.png`).
- Capture notes live in `docs/CONTENT-GUIDE.md` → "Update a screenshot".

## SEO foundation implemented (2026-12-29)
Files added: `src/utils/seo.ts`, `src/data/pricing.ts`, `src/pages/robots.txt.ts`, `src/pages/llms.txt.ts`, `public/og-image.png` (1200×630, 55 KB). `public/robots.txt` removed (now generated).

- **Canonicals / meta** (`Seo.astro`, `Layout.astro`): every page canonical + `index, follow, max-image-preview:large, max-snippet:-1`; 404 `noindex, nofollow` (no canonical); OG/Twitter `summary_large_image`; share image `/og-image.png` default, project screenshot for case studies; `og:url`, `og:locale en_ZA`. `url` source is `src/data/site.json` (`https://mattbloem.dev`).
- **JSON-LD graph** (`@graph` per page): global `WebSite` + `ProfessionalService` (South Africa, areaServed Worldwide, founder, email, sameAs GitHub (`mattbloem007`) + LinkedIn, knowsAbout) + `Person` + per-page `WebPage`; plus:
  - `/faq/` → `FAQPage` (moved from inline script into `schema` prop; same `faqs` array) + `BreadcrumbList`
  - `/services/` → `Service` + `OfferCatalog` (6 services from collection) + `BreadcrumbList`
  - `/pricing/` → `OfferCatalog` (Launch R12,500 / Commerce R24,000 / Full build from R40,000; ZAR) + `BreadcrumbList`
  - `/work/` → `CollectionPage` + `ItemList` (6 projects) + `BreadcrumbList`
  - `/work/<slug>/` → `CreativeWork` (live URL, screenshot image, creator, stack keywords) + `BreadcrumbList`; `og:type=article`
- **Pricing single source**: `src/data/pricing.ts` exports `packages`, `instalments`, `included`, `formatZar`; `pricing.astro` imports them (aliasing `formatZar as zar`), as do schema + `llms.txt`.
- **`/robots.txt`**: generated; `User-agent: * Allow: /` (AI crawlers allowed) + `Sitemap: <site.url>/sitemap.xml`. Comment invites search + AI assistants.
- **`/llms.txt`**: generated summary — key facts, services, packages in ZAR, 6 live projects with live + case-study URLs, key pages, contact/booking. Linked from `<head rel="alternate" type="text/plain">`.
- **Titles / descriptions** (keyword-led, body copy untouched):
  - Home: "Matthew Bloemetje — Self-Hosted Websites You Own Forever"; desc leads with self-hosted websites owned outright + South African studio
  - Services: "Services — Self-Hosted Website Design & Builds | Matthew Bloemetje"
  - Approach: "Approach — Self-Hosted Websites You Own | Matthew Bloemetje"
  - Pricing: "Pricing — One-Time Website Pricing in ZAR | Matthew Bloemetje"
  - Work: "Work — Self-Hosted Website Examples | Matthew Bloemetje"
  - FAQ: "FAQ — Self-Hosted Websites, Ownership & Pricing | Matthew Bloemetje"
  - Values: "Values — Ownership, Craft & a Lighter Web | Matthew Bloemetje"
  - Who I build for: "Who I Build For — Website Clients & Fit | Matthew Bloemetje"
  - Book: "Book an Intro Call — Start Your Website | Matthew Bloemetje"
  - Contact: "Contact — Self-Hosted Websites & Ecommerce | Matthew Bloemetje"
  - Projects for clients: "Projects for Clients — Tell Me About Your Website"
  - Sitemap description fixed (no stale `.com` mention); case-study descriptions use frontmatter `excerpt` (meta) while schema uses `problem || excerpt`.
  - Note: home `keywords` meta kept/updated (obsolete for Google, harmless).

## SEO next steps — what is still needed from Matthew
On-site technicals are done; rankings for broad "website work" terms also need off-site work and inputs:

### 1. Decisions / facts needed
- [x] **Custom domain**: `mattbloem.dev` live (www → apex); `"url"` in `src/data/site.json` set to `https://mattbloem.dev`; canonicals/sitemap/robots/llms derive from it. Confirm `netlify.app` 301s to the custom domain after the next deploy.
- [ ] **Netlify publish step**: GitHub repo `mattbloem007/mattbloem` is pushed; live domain still serves the old build — link Netlify site `mattbloem` to the repo or deploy `main`.
- [ ] Confirm **location + service area** wording: "Independent web studio — South Africa", structured data has `addressCountry: ZA`, `areaServed: Worldwide`. Confirm whether clients are SA-only, Africa, or worldwide remote; add city/region if local SEO is wanted.
- [ ] Confirm legal/entity details: trading name preference ("Matthew Bloemetje — Sovereign Web Studio" vs "Sovereign Web Studio"), business email, optional phone/WhatsApp, VAT number if any.
- [ ] **Profile URLs** for `sameAs`: LinkedIn, X, Instagram, Facebook, Behance/Dribbble, Google Business Profile, YouTube — anything to add to `site.json` socials.
- [ ] **Google Business Profile** (if accepting local clients): category "Website designer", service area, description, photos, services, booking link, reviews request flow.
- [ ] **Google Search Console** + **Bing Webmaster Tools** ownership (DNS or HTML verification; can be done once domain is live) + submit sitemap; optionally **IndexNow** key for Bing instant indexing.
- [x] **Analytics**: self-hosted Umami at `https://mattbloemanalytics.netlify.app` (website ID `b8adce45-3cc2-4c7f-ac42-10cb006fc24e`); script added to all pages via `site.json` `analytics` + `Layout.astro` with `data-domains="mattbloem.dev,www.mattbloem.dev"`, `data-do-not-track="true"`, `data-exclude-search="true"`; privacy policy + FAQ updated. After deploy, confirm pageviews show in the dashboard; set up Search Console / Bing to see search queries.
- [ ] **Proof & E-E-A-T**: real results/metrics for each case study (traffic, enquiries, load times, sales), client testimonials with names/roles, Matthew's bio/photo/years of experience — case-study problem/outcome copy is still assistant-written/unreviewed.
- [ ] **Client backlinks**: permission + a credit link from the 6 client sites (e.g. "Site by Matthew Bloemetje" in their footers) — highest-value, lowest-cost authority signal.
- [ ] **Directory/listing logins** or budget for paid listings/PR; any existing mentions (press, publications, communities).
- [ ] **Content topics** Matthew can speak to from experience (e.g. website ownership costs, moving off WordPress/Wix, self-hosting in SA, static sites vs builders, ZAR pricing, privacy-friendly analytics) — 1–2 deep articles/month for long-tail and AI citations.

### 2. Work to do once inputs arrive
- [ ] Search Console/Bing verification + sitemap submission + IndexNow (domain `mattbloem.dev` already live; confirm `netlify.app` → custom-domain redirect)
- [ ] Enrich project case studies with real outcomes/metrics/testimonials + generate per-project OG images if wanted
- [ ] Add an About page (bio, photo, stack, story) + link from nav/footer and `Person` schema
- [ ] Add per-service landing pages or expand `/services/` into search-intent sections (e.g. "self-hosted website design", "ecommerce website South Africa", "website migration without lock-in")
- [ ] Publish 2–4 articles targeting informational queries + internal links to services/pricing
- [ ] Google Business Profile + directories + backlink/outreach campaign
- [ ] Consider `llms-full.txt` or markdown mirrors if AI crawlers show demand
- [ ] Track monthly: impressions/clicks/queries, indexed pages, AI referrals, conversions (form/booking)
- [ ] Re-check schema after any pricing/offer/domain change; keep `llms.txt` accurate

## Content/review still owed
- [ ] User review of case-study problem/outcome copy (assistant-written)
- [ ] User review of pricing and legal seed text
- [ ] Live-test both Formspree forms and Cal.com booking flow
- [ ] Optional: delete old scratch files in project root (`test-*.mjs`, `*.log`, `astrojs-compiler-*.tgz`)

## Verification results (latest, 2026-12-29)
- [x] `npm run build` — 21 pages built
- [x] `npx astro check` — 0 errors, 0 warnings, 0 hints
- [x] Internal link crawl — 851 refs, 0 broken; sitemap 20 URLs; one `<h1>` per page
- [x] SEO checks — canonicals match expected URLs on all pages, 404 noindex with no canonical, og/twitter tags present, unique titles/descriptions, all JSON-LD parses, schema types per page as listed above
- [x] `dist/robots.txt` includes sitemap URL; `dist/llms.txt` 5.4 KB; `dist/og-image.png` 1200×630
- [x] Project screenshots: all 6 files 1600×1200 WebP, dist copies match sources; new shots visible on home + work pages
- [x] Excluded names (Seth Art, Ingonyama Trust) absent from src/public/docs/dist
- [x] Visual checks: OG card preview, home full page, work full page (`/tmp/opencode/final-shots/`)
