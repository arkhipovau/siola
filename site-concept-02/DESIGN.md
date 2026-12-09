---
version: alpha
name: Siola Concept 02
description: A photographic construction software homepage with a CEPP preview and compact bottom navigation.
x-zsd:
  profile: "0.1"
  kind: project
  source:
    method: hybrid
    captured: 2026-12-08
    paths:
      - ../vercel-site-copy/concept-02.html
      - ../vercel-site-copy/css/concept-02.css
      - ../vercel-site-copy/css/concept-02-dock.css
      - public/concept-02/css/concept-02.css
  review:
    status: draft
  implementation:
    token-source: public/concept-02/css/concept-tokens.css
    component-sources: [src/concept-02]
    style-sources: [public/concept-02/css]
    font-assets: [public/concept-02/fonts]
    image-assets: [public/concept-02/assets]
  layout:
    content-max: 1152px
    viewport-min: 320px
    page-gutter: "clamp(18px, 4.25vw, 56px)"
    dashboard-max: 880px
    section-space: "clamp(56px, 7.25vw, 104px)"
    section-intro-gap: "clamp(24px, 4vw, 48px)"
    card-gap: "clamp(12px, 1.75vw, 24px)"
  breakpoints:
    tablet-gutter: 640px
    workflow-split: 820px
    audience-columns: 701px
    benefit-columns: 860px
    intro-columns: 880px
    desktop-navigation: 1024px
  responsive-type:
    headline-xl: "clamp(36px, 4.6vw, 68px)"
    headline-lg: "clamp(30px, 3.15vw, 45px)"
    headline-md: "clamp(20px, 1.8vw, 25px)"
    cover-intro: "clamp(16px, 1.6vw, 22px)"
colors:
  primary: "#020099"
  on-primary: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#11152B"
  on-surface-muted: "#465371"
  surface-muted: "#EDF6FC"
  line: "#D3E2EF"
  accent-neutral: "#595959"
  night: "#15232D"
  night-accent: "#B7DBE9"
  night-action: "#D6EBF5"
  disclosure-open: "#E8ECF1"
typography:
  headline-xl:
    fontFamily: "PP Fragment Sans, GeistSans, Arial, sans-serif"
    fontSize: 68px
    fontWeight: 300
    lineHeight: 0.98
  headline-lg:
    fontFamily: "PP Fragment Sans, GeistSans, Arial, sans-serif"
    fontSize: 45px
    fontWeight: 300
    lineHeight: 1.09
  headline-md:
    fontFamily: "PP Fragment Sans, GeistSans, Arial, sans-serif"
    fontSize: 25px
    fontWeight: 300
    lineHeight: 1.16
  body-md:
    fontFamily: "PP Fragment Sans, GeistSans, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 300
    lineHeight: 1.5
  label-md:
    fontFamily: "PP Fragment Sans, GeistSans, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.25
spacing:
  benefit-control-height: 44px
  benefit-gap: 8px
  faq-item-gap: 12px
rounded:
  card: 10px
  button: 14px
  menu: 18px
components:
  editorial-accent:
    textColor: "{colors.accent-neutral}"
  audience-description:
    textColor: "{colors.on-surface-muted}"
  workflow-preview:
    backgroundColor: "{colors.surface-muted}"
  programme-divider:
    backgroundColor: "{colors.line}"
  benefit-trigger:
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    height: "{spacing.benefit-control-height}"
  workflow-current-step:
    textColor: "{colors.on-surface}"
  dark-editorial-accent:
    textColor: "{colors.night-accent}"
  dark-primary-action:
    backgroundColor: "{colors.night-action}"
    textColor: "{colors.night}"
  faq:
    rounded: "{rounded.card}"
  faq-open:
    backgroundColor: "{colors.disclosure-open}"
---

# Siola Concept 02

## Overview

Open with a single Blue Tones cover that contains the headline and CEPP dashboard. On wide screens, use a cover of up to 1500px. Reveal Sand and Celadon side panels as the cover narrows, then settle into the three audience cards with their color textures. Follow with the product introduction, benefits, philosophy, workflow, payment comparison, safeguards, company introduction, FAQ, and footer.

## Colors

Use `surface` and `on-surface` for the page. Use `on-surface-muted` for secondary copy and `line` for rules. Use `primary` and `on-primary` for blue actions. Use `accent-neutral` for heading accents on white. Use `night` and `night-accent` to connect the payment statistic and the footer. Use `surface-muted` as a texture fallback.

## Typography

Use PP Fragment Sans with GeistSans and Arial as fallbacks. Use `headline-xl` on the photographic cover, `headline-lg` for section titles, and `headline-md` for card titles. Use `body-md` for section introductions and `label-md` for benefit controls. Balance short editorial headings and let labels wrap. Keep the Arabic route in RTL.

## Layout

Align section introductions, cards, comparison, and footer to the same 1152px content width. Follow the page gutter and section spacing tokens. Stack introductions on narrow screens and put explanatory copy beside headings from 880px. Use one row of audience cards when each card has room for its image, title and action. Center the introductions in benefits and safeguards.

Stack the workflow chapters in one column. From 820px, keep the step links beside the chapters as they scroll.

## Elevation & Depth

Use translucent filled surfaces and a soft shadow for inset UI. Keep the dock opaque enough to read over the page.

## Shapes

Use `card` for product cards and FAQ, `button` for primary actions, and `menu` for the dock and mobile menu. Use pill corners for status labels and benefit selectors.

## Components

### Cover and navigation

Link the cover to the invoice dashboard. Move navigation to the fixed bottom dock as the opening scrolls out. Use one level of links in the Services and Built for menus.

### Editorial accent

Apply the neutral accent to the second line of editorial headings.

### Audience cards

Use the muted text color for card descriptions.

### Programme dividers

Use the line color for separators inside the product previews.

### Benefits and workflow

Use grouped native disclosures with the `benefit-trigger` style and center the plus and minus strokes in circles. Use WorkflowSteps for the in-page links and the three invoice chapters. Mark the current chapter in the step links.

### Dark sections

Use `night-accent` for the payment number and the footer heading accent. Use `night-action` for the primary action on the dark surface.

### FAQ

Use the `faq` radius and `disclosure-open` for the `faq-open` fill. Keep the open state and focus visible.

## Do's and Don'ts

- Do use the local image assets and component roles when adding a section.
- Do keep the product examples distinct from real records.
- Do keep keyboard access to step links, menus, and disclosures.
- Do use the cover grid when you add a preview.
- Do keep the dock clear of the footer content.

## Motion

Use the source scroll reveals and the cover-to-dock transition. Keep interaction content visible when users prefer reduced motion.

## Imagery

Use Blue Tones on the cover and the original station photograph in About. Use the existing textures for benefits, workflow previews, and safeguards.
