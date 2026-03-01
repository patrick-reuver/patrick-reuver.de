import { defineCollection } from 'astro:content';

import { projectSchema } from '../schemas/project.schema';
import { blogSchema } from '../schemas/blog.schema';
import { pageSchema } from '../schemas/page.schema';
import { profilesSchema } from '../schemas/profiles.schema';

const projects = defineCollection({
    schema: projectSchema,
});

const blog = defineCollection({
    schema: blogSchema,
});

const pages = defineCollection({
    schema: pageSchema,
});

const profiles = defineCollection({
    schema: profilesSchema,
});

export const collections = {
    projects,
    blog,
    pages,
    profiles,
};