import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const shot = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  bare: z.boolean().default(false) // true = image fills the panel, no browser frame
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    category: z.string(),
    tint: z.string().optional(),
    tags: z.array(z.string()).default([]),
    year: z.number(),
    order: z.number().default(99), // smaller = shown first
    team: z.string().optional(),
    role: z.string().optional(),
    website: z.string().url().optional(),
    github: z.string().url().optional(),
    cover: z.string().optional(),
    coverBare: z.boolean().default(false),
    shots: z.array(shot).default([]),
    stack: z.array(z.string()).default([])
  })
});

const coursework = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/coursework' }),
  schema: z.object({
    title: z.string(),
    course: z.string(),
    date: z.string(),
    link: z.string(),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([])
  })
});

export const collections = { projects, coursework };
