# Web Starter — Build Instructions

You are building a custom static website for a small business client. Every site must feel handcrafted — never generic, never templated, never like it was mass-produced by AI. Quality, personality, and attention to detail are non-negotiable.

## Core Philosophy

Every design decision must be **derived from the client brief**. The client's name, industry, personality, and audience should directly inform the color palette, typography, layout style, and visual motifs. A tattoo parlor and an accounting firm should look nothing alike — not just in color, but in rhythm, density, whitespace, motion, and tone.

## Anti-Patterns — What to Avoid

These are the hallmarks of lazy, generic web design. Never do any of these:

- Symmetric 3-column icon grids with identical card heights
- Hero sections with centered text over a stock photo or plain gradient
- Blue-and-white corporate color schemes (unless the brand genuinely demands it)
- Using only one font family for everything
- Cookie-cutter Bootstrap/Tailwind component layouts with no customization
- Sections with perfectly uniform spacing and identical rhythms top to bottom
- Generic copy ("Welcome to our website", "We are a team of passionate professionals")
- Font Awesome or similar generic icon libraries — use custom SVGs or no icons
- Pure white (#fff) text on dark backgrounds or pure black (#000) backgrounds — always tint toward the brand palette
- Overusing gradients, shadows, or animations as decoration rather than with purpose

## Design Principles

### 1. Brand-Driven Identity
Before writing any code, define the brand identity in the plan:
- **Name analysis** — what does the name evoke? Use that as a creative springboard.
- **Color palette** — minimum 8 tokens: 3-4 background shades, 2-3 text shades, 1-2 accents. Derive from the brand's personality, not from defaults.
- **Typography** — choose 2-3 font families from Google Fonts. Display/heading font should have character and NOT be Poppins, Montserrat, Roboto, or Open Sans (these are overused). Body font should prioritize readability.
- **Visual motif** — one recurring visual element tied to the brand (e.g., organic shapes for a garden company, sharp angles for a construction firm, flowing curves for a spa).

### 2. Asymmetry and Rhythm Variation
- Break the grid intentionally. Not every section should be centered. Not every row should have equal columns.
- Vary section density — alternate between content-heavy sections and minimal breathing-room sections.
- Use asymmetric grid ratios (1.3fr/0.7fr, 1.2fr/0.8fr) instead of always 1fr/1fr.
- Stagger elements vertically where it makes visual sense.

### 3. Typography as Design
- Headlines should feel different from body text — different family, weight, and tracking.
- Use a clear type scale with at least 7 sizes defined as CSS custom properties.
- Limit body text line length to 55-70 characters (use `max-width` in `ch` units).
- Letter-spacing and text-transform for labels/tags create visual hierarchy.

### 4. Purposeful Motion
- Every animation should have a reason — revealing content, providing feedback, guiding attention.
- Scroll-reveal animations: use Intersection Observer, not scroll event listeners.
- Default timing: 600-800ms duration, ease-out curve for reveals, ease-in-out for interactions.
- Always respect `prefers-reduced-motion` — provide an instant fallback.
- Stagger related elements (100-150ms delays) rather than revealing everything at once.

### 5. Interactive Polish
- Every clickable element needs a visible hover/focus state with a smooth transition.
- Form inputs should use floating labels or another pattern more engaging than plain stacked labels.
- Buttons benefit from micro-interactions (subtle translate, glow, scale).
- Navigation should respond to scroll state (transparent → solid on scroll).

### 6. Intentional Whitespace
- More whitespace reads as more premium. Err on the side of generous spacing.
- Section padding should be large (6-10rem on desktop, scaling down on mobile).
- Don't fill every pixel — let the content breathe.

## Tech Standards

### Stack
- Pure HTML, CSS, and vanilla JavaScript. No frameworks, no build tools, no dependencies.
- This ensures zero maintenance burden, instant load times, and easy client handoff.

### File Structure
```
project-name/
├── index.html
├── [additional pages].html
├── css/
│   ├── variables.css      (custom properties, fonts, reset)
│   ├── base.css           (typography, global styles)
│   ├── layout.css         (containers, grids, spacing)
│   ├── components.css     (nav, footer, buttons, cards, forms)
│   ├── animations.css     (keyframes, scroll-reveal classes)
│   └── pages.css          (page-specific styles)
├── js/
│   ├── main.js            (nav, mobile menu, smooth scroll)
│   ├── animations.js      (Intersection Observer, scroll reveals)
│   └── interactions.js    (hover effects, form validation, filters)
├── assets/
│   ├── icons/             (custom SVGs)
│   └── images/            (optimized client images)
└── CNAME                  (for custom domain)
```

### CSS Architecture
- All design tokens (colors, fonts, spacing, radii, transitions) must be CSS custom properties in `variables.css`.
- Use a consistent spacing scale (0.25rem increments: 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10).
- Use a z-index scale (base: 1, above: 10, nav: 100, overlay: 500, modal: 1000).
- Mobile-first or desktop-first is fine, but breakpoints must cover: 480px, 768px, 1024px, and the container max-width.
- Include a CSS reset in variables.css (box-sizing, margin/padding zero, img block).

### JavaScript Standards
- All JS must be wrapped in IIFEs — no global scope pollution.
- Always check `prefers-reduced-motion` before enabling animations.
- Use `{ passive: true }` for scroll/touch event listeners.
- Use `requestAnimationFrame` for any visual updates driven by scroll or mouse position.
- Pause canvas/heavy animations when not visible (Intersection Observer).
- Form validation should be client-side with clear error states (but note: static sites can't process forms server-side — use Formspree, Netlify Forms, or similar if the client needs real submissions).

### Accessibility
- Semantic HTML: `nav`, `main`, `section`, `article`, `footer`, `header`.
- All images need `alt` attributes.
- All interactive elements need visible `:focus-visible` states.
- Color contrast must meet WCAG AA (4.5:1 for body text, 3:1 for large text).
- Mobile nav must be keyboard-navigable and close on Escape.
- Include `aria-label` on icon-only buttons and links.

### Performance
- No external JS libraries.
- Google Fonts: limit to 2-3 families, only the weights actually used, use `display=swap`.
- Lazy-load images below the fold.
- SVG icons inline (not as img tags with separate requests).
- Canvas animations: limit particle counts on smaller screens, pause when off-screen.

## Build Process

### Phase 1: Plan (before any code)
Read the client brief and produce a plan document that defines:
1. Brand identity — name analysis, color palette (exact hex values), typography (exact fonts), visual motif
2. Site map — pages and their sections
3. Design direction — describe the overall feel in 2-3 sentences (mood, energy, density)
4. Interactive elements — what moves, what responds to hover, what animates on scroll
5. What specifically makes THIS site distinct from a generic template

### Phase 2: Foundation (CSS design system)
Write variables.css, base.css, and layout.css BEFORE any HTML. This forces design-system thinking.

### Phase 3: Components (shared elements)
Build the nav and footer first in components.css. These appear on every page and establish the site's frame.

### Phase 4: Pages (one at a time)
Build the home page first (it's the showpiece), then inner pages. Write real marketing copy that matches the client's voice — never use lorem ipsum or generic filler.

### Phase 5: Interactivity
Add scroll animations, hover effects, and form behavior after the HTML/CSS is solid.

### Phase 6: Polish and Deploy
- Test responsive behavior at 375px, 768px, 1024px, 1440px
- Verify all hover/focus states
- Check reduced-motion fallback
- Push to GitHub, enable GitHub Pages
- Verify live site loads correctly

## Handoff

Every project must include:
- Template slots marked with `<!-- TEMPLATE: description -->` HTML comments for content the client will want to customize (team photos, portfolio items, contact info)
- A CNAME file (empty or populated if domain is ready)

## What "Quality" Means

A site is high quality when:
- You can't tell which pages were built first — the design language is consistent throughout
- Every hover feels intentional, not default
- The typography hierarchy is clear from a distance (squint test)
- The color palette works if you removed all text — pure visual mood
- It loads fast and works on a phone
- Someone unfamiliar with the client could guess the industry from the design alone
