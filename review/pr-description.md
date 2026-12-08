# Public website: approved content, Angular sections and crawlable HTML

The production host currently opens the staff login, while the public company site existed only as untracked local sources. This branch first preserves that source as baseline `d5a4776`, then refactors and redesigns the public Angular site to explain AFRONEOHEALTH and A-HEALTH using the owner's exact description, mission and vision.

The result uses the supplied dark hero/nav, patient bento, editorial steps, mission/vision band and footer; retains approved brand assets; and visibly marks contact/legal/download material as unapproved; the subsequently approved founder photograph and statement are rendered. It adds accessible disclosures/mobile navigation, centralized metadata, namespaced assets and build-time static HTML. It does not deploy or modify staff-web, authentication, API, database or server files.

Validation and screenshots: `apps/public-web/review/README.md`, `check-results.json`, `axe-results.json`, and `screenshots/{360,390,768,1024,1440}.png`. Build, exact wording, responsive, keyboard, contrast and crawlability checks are included. Deployment and rollback proposal: `docs/public-website-deployment.md`.

Owner decisions remain: public root routing/canonical, title/OG approval and replacement of remaining bracketed content. Staff login indexing belongs in a separate ticket. Google controls snippets and re-index timing.

Suggested PR base: `ui/patient-remaining-batch-4` at `0c7c065` (this branch inherits that history; its new changes are public-web plus the requested deployment document). Alternatively cherry-pick the public-only commit series onto the agreed integration branch, without dropping the baseline commit. Do not merge unrelated working-tree edits.
