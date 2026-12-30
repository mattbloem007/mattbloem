# System State — Matthew Bloemetje site

Last updated: 2026-12-30

## Project
- Path: `/home/gabe/Projects/matthewbloemetje`
- Git: local repo on `main` (initialised 2026-12-29); remote `origin` = `https://github.com/mattbloem007/mattbloem.git` (public, `main` pushed 2026-12-30 via GitHub CLI as `mattbloem007`, `gh auth setup-git` configured)
- Live domain: `https://mattbloem.dev` (www → apex redirect works); Netlify site `mattbloem` is linked to the GitHub repo and auto-deploys pushes to `main`. Live verified 2026-12-30 (commits `fcfd48c`, `7c5feb4`): custom domain serves regional pricing, `/api/geo` 200 with no-store headers, Umami script loaded and `/api/send` 200, canonical/OG/sitemap/robots/llms use `mattbloem.dev`. `netlify.toml` 301 from `https://mattbloem.netlify.app/*` to `https://mattbloem.dev/:splat` verified live (`/pricing/` → 301 `https://mattbloem.dev/pricing/`).
- Stack: Astro 5 + `@astrojs/tailwind` + Tailwind 3, TypeScript, content collections
- Site: portfolio / sovereign-web studio for Matthew Bloemetje (independent studio in South Africa, working worldwide)
- Preview: `python3 -m http.server 8123 --bind 127.0.0.1 --directory dist` → `http://127.0.0.1:8123/`

## Current theme — "Swiss Sheet, soft" (s3b), raw linen edition
- **Single theme**: always raw linen regardless of OS colour preference; no `prefers-color-scheme` rules; `Layout.astro` declares `color-scheme: light`, `theme-color: #ebe4d7`.
- **Backgrounds**:
  - Site background `--bg`: **raw linen `#ebe4d7`** everywhere except the hero.
  - Home hero: full-bleed **dark linen `#443b2f`** band (`.hero` in `index.astro`), cream text `#f6f1e6`, rounded bottom corners (32px), cream facts list, coral eyebrow dot `#ff7a5c`; `.hero` uses `padding-block` + `.container.hero-inner` to preserve horizontal padding on mobile.
  - Cards/forms/details `--card`: **cut paper `#f9f6ef`** with hairline border.
  - Panels (`--invert-bg` = `--linen-light`): **deeper raw linen `#dfd7c6`** with ink text (CtaPanel, nav CTA, YOU pill, popular pricing card, MB brand/footer marks, active work filter, FAQ open toggle, 404 block, skip link).
- **Ink & signal**: text/heading `#12110f`, ink-soft `#3e3b35`, muted `#655f55`, red graphic `#e5350f`, button fill `--accent` `#d9340f` (hover `#b8280a`), red text `--accent-strong` `#ad2509`, on-accent `#ffffff`, yellow `#ffd60a`, hairlines `rgba(18,17,15,0.14)`.
- **Hero-on-dark tokens**: `--linen-dark` `#443b2f`, `--linen-dark-fg` `#f6f1e6`, `--linen-dark-soft` `#cfc5b4`, `--linen-dark-hair` `rgba(246,241,230,0.2)`.
- **Type**: Archivo Variable only, self-hosted via `@fontsource-variable/archivo/wght.css`.
- **Shape**: pill buttons, 14px inputs, 24px project images, 28px cards, 32px panels/hero bottom corners, hairline rules, no shadows/grain/ticker/stamp.
- **Tokens**: `src/styles/theme.css`; base + components: `src/styles/globals.css`; Tailwind: `tailwind.config.mjs`.

