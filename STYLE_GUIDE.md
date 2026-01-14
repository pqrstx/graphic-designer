# Typography & Design Style Guide

This document outlines the standardized typography specifications and design rules used across the ENOC Portfolio to ensure visual consistency.

## 1. Typography Hierarchy

We use a combination of **Playfair Display** (for elegance and character in headings) and **Inter** (for clarity and readability in body text).

### Heading Styles
- **H1 (Hero Heading)**: 
  - Font: Playfair Display
  - Mobile: `2.25rem` (36px)
  - Desktop: `3.75rem` (60px)
  - CSS Class: `.heading-h1`
- **H2 (Section Heading)**:
  - Font: Playfair Display
  - Mobile: `1.875rem` (30px)
  - Desktop: `3rem` (48px)
  - CSS Class: `.heading-h2`
- **H3 (Sub-heading)**:
  - Font: Playfair Display
  - Mobile: `1.25rem` (20px)
  - Desktop: `1.5rem` (24px)
  - CSS Class: `.heading-h3`

### Body & UI Text
- **Body Text**:
  - Font: Inter
  - Size: `0.875rem` (14px)
  - Line Height: Relaxed
  - CSS Class: `.text-body`
- **Caps/Labels**:
  - Font: Inter
  - Size: `11px`
  - Case: Uppercase
  - Letter Spacing: `0.3em`
  - CSS Class: `.text-caps`

## 2. Logo & Navigation

### Logo
- **Font**: Playfair Display
- **Weight**: Bold
- **Size**: `1.25rem` (Mobile) / `1.5rem` (Desktop)
- **Tracking**: `0.2em`

### Navigation Links
- **Font**: Inter
- **Weight**: Bold
- **Size**: `0.875rem` (14px)
- **Tracking**: `0.2em`
- **Hover State**: Opacity `70%` with `300ms` transition.

## 3. Implementation Details

Typography is managed via CSS variables in [index.css](file:///c:/Users/HP/Desktop/graphics/graphic-designer/src/index.css) to allow for easy global adjustments:

```css
:root {
  --fs-sm: 0.875rem;
  --fs-6xl: 3.75rem;
  /* ... etc */
  
  --h1-size-desktop: var(--fs-6xl);
  --body-size: var(--fs-sm);
}
```

Standard utility classes like `.heading-h1`, `.text-body`, and `.text-caps` should be used instead of hardcoded tailwind classes whenever possible to maintain the design system integrity.
