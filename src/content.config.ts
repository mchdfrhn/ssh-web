import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const serviceKey = z.enum(["systems", "website", "care"]);

const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      key: z.string(),
      pageSlug: z.string(),
      title: z.string(),
      client: z.string(),
      category: z.enum(["system", "website"]),
      type: z.string(),
      year: z.string(),
      summary: z.string(),
      problem: z.string(),
      approach: z.string(),
      built: z.array(z.string()).min(1),
      result: z.string().optional(),
      metricKey: z.enum(["employees", "requests", "imports"]).optional(),
      stack: z.array(z.string()).min(1),
      duration: z.string().optional(),
      role: z.string().optional(),
      link: z.url().optional(),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(z.object({ src: image(), caption: z.string() })),
      featured: z.boolean(),
      order: z.number(),
    }),
});

const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    key: serviceKey,
    pageSlug: z.string(),
    title: z.string(),
    summary: z.string(),
    scope: z.array(z.string()).min(1),
    deliverables: z.array(z.string()).min(1),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
    relatedWork: z.array(z.string()),
    order: z.number(),
  }),
});

const sectors = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sectors" }),
  schema: z.object({
    key: z.string(),
    pageSlug: z.string(),
    title: z.string(),
    summary: z.string(),
    needs: z.array(z.string()).min(1),
    services: z.array(serviceKey).min(1),
    relatedWork: z.array(z.string()),
    order: z.number(),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/insights" }),
  schema: z.object({
    key: z.string(),
    pageSlug: z.string(),
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean(),
  }),
});

export const collections = { work, services, sectors, insights };
