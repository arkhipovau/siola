---
version: alpha
name: Siola Concept 01
description: The original monochrome Concept 01 with a centered hero, invoice preview, and editorial philosophy section.
x-zsd:
  profile: "0.1"
  kind: project
  source:
    method: hybrid
    captured: 2026-12-08
    paths:
      - ../vercel-site-copy/concept-01.html
      - ../vercel-site-copy/css/concept-01.css
      - public/concept-01/css/concept-tokens.css
      - public/concept-01/css/concept-01.css
      - ../vercel-site-copy/_next/static/immutable/chunks/2deyj3_uhmam6.css
  review:
    status: draft
  intent:
    audience: Main contractors, suppliers, and financing partners.
    primary-task: Understand Siola as a technology platform for construction and explore CEPP as its first solution.
    character: Editorial, monochrome, and built around a concrete product example.
    density: comfortable
    theme: light
  implementation:
    token-source: public/concept-01/css/concept-tokens.css
    component-sources: [src/concepts/concept-01]
    style-sources: [public/concept-01/css]
    font-assets: [public/concept-01/fonts]
    image-assets: [public/concept-01/assets]
  layout:
    content-max: 1312px
    viewport-min: 320px
    gutter-mobile: 16px
    gutter-tablet: 32px
    gutter-desktop: 64px
    story-max: 820px
    faq-max: 800px
    lead-max: 55ch
    header-height: 76px
    header-height-desktop: 88px
    product-stage-ratio: "8:5"
    product-secondary-width: "clamp(248px, 24vw, 320px)"
    hero-top: "clamp(68px, 9.5vw, 150px)"
    section-space: "clamp(56px, 7vw, 104px)"
    section-intro-gap: "clamp(14px, 2vw, 22px)"
    audience-card-gap: 24px
    invoice-panel-gap: 24px
    faq-item-gap: 12px
  breakpoints:
    gutter-tablet: 640px
    workflow-split: 760px
    safeguard-grid: 768px
    desktop-layout: 1024px
  responsive-type:
    headline-xl: "clamp(38px, 5vw, 72px)"
    headline-lg: "clamp(33px, 3.9vw, 58px)"
    headline-md: "clamp(23px, 2.15vw, 30px)"
    lead: "clamp(18px, 1.45vw, 20px)"
    manifesto: "clamp(25px, 3.35vw, 44px)"
    eyebrow: "clamp(14px, 1.15vw, 16px)"
  elevation:
    card: "0 12px 32px rgb(0 0 0 / .06)"
    dot-pitch: "clamp(64px, 6.25vw, 80px)"
    dot-radius: 1px
  accessibility:
    target-min: "{spacing.control-height}"
    focus-width: 2px
    focus-offset: 4px
  unresolved:
    - Review archived Arabic wording and RTL layout before public release.
    - Connect the original CTA destinations and supporting pages before public release.
colors:
  primary: "#333333"
  primary-hover: "#242424"
  on-primary: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#1A1A1A"
  surface-muted: "#F4F4F4"
  surface-inset: "#EAEAEA"
  on-surface-muted: "#454545"
  fog: "#666666"
  outline: "#E3E3E3"
  dot: "#C9C9C9"
  sand: "#F6EFE5"
  desk-fallback: "#D3C6B7"
typography:
  headline-xl:
    fontFamily: "Suisse Intl, system-ui, sans-serif"
    fontSize: 72px
    fontWeight: 300
    lineHeight: 1.05
  headline-lg:
    fontFamily: "Suisse Intl, system-ui, sans-serif"
    fontSize: 58px
    fontWeight: 300
    lineHeight: 1.1
  headline-md:
    fontFamily: "Suisse Intl, system-ui, sans-serif"
    fontSize: 30px
    fontWeight: 300
    lineHeight: 1.12
  body-md:
    fontFamily: "Suisse Intl, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  label-md:
    fontFamily: "Suisse Intl, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.25
  caption:
    fontFamily: "Suisse Intl, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  emphasis:
    fontFamily: "Suisse Intl, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
  ui-title:
    fontFamily: "Suisse Intl, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.12
spacing:
  control-height: 44px
  action-gap: 16px
  action-padding: 20px
  action-icon-gap: 8px
  focus-offset: 4px
  unit: 8px
rounded:
  card: 24px
  media: 16px
  panel: 12px
  pill: 999px
components:
  action-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    typography: "{typography.label-md}"
    height: "{spacing.control-height}"
  action-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  action-secondary:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.pill}"
    typography: "{typography.label-md}"
    height: "{spacing.control-height}"
  card:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.card}"
  product-stage:
    backgroundColor: "{colors.desk-fallback}"
    rounded: "{rounded.card}"
  invoice-record:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.fog}"
    rounded: "{rounded.media}"
  page-pattern:
    backgroundColor: "{colors.dot}"
  disclosure:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.card}"
  disclosure-open:
    backgroundColor: "{colors.surface-inset}"
    textColor: "{colors.on-surface}"
