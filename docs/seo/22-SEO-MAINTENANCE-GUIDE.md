# 22 — SEO Maintenance Guide

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run check` | Runs ESLint, TypeScript checks, production build + prerender, and unit/SEO tests |
| `npm run seo:audit` | Runs all automated SEO checks (`validate`, `links`, `sitemap`, `performance`) on `dist/` |
| `npm run seo:validate` | Checks titles, descriptions, canonicals, H1 count, OG/Twitter tags, `opacity:0`, JSON-LD, 404, legacy domains |
| `npm run seo:links` | Checks broken internal links, missing `#id` anchors, missing assets, external `noopener`, orphan routes |
| `npm run seo:sitemap` | Validates XML structure, URL canonical parity, redirect exclusion, and `robots.txt` |
| `npm run seo:performance` | Reports `dist/` asset/HTML/JS/CSS size budgets and flags unoptimized files |
| `npm run images` | Regenerates WebP variants and app icons via `sharp` |
| `npm run site:assets` | Regenerates `public/sitemap.xml`, `public/robots.txt`, `public/_redirects`, `vercel.json` redirects/rewrites, and social PNG cards |

## Rolling Over to a Future Industrial Training Batch

1. Add the **current** batch path (e.g., `/trainings/industrial-training-may-2027`) to `legacyTrainingPaths` in `src/lib/site.ts`.
2. Update `"industrialBatch"` in `seo-pages.json`.
3. Run `npm run site:assets`.
4. Run `npm run check` and `npm run seo:audit`.
5. Review `git diff` and deploy; after deployment, request indexing of the new URL in GSC.

## Adding a New Public Route

1. Add the page component under `src/pages/` and route in `src/App.tsx`.
2. Add the page entry (unique `title`, `description`, `image`, `imageAlt`, `schemas`) to `pages` in `src/lib/site.ts`.
3. Add internal links from navigation or relevant pages so it is not orphaned.
4. Run `npm run site:assets`, `npm run check`, and `npm run seo:audit`.

## Adding or Replacing Images

1. Place source image in `public/assets/` and register it in `scripts/optimize-images.mjs`.
2. Run `npm run images`.
3. Add ONLY the optimized filenames to `scripts/public-files.json` (never re-enable `publicDir: true`).
4. Always provide explicit `width`, `height`, descriptive `alt` (or `alt=""` if decorative), and `loading="lazy"` for below-the-fold images.

## Recommended CI Gate

In GitHub Actions or Vercel build checks, run:
```bash
npm run check && npm run seo:audit
```
All `seo:audit` checks are deterministic and require zero external network calls.
