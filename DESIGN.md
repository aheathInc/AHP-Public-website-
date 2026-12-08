---
name: A-HEALTH public website
description: Connected care explained through a dark opening and spacious editorial sections.
colors:
  navy: "#123B64"
  navy-deep: "#0B2642"
  teal: "#087D73"
  teal-text: "#076E65"
  teal-bright: "#2DD4BF"
  teal-ink: "#06302B"
  bg: "#FCFCF9"
  ink-soft: "#4A5967"
  ink-mute: "#5F6B76"
  line: "#E3E7E2"
  mint: "#E3F1EE"
  sand: "#F6F1E6"
  sky: "#EEF2FA"
  on-dark: "#C9D8E6"
  on-dark-accent: "#7FD6CC"
  white: "#ffffff"
  primary-hover: "#70e4d4"
  glass: "#ffffff12"
  glass-line: "#ffffff29"
  outline-line: "#ffffff80"
typography:
  display:
    fontFamily: "Open Sans, sans-serif"
    fontSize: "clamp(40px,6vw,84px)"
    fontWeight: 800
    lineHeight: "1"
    letterSpacing: "-.04em"
  headline:
    fontFamily: "Open Sans, sans-serif"
    fontSize: "clamp(32px,4.2vw,54px)"
    fontWeight: 800
    lineHeight: "1.06"
    letterSpacing: "-.035em"
  body:
    fontFamily: "Open Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "normal"
  lead:
    fontFamily: "Open Sans, sans-serif"
    fontSize: "clamp(18px,1.6vw,20px)"
    fontWeight: 400
    lineHeight: "1.65"
    letterSpacing: "normal"
  label:
    fontFamily: "Open Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: "1.6"
    letterSpacing: ".14em"
rounded:
  card: "24px"
  tile: "28px"
  mobile-section: "32px"
  image: "36px"
  contact: "44px"
  section: "56px"
  pill: "999px"
spacing:
  space-1: "8px"
  space-2: "12px"
  space-3: "16px"
  space-4: "24px"
  space-5: "32px"
  space-6: "48px"
  space-7: "72px"
  space-8: "110px"
  space-9: "150px"
  gutter: "clamp(20px,4vw,32px)"
  section-gap: "clamp(72px,10.4vw,150px)"
components:
  button-primary:
    backgroundColor: "{colors.teal-bright}"
    textColor: "{colors.teal-ink}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-outline:
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  service-card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.tile}"
    padding: "32px"
---

# Design System: A-HEALTH

## Overview

**Creative North Star: "One connected care journey"**

The owner-supplied navy and teal system presents A-HEALTH as a clear, connected care journey. Persuade / public information is the operating mode: a dark opening leads into spacious service and editorial sections. The explicit owner specification governs; the dark mobile hero intentionally supersedes the older light mobile reference.

**Key Characteristics:**

- Self-hosted Open Sans and existing A-HEALTH identity.
- Large rounded sections, tonal cards and rare shadows.
- Visible availability qualifications and unapproved-content placeholders.

## Colors

Deep navy establishes the opening, company section and footer. Bright teal marks key actions and highlighted words; the dedicated teal-text token supports small labels and mint chips with stronger contrast, while base teal remains available for accents and focus. Mint, sand and sky distinguish service tiles without implying clinical status. Warm off-white is the page canvas; soft and muted inks carry secondary copy. On-dark text and accent tokens maintain the dark-surface hierarchy. Translucent white supplies journey and mission surfaces and their borders.

## Typography

Open Sans is self-hosted under `/public-site/fonts/open-sans/` at weights 400, 600, 700 and 800 with `font-display: swap`; sans-serif is the fallback. Extra-bold, tightly tracked headings contrast with calm regular body copy. Labels are uppercase and widely tracked. Hero copy uses 19px / 1.65 and a 640px maximum width on desktop, then 18px below 900px. The mobile display override is `clamp(40px,8.6vw,72px)`. Official copy is centralized in `src/app/content/site-content.ts`.

## Layout

The container caps at 1264px including fluid gutters. Section separation uses the fluid section-gap token. The sticky floating navigation caps at 1136px and sits 16px from the top; anchor scroll offsets are 104px. The desktop hero has 1.15fr / .85fr columns, a 64px gap and 160px / 110px vertical padding. Below 1200px its gap becomes 32px; below 900px it stacks with a 40px gap and 128px / 72px padding.

Navigation switches to a modal menu below 900px. Editorial grids also stack below 900px. The service bento uses 12 columns at 1200px and above, six columns at 900–1199px, two columns at 600–899px and one column below 600px; its gap is 18px. Mobile CTAs become full-width below 600px. Independent finish review disposition: ship-for-review, with no material blocker; the small bento gap at 768px is accepted. This is review readiness, not publication approval.

## Elevation & Depth

Most depth comes from dark/light section contrast, tinted cards and fine borders. The floating header alone uses `0 12px 32px rgba(11,38,66,.25)`. The hero glow is `radial-gradient(ellipse at 95% 8%,rgba(8,125,115,.35),transparent 48%)`. No decorative animation or transition is implemented. Smooth anchor scrolling becomes automatic when reduced motion is requested; that mode also disables all animation and transitions.

## Shapes

Pill buttons and navigation sit beside rounded rectangular cards. Service tiles and mission cards use the tile radius; provider cards use the card radius. Hero bottom corners and the company section use the section radius, reducing to the mobile-section radius below 900px. Editorial images and the founder placeholder use the image radius. Borders distinguish cards without heavy shadows.

## Components

- Primary and outlined anchor buttons have a 52px minimum height. Hover changes fill; 3px focus outlines sit 3px outside the control, teal on light surfaces and bright teal on dark surfaces.
- Navigation links and menu controls provide at least 44px targets. The native modal menu locks background scrolling, traps Tab focus, closes with Escape or a selection, restores trigger focus and closes when desktop navigation returns.
- Service tiles use numbered labels, a heading and explanatory copy. The first dark tile anchors the grid; tint variants are informational surfaces, not status indicators.
- The six-step journey is a labelled group with an ordered list; number badges are hidden from assistive technology.
- Prevention chips are non-interactive topic labels. Provider cards remain plain editorial blocks.
- FAQs use buttons with expanded state and associated answer regions. Founder disclosure presents an approval placeholder; neither an actual founder identity nor a portrait is published.
- Only verified section anchors and `/login` are actionable. Download, contact and legal placeholders visibly preserve unresolved approval. There are no public input fields.

## Do's and Don'ts

- Do preserve the exact owner tokens and dark hero at every viewport.
- Do keep official description, mission and vision verbatim in src/app/content/site-content.ts.
- Do use the /public-site/ asset namespace and self-hosted fonts.
- Do preserve at least 44px interactive targets, visible focus and reduced-motion support.
- Don't present service descriptions as completed SMS, AI or payment integrations.
- Don't replace founder, contact, legal or download placeholders with unapproved facts.
- Don't introduce third-party requests, data collection or a public patient form.

### Patient areas refinement

Owner requested less solid patient cards with gradients and motion. Patient tiles now use tonal white/mint/sky/sand gradients, a navy-to-teal feature tile and restrained offset shadows. On fine-pointer hover, a light wash shifts and the short ordinal rule extends, helping the eye follow the numbered care areas. Cards remain informational with no pointer cursor or false action. There are no loops or hidden entrance states; reduced-motion and touch users receive the complete static design.
