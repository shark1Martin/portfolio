import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    stack: z.array(z.string()),
    // Where and how it was built, shown after the year, e.g. "OS course project · team of 4"
    context: z.string(),
    github: z.url().optional(),
    demo: z.url().optional(),
    year: z.string().optional(),
    // Featured: eligible for the big card at the top (needs a showcase image)
    featured: z.boolean().default(false),
    // Position in the project list, lowest first. Projects without one go last.
    order: z.number().optional(),
    visible: z.boolean().default(true),
    // Interactive pages shown as cards on the project's full page, in place of the media placeholder
    showcase: z
      .array(
        z.object({
          title: z.string(),
          href: z.string(),
          description: z.string(),
          label: z.string().optional(),
          image: z.string().optional(),
        }),
      )
      .optional(),
  }),
});

export const collections = { projects };
