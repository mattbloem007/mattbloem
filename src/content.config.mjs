import { defineCollection, z } from "astro:content";

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    client: z.string(),
    tagline: z.string(),
    category: z.string(),
    stack: z.array(z.string()),
    live_url: z.string().url(),
    image: z.string().optional(),
    excerpt: z.string(),
    problem: z.string().optional(),
    outcome: z.string().optional(),
    note: z.string().optional(),
    order: z.number(),
  }),
});

const services = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
  }),
});

export const collections = {
  projects,
  services,
};
