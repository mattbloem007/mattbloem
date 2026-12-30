import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import site from "../data/site.json";
import { packages, regions, formatRange } from "../data/pricing";
import { absoluteUrl } from "../utils/seo";

// /llms.txt — a plain-text summary for LLM-powered search and assistants.
// This is an emerging convention, not a ranking factor; keep it accurate.
export const GET: APIRoute = async () => {
  const projects = (await getCollection("projects")).sort(
    (a, b) => a.data.order - b.data.order
  );
  const services = (await getCollection("services")).sort(
    (a, b) => a.data.order - b.data.order
  );

  const lines: string[] = [];
  const add = (...items: string[]) => lines.push(...items);

  add(
    `# ${site.brand.name} — ${site.brand.tag}`,
    "",
    `> Independent web studio in South Africa building self-hosted websites you own outright: fast, lightweight, one-time fixed-price builds with a handover you can use.`,
    "",
    "## Key facts",
    "",
    `- Owner: ${site.brand.name}, web designer and developer`,
    "- Based in South Africa, working with clients worldwide",
    "- Focus: self-hosted websites, ecommerce builds, blogs, full builds, handover and optional support",
    "- Pricing model: one-time fixed price agreed in writing, with indicative regional ranges in ZAR (South Africa & rest of world), USD (United States), GBP (United Kingdom) and EUR (European Union); 3, 6 or 12 monthly instalments available",
    "- Ownership: you keep the code, content, domain and hosting account",
    "- Stack: Astro static output, plain-file content, portable static hosting, open-source tools, one self-hosted typeface (Archivo), compressed WebP images",
    "- Environmental stance: a smaller, longer-lived footprint rather than a footprint-free claim; hosting still uses electricity",
    "",
    "## Services",
    ""
  );

  for (const service of services) {
    add(`- **${service.data.title}** — ${service.data.description}`);
  }

  add("", "## Packages (indicative regional ranges, one-time)", "");
  for (const pkg of packages) {
    const regional = regions
      .map((region) => `${region.currency}: ${formatRange(pkg.prices[region.id], region.id)}`)
      .join("; ");
    add(`- **${pkg.name}** — ${regional}. ${pkg.tagline}`);
  }
  add(
    "",
    "Prices are set per market, not converted from ZAR. The final quote is fixed in writing after a scope call and sits within the range for the agreed scope. Optional support or maintenance is separate.",
    "",
    "## Selected work (live sites)",
    ""
  );

  for (const project of projects) {
    const p = project.data;
    add(
      `- **${p.title}** (${p.client}) — ${p.excerpt}`,
      `  Live: ${p.live_url} — Case study: ${absoluteUrl(`/work/${project.slug}/`)}`
    );
  }

  add(
    "",
    "## Key pages",
    "",
    `- [Home](${absoluteUrl("/")}): ${site.brand.blurb}`,
    `- [Services](${absoluteUrl("/services/")}): what Matthew builds and how each service works.`,
    `- [Work](${absoluteUrl("/work/")}): selected live projects with screenshots and case studies.`,
    `- [Approach](${absoluteUrl("/approach/")}): ownership, one-time pricing, privacy, the stack and its ecological footprint.`,
    `- [Pricing](${absoluteUrl("/pricing/")}): Launch, Commerce and Full build indicative ranges in ZAR, USD, GBP and EUR.`,
    `- [Who I build for](${absoluteUrl("/who-i-build-for/")}): the clients and projects that fit best.`,
    `- [FAQ](${absoluteUrl("/faq/")}): ownership, handover, updates, analytics, environmental footprint and support.`,
    `- [Book a call](${absoluteUrl("/book/")}): 30-minute intro call.`,
    `- [Contact](${absoluteUrl("/contact/")}): enquiry form and email.`,
    "",
    "## Contact",
    "",
    `- Email: ${site.contact.email}`,
    `- Book a 30-minute intro call: ${site.booking.calUrl}`,
    `- Contact form: ${absoluteUrl("/contact/")}`,
    ""
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
