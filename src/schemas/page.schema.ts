import { z } from 'astro:content';

export const pageSchema = z.object({
    title: z.string(),
});