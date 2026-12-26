# 10 — GEO (Generative Engine Optimization) & AEO Strategy

## Official Reality Check (Verified 2026-12-26)

- **Google AI Overviews & AI Mode:** Google Search Central explicitly states there is **no special AI schema, no AI meta tag, and no `llms.txt` requirement**. AI Overviews and AI Mode rely on core indexing, snippet eligibility, entity clarity, crawlable HTML, and helpful original content.
- **No `llms.txt` created:** Evaluated as an optional experimental convention. Because Melmaa Tech is a compact 6-route prerendered site with clean HTML, structured data, and `sitemap.xml`, creating an unrequested `llms.txt` adds maintenance drift risk without confirmed ranking or citation benefit. Revisit only if a large public documentation/blog hub is launched.

## AI Crawler Governance

Current `public/robots.txt` permits public crawling (`Allow: /`) and disallows `/api/`. This ensures **search & retrieval bots** (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`) can discover and cite Melmaa Tech.

| Crawler / Token | Role | Recommendation |
| --- | --- | --- |
| `Googlebot` | Google Search & AI Overviews / AI Mode | **Allow** (default) |
| `Bingbot` | Bing Search & Microsoft Copilot | **Allow** (default) |
| `OAI-SearchBot` | ChatGPT Search indexing & citations | **Allow** (default) |
| `PerplexityBot` | Perplexity search citations | **Allow** (default) |
| `Claude-SearchBot` | Claude search retrieval | **Allow** (default) |
| `GPTBot` / `ClaudeBot` / `Google-Extended` | Model training / grounding control | **Owner policy decision:** No training opt-out was added automatically because business preferences were not specified. If Melmaa Tech prefers search citations without model training, add `Disallow: /` for those three tokens (note: `Google-Extended` does NOT affect Google Search or AI Overviews). |

## On-Page GEO & AEO Improvements Implemented

1. **Zero hidden SSR text:** Removing `opacity: 0` from prerendered HTML ensures crawlers and non-JS retrieval agents extract complete headings, services, bios, and program details cleanly.
2. **Explicit entity statements:** Hero, About, Footer, and Organization JSON-LD consistently state brand name, Eluru/Andhra Pradesh location, services, founder, and companion platforms.
3. **Structured scannable tables & definitions:** Added the **Compare Our Training Programs** HTML table on `/trainings` so answer engines and featured-snippet parsers can extract all 6 programs in one pass.
4. **Concise question-and-answer blocks (AEO):** Expanded `/trainings/industrial-training-may-2027` FAQs with factual, self-contained answers covering audience, duration, exact technologies, projects, certificate, modes, placement tools, and batch timing.
5. **Cross-property clarity:** Clearly separates Melmaa Tech (`www.melmaatech.in`) from `shift.melmaatech.in`, `sadhana.melmaatech.in`, `ecet.melmaatech.in`, `attendra.melmaatech.in`, and `atspilotfree.vercel.app`.
