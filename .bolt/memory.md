# Project memory

## Product intent & audience

- Healthcare-oriented marketing/landing site (services, providers/care team, safety, founder story, FAQ, contact/partnerships, "Start here" options) for "A-HEALTH".
- Audience: prospective patients; trust and clarity matter in copy.
- Legal/disclaimer copy was deliberately removed across the homepage (capability availability, service dependency, download link pending, photo illustration note, payment-record caveat) in **all** locations — section copy, content data files, FAQ, footer, and image captions. Do not reintroduce it.

## Brand personality & voice

- Calm, professional, reassuring; teal/navy palette carries a trustworthy healthcare feel.
- Motion should feel gentle and subtle, never flashy — matches the brand's quiet character.

## Visual design & UX direction

- Clean, card-based section layout with a floating sticky header and hero with photo.
- Motion layer (Angular reveal + parallax directives + global styles):
  - Scroll-triggered fade-up reveals per section; staggered card entrances on grids.
  - Sequenced hero entrance (headline → buttons → photo), now **gated behind a readiness class** so the page renders fully visible at first paint before motion starts.
  - True scroll-linked parallax: hero/patient consultation photo and founder portrait drift slightly against scroll direction.
  - Thin teal scroll-progress bar along the bottom edge of the header, filling as the page scrolls.
  - Hover: cards lift with soft shadow, buttons lift/press, patient photo slow zoom.
  - Animated FAQ accordion (glide open/close, + icon rotates to ×).
  - Header gains soft shadow on scroll.
- All motion respects `prefers-reduced-motion` — site is fully static when set. Avoid abrupt/instant UI state changes (accordions, menus).
- First-paint rule: prerendered and JS-disabled versions must be fully visible; never hide content via initial animation states.

## Decisions, constraints & rationale

- Angular project with prerendering (Playwright browser required in sandbox) and a custom verification suite (~15 checks: accessibility, reduced motion, static-HTML copy checks, anchor targets, mobile-menu scroll lock).
- Verify suite requires approved copy in prerendered HTML and anchor targets (e.g. `#how`) to exist; when removing homepage text/elements, check for orphaned anchors rather than deleting checks.
- Verification assertions must wait for UI state handlers (e.g. menu close restoring scroll) — preserve that wait pattern for future state assertions.
- Footer was cleaned of unfinished placeholders: fake social links, app-store links, placeholder contact, and a missing Terms anchor removed while keeping footer layout intact.
- Motion additions build on existing reduced-motion handling, not replacing it.

## Open questions & assumptions

- "Contact and partnerships" section still uses placeholder text; real details pending.
- No legal/disclaimer text anywhere on homepage now — assume this is intended, not an omission to fix.
- Footer now has no social/app-store links; assume real ones will be supplied later if wanted.
- Current motion scope (reveals + parallax + progress bar + gated hero entrance) assumed to cover the "static" concern; page transitions/form micro-interactions not yet requested.
- Assume `.bolt/prompt` global instructions exist and take precedence when present.