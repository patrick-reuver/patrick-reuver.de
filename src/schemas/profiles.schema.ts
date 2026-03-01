import { z } from 'astro:content';

export const profilesSchema = z.object({
    platform: z.string(),
    url: z.string(),
    username: z.string(),
    icon: z.string(),
    active: z.boolean(),
});