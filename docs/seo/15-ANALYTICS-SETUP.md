# 15 — Analytics & Conversion Tracking Setup

## Current State

- **No third-party analytics script is loaded** in the repository (zero unauthorized tracking, zero fake Measurement IDs).
- A privacy-safe event utility is ready at [`src/lib/analytics.ts`](../../src/lib/analytics.ts). It emits events ONLY when `window.gtag` is present and accepts only non-personal event parameters.

## Wired Events (Ready to Activate)

| Event Name | Trigger | Parameters (No PII) |
| --- | --- | --- |
| `phone_click` | Phone links in Footer & Contact cards | `location`, optional `method` |
| `email_click` | Email links in Footer & Contact cards | `location`, optional `method` |
| `whatsapp_click` | WhatsApp links in Footer & Contact cards | `location`, optional `method` |
| `schedule_meeting_click` | Cal.com button on `/contact` | `location` |
| `outbound_platform_click` | Live platform links (`Sadhana`, `ECET`, `Attendra`, `ATS Pilot`) | `platform` slug |
| `enquiry_review` | User opens prepared enquiry/application draft | `kind` (`training`, `project`, `application`) |
| `enquiry_sent` | Direct webhook returns `202 accepted: true` | `kind` |

**Never send:** names, emails, phone numbers, college names, resumes, cover letters, or message bodies.

## How to Enable GA4 (After Owner Approval)

1. Create a GA4 property for `www.melmaatech.in` and obtain the real `G-XXXXXXXXXX` Measurement ID.
2. Add the official Google tag snippet to `index.html` (or gate it on cookie/consent policy if serving EEA/regulated visitors), and store any environment-specific ID in `VITE_GA4_MEASUREMENT_ID`.
3. Mark `enquiry_sent`, `phone_click`, `whatsapp_click`, and `schedule_meeting_click` as **Key Events** in GA4.
4. Connect GA4 with Google Search Console under **Admin → Product links**.
5. Optional: Add Microsoft Clarity only after updating the public Privacy Policy.
