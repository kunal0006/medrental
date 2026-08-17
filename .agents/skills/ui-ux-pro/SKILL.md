---
name: ui-ux-pro
description: >-
  Comprehensive UI/UX design system & frontend craftsmanship guide for building premium,
  modern, responsive, and visually stunning interfaces. Use whenever creating, refactoring,
  or auditing user interfaces, visual design systems, color palettes, typography, responsive
  layouts, micro-animations, component architecture, accessibility (a11y), or overall user experience.
---

# UI/UX Pro Design & Frontend Craftsmanship Guide

This skill provides comprehensive guidelines, standards, and patterns for building high-end, responsive, accessible, and delight-inducing user interfaces.

---

## 1. Visual Hierarchy & Spatial System

### 8pt Grid System
Use multiples of 8px (and 4px for fine tuning) for all layout spacing, paddings, margins, and component dimensions.
- **Micro spacing**: `4px`, `8px`, `12px` (gap within components, badge padding, icon spacing)
- **Component spacing**: `16px`, `24px`, `32px` (card padding, input height offsets, button spacing)
- **Layout spacing**: `48px`, `64px`, `96px`, `128px` (section gaps, header margins)

### Spatial Scale & Tokens
```css
:root {
  --space-1: 0.25rem; /* 4px */
  --space-2: 0.5rem;  /* 8px */
  --space-3: 0.75rem; /* 12px */
  --space-4: 1rem;    /* 16px */
  --space-6: 1.5rem;  /* 24px */
  --space-8: 2rem;    /* 32px */
  --space-12: 3rem;   /* 48px */
  --space-16: 4rem;   /* 64px */
}
```

### Visual Weight & Contrast Hierarchy
1. **Primary Focus (Level 1)**: Key Headlines (`h1`), Main CTA Buttons, Hero Visuals. Uses strong contrast, larger font sizes, bold weight, high visual elevation or vibrant color accents.
2. **Secondary Focus (Level 2)**: Subheadings (`h2`, `h3`), Secondary Actions, Card Titles. Medium weight, high contrast text on background.
3. **Tertiary Content (Level 3)**: Body text, metadata, descriptions. Regular weight, muted color (`--text-secondary`).
4. **Quaternary / Background (Level 4)**: Captions, timestamps, disabled states, borders, background cards. Low contrast (`--text-tertiary`, `--border-subtle`).

---

## 2. Color Systems & Elevation

### Color Harmony Rule (60-30-10)
- **60% Dominant Canvas Color**: Background, cards, neutral surfaces (`#09090b` for dark mode, `#ffffff` or `#f8fafc` for light mode).
- **30% Secondary Structural Color**: Sidebar, cards, navigation background, borders, text (`#18181b`, `#27272a`).
- **10% Accent/Action Color**: Brand color, CTA buttons, active state indicators, focus rings (`#3b82f6`, `#6366f1`, `#8b5cf6`).

### Surface Elevation & Glassmorphism
```css
/* Glassmorphism & Surface Elevation Tokens */
:root {
  --bg-surface-1: rgba(255, 255, 255, 0.7);
  --bg-surface-glass: rgba(255, 255, 255, 0.4);
  --glass-border: rgba(255, 255, 255, 0.18);
  --glass-blur: blur(16px) saturate(180%);
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-glow: 0 0 25px -5px rgba(99, 102, 241, 0.4);
}

.dark {
  --bg-surface-1: #18181b;
  --bg-surface-glass: rgba(24, 24, 27, 0.65);
  --glass-border: rgba(255, 255, 255, 0.08);
  --shadow-md: 0 4px 20px rgba(0, 0, 0, 0.5);
}
```

### Color Contrast & Dark Mode Best Practices
- **Never use pure black (`#000000`)** for dark mode canvas. Use rich dark slate, zinc, or navy (`#09090b`, `#0f172a`).
- Ensure contrast ratio meets **WCAG AA** standard (minimum 4.5:1 for body text, 3:1 for large text and interactive UI elements).
- Use alpha overlays (e.g. `rgba(255, 255, 255, 0.05)`) on card surfaces to create depth without disrupting color context.

---

## 3. Modern Typography

### Fluid Typography Scale (`clamp()`)
Implement fluid sizing so typography naturally scales smoothly between mobile and desktop viewports without abrupt breakpoint jumps.

```css
:root {
  --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-display: 'Plus Jakarta Sans', var(--font-sans);

  /* Fluid Type Scale */
  --text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);   /* 12px - 14px */
  --text-sm: clamp(0.875rem, 0.83rem + 0.25vw, 1rem);     /* 14px - 16px */
  --text-base: clamp(1rem, 0.95rem + 0.35vw, 1.125rem);   /* 16px - 18px */
  --text-lg: clamp(1.125rem, 1.05rem + 0.4vw, 1.25rem);  /* 18px - 20px */
  --text-xl: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem);    /* 20px - 24px */
  --text-2xl: clamp(1.5rem, 1.3rem + 1vw, 2rem);        /* 24px - 32px */
  --text-3xl: clamp(2rem, 1.6rem + 2vw, 3rem);          /* 32px - 48px */
  --text-4xl: clamp(2.5rem, 1.8rem + 3.5vw, 4.25rem);   /* 40px - 68px */
}
```

