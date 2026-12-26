# 19 — SEO & Regression Test Results

Executed on **2026-12-26** after final edits.

## 1. `npm run check` — **PASS** (Exit code 0, 1m 9s total)

- **`eslint .`** — **PASS** (0 errors)
- **`tsc -p tsconfig.app.json && tsc -p tsconfig.node.json`** — **PASS** (0 errors)
- **`vite build && node scripts/copy-approved-public-files.mjs && node scripts/prerender-seo-pages.mjs`** — **PASS** (2,102 modules, built in 20.89s, published 5 public files and 27 approved assets, prerendered 6 routes + `404.html`)
- **`node --test tests/site.test.mjs`** — **PASS** (9/9 tests passed, 0 failed, 7.73s):
  1. Phone fields accept formatted local and international numbers and reject invalid input
  2. Careers and project forms render every required field and accept complete applications
  3. Email handoff preserves spaces, Unicode, punctuation and line breaks
  4. All six programs open the right student enquiry without business fields
  5. Published pages have content, canonical metadata and working local assets and anchors
  6. Prerendered pages render visible content without `opacity:0` and include consistent entity schemas *(new)*
  7. Server delivery requires configuration and valid data, and confirms only provider acceptance
  8. The current intake matches the course schema, enquiry form, sitemap and hosting rules
  9. The services statement and four campus platforms are visible before JavaScript loads

## 2. `npm run seo:audit` — **PASS** (16 passed, 0 warnings, 0 errors)

```text
[PASS] [validate] /: title, description, canonical, 1 H1, 3 JSON-LD blocks, 0 opacity:0
[PASS] [validate] /careers: title, description, canonical, 1 H1, 4 JSON-LD blocks, 0 opacity:0
[PASS] [validate] /contact: title, description, canonical, 1 H1, 5 JSON-LD blocks, 0 opacity:0
[PASS] [validate] /platforms: title, description, canonical, 1 H1, 5 JSON-LD blocks, 0 opacity:0
[PASS] [validate] /trainings: title, description, canonical, 1 H1, 4 JSON-LD blocks, 0 opacity:0
[PASS] [validate] /trainings/industrial-training-may-2027: title, description, canonical, 1 H1, 5 JSON-LD blocks, 0 opacity:0
[PASS] [validate] 404.html: noindex, nofollow, no canonical, no homepage og:url
[PASS] [links] /: 5 internal referring page(s)
[PASS] [links] /careers: 5 internal referring page(s)
[PASS] [links] /contact: 5 internal referring page(s)
[PASS] [links] /platforms: 5 internal referring page(s)
[PASS] [links] /trainings: 5 internal referring page(s)
[PASS] [links] /trainings/industrial-training-may-2027: 5 internal referring page(s)
[PASS] [sitemap] 6 canonical URLs validated and matched to robots.txt
[PASS] [performance] dist/: 55 files, 2620.0 KB total (JS 626.6 KB, CSS 104.9 KB, Images 1421.4 KB, HTML 465.2 KB)
[PASS] [performance] Note: Laboratory Lighthouse & field CrUX Core Web Vitals require live browser / PageSpeed Insights execution.

SEO Audit Summary (all): 16 passed, 0 warnings, 0 errors.
```

## 3. Not Executed / Blocked in Local Sandbox

- **Live production HTTP/redirect/header checks** — Blocked (requires deployment; no unauthorized push/deploy performed).
- **Google Rich Results Test & Search Console URL Inspection** — Blocked (requires live URL & owner account).
- **Lighthouse / PageSpeed Insights / CrUX field metrics** — Not Measured (no headless browser Lighthouse binary executed in this sandbox).
