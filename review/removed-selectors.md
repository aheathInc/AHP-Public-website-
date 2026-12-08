# Removed/replaced baseline CSS selectors

Baseline: d5a4776. The old monolithic stylesheet was replaced by global tokens and component-scoped CSS. Each selector below was compared to current styles; class names were searched in the new templates. Shared names may now be scoped to a different component. Baseline selector inventory remains in baseline-selectors.txt.

| Previous selector | Class names still referenced in source |
|---|---|
| `#service-miadi .service-photo img` | None / element selector replaced |
| `#service-ufuatiliaji .service-photo img` | None / element selector replaced |
| `#service-vipimo .service-photo img` | None / element selector replaced |
| `.button:hover` | button |
| `.care-mark` | None / element selector replaced |
| `.care-preview` | None / element selector replaced |
| `.care-strip` | None / element selector replaced |
| `.care-strip a` | None / element selector replaced |
| `.care-strip a::before` | None / element selector replaced |
| `.care-strip a:active` | None / element selector replaced |
| `.care-strip a:focus-visible` | None / element selector replaced |
| `.care-strip a:hover` | None / element selector replaced |
| `.care-strip a:hover::before` | None / element selector replaced |
| `.care-strip span:first-child` | None / element selector replaced |
| `.closing` | None / element selector replaced |
| `.closing .button` | button |
| `.closing h2` | None / element selector replaced |
| `.closing p` | None / element selector replaced |
| `.closing-action p` | None / element selector replaced |
| `.closing-copy>img` | None / element selector replaced |
| `.dot` | None / element selector replaced |
| `.faq details` | faq |
| `.faq details p` | faq |
| `.faq details:first-child` | faq |
| `.faq details[open] .faq-toggle` | faq |
| `.faq h2` | faq |
| `.faq summary` | faq |
| `.faq summary::-webkit-details-marker` | faq |
| `.faq-toggle` | None / element selector replaced |
| `.footer-brand img` | None / element selector replaced |
| `.footer-brand p` | None / element selector replaced |
| `.footer-information` | None / element selector replaced |
| `.founder-message blockquote` | None / element selector replaced |
| `.founder-message h2` | None / element selector replaced |
| `.founder-message>p` | None / element selector replaced |
| `.founder-portrait` | None / element selector replaced |
| `.founder-portrait img` | None / element selector replaced |
| `.founder-signature` | None / element selector replaced |
| `.founder-signature p` | None / element selector replaced |
| `.founder-statement` | founder-statement |
| `.founder-statement p` | founder-statement |
| `.founder-statement summary` | founder-statement |
| `.hero .actions` | hero, actions |
| `.hero .button` | hero, button |
| `.hero .hero-note` | hero |
| `.hero .photo-caption` | hero |
| `.hero .photo-caption strong` | hero |
| `.hero .text-link` | hero |
| `.hero-copy>p` | hero-copy |
| `.hero-note` | None / element selector replaced |
| `.hero-photo` | None / element selector replaced |
| `.hero-visual` | None / element selector replaced |
| `.hero-visual:before` | None / element selector replaced |
| `.how` | how |
| `.how .how-steps` | how |
| `.how .how-steps li` | how |
| `.how h2` | how |
| `.how h3` | how |
| `.how li` | how |
| `.how li p` | how |
| `.how ol` | how |
| `.how-heading>p` | how-heading |
| `.how-photo` | None / element selector replaced |
| `.how-steps h3` | None / element selector replaced |
| `.how-steps li` | None / element selector replaced |
| `.how-steps li:hover` | None / element selector replaced |
| `.how-steps p` | None / element selector replaced |
| `.image-tag` | None / element selector replaced |
| `.intro>.service-context` | intro |
| `.intro>h2` | intro |
| `.intro>p` | intro |
| `.journey h3` | journey |
| `.journey p` | journey |
| `.journey>div` | journey |
| `.light` | None / element selector replaced |
| `.menu` | None / element selector replaced |
| `.menu-line` | None / element selector replaced |
| `.menu[aria-expanded="true"] .bottom` | None / element selector replaced |
| `.menu[aria-expanded="true"] .middle` | None / element selector replaced |
| `.menu[aria-expanded="true"] .top` | None / element selector replaced |
| `.nav-action` | None / element selector replaced |
| `.nav-container` | None / element selector replaced |
| `.nav-container img` | None / element selector replaced |
| `.nav-container>a` | None / element selector replaced |
| `.photo-caption` | None / element selector replaced |
| `.photo-caption span:not(.care-mark)` | None / element selector replaced |
| `.photo-caption strong` | None / element selector replaced |
| `.preview-foot` | None / element selector replaced |
| `.preview-head` | None / element selector replaced |
| `.preview-intro` | None / element selector replaced |
| `.preview-intro h2` | None / element selector replaced |
| `.preview-intro>span` | None / element selector replaced |
| `.preview-label` | None / element selector replaced |
| `.provider-types` | None / element selector replaced |
| `.provider-types span` | None / element selector replaced |
| `.provider-visual>img` | None / element selector replaced |
| `.provider-visual>p` | None / element selector replaced |
| `.providers .section-label` | providers |
| `.providers p` | providers |
| `.section-label` | None / element selector replaced |
| `.service-list` | None / element selector replaced |
| `.service-list article` | None / element selector replaced |
| `.service-list article:focus-visible` | None / element selector replaced |
| `.service-list article:hover` | None / element selector replaced |
| `.service-list article:nth-child(2)` | None / element selector replaced |
| `.service-list article:nth-child(3)` | None / element selector replaced |
| `.service-list article:nth-child(4)` | None / element selector replaced |
| `.service-list article>span:last-child` | None / element selector replaced |
| `.service-list h3` | None / element selector replaced |
| `.service-list p` | None / element selector replaced |
| `.service-number` | None / element selector replaced |
| `.service-photo` | None / element selector replaced |
| `.service-photo img` | None / element selector replaced |
| `.service-photo:after` | None / element selector replaced |
| `.service-symbol` | None / element selector replaced |
| `.site-footer` | site-footer |
| `.site-footer nav` | site-footer |
| `.site-footer nav a` | site-footer |
| `.site-footer span` | site-footer |
| `.site-header .menu` | site-header |
| `.site-header .nav-action` | site-header |
| `.site-header nav` | site-header |
| `.site-header nav.open` | site-header, open |
| `.skip` | None / element selector replaced |
| `.skip:focus` | None / element selector replaced |
| `.step-number` | None / element selector replaced |
| `.step-symbol` | None / element selector replaced |
| `.text-link` | None / element selector replaced |
| `.text-link:hover` | None / element selector replaced |
| `.vision h2` | vision |
| `/* Care navigation: luminous glass edge with bounded interaction feedback. */
.care-strip` | None / element selector replaced |
| `/* Closing invitation and footer: shared alignment` | None / element selector replaced |
| `/* Distinct organisation vision and personal founder statement. */
.vision` | vision |
| `/* Founder statement supplied by AFRONEOHEALTH. */
.founder` | founder |
| `/* Human Care public-site photographic composition. */
:root` | None / element selector replaced |
| `/* Keep subjects clear: restrained edge fades and image-specific framing. */
.service-photo` | None / element selector replaced |
| `/* Motion is progressive enhancement: content remains visible without animation. */
.hero-copy` | hero-copy |
| `/* Photographic cards: fade imagery into the existing surface palette. */
.service-list article` | None / element selector replaced |
| `/* Sequential onboarding and a focused question list. */
.how` | how |
| `/* Stage 1: navigation and hero layout; existing palette and type retained. */
.site-header` | site-header |
| `/* Stage 2: service navigation and information grouping. */
.care-strip` | None / element selector replaced |
| `details` | None / element selector replaced |
| `details p` | None / element selector replaced |
| `footer p` | None / element selector replaced |
| `footer span` | None / element selector replaced |
| `from` | None / element selector replaced |
| `h1 span` | None / element selector replaced |
| `header` | None / element selector replaced |
| `nav.open` | open |
| `quieter hierarchy. */
.closing` | None / element selector replaced |
| `summary:focus-visible` | None / element selector replaced |
| `to` | None / element selector replaced |
