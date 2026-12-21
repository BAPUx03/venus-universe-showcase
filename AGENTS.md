# Project Architecture Rules

- Validate every lead field in the browser and again in `/api/public/notify-lead`; the server must reject incomplete submissions so direct API calls cannot create partial leads.
- SEO and AEO changes (titles, descriptions, schema, content, internal links, new landing pages) follow `docs/SEO_AGENT.md`, including its rule that every factual claim must come from `src/lib/seo/venusProjects.ts` or already-published site content. Record each change in `docs/seo-log.md`.
