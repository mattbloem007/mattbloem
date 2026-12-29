# Editing Content — Astro Content Collections Guide

This site keeps its editable content as plain Markdown files in the repository. Astro's
**Content Collections** turn those folders into a typed, validated, Git-based CMS — no
database and no third-party dashboard required.

If you can edit a text file (or a GitHub page), you can edit this site.

---

## 1. Where everything lives

| What you want to change | Where it lives |
| --- | --- |
| Portfolio projects / case studies | `src/content/projects/*.md` |
| Services list | `src/content/services/*.md` |
| Project screenshots | `public/images/projects/` |
| Email, socials, nav, booking, form URLs | `src/data/site.json` |
| Rules for project/service fields | `src/content.config.mjs` |
| Page copy (home, pricing, FAQ, legal, …) | `src/pages/*.astro` |

Each folder under `src/content/` is a **collection**:

- `projects/` → the `projects` collection
- `services/` → the `services` collection

Each Markdown file in a collection is one **entry** (one project, one service).

---

## 2. How a collection entry works

```md
---
title: "Vee/Ra — Botanical Blends Store"
client: "Vee/Ra Botanical Blends"
tagline: "Botanical blends & brew guides"
category: "ecommerce"
stack:
  - "Gatsby"
  - "Shopify"
  - "Contentful"
  - "Netlify"
live_url: "https://vee-ra.netlify.app"
image: "/images/projects/vee-ra.webp"
excerpt: "A shop and journal for a ceremonial cacao brand…"
problem: "What the client needed…"
outcome: "What was built…"
order: 1
---

Everything below the second `---` is the body, shown in the **Notes** section of the
case study.
```

Three rules cover almost everything:

1. **The filename is the URL.** `vee-ra.md` becomes `/work/vee-ra/`. Renaming the file
   changes the URL (and breaks old links), so rename deliberately. Do not add a `slug`
   field — Astro derives it from the filename.
2. **The block between the `---` marks is the frontmatter** — the structured fields
   (title, stack, live URL, etc.).
3. **The field rules live in `src/content.config.mjs`.** Astro validates every entry
   against that schema during `npm run build` / `npm run check`. A typo'd field name or
   missing required field fails the build with a message naming the file and field.

### Project fields (`src/content/projects/*.md`)

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Case-study heading and browser/page title |
| `client` | yes | Project name shown on Work rows and in the case-study header and sidebar |
| `tagline` | yes | Short one-line descriptor shown beside the client name on Work rows, e.g. "Botanical blends & brew guides" |
| `category` | yes | Lowercase: `ecommerce`, `portal`, `website`. A new value automatically adds a filter button on `/work/` |
| `stack` | yes | List of short labels (shown as chips in the case-study sidebar) |
| `live_url` | yes | Must be a full valid URL (`https://…`) |
| `image` | no | Path under `public/`, e.g. `/images/projects/vee-ra.webp`. Use 1600×1200 (4:3) WebP; rows crop from the top |
| `excerpt` | yes | One-sentence summary on the case study |
| `problem` | no | Short paragraph under "The problem" |
| `outcome` | no | Short paragraph under "The outcome" |
| `note` | no | Small note in the case-study header |
| `order` | yes | Whole number; lower numbers appear first on the Work page and home page |

### Service fields (`src/content/services/*.md`)

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Service name |
| `description` | yes | One or two plain sentences |
| `order` | yes | Lower numbers first |

---

## 3. Common tasks

### Edit an existing project

1. Open the file, e.g. `src/content/projects/vee-ra.md`.
2. Change the frontmatter fields and/or the Markdown body.
3. Run `npm run dev` and check `http://localhost:4321/work/vee-ra/`.
4. Before publishing, run `npm run build` and `npm run check`.

### Add a new project

1. Copy an existing file in `src/content/projects/`, e.g.:
   ```bash
   cp src/content/projects/vee-ra.md src/content/projects/my-new-project.md
   ```
2. Replace the frontmatter with the new project's details. Keep every required field,
   including a short `tagline`.
3. Save a 1600×1200 (4:3) WebP screenshot to
   `public/images/projects/my-new-project.webp` and point `image` at
   `/images/projects/my-new-project.webp`.
4. Give it an `order` number.
5. Run `npm run build` — a new page appears at `/work/my-new-project/` and the Work
   page, home page (first 3 projects by `order`), sitemap, and case-study index update
   automatically.

### Remove a project

1. Delete `src/content/projects/<slug>.md`.
2. Delete its image from `public/images/projects/` if nothing else uses it.
3. Rebuild. The case-study route, cards, sitemap entry, and filter (if it was the only
   project in a category) disappear automatically.

### Add a service

