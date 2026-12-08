# Public website prototype implementation — 4 December 2026

Scope: apps/public-web only. Local preview: http://localhost:4301. No production deployment or server configuration changes.

## Reference comparison
- Desktop utility strip and white navigation: matches layout; unverified contact details remain visible bracketed placeholders.
- Desktop navy hero and overlapping Start here panel: matches structure; existing approved illustrative photo replaces the reference photo placeholder.
- Mobile white hero, pill action, photo and four pastel shortcuts: matches structure; full official description is retained below the shortcuts.
- Founder: portrait and approved statement retained in the reference position; keyboard-operable full statement disclosure retained.
- Platform: twelve-cell grid matches desktop reference and stacks responsively.
- Patients: two-column text/photo layout matches; approved illustrative image used.
- Providers: pale full-width band and four cards match.
- Safety: six-cell grid matches; payment-status clarification retained beneath it.
- About: company introduction and adjoining teal Mission/navy Vision panels match. Official copy unchanged.
- FAQs: two-column layout with accessible disclosures matches; emergency guidance remains visible.
- Contact: navy two-column panel matches; contact details await verification.
- Footer: four columns match; existing staff sign-in URL preserved.

## Verification
Production build passes; prerendered output: dist/public-web/browser/index.html.
Bundle: 167.32 kB raw, 46.11 kB estimated transfer.
Verification passes: exact official text and metadata, all link destinations/anchors, 161 viewport widths from 320–1920 without horizontal overflow, mobile focus trap/Escape/focus return/body lock, keyboard disclosures and skip link, reduced motion, 200% zoom and text enlargement, images, no-JavaScript readable copy, sitemap/robots/favicon assets, contrast, no browser errors or failed/third-party requests.
Screenshots: review/screenshots/{360,390,768,1024,1440}.png. Detailed results: check-results.json.
No new Lighthouse run: no new Lighthouse score claimed.

The design detector flagged intentional prototype-specific sizes, radii, border accents and retained Open Sans. Its image warnings concern dynamic asset bindings; browser verification confirms all rendered images load. Existing unused Prevention/How components are retained rather than deleting source content. The #how anchor is retained in the patient journey copy.

## Published release
Owner subsequently requested deployment and removal of all published placeholders. Unverified contact/phone/address/legal/download placeholders and the unverified contact section were removed; approved photographs and founder content remain. No contact details were invented. The plain app release-availability explanation remains.

Published to https://www.afroneohealth.com/ using release `20261204T1236Z-prototype`. Static artifact SHA256: `eb0c8a88225a95295f078359515b38666794282e818acad4554684cb40ed0c80`. Final build 164.49 kB raw / 45.51 kB estimated transfer. Final verification passes including no placeholders in prerendered HTML. Public served HTML matches the built artifact byte-for-byte; robots/sitemap and staff login return HTTP 200. No containers, secrets, database, staff source or proxy configuration changed. Source changes remain local; static artifact was uploaded directly, not deployed from GitHub.

Previous release retained: `releases/20261203T084619Z-www`. Rollback on the server:
```sh
cd /home/ubuntu/ahp-public
ln -s releases/20261203T084619Z-www current.rollback
mv -Tf current.rollback current
```
