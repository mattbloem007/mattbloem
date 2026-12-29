import { getCollection, type CollectionEntry } from "astro:content";

/**
 * Latest project entries, sorted by frontmatter `order`.
 */
export async function getLatestProjects(
  limit = 6
): Promise<CollectionEntry<"projects">[]> {
  const projects = await getCollection("projects");
  return projects
    .sort((a, b) => a.data.order - b.data.order)
    .slice(0, limit);
}

/**
 * Service cards for the homepage, sorted by frontmatter `order`.
 */
export async function getFeaturedServices(limit = 3): Promise<{
  title: string;
  description: string;
}[]> {
  const services = await getCollection("services");
  return services
    .sort((a, b) => a.data.order - b.data.order)
    .slice(0, limit)
    .map((service) => ({
      title: service.data.title,
      description: service.data.description,
    }));
}
