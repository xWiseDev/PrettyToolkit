import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/** One file per article. The part under the front matter is HTML and is printed as it is. */
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    app: z.enum(['sopora', 'alimor', 'esynit']),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    /** false hides the app card under the article, for bodies that already end with one. */
    closingCard: z.boolean().default(true),
    hero: z.object({ src: z.string(), alt: z.string() }),
    /** Has to match the visible questions in the body: it feeds the FAQ structured data. */
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
  }),
});

export const collections = { blog };
