import { writeFile } from "node:fs/promises";
import {
  DESCRIPTION,
  PUBLIC_URL,
  TITLE_OPTIONS,
  ASSETS,
  ROUTES,
} from "../src/app/content/site-content.ts";
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const title = TITLE_OPTIONS[0];
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AFRONEOHEALTH",
  url: PUBLIC_URL,
  logo: new URL(`${ASSETS}brand/symbol_full_colour.svg`, PUBLIC_URL).href,
  description: DESCRIPTION,
};
await writeFile(
  "src/index.html",
  `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><title>${escape(title)}</title><base href="/">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${escape(DESCRIPTION)}">
<link rel="canonical" href="${PUBLIC_URL}">
<meta property="og:type" content="website"><meta property="og:locale" content="en_GB"><meta property="og:site_name" content="AFRONEOHEALTH · A-HEALTH">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(DESCRIPTION)}">
<meta property="og:url" content="${PUBLIC_URL}"><meta property="og:image" content="${new URL(`${ASSETS}brand/social-preview.jpg`, PUBLIC_URL).href}">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A-HEALTH, a platform by AFRONEOHEALTH">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(DESCRIPTION)}"><meta name="twitter:image" content="${new URL(`${ASSETS}brand/social-preview.jpg`, PUBLIC_URL).href}">
<meta name="twitter:image:alt" content="A-HEALTH, a platform by AFRONEOHEALTH">
<meta name="theme-color" content="#0B2642">
<link rel="icon" href="${ASSETS}brand/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="${ASSETS}brand/favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="${ASSETS}brand/app-icon-180.png">
<link rel="preload" href="${ASSETS}fonts/open-sans/OpenSans-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ASSETS}fonts/open-sans/OpenSans-ExtraBold.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${JSON.stringify(organization).replaceAll("<", "\\u003c")}</script>
</head><body><app-root></app-root></body></html>\n`,
);
await writeFile(
  "public/robots.txt",
  `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${new URL("sitemap.xml", PUBLIC_URL).href}\n`,
);
await writeFile(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${ROUTES.map((r) => `<url><loc>${new URL(r, PUBLIC_URL).href}</loc></url>`).join("")}</urlset>\n`,
);