---

# Siola Concept 01

## Overview

Open with the centered hero and invoice preview. Follow with the philosophy, audiences, highlights, workflow, payment comparison, safeguards, FAQ, and footer.

### Source mapping

Use the [layout and typography measurements](DESIGN-MEASUREMENTS.md) for exact sizes, spacing, and breakpoint rules.

Archived inline styles define typography, section spacing, and FAQ width. The foundation bundle defines the container and gutters. The concept stylesheet defines dots, radius families, product composition, and the manifesto. The archived HTML and philosophy script set the order, markup, and copy.

## Colors

Use `surface` for the page and `dot` for the side patterns. Use `surface-muted` for cards and `surface-inset` for open disclosures. Use `primary` with `on-primary` for actions, and `primary-hover` for the footer and action hover. Set main text in `on-surface`, secondary text in `on-surface-muted`, and dividers in `outline`. Reserve `desk-fallback`, `sand`, and `fog` for the product preview.

## Typography

Use Suisse Intl Light for editorial headings, the manifesto, and desktop navigation. Use Suisse Intl Regular for section introductions, body copy, and action labels. Use the title weight in the product preview where a UI label has to stand out. Use `headline-xl` for the hero, `headline-lg` for section headings, and `headline-md` for card headings. Use the lead scale for section introductions. The table shows the upper limit for responsive roles.

Use Readex Pro for Arabic text, with RTL direction and normal tracking.

Use `body-md` through `type-body` for prose and `label-md` for action labels. Use `caption` through `type-caption` for metadata. Use `emphasis` through `type-emphasis` for larger short labels. Use `ui-title` through `type-ui-title` for compact product and menu titles.

Use the existing roles as copy wraps across breakpoints. Keep editorial headlines balanced and let body copy and action labels wrap. Use the same role for equivalent content across sections.

## Layout

Use the centered content container and the responsive side gutters. Set Audience in two columns from the desktop breakpoint. Set Safeguards in two columns from its grid breakpoint and four columns on desktop. Keep section introductions centered and narrower than the content area. Keep FAQ items stacked at all widths. Stack the invoice preview panels on small screens and use an offset side panel on desktop.

## Elevation & Depth

Apply the card shadow to the inset panels on the product photograph. Use fills and spacing as the separation between editorial cards.

## Shapes

Use the card radius for large surfaces and FAQ disclosures. Use the media radius for invoice panels and the panel radius for inset content. Use pill corners for actions and short status labels.

## Components

### Actions and shell

Use ActionLink for primary pills, quiet pills, and plain text actions. Invert the primary pill inside dark surfaces. Use `control-height`, `action-padding`, `action-gap`, and `action-icon-gap` across action groups. Wrap actions when the row runs out of room. Align arrows with the centre of the pill label.

Underline plain text actions at rest. Use this variant for All questions and the invitation in the footer. Use a primary pill for Invite your contractor in the supplier card. Set pill labels and footer navigation links in plain text, with color feedback on hover. Align checklist icons with the first line of their labels. Use native button semantics for menu and carousel controls.

### Editorial sections and cards

Use a consistent section introduction followed by a card grid, comparison, or another content block. Use an ordered list when a sequence matters.

### Page, product stage, and invoice record

Use fading dot patterns along the side margins of the hero, workflow, and FAQ on desktop. Keep the text and FAQ controls on a solid surface. Keep the product stage and its invoice record with the CEPP section.

### Disclosure and comparison

Use native disclosures with visible open state. Use a table for the comparison so column and row relationships remain available to assistive technology.

## Do's and Don'ts

- Do reuse the shared components and keep concept-specific layouts with their concept.
- Do treat the product preview as an illustration.
- Do keep the action labels and the displayed invoice states readable.
- Do describe licensed partners as the parties that decide and provide financing.
- Do not promise payment timing, rates, or acceptance.

## Motion

Start the product carousel on Play and move to the next card immediately. Advance every 5.6 seconds while the carousel is in view. Pause on request or when someone selects a card manually. Use instant card changes for users who prefer reduced motion.

Use the archived reveal cues, invoice status sequence, and philosophy dot sequence. Use data-reveal on a heading or illustrative element for an additional scroll reveal. Keep content readable and respect reduced-motion settings. Use the archived scroll easing and anchor offset. The motion implementation is in `mountMotion.js` and the section interaction modules.

## Imagery

Use the original desk photograph in the CEPP preview. Keep the dot pattern restrained and use the concept mark in the header.

## Accessibility

Keep keyboard focus visible. Use descriptive headings, labelled navigation, and a skip link. Let dense components fit narrow viewports.
