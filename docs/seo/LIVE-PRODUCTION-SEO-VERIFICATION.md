# Live Production SEO Verification — `https://www.melmaatech.in`

**Audit timestamp:** 2026-12-26T13:29:28Z (independent HTTP/header/HTML/asset/bot audit)  
**Hosting observed:** Vercel (`server: Vercel`, Brotli `br` compression, HSTS `max-age=63072000`)  
**Scope note:** Live HTTP fetches, headers, redirect tracing, HTML parsing, JSON-LD parsing, asset checks, external link checks, and AI crawler `User-Agent` checks were executed directly against production. **Rendered browser verification (`chrome_devtools` MCP unavailable in session), Google PageSpeed Insights (HTTP 429 daily quota exceeded), and Search Console/GA4 dashboards (no account access) could NOT be executed and are explicitly marked Not Measured / Pending Manual Action.**

---

## Executive Summary

| Metric | Result |
| --- | --- |
| Total URLs discovered & probed | **52** (6 public routes + 10 redirect/variant/404/API URLs + 4 metadata files + 27 assets + 5 exposed-file checks; plus 7 external/companion links & 5 bot User-Agent probes) |
| Total primary pages tested | **6 / 6** return `200 OK` on `https://www.melmaatech.in` |
| Passed checks (live HTTP/HTML/assets/security) | All core SEO, canonical, metadata, JSON-LD, sitemap, robots, 404, asset, companion-link, and exposure checks passed |
| Confirmed issues found | **4 minor/medium repo-level findings (all FIXED locally; NOT yet redeployed)** + **1 minor Vercel edge redirect chain** |
| Critical (P0) issues | **0** |
| Production readiness verdict | **B — Live & healthy; deploy 4 small repository fixes in next release** |

---

## 1. Live Public Routes Matrix

| Route | HTTP | Final URL | TTFB | Bytes (raw) | Title (len) | Desc (len) | Canonical | Robots | H1 Count | Heading Skips | `opacity:0` | JSON-LD Blocks (`@type`) | Legacy Hits | Missing Alt / Dims |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | `200` | `https://www.melmaatech.in/` | 333 ms (HIT) | 117,402 | 57 chars | 144 chars | Exact match | `index, follow` | 1 | None | 0 | 3 (`Organization`, `WebSite`, `WebPage`) | None | 0 / 0 |
| `/platforms` | `200` | `https://www.melmaatech.in/platforms` | 28 ms (HIT) | 41,576 | 57 chars | 158 chars | Exact match | `index, follow` | 1 | None | 0 | 5 (`Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList`, `ItemList`) | None | 0 / 0 |
| `/trainings` | `200` | `https://www.melmaatech.in/trainings` | 21 ms (HIT) | 66,497 | 53 chars | 153 chars | Exact match | `index, follow` | 1 | None | 0 | 4 (`Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList`) | None | 0 / 0 |
| `/trainings/industrial-training-may-2027` | `200` | `https://www.melmaatech.in/trainings/industrial-training-may-2027` | 243 ms (MISS) | 105,337 | 62 chars | 153 chars | Exact match | `index, follow` | 1 | None | 0 | 5 (`Organization`, `WebSite`, `WebPage`, `Course`, `BreadcrumbList`) | None | 0 / 0 |
| `/careers` | `200` | `https://www.melmaatech.in/careers` | 29 ms (HIT) | 79,879 | 45 chars | 154 chars | Exact match | `index, follow` | 1 | None | 0 | 4 (`Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList`) | None | 0 / 0 |
| `/contact` | `200` | `https://www.melmaatech.in/contact` | 25 ms (HIT) | 58,263 | 43 chars | 149 chars | Exact match | `index, follow` | 1 | **`h1 -> h3` ("Email Us")** *(fixed in repo)* | 0 | 5 (`Organization`, `WebSite`, `ContactPage`, `ProfessionalService`, `BreadcrumbList`) | None | 0 / 0 |

Additional verified live HTML checks on all 6 routes:
- Open Graph (`og:title`, `og:description`, `og:url`, `og:image`, `og:locale=en_IN`) & Twitter (`summary_large_image`, `twitter:image`, `twitter:image:alt`): **PASS**
- Google Fonts loaded via `<link rel="stylesheet">` (no CSS `@import`): **PASS**
- Verified NAP (`3D-5-1/6, Western Street, Near LBC School` + `534001`): **PASS** on all 6 routes
- Program comparison `<table>` on `/trainings`: **PASS**
- Internal links: Every route links to all 6 canonical routes (**0 orphans**)
- Third-party analytics tags (GA4/GTM/Clarity/Hotjar/Plausible): **None loaded** (matches repo config)
- JSON-LD parse errors: **0** across all 26 script blocks

