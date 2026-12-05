# PRYONX Website — Phase 1 Audit

**Date:** 2026-12-05 · **Scope:** codebase + live meta/structure · **Method:** full source inspection of all 10 pages, components, data files, and build output. Real-browser screenshots could not be captured in this environment; visual findings are derived from the exact Tailwind tokens, colors, fonts, and layout code that renders.

---

## 0. Verified facts

- **Products on site (verified from `src/data/site-data.ts`):** AI Call Agent, YouDoc, Zero Cloud, Meeting Analyzer Note Maker — 4 products, matches the brief.
- **Rendering:** pure client-side SPA. `curl http://localhost:5173/` returns `<div id="root"></div>` with **zero page content** — crawlers, link previews' text extractors, and no-JS users see an empty page. Confirmed JS-only.
- **Meta today:** `<title>` = `PRYONX | Custom AI Solutions & AI Automation`; `og:title`/`twitter:title` match it (the earlier duplicate "Products" OG tags were already removed). Per-route titles are injected client-side by `SeoSync` — invisible to crawlers that don't run JS.
- **og-image.png:** 1407×768 — wrong aspect for link previews (target 1200×630).
- **og:locale:** `en_IN`; domain `pryonx.in` — mismatched with stated target markets (US/EU/AU/Gulf).
- **theme-color:** `#0a0a1a` but the real page background is `#050A14` (`pryonx-dark-bg`) — they disagree.
- **meta description:** generic services copy; never mentions offline operation, on-premises, or one-time purchase.
- **Structured data:** Organization + Person + ProfilePage + WebSite JSON-LD present. **No Product schema, no Offer/pricing.**
- **sitemap.xml:** 9 URLs, all valid routes. robots.txt fine. canonical present (hardcoded `/` only in HTML; SeoSync updates it client-side).
- **Images:** logo.png 270 KB PNG, founder photo 149 KB JPG — no WebP/AVIF, no responsive sizes.
- **JS bundle:** ~436 KB (131 KB gzip) main chunk + lazy chatbot — heavy for a brochure site.
- **JSON-LD `dateModified`:** `2026-10-30` — stale.
- **Buzzword scan:** clean — no "revolutionize/seamless/next-gen/unlock/empower/cutting-edge" remains after the refactor. Emoji-as-icons removed from copy.
- **Fake proof:** none remains — stats strip, testimonials, and invented numbers were removed in the refactor. Good.

---

## 1. Structure audit (section order per page)

| Page | Sections in order | Template-pattern flag |
|---|---|---|
| Home | Hero → capability strip → Intro (4 icon cards) → Services grid (5 cards) → Voice Agent split+sim → "What we can build" (12 icon tiles) → Automation sim → Process (6 cards) → Why PRYONX (6 cards) → Founder card → Founding Clients → Tech (3 cards) → Products (4 cards) → CTA | **High** — seven separate card-grid sections; hero still centered gradient-style |
| Services | Hero → 6 alternating split sections (icon+text vs "What it solves" card) → CTA | Medium — repeats identical split pattern 6× |
| Products | Hero → 2×2 product cards → CTA | Low |
| Solutions | Hero → ROI calculator → 6 category sections × 2 cards each → CTA | Medium — card grids repeat |
| How We Work | Hero → philosophy block → 6 process cards → 4 differentiator cards → CTA | Medium |
| About | Hero → 4 philosophy cards → 5 value cards → beliefs list → founder → CTA | Medium |
| Team | Hero → founder profile → CTA | Low |
| Contact | Hero → 2 cards (form CTA + contact details) | Low |
| Privacy | Hero → policy sections | Low |

**Verdict:** the refactor removed the worst clichés but the site still runs the same playbook on every page: eyebrow → headline → sub → card grid(s) → CTA. Home has **seven** card grids. It reads "well-made template" rather than "designed product".

## 2. Visual audit

- **Fonts:** Space Grotesk (display) + Inter (body) — 2 typefaces, acceptable pairing.
- **Colors:** `#050A14` bg, `#0F172A`/`#1E293B` surfaces, accents red `#E63946`, cyan `#00B4D8`, teal `#2A9D8F`, blue `#1D3557`. **Four accent colors** — brief demands ONE accent + neutrals.
- **Effects still present:** particle canvas on Home hero + SplashScreen (rotating rings, progress bar, glowing logo, drop-shadow pulses); `blur-[110px]` orbs were removed from inner pages but splash still has them; gradient text on splash headline; `bg-clip-text` gradients gone elsewhere.
- **Radii:** everything `rounded-xl`/`rounded-2xl`/`rounded-full` — consistent but unvarying.
- **Shadows:** mostly removed; `shadow-2xl` remains on Team photo, simulators.
- **Icons:** Lucide line icons — consistent set, good.

## 3. Copy audit

Remaining weak lines (post-refactor):
- Hero sub: "PRYONX designs and builds AI systems around a specific business problem" — describes *us*, not what the buyer gets.
- "Software we build and sell ourselves — not just client work." — insider framing.
- Product descriptions improved but still lack: what it does concretely, OS/platform, what's included, price.
- **Missing entirely:** pricing/buying model (one-time purchase claim is *nowhere* on the site), system requirements, supported models/hardware, security/data-flow explanation, demo/screenshot assets, per-product pages, Terms page.
- Headline rule check: most headlines now state function, but none lead with the differentiators (offline / no external APIs / one-time purchase).

