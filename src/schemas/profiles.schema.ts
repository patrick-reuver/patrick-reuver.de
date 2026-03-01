import { z } from 'astro:content';

export const profileSchema = z.object({
    name: z.string(),
    location: z.string().optional(),

    emails: z.array(
        z.object({
            address: z.string().email(),
            label: z.string(),
            primary: z.boolean().default(false),
            public: z.boolean().default(true),
        })
    ),

    phone: z
        .array(
            z.object({
                number: z.string(),
                label: z.string(),
                primary: z.boolean().default(false),
                public: z.boolean().default(true),
            })
        )
        .optional(),

    socials: z.array(
        z.object({
            platform: z.string(),
            description: z.string().optional(),
            url: z.string().url(),
            username: z.string().optional(),
            icon: z.string().optional(),
            active: z.boolean().default(true),
            category: z
                .enum(['social', 'freelance', 'payment', 'website', 'booking'])
                .default('social'),
            placement: z
                .enum(['header', 'footer', 'contact', 'about'])
                .array()
                .optional(),
            order: z.number().optional(),
        })
    ),
});