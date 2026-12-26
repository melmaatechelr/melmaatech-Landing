# 07 — Technical SEO Audit

Baseline audit executed on 2026-12-26 against the existing repository (including pre-existing uncommitted work, preserved intact) and local production build `dist/`.

## Summary of Findings

| Severity | Finding | Location | Status |
| --- | --- | --- | --- |
| **P1** | Prerendered HTML contained hidden `opacity:0` inline styles from Framer Motion (`/` = 31, `/careers` = 34, `/contact` = 21, `/platforms` = 12, `/trainings` = 12, `/trainings/industrial-training-may-2027` = 12) | `ServicesSection.tsx`, `About.tsx`, `Footer.tsx`, `Careers.tsx`, `Contact.tsx` | **Resolved** (`initial={false}` across SSR sections) |
| **P1** | Render-blocking CSS `@import` for Google Fonts delayed font discovery behind stylesheet parsing | `src/index.css` | **Resolved** (moved to `<link rel="stylesheet">` in `index.html`) |
| **P1** | Third-party Cal.com embed (`getCalApi`) loaded eagerly on mount on every page | `src/components/layout/Header.tsx` | **Resolved** (deferred to interaction intent or `requestIdleCallback`) |
| **P1** | Non-crawlable `window.location.href` buttons on `/contact` Quick Actions & `/404` Home button | `src/pages/Contact.tsx`, `src/pages/NotFound.tsx` | **Resolved** (converted to `<Link>` anchors) |
| **P1** | `404.html` retained homepage `og:title`, `og:description`, `og:url`, and `twitter:title` | `scripts/prerender-seo-pages.mjs` | **Resolved** (clean 404 metadata, `og:url` removed) |
| **P2** | NAP inconsistency across `index.html`, `Footer.tsx`, and `Contact.tsx` (missing street address in Footer, missing postal code `534001` in Contact) | `Footer.tsx`, `Contact.tsx`, `src/lib/site.ts` | **Resolved** (centralized `business` config) |
| **P2** | Tracking query parameter `?igsh=...` on Footer Instagram URL conflicted with clean `sameAs` URL | `Footer.tsx` | **Resolved** (uses `business.sameAs[1]`) |
| **P2** | Missing `BreadcrumbList` & visible breadcrumbs on `/careers` and `/contact`; missing `ContactPage` / `ProfessionalService` / `WebPage` / `CollectionPage` JSON-LD | `src/lib/site.ts`, `Careers.tsx`, `Contact.tsx` | **Resolved** |
| **P2** | `Organization` and `WebSite` schemas duplicated manually between `index.html` and `src/lib/site.ts` | `scripts/prerender-seo-pages.mjs` | **Resolved** (prerender injects single source of truth from `src/lib/site.ts`) |
| **P2** | Unoptimized JPEGs (`aboutbgm.jpeg` 65.7 KB, `shaikcharuk.jpg` 56.9 KB) and missing `width`/`height` on founder portrait | `About.tsx`, `optimize-images.mjs`, `public-files.json` | **Resolved** (`aboutbgm-640.webp` 57 KB, `shaikcharuk-512.webp` 16 KB) |
| **P2** | Generic image alt text in homepage training slider (`Training program showcase 1`) & mismatched intrinsic dimensions (`600x400` on 16:9) | `src/components/Training.tsx` | **Resolved** |
| **P2** | Heading hierarchy skip (`<h4>`) inside `Footer.tsx` | `src/components/Footer.tsx` | **Resolved** (`<h2>`) |
| **P2** | Missing `Disallow: /api/` in `robots.txt` and missing security/cache headers in `vercel.json` | `scripts/site-assets.mjs`, `public/robots.txt`, `vercel.json` | **Resolved** |
| **P3** | Missing `twitter:image:alt` in base `index.html` and `og:locale` in runtime `seo.ts` | `index.html`, `src/lib/seo.ts` | **Resolved** |
| **P3** | Missing direct site-wide footer link to Industrial Training and missing service-card enquiry links | `Footer.tsx`, `ServicesSection.tsx`, `About.tsx` | **Resolved** |
| **P3** | Unused `@next/font` dependency present in `package.json` | `package.json` | Documented (left untouched to avoid unnecessary lockfile churn) |
| **P3** | Missing public Privacy Policy / Terms / Cookie Policy pages | Site-wide | Documented as owner-action (do not invent legal policies) |
| **P3** | Legacy/temp file `vite.config.ts.timestamp-1790910682153-5fce233c07139.mjs` exists locally (gitignored) | Repo root | Documented (no functional impact) |

## Items Confirmed Healthy at Baseline (Preserved)

- Canonical host `https://www.melmaatech.in` across `seo-pages.json`, sitemap, canonicals, OG URLs, and hosting redirects.
- Permanent 301 redirects for `melmaatech.in` -> `www.melmaatech.in` and legacy training paths -> `/trainings/industrial-training-may-2027`.
- `publicDir: false` allowlist blocking unrelated large files from entering `dist/`.
- Genuine noindex `/404.html` without canonical tag.
- No fake ratings, reviews, student counts, or misleading form-submission claims.
