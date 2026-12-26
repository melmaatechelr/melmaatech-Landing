# 14 — Google Search Console & Bing Webmaster Tools Setup

*No verification tokens are fabricated in this repository. Complete these steps once you have owner access.*

## Google Search Console (GSC)

1. Open Google Search Console and add a **Domain property** for `melmaatech.in` (preferred; covers `www`, apex, and subdomains like `sadhana.`, `ecet.`, `attendra.`, `shift.`).
2. Add the DNS TXT verification record provided by Google at your domain registrar (do not remove it afterward).
3. Under **Sitemaps**, submit `https://www.melmaatech.in/sitemap.xml`.
4. Under **URL Inspection**, inspect each route and confirm:
   - User-declared canonical = Google-selected canonical (`https://www.melmaatech.in/...`)
   - Mobile usability & rendered screenshot show full visible content
   - Click **Request Indexing** for `/`, `/trainings`, `/trainings/industrial-training-may-2027`, `/platforms`, and `/contact`.
5. Check **Enhancements / Breadcrumbs** after Google recrawls. (Expect no FAQ or Course Info rich-result reports — Google retired those.)
6. Monitor **Core Web Vitals** once field traffic reaches CrUX threshold.

## Bing Webmaster Tools (Feeds Bing & Microsoft Copilot)

1. Sign in to Bing Webmaster Tools and **Import directly from Google Search Console** (fastest method after step 2 above).
2. Confirm `https://www.melmaatech.in/sitemap.xml` is listed under **Sitemaps**.
3. Optionally configure **IndexNow** at deployment time for new blog/guide URLs once you expand content volume.

## Google Business Profile (Local SEO — Eluru)

Verify ownership of the physical office listing at **3D-5-1/6, Western Street, Near LBC School, Eluru, West Godavari, Andhra Pradesh 534001, India** matching the exact NAP used on the site (`+91 7997280049`, `https://www.melmaatech.in/`, verified Mon–Fri 9:00–18:00 / Sat 10:00–16:00 hours). Add genuine office/training photos and accurate primary/secondary categories (e.g., Software company, Software training institute). Do not create fake locations or duplicate listings.