## Copy and content (promise-first + honest ecology)
- **Voice**: leads with the promise — ownership, one fixed price, a handover you can use, a site that is light on the web. Repetitive "what I don't do" lists removed from home, approach, values, services, pricing, contact, book, work index. Negative points remain only where they do real work: `/who-i-build-for/` fit boundaries, `/privacy/` + `/terms/` legal disclosures, the analytics FAQ, and the honest footprint caveat.
- **Home**: hero facts Price / Build / Footprint / Handover; lede "One-time build, yours to keep."; after the three project rows a hairline "Footprint → Light on the web." strip before the CTA linking to `/approach/#footprint`.
- **Approach**: h1 "Sovereign by default."; ownership reasons; "The stack" explains why each tool is chosen with genuine ecological links (Astro → little JS/fewer bytes; plain-file content → no database server; portable static hosting → less work per visit + choose provider energy stance; open source → fewer forced rebuilds); new `#footprint` section "Light on the web." with four facts + caveat (hosting still uses electricity, hardware has a real footprint, no carbon figure quoted); handover "Yours to run from day one."
- **Values**: h1 "What I build on."; four cards (01 Sovereign by design, 02 Built to serve good, 03 Plain language practical craft, 04 **Light on the planet**) in `sm:grid-cols-2`.
- **Pricing**: h1 "Clear prices. Yours outright."; included list uses "Privacy-respecting pages", "Fast, lightweight static pages".
- **FAQ (9 items)**: includes #08 environmental footprint question with honest caveat and #07 analytics question; FAQPage schema driven by same `faqs` array.
- **Other pages**: services / service markdown / footer blurb emphasise lightweight self-hosted builds; contact aside "Your details are only used to reply to this enquiry."; book list simplified; work index lede; Vee/Ra problem copy reframed positively.
- **Footer blurb** (`src/data/site.json`): "I build fast, self-hosted websites you own outright — your domain, your content, your code. One-time builds, designed to be light on the web and easy to keep."
- **Honesty rules**: no carbon numbers, no "zero-carbon"/"footprint-free", no "green hosting", no offsets; hosting still uses electricity. Documented in `README.md` ("Copy and voice") and `docs/CONTENT-GUIDE.md`.

## Project screenshots (refreshed 2026-12-29)
All in `public/images/projects/`, 1600×1200 WebP, shown 4:3 on case studies and cropped by CSS on home/work rows:

| File | Size | Source / method |
| --- | --- | --- |
| `vee-ra.webp` | 97 KB | live Vee/Ra with logo/seal/product image loaded |
| `bushmans-blessing.webp` | 42 KB | live Bushman's Blessing hero gradient + text loaded |
| `iboga-org.webp` | 152 KB | live iboga.org with **JS disabled** (its JS chunks 404; static `<noscript>` hero renders correctly) |
| `nicolene-burger.webp` | 75 KB | **unchanged** per user request |
| `gershan-lombard.webp` | 82 KB | live Gershan with transitions killed and slider slide aligned + loaded |
| `alchemy-remember.webp` | 102 KB | live Alchemy with `.rn_surface::before/::after` intro overlays hidden so hero + About images show |

- Originals backed up in `/tmp/opencode/orig-project-shots/`; captures in `/tmp/opencode/final-shots/`; capture scripts in `/tmp/opencode/pw/` (`final-capture.mjs` etc., Playwright in `/tmp/opencode/pw` with Chromium headless shell installed).
- Built-site verification: all images complete/naturalWidth 1600×1200; `dist` copies match sources; full-page page screenshots confirm rendering.

## SEO + AI-search foundation (implemented 2026-12-29)
- **`src/data/site.json` `url`**: `https://mattbloem.dev` (custom domain live; www redirects to apex). All canonical/sitemap/robots/llms/OG/schema URLs derive from it. `analytics` block in the same file configures Umami (see Analytics section).
- **`src/utils/seo.ts`**: `SITE_URL`, `absoluteUrl()` (adds trailing slash for pages, keeps file extensions), IDs `#studio`, `#matthew`, `#website`, `globalGraph()`, `webPageNode()`, `breadcrumbList()`; OG constants (`/og-image.png`, 1200×630).
- **`src/components/Seo.astro`**: meta description, optional keywords, canonical (skipped on noindex), robots (`index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`; 404 gets `noindex, nofollow`), OG/Twitter tags (`summary_large_image`, `og:locale en_ZA`, image dims/alt), single JSON-LD `@graph` = global graph + WebPage + extra `schema` nodes.
- **`src/layouts/Layout.astro`**: forwards `image`, `imageAlt`, `imageWidth`, `imageHeight`, `type`, `noindex`, `schema`; head links `/sitemap.xml` and `/llms.txt` (`rel="alternate"`); renders the Umami analytics script in `<head>` from `site.json` `analytics` config.
- **Schema per page**:
  - all pages: `WebSite`, `ProfessionalService` (name "Matthew Bloemetje — Sovereign Web Studio", email, founder, `PostalAddress` addressCountry ZA, `areaServed` Worldwide, knowsAbout, sameAs GitHub (`mattbloem007`) + LinkedIn (`matthew-bloemetje-9b7928167`)), `Person` (jobTitle "Web designer and developer"), `WebPage`
  - `/faq/`: `FAQPage` + `BreadcrumbList`
  - `/services/`: `Service` + `OfferCatalog` (6 services) + `BreadcrumbList`
  - `/pricing/`: `OfferCatalog` with 12 `Offer`s (3 packages × 4 regions: ZAR, USD, GBP, EUR), each with `priceSpecification` min/max range, + `BreadcrumbList`
  - `/work/`: `CollectionPage` + `ItemList` (6 projects) + `BreadcrumbList`
  - `/work/<slug>/`: `CreativeWork` (live URL, image, creator, genre, stack keywords) + `BreadcrumbList`; `og:type=article`; meta description uses `excerpt`; share image = project screenshot 1600×1200
  - `/404`: `noindex`, no canonical
