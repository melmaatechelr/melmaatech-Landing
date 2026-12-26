# 01 — Project Intelligence Summary

## Identity & Business Overview

- **Brand / Product Name:** Melmaa Tech (part of Melmaa Group; founder: Shaik Charuk, Founder & CEO, Melmaa Group)
- **Canonical Production Domain:** `https://www.melmaatech.in` (apex `melmaatech.in` redirects permanently to `www.melmaatech.in`)
- **Verified Location:** 3D-5-1/6, Western Street, Near LBC School, Eluru, West Godavari, Andhra Pradesh 534001, India
- **Verified Contact:** `support@melmaa.com`, `+91 7997280049` (secondary training contact: `+91 9640591713`), WhatsApp link (`wa.me/message/OOSBDBV3X7ZNM1`), Cal.com booking (`melmaatech/30min`)
- **Office Hours (verified on `/contact`):** Mon–Fri 9:00 AM–6:00 PM, Sat 10:00 AM–4:00 PM, Sun Closed
- **Primary Business Category:** Custom Software Development, Digital Services & IT / Industrial Training + Education Platforms

## What Problem It Solves

1. **For businesses:** Delivers custom websites, mobile apps, enterprise software, digital marketing, logo design, and product collaboration under one roof.
2. **For students (especially Diploma/polytechnic students in Andhra Pradesh & Telangana):** Bridges academic coursework and industry readiness through hands-on Full Stack Java with AI industrial training, internships, CRT, and career preparation.
3. **For educational institutions & colleges:** Connects colleges and students to four specialized education platforms:
   - **Sadhana** (`https://sadhana.melmaatech.in/`) — coding practice and technical interview preparation
   - **ECET** (`https://ecet.melmaatech.in/`) — AP & TS ECET mock tests and exam preparation
   - **Attendra** (`https://attendra.melmaatech.in/`) — smart attendance check-ins and session tracking
   - **ATS Pilot** (`https://atspilotfree.vercel.app/`) — resume building and ATS match analysis
   - Plus training division reference **ShiftEduTech** (`https://shift.melmaatech.in/`)

## Technology Stack & Architecture

- **Framework:** Vite 6.4.3, React 18.3.1, TypeScript 5.5.3, React Router DOM 7.18.4, Tailwind CSS 3.4.11, shadcn/ui (Radix UI), Framer Motion 12.23.6
- **Rendering:** Static SSR prerendering at build time (`src/entry-server.tsx` + `scripts/prerender-seo-pages.mjs`) generating full HTML documents for every public route + `404.html`, hydrated client-side via `src/main.tsx`.
- **Asset Strategy:** `vite.config.ts` sets `publicDir: false` so only the explicit allowlist in `scripts/public-files.json` is published (preventing thousands of unrelated files inside `public/assets` from leaking into deployments).
- **Backend / Intake:** Optional Vercel serverless endpoint `api/enquiries.js` controlled by server-side `LEAD_WEBHOOK_URL` / `LEAD_WEBHOOK_TOKEN`. Without configuration, forms transparently prepare a user-reviewed `mailto:` / clipboard draft to `support@melmaa.com`. Job applications always use email so applicants attach resumes directly.
- **Hosting Config:** Both `vercel.json` (Vercel redirects, rewrites, security/cache headers, `trailingSlash: false`) and `public/_redirects` (Netlify compatibility).

## Route Inventory

| Route | Type | Indexable | Business Value |
| --- | --- | --- | --- |
| `/` | Public prerendered | Yes | Brand hub, software services, platforms, founder vision, training overview |
| `/platforms` | Public prerendered | Yes | Institutional/student discovery for Sadhana, ECET, Attendra, ATS Pilot |
| `/trainings` | Public prerendered | Yes | Training catalog hub covering 6 programs + comparison table |
| `/trainings/industrial-training-may-2027` | Public prerendered | Yes | Flagship Diploma Industrial Training intake landing page |
| `/careers` | Public prerendered | Yes | Talent acquisition, culture, role listings (verification note below) |
| `/contact` | Public prerendered | Yes | Primary lead capture (project form, `?interest=` student enquiry, booking, NAP) |
| `/trainings/industrial-training-november-2026` | Legacy redirect (301) | No | Redirects permanently to current batch path |
| `/trainings/industrial-training-november-2027` | Legacy redirect (301) | No | Redirects permanently to current batch path |
| `/404.html` | Error page | No (`noindex, nofollow`) | Genuine 404 fallback without canonical |
| `/api/enquiries` | Serverless API | No (`Disallow: /api/`) | Optional lead webhook proxy |

No authenticated portals, user accounts, student records, payment gateways, or database schemas exist in this repository.

## Existing Strengths

- Real SSR prerendering of every public route (no blank SPA shell).
- Clean single-origin canonicalization on `https://www.melmaatech.in`.
- Explicit asset allowlist and WebP image pipeline (`sharp`).
- Honest, non-fabricated forms and removal of fake aggregate ratings (from prior Oct 2026 cleanup).
- Existing regression test suite (`tests/site.test.mjs`) and centralized intake config (`seo-pages.json`).

## Owner-Verification Items Preserved Carefully

- Career listings and salary bands on `/careers` require owner confirmation before adding `JobPosting` schema (`validThrough`, active status).
- Exact fees, joining dates, and seat counts for May 2027 Industrial Training are intentionally framed as enquiry items rather than invented pricing.
- Education initiative banner artwork logos remain described conservatively as initiative artwork rather than official accreditation claims.
