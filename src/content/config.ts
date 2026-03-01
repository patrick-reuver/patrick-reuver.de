import { defineCollection } from 'astro:content';

import { projectSchema } from '../schemas/project.schema';
import { blogSchema } from '../schemas/blog.schema';
import { pageSchema } from '../schemas/page.schema';
import { profileSchema } from '../schemas/profiles.schema';

const projects = defineCollection({
    schema: projectSchema,
});

const blog = defineCollection({
    schema: blogSchema,
});

const pages = defineCollection({
    schema: pageSchema,
});

const profile = defineCollection({
    schema: profileSchema,
});

export const collections = {
    projects,
    blog,
    pages,
    profile,
};