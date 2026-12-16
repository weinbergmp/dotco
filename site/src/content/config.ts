import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  work: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).optional(),
      /** Gallery thumbnail (path under /public) */
      cover: z.string().optional(),
      /** Large image shown beneath the title on the case study page */
      hero: z.string().optional(),
      figmaUrl: z.string().url().optional(),
      githubUrl: z.string().url().optional(),
      storybookUrl: z.string().url().optional(),
    }),
  }),
};
