# Matthew Bloemetje — Sovereign Web Studio

Static site built with [Astro](https://astro.build) + Tailwind CSS.

## Commands

```bash
npm install       # install dependencies
npm run dev       # local dev server at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # preview the built site
npm run check     # TypeScript / Astro diagnostics
```

## Deployment (GitHub + Netlify)

The site is a static Astro build, deployed on Netlify:

- **Live site:** `https://mattbloem.dev` (www redirects to the apex). Netlify site name: `mattbloem` (`https://mattbloem.netlify.app` 301 → `https://mattbloem.dev`).
- **Build settings** live in `netlify.toml`: build command `npm run build`, publish directory `dist`, Node `22`.
- **GitHub repo:** `https://github.com/mattbloem007/mattbloem` (branch `main`).
- **Auto-deploy:** in Netlify, connect the GitHub repo to the `mattbloem` site (Site configuration → Build & deploy → link repository). Every push to `main` then builds and publishes with the settings from `netlify.toml`. Without Git, a manual deploy is `npx netlify-cli deploy --prod --dir=dist` after `npx netlify-cli login`.
- **Custom domain:** `mattbloem.dev` is set in `src/data/site.json` (`"url": "https://mattbloem.dev"`). Canonicals, sitemap, robots.txt, llms.txt, structured data and OG URLs all derive from that one value. If the domain ever changes, update it there and rebuild.

---

## Where settings live

Almost all site-wide settings live in one file: **`src/data/site.json`**.

It contains:

- `brand` — name, tagline, blurb
- `nav` / `sitemap` / `legal` — links
- `socials` — footer social links
- `contact.email` — your email address (currently `matthew.bloemetje@proton.me`)
- `forms` — form submission endpoints (see below)
- `booking` — Cal.com embed link and optional Proton Meet link (see below)
- `url` — production URL used by `sitemap.xml`
- `stack` — label only

After editing `site.json`, run `npm run dev` (or `npm run build`) to see the change.

---

## Design system

The look is "Swiss Sheet, soft" (s3b), raw linen edition: **raw linen** (`#ebe4d7`) is
the site background, the home hero is a full-bleed **dark linen** band (`#443b2f`,
cream text, rounded bottom corners), cards are cut paper (`#f9f6ef`), and panels (CTA,
nav CTA, YOU pill, popular pricing card, monogram marks, FAQ toggle, active filter,
404 block) are a deeper raw linen (`#dfd7c6`). Near-black ink and one signal red do
the rest, with pill buttons, soft rounded corners, hairline rules and no hard shadows.
Archivo Variable is the only typeface. The theme is single-mode — there is no
`prefers-color-scheme` override, so the canvas stays raw linen on every OS setting.

- **Tokens**: `src/styles/theme.css` — colours, radii, fonts, the linen tones
  (`--linen-dark` for the hero; `--linen-light` / `--invert-*` for panels) live as CSS
  variables on `:root`.
- **Base + components**: `src/styles/globals.css` — typography, `.container`,
  `.eyebrow`/`.label`, `.num` circle chips, `.tag`, `.pill-yours`, `.btn-*` pills,
  `.text-link`, `.card`, form controls and legal prose.
- **Fonts are self-hosted** (no Google Fonts request) via Fontsource, imported at the
  top of `src/layouts/Layout.astro`: Archivo Variable
  (`@fontsource-variable/archivo`, weights 100–900). No mono or display font is used.
- **Signature pieces**: `src/components/Navbar.astro` + `Navbar.css` (rounded-square
  MB monogram, sticky header, mobile menu), `src/components/ProjectCard.astro`
  (full-width project row with rounded screenshot), `src/components/CtaPanel.astro`
  (deeper-linen CTA panel) and `src/components/PageHead.astro` (shared inner-page
  masthead). The hero band itself lives in `src/pages/index.astro` (`.hero` /
  `.hero-inner`).
- **Favicon**: `public/favicon.svg` is the rounded-square MB monogram.
- **Accessibility**: AA-contrast text tokens, `:focus-visible` outlines, skip link,
  and the rise-in animation stops under `prefers-reduced-motion`.

When changing the palette, edit `theme.css` and check contrast for every text pair
before shipping. Avoid Tailwind opacity modifiers on CSS-variable colours
(`text-[var(--muted)]/80` is ignored by Tailwind) — use `text-[var(--muted)] opacity-80`.

---

## Copy and voice

The copy leads with the promise: ownership, one fixed price, a handover you can use,
and a site that is light on the web. Avoid stacking "no / not / never" lists — say what
the client gets instead. A few plain boundaries are fine where they do real work (the
fit page, the privacy page, the FAQ), but don't repeat them on every page.

### Ecological footprint copy

Footprint claims must stay plain and true, with no carbon numbers, no "zero-carbon",
no "green hosting" and no offsets language (updated 2026-12-29):

- **What is claimed:** pre-built HTML/CSS pages that don't start a database or app
  server per visit; one self-hosted typeface (no third-party font requests); WebP
  images, lazy-loaded below the fold; small scripts rather than a framework on every
  page; simple open tools chosen for a long life.
- **The caveat:** hosting still uses electricity and hardware has a real footprint.
  `/approach/` and the FAQ both say so, and that the aim is a smaller, longer-lived
  footprint rather than a footprint-free website.
- **Why the tools were chosen:** `/approach/` "The stack" explains the reason for each
  tool (Astro → little JavaScript and less processing per visit; plain files → no
  database server to run; static output → portable, lighter hosting; open source →
  fewer forced rebuilds). Only link a tool to an ecological benefit where it is
  genuinely true.
- **Where it lives:** home "Footprint" fact and "Light on the web." strip;
  `/approach/` "The stack" and the `#footprint` section; `/values/` value 04;
  `/faq/` "What's the environmental footprint of a site you build?"; `/services/`
  and the footer blurb in `src/data/site.json`.

If the stack or build output changes (e.g. a server-rendered site), update or remove
these claims so they stay accurate.

---

## SEO, social cards and AI search

On-site search groundwork (added 2026-12-29) is generated from `src/data/site.json`:

- **Canonical + robots meta** — every page gets a self-referencing canonical URL and
  `index, follow, max-image-preview:large, max-snippet:-1`. The 404 page is `noindex, nofollow`.
  Both come from `src/components/Seo.astro` + `src/utils/seo.ts`.
- **Social cards** — Open Graph and Twitter (`summary_large_image`) tags on every page.
  Default share image is `public/og-image.png` (1200×630, generate a fresh one if the
  brand/tagline changes). Case-study pages use their own 1600×1200 screenshot instead.
- **Structured data (JSON-LD)** — one `@graph` per page: site-wide `WebSite`,
  `ProfessionalService` (Matthew Bloemetje — Sovereign Web Studio, South Africa, working
  worldwide) and `Person`; plus per-page `WebPage`; plus
  - `/faq/` → `FAQPage` (driven by the same `faqs` array as the visible answers)
  - `/services/` → `Service` + `OfferCatalog` (from the services collection)
  - `/pricing/` → `OfferCatalog` with the Launch / Commerce / Full build packages for each
    region (ZAR, USD, GBP, EUR), as `PriceSpecification` min/max ranges
  - `/work/` → `CollectionPage` + `ItemList`; `/work/<slug>/` → `CreativeWork` + `BreadcrumbList`
  Keep the structured data truthful: no fake reviews, ratings, addresses or phone numbers.
- **One pricing source** — packages, regional ranges, region/country mapping, budget
  options, instalments and the included list live in `src/data/pricing.ts`; `/pricing/`,
  the Offer schema, the `/projects-for-clients/` budget selector and `/llms.txt` all read
  from it. International ranges are set per market from local freelance benchmarks — not
  converted from ZAR. Every package shows an indicative range; the final quote is fixed
  in writing after a scope call.
- **`/robots.txt`** — generated by `src/pages/robots.txt.ts`; allows all crawlers
  (including AI search/assistants) and points at the sitemap. (There is no static
  `public/robots.txt` — don't add one back or it will conflict.)
- **`/sitemap.xml`** — generated by `src/pages/sitemap.xml.ts` from `site.json`.
- **`/llms.txt`** — generated by `src/pages/llms.txt.ts`: a plain-text summary of the
  studio, services, packages, live projects, key pages and contact details for LLM tools.
  Emerging convention, not a ranking factor; keep it accurate and in sync.

**Changing the domain:** update `"url"` in `src/data/site.json` and rebuild — canonicals,
OG URLs, sitemap, robots and llms.txt all follow it. Then also update Google Search
Console / Bing Webmaster Tools (see the launch checklist).

**Page titles and meta descriptions** are the `seo` objects in each `src/pages/*.astro`
(frontmatter). They are keyword-led; visible body copy stays promise-led. Case-study meta
descriptions use the frontmatter `excerpt`. Titles aim for ~50–65 characters and
descriptions for ~140–160.

### Off-site SEO (not in the repo)

Ranking for broad terms like "website design" also depends on things a static build
cannot do alone: a Google Business Profile, backlinks from client sites and directories,
verified Search Console / Bing Webmaster Tools, and real case-study proof. See
`todo.md` for the checklist and what is still needed from Matthew.

---

## Regional pricing (geo lookup)

Visitors in the United States, United Kingdom and European Union see regional pricing in
USD, GBP and EUR. Everyone else — including South Africa — sees ZAR. Prices are set per
market (not currency conversions) and displayed as indicative ranges.

- **Edge function** — `netlify/edge-functions/geo.js` is registered at `/api/geo` via its
  `config` export. It reads Netlify's built-in `context.geo.country.code`, returns only
  `{ "country": "US" }` (uppercase ISO-3166 alpha-2, or `null` if unknown), and sends
  `Cache-Control: private, no-store, max-age=0`. No third-party IP lookup and no stored IPs.
  It runs on `netlify dev` and on Netlify (available on all plans).
- **Mapping** — `src/data/pricing.ts`: `regionForCountry()` maps `US` → `us`, `GB`/`UK` →
  `uk`, the EU-27 codes → `eu`, everything else → `za` (default). To change which countries
  get a regional price, edit the sets there.
- **Pricing page** — `src/pages/pricing.astro` renders ZAR in static HTML (no-JS and
  fallback), then fetches `/api/geo` (3s timeout) and applies the detected region. The
  region switcher lets visitors override it: manual choices are saved in
  `localStorage` (`mb-pricing-region`), mirrored to `?region=us|uk|eu|za` (accepts aliases
  like `gbp`, clears the param for `za`), and query params beat stored choices, which beat
  storage, which beats geo. The geo lookup itself does not write storage. If `/api/geo`
  fails, times out, or returns no country, the page stays on ZAR with a note.
- **Intake budget selector** — `/projects-for-clients/` swaps its budget dropdown to the
  visitor's region (same stored/query/geo precedence) and prefixes submitted values with
  the currency (e.g. `USD $2,000 - $5,000`) so a foreign budget isn't mistaken for ZAR.
- **Privacy** — `/privacy/` discloses the approximate-country lookup and local storage.

To change prices, edit `prices` in `src/data/pricing.ts` (per region, `from` and `to`),
then run `npm run build`. Keep `/llms.txt`, the pricing schema and the visible page in
sync automatically — they all import the same data.

---

## Analytics (Umami)

The site uses a **self-hosted Umami** instance for cookieless page-view analytics.

- **Dashboard:** `https://mattbloemanalytics.netlify.app`
- **Tracking script:** `https://mattbloemanalytics.netlify.app/script.js`
- **Website ID:** `b8adce45-3cc2-4c7f-ac42-10cb006fc24e`
- **Config lives in** `src/data/site.json` under `analytics`, and `src/layouts/Layout.astro` renders the script in `<head>` when `analytics.src` and `analytics.websiteId` are set.
- The script tag adds three safeguards on top of Umami's defaults:
  - `data-domains="mattbloem.dev,www.mattbloem.dev"` — tracks only the production domain, so localhost and deploy previews are not counted.
  - `data-do-not-track="true"` — sends nothing when the visitor has Do Not Track enabled.
  - `data-exclude-search="true"` — drops query strings (such as `?region=uk`) from page-view URLs.
- **Privacy copy:** `/privacy/` and the analytics FAQ answer describe Umami (cookieless, self-hosted, no IP storage, respects DNT). Update both if the analytics setup changes.
- To remove a provider or switch tools, edit the `analytics` block in `site.json` and the script tag in `Layout.astro`, then update the privacy copy.

---

## Forms setup

There are two forms:

- **`/contact/`** — general enquiry form
- **`/projects-for-clients/`** — project intake form

Both are plain HTML forms. They do not send anything by themselves — they need a form
"endpoint" (a URL that accepts the submission and emails it to you or stores it).

Until you add an endpoint, submitting a form shows a message asking the visitor to email
you directly, so nothing is ever silently lost.

### Current setup

Two separate Formspree forms are configured:

- Contact form → `https://formspree.io/f/mbgywgzj`
- Project brief → `https://formspree.io/f/xqpbnpgb`

### Fields live in the HTML, not in Formspree

Formspree is a submission endpoint, not a form builder. You do **not** create fields
in the Formspree dashboard — it accepts whatever fields the HTML form sends. The field
names, labels, dropdown options, and required flags are already defined in:

- `src/pages/contact.astro` — contact form
- `src/pages/projects-for-clients.astro` — project brief

The fields appear in Formspree after the first test submission. If you ever want to
add/remove/rename fields, edit those files (or ask me) — no Formspree changes needed.

### Recommended: Formspree (easiest, free tier available)

1. Go to <https://formspree.io> and create a free account.
2. Create a new form. Copy its **endpoint URL** — it looks like:
   `https://formspree.io/f/abcdwxyz`
3. Repeat for a second form if you want separate inboxes for contact and intake
   (you can also reuse the same endpoint for both).
4. Paste the URL(s) into `src/data/site.json`:

   ```json
   "forms": {
     "contactEndpoint": "https://formspree.io/f/YOUR_CONTACT_FORM_ID",
     "intakeEndpoint": "https://formspree.io/f/YOUR_INTAKE_FORM_ID"
   }
   ```

5. Run `npm run build` (or just refresh `npm run dev`) and submit a test message on
   both pages.
6. Formspree will ask you to confirm your email address on the first submission.
   After confirming, submissions show up in your Formspree dashboard and can be
   forwarded to your inbox.

Any other provider that gives you a POST endpoint (Basin, Getform, your own serverless
function, etc.) works the same way — just paste its URL into the two fields. No code
changes are needed.

> Want to switch providers later? Just replace the URL in `site.json`.

---

## Booking setup

The **`/book/`** page has a calendar area and an optional "Proton Meet" sidebar card.

Until configured, the calendar area shows "Online booking isn't live yet" with an email
fallback, and the Proton Meet card is hidden.

### Current setup

`booking.calUrl` is set to `https://cal.com/mattbloem/intro-call`, so the calendar
embeds automatically on `/book/`. `booking.meetUrl` is empty (Proton Meet card hidden).

### Cal.com (calendar embed)

1. Go to <https://cal.com> and create a free account.
2. Create an **event type** — for example "Intro call", 30 minutes.
3. Open the event's public booking page and copy its link. It looks like:
   `https://cal.com/your-username/intro-call`
4. Paste it into `src/data/site.json`:

   ```json
   "booking": {
     "calUrl": "https://cal.com/your-username/intro-call",
     "meetUrl": ""
   }
   ```

5. Run `npm run build` / `npm run dev`. The `/book/` page will now embed the calendar
   automatically.

**Video call link:** choose a location inside your Cal.com event type (Cal Video is
built in, or connect Zoom / Google Meet / Microsoft Teams). Cal.com includes that
link in the calendar invitation automatically — you do not need to add anything to
`meetUrl` for that.

### Proton Meet (optional)

If you have a reusable Proton Meet link for calls you've already agreed on, paste it
into `booking.meetUrl`. A "Prefer Proton Meet?" join card will appear in the sidebar.
If you don't have one, leave `meetUrl` as `""` — the card stays hidden.

---

## Content

The site's editable content is plain Markdown in Astro Content Collections. For the
full walkthrough — field reference, adding/removing projects, and how clients would
edit a site delivered with this setup — see **[`docs/CONTENT-GUIDE.md`](docs/CONTENT-GUIDE.md)**.

Quick version:

- **Projects**: `src/content/projects/*.md` — edit frontmatter:
  `title`, `client`, `tagline`, `category`, `stack`, `live_url`, `image`, `excerpt`,
  `problem`, `outcome`, `note`, `order`. The URL slug is the filename
  (`vee-ra.md` → `/work/vee-ra/`).
- **Services**: `src/content/services/*.md` — `title`, `description`, `order`.
- **Page copy** (home hero, approach, values, pricing, FAQ, legal): edit the matching
  file in `src/pages/*.astro`.
- **Project preview images**: real screenshots of the live client sites live in
  `public/images/projects/` as optimized 1600×1200 WebPs. Replace them when a site gets a
  redesign (update `image` in that project's markdown if you rename the file).
- **Field rules**: `src/content.config.mjs` — Astro validates every entry against this
  schema on build.

The current six projects are real, live sites: Vee/Ra Botanical Blends, Bushman's
Blessing, Iboga.org, Nicolene Burger, Gershan Lombard, and Alchemy of Remembrance.

## Before launch checklist

- [ ] Review the case-study copy for the six live projects (problem/outcome lines)
- [x] Custom domain `mattbloem.dev` live; `"url"` in `src/data/site.json` set to it
- [ ] Review pricing numbers and legal text
- [ ] Test both Formspree forms and confirm the first submission in your inbox
- [ ] Test the Cal.com booking flow and set the event's video location
- [ ] Run `npm run build` and `npm run check`
