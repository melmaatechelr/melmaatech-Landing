# 21 — Post-Deployment Validation Checklist

Execute immediately after publishing to `https://www.melmaatech.in`:

1. **HTTP Status & Content Checks**
   - Confirm `200 OK` on `/`, `/platforms`, `/trainings`, `/trainings/industrial-training-may-2027`, `/careers`, `/contact`.
   - Confirm `404 Not Found` on a nonexistent path (e.g. `/does-not-exist`) serving the `noindex, nofollow` 404 document.
   - Confirm `200 OK` on `/sitemap.xml`, `/robots.txt`, `/site.webmanifest`, and `/assets/melmaa-social.png`, `/assets/training-social.png`, `/assets/platforms-social.png`.
2. **Redirect Hop Verification**
   - `https://melmaatech.in/` → single `301`/`308` to `https://www.melmaatech.in/`
   - `/trainings/industrial-training-november-2026` → single permanent redirect to `/trainings/industrial-training-may-2027`
   - `/trainings/industrial-training-november-2027` → single permanent redirect to `/trainings/industrial-training-may-2027`
3. **Security & Cache Headers**
   - Inspect response headers for `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, and `Cache-Control` on `/assets/*`.
4. **External Validators**
   - Run **PageSpeed Insights** (mobile & desktop) on `/` and `/trainings/industrial-training-may-2027`. Target: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
   - Run **Google Rich Results Test** on `/`, `/contact`, `/platforms`, `/trainings/industrial-training-may-2027`.
   - Validate **Schema.org** JSON-LD via `validator.schema.org`.
   - Inspect link previews in WhatsApp, LinkedIn Post Inspector, and X/Facebook sharing debuggers.
5. **End-to-End Functional Checks**
   - Open Cal.com "Get Started" / "Schedule a Meeting" modal (confirms deferred loader initializes on intent).
   - Submit test draft on `/contact`, `/contact?interest=industrial-training`, and `/careers` (no data sent unless `LEAD_WEBHOOK_URL` is configured).
   - Check mobile viewport (360px–430px) for horizontal overflow, touch targets, and bottom quick-contact bar on the industrial training page.