---

## 2. Redirects, Canonical Variants, Dynamic Route, 404 & API

| Tested URL | Result | Hop Chain |
| --- | --- | --- |
| `http://melmaatech.in/` | `200` | **2 hops:** `308 -> https://melmaatech.in/` → `308 -> https://www.melmaatech.in/` *(Vercel edge default)* |
| `https://melmaatech.in/` | `200` | 1 hop: `308 -> https://www.melmaatech.in/` |
| `https://melmaatech.in/trainings` | `200` | 1 hop: `308 -> https://www.melmaatech.in/trainings` |
| `http://www.melmaatech.in/` | `200` | 1 hop: `308 -> https://www.melmaatech.in/` |
| `https://www.melmaatech.in/trainings/` | `200` | 1 hop: `308 -> /trainings` |
| `https://www.melmaatech.in/trainings/industrial-training-november-2026` | `200` | 1 hop: `308 -> https://www.melmaatech.in/trainings/industrial-training-may-2027` |
| `https://www.melmaatech.in/trainings/industrial-training-november-2027` | `200` | 1 hop: `308 -> https://www.melmaatech.in/trainings/industrial-training-may-2027` |
| `https://www.melmaatech.in/contact?interest=industrial-training` | `200` | Direct `200 OK` (dynamic query form route) |
| `https://www.melmaatech.in/does-not-exist-seo-audit-404` | **`404`** | Genuine HTTP 404; `<title>Page not found | Melmaa Tech</title>`, `robots=noindex, nofollow`, no canonical, no `og:url` |
| `https://www.melmaatech.in/api/enquiries` | `200` | `Cache-Control: no-store`, body `{"enabled":false}` (webhook unconfigured; no secrets exposed) |

---

## 3. Metadata Files, Assets, External Links & Exposure Checks

- **`/sitemap.xml`:** `200 OK`, `application/xml`, `Cache-Control: public, max-age=3600, must-revalidate`, 486 bytes, exact 6 canonical URLs matching repo config.
- **`/robots.txt`:** `200 OK`, `text/plain; charset=utf-8`, `Cache-Control: public, max-age=3600, must-revalidate`, contains `Allow: /`, `Disallow: /api/`, and `Sitemap: https://www.melmaatech.in/sitemap.xml`.
- **`/site.webmanifest` & `/browserconfig.xml`:** Both `200 OK` with exact expected contents.
- **All 27 allowlisted `/assets/*` files:** **27 / 27 returned `200 OK`**, including `melmaa-social.png` (65,478 B), `training-social.png` (63,540 B), `platforms-social.png` (59,653 B), `MelmaatechLogo.PNG` (65,725 B), `icon-192.png`, `icon-512.png`, `aboutbgm-640.webp` (58,670 B), and `shaikcharuk-512.webp` (16,510 B).
- **Security & allowlist exposure checks:** `/assets/support_list.json` → `404`, `/package.json` → `404`, `/.env` → `404`, `/seo-pages.json` → `404`, `/vercel.json` → `404`.
- **Companion & social destinations (GET status):**
  - `https://sadhana.melmaatech.in/` → `200 OK`
  - `https://ecet.melmaatech.in/` → `200 OK`
  - `https://attendra.melmaatech.in/` → `200 OK`
  - `https://atspilotfree.vercel.app/` → `200 OK`
  - `https://shift.melmaatech.in/` → `200 OK`
  - `https://www.instagram.com/melmaatech` → `200 OK`
  - `https://in.linkedin.com/company/melmaa-tech` → `200 OK` (**redirected to `https://in.linkedin.com/company/melmaatech`** *(fixed in repo)*)

---

## 4. Security Headers & AI Crawler Accessibility

