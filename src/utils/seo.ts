import site from "../data/site.json";

/** Canonical production origin, without a trailing slash. */
export const SITE_URL = site.url.replace(/\/$/, "");

export const OG_IMAGE = "/og-image.png";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT =
  "Matthew Bloemetje — Sovereign Web Studio. Websites you own. Forever.";

export const PERSON_ID = `${SITE_URL}/#matthew`;
export const STUDIO_ID = `${SITE_URL}/#studio`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const STUDIO_NAME = `${site.brand.name} — ${site.brand.tag}`;

/**
 * Turn a site-relative path (or an absolute URL) into a full URL.
 * Page paths get a trailing slash to match the static build; file paths keep their extension.
 */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  let p = path.startsWith("/") ? path : `/${path}`;
  const isFile = /\.[a-z0-9]+$/i.test(p);
  if (!isFile && !p.endsWith("/")) p += "/";
  return `${SITE_URL}${p}`;
}

/** Site-wide entity graph: WebSite, ProfessionalService and Person. */
export function globalGraph() {
  const sameAs = site.socials.map((social) => social.url);

  return [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: STUDIO_NAME,
      description: site.brand.blurb,
      inLanguage: "en",
      publisher: { "@id": STUDIO_ID },
    },
    {
      "@type": "ProfessionalService",
      "@id": STUDIO_ID,
      name: STUDIO_NAME,
      alternateName: site.brand.tag,
      description: site.brand.blurb,
      url: `${SITE_URL}/`,
      email: site.contact.email,
      image: absoluteUrl(OG_IMAGE),
      founder: { "@id": PERSON_ID },
      address: { "@type": "PostalAddress", addressCountry: "ZA" },
      areaServed: "Worldwide",
      knowsAbout: [
        "Self-hosted websites",
        "Website ownership",
        "Web design",
        "Ecommerce websites",
        "Static site development",
        "Astro",
        "Privacy-respecting analytics",
      ],
      sameAs,
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: site.brand.name,
      url: `${SITE_URL}/`,
      email: site.contact.email,
      jobTitle: "Web designer and developer",
      worksFor: { "@id": STUDIO_ID },
      sameAs,
    },
  ];
}

export function webPageNode(opts: { title: string; description: string; url: string }) {
  return {
    "@type": "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.title,
    description: opts.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": STUDIO_ID },
    inLanguage: "en",
  };
}

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