- **`src/data/pricing.ts`**: single source for pricing copy — regional ranges, `regions`, `regionForCountry()`, `parseRegionId()`, `formatMoney()`, `formatRange()`, `monthlyInstalment()`, `instalments`, `packages`, `included`, `budgetOptionsByRegion`. Imported by `pricing.astro`, the pricing schema, `llms.txt`, and `/projects-for-clients/` budget selector.
- **`src/pages/robots.txt.ts`**: generated `/robots.txt` (`User-agent: * Allow: /`, comment welcoming search + AI assistants, `Sitemap`). `public/robots.txt` deleted — do not re-add.
- **`src/pages/llms.txt.ts`**: generated `/llms.txt` (key facts, services, packages, 6 projects with live + case-study URLs, key pages, contact). Emerging convention, not a ranking factor; keep truthful.
- **`src/pages/sitemap.xml.ts`**: unchanged behaviour, 20 URLs, uses `site.url`.
- **`public/og-image.png`**: 1200×630, 55 KB; raw linen card with MB tile, name/tagline, pill "Independent web studio — South Africa", headline "Websites you own. Forever." (red periods), sub "Self-hosted websites, built once and built to keep.", dark linen rounded block "Yours. / One-time fixed price", footer facts. Source HTML `/tmp/opencode/og/og.html` + script `/tmp/opencode/pw/og.mjs` (uses local Archivo woff2).
- **Titles/descriptions** (keyword-led, body voice unchanged): Home "Matthew Bloemetje — Self-Hosted Websites You Own Forever"; Services "Services — Self-Hosted Website Design & Builds | …"; Approach "Approach — Self-Hosted Websites You Own | …"; Pricing "Pricing — One-Time Website Pricing in ZAR | …"; Work "Work — Self-Hosted Website Examples | …"; FAQ "FAQ — Self-Hosted Websites, Ownership & Pricing | …"; Values "Values — Ownership, Craft & a Lighter Web | …"; Who I Build For "Who I Build For — Website Clients & Fit | …"; Book "Book an Intro Call — Start Your Website | …"; Contact "Contact — Self-Hosted Websites & Ecommerce | …"; Projects for Clients "Projects for Clients — Tell Me About Your Website". Sitemap page description no longer mentions `.com`.
- **Socials (`site.json`)**: GitHub `https://github.com/mattbloem007`, LinkedIn `https://www.linkedin.com/in/matthew-bloemetje-9b7928167/` (old Mastodon URL removed).
- **Still needed from user (off-site/authority/content)**: confirm location/service area & legal entity details; social/profile URLs for `sameAs`; Google Business Profile + Search Console/Bing verification + sitemap submission; real case-study results/testimonials; client backlinks; content topics/expertise; budget for listings/PR. Full checklist in `todo.md`.

## Regional pricing (implemented 2026-12-30)

- **Approach**: visitors in US/UK/EU get local-market price ranges in USD/GBP/EUR; all other countries incl. South Africa get ZAR. Prices are set per market from 2026 freelance benchmarks, not FX conversions. Each package shows a "From" price plus a "Typical range"; final quote is fixed in writing after a scope call.
- **Ranges** (`src/data/pricing.ts`):
  - Launch — ZA R12,500–R16,500 · US $1,900–$2,600 · UK £1,500–£2,000 · EU €1,750–€2,300
  - Commerce — ZA R24,000–R32,000 · US $5,900–$8,000 · UK £4,600–£6,500 · EU €5,500–€7,500
  - Full build — ZA R40,000–R75,000 · US $8,000–$14,000 · UK £6,500–£11,000 · EU €7,500–€12,500
