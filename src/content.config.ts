import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/notes',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    lang: z.enum(['fa', 'en']),
    /** Shared key so the language switcher can find the matching translation. */
    translationKey: z.string(),
    /** Starter drafts are visible on the site and labeled as editable samples. */
    starterDraft: z.boolean().default(true),
  }),
});

export const collections = { notes };
