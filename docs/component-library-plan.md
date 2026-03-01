# Component Library Plan

## Overview

This document outlines the planned UI component library for patrick-reuver.de. The goal is to create a cohesive, reusable component system that makes the site visually engaging while maintaining simplicity, accessibility (WCAG AAA), and performance.

**Design Philosophy:**
- **Minimal** - Clean layout, generous whitespace, single column
- **Accessible** - WCAG AAA compliant, keyboard navigable
- **Performant** - Pure CSS, no heavy frameworks
- **GDPR Compliant** - Bunny Fonts (EU-hosted), no tracking
- **Dark Mode First** - System preference detection
- **Animated** - Subtle, purposeful micro-interactions

**Decision:** We will use **pure CSS** (no Tailwind, no UI library like shadcn). This keeps the project simple, requires no additional dependencies, and works perfectly with Astro's zero-JS architecture.

---

## Design System Reference

All components must follow the design system defined in `docs/design-system.md`:

### Color Palette (WCAG AAA - 7:1 contrast)

**Light Mode:**
- Background: `#FAFAFA`
- Surface: `#FFFFFF`
- Primary Text: `#18181B` (15.4:1 contrast)
- Secondary Text: `#52525B` (7.3:1 contrast)
- Accent: `#00C2CB` (4.6:1 - meets AA, enhanced to AAA where possible)
- Border: `#E4E4E7`

**Dark Mode:**
- Background: `#0A0A0A`
- Surface: `#18181B`
- Primary Text: `#FAFAFA` (14.8:1 contrast)
- Accent: `#00E5E5` (6.2:1 contrast - AAA)

### Typography
- Headings: DM Sans (Bunny Fonts)
- Body: General Sans (Bunny Fonts)
- Code: JetBrains Mono (Bunny Fonts)
- Minimum body size: 18px (for AAA compliance)

### Spacing Scale
- `--space-xs` (4px), `--space-sm` (8px), `--space-md` (16px), `--space-lg` (24px), `--space-xl` (32px), `--space-2xl` (48px), `--space-3xl` (64px)

### Animation Timing
- `--transition-fast`: 150ms (micro-interactions)
- `--transition-normal`: 250ms (state changes)
- `--transition-slow`: 400ms (page elements)

---

## Existing Components

These components already exist and will be enhanced:

| Component | File | Status |
|-----------|------|--------|
| Section | `src/components/Section.astro` | Basic wrapper - needs enhancement |
| Footer | `src/components/Footer.astro` | Has social links from profile |
| NavHeader | `src/components/navigation/nav-header.astro` | Needs mobile menu |
| NavFooter | `src/components/navigation/nav-footer.astro` | Simple links |
| LanguagePicker | `src/components/LanguagePicker.astro` | Working |

---

## Component Library

### Core/Base Components

These are foundational components used throughout the site.

#### Button
Variants:
- **Primary** - accent color background, black text
- **Secondary** - outline style
- **Ghost** - text only, subtle hover
- **Link** - styled as text link

Props:
- `variant`: 'primary' | 'secondary' | 'ghost' | 'link'
- `size`: 'sm' | 'md' | 'lg'
- `href`: optional link destination
- `type`: 'button' | 'submit' | 'reset'
- `disabled`: boolean
- `loading`: boolean

**Design Features:**
- Subtle scale on hover (transform: scale(1.02))
- Focus ring with accent color
- Loading spinner animation
- Disabled state styling

**Accessibility:**
- aria-busy when loading
- aria-disabled when disabled
- Keyboard accessible (Enter/Space)

```astro
<Button variant="primary" size="md" href="/blog" loading={false}>Read More</Button>
```

#### Badge / Tag
Used for categories, status indicators, and filtering.

Props:
- `variant`: 'default' | 'accent' | 'outline'
- `size`: 'sm' | 'md'
- `href`: optional link
- `active`: for filterable lists (highlight when active)

**Design Features:**
- Subtle background color variants
- Smooth transition on hover/active states
- Cursor pointer when interactive

```astro
<Badge variant="accent">React</Badge>
<Tag href={`/blog?tag=${tag}`} active={currentTag === tag}>{tag}</Tag>
```

