import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { languages } from './lib/i18n';
import { statuses } from './lib/taxonomy';

const key = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const link = z.object({ label: z.string().min(1), url: z.url({ protocol: /^https?$/ }) });
const common = z.object({
  title: z.string().min(1),
  subtitle: z.string().optional(),
  description: z.string().min(1),
  date: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  lang: z.enum(languages),
  translationKey: key,
  category: key,
  tags: z.array(key).default([]),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  sample: z.boolean().default(false),
  cover: z.object({ src: z.string().min(1), alt: z.string().min(1) }).optional(),
  related: z.array(z.string().regex(/^(notes|projects|journal):[a-z0-9]+(?:-[a-z0-9]+)*$/)).default([]),
  references: z.array(link).default([]),
});

const loader = (collection: string) => glob({
  base: `./src/content/${collection}`,
  pattern: '**/*.{md,mdx}',
});

export const collections = {
  notes: defineCollection({ loader: loader('notes'), schema: common }),
  projects: defineCollection({
    loader: loader('projects'),
    schema: common.extend({
      status: z.enum(statuses),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      links: z.array(link).default([]),
    }),
  }),
  journal: defineCollection({ loader: loader('journal'), schema: common }),
};
