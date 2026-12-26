# 20 — Production Readiness Audit

## Classification

**B — Ready for production deployment with documented non-critical limitations.**

*Rationale:* All critical and high-priority technical, rendering, crawlability, canonical, metadata, structured data, internal linking, and asset optimization issues discovered in the codebase and local production build are resolved, tested, and verified. Remaining items require owner access, legal copy, or live-production measurement and do **not** block deployment.

## Verified Passing Gates

- `npm run lint` — 0 errors (see [19-SEO-TEST-RESULTS.md](19-SEO-TEST-RESULTS.md))
- `npm run typecheck` — passed
- `npm run build` — passed (prerendered all 6 routes + `404.html`)
- `npm test` — passed (all unit + SEO regression tests)
- `npm run seo:audit` — 0 errors

## Remaining Non-Critical Limitations & Owner Actions

1. **Public Privacy / Terms / Cookie pages** — Not generated (requires owner-verified legal text).
2. **`/careers` job listings verification** — Confirm whether listed roles & salaries are currently active before enabling `JobPosting` schema.
3. **Analytics activation** — `src/lib/analytics.ts` is ready with zero-PII events; requires real approved `G-XXXXXXXXXX` Measurement ID before enabling GA4.
4. **Live production & field metrics** — Lighthouse scores, live HTTP status codes, redirect hops, and Search Console indexing cannot be measured until deployed.
5. **AI training crawler preference** — `robots.txt` currently allows all public crawling (`Disallow: /api/`); confirm whether to opt out `GPTBot`/`ClaudeBot`/`Google-Extended`.
6. **Unused `@next/font` dependency** — Safe to remove in a separate dependency-cleanup PR.