#### Card
Reusable card component for blog posts and projects.

Props:
- `href`: link destination
- `image`: optional cover image URL
- `imageAlt`: alt text for image
- `title`: card title
- `description`: optional excerpt
- `date`: optional date display
- `tags`: array of tags

**Design Features:**
- Hover effect: subtle lift (translateY) + shadow
- Optional cover image with aspect ratio (16:9)
- Title, description, meta info
- Staggered fade-in animation on page load

**Accessibility:**
- Link wraps entire card (or use semantic structure)
- Proper heading hierarchy
- Alt text for images

```astro
<Card 
  href="/blog/my-post"
  image="/images/post-cover.jpg"
  title="My Blog Post"
  description="A brief description..."
  date={new Date('2024-01-15')}
  tags={['React', 'Tutorial']}
/>
```

#### Avatar
User profile picture with fallback for missing images.

Props:
- `src`: image URL
- `alt`: alt text
- `size`: 'sm' (32px) | 'md' (48px) | 'lg' (64px) | 'xl' (96px)
- `fallback`: initials to show if no image

**Design Features:**
- Circular shape
- Placeholder with initials
- Smooth image load transition

```astro
<Avatar src="/images/patrick.jpg" alt="Patrick Reuver" size="lg" />
```

---

### Layout Components

#### Container
Max-width wrapper with optional padding variants.

Props:
- `size`: 'sm' (640px) | 'md' (720px) | 'lg' (1024px) | 'full'
- `padding`: boolean

```astro
<Container size="md" padding>
  <slot />
</Container>
```

#### Section (enhance existing)
Enhanced version of existing Section component.

Props:
- `variant`: 'default' | 'highlighted' | 'bordered'
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `background`: optional background color/image

```astro
<Section variant="highlighted" size="lg">
  <h2>Featured Content</h2>
</Section>
```

#### Grid
CSS Grid wrapper for card layouts.

Props:
- `columns`: number (1-4)
- `gap`: 'sm' | 'md' | 'lg'
- `minWidth`: minimum card width for responsive behavior

**Design Features:**
- Responsive grid (reduces columns on mobile)
- Fade-in stagger animation for children

```astro
<Grid columns={3} gap="md" minWidth="300px">
  <Card ... />
  <Card ... />
  <Card ... />
</Grid>
```

---

### Navigation Components

#### Navbar (enhance existing)
Enhanced header with:
- Logo/site title
- Main navigation links
- Active state highlighting
- Mobile hamburger menu
- Optional search

Features:
- Sticky positioning
- Backdrop blur effect
- Mobile responsive with hamburger
- Active link indicator (underline or accent color)

**Accessibility:**
- ARIA label for navigation
- Skip to main content link
- Focus trap for mobile menu
- Escape to close mobile menu

#### Footer (enhance existing)
Enhanced footer with:
- Social links (exists)
- Additional footer navigation
- Optional newsletter signup
- Copyright info
- Multi-column layout on desktop

#### Breadcrumbs
Navigation aid for detail pages.

Props:
- `items`: array of { label, href }

**Design Features:**
- Separator icons (chevron)
- Current page not linked (aria-current)

```astro
<Breadcrumbs items={[
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'My Post', href: '#' }
]} />
```

#### Pagination
For blog/project index pages.

Props:
- `currentPage`: number
- `totalPages`: number
- `baseUrl`: base URL for pagination links

**Design Features:**
- Previous/Next buttons
- Page numbers with ellipsis for large ranges
- Active page highlighted

```astro
<Pagination currentPage={2} totalPages={5} baseUrl="/blog" />
```

---

### Content Display Components

#### TableOfContents
Auto-generated from markdown headings for detail pages.

Props:
- `headings`: array of { depth, slug, text }
- `variant`: 'sidebar' | 'inline'

Features:
- Sticky sidebar on desktop
- Collapsible on mobile
- Active section highlighting on scroll (IntersectionObserver)

**Design Features:**
- Smooth scroll on click
- Active heading indicator (accent color + left border)
- Nested indentation for subheadings

```astro
<TableOfContents headings={headings} variant="sidebar" />
```

