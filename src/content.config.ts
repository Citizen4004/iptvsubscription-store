import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    description: z.string(),
    category: z.enum([
      'setup-guides',
      'apps-players',
      'troubleshooting',
      'plans-guides',
      'iptv-explained',
    ]),
    targetKeyword: z.string(),
    postType: z.enum(['mirrored', 'new']),
    batch: z.number().optional(),
    datePublished: z.string(),
    dateModified: z.string(),
    takeaway: z.string(),
    audience: z.string(),
    ctaLabel: z.string().default('Compare Standard & Premium Plans'),
    ctaHref: z.string().default('/pricing/'),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    citations: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().url(),
          source: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { blog };