### Typographic Line Height & Letter Spacing Rules
- **Headings (`h1`, `h2`)**: Tight line height (`1.1` to `1.2`), slightly negative letter spacing (`-0.02em` to `-0.03em`).
- **Body Text**: Relaxed line height (`1.5` to `1.65`), neutral letter spacing (`0` to `0.01em`), max measure (line length) of 60–75 characters per line for optical readability.
- **ALL-CAPS / Badges**: Wide letter-spacing (`0.05em` to `0.1em`), font size `xs` or `sm`, medium or semibold weight.

---

## 4. Layout & Responsive Architecture

### Mobile-First & Container Queries
- Always design and build mobile layouts first, then progressive enhancements for tablet and desktop.
- Use `@container` queries for components that need to adapt based on their parent container width rather than the screen viewport.

```css
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card-body {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: var(--space-4);
  }
}
```

### Standard Breakpoints
- `sm`: `640px` (large phones)
- `md`: `768px` (tablets)
- `lg`: `1024px` (laptops/desktops)
- `xl`: `1280px` (large displays)
- `2xl`: `1536px` (ultra-wide screens)

---

## 5. Micro-Interactions, Motion & Feedback

### Motion Principles
1. **Purposeful**: Motion should communicate spatial relationships, hierarchy, and state changes (e.g. expanding cards, modal pop-ins).
2. **Snappy & Natural**: Fast enter durations (150ms–250ms), smooth easing curves (`cubic-bezier(0.16, 1, 0.3, 1)` for enter, `cubic-bezier(0.7, 0, 0.84, 0)` for exit).
3. **Respect Reduced Motion**: Always support `@media (prefers-reduced-motion: reduce)`.

```css
:root {
  --ease-out-spring: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --transition-fast: 150ms var(--ease-out-spring);
  --transition-normal: 250ms var(--ease-out-spring);
}

.interactive-card {
  transition: transform var(--transition-normal), box-shadow var(--transition-normal);
}

.interactive-card:hover {
  transform: translateY(-3px) scale(1.01);
  box-shadow: var(--shadow-lg), var(--shadow-glow);
}

@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 6. Complete Component State Design

Every interactive component MUST explicitly handle all 7 essential UI states:

1. **Default State**: Clean, inviting, clear primary affordance.
2. **Hover State**: Subtle brightness gain, slight elevation scale, or border color shift.
3. **Active / Pressed State**: Inset shadow or slight scale down (`scale(0.98)`).
4. **Focused State**: Visible, high-contrast outline (`:focus-visible`) for keyboard navigation.
5. **Disabled State**: Opacity `0.5`, `cursor: not-allowed`, no hover effects.
6. **Loading State**: Skeleton shimmer screen or embedded animated spinner with clear aria attributes (`aria-busy="true"`).
7. **Error / Empty State**: Helpful error feedback, clear recovery action, friendly illustration or message.

---

## 7. Accessibility (a11y) & UX Laws

### UX Laws Cheat Sheet
- **Fitts's Law**: Make primary touch targets large (minimum `44x44px`) and place actions within easy reach on mobile.
- **Hick's Law**: Minimize cognitive load by grouping choices and using progressive disclosure for complex workflows.
- **Jakob's Law**: Follow standard web and platform conventions for UI elements (e.g. search bars top right/center, logo links home).

### Accessibility Essentials
- Use HTML5 semantic elements (`<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`, `<article>`).
- Always provide descriptive `aria-label` or `aria-labelledby` for icon-only buttons.
- Ensure focus indicators are never removed (`outline: none`) without supplying a custom `:focus-visible` outline.

---

## 8. Quality Assurance & UI Polish Checklist

Before declaring a component or screen complete, perform this checklist audit:

- [ ] **Contrast Check**: Text passes WCAG AA contrast ratio standards.
- [ ] **Mobile Responsiveness**: Verified on 360px, 768px, and 1440px viewports without horizontal scroll leaks.
- [ ] **Keyboard Navigation**: Interactive elements can be navigated completely using `Tab` and triggered with `Enter`/`Space`.
- [ ] **States Coverage**: Default, hover, active, focus, disabled, loading, empty, and error states are all styled.
- [ ] **Typography Alignment**: Font sizes follow a consistent scale with proper line-heights and measure limits.
- [ ] **Touch Targets**: All clickable icons and buttons have at least 44x44px interactive touch area.
- [ ] **Dark Mode Support**: Component renders cleanly in light and dark mode with consistent theme tokens.
