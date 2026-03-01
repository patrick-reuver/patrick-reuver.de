# i18n Implementation Plan for patrick-reuver.de

## Overview

This document outlines a comprehensive plan to add internationalization (i18n) support to your Astro website. Based on the [Astro i18n Recipe](https://docs.astro.build/en/recipes/i18n/) and your existing codebase structure.

---

## Current State Analysis

### Existing Content Structure

| Collection | Schema | Content Files |
|------------|--------|---------------|
| `blog` | blog.schema.ts | hello-world.md |
| `projects` | project.schema.ts | example-project.md |
| `pages` | page.schema.ts | home.md, about.md, cv.md, impressum.md, datenschutz.md |
| `profiles` | profiles.schema.ts | patrick.md |

### Key Observations

1. **Content is flat** - Currently all `.md` files are in single directories (e.g., `src/content/blog/`)
2. **No language prefix** - Content files have no language indicator in their paths
3. **Schemas are separate** - Located in `src/schemas/` and imported into `src/content/config.ts`
4. **No i18n config** - `astro.config.mjs` is empty (default config)

---

## Architecture Decision: Content Collections vs URL-Based i18n

### Recommendation: **Use Content Collections with Language Subdirectories**

Based on the Astro documentation, this approach:
- Organizes translated content in subdirectories (e.g., `src/content/blog/en/`, `src/content/blog/de/`)
- Works seamlessly with your existing schema setup
- Allows full control over routing
- Supports both static and SSR modes

**Answer to your question:** Yes, you decide the language per content file via directory structure (`en/` or `de/` subfolders). The language is determined by the folder, NOT by the collection. Each collection can have multiple languages.

---

## Implementation Plan

### Phase 1: Configuration & Utilities

#### 1.1 Create i18n Configuration Files

Create the following directory structure:

```
src/
  i18n/
    ui.ts       # Language definitions and UI translations
    utils.ts    # Helper functions
```

**src/i18n/ui.ts**
```typescript
export const languages = {
  en: 'English',
  de: 'Deutsch',
};

export const defaultLang = 'en';

export const showDefaultLang = false; // Set to true if you want /en/ in URLs

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.blog': 'Blog',
    'nav.projects': 'Projects',
    'nav.cv': 'CV',
    'nav.impressum': 'Impressum',
    'nav.datenschutz': 'Privacy',
    // Add more UI strings
  },
  de: {
    'nav.home': 'Startseite',
    'nav.about': 'Über mich',
    'nav.blog': 'Blog',
    'nav.projects': 'Projekte',
    'nav.cv': 'Lebenslauf',
    'nav.impressum': 'Impressum',
    'nav.datenschutz': 'Datenschutz',
    // Add more UI strings
  },
} as const;

// Optional: Route translations
export const routes = {
  de: {
    'about': 'ueber-mich',
    'cv': 'lebenslauf',
  },
};
```

**src/i18n/utils.ts**
```typescript
import { ui, defaultLang, showDefaultLang, routes } from './ui';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function useTranslatedPath(lang: keyof typeof ui) {
  return function translatePath(path: string, l: string = lang) {
    const pathName = path.replaceAll('/', '');
    const hasTranslation = defaultLang !== l && routes[l] !== undefined && routes[l][pathName] !== undefined;
    const translatedPath = hasTranslation ? '/' + routes[l][pathName] : path;
    return !showDefaultLang && l === defaultLang ? translatedPath : `/${l}${translatedPath}`;
  };
}

export function getRouteFromUrl(url: URL): string | undefined {
  const pathname = new URL(url).pathname;
  const parts = pathname?.split('/');
  const path = parts.pop() || parts.pop();
  if (path === undefined) return undefined;
  
  const currentLang = getLangFromUrl(url);
  if (defaultLang === currentLang) {
    const route = Object.values(routes)[0];
    return route[path] !== undefined ? route[path] : undefined;
  }
  
  const getKeyByValue = (obj: Record<string, string>, value: string): string | undefined => {
    return Object.keys(obj).find((key) => obj[key] === value);
  };
  
  const reversedKey = getKeyByValue(routes[currentLang], path);
  return reversedKey;
}
```

---

### Phase 2: Content Collection Restructuring

#### 2.1 Reorganize Content Directories

Move existing content into language-specific subdirectories:

**Before:**
```
src/content/
  blog/
    hello-world.md
  projects/
    example-project.md
  pages/
    home.md
    about.md
    cv.md
    impressum.md
    datenschutz.md
  profiles/
    patrick.md
```

**After:**
```
src/content/
  blog/
    en/
      hello-world.md    # English blog posts
    de/
      hello-world.md    # German blog posts (translate this)
  projects/
    en/
      example-project.md
    de/
      example-project.md
  pages/
    en/
      home.md
      about.md
      cv.md
      impressum.md
      datenschutz.md
    de/
      home.md
      about.md
      cv.md
      impressum.md
      datenschutz.md
  profiles/
    en/
      patrick.md
    de/
      patrick.md
```

#### 2.2 Update Content Config

**src/content/config.ts** - No major changes needed, but the schema validation will now work with nested paths automatically:

```typescript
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

const profiles = defineCollection({
  schema: profileSchema,
});

export const collections = {
  projects,
  blog,
  pages,
  profiles,
};
```

---

### Phase 3: Dynamic Routing Setup

#### 3.1 Create Dynamic Route Files

Create a new dynamic route structure to handle all content:

```
src/
  pages/
    [lang]/
      index.astro        # /en/ or /de/
      blog/
        [...slug].astro  # /en/blog/... or /de/blog/...
      projects/
        [...slug].astro  # /en/projects/... or /de/projects/...
      [page].astro       # /en/about, /de/about, etc.
    index.astro          # Redirects to default language
```

#### 3.2 Example: Blog Dynamic Route

**src/pages/[lang]/blog/[...slug].astro**

```astro
---
import { getCollection, render } from 'astro:content';
import BaseLayout from '../../../layouts/BaseLayout.astro';

export async function getStaticPaths() {
  const pages = await getCollection('blog');
  const paths = pages.map(page => {
    const [lang, ...slug] = page.id.split('/');
    return { 
      params: { lang, slug: slug.join('/') || undefined }, 
      props: { page, lang } 
    };
  });
  return paths;
}

const { page, lang } = Astro.props;
const { Content, headings } = await render(page);

// Format date according to language
const formattedDate = page.data.date.toLocaleString(lang);
---

<BaseLayout lang={lang} title={page.data.title} description={page.data.description}>
  <article>
    <h1>{page.data.title}</h1>
    <p>{formattedDate}</p>
    <Content />
  </article>
</BaseLayout>
```

#### 3.3 Example: Static Pages Route

**src/pages/[lang]/[page].astro**

```astro
---
import { getCollection } from 'astro:content';
import BaseLayout from '../../../layouts/BaseLayout.astro';

export async function getStaticPaths() {
  const pages = await getCollection('pages');
  return pages.map(page => {
    const [lang, ...slug] = page.id.split('/');
    return {
      params: { lang, page: slug.join('/') },
      props: { page, lang },
    };
  });
}

const { page, lang } = Astro.props;
const { Content } = await render(page);
---

<BaseLayout lang={lang} title={page.data.title}>
  <Content />
</BaseLayout>
```

---

### Phase 4: Language Switcher Component

#### 4.1 Create LanguagePicker Component

**src/components/LanguagePicker.astro**

```astro
---
import { languages } from '../i18n/ui';
import { getLangFromUrl, useTranslatedPath } from '../i18n/utils';

const lang = getLangFromUrl(Astro.url);
const translatePath = useTranslatedPath(lang);
const route = Astro.url.pathname;
---

<ul class="language-picker">
  {Object.entries(languages).map(([l, label]) => (
    <li>
      <a 
        href={translatePath('/', l)} 
        class:list={[{ active: l === lang }]}
      >
        {label}
      </a>
    </li>
  ))}
</ul>

<style>
  .language-picker {
    display: flex;
    gap: 0.5rem;
    list-style: none;
    padding: 0;
  }
  
  .language-picker a {
    padding: 0.25rem 0.5rem;
    text-decoration: none;
    border-radius: 4px;
    transition: background-color 0.2s;
  }
  
  .language-picker a.active {
    background-color: currentColor;
    color: white;
  }
</style>
```

---

### Phase 5: Layout Updates

#### 5.1 Update BaseLayout

**src/layouts/BaseLayout.astro**

```astro
---
import { getLangFromUrl, useTranslations } from '../i18n/utils';
import LanguagePicker from '../components/LanguagePicker.astro';

interface Props {
  lang?: string;
  title: string;
  description?: string;
}

const { lang: propsLang, title, description } = Astro.props;
const urlLang = getLangFromUrl(Astro.url);
const lang = propsLang || urlLang;
const t = useTranslations(lang);
---

<!DOCTYPE html>
<html lang={lang}>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{title}</title>
    {description && <meta name="description" content={description} />}
  </head>
  <body>
    <header>
      <nav>
        <a href={`/${lang}/`}>{t('nav.home')}</a>
        <a href={`/${lang}/about`}>{t('nav.about')}</a>
        <a href={`/${lang}/blog`}>{t('nav.blog')}</a>
        <a href={`/${lang}/projects`}>{t('nav.projects')}</a>
        <a href={`/${lang}/cv`}>{t('nav.cv')}</a>
      </nav>
      <LanguagePicker />
    </header>
    
    <main>
      <slot />
    </main>
    
    <footer>
      <a href={`/${lang}/impressum`}>{t('nav.impressum')}</a>
      <a href={`/${lang}/datenschutz`}>{t('nav.datenschutz')}</a>
    </footer>
  </body>
</html>
```

---

### Phase 6: Root Redirect

#### 6.1 Create Index Redirect

**src/pages/index.astro**

```astro
---
// Redirect to default language
return Astro.redirect('/en/');
---
```

Or with meta refresh (works on static hosting):
```astro
<meta http-equiv="refresh" content="0;url=/en/" />
```

---

## File Changes Summary

### New Files to Create

| File | Purpose |
|------|---------|
| `src/i18n/ui.ts` | Language config and UI translations |
| `src/i18n/utils.ts` | i18n helper functions |
| `src/components/LanguagePicker.astro` | Language switcher component |
| `src/pages/[lang]/index.astro` | Dynamic homepage |
| `src/pages/[lang]/[page].astro` | Dynamic static pages |
| `src/pages/[lang]/blog/[...slug].astro` | Dynamic blog posts |
| `src/pages/[lang]/projects/[...slug].astro` | Dynamic projects |
| `src/pages/index.astro` | Root redirect |

### Files to Modify

| File | Changes |
|------|---------|
| `src/content/config.ts` | No changes needed (works automatically) |
| `src/layouts/BaseLayout.astro` | Add lang prop and i18n support |
| `src/content/blog/*` | Move to `src/content/blog/en/` and `src/content/blog/de/` |
| `src/content/projects/*` | Move to `src/content/projects/en/` and `src/content/projects/de/` |
| `src/content/pages/*` | Move to `src/content/pages/en/` and `src/content/pages/de/` |
| `src/content/profiles/*` | Move to `src/content/profiles/en/` and `src/content/profiles/de/` |

### Files to Delete (after restructuring)

- Remove old static page files that will be replaced by dynamic routes

---

## Important Notes

### 1. Schema Updates Not Required

Your schemas in `src/schemas/` work perfectly with the language subdirectory structure. The content collection API automatically handles the nested paths - the `id` of each content entry will include the language prefix (e.g., `en/hello-world.md`).

### 2. Translation Workflow

For each piece of content:
1. Keep original in `en/` folder
2. Create translated copy in `de/` folder
3. Update the frontmatter and body text

### 3. URLs Structure

With `showDefaultLang = false`:
- `/` → redirects to `/en/`
- `/about` → shows English about page
- `/de/about` → shows German about page

With `showDefaultLang = true`:
- `/en/about` → English
- `/de/about` → German

### 4. Adding New Languages

To add a new language (e.g., French):
1. Add `'fr': 'Français'` to `languages` in `ui.ts`
2. Add `'fr': { ... }` translations to `ui` object
3. Create `src/content/*/fr/` directories
4. Add route translations to `routes` if desired

---

## Acceptance Criteria

Before proceeding with implementation, verify:

- [ ] You understand the language-per-directory approach
- [ ] You are prepared to translate (or have translations for) all content
- [ ] You accept the URL structure changes
- [ ] You understand that existing URLs will change (may need redirects)

---

## Next Steps

When you approve this plan, I will implement:

1. Create i18n configuration files (`src/i18n/`)
2. Restructure content directories (move files to language subdirectories)
3. Create dynamic route files
4. Update Layout component
5. Create LanguagePicker component
6. Set up root redirect

Ready to begin?
