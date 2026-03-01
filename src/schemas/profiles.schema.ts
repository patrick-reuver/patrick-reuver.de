import { z } from 'astro:content';

export const profileSchema = z.object({
    name: z.string(),
    location: z.string().optional(),

    emails: z.array(
        z.object({
            address: z.string().email(),
            label: z.string(),            // "Business", "Private", "Support"
            primary: z.boolean().default(false),
            public: z.boolean().default(true),
        })
    ),

    phone: z
        .array(
            z.object({
                number: z.string(),
                label: z.string(),          // "Mobile", "Office"
                primary: z.boolean().default(false),
                public: z.boolean().default(true),
            })
        )
        .optional(),

    socials: z.array(
        z.object({
            platform: z.string(),         // "GitHub"
            description: z.string().optional(), // "Personal", "Digi-Pal"
            url: z.string().url(),
            username: z.string().optional(),
            icon: z.string(),
            active: z.boolean().default(true),
        })
    ),
});