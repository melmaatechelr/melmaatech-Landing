# 09 — Structured Data & Schema Report

## Entity Graph Design (`@id` Consistency)

| Entity | `@id` | Where Emitted | Schema.org Type |
| --- | --- | --- | --- |
| Melmaa Tech Organization | `https://www.melmaatech.in/#organization` | All routes (synced from `src/lib/site.ts`) | `Organization` |
| Website | `https://www.melmaatech.in/#website` | All routes (synced from `src/lib/site.ts`) | `WebSite` |
| Local Office | `https://www.melmaatech.in/#localbusiness` | `/contact` | `ProfessionalService` |
| Page Entity | `<canonical>#webpage` | Each route | `WebPage`, `CollectionPage`, or `ContactPage` |
| Breadcrumbs | (route-scoped script `#breadcrumb-schema`) | `/careers`, `/contact`, `/platforms`, `/trainings`, `/trainings/industrial-training-may-2027` | `BreadcrumbList` |
| Platform Catalog | (route-scoped script `#platform-list-schema`) | `/platforms` | `ItemList` of `WebApplication` |
| Industrial Training Course | `https://www.melmaatech.in/trainings/industrial-training-may-2027#course` | `/trainings/industrial-training-may-2027` | `Course` + `CourseInstance` |

## Google Rich Result Eligibility vs Schema.org Validity (2026–2027)

Based on current official Google Search Central documentation verified 2026-12-26:

| Schema Type | Schema.org Valid | Active Google Rich Result? | Implementation Decision |
| --- | --- | --- | --- |
| `Organization` | Yes | Yes (Knowledge Graph / Logo / Entity understanding) | Implemented globally with verified `logo` (`ImageObject` 2310×1600), `founder`, `address`, `areaServed`, `contactPoint`, `knowsAbout`, `sameAs`. |
| `WebSite` | Yes | Yes (Site Name) | Implemented globally with `publisher: { "@id": "...#organization" }`. |
| `BreadcrumbList` | Yes | **Yes** | Implemented on all inner routes matching visible breadcrumbs exactly. |
| `ProfessionalService` (`LocalBusiness` subtype) | Yes | Local Knowledge Panel / Maps alignment | Implemented on `/contact` matching visible address, phone, email, Maps link, and `openingHoursSpecification`. No fake geo-coordinates or ratings. |
| `Course` / `CourseInstance` | Yes | **Retired** by Google for SERP Course Info rich results; still valid semantic entity | Kept clean on `/trainings/industrial-training-may-2027` for machine-readable entity understanding & AI search retrieval. |
| `WebApplication` / `ItemList` | Yes | Carousel/semantic utility | Kept on `/platforms`, linked to `provider: { "@id": "...#organization" }`. |
| `FAQPage` | Yes | **Discontinued** for commercial sites | **Intentionally omitted**; visible `<details>` FAQs remain on the page for users & AEO. |
| `JobPosting` | Yes | **Yes** (Jobs on Google Search) | **Intentionally withheld** until owner confirms active hiring status, exact salaries, and `validThrough` dates to avoid Search Console policy violations. |
| `AggregateRating` / `Review` | N/A | Only for genuine verified reviews | **Not used** — zero fabricated ratings. |