- **Geo endpoint**: `netlify/edge-functions/geo.js` at `/api/geo` (`config = { path: "/api/geo" }`); GET only (405 otherwise), returns `{ country: "US" | ... | null }` from Netlify `context.geo.country.code`, uppercase ISO alpha-2 validated, headers `private, no-store, max-age=0`, `nosniff`. No third-party API, no IP storage/cookies. Verified via `netlify dev` (real edge invocation) and direct unit assertions.
- **Mapping**: `US` → `us`; `GB`/`UK` → `uk`; EU-27 member codes → `eu`; everything else → `za` (default, includes ZA, AU, CA, CH, NO, etc.).
- **Pricing page UI**: region bar with current region label + currency + live note and four pill tabs (ZAR/USD/GBP/EUR) with `aria-pressed`; static HTML renders ZAR; inline script fetches `/api/geo` (3s timeout, no-store, credentials omit) and applies detected region. Manual switch saves to `localStorage` (`mb-pricing-region`) and sets `?region=us|uk|eu|za` (aliases accepted, `za` clears param). Precedence: query param > saved local choice > geo > default ZAR. Geo detection never writes storage. Geo failure/timeout → ZAR with "Showing default ZAR pricing" note. Price cards (`data-price-entry`, `data-price-range`) and instalment table cells (`data-plan-monthly`) update across the page (table is outside the root container — updatePrices queries `document`).
- **Intake form**: `/projects-for-clients/` budget dropdown swaps options to the region (prefixed currency values, e.g. `USD $2,000 - $5,000`), follows stored/query/geo; user interaction wins over late geo response.
- **Copy/legal**: pricing lede/notes explain indicative ranges + fixed written quote; new "Good to know — What shapes the final quote." cards (fixed in writing, third-party costs, optional support); FAQ pricing answer updated; `/privacy/` discloses approximate-country lookup via own hosting provider + localStorage; `/llms.txt` lists all regional ranges and "set per market, not converted"; README has "Regional pricing (geo lookup)" section.
- **Tests**: `npm run check` 0 errors; `npm run build` 21 pages; geo unit tests + pricing data tests; Playwright suite `/tmp/opencode/pw/test-regional-pricing.mjs` (run against `netlify dev` :8899 and static `dist` :8124 with mocked `/api/geo`) covering US/UK/EU/ZA/AU geos, failure & timeout fallbacks, no-JS ZAR, tabs, persistence, query override, alias/corrupt storage, late-geo race, mobile overflow, intake budget selector, schema 12 offers. Screenshots in `/tmp/opencode/regional-pricing/`.
- **Live verified 2026-12-30**: Netlify auto-deployed from GitHub `main`; `https://mattbloem.dev/api/geo` → `200 {"country":"ZA"}` with `cache-control: private, no-store, max-age=0` (geo reflects this machine's IP — test from US/UK/EU or use `?region=`); live `/pricing/?region=gbp` shows £1,500/£4,600/£6,500 and instalments, canonical `https://mattbloem.dev/pricing/`. Still to review prices with Matthew.

## Analytics (Umami, implemented 2026-12-30)

- **Service**: self-hosted Umami at `https://mattbloemanalytics.netlify.app` (dashboard same URL); website ID `b8adce45-3cc2-4c7f-ac42-10cb006fc24e`.
- **Config**: `src/data/site.json` → `analytics: { provider, src, websiteId, domains, dashboard }`; `src/layouts/Layout.astro` imports `site` and renders the Umami tag in `<head>` (inline, `defer`, external `src`) when `src` + `websiteId` are set.
- **Rendered tag**: `<script defer src="https://mattbloemanalytics.netlify.app/script.js" data-website-id="b8adce45-3cc2-4c7f-ac42-10cb006fc24e" data-domains="mattbloem.dev,www.mattbloem.dev" data-do-not-track="true" data-exclude-search="true"></script>` on all 21 pages.
- **Safeguards**: `data-domains` limits tracking to production hostnames (localhost/previews not counted); `data-do-not-track="true"` respects DNT; `data-exclude-search="true"` strips query strings (e.g. `?region=uk`) from tracked URLs.
- **Copy**: `/privacy/` rewritten (cookieless self-hosted Umami, no cookies/IP storage, DNT, tracker blockers fine, aggregate data only, no ads/profiling) and FAQ #07 updated; README has "Analytics (Umami)" section.
- **Tests**: Playwright `/tmp/opencode/pw/test-umami.mjs` — on `https://mattbloem.dev` (routed to local `dist`) the real Umami script loaded and sent exactly 1 pageview with query stripped; DNT=1 → 0 sends; localhost → 0 sends; all 21 HTML pages include tag once and contain no `mattbloem.netlify.app` URLs. Payload keys observed: `website, screen, language, title, hostname, url, referrer` inside `{type:"event", payload}`.
- **Live verified 2026-12-30**: on `https://mattbloem.dev/pricing/?region=gbp` the GBP prices render and the Umami tracker posted to `/api/send` (200); home canonical/OG URLs use `https://mattbloem.dev`. Appears in the Umami dashboard for account `mattbloemanalytics.netlify.app` (user to confirm first visit shown).

## What is implemented
- **Pages**: `index`, `work/index`, `work/[slug]` (6 projects), `services`, `approach`, `values`, `who-i-build-for`, `projects-for-clients`, `pricing`, `faq`, `contact`, `book`, `sitemap` (HTML), `sitemap.xml.ts`, `robots.txt.ts`, `llms.txt.ts`, `404`, `privacy`, `terms`.
- **Components**: `Button`, `CtaPanel`, `Footer`, `Navbar` (+ `Navbar.css`), `PageHead`, `ProjectCard`, `Seo`. Removed earlier: Asterisk, Hero, Section, SectionTag, Stamp, Ticker.
- **Content collections**: `projects` (6 real live projects: Vee/Ra, Bushman's Blessing, Iboga.org, Nicolene Burger, Gershan Lombard, Alchemy of Remembrance) and `services` (6 entries: websites, ecommerce, blog, full-build, handover, support).
- **Excluded projects** (must stay absent): Seth Art, Ingonyama Trust.
- **Forms / booking**: contact `https://formspree.io/f/mbgywgzj`, intake `https://formspree.io/f/xqpbnpgb`, booking `https://cal.com/mattbloem/intro-call`, email `matthew.bloemetje@proton.me`.
- **Favicon**: `public/favicon.svg` = rounded-square MB monogram.
- **Dependencies**: Astro 5, Tailwind 3 via @astrojs/tailwind, `@fontsource-variable/archivo`; no mono font.

## Verified 2026-12-29 (latest)
- `npm run build` — 21 pages built, 0 errors.
- `npx astro check` — 0 errors, 0 warnings, 0 hints.
- Internal link crawl — 851 refs, 0 broken; sitemap.xml 20 URLs; one `<h1>` per page.
- SEO audit script — canonicals match expected URLs on all 20 indexable pages; og:url/og:image/twitter tags present; 404 noindex + no canonical; unique titles/descriptions; all JSON-LD parses; schema types per page as above.
- `dist/robots.txt` (sitemap line present), `dist/llms.txt` (5.4 KB), `dist/og-image.png` (1200×630, 55 KB).
- Screenshots: all 6 WebP 1600×1200; home (3) + work (6) images loaded and rendered correctly in built-site captures.
- Excluded names absent from src/public/docs/dist.
- QA artifacts: `/tmp/opencode/final-shots/` (screenshots, `site-home-full.png`, `site-work-full.png`), `/tmp/opencode/og/og-preview.png`.

## Design constraints / lessons
- No AI/Claude tells: no 8-spoke asterisk, no cream+terracotta+moss+ochre palette, no Fraunces italics, no mono numbered eyebrows/`01 — WORK`, no `[category]` brackets, no rotating stamp, no ticker, no paper grain, no hard offset shadows, no giant footer wordmark, no leaf favicon.
- User wants linen backgrounds (not black): dark linen hero band + raw linen everywhere else. Do not reintroduce black panels or automatic dark backgrounds.
- Copy is promise-led with occasional limits; ecology claims definite, modest and true — no unverifiable carbon numbers or green claims.
- Tailwind: opacity modifiers on CSS-variable colors silently do nothing — use `opacity-80` or explicit rgba.
- Astro scoped `<style>` does not reach classes passed into child components — use `:global(...)` or global CSS.
- `.container` sets `padding-inline`; scoped classes combined with `.container` must use `padding-block` (not `padding` shorthand).
- `Astro.url.pathname` gives the route path; `absoluteUrl()` appends trailing slash for non-file paths.
- When editing pricing, edit `src/data/pricing.ts` only (page + schema + llms.txt follow).
- Screenshot method: Firefox headless `--screenshot` captures only the viewport; `/tmp/opencode/shot-url.sh` wraps it; Playwright (in `/tmp/opencode/pw`) is installed for captures needing waits/interactions. Requesting a taller viewport than content pads blank space above the footer.
- Site is not a git repo; keep `todo.md`/`system_state.md` as memory.

## Notes
- `todo.md` and `system_state.md` are the memory files requested by the user.
- Open follow-ups: user inputs for SEO/off-site work (domain, profiles, proof, backlinks, content); user review of assistant-written case-study copy, pricing and legal seed text; live-test forms/booking. Old scratch files remain in project root (`test-*.mjs`, `*.log`, `astrojs-compiler-*.tgz`) and are not part of the site.
