---
name: MUM Kämpfelbach
description: Flat, forest-green civic site for the local list Mensch & Umwelt; italic condensed headlines over plain readable text.
colors:
  forest: "#0b4f33"
  forest-deep: "#073823"
  clover: "#26752f"
  mint-tint: "#eef5ee"
  ink-green: "#13231a"
  moss-grey: "#4a5d51"
  hairline-green: "#d5e0d6"
  paper: "#ffffff"
  selection-mint: "#cfe7d1"
  footer-text: "#e3efe5"
  footer-muted: "#b9d2bf"
typography:
  display:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.25rem, 4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.08
  title:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.12
  body:
    fontFamily: "'Source Sans 3', system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'Source Sans 3', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  sm: "4px"
  pill: "999px"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "2rem"
  lg: "3rem"
  xl: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.75rem"
  button-primary-hover:
    backgroundColor: "{colors.forest-deep}"
    textColor: "{colors.paper}"
  button-on-dark:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.forest}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.75rem"
  button-on-dark-hover:
    backgroundColor: "{colors.mint-tint}"
    textColor: "{colors.forest-deep}"
  brand-mark:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.paper}"
    typography: "{typography.display}"
    width: "5rem"
  post-card-plain:
    backgroundColor: "{colors.mint-tint}"
    textColor: "{colors.ink-green}"
    rounded: "{rounded.sm}"
    padding: "1.75rem 1.5rem"
---

# Design System: MUM Kämpfelbach

## Overview

**Creative North Star: "The Green Council Ledger"**

A local council list publishing its work in public. The site reads like a well-kept ledger: one deep forest green, white paper, mint for quiet grouping, and condensed italic headlines that give a plain document a voice. Nothing decorates; the content (motions, speeches, candidates) is the surface.

Density is calm and generous: wide section padding, a 68ch reading measure, one accent. Depth is absent; structure comes from full-bleed color bands (green hero, mint article head, mint join band, green footer) and hairlines. The mood is trustworthy, local, and fresh rather than activist or corporate.

**Key Characteristics:**
- One saturated green carries identity; everything else is white, mint, or green-tinted ink.
- Italic condensed display headlines over upright humanist body text.
- Flat: no shadows, no gradients, no cards-with-borders.
- Pill buttons are the only rounded-full element; images and cards use a small 4px radius.
- Full-bleed bands alternate with a centered 1120px column.

## Colors

A restrained green monochrome: one deep primary, one brighter green for interaction accents, and green-tinted neutrals so no pure grey appears.