Observed on all HTML responses:
- `Strict-Transport-Security: max-age=63072000`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: SAMEORIGIN`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Bot `HEAD /` probes (edge firewall / access check):
- `Googlebot/2.1` → `200 OK`
- `OAI-SearchBot/1.0` → `200 OK`
- `PerplexityBot/1.0` → `200 OK`
- `Claude-SearchBot/1.0` → `200 OK`
- `GPTBot/1.0` → `200 OK`

No WAF/CDN block prevents search or AI retrieval bots from reading public pages.

---

## 5. Confirmed Issues Found & Repository Fixes Applied (Not Redeployed)

| # | Severity | Finding (Live Evidence) | Fix Applied in Repo |
| --- | --- | --- | --- |
| 1 | **P2** | **`Cache-Control: immutable` (1 year) applied to unhashed image filenames** (`training-social.png`, `melmaa-social.png`, `platforms-social.png`, `MelmaatechLogo.PNG`, WebP assets). Batch rollovers overwrite `training-social.png` in place, risking stale 1-year caches. | Updated `vercel.json` to override `/assets/*.(png\|PNG\|jpg\|jpeg\|webp\|svg\|ico)` to `public, max-age=86400, must-revalidate` while keeping `immutable` for content-hashed JS/CSS bundles; also added `browserconfig.xml` to the 1-hour revalidation rule. |
| 2 | **P2** | **Heading hierarchy skip on `/contact`:** `<h1>` jumped directly to `<h3>` ("Email Us"). | Changed the 4 contact method card titles from `<h3>` to `<h2>` in `src/pages/Contact.tsx` and added automatic heading-skip checks to `scripts/seo-audit.mjs`. |
| 3 | **P3** | **Redirect on LinkedIn `sameAs` URL:** `https://in.linkedin.com/company/melmaa-tech` resolved to `https://in.linkedin.com/company/melmaatech`. | Updated `sameAs` in `src/lib/site.ts` and `index.html` to the final canonical URL without hyphen. |
| 4 | **P3** | **Missing `X-Robots-Tag: noindex, nofollow` defense-in-depth on `/api/*`** (already blocked via `robots.txt`). | Added `/api/(.*)` `X-Robots-Tag: noindex, nofollow` header rule in `vercel.json`. |
| 5 | **P3** | **2-hop redirect on `http://melmaatech.in/`** (`308 -> https://melmaatech.in/` → `308 -> https://www.melmaatech.in/`). | Informational only (standard Vercel edge HTTP→HTTPS + domain redirect; non-critical). |

**Post-fix local verification:** `npm run check` (`eslint`, `typecheck`, `vite build` + prerender, 9/9 tests) **PASS**; `npm run seo:audit` **16 passed, 0 warnings, 0 errors**.

---

## 6. Crawlability vs Indexability vs Actual Indexing vs Ranking Performance

| Dimension | Verified Status | Evidence |
| --- | --- | --- |
| **Crawlability** | **VERIFIED — PASS** | All 6 routes, `sitemap.xml`, `robots.txt`, and 27 assets return `200`; bots (`Googlebot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) receive `200`. |
| **Indexability** | **VERIFIED — PASS** | All 6 routes emit `index, follow`, matching self-canonicals, 0 `opacity:0` SSR blocks, unique titles/descriptions, valid JSON-LD. `404` emits `noindex, nofollow` + HTTP `404`. |
| **Actual Indexing** | **PENDING EXTERNAL VERIFICATION** | Requires Google Search Console URL Inspection & Bing Webmaster Tools (no account access in this audit). |
| **Ranking & Traffic Performance** | **PENDING EXTERNAL VERIFICATION** | Requires live GSC Performance reports & GA4 data over time. |
| **Lighthouse / CrUX Core Web Vitals** | **NOT MEASURED** | PageSpeed Insights API returned HTTP `429` daily quota exceeded; no headless browser runner available locally. |
| **Rendered Browser / Mobile Visual Check** | **BLOCKED (TOOL UNAVAILABLE)** | `chrome_devtools` MCP server is not connected in this session; re-verify visually in Chrome DevTools / mobile device (360–430px). |

---

## 7. Remaining Manual Actions & 30-Day Monitoring Recommendations

1. **Redeploy** the 4 repository fixes when authorized, then re-check headers on `/assets/training-social.png` (`max-age=86400`), `/api/enquiries` (`X-Robots-Tag: noindex, nofollow`), and `/contact` headings.
2. **Submit & inspect in Google Search Console & Bing Webmaster Tools** (`https://www.melmaatech.in/sitemap.xml`; inspect `/` and `/trainings/industrial-training-may-2027`).
3. **Run PageSpeed Insights** manually in a browser (mobile & desktop) on `/` and `/trainings/industrial-training-may-2027` plus **Rich Results Test**.
4. **Visually check mobile viewports (360–430px)** and confirm Cal.com booking modal opens smoothly on first click.
5. **30-Day Monitoring Cadence:**
   - Week 1: Confirm indexed count (6/6) and 0 crawl/redirect errors in GSC.
   - Week 2: Verify Breadcrumbs enhancement report and Google Business Profile NAP match.
   - Week 3–4: Review initial query impressions/CTR, verify CrUX status once traffic qualifies, and verify `/careers` job listings + Privacy/Terms pages.
