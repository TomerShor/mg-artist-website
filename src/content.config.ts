import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const paintings = defineCollection({
  loader: glob({ base: './src/content/paintings', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number().int(),
      medium: z.string().default('Oil on canvas'),
      /** Size of the canvas in centimetres. */
      width: z.number().positive(),
      height: z.number().positive(),
      status: z.enum(['available', 'sold', 'not-for-sale']).default('available'),
      /** Show this painting on the home page wall. */
      featured: z.boolean().default(false),
      /** Lower numbers come first. */
      order: z.number().default(100),
      image: image(),
      /** Short description of what the painting looks like, for screen readers. */
      alt: z.string(),
    }),
});

export const collections = { paintings };