Copy a file in `src/content/services/`, edit `title`, `description`, and `order`. It
appears on `/services/`.

### Update a screenshot

Replace the file in `public/images/projects/` (keep the same filename), or add a new
file and update the `image` field. Keep images 1600×1200 (4:3) and compress them as
`.webp` (under ~150 KB) for fast page loads. The work rows crop the top of the image to
a wide banner, so keep the site's header and hero area in the top half.

Capture the live site only after fonts and images have loaded: wait for `networkidle`,
force lazy images eager, wait for fonts/images to decode, and for sliders wait until a
slide is settled rather than mid-transition. Avoid scrolling back to the top mid-reveal
if the site has intro overlays — remove/hide decorative overlays only for the capture so
the screenshot shows the settled page. Screenshots are taken at a 1600×1200 viewport.

### Change page copy

Headings, paragraphs, pricing, FAQ questions, values, and legal text live directly in
`src/pages/*.astro`. Edit the text between the HTML tags — leave the tags and `{…}`
expressions intact.

Keep the voice promise-first: say what the client gets (ownership, one fixed price, a
handover they can use, a light site) rather than listing what you don't do. Plain limits
and "not a fit" points belong mainly on `/who-i-build-for/`, `/privacy/` and the FAQ, not
repeated on every page. Any ecological-footprint claim must stay factual and
unexaggerated — no carbon numbers, no "zero-carbon", and remember hosting still uses
electricity. Current footprint copy lives on the home page, `/approach/` (`#footprint`),
`/values/` (value 04) and the FAQ.

---

## 4. What happens when you edit

- **Locally:** `npm run dev` hot-reloads as you save.
- **Production:** `npm run build` generates static HTML for every page. The host
  (Netlify or similar) runs the same build whenever the repository changes.
- **Validation:** `npm run check` runs Astro's type/diagnostics check. Both it and
  `npm run build` catch bad frontmatter, missing fields, and broken internal links
  you'd notice on the spot.
- **Git:** content changes are normal commits. You get a full history and can roll back
  any edit — that is the "your content, your data" part in practice.

---

## 5. How clients edit with the same setup

When you build a site for a client, you hand over the repo, hosting, and a short guide
like this one. There are three practical levels of editing, depending on how
non-technical the client is:

### Option A — Repo access + Markdown editor (what you have now)

The client owns the GitHub repo (and the Netlify/Vercel account). They edit `.md` files
in VS Code, Obsidian, or directly on GitHub (the pencil icon on any file), and the site
rebuilds automatically on commit.

- **Cost:** none beyond hosting.
- **Good for:** you, technical clients, or clients who only change text a few times a
  year.
- **Effort to give a client:** a short walkthrough + this guide.

### Option B — Add a browser CMS on top (Decap CMS / Sveltia CMS)

Add a Git-based CMS such as **Decap CMS** (formerly Netlify CMS) or **Sveltia CMS** at
`/admin`. The client logs in at `their-site.com/admin` and gets a friendly form UI for
the exact collections defined in `src/content.config.mjs`; saving a change commits to
the repo and triggers a rebuild.

- **Cost:** free/open source; needs GitHub OAuth (or Netlify Identity) configured once.
- **Good for:** non-technical clients who want to edit without seeing Markdown or Git.
- **Same pattern already used on Iboga.org and Gershan Lombard.**
- **Setup:** add `public/admin/index.html` + `config.yml` (collections matching the
  schema), an `/admin` route, and an OAuth handler. Roughly an hour of setup per site,
  and the client never needs repo access.

### Option C — Hosted headless CMS (Contentful, Sanity, DatoCMS)

For clients who publish often, have several editors, or need scheduling and workflows,
connect a hosted CMS and fetch content in Astro at build time. The editing experience is
a polished dashboard; you still deploy static, fast, self-owned pages.

- **Cost:** usually a monthly subscription (often paid by the client).
- **Good for:** busy shops and publishers.
- **Same pattern already used on Vee/Ra and Nicolene Burger** (Contentful).

### Which to recommend

| Client type | Recommended |
| --- | --- |
| Brochure site, portfolio, rare edits | Option A (repo access) |
| Small business / practice, occasional edits, non-technical | Option B (Decap/Sveltia at `/admin`) |
| Shop or multi-editor publisher | Option C (headless CMS / Shopify) |

### Client handover checklist

- [ ] Repo transferred to the client's GitHub account (or they are made owner)
- [ ] Hosting + domain in the client's own accounts
- [ ] Forms (Formspree or similar) in the client's own account
- [ ] Content guide (this document, adapted to their collections) delivered
- [ ] Walkthrough call recorded or written up
- [ ] Optional: `/admin` CMS login tested with the client
