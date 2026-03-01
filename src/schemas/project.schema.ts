import { z } from 'astro:content';

export const projectSchema = z.object({
    title: z.string(),
    description: z.string().optional(),
    year: z.number().optional(),
    tags: z.array(z.string()).default([]),
    status: z.enum(['draft', 'active', 'archived', 'published']).default('draft'),
    visibility: z.enum(['public', 'private']).default('public'),
    image: z.string().optional(),
    date: z.date().optional(),
    summary: z.string().optional(),
    feature_image: z.string().optional(),
    slug: z.string().optional(),
});
