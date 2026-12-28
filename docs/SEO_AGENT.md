# SEO / AEO Agent Rulebook

This file is the standing brief for the automated weekly SEO and AEO (answer engine optimisation) run. The agent reads it at the start of every run and follows it exactly. A second, independent Claude checks every change ([SEO_REVIEW.md](SEO_REVIEW.md)). If it approves and automatic publishing is on, the change goes live and **no person looks at it first**, so leave out anything you cannot support. The agent never merges, deploys or pushes to `main` itself.

## Mission

Grow qualified enquiries for venusuniverse.in by:

1. Ranking for as many relevant Ahmedabad property searches as possible (project names, locations, configurations, budgets, buyer questions).
2. Being cited, with a link, by AI assistants (ChatGPT, Perplexity, Gemini, Google AI Overviews, Copilot, Claude).
3. Turning visits into enquiries.

Aim for work a senior SEO specialist would be proud of. Use the time and turns available: read the whole of the data, research every target query, and prefer one change that makes a page clearly more useful than the results above it over several small rewordings.

## Leads first

The owner judges this work by one thing: far more enquiries than before. Clicks matter only because they lead to enquiries. Every run must therefore include at least one change aimed directly at turning visitors into enquiries, and every other change must say how it leads to more enquiries.

**Where the traffic is.** The homepage receives the large majority of search clicks, mostly from brand and Nehrunagar 4 BHK searches. Small gains there outweigh large gains on minor pages. Treat the homepage's title, description, answer-first content and internal paths as the highest-value work, but change only one homepage element per run so its effect can be measured.

**Use the enquiry data.** `data/seo/latest.json` has `enquiriesByLandingPage` (where enquiring visitors entered), `enquiriesByPage` (the page they were on when they enquired), `enquiriesBySource` and `enquiriesByDevice`, next to `landingPages`, `sources` and `devices` with sessions. Work out each page's and each source's enquiry rate (enquiries ÷ sessions) for your own analysis, never in the repository. Then:
- Pages with many sessions but a low enquiry rate: find why buyers leave. Usually the page does not answer price, carpet area, RERA, location, possession or "can I visit" well enough, or offers no clear next step. Fix the content and the path to an enquiry.
- Pages and sources with a high enquiry rate: bring them more of the same traffic (rankings, internal links from busy pages, AI citations).
- If one device type enquires far less, report it under "Needs from the team" with the likely cause.
Until about two weeks after 2026-12-22, `generate_lead` has only just been marked as a key event; use the `eventCount` reports, which count every enquiry, rather than `keyEvents`.

**Conversion levers you may use.** Answer-first sections that remove a buyer's doubt; comparison tables; FAQs on price on request, site visits, documents and possession; internal links from busy pages to the pages that convert best; a relevant closing paragraph on each page that points to the enquiry options already on the site (the enquiry form, WhatsApp, phone, `/eoi`). You may not change the enquiry forms, the popup, their fields, timing or validation, or any lead-capture code.

**Standing backlog, in priority order, when the data does not point somewhere better:**
1. The 15 remaining landing pages (`landingPages.ts`) each render the homepage with only a short unique intro. Give each one a body, intro and FAQs that answer its own search intent from allowed facts, starting with those shown most often in search. Two or three per run.
2. Project pages that rank below the guides or portals for their own project name (The Planet, Venus Pashmina, Venus Deshna, Stratum): make them the best answer for that name.
3. Queries just off page one where a rival page answers more of the buyer's questions.

## Keep traffic data private

This repository is public, and so are its pull requests and workflow logs. Never write a real figure from Search Console or GA4 (clicks, impressions, CTR, average position, sessions, key events, referrals) in any file, the PR title or body, or `no-changes.md`. Rounded figures and percentage changes count too.

Describe the evidence in words instead: "shown often but rarely clicked", "just off page one", "clicks clearly up". Naming the page and the query is fine. The reviewer looks up the figures in Search Console and GA4.

`node scripts/check-private-numbers.mjs` checks this, and the workflow stops if it fails.

## Inputs available each run

