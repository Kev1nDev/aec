---
name: AEC Precision Engineering
colors:
  surface: '#08132a'
  surface-dim: '#08132a'
  surface-bright: '#2f3952'
  surface-container-lowest: '#030d25'
  surface-container-low: '#101b33'
  surface-container: '#151f37'
  surface-container-high: '#1f2942'
  surface-container-highest: '#2a344d'
  on-surface: '#d9e2ff'
  on-surface-variant: '#c6c6cf'
  inverse-surface: '#d9e2ff'
  inverse-on-surface: '#263049'
  outline: '#909099'
  outline-variant: '#45464e'
  surface-tint: '#bac5f0'
  primary: '#bac5f0'
  on-primary: '#242f52'
  primary-container: '#0f1b3d'
  on-primary-container: '#7984ab'
  inverse-primary: '#525d83'
  secondary: '#59de9b'
  on-secondary: '#003921'
  secondary-container: '#00a669'
  on-secondary-container: '#00311c'
  tertiary: '#c6c6c7'
  on-tertiary: '#2f3131'
  tertiary-container: '#1b1d1d'
  on-tertiary-container: '#848585'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#bac5f0'
  on-primary-fixed: '#0d1a3c'
  on-primary-fixed-variant: '#3a4569'
  secondary-fixed: '#78fbb6'
  secondary-fixed-dim: '#59de9b'
  on-secondary-fixed: '#002111'
  on-secondary-fixed-variant: '#005232'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#08132a'
  on-background: '#d9e2ff'
  surface-variant: '#2a344d'
typography:
  display-lg:
    fontFamily: Barlow Condensed
    fontSize: 84px
    fontWeight: '700'
    lineHeight: 90px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Barlow Condensed
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 52px
    letterSpacing: 0.01em
  headline-lg-mobile:
    fontFamily: Barlow Condensed
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: 0.01em
  headline-md:
    fontFamily: Barlow Condensed
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 38px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style
The brand personality is authoritative, high-performance, and technically sophisticated. It bridges the gap between raw industrial power and refined digital precision. The design system leverages a **High-Contrast / Bold** style influenced by premium consumer lifestyle marketing (beverages/coffee), utilizing dynamic angles and overlapping elements to create a sense of forward momentum.

The UI should evoke a sense of "Engineered Excellence." It is aimed at procurement officers and lead engineers who value both technical specs and the prestige of a market leader. Expect large-scale product imagery with metallic textures, deep shadows, and vibrant green accents that act as "digital pulses" across the dark, heavy background.

## Colors
The palette is dominated by **Midnight Indigo (#0f1b3d)**, providing a deep, expansive canvas that feels more premium and structured than pure black. **Vibrant Green (#00a86b)** serves as the high-energy signal color, reserved for primary calls to action, status indicators, and precision highlights.

**Clean White (#ffffff)** is used sparingly for high-contrast typography and surface-bright elements to ensure immediate legibility. A mid-tone neutral is utilized for subtle borders and secondary containers to maintain depth without breaking the dark-mode immersion.

## Typography
Typography is built on the contrast between industrial efficiency and modern clarity. **Barlow Condensed** is used for all headlines; its narrow, rhythmic structure mimics technical schematics and architectural blueprints. Large display headings should use heavy weights and tight tracking for maximum impact.

**Hanken Grotesk** provides a clean, highly legible secondary face for body copy, ensuring technical specifications remain readable. **JetBrains Mono** is introduced for labels, data points, and "serial number" style accents to lean into the engineering aesthetic.

## Layout & Spacing
This design system utilizes a **Fluid Grid** with a 12-column structure for desktop. To achieve the "dynamic beverage landing page" feel, the layout avoids rigid vertical stacks. Elements should frequently break the grid—using negative margins to overlap images across section boundaries or tilting background shapes by 3–5 degrees.

Spacing is aggressive. Large "breathable" gaps (120px+) between sections create a sense of scale, while internal component spacing remains tight and "engineered." On mobile, the grid collapses to 4 columns, but the overlapping visual language is maintained through z-index stacking of product shots over background typography.

## Elevation & Depth
Depth is created through **Tonal Layers** and **Dynamic Shadows**. Instead of traditional drop shadows, we use "Glow Elevation" for active elements:
- **Level 1 (Base):** Midnight Indigo background.
- **Level 2 (Containers):** Slightly lighter navy (#1a2647) with a 1px solid border.
- **Level 3 (Pop-outs):** High-contrast elements that use "Object Shadows"—long, soft, directional shadows that suggest a physical product lit by an industrial spotlight.

Overlapping text and images should use "Parallax Depth," where background text (Barlow Condensed, low opacity) sits behind high-resolution product photography to create a 3D environment.

## Shapes
The shape language is "Solid-State." We use **Rounded (0.5rem)** corners to ensure the UI feels modern and accessible, preventing it from looking like a legacy Windows XP terminal. 

However, buttons and primary cards maintain a sense of structural integrity. "Rounded-XL" is reserved strictly for decorative elements or pill-shaped badges (labels). Any dynamic "slashes" or background angles should be sharp 45 or 15-degree cuts to contrast with the soft-radius components.

## Components
- **Buttons:** Primary buttons are solid Vibrant Green with JetBrains Mono caps text. Secondary buttons use a "Ghost" style with a 2px white border and no fill.
- **Input Fields:** Dark navy backgrounds with a 1px border that glows green on focus. Labels sit outside the field in Mono font.
- **Cards:** Use a "Technical Spec" style. A small accent corner (top-right) in green, with subtle data readouts in the footer.
- **Product Sliders:** Large-scale imagery that overflows the container. Navigation arrows are large, circular, and high-contrast white.
- **Chips/Badges:** Small, pill-shaped elements with low-opacity green backgrounds and solid green text, used for status or categories.
- **Data Visualization:** Line charts should use a "Neon Trace" look—Vibrant Green lines with a subtle outer glow (bloom effect).