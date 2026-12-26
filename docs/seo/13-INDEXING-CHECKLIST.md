# 13 — Indexing & Submission Readiness Checklist

| Item | Status | Notes |
| --- | --- | --- |
| All 6 public routes prerendered with unique metadata & canonicals | **Locally Tested** | Verified in `dist/` via `npm run seo:audit` |
| `404.html` marked `noindex, nofollow` with no canonical / `og:url` | **Locally Tested** | Verified in `dist/404.html` |
| `sitemap.xml` matches canonical routes | **Locally Tested** | 6 URLs, valid XML, canonical `www` host |
| `robots.txt` allows public crawl, disallows `/api/`, declares sitemap | **Locally Tested** | `dist/robots.txt` |
| Apex & legacy training redirects configured | **Implemented** | `vercel.json` & `public/_redirects` (needs live verification) |
| Production HTTP status codes & TLS/HSTS | **Pending External Action** | Verify live after deployment |
| Preview/staging deployment `X-Robots-Tag: noindex` | **Pending External Action** | Vercel auto-adds `noindex` on preview URLs; verify in dashboard |
| Google Search Console ownership & sitemap submission | **Pending External Action** | See [14-SEARCH-CONSOLE-SETUP.md](14-SEARCH-CONSOLE-SETUP.md) |
| Bing Webmaster Tools verification & sitemap submission | **Pending External Action** | See [14-SEARCH-CONSOLE-SETUP.md](14-SEARCH-CONSOLE-SETUP.md) |
| Live URL Inspection & Indexing request | **Pending External Action** | Request indexing for `/` and `/trainings/industrial-training-may-2027` after deploy |
