---
name: Portfólio Pedro Paulo Lopes Alves
description: Portfólio de dados, automação e IA em Gruvbox, no padrão da categoria, com rigor de Linear e Vercel.
colors:
  ground: "#1d2021"
  surface: "#282828"
  surface-raised: "#32302f"
  hairline: "#3c3836"
  hairline-strong: "#504945"
  ink: "#ebdbb2"
  ink-muted: "#a89984"
  signal-orange: "#fe8019"
  verified-aqua: "#8ec07c"
  focus-yellow: "#fabd2f"
  light-ground: "#fbf1c7"
  light-surface: "#f9f5d7"
  light-ink: "#3c3836"
  light-ink-muted: "#665c54"
  light-signal-orange: "#af3a03"
  light-verified-aqua: "#2f6a46"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 4vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
  section: "clamp(4rem, 9vw, 7.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ground}"
    rounded: "{rounded.md}"
    padding: "10px 19px"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 19px"
    height: "44px"
  project-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.sm}"
    typography: "{typography.label}"
  chip:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
---

# Design System: Portfólio Pedro Paulo Lopes Alves

## Overview

**Creative North Star: "The Straight Dev Portfolio"** (inferred from the owner's choice; not confirmed with them)

The owner chose the category standard on purpose: a dark developer portfolio, played straight, in the Gruvbox palette, with Linear and Vercel as the craft bar. The page is one calm column of work. Content leads, the interface recedes, and the only expressive material is the project covers themselves.

Density is moderate: generous section padding, hairline rules instead of boxes where possible, cards only for projects and the two formation panels. Motion is light and CSS-first, with no library: the hero title rises word by word from a mask, project cards reveal on scroll and tilt up to 5deg toward a fine pointer with a faint orange spotlight, the experience timeline fills as you scroll, a 2px progress bar runs along the top, the header hides on scroll down, and primary buttons roll their label on hover. All of it is off under `prefers-reduced-motion`.

**Key Characteristics:**
- Gruvbox dark hard by default; Gruvbox light as the alternate theme, same token names.
- One action color (orange). Aqua marks "current" and proof. Yellow is only focus and text selection.
- Geist at 600 with tight tracking for headings; Geist Mono only for tags, dates and proof lines.
- Hairline borders and soft real shadows; no gradients, glass or decoration.

## Colors

Warm, low-chroma Gruvbox neutrals with a single saturated orange.

### Primary
- **Signal Orange** (#fe8019 dark, #af3a03 light): primary actions only (Baixar CV, GitHub, active media switch). Contrast with its ink is 6.5:1 dark, 5.4:1 light.

### Secondary
- **Verified Aqua** (#8ec07c dark, #2f6a46 light): "Atual" badge and project proof lines.
- **Focus Yellow** (#fabd2f dark, #b57614 light): focus ring and `::selection`.

### Neutral
- **Ground** (#1d2021 / light #fbf1c7): page background.
- **Surface** (#282828 / light #f9f5d7): alternate section bands, cards, panels. **Surface Raised** (#32302f / #f2e5bc) for hover tint.
- **Ink** (#ebdbb2 / #3c3836) and **Ink Muted** (#a89984 / #665c54): text; muted is 5.3:1 or better on every surface.
- **Hairline** (#3c3836 / #d5c4a1) and **Hairline Strong** (#504945 / #bdae93): dividers and control borders.

### Named Rules
**The One Action Rule.** Orange is used only for the thing to click. Never for decoration or status.

## Typography

**Display and Body Font:** Geist (self-hosted variable, with system-ui fallback)
**Label/Mono Font:** Geist Mono (self-hosted variable)

**Character:** Vercel's own face, chosen because the brief is the category standard. Neutral, precise, tightly tracked in headings.

### Hierarchy
- **Display** (600, clamp 2.5 to 4.5rem, 1.04, -0.04em): hero h1 only, `max-width: 14ch`.
- **Headline** (600, clamp 1.9 to 2.75rem, -0.03em): section titles.
- **Title** (600, 1.25rem): project and role titles.
- **Body** (400, 1rem, 1.65): copy; measure capped near 62 to 68ch.
- **Label** (400, 0.75rem Geist Mono): tags, dates, proof lines.

### Named Rules
**The Mono Is Data Rule.** Mono appears only for tags, dates and measurements. Never as a "technical" costume on prose or headings.

## Layout

Single column inside a 1160px container with 1.25rem gutters. Section rhythm `clamp(4rem, 9vw, 7.5rem)`. Alternate sections sit on `surface` with hairline top and bottom. Breakpoints: 700px (two-column grids, timeline with an 11rem date column), 860px (header nav inline instead of the mobile panel), 960px (hero 1.2fr/.8fr, feature project in two columns, three-column project grid).

## Elevation & Depth

Hybrid: tonal layering plus soft real shadows on cards.

- **Card rest** (`0 1px 2px rgba(0,0,0,.35), 0 12px 28px -16px rgba(0,0,0,.7)`): project cards and the portrait.
- **Card hover** (`0 2px 4px rgba(0,0,0,.4), 0 22px 40px -18px rgba(0,0,0,.8)`) with `translateY(-3px)`.

### Named Rules
**The No Halo Rule.** No zero-offset glow, no hard offset shadow.

## Shapes

12px radius for cards and panels, 8px for buttons and header controls, 6px for tags and chips. 1px borders everywhere; no side-stripe borders.

## Components

### Buttons
- **Shape:** 8px radius, min height 44px (38px small).
- **Primary:** Signal Orange fill, Ground text, weight 600. Hover mixes 12% of ink into the orange.
- **Ghost:** transparent, 1px Hairline Strong border; hover fills Surface Raised.
- **Focus:** 2px Focus Yellow outline, 3px offset, no radius override.

### Project cards
Surface fill, 1px Hairline border, 12px radius, cover on top (16:10, or 16:9 for web projects), body with title, description, proof line (mono, aqua), tags and actions. The B3 card is the featured two-column variant with a cover switch (Arquitetura / Ver dashboard) below the image.

### Tags and chips
Tags: transparent, mono 12px, muted ink, 1px Hairline Strong. Chips (stack): Ground fill, Geist 14px, Ink.

### Navigation
Sticky header on Ground at 94% opacity, hairline appears after scrolling. Links muted, current section in Ink (`aria-current="location"`). Under 860px the nav is a dropdown panel and focus moves to its first link.

### Timeline and stack rows
Hairline-ruled rows, date or label column on the left, content on the right. No cards.

## Do's and Don'ts

### Do:
- **Do** keep orange for actions and aqua for "current" and proof.
- **Do** keep both themes on the same token names and check 4.5:1 for text.
- **Do** put the numbers a reviewer can verify (tests, rows, models) in the project proof line.
- **Do** respect `prefers-reduced-motion`; content is visible without JavaScript.
- **Do** keep motion cheap: transform and opacity only, one rAF-throttled scroll handler, no animation library, no WebGL.

### Don't:
- **Don't** add gradient text, glass, glow, hard offset shadows, kickers above headings, or section numbers.
- **Don't** add decorative hero art; the photo and the facts panel are the hero.
- **Don't** use monospace for body copy or headings.
- **Don't** put client data or client names on the page; employers only as already public on LinkedIn.
