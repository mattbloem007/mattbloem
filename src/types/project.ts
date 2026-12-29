// Shared TypeScript types for the site.
export interface Project {
  id: string;
  collection: "projects";
  data: {
    title: string;
    client: string;
    tagline: string;
    category: string;
    stack: string[];
    live_url: string;
    image?: string;
    excerpt: string;
    note?: string;
    order: number;
  };
}