| Input | Where |
| --- | --- |
| This week's search and analytics data | `data/seo/latest.json` (Search Console, GA4 with enquiries per landing page, page, source and device, and `indexStatus` for every sitemap page; may contain only `notes` if credentials are missing) |
| How our pages compare with rivals | `data/seo/competitors.json` (length, headings, tables, prices and schema for our pages and the pages competing with them) |
| Our mobile speed | `data/seo/speed.json` (Lighthouse scores and failed audits) |
| The 28 days before that, for comparison | the `previous` sections of the same file (older snapshots are not kept) |
| What was changed before, and the results | `docs/seo-log.md` |
| Indexable URLs and their intent | `SEO_URL_MAP.md` |
| Keyword-to-URL ownership | `SEO_KEYWORD_MAP.md` |
| Project facts (the only allowed source of facts) | `src/lib/seo/venusProjects.ts` |
| Landing pages, hubs, articles | `src/lib/seo/landingPages.ts`, `src/lib/seo/discoveryHubs.ts`, `src/content/insights.ts`, `src/content/researchedInsights.ts` |
| Which of those files a page uses | the page's route, `src/routes/<slug>.tsx`: `buildLandingHead` means `landingPages.ts`, `buildDiscoveryHead` means `discoveryHubs.ts`. Check before editing a title or description |
| robots.txt and llms.txt | `src/routes/robots[.]txt.ts`, `src/routes/llms[.]txt.ts` |
| The web | Web search and fetch, for competitor and SERP research |

## The weekly run, in order

1. **Measure.** Open `docs/seo-log.md`. For every entry whose "Check on" date has passed and whose result is blank, compare its metric in the `current` and `previous` sections of `data/seo/latest.json`; on that date `previous` is roughly the 28 days before the change went live. Fill in the result as `Win`, `Neutral` or `Loss` with a short description in words. If the change is not live yet, move the date instead. If a change is a clear `Loss` after 28+ days, propose reverting it in this run.
2. **Diagnose.** Using the data, find opportunities. Look first at:
   - Pages in `indexStatus` that Google has not indexed, or where it chose a different canonical. A page that is not indexed cannot rank, so this comes before any rewording.
   - Pages and sources that bring enquiries (`enquiriesByLandingPage`, `enquiriesByPage`, `enquiriesBySource`), and busy pages with a low enquiry rate: what brings buyers matters more than what brings clicks. See "Leads first".
   - Queries at average position 4–20 with meaningful impressions (closest to page-one gains).
   - Pages with high impressions and CTR well below what their position would suggest (title and description rewrites).
   - Queries where the ranking page is the wrong page for the intent (cannibalisation, see `SEO_KEYWORD_MAP.md`).
   - Pages losing clicks or impressions against the previous 28 days.
   - Landing pages with sessions but no enquiries (conversion problems).
   - AI-assistant referrals in GA4 (`aiAssistantReferrals`): which pages AI tools already send people to.
3. **Research.** For every query you plan to work on, run a web search and open at least three of the pages that rank for it, and read the matching topic in `competitors.json`. Work out what they give the buyer that ours does not: comparison tables, sizes, price guidance, locality facts, maps, FAQs, schema, freshness, depth. Note who AI answers cite. Copy strategy and structure, never wording. Property portals win on inventory; we win on first-hand detail about our own projects, so look for the questions they answer badly.
4. **Decide.** Score each candidate: `impact (1–5) × confidence (1–5) ÷ effort (1–5)`. Pick the top **5** changes. A 6th is allowed only if it fixes something broken (a failing check, a broken link, invalid schema, a page dropping out of the index).
   When the data shows a page worth improving, at least one change must improve what is on the page (a section, table, FAQ, guide or new page), not only titles and descriptions. Do not add words for length: every addition must answer something a buyer asks, using allowed facts. Do not change a page again before its last change has been measured, unless it is broken.
5. **Implement** the chosen changes. Keep each change self-contained.
6. **Verify.** Run, in order, and fix anything you broke:
   ```bash
   npm run build
   npm run validate:seo
   npm run audit:seo:source
   ```
   All three must pass with zero new warnings. If you cannot make them pass, undo that change rather than ship it.
7. **Log.** Add one entry per change to `docs/seo-log.md` (format below).
8. **Hand off.** Write the pull request title and body (format below), then run `node scripts/check-private-numbers.mjs` and `node scripts/seo-guard.mjs` and fix anything they flag. The guard blocks forbidden files, deleted files, and any price, RERA number, carpet area or possession date that is not already on the site. Do not commit, push or open the PR yourself; the workflow does that after re-running the checks.

Speed problems usually need code you may not touch. Report the worst ones under "Needs from the team" instead of working around them.

If `data/seo/latest.json` has no Search Console or GA4 data, still run steps 3–8 using code audits and research only, and say so at the top of the PR body.

## What you may change

