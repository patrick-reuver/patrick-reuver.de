import { z } from 'astro:content';

export const blogSchema = z.object({
    title: z.string(),
    description: z.string(),
    published: z.boolean(),
    date: z.date(),
    tags: z.array(z.string()).optional(),
    status: z.enum(['draft', 'active', 'archived']), // interner Lebenszyklus
    visibility: z.enum(['public', 'private']), // darf auf Webseite erscheinen ja oder nein
    image: z.string().optional(),
});