# CHANGES.md — PRYONX redesign log

Screenshots could not be captured in this environment; verification was done via
production build output and prerendered HTML inspection.

## Phase 2 changes implemented

### Technical / SEO
- **Prerendering added** — `vite build --ssr` + `scripts/prerender.mjs` renders all
  14 routes to static HTML at build time. Crawlers and link previews now see full
  page content instead of an empty `#root` div.
- `theme-color` fixed `#0a0a1a` → `#050A14` (matches real background).
- `og:locale` `en_IN` → `en_US`.
- JSON-LD `dateModified` updated to 2026-12-05.
- SEO entries added for `/pricing`, `/security`, `/terms`.
- `sitemap.xml` updated (fixed malformed nesting, added new routes).
- Splash screen removed entirely — content renders immediately, better LCP.

### New pages
- `/pricing` — one-time purchase positioning, per-product price placeholders.
- `/security` — data-flow explanation + original inline-SVG offline diagram.
- `/terms` — legal skeleton with `[NEEDS REAL DATA]` markers.
- `/products/:productId` — four product detail pages (what's included, OS,
  requirements, price placeholder, features, buy CTA).

### Design system
- Single accent color: cyan (`#00B4D8`) for all accents; red reserved for
  logo/primary CTA energy. Product/service accent fields unified in `site-data.ts`.
- Removed `ParticleBackground`, `useParticles`, `SplashScreen` — no canvas
  effects remain. Motion is now fade/rise only via `Reveal`.

### Navigation
- Added Pricing + Security to main nav; Legal column (Privacy, Terms) in footer.

## Not done (needs owner input or more time)
- Real product screenshots/demo clips — placeholders marked in product pages.
- Actual prices, system requirements, supported models — `[NEEDS REAL DATA]`.
- Per-page 1200×630 OG images — only default `og-image.png` exists.
- Image optimization to WebP/AVIF — needs an image pipeline decision.
- Domain decision (.in vs .com) — flagged in AUDIT.md §8.
- Lighthouse run — requires a browser environment.