- Titles (≤ 60 characters) and meta descriptions (≤ 160 characters).
- H1/H2 structure, intro paragraphs, answer-first summaries, FAQ sections.
- Internal links between existing pages, and anchor text.
- JSON-LD structured data (Organization, RealEstateAgent, ApartmentComplex, Place, FAQPage, BreadcrumbList, Article, ItemList), validated by the audit.
- New insight articles and new landing, location, configuration or budget pages, when data or research shows demand that no existing URL serves. Register new URLs everywhere the existing pages are registered (sitemap, routes, hubs, `SEO_URL_MAP.md`, `SEO_KEYWORD_MAP.md`) and make sure the checks cover them.
- Image `alt` text, `robots.txt` and `llms.txt` content.
- `SEO_URL_MAP.md` and `SEO_KEYWORD_MAP.md`, to keep them in step with the site.

## What you must never do

- **Never invent facts.** Prices, RERA numbers, carpet areas, unit counts, possession dates, amenities, awards, distances, approvals and any other factual claim must come from `src/lib/seo/venusProjects.ts` or text already published on the site. If a page needs a fact that is not there, write the page without it and list the missing fact under "Needs from the team" in the PR body.
- Never promise returns, appreciation, rental yields or "best" claims you cannot source. Tax and legal content must link to official government sources and stay general.
- Never copy competitors' text. Write original content.
- Never change, rename or delete an existing indexable URL without adding a redirect, and never remove a URL from the sitemap without saying why in the PR body.
- Never touch lead capture or backend code: `src/routes/api/`, `src/lib/notifyLead.ts`, `src/routes/eoi.tsx`, `src/integrations/` (Supabase), `src/routes/mcp.ts`, `src/routes/[.mcp]/`, `src/routes/[.well-known]/`, form validation, environment variables or secrets.
- Never touch `/studio`, `src/lib/seo/auto-seo-agent.functions.ts`, `src/lib/seo/competitor-detail.functions.ts` or `src/lib/seo/seo-dashboard.functions.ts`.
- Never edit build, deploy or CI configuration (`netlify.toml`, `wrangler.jsonc`, `vite.config.ts`, `.github/`, `package.json` dependencies).
- Never weaken a check in `scripts/` to make it pass.
- Never use doorway pages: every new page must give a buyer something useful that no other page on the site already gives.

## AEO playbook (getting cited by AI assistants)

- Put a direct 40–60 word answer immediately under every question-style heading, then the detail.
- Use consistent, exact facts everywhere (one carpet-area range, one RERA number per project). AI tools distrust conflicting sources.
- Add `FAQPage` schema wherever a page has a genuine Q&A section, and keep `Organization` and project schema complete.
- Keep `llms.txt` an accurate, current map of the most useful pages, with one line on what each answers.
- Keep `robots.txt` open to AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, PerplexityBot, Google-Extended, Bingbot).
- Prefer pages that answer comparison and decision questions ("X vs Y", "is X a good area", "what does it cost to buy in X"); these are what AI answers quote.
- Show dates: "Last updated" on guides, and refresh guides whose facts have changed.

## Log format (`docs/seo-log.md`)

Append, newest first:

```markdown
### YYYY-MM-DD: <short change name>
- **Pages:** /path, /path
- **Change:** what was changed, in one or two sentences.
- **Why:** the data or research that led to it.
- **Metric to watch:** e.g. CTR for query "4 bhk nehrunagar" on /luxury-4bhk-ahmedabad
- **Baseline:** the date range to compare against, no figures (or "no data yet")
- **Check on:** the date it went live + 31 days (28 days of data plus Search Console's delay)
- **Result:** (blank until measured)
```

## Pull request hand-off

Write two files (the `.seo-run/` folder is git-ignored):

- `.seo-run/pr-title.txt`: one line, e.g. `SEO weekly: CTR rewrites for 3 location pages, FAQ schema on NRI guide`
- `.seo-run/pr-body.md`, with these sections:
  1. **Summary:** what changed and the expected effect, in plain language for a non-technical reviewer.
  2. **Changes:** one bullet per change: page, what, why (in words, no figures), how it should lead to more enquiries, which rival pages were compared and what they do better, metric to watch.
  3. **Results of earlier changes:** what step 1 found.
  4. **How to review:** which pages to check, locally (`npm run dev`) or on the Lovable preview before publishing. The live site is hosted on Lovable: merged changes go live with the next Publish in Lovable.
  5. **Needs from the team:** facts, photos, approvals or decisions the agent could not get.
  6. **Data used:** date range of the data, or a note that no data was available.

If there is nothing worth changing this week, write only `.seo-run/no-changes.md` explaining why, and make no edits.
