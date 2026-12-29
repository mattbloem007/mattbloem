import type { APIRoute } from "astro";
import site from "../data/site.json";

export const GET: APIRoute = () => {
  const base = site.url.replace(/\/$/, "");
  const body = `# Search engines and AI assistants are welcome to read and cite this site.
# Canonical pages are listed in the sitemap.
User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
