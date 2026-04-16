# Design Brief: Apple Maitreya Hospital

## Purpose & Tone
Premium dark botanical luxury medical sanctuary. Refined, organic, trustworthy. High-end spa aesthetic meets clinical precision. Every visual choice reinforces healing, care, and aspirational healthcare.

## Color Palette

| Token | OKLCH | Purpose |
|-------|-------|---------|
| Background | `0.09 0 0` | Near-black with grain texture, calming depth |
| Foreground | `0.92 0 0` | Soft off-white for text, maximum readability |
| Primary (Teal) | `0.55 0.22 180` | Healing, growth, trust; buttons, accents, focus states |
| Secondary (Gold) | `0.70 0.12 60` | Warm organic accent; premium highlights, testimonials |
| Card | `0.15 0 0` | Glassmorphic base with 10% opacity, depth |
| Border | `0.22 0 0` | Subtle visual separation |
| Muted | `0.20 0 0` | Secondary backgrounds, disabled states |

## Typography

| Element | Font | Size | Weight | Use |
|---------|------|------|--------|-----|
| Display Heading (h1) | Playfair Display | 36-48px | 700 | Page titles, hero, emotional impact |
| Large Heading (h2) | Playfair Display | 28-32px | 600 | Section titles, premium feel |
| Section Heading (h3) | Playfair Display | 24px | 600 | Subsections, card titles |
| Body | Source Sans 3 | 16px | 400 | Main content, descriptions, readability |
| Body Small | Source Sans 3 | 14px | 400 | Secondary text, metadata |
| Mono | JetBrains Mono | 12-14px | 400 | Code, technical info, timestamps |

## Elevation & Depth

| Depth | Shadow | Use |
|-------|--------|-----|
| Glass | `0 8px 32px rgba(13,15,14,0.1), inset 0 1px 1px rgba(255,255,255,0.1)` | Glassmorphic cards, modals |
| Elevated | `0 20px 60px rgba(13,15,14,0.3)` | Floating cards, 3D depth |
| Glow (Teal) | `0 0 20px rgba(45,212,191,0.25)` | CTA buttons, accents, focus |
| None | Flat | Backgrounds, text, minimal visual noise |

## Structural Zones

| Zone | Background | Border | Purpose |
|------|-----------|--------|---------|
| Header | `card/20` glassmorphic | `white/10` | Navigation, anchoring, subtle elevation |
| Hero Section | Dark gradient (background → primary/20) | None | Hero image, headline, CTA; full-width parallax |
| Content Section | `background` | None | Main content; alternates muted/background every other section |
| Feature Cards | `card/10` glassmorphic | `white/10` | Statistics, benefits, testimonials; float animation on hover |
| CTA Zone | `card/15` glassmorphic | `primary/30` | Booking, consultation; teal glow, floating effect |
| Footer | `card/5` glassmorphic | `white/5` | Links, social, contact; low visual weight |

## Spacing & Rhythm

- **Container max-width**: 1400px
- **Section padding**: 80px vertical, 20px horizontal (mobile), 48px horizontal (desktop)
- **Card padding**: 24px internal spacing
- **Gap (cards)**: 20px (mobile), 32px (desktop)
- **Border-radius**: 16px (cards), 24px (buttons), 8px (inputs)

## Component Patterns

**CTA Buttons**: Teal primary, 16px padding, 24px border-radius, glow shadow on hover, 500ms transition
**Card Hover**: Float up 8px, increase glow intensity, premium ease-out cubic
**Glass Effect**: `bg-card/10 backdrop-blur-xl border white/10`
**Accent Text**: Teal for emphasis, gold for premium highlights
**Disabled State**: `muted-foreground` at 50% opacity, no glow

## Motion & Animation

| Animation | Duration | Easing | Use |
|-----------|----------|--------|-----|
| Smooth Transition | 300ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Default interactive elements |
| Premium Spring | 500ms | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Floating cards, delightful reveal |
| Float Loop | 3s | `ease-in-out infinite` | Passive floating cards in hero |
| Glow Pulse | 2s | `ease-in-out infinite` | CTA button glow, accent highlights |
| Fade In | 500ms | `ease-out` | Page load, fade reveals |
| Slide Up | 600ms | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Content reveal from scroll |

## Signature Details

1. **Grain Texture Overlay**: Subtle SVG noise at 3% opacity on background zones for tactile premium feel
2. **Glassmorphism**: 10% white backdrop, 12px blur radius, inset white border (1px at 10% opacity) for depth
3. **Parallax Hero**: Background image at 50% scroll rate, creates depth and motion on landing
4. **Floating CTA**: Continuous float animation + hover glow pulse, commands attention without aggression
5. **3D Card Transforms**: On hover, cards translate up and increase glow — reward interaction
6. **Teal Accent Restraint**: Used sparingly — buttons, focus states, key highlights only; prevents visual fatigue

## Constraints

- No neon or oversaturated colors; maintain warmth and trust
- Glass effects only on cards and headers; backgrounds remain flat or subtly textured
- Animations max 1000ms to feel premium, not sluggish
- Typography hierarchy drives content priority, not color
- Golden accent reserved for testimonials and premium features
- All text meets WCAG AA+ contrast on background and card
