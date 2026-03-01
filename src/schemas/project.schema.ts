import { z } from 'astro:content';

export const projectSchema = z.object({
    title: z.string(),
    description: z.string(),
    year: z.number(),
    tags: z.array(z.string()),
    status: z.enum(['draft', 'active', 'archived']),
    visibility: z.enum(['public', 'private']),
    image: z.string().optional(),
});