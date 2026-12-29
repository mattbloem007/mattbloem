import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import site from "../data/site.json";

export const GET: APIRoute = async () => {
  const projects = await getCollection("projects");

  const paths = [
    ...site.sitemap.map((item) => item.path),
    ...site.legal.map((item) => item.url),
    "/sitemap",
    ...projects.map((project) => `/work/${project.slug}`),
  ];

  const uniquePaths = [...new Set(paths)];
  const base = site.url.replace(/\/$/, "");

  const urls = uniquePaths
    .map((path) => `  <url><loc>${base}${path === "/" ? "/" : path + "/"}</loc></url>`)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
