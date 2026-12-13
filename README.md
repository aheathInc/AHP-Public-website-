# AFRONEOHEALTH public website

Standalone source for the public company website: https://www.afroneohealth.com/.
A-HEALTH staff operations and sign-in remain at https://afroneohealth.com/login.

This repository contains only the Angular public website exported from `AHP/apps/public-web`, including the latest local changes on 8 December 2026. It excludes staff/mobile apps, backend services, deployment secrets, dependency folders and generated builds. Exporting or pushing this repository does not deploy the website.

## Develop

Requires Node.js >=22.18 and pnpm 10.34.4.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The development preview runs at http://localhost:4200/. Staff sign-in links to the production staff portal; it is not implemented in this application.

## Build and verify

```sh
pnpm exec playwright install chromium
pnpm build
pnpm verify
node scripts/static-server.mjs dist/public-web/browser 4301
```

## Pages

The site has these pages: `/` (home), `/patients`, `/providers`, `/safety`, `/about`, `/faq` and `/news`, the article page `/news/post?slug=…`, the staff-only `/admin`, plus a `404.html` page for unknown addresses. Routes are listed in `src/app/app.routes.ts`, and page titles and headings in `PAGES` in `src/app/content/site-content.ts`. The build prerenders each page to its own `index.html` (for example `about/index.html`), so any static host serves them without rewrites: Vercel, Netlify, Cloudflare Pages, GitHub Pages or a plain web server. To add a page, add it to `PAGES` and `ROUTES`, create its component in `src/app/pages/`, and add it to the route table.

## News admin

News and announcements are stored in Supabase and managed at `/admin`. Setup steps are in [`supabase/README.md`](supabase/README.md). Until `src/app/content/news-config.ts` is filled in, the news page shows "No news yet" and the site makes no outside requests.

Alternatively set `CHROME_PATH` to an installed Chromium executable. The build generates metadata, compiles Angular, packages assets under `/public-site/`, and prerenders the single page with a build-time browser. This is a static DOM snapshot, not Angular SSR or hydration. The complete deploy artifact is `dist/public-web/browser/`, including its `index.html`, `public-site/`, `robots.txt` and `sitemap.xml`. Do not deploy raw `ng build` output: it omits the metadata/prerender steps.

## Content and assets

Approved description, mission, vision, navigation and production URLs are in `src/app/content/site-content.ts`. Approved founder material is in `founder.ts`. Photos, logos, self-hosted fonts and source/licence records are in `public/`. Generated metadata files are checked in; edit the constants and generator before rebuilding. Owner-approved copy is protected by exact-text checks.

The latest source removes unverified published placeholders without inventing contacts or claims. Staff login, provider availability limitations and healthcare safety distinctions remain. This public website does not collect patient data or connect to the clinical API.

## Review history

`review/` preserves historical design, accessibility, deployment and screenshot evidence. Older reports describe earlier designs, previous repository branches and superseded placeholder decisions; see `review/prototype-2026-12-04.md` for the published prototype update. Historical AHP commit IDs refer to the original monorepo, not this standalone repository. A fresh verification run overwrites its generated screenshots and check report. No new Lighthouse scores are implied by this export.

## Deployment boundary

Publish the static artifact to the public website host only. Do not replace the operational root, staff `/login`, `/bff`, API routing or Next.js assets. Production infrastructure is managed separately in AHP and is intentionally not included here. This repository contains no automatic production deployment workflow.
