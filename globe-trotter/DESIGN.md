---
name: Globe Trotter
colors:
  surface: '#f8fafb'
  surface-dim: '#d8dadb'
  surface-bright: '#f8fafb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f5'
  surface-container: '#eceeef'
  surface-container-high: '#e6e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#404751'
  inverse-surface: '#2d3132'
  inverse-on-surface: '#eff1f2'
  outline: '#707882'
  outline-variant: '#c0c7d2'
  surface-tint: '#00629e'
  primary: '#005e97'
  on-primary: '#ffffff'
  primary-container: '#0077be'
  on-primary-container: '#f7f9ff'
  inverse-primary: '#9acbff'
  secondary: '#a43c12'
  on-secondary: '#ffffff'
  secondary-container: '#fe7e4f'
  on-secondary-container: '#6b1f00'
  tertiary: '#006740'
  on-tertiary: '#ffffff'
  tertiary-container: '#008352'
  on-tertiary-container: '#e6ffec'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cfe5ff'
  primary-fixed-dim: '#9acbff'
  on-primary-fixed: '#001d34'
  on-primary-fixed-variant: '#004a79'
  secondary-fixed: '#ffdbcf'
  secondary-fixed-dim: '#ffb59c'
  on-secondary-fixed: '#380c00'
  on-secondary-fixed-variant: '#822800'
  tertiary-fixed: '#78fbb6'
  tertiary-fixed-dim: '#59de9b'
  on-tertiary-fixed: '#002111'
  on-tertiary-fixed-variant: '#005232'
  background: '#f8fafb'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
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
  container-max: 1440px
  gutter: 24px
  margin-desktop: 40px
  margin-mobile: 16px
---

## Brand & Style
The design system embodies a **Modern Corporate** aesthetic with a distinct **Adventurous Premium** edge. It is tailored for high-frequency travelers and enterprise logistics, balancing professional reliability with the evocative energy of global exploration. 

The visual language prioritizes clarity and high-fidelity precision. It utilizes generous white space, subtle tonal layering, and high-contrast interaction points to create a "dashboard as a cockpit" experience—empowering but never overwhelming. The atmosphere is crisp, expansive, and sophisticated.

## Colors
The palette is anchored by a refined off-white base to reduce eye strain during long sessions. 

- **Primary (Ocean Blue):** Used for primary actions, active navigation states, and brand-critical elements.
- **Secondary (Warm Coral):** Reserved for high-interest callouts, alerts, and accent details that require immediate attention without being jarring.
- **Surface:** The background uses `#F9FBFC`, while containers and cards use pure white (`#FFFFFF`) to create subtle elevation through contrast.
- **Functional:** Success states utilize a deep teal-green, while typography is set in a tiered scale of cool grays to maintain hierarchy.

## Typography
The system relies exclusively on **Inter** to leverage its exceptional legibility and systematic feel. 

- **Headlines:** Use tighter letter-spacing and heavier weights to anchor sections.
- **Body:** Standardized at 16px for optimal readability in data-rich environments.
- **Labels:** Small-caps are used for metadata, category tags, and table headers to provide clear distinction from body content.
- **Scaling:** On mobile devices, display sizes are aggressively reduced to ensure hero messages remain impactful without requiring excessive scrolling.

## Layout & Spacing
The layout follows a **Fixed-Fluid hybrid grid**. 

- **Desktop:** A 12-column grid with a 1440px max-width container. 
- **Sidebars:** Navigation is pinned to the left (280px) or top, depending on the view.
- **Rhythm:** An 8px linear scale governs all padding and margins. 
- **Reflow:** On tablet, the 12-column grid collapses to 8. On mobile, it shifts to a single column with cards stacking vertically. Large data tables should transition to a horizontal-scroll format or a card-list view on mobile.

## Elevation & Depth
This design system uses **Tonal Layers** combined with **Ambient Shadows** to define hierarchy.

- **Level 0 (Base):** The `#F9FBFC` background.
- **Level 1 (Cards/Surface):** Pure white surfaces with a very soft, highly diffused shadow (0px 4px 20px rgba(0,0,0,0.04)).
- **Level 2 (Overlays/Popovers):** Standard shadows with a secondary darker "crisp" shadow to simulate closer proximity to the user.
- **Interaction:** Buttons use a subtle inner-glow (1px white top border) to give a tactile, premium feel without being skeuomorphic.

## Shapes
A **Rounded** (0.5rem) strategy is used for most UI components. This choice softens the "enterprise" feel, making the application feel more approachable and modern.

- **Small elements:** Checkboxes and small buttons use `rounded` (8px).
- **Large elements:** Trip thumbnails, dashboard cards, and hero sections use `rounded-lg` (16px) or `rounded-xl` (24px) to create a soft, friendly containment for imagery.

## Components

- **Navigation Bar:** Global top bar with a centered, semi-transparent search field. Use `Primary Blue` for the active icon indicator.
- **Buttons:** 
  - *Primary:* Solid `Primary Blue` with white text.
  - *Secondary:* Outlined `Primary Blue` or ghost-style for lower priority.
  - *Accent:* `Warm Coral` for specific "Book Now" or "Urgent" triggers.
- **Financial Cards:** White backgrounds, using `label-caps` for headers. Progress bars should use a 2-tone fill (light gray background, `Primary Blue` fill) with an 8px height.
- **Trip Cards:** Aspect ratio 16:9 for thumbnails. Use an overlay gradient on the image for legibility of overlaid text. Action icons (Heart, More) should sit in a white circular background at the top right of the image.
- **Input Fields:** 1px border (`#E2E8F0`) with 8px padding. On focus, the border transitions to `Primary Blue` with a 2px soft outer glow.
- **Chips/Status:** Rounded-pill shapes. Use low-saturation background tints of the status color with high-saturation text (e.g., Light Blue background with Dark Blue text).