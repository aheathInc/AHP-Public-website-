> Deployment update: public website is now https://www.afroneohealth.com/; the apex https://afroneohealth.com/ is restored to staff operations. Historical review/approval notes below predate this owner-approved routing correction.

# Patient card refinement

The owner subsequently requested softer patient cards, gradients and motion. Updated only patient-card styling: tonal gradients, restrained depth, pointer-hover light shift and extending number rules. No looping or entrance animations; reduced-motion transitions are 0s. Copy and CTA behavior are unchanged. Current screenshots reflect this refinement; Lighthouse reports below precede it.

# Founder approval update

The owner subsequently approved the existing founder photograph, Lucas Mashibe name/title and statement. The page now renders these from `src/app/content/founder.ts`, including the full-statement disclosure. The original JPEG is included in the public build. Other placeholders and deployment restrictions remain. Reports below describe the initial redesign baseline; refreshed screenshots/check-results reflect the approved founder. Lighthouse figures precede this founder update.

# Public website redesign review

Branch: `feature/public-website-redesign`. No deployment was performed. Staff-web, authentication, API, database, deployment configuration and secrets are unchanged by this commit series. Other pre-existing working-tree changes were not staged.

## Deliverables

- Baseline unmodified sources preserved in `d5a4776` before redesign.
- Standalone header/footer and eleven section components in `src/app`, with component CSS; global tokens/reset in `src/styles.css`.
- Typed approved copy, FAQ, placeholders, staff path and production URL in `src/app/content/site-content.ts`. Original founder material retained only in unimported `unapproved-founder.ts`.
- Generated metadata, robots and sitemap; branded preview/favicon assets; existing logo and photography retained; WebP derivative and self-hosted Open Sans 800 added.
- Build-time browser prerender and verification scripts, scoped dependency lock, README, PRODUCT.md, DESIGN.md and design metadata.
- Deployment/rollback proposal: [`../../../docs/public-website-deployment.md`](../../../docs/public-website-deployment.md). PR description: [pr-description.md](pr-description.md). No remote PR created.

## Checks A–I

A. Build passes. Actual static output containing index.html: `apps/public-web/dist/public-web/browser`. Use the complete package build command; plain `ng build` omits prerender and asset packaging. No new runtime dependencies. Playwright is a development/build dependency; Chromium is required on the build machine.

B. Exact description, mission and vision are checked against constants and owner-copy SHA256 fixtures, in rendered text and static HTML. Metadata copies, allowed CTA destinations, anchors, one H1 and visible placeholders checked. Founder material excluded from rendered HTML and structured data. See [check-results.json](check-results.json).

C. Captured [360](screenshots/360.png), [390](screenshots/390.png), [768](screenshots/768.png), [1024](screenshots/1024.png), [1440](screenshots/1440.png). No horizontal overflow across 161 widths (320–1920, increments of 10). Menu keyboard/focus/scroll-lock verified. [200% CSS zoom](screenshots/zoom-200.png) and [200% text stress](screenshots/text-enlarged.png) verified; these are browser automation simulations, not a manual native text-only zoom certification.

D. Axe 4.10.3: zero violations at 390 and 1440; contrast incomplete items manually supported by computed token ratios below. Keyboard skip link, native modal focus trap, Escape/focus return, FAQ/founder disclosures and reduced motion verified. No physical screen-reader session performed.

E. Browser verification records no console errors/warnings, failed image loads, failed requests or third-party requests. Links to staff login were verified separately; local static preview intentionally does not serve the staff application.

F. Static served HTML includes approved copy and FAQs before JavaScript. Metadata, canonical, JSON-LD, favicon, robots and sitemap validated. This is build-time browser prerendering, not Angular server-side rendering or hydration. Angular takes over interactions in the browser. Organization schema contains verified company name, URL, logo and description only.

G. Lighthouse reports and asset sizes are recorded separately below. Measurements are single local mobile-emulation runs, not production guarantees. Initial bundle increased from 147.90 kB (42.73 kB estimated transfer) to 163.98 kB (46.59 kB estimated transfer). Static HTML is 42,311 bytes. See [asset-sizes.json](asset-sizes.json) for largest assets and [asset-provenance.json](asset-provenance.json) for origins.

H. Section comparison follows below. Independent visual/source review found no blocking issue.

I. Scoped branch and logical baseline/refactor/design/SEO/fix/docs commits. No server configuration or secrets committed. See PR description for integration-base guidance; inherited history and unrelated local edits must not be mistaken for this change set.

