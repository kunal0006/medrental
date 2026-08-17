---
name: ui-ux
description: >-
  UI/UX design & frontend guidance skill for creating modern, aesthetic, responsive,
  and accessible web and mobile interfaces. Use when designing components, layout systems,
  color palettes, typography, micro-interactions, dark mode, or performing UI audits.
---

# UI/UX Design & Craftsmanship Skill

This skill provides comprehensive instructions for designing and implementing modern, accessible, responsive, and visually stunning user interfaces.

---

## Quick Reference & Directives

For the full detailed specification, design tokens, and CSS architecture patterns, see [UI/UX Pro Skill](../ui-ux-pro/SKILL.md).

### Core UI/UX Directives

1. **Spatial Layout & Grid**:
   - Use an **8pt grid system** for spacing, paddings, margins, and gaps (`4px`, `8px`, `16px`, `24px`, `32px`, `48px`, `64px`).
   - Group related elements closely and maintain consistent visual rhythm across components.

2. **Color Palette & Visual Elevation**:
   - Apply the **60-30-10 rule** (60% background/canvas, 30% structural surfaces/cards/borders, 10% vibrant accent/action colors).
   - Use elevated card surfaces, subtle borders, soft drop shadows, and glassmorphism backdrop filters (`backdrop-filter: blur(16px)`).
   - In dark mode, avoid pure black (`#000000`) in favor of rich dark slate or zinc (`#09090b`).

3. **Typography**:
   - Use fluid typography with `clamp()` for responsive text scaling.
   - Maintain tight line-height (`1.1`-`1.2`) and letter-spacing (`-0.02em`) for display headings.
   - Keep body measure within 60–75 characters per line with `1.5`-`1.6` line-height for optimal readability.

4. **Component States**:
   - Ensure every interactive element explicitly handles **all 7 component states**: Default, Hover, Active/Pressed, Focus-Visible, Disabled, Loading (skeleton/spinners), and Error/Empty.

5. **Responsiveness & Mobile-First**:
   - Design mobile layouts first, enhancing progressively for tablet and desktop breakpoints.
   - Use container queries (`@container`) for modular, context-aware component layouts.

6. **Micro-Interactions & Motion**:
   - Add subtle hover scales (`transform: scale(1.02)`), elevation lifts (`translateY(-2px)`), and snappy spring transitions (`cubic-bezier(0.16, 1, 0.3, 1)`).
   - Always honor `@media (prefers-reduced-motion: reduce)`.

7. **Accessibility (a11y)**:
   - Ensure WCAG AA color contrast (minimum 4.5:1 ratio for text).
   - Touch targets must be at least **44x44px**.
   - Include semantic HTML5 tags and descriptive `aria-label`s for interactive components.
