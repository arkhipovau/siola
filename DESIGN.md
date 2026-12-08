---
version: alpha
name: Siola Project Proposal
description: A compact client proposal on white with neutral panels, blue timeline phases, and one type family.
x-zsd:
  profile: "0.1"
  kind: project
  source:
    method: hybrid
    paths:
      - siola-proposal.html
      - SuisseIntl-Book.otf
    captured: 2026-11-27
  review:
    status: reviewed
    reviewed-on: 2026-11-27
    scope: Check phase rows, hatched revision blocks, the copy and UI review, and viewport overflow at widths of 1280 and 390 pixels.
  intent:
    audience: Siola project stakeholders.
    primary-task: Compare the two approaches to website development, then review the scope and plan.
    character: Compact text, clear headings, neutral panels, and a labeled timeline.
    density: compact
    theme: light
    references:
      - https://the-brandidentity.com/jobs
      - https://alright.studio/work
  preferences:
    must-use:
      - Suisse Intl Book across the proposal.
      - White page, neutral fills, blue timeline phases, and a pale blue optional panel.
      - Sentence case for headings and labels.
      - Square main panels and compact pills for factual labels.
      - Pricing spacing in increments of eight pixels.
    preserve:
      - Scope order, pricing, and the call and async review formats.
      - The dated milestones and New Year break in both timelines.
    must-avoid:
      - Extra decoration, warm or green fills, and all-cap labels.
  implementation:
    token-source: DESIGN.md
    component-sources: [siola-proposal.html]
    style-sources: [siola-proposal.html]
    font-assets: [SuisseIntl-Book.otf]
  selections:
    observed:
      - "siola-proposal.html :root defines page, panel, and timeline colors."
      - "siola-proposal.html @font-face and body define the Book font and body size."
      - "siola-proposal.html .scope and .touchpoint define layout and reading order."
    proposed:
      - Use a shared spacing scale and reduce the size of secondary headings.
      - Increase separation between paragraphs, list items, and review rows.
  layout:
    content-max: 1040px
    viewport-min: 320px
    timeline-compact-min: 624px
    timeline-custom-min: 728px
    format-column: 56px
  breakpoints:
    stack-phases: 720px
    stack-options: 480px
  accessibility:
    focus-width: 2px
    focus-offset: 4px
    focus-color: "{colors.on-surface}"
colors:
  primary: "#1D4ED8"
  on-primary: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#111111"
  surface-muted: "#F5F5F5"
  surface-hover: "#EDEDED"
  on-surface-muted: "#555555"
  outline: "#D9D9D9"
  break-surface: "#E9E9E9"
  timeline-web: "#2563EB"
  on-timeline-web: "#FFFFFF"
  timeline-guide: "#93C5FD"
  on-timeline-guide: "#111111"
  optional-surface: "#EDF4FF"
typography:
  headline-xl:
    fontFamily: "Suisse Intl, Arial, sans-serif"
    fontSize: 75px
    fontWeight: 400
    lineHeight: 0.99
  headline-lg:
    fontFamily: "Suisse Intl, Arial, sans-serif"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.1
  headline-md:
    fontFamily: "Suisse Intl, Arial, sans-serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.2
  headline-sm:
    fontFamily: "Suisse Intl, Arial, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.2
  body-md:
    fontFamily: "Suisse Intl, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.7142857142857142
  label-md:
    fontFamily: "Suisse Intl, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5384615384615385
  label-sm:
    fontFamily: "Suisse Intl, Arial, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3333333333333333
  label-xs:
    fontFamily: "Suisse Intl, Arial, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.4545454545454546
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  panel-narrow: 20px
  xl: 24px
  group: 32px
  section: 48px
  page-end: 64px
rounded:
  square: 4px
  track: 8px
  panel: 20px
components:
  panel:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.square}"
    padding: "{spacing.group}"
  panel-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.on-surface}"
  panel-optional:
    backgroundColor: "{colors.optional-surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.square}"
  timeline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-xs}"
  timeline-date:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.track}"
  timeline-break:
    backgroundColor: "{colors.break-surface}"
    textColor: "{colors.on-surface}"
  timeline-web:
    backgroundColor: "{colors.timeline-web}"
    textColor: "{colors.on-timeline-web}"
  timeline-guide:
    backgroundColor: "{colors.timeline-guide}"
    textColor: "{colors.on-timeline-guide}"
  touchpoint:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    padding: "{spacing.lg}"
  pricing:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.square}"
    padding: "{spacing.group}"
  tag:
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.panel}"
---

# Siola Project Proposal

## Overview

The proposal lets Siola compare two project scopes. Show each total in the option link. Keep each timeline with its phases.

## Colors

Use `surface` for the page, timeline tracks, and date labels. Use `on-surface` for the main text.

Use `surface-muted` for panels, `on-surface-muted` for secondary text, and `surface-hover` for option links on hover.

Use `outline` for dividers and `break-surface` for the holiday column and its date label.

Use `primary` and `on-primary` for identity bars. Use `timeline-web` and `on-timeline-web` for web design and build.

Use `timeline-guide` and `on-timeline-guide` for the guidelines phase.

Use `optional-surface` for the UX/UI add-on.

## Typography

Use `headline-xl` for the fluid page title and `headline-lg` for the two scope titles.

Use `headline-md` for other section titles and `headline-sm` for phase titles.

Use `body-md` for copy and lists. Use `label-md` for secondary text and `label-sm` for date pills and format labels.

Use `label-xs` for timeline bars and milestones.

Use the Book font file for all roles. Keep text in sentence case and let long text wrap.

## Layout

Use `section` between major panels and `group` below the title and inside wide panels.

Use `panel-narrow` for stacked phase layouts and `lg` when option links stack.

Use `md` between paragraphs, `sm` between list items, and `xs` between a small label and nearby text.

Use the recorded content width. Stack the context, phases, and pricing columns at the phase breakpoint. Stack option links at the option breakpoint.

Keep the reading order on narrow screens. Allow horizontal scroll within each labeled timeline when its minimum width exceeds the space.

## Elevation & Depth

Use a change of surface or a thin divider between groups. Keep the phase columns on their parent panel.

## Shapes

Use `square` on panels, option links, pricing, and timeline bars. Use `track` on timeline columns and date labels.

Use `panel` on the remaining pills.

## Components

### Panel

Use one panel for each scope. Use vertical phase dividers in columns and horizontal dividers when phases stack.

### Timeline

Align months, dates, bars, and milestones on one grid. Match the date label radius to the column radius.

Keep date labels at the same height. Put the review key above the grid.

Size optional revision blocks to match phase bars. Place them above the next phase and use a diagonal hatch.

Keep the phase bar in its planned week and give revision labels room to wrap. Show the copy and UI review under web design.

### Touchpoint

Align the title and description to the same left edge. Reserve a column for Call or Async. Align the format with the title.

### Pricing

Use `lg` between cards and between each label, amount, and description. Use `xl` for stacked cards and `lg` on narrow screens.

### Tag

Use a compact outline for duration and review format. Keep the label on one line.

## Do's and Don'ts

- Do keep the current scope order and content.
- Do use one spacing scale across the proposal.
- Do reserve blue accents for timeline phases and the optional panel.
- Do keep the holiday and review formats visible.
- Do align both lines of each touchpoint.

## Accessibility

Keep the focus outline visible on links and scroll regions. Keep phase names in text as well as color.