#### PostHeader
Header for blog detail pages.

Props:
- `title`: string
- `date`: Date object
- `author`: { name, avatar, bio }
- `tags`: array of strings
- `coverImage`: optional image URL
- `coverAlt`: alt text

Features:
- Large title
- Author info with avatar
- Date formatted by locale
- Tags display
- Optional cover image

**Design Features:**
- Title with subtle entrance animation
- Author avatar with ring
- Tags as clickable badges

```astro
<PostHeader 
  title="My Blog Post"
  date={new Date('2024-01-15')}
  author={author}
  tags={['React', 'Tutorial']}
  coverImage="/images/cover.jpg"
/>
```

#### ProjectHeader
Header for project detail pages.

Props:
- `title`: string
- `year`: number
- `tags`: array of strings
- `coverImage`: optional image URL
- `coverAlt`: alt text
- `links`: array of { label, href, icon }

Features:
- Project title with year
- Tags display
- Cover image/gallery
- External links (live demo, GitHub, etc.)

**Design Features:**
- Icon buttons for external links
- Hover effects on link buttons

```astro
<ProjectHeader 
  title="My Project"
  year={2024}
  tags={['React', 'TypeScript']}
  links={[
    { label: 'Live Demo', href: 'https://...', icon: 'external' },
    { label: 'GitHub', href: 'https://...', icon: 'github' }
  ]}
/>
```

#### AuthorInfo
Author bio block for posts.

Props:
- `name`: string
- `bio`: string
- `avatar`: image URL
- `socials`: array of social links
- `size`: 'sm' | 'md' | 'lg'

```astro
<AuthorInfo 
  name="Patrick Reuver"
  bio="Full-stack developer..."
  avatar="/images/patrick.jpg"
  socials={[...]}
  size="md"
/>
```

#### TagList
Display and manage tags.

Props:
- `tags`: array of strings
- `variant`: 'list' | 'cloud'
- `hrefBuilder`: function to build tag URLs (for filtering)

**Design Features:**
- Cloud variant: rounded badges with varying opacity
- List variant: inline with separators

```astro
<TagList tags={['React', 'TypeScript', 'Astro']} variant="cloud" />
```

---

### Interactive Components

#### CTA (Call-to-Action)
Promotional section to encourage user action.

Props:
- `title`: string
- `description`: string
- `buttonText`: string
- `buttonHref`: string
- `variant`: 'default' | 'accent' | 'minimal'

**Design Features:**
- Large title with entrance animation
- Subtle background gradient for accent variant
- Button with hover animation

```astro
<CTA 
  title="Let's work together"
  description="Have a project in mind? Let's discuss."
  buttonText="Get in Touch"
  buttonHref="/contact"
  variant="accent"
/>
```

#### SocialLinks
Reusable social icon list.

Props:
- `socials`: array of social objects
- `variant`: 'icon-only' | 'with-label'
- `size`: 'sm' | 'md' | 'lg'
- `alignment`: 'left' | 'center' | 'right'

**Design Features:**
- Iconify icons for consistency
- Subtle hover animation (scale + color)
- Color transition on hover

```astro
<SocialLinks socials={profile.data.socials} variant="icon-only" size="md" />
```

---

### Form Components

#### ContactForm
Fully accessible, animated contact form with client-side validation.

Props:
- `endpoint`: string - form submission endpoint
- `subjects`: array of strings - optional subject dropdown options

**Fields:**
- Name (required, text input)
- Email (required, email input with validation)
- Subject (optional, select dropdown)
- Message (required, textarea)

**Design Features:**
- Clean input styling with subtle borders
- Focus state: accent border + subtle glow
- Error state: red border + error message
- Success state: green checkmark
- Loading state: disabled inputs + spinner
- Smooth transitions between states

**Accessibility (WCAG AAA):**
- All inputs have associated `<label>` elements
- Error messages linked via `aria-describedby`
- `aria-invalid` on invalid fields
- `aria-live` regions for dynamic feedback
- Focus management on validation errors
- Keyboard-navigable (Tab through all fields)
- Skip link to main content
- Minimum 44x44px touch targets
- 4.5:1+ contrast for all text (7:1 for body)

