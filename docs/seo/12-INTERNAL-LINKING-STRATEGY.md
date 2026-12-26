# 12 — Internal Linking Strategy

## Site Architecture (Max Click Depth = 1)

Every indexable page is reachable within **1 click** from the homepage and header/footer navigation:

- **Global Header:** `/#home`, `/#services`, `/#about`, `/platforms`, `/trainings`, `/careers`, `/contact`
- **Global Footer:** `/#about`, `/#services`, `/platforms`, `/trainings`, `/trainings/industrial-training-may-2027` *(newly added)*, `/careers`, `/contact`
- **Contextual Flow:**
  - `/` Hero → `/contact`, `/trainings`, `/trainings/industrial-training-may-2027`
  - `/` Services cards (6) → `/contact#project-enquiry` *(newly added)* + Cal.com booking
  - `/` About cards → `/contact#project-enquiry`, `/trainings`, `/platforms` *(newly added)*
  - `/` Training section → `/trainings`, `/trainings/industrial-training-may-2027`, `/contact?interest=...` (all 6 program enquiry paths), `https://shift.melmaatech.in/`
  - `/trainings` → `/trainings/industrial-training-may-2027`, `/contact?interest=...` (cards + comparison table), `/platforms`
  - `/trainings/industrial-training-may-2027` → `/trainings`, `/contact?interest=industrial-training`, `/platforms`, `/`, companion platform links
  - `/platforms` → `shift.melmaatech.in/platforms/*`, live app domains, `/trainings#programs`
  - `/contact` Quick Actions → `/careers`, `/trainings` *(converted from JS buttons to crawlable `<Link>` anchors)*
  - `/404.html` → `/`, `/trainings`, `/platforms`, `/careers`, `/contact` *(converted to `<Link>` anchors)*

## Orphan Check & Anchor Hygiene

Validated automatically by `npm run seo:links`. All 5 inner routes receive multiple internal inbound HTML links, zero broken fragment `#id` targets exist, and external `target="_blank"` links include `rel="noopener noreferrer"`.