## Section-by-section visual comparison

1. Header — matches floating dark pill, desktop links and accessible mobile sheet. Opacity is .96 rather than .86 to stabilize contrast without blur; flexible minimum height permits text enlargement.
2. Hero — matches dark navy, bright teal emphasis, official paragraph and numbered journey. Mobile intentionally follows written dark-hero spec over the older light mobile reference. Approved photo moved to Prevention.
3. Prevention — matches two columns, rounded illustrative image and three chips; original source attribution retained.
4. Patients — matches nine-tile bento and required readiness/availability statements. At 768px Community occupies half a row before the final full-width tile; accepted to preserve the specified tile proportions/order.
5. Providers — matches sticky desktop heading and four cards; stacks on narrow screens.
6. How it works — matches editorial numerals, rules and three steps; informational account wording is not an unverified registration CTA.
7. About/Mission/Vision — matches dark band and two cards; exact approved paragraphs fully visible.
8. Founder — matches placeholder layout and disclosure interaction. Real founder name/photo/statement deliberately withheld pending owner approval.
9. FAQs — matches two columns and keyboard disclosures. Emergency guidance remains visibly available even when its disclosure is closed.
10. Contact — matches mint panel and visible bracketed placeholder; no invented contact channels or form.
11. Footer — matches dark brand/footer links, dynamic year and legal placeholder. Staff sign-in remains `/login`.

## Content, contrast and assets

No claims of completed SMS, AI or payment integration, automatic dispatch, AI diagnosis, verified partnerships, app-store release or guaranteed outcomes were added. Community, referral, pharmacy, payment and AI qualifications remain visible. Every baseline string is inventoried in [baseline-copy.json](baseline-copy.json); selector removals/replacements are listed in [removed-selectors.md](removed-selectors.md).

Final contrast ratios: soft ink/background 7.01:1; muted/background 5.31:1; base teal/background 4.87:1; base teal/white 5.01:1; small teal/mint 5.28:1, sky 5.46:1, sand 5.44:1; soft ink/white 7.20:1; muted/mint 4.70:1; on-dark/navy 10.55:1; teal ink/bright teal 7.70:1. Added `--teal-text: #076E65` for small text on tinted surfaces, retaining approved base teal `#087D73`. Eyebrows use the explicitly specified 13px; general content remains at least 14px and legal print 13px.

Created assets needing visual approval: `social-preview.png` (1200×630, existing brand logo and wording), favicon PNG/ICO derivatives. Existing photo converted to WebP without introducing a new subject; its illustrative caption prevents implying a real partnership. Open Sans extra-bold derived from the official font with license/provenance retained. No generated portrait or invented founder photograph.

## Owner decisions before publishing

- Title option 1 implemented provisionally: **AFRONEOHEALTH | A-HEALTH — Integrated digital healthcare platform**.
- Option 2: **AFRONEOHEALTH — A-HEALTH, connected and patient-centred care**.
- Option 3: **A-HEALTH by AFRONEOHEALTH — Prevention, knowledge and collaborative care**.
- Confirm public root `/` and canonical `https://afroneohealth.com/`; it is centralized but deployment routing remains unchanged.
- Approve founder identity/title/photo/statement, verified contact/partnership details, legal links, and eventual download destination. Until then bracketed placeholders remain visible, including the download placeholder alongside the required public-release sentence.
- Approve preview card and title. A staff-login indexing ticket is separate; noindex is not a security control.
- After deployment, owner uses Search Console URL inspection/request indexing. Google chooses snippet text and recrawl timing; metadata cannot guarantee a particular snippet or remove brand confusion.

## Lighthouse mobile before / after

| Category | Baseline | Redesign |
|---|---:|---:|
| Performance | 51 | 52 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Reports: [before](lighthouse-before.json), [after](lighthouse-after.json), Lighthouse 12.8.2 using system Chromium and default mobile simulation. Speed Index improved 4.8s → 3.3s; LCP 4.6s → 4.7s; total blocking time 1,540ms → 1,580ms. Performance is **not** a passing production target: the local static audit server is uncompressed, and CPU throttling highlights Angular bootstrap cost. The after report flags approximately 40KiB unused JavaScript, 142KiB potential compression savings and 19KiB responsive-image savings. Re-measure on the approved production/static hosting configuration with compression; do not interpret the SEO score as a ranking or indexing guarantee. No production hosting change was made to improve these scores.
