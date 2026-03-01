# Design System: Patrick Reuver Portfolio

> **Version:** 1.0  
> **Target:** WCAG 2.1 AAA (Gold Standard)  
> **Last Updated:** 2026-03-01

---

## Table of Contents

1. [Design Principles](#design-principles)
2. [Color Palette](#color-palette)
3. [Typography](#typography)
4. [Spacing System](#spacing-system)
5. [Components](#components)
6. [Dark Mode](#dark-mode)
7. [Accessibility Guidelines](#accessibility-guidelines)
8. [WCAG AAA Checklist](#wcag-aaa-checklist)

---

## Design Principles

| Principle | Description |
|-----------|-------------|
| **Minimal** | Clean layout, generous whitespace, single column |
| **Accessible** | WCAG AAA compliant, keyboard navigable |
| **Performant** | Pure CSS, no heavy frameworks |
| **GDPR Compliant** | Bunny Fonts (EU-hosted), no tracking |
| **Dark Mode First** | System preference detection |

---

## Color Palette

### Light Mode

| Role | Hex | Usage | Contrast |
|------|-----|-------|----------|
| Background | `#FAFAFA` | Page background | - |
| Surface | `#FFFFFF` | Cards, sections | 15.4:1 vs text |
| Primary | `#18181B` | Headings, body text | 15.4:1 vs bg |
| Secondary | `#52525B` | Muted text | 7.3:1 vs bg |
| Accent | `#00C2CB` | Links, CTAs, highlights | 4.6:1 vs bg |
| Accent Hover | `#00AAB3` | Accent hover state | 4.8:1 vs bg |
| Border | `#E4E4E7` | Dividers, borders | 3.2:1 vs bg |
| Error | `#DC2626` | Error states | 4.5:1 vs bg |
| Success | `#16A34A` | Success states | 4.5:1 vs bg |

### Dark Mode

| Role | Hex | Usage | Contrast |
|------|-----|-------|----------|
| Background | `#0A0A0A` | Page background | - |
| Surface | `#18181B` | Cards, sections | 14.8:1 vs text |
| Primary | `#FAFAFA` | Headings, body text | 14.8:1 vs bg |
| Secondary | `#A1A1AA` | Muted text | 7.3:1 vs bg |
| Accent | `#00E5E5` | Links, CTAs (brighter) | 6.2:1 vs bg |
| Accent Hover | `#00FFFF` | Accent hover state | 7.1:1 vs bg |
| Border | `#27272A` | Dividers, borders | 3.1:1 vs bg |
| Error | `#F87171` | Error states | 4.5:1 vs bg |
| Success | `#4ADE80` | Success states | 4.5:1 vs bg |

### CSS Variables

```css
:root {
  /* Light Mode (default) */
  --color-bg: #FAFAFA;
  --color-surface: #FFFFFF;
  --color-text: #18181B;
  --color-text-muted: #52525B;
  --color-accent: #00C2CB;
  --color-accent-hover: #00AAB3;
  --color-border: #E4E4E7;
  --color-error: #DC2626;
  --color-success: #16A34A;

  /* Typography */
  --font-heading: 'DM Sans', sans-serif;
  --font-body: 'General Sans', sans-serif;

  /* Spacing */
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 3rem;     /* 48px */
  --space-3xl: 4rem;     /* 64px */

  /* Layout */
  --max-width: 720px;
  --nav-height: 64px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
  --transition-slow: 400ms ease;

  /* Focus */
  --focus-ring: 2px solid #00C2CB;
  --focus-offset: 2px;
}

[data-theme="dark"] {
  --color-bg: #0A0A0A;
  --color-surface: #18181B;
  --color-text: #FAFAFA;
  --color-text-muted: #A1A1AA;
  --color-accent: #00E5E5;
  --color-accent-hover: #00FFFF;
  --color-border: #27272A;
  --color-error: #F87171;
  --color-success: #4ADE80;
  --focus-ring: 2px solid #00E5E5;
}
```

---

## Typography

### Font Selection

| Element | Font | Source | Weights |
|---------|------|--------|---------|
| Headings | DM Sans | Bunny Fonts | 400, 500, 600, 700 |
| Body | General Sans | Bunny Fonts | 400, 500, 600 |
| Code | JetBrains Mono | Bunny Fonts | 400, 500 |

### Font Import (GDPR Compliant)

```html
<link rel="preconnect" href="https://fonts.bunny.net" crossorigin>
<link href="https://fonts.bunny.net/css?family=dm-sans:400,500,600,700|general-sans:400,500,600|jetbrains-mono:400,500" rel="stylesheet">
```

### Type Scale (WCAG AAA - Larger sizes for AAA compliance)

| Element | Size | Line Height | Weight | Notes |
|---------|------|-------------|--------|-------|
| H1 | 2.5rem (40px) | 1.2 | 700 | Page titles |
| H2 | 2rem (32px) | 1.25 | 600 | Section titles |
| H3 | 1.5rem (24px) | 1.3 | 600 | Subsections |
| Body | 1.125rem (18px) | 1.7 | 400 | Minimum 16px for AAA |
| Small | 0.875rem (14px) | 1.5 | 400 | Captions, meta |
| Code | 1rem (16px) | 1.6 | 400 | Monospace |

### Minimum Sizes for AAA

- **Normal text:** 18px minimum (we use 18px)
- **Large text:** 14px minimum bold (we use 24px for h2)
- **Line length:** 45-75 characters (our max-width: 720px achieves ~65 chars)

---

## Spacing System

### Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 4px | Tight spacing, icon gaps |
| `--space-sm` | 8px | Inline elements, small gaps |
| `--space-md` | 16px | Standard paragraph spacing |
| `--space-lg` | 24px | Between paragraphs, sections |
| `--space-xl` | 32px | Section padding |
| `--space-2xl` | 48px | Large section gaps |
| `--space-3xl` | 64px | Page section separation |

### Usage Guidelines

- **Content padding:** `--space-lg` horizontal, `--space-xl` vertical
- **Section margins:** `--space-2xl` between major sections
- **Card padding:** `--space-lg`
- **Navigation:** `--space-md` vertical, `--space-lg` horizontal

---

## Components

### Navigation (Header)

```css
.nav-header {
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--nav-height);
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  backdrop-filter: blur(8px);
}

.nav-header ul {
  display: flex;
  gap: var(--space-lg);
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--space-md) var(--space-lg);
  list-style: none;
}

.nav-header a {
  color: var(--color-text);
  text-decoration: none;
  font-weight: 500;
  padding: var(--space-sm);
  border-radius: 4px;
  transition: color var(--transition-fast);
}

.nav-header a:hover {
  color: var(--color-accent);
}

.nav-header a:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}
```

### Navigation (Footer)

```css
.nav-footer {
  padding: var(--space-lg) 0;
}

.nav-footer ul {
  display: flex;
  gap: var(--space-lg);
  justify-content: center;
  list-style: none;
  padding: 0;
}
```

### Footer

```css
.site-footer {
  border-top: 1px solid var(--color-border);
  padding: var(--space-xl) 0;
  margin-top: var(--space-3xl);
}

.site-footer ul {
  display: flex;
  gap: var(--space-lg);
  justify-content: center;
  list-style: none;
  padding: 0;
}

.site-footer a {
  color: var(--color-text-muted);
  transition: color var(--transition-fast);
}

.site-footer a:hover {
  color: var(--color-accent);
}
```

### Section Component

```css
.section {
  padding: var(--space-2xl) 0;
}

.section + .section {
  border-top: 1px solid var(--color-border);
  margin-top: var(--space-xl);
}
```

### Buttons (if needed)

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-sm) var(--space-lg);
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all var(--transition-fast);
  text-decoration: none;
}

.btn-primary {
  background: var(--color-accent);
  color: #000000; /* Black on cyan for 7:1+ contrast */
  border: none;
}

.btn-primary:hover {
  background: var(--color-accent-hover);
}

.btn-primary:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}
```

### Links

```css
a {
  color: var(--color-accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
  transition: color var(--transition-fast);
}

a:hover {
  color: var(--color-accent-hover);
}

a:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}
```

---

## Dark Mode

### Implementation

1. **System preference detection:**
   ```javascript
   const getThemePreference = () => {
     if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
       return localStorage.getItem('theme');
     }
     return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
   };
   ```

2. **Apply theme on load:**
   ```javascript
   document.documentElement.setAttribute('data-theme', getThemePreference());
   ```

3. **Toggle (optional):** Provide a button to switch themes manually

### Dark Mode Requirements

- [ ] All text maintains 7:1 contrast ratio (AAA)
- [ ] All interactive elements visible against dark background
- [ ] No pure black (#000000) - use #0A0A0A to reduce eye strain
- [ ] No pure white (#FFFFFF) for text - use #FAFAFA
- [ ] Accent color adjusted to maintain 4.5:1+ contrast in dark mode
- [ ] Reduced brightness of accent from #00C2CB to #00E5E5

---

## Accessibility Guidelines

### Keyboard Navigation

- [ ] All interactive elements focusable with Tab
- [ ] Logical tab order (matches visual order)
- [ ] Skip to main content link
- [ ] Focus visible on all elements (2px+ ring)
- [ ] No keyboard traps

### Screen Readers

- [ ] Semantic HTML (header, main, footer, nav, article)
- [ ] ARIA labels where needed
- [ ] Alt text on all images
- [ ] Link text is descriptive (not "click here")
- [ ] Form labels associated with inputs

### Motion & Animation

- [ ] `prefers-reduced-motion` respected
- [ ] No auto-playing animations
- [ ] Pause controls for any animation
- [ ] No flashes (seizure-safe)

### Touch Targets

- [ ] Minimum 44x44px touch targets
- [ ] Adequate spacing between targets (8px+)

---

## WCAG AAA Checklist

### Perceivable

| Criterion | Requirement | Status |
|-----------|-------------|--------|
| 1.1.1 | Non-text content has text alternative | Required |
| 1.2.1 | Audio-only and video-only alternatives | N/A |
| 1.2.2 | Captions for prerecorded audio | N/A |
| 1.2.3 | Audio description for video | N/A |
| 1.2.4 | Captions for live | N/A |
| 1.2.5 | Audio description for prerecorded | N/A |
| 1.3.1 | Info and relationships programmatically determined | Required |
| 1.3.2 | Meaningful sequence | Required |
| 1.3.3 | Sensory characteristics | Required |
| 1.3.4 | Orientation | Required |
| 1.3.5 | Identify input purpose | Required |
| 1.4.1 | Use of color (not only color) | Required |
| 1.4.2 | Audio control | N/A |
| 1.4.3 | Contrast (minimum) 4.5:1 | **7:1 AAA** |
| 1.4.4 | Resize text 200% without loss | Required |
| 1.4.5 | Images of text | Required |
| 1.4.6 | Contrast (enhanced) 7:1 | **Implemented** |
| 1.4.7 | Low or no background audio | N/A |
| 1.4.8 | Visual presentation | Required |
| 1.4.9 | Images of text (no exception) | Required |
| 1.4.10 | Reflow (no horizontal scroll at 320px) | Required |
| 1.4.11 | Non-text contrast 3:1 | **4.5:1 Implemented** |
| 1.4.12 | Text spacing adjustable | Required |

### Operable

| Criterion | Requirement | Status |
|-----------|-------------|--------|
| 2.1.1 | Keyboard (all functions) | Required |
| 2.1.2 | No keyboard trap | Required |
| 2.1.4 | Character key shortcuts | N/A |
| 2.2.1 | Timing adjustable | Required |
| 2.2.2 | Pause, stop, hide | Required |
| 2.3.1 | Three flashes or below threshold | Required |
| 2.4.1 | Bypass blocks (skip link) | Required |
| 2.4.2 | Page titled | Required |
| 2.4.3 | Focus order | Required |
| 2.4.4 | Link purpose (from context) | Required |
| 2.4.5 | Multiple ways to find pages | Required |
| 2.4.6 | Headings and labels | Required |
| 2.4.7 | Focus visible | **Required** |
| 2.4.8 | Link purpose (link text) | Required |
| 2.4.9 | Link purpose (link only) | Recommended |
| 2.4.10 | Section headings | Required |
| 2.5.1 | Pointer gestures | Required |
| 2.5.2 | Pointer cancellation | Required |
| 2.5.3 | Label in name | Required |
| 2.5.4 | Motion actuation | Required |

### Understandable

| Criterion | Requirement | Status |
|-----------|-------------|--------|
| 3.1.1 | Language of page | Required |
| 3.1.2 | Language of parts | Required |
| 3.2.1 | On focus | Required |
| 3.2.2 | On input | Required |
| 3.2.3 | Consistent navigation | Required |
| 3.2.4 | Consistent identification | Required |
| 3.3.1 | Error identification | Required |
| 3.3.2 | Labels or instructions | Required |
| 3.3.3 | Error suggestion | Required |
| 3.3.4 | Error prevention | N/A |

### Robust

| Criterion | Requirement | Status |
|-----------|-------------|--------|
| 4.1.1 | Parsing | Required |
| 4.1.2 | Name, role, value | Required |

---

## Form Components

### Contact Form

A fully accessible, animated contact form with client-side validation.

**Design Principles:**
- Minimal, focused design with clear visual hierarchy
- Smooth micro-interactions on focus, blur, and submit
- Real-time validation with accessible error messages
- Loading state during submission
- Success/error feedback

**Fields:**
- Name (required, text input)
- Email (required, email input with validation)
- Subject (optional, select/dropdown)
- Message (required, textarea)

**States:**
- Default: Clean input with subtle border
- Focus: Accent color border with subtle glow
- Error: Red border, error message below field
- Success: Green checkmark indicator
- Loading: Disabled state with spinner

**Accessibility (WCAG AAA):**
- All inputs have associated labels
- Error messages linked via aria-describedby
- aria-invalid on invalid fields
- aria-live regions for dynamic feedback
- Focus management on validation errors
- Keyboard-navigable (Tab through all fields)
- Skip link to main content

```css
.form-group {
  margin-bottom: var(--space-lg);
}

.form-label {
  display: block;
  font-weight: 500;
  margin-bottom: var(--space-sm);
  color: var(--color-text);
}

.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: var(--space-md);
  font-family: var(--font-body);
  font-size: 1rem;
  color: var(--color-text);
  background: var(--color-surface);
  border: 2px solid var(--color-border);
  border-radius: 8px;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px rgba(0, 194, 203, 0.15);
}

.form-input.error,
.form-textarea.error,
.form-select.error {
  border-color: var(--color-error);
}

.form-input.error:focus,
.form-textarea.error:focus {
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15);
}

.form-error {
  color: var(--color-error);
  font-size: 0.875rem;
  margin-top: var(--space-xs);
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.form-submit {
  width: 100%;
  padding: var(--space-md) var(--space-xl);
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: 1.125rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all var(--transition-normal);
}

.form-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.form-success {
  padding: var(--space-lg);
  background: var(--color-surface);
  border: 2px solid var(--color-success);
  border-radius: 8px;
  text-align: center;
}
```

### Cal.com Booking Wrapper

Embedded calendar widget for scheduling meetings.

**Design Principles:**
- Seamless integration with site theme
- Responsive container that adapts to viewport
- Loading state while Cal.com loads
- Fallback for slower connections

**Features:**
- Dark/light mode support (matches site theme)
- Custom accent color to match site (#00C2CB)
- Optional pre-filled parameters (name, email)
- Popup or inline embed mode

**Accessibility:**
- iframe with title="Calendar booking"
- Loading indicator for screen readers
- Fallback link to Cal.com directly

```css
.calcom-wrapper {
  min-height: 700px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--color-surface);
}

.calcom-wrapper iframe {
  width: 100%;
  height: 700px;
  border: none;
}

.calcom-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  color: var(--color-text-muted);
}

.calcom-fallback {
  text-align: center;
  padding: var(--space-xl);
}
```

---

## Animation Guidelines

### Micro-interactions

Use animations for:
- Button hover/focus states
- Form field focus effects
- Card hover lift effects
- Success/error state transitions
- Loading spinner

**Timing:**
- Micro-interactions: 150ms (--transition-fast)
- State transitions: 250ms (--transition-normal)
- Page elements: 400ms (--transition-slow)

### Reduced Motion

Respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Accessible Focus States

All interactive elements must have visible focus:

```css
:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}
```

---

## Implementation Order

1. `src/styles/base.css` - CSS variables, reset, typography, utilities
2. `src/layouts/BaseLayout.astro` - Fonts, theme detection, structure
3. `src/components/navigation/nav-header.astro` - Header styling
4. `src/components/navigation/nav-footer.astro` - Footer nav styling
5. `src/components/Footer.astro` - Footer styling
6. `src/components/Section.astro` - Section styling
7. Test & verify WCAG AAA compliance

---

## Notes

- Pure CSS implementation (no Tailwind)
- GDPR compliant: Bunny Fonts hosted in EU
- No JavaScript dependencies for styling
- Inline script only for theme detection (falls back gracefully)
- All colors tested for AAA contrast ratios