### Primary
- **Forest Green** (#0b4f33): headings, links, primary buttons, brand block, hero and footer bands. Deep hover state is **Deep Forest** (#073823).
- **Clover Green** (#26752f): the interaction accent only: focus ring, link hover, list markers, blockquote rule, active-nav underline.

### Neutral
- **Mint Tint** (#eef5ee): article head, join band, text-only post cards, on-dark button hover.
- **Ink Green** (#13231a): body text and nav links.
- **Moss Grey** (#4a5d51): dates, blockquotes, secondary text.
- **Hairline Green** (#d5e0d6): header border, table rules, `hr`.
- **Paper** (#ffffff): page and header background, text on green.
- **Selection Mint** (#cfe7d1): text selection; also footer link hover.
- **Footer Text** (#e3efe5) and **Footer Muted** (#b9d2bf): body and small text on forest green. Hero lead text reuses Footer Text.

### Named Rules
**The One Green Rule.** Green is the only hue. Do not add a second accent color; hierarchy comes from value (forest, clover, mint, white) and size.

**The Tinted Neutral Rule.** Neutrals carry a green cast. No #000, no neutral grey.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif), always italic, bold or extra-bold
**Body Font:** Source Sans 3 (with system-ui, sans-serif)

**Character:** A narrow, leaning headline voice (noticeboard poster) over a friendly, highly legible text face. Fonts are self-hosted from `public/fonts`.

### Hierarchy
- **Display / h1** (800, clamp 2.75-4.75rem, 1.08): page and article titles; hero scales to clamp 3.25-7rem, capped at 12ch.
- **Headline / h2** (700, clamp 2.25-3.25rem, 1.08): section titles.
- **Title / h3, h4** (700, h3 clamp 1.9-2.5rem, h4 1.6rem; post-card titles 1.75rem, 1.12): sub-sections and card titles.
- **Body** (400, 1.125rem, 1.65; 1.0625rem under 720px): all running text, max 68ch via `--measure`.
- **Label** (700, 1rem, 1.2): buttons; nav links are 600.
- **Meta** (400, 0.95-1rem, tabular numerals, Moss Grey): dates.

### Named Rules
**The Italic Headline Rule.** Every heading is italic Barlow Condensed in Forest Green and wraps balanced. Body text is never italic or condensed.

## Layout

A single centered column, `min(1120px, 100% - 3rem)`, shared by every band and `main`. Reading content is narrowed to a 68ch `.prose` block, centered in articles. Vertical rhythm is large: `main` pads 4.5rem top and 6rem bottom (3rem/4rem under 720px); bands use `clamp` paddings from 3.5rem up to 8rem.

Post lists are a 3-column grid (2 under 960px, 1 under 600px) with 3rem/2rem gaps. The sticky header is 5rem tall; under 640px the nav wraps and the links drop to a second bordered row.

## Elevation & Depth

Flat by default. There are no shadows. Separation comes from full-bleed color bands (forest, mint, white), 1px Hairline Green borders and rules, and the sticky white header's bottom border.

### Named Rules
**The Flat Rule.** Surfaces never lift. State is shown by color, underline thickness, or outline, not by shadow.

## Shapes

Mostly square-edged layout with two exceptions: pill (999px) buttons, and a 4px radius on images and text-only post cards. The brand mark is a hard-edged forest square (5rem). Blockquotes use a 1px Clover rule on the left.

## Components

### Buttons
- **Shape:** full pill (999px), 0.8rem x 1.75rem padding, bold 1rem.
- **Primary:** Forest background, white text; hover to Deep Forest, no underline.
- **On dark:** white background, Forest text; hover to Mint Tint. Used on the forest hero.
- **Focus:** global 3px Clover outline, 3px offset; white on the footer.

### Links
- Forest, underlined at 1px with a 0.2em offset; hover turns Clover and thickens the underline to 2px.

### Navigation
- White sticky bar with a forest brand square ("MuM", italic 800) on the left, text links (600, Ink Green, gap 2.25rem), and a pill "Mitglied werden" button at the right. Active link is bold with a 3px Clover underline offset 0.4em. Under 640px links move to a centered second row.

### Post cards
- Image cards: 3:2 image with 4px radius, a 1.75rem italic title in Forest, date pinned to the bottom in Moss Grey. Hover underlines the title (2px).
- Text-only cards (`plain`): Mint Tint block, 4px radius, 1.75rem x 1.5rem padding.

### Bands
- **Hero:** Forest, white display headline, Footer Text lead (max 38ch), on-dark button.
- **Article head:** Mint Tint, centered title max 20ch, date in Moss Grey.
- **Join band:** Mint Tint, heading plus line left, primary button right.
- **Footer:** Forest, italic org name, white underlined links, muted copyright.

### Prose
- Lists use Clover markers; tables are full-width with tabular numerals and hairline row rules; images in prose get 4px radius.

## Do's and Don'ts

### Do:
- **Do** keep Forest Green (#0b4f33) as the only brand color and Clover (#26752f) for interaction accents.
- **Do** set all headings in italic Barlow Condensed, Forest Green.
- **Do** cap reading text at 68ch and use 1.65 line height.
- **Do** keep depth flat; separate with full-bleed bands and hairlines.
- **Do** keep the 3px Clover focus outline (WCAG 2.2 AA is a stated requirement).
- **Do** respect `prefers-reduced-motion` (already global).

### Don't:
- **Don't** add shadows, gradients, or glass effects.
- **Don't** introduce a second hue or pure black/grey.
- **Don't** use rounded corners other than 4px and pill.
- **Don't** set body copy in the condensed display face.
- **Don't** use stock imagery or invented statistics; only real people and documents appear.