**States:**
- Default: Clean input with subtle border (#E4E4E7)
- Focus: Accent border (#00C2CB) + box-shadow glow
- Error: Red border (#DC2626) + error message below
- Valid: Green checkmark indicator
- Loading: Disabled state + spinner animation
- Success: Confirmation message with animation

```astro
<ContactForm 
  endpoint="/api/contact"
  subjects={['General Inquiry', 'Project Request', 'Collaboration', 'Other']}
/>
```

#### CalBooking
Wrapper component for Cal.com embedded booking calendar.

Props:
- `username`: string - Cal.com username
- `eventSlug`: string - specific event type (optional)
- `mode`: 'inline' | 'popup'
- `prefill`: object - prefill form data { name, email, notes }

**Design Features:**
- Theme-aware (matches site dark/light mode)
- Custom accent color (#00C2CB)
- Loading skeleton while Cal.com loads
- Fallback link if embed fails
- Responsive container

**Accessibility:**
- iframe with `title="Calendar booking"`
- Loading indicator for screen readers (`aria-live`)
- Fallback link to Cal.com directly

```astro
<CalBooking 
  username="patrick-reuver"
  eventSlug="30min"
  mode="inline"
  prefill={{ name: "", email: "" }}
/>
```

---

## Styling Approach

### CSS Custom Properties
All components use the existing CSS variables from `base.css`:

```css
/* Colors */
--color-bg
--color-surface
--color-text
--color-text-muted
--color-accent
--color-accent-hover
--color-border
--color-error
--color-success

/* Spacing */
--space-xs, --space-sm, --space-md, --space-lg, --space-xl, --space-2xl, --space-3xl

/* Typography */
--font-heading
--font-body
--font-code

/* Transitions */
--transition-fast (150ms)
--transition-normal (250ms)
--transition-slow (400ms)
```

### Component Styling Guidelines

Each component follows these principles:

1. **Scoped styles** using Astro's `<style>` blocks
2. **Consistent spacing** using CSS variables
3. **Responsive design** using media queries
4. **Accessibility** with focus states and ARIA attributes
5. **Dark mode support** using existing `[data-theme="dark"]` selector
6. **Animations** using CSS transitions/animations (respects reduced-motion)

### Animation Guidelines

**Micro-interactions (150ms):**
- Button hover/focus
- Input focus
- Link hover

**State transitions (250ms):**
- Card hover lift
- Error/success state changes
- Loading spinners

**Page elements (400ms):**
- Section fade-in
- Staggered list items

**Reduced Motion:**
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### No Tailwind
Rationale for pure CSS:
- **No build complexity** - works out of the box with Astro
- **No JavaScript runtime** - zero client-side JS needed
- **Lower learning curve** - standard CSS is universally understood
- **Full control** - no fighting with utility class overrides
- **Smaller bundle** - no framework overhead
- **You already have a solid foundation** with CSS variables in base.css

---

## Implementation Priority

### Phase 1: Core Components (Highest Priority)
1. **Button** - used everywhere, includes loading/disabled states
2. **Badge/Tag** - essential for categorization
3. **Card** - for list pages with hover animations
4. **Container/Section** - layout foundation

### Phase 2: Navigation
5. **Enhanced Navbar** - mobile support, active states
6. **Breadcrumbs** - for detail pages
7. **Pagination** - for list pages

### Phase 3: Detail Pages
8. **PostHeader** - blog detail with animations
9. **ProjectHeader** - project detail
10. **TableOfContents** - both detail pages with scroll spy
11. **AuthorInfo** - for blog posts

### Phase 4: Forms (New!)
12. **ContactForm** - animated, accessible form
13. **CalBooking** - Cal.com wrapper

### Phase 5: Interactive & Polish
14. **SocialLinks** - reusable with hover animations
15. **CTA sections** - with entrance animations
16. **TagList** - for filtering
17. **Grid component** - for layouts with stagger animations
18. **Enhanced Footer**

---

## File Structure

```
src/
├── components/
│   ├── Button.astro
│   ├── Badge.astro
│   ├── Tag.astro
│   ├── Card.astro
│   ├── Avatar.astro
│   ├── Container.astro
│   ├── Section.astro        (enhance existing)
│   ├── Grid.astro
│   ├── Breadcrumbs.astro
│   ├── Pagination.astro
│   ├── TableOfContents.astro
│   ├── PostHeader.astro
│   ├── ProjectHeader.astro
│   ├── AuthorInfo.astro
│   ├── TagList.astro
│   ├── CTA.astro
│   ├── SocialLinks.astro
│   ├── ContactForm.astro
│   ├── CalBooking.astro
│   ├── navigation/
│   │   ├── Navbar.astro     (enhance existing nav-header)
│   │   ├── NavHeader.astro  (rename/update)
│   │   ├── NavFooter.astro  (update)
│   │   └── Breadcrumbs.astro
│   └── Footer.astro         (enhance existing)
```

---

## Accessibility Requirements (WCAG AAA)

All components must meet WCAG 2.1 AAA:

### Perceivable
- [ ] Text contrast 7:1 minimum (implemented in design system)
- [ ] Non-text contrast 4.5:1 minimum
- [ ] All images have alt text
- [ ] Content can be resized 200% without loss

### Operable
- [ ] All functionality keyboard accessible
- [ ] Focus visible on all interactive elements (2px+ ring)
- [ ] Skip to main content link
- [ ] No keyboard traps
- [ ] `prefers-reduced-motion` respected

### Understandable
- [ ] Form labels associated with inputs
- [ ] Error identification and suggestion
- [ ] Consistent navigation

### Robust
- [ ] Semantic HTML
- [ ] ARIA attributes where needed

---

## Usage Examples

### Blog Index Page
```astro
---
import Card from '../../components/Card.astro';
import TagList from '../../components/TagList.astro';
import Pagination from '../../components/Pagination.astro';
---

<TagList tags={allTags} />
<Grid columns={2} gap="md">
  {posts.map(post => (
    <Card 
      href={`/blog/${post.slug}`}
      title={post.data.title}
      description={post.data.description}
      date={post.data.date}
      tags={post.data.tags}
    />
  ))}
</Grid>
<Pagination currentPage={page} totalPages={totalPages} baseUrl="/blog" />
```

### Blog Detail Page
```astro
---
import PostHeader from '../../components/PostHeader.astro';
import TableOfContents from '../../components/TableOfContents.astro';
import AuthorInfo from '../../components/AuthorInfo.astro';
import CTA from '../../components/CTA.astro';
---

<PostHeader 
  title={post.data.title}
  date={post.data.date}
  author={author}
  tags={post.data.tags}
  coverImage={post.data.cover}
/>

<Grid columns={3} gap="xl">
  <div class="content">
    <Content />
  </div>
  <aside>
    <TableOfContents headings={headings} variant="sidebar" />
  </aside>
</Grid>

<AuthorInfo {...author} />
<CTA title="Enjoyed this post?" buttonText="Read More" buttonHref="/blog" />
```

### Contact Page
```astro
---
import ContactForm from '../../components/ContactForm.astro';
import CalBooking from '../../components/CalBooking.astro';
---

<ContactForm 
  endpoint="/api/contact"
  subjects={['General Inquiry', 'Project Request', 'Collaboration']}
/>

<CalBooking username="patrick-reuver" eventSlug="30min" mode="inline" />
```

---

## Next Steps

1. Start implementing Phase 1 components (Button, Badge, Card, Container)
2. Test components with existing content
3. Apply new components to blog/project index pages
4. Enhance detail page layouts with new components
5. Add responsive mobile navigation
6. Implement ContactForm with validation
7. Integrate CalBooking wrapper
8. Polish and refine based on visual testing

---

## Notes

- All components will be **server-rendered only** (no client-side JavaScript unless absolutely necessary)
- Components will be **accessible** by default (focus states, ARIA, semantic HTML)
- Components will support **dark mode** automatically through CSS variables
- Components will be **self-contained** with their own styles (Astro scoped styles)
- **Animations** are purposeful and subtle, respecting `prefers-reduced-motion`
- **WCAG AAA** compliance is the target (7:1 contrast for text)
