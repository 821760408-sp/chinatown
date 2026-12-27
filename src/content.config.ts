import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number(),
    role: z.string().optional(),
    tools: z.array(z.string()).default([]),
    link: z.url().optional(),
    featured: z.boolean().default(false),
  }),
});

const music2026 = defineCollection({
  // Files starting with "_" (the intro and outro essays) are not entries.
  loader: glob({ pattern: '[^_]*.{md,mdx}', base: './src/content/music-2026' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      artist: z.string(),
      kind: z.enum(['album', 'ep', 'single', 'track']),
      released: z.coerce.date().optional(),
      order: z.number(),
      // hidden: true keeps the entry file but excludes it from the page.
      hidden: z.boolean().default(false),
      cover: image().optional(),
      startWith: z.string().optional(),
      pullQuote: z.string().optional(),
      links: z
        .object({
          bandcamp: z.url().optional(),
          spotify: z.url().optional(),
          appleMusic: z.url().optional(),
          youtube: z.url().optional(),
        })
        .default({}),
    }),
});

export const collections = { writing, projects, music2026 };