## 4. Content gaps

| Gap | Severity |
|---|---|
| No pricing or "how buying works" anywhere | Critical — brief's core promise (one-time purchase) is absent |
| No per-product pages (only anchor cards) | Critical |
| No security/data-flow page explaining offline model | Critical |
| No product screenshots/demo assets | Critical |
| No system requirements / supported models / OS | High |
| No Terms of Service | Medium |
| Contact = external Google Form only; no support email surfaced per-product | Medium |
| Locale/domain mismatch for target markets | High (SEO) |

## 5. Technical audit

| Check | Status |
|---|---|
| SSR/prerender | ❌ empty `#root` to crawlers — **worst issue** |
| Title/meta consistency | ⚠️ consistent per-route *only after JS runs*; static HTML is homepage-only |
| OG image | ❌ 1407×768, needs 1200×630 per page |
| Canonical | ⚠️ JS-updated; static HTML canonical is `/` on every route |
| Sitemap/robots | ✅ present, valid |
| JSON-LD | ⚠️ good base; missing Product/Offer schema; stale dateModified |
| hreflang | ❌ absent |
| Images | ❌ PNG/JPG only, oversized (270 KB logo) |
| Bundle | ⚠️ 436 KB main chunk |
| A11y | ✅ skip link, focus-visible, Escape menu, reduced-motion via Reveal; keyboard nav of card grids untested at scale |
| Contrast | ⚠️ `gray-400` on `#050A14` ≈ 7:1 OK; `gray-500` small text ≈ 4.6:1 borderline AA |
| Console errors / broken links | ✅ none found in build; all anchors resolve |

*(Lighthouse not runnable here — estimated: Performance ~75-85 (JS weight, canvas), SEO ~70 (client-rendered), A11y ~90.)*

## 6. Scores (1–10)

| Area | Score |
|---|---|
| Structure | 6 |
| Visual design | 6 |
| Copy | 6 |
| Content completeness | 3 |
| Technical/SEO | 4 |
| Accessibility | 8 |
| Performance | 6 |
| **Overall** | **5.5** |

## 7. Ranked top-15 changes

1. **Prerender the SPA** (`vite-plugin-prerender` or `react-snap`) so every route ships real HTML — fixes empty-crawler issue everywhere. `vite.config.ts` + build.
2. **Add pricing/buying-model content** — new `/pricing` (or section) explaining one-time purchase, what's included, how to buy. `site-data.ts`, new page, nav/footer.
3. **One product page per product** (`/products/ai-call-agent` etc.) with placeholders for screenshots, OS/hardware, included items. New routes + page template.
4. **Security/data-flow page** (`/security`) with the offline diagram: customer machine → local model → no external API. New page + inline SVG diagram.
5. **Fix meta system**: per-route static meta is impossible in SPA — solve via prerender + correct `theme-color` `#050A14`, `og:locale` → `en_US`, add `hreflang`, update `dateModified`. `index.html`, `seo.ts`.
6. **Reduce to ONE accent color** (recommend cyan `#00B4D8`; red only for logo/primary CTA) — recolor product tags to neutral. `tailwind.config.js`, `site-data.ts` color fields, section files.
7. **1200×630 OG images** — one default + per-page. `public/`, `index.html`, `seo.ts`.
8. **Kill remaining motion noise**: particles on hero, splash rings/progress/glow → static logo fade. `Hero.tsx`, `SplashScreen.tsx`, delete `ParticleBackground`/`useParticles` if unused.
9. **Break the card-grid monotony on Home**: convert 2–3 grids to split/table/text-led layouts (e.g., process → numbered table, products → split rows). `src/sections/*`.
10. **Image optimization**: logo + founder photo → WebP/AVIF, sized variants, `loading="lazy"` below fold. `src/assets`, `Navigation.tsx`, `Footer.tsx`, `Founder.tsx`, `Team.tsx`.
11. **Terms of Service page** + footer link. New page, `Footer.tsx`, `sitemap.xml`.
12. **Product/Offer JSON-LD** once pricing is real; add `dateModified` refresh. `index.html`, `seo.ts`.
13. **Copy pass v2**: headlines lead with offline/no-API/one-time-purchase; add concrete "what you get" lines per product. `site-data.ts`, section files.
14. **Slim the JS bundle**: lazy-load simulators + chatbot already partial; consider route-level `React.lazy` for inner pages. `App.tsx`.
15. **Domain/locale decision**: recommend `pryonx.com` (or keep `.in` + `en` default) — needs owner input; update canonical/OG/sitemap consistently either way. `seo.ts`, `index.html`, `sitemap.xml`, `vercel.json`.

## 8. Conflicts to resolve with owner

- **Accent color:** this brief says ONE accent; earlier you chose "keep multi-color". Phase 2 assumes ONE accent (cyan) per this brief — confirm.
- **Motion:** brief says no particles; you previously asked for them. Phase 2 removes them — confirm.
- **Contact:** brief wants real contact details; site currently routes everything to a Google Form (your earlier choice). Phase 2 keeps the Form but surfaces email/phone directly.
- **Pricing numbers, screenshots, system requirements, supported models, company legal details:** all `[NEEDS REAL DATA]` — collected in `TODO-FOR-OWNER.md`.
