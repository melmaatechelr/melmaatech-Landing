# 11 — Performance & Core Web Vitals Report

*All figures below are measured locally from `dist/` and Vite build output on 2026-12-26. Laboratory Lighthouse scores and real-user CrUX field metrics require live browser/deployment execution and are marked **Not Measured**.*

## Key Optimizations Implemented

1. **Removed render-blocking CSS font `@import`** (`src/index.css` → `<link rel="stylesheet">` in `index.html`), eliminating a sequential CSS → Fonts network waterfall.
2. **Deferred third-party Cal.com embed initialization** (`src/components/layout/Header.tsx`) until first interaction intent (`pointerenter`, `focusin`, `click` on `[data-cal-link]`) or browser idle (`requestIdleCallback` with 4s timeout), removing third-party JS from initial page load / TBT / INP.
3. **Eliminated hidden `opacity:0` prerendered content** across all 6 routes (including mobile hamburger icon), ensuring immediate visible paint before JavaScript hydration.
4. **Modernized remaining JPEG assets to WebP with explicit dimensions:**
   - `aboutbgm.jpeg` (65.7 KB) → `aboutbgm-640.webp` (57 KiB, explicit `width="640" height="640"`)
   - `shaikcharuk.jpg` (56.9 KB) → `shaikcharuk-512.webp` (16 KiB — **~72% smaller**, explicit `width="512" height="512"`)
   - Updated `Training.tsx` slider dimensions to `1280x720` matching intrinsic aspect ratio.
5. **Immutable edge caching** added in `vercel.json` (`Cache-Control: public, max-age=31536000, immutable` for `/assets/*`).

## Measured Local Build Output (`dist/`)

| Metric | Baseline (Before) | Final (After) |
| --- | --- | --- |
| Total published files | 53 | 55 |
| Total `dist/` size | ~2,630 KB | 2,620.0 KB |
| JS bundle total | 626.6 KB (raw, gz split) | 626.6 KB (raw) |
| CSS bundle | 106.65 kB (18.06 kB gzip) | 107.39 kB (18.12 kB gzip) |
| Images total | — | 1,421.4 KB |
| HTML total (6 routes + 404) | — | 465.2 KB |
| `aboutbgm` image | 65.7 KB JPEG | 57 KiB WebP |
| `shaikcharuk` portrait | 56.9 KB JPEG | 16 KiB WebP (−72%) |
| `opacity:0` SSR inline styles (all routes) | 31 / 34 / 21 / 12 / 12 / 12 | **0 / 0 / 0 / 0 / 0 / 0** |
| Largest single JS chunk | `ui-*.js` 171.54 kB (55.29 kB gzip) | `ui-*.js` 171.54 kB (55.29 kB gzip) |
| Core entry chunk (`index-*.js`) | 154.68 kB (48.62 kB gzip) | 161.05 kB (50.52 kB gzip) |

## Core Web Vitals & Lighthouse Status

| Metric | Target | Status |
| --- | --- | --- |
| LCP | ≤ 2.5 s | Not Measured (verify post-deploy via PageSpeed Insights / CrUX) |
| INP | ≤ 200 ms | Not Measured (verify post-deploy via PageSpeed Insights / CrUX) |
| CLS | ≤ 0.1 | Not Measured (explicit image dimensions added to reduce risk) |
| Lighthouse Performance / Accessibility / Best Practices / SEO | 95+ practical target | Not Measured (no headless browser/Lighthouse runner in local sandbox) |

## Future Performance Opportunity

- Replace `framer-motion` (137 kB raw / 43.9 kB gzip) with lightweight CSS transitions on static marketing sections if PageSpeed Insights flags unused JS after deployment.
