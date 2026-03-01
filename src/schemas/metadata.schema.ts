import { z } from 'astro:content';

export const metadataSchema = z.object({
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    seoKeywords: z.array(z.string()).optional(),
    ogImage: z.string().optional(),
    canonicalUrl: z.string().optional(),
    noindex: z.boolean().optional(),
    nofollow: z.boolean().optional(),
});