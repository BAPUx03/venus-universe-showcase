# New Venus Project Publishing SOP

Last updated: 26 September 2026

Use this workflow for every new project. A project is not publish-ready merely because a card renders; it must pass the factual, relationship, metadata, schema, crawl and lead-flow gates below.

## 1. Collect and verify source material

Create a source pack containing:

- official project name and preferred short name;
- developer entity;
- exact locality, micro-market and city;
- residential, commercial or mixed-use type;
- official configuration names;
- current status and possession wording;
- RERA number and official RERA URL where available;
- approved plan / area statement;
- current price wording (use `On Request` unless an approved, dated source supports a figure);
- approved brochure, floor plans and image usage rights;
- architect/design credits only when the official source supports them;
- a dated verification note and source owner.

Do not infer unit types, combined-unit options, carpet areas, prices, travel times, amenities, possession or availability. If evidence is incomplete, omit the field or mark the project `published: false` / `indexable: false`.

## 2. Add the project record

Add one record to `VENUS_PROJECTS` in `src/lib/seo/venusProjects.ts`.

Required publishing fields:

```ts
{
  slug,
  name,
  shortName,
  developer,
  city,
  area,
  microMarket,
  lastVerified,
  published,
  indexable,
  featured,
  status,
  projectType,
  configurations,
  priceDisplay,
  possession,
  relatedLocationSlugs,
  relatedConfigurationSlugs,
  relatedProjectSlugs,
  relatedArticleSlugs,
  title,
  description,
  h1,
  eyebrow,
  intro,
  facts,
  content,
  faq,
  images,
  amenities
}
```

Optional fields include `address`, coordinates, carpet area, unit sizes, RERA URL, architect, floor plans, brochure, nearby landmarks and connectivity. Only add them when verified.

Rules:

- Slug: lowercase kebab-case and stable after launch.
- Title, description, H1 and canonical purpose: unique across the site.
- Images: local or approved CDN assets, descriptive alt text, no developer hotlinking.
- `lastVerified`: the date facts were checked, not the deploy date.
- `published`: controls public portfolio eligibility.
- `indexable`: controls sitemap and search eligibility.
- Relationships must reference existing project, hub or article slugs.

## 3. Images and media

Place optimized project images under `public/projects/` and document sources in `docs/project-image-sources.md`.

- Prefer WebP/AVIF for photos and renderings.
- Supply a strong hero image and at least one secondary image when licensed assets exist.
- Keep meaningful alt text factual and concise; label artist impressions in captions.
- Avoid autoplay project video. If video is essential, provide a poster, defer loading and respect reduced-motion/data-saver preferences.
- Verify every referenced local asset exists before publishing.

## 4. Route behavior

The dynamic route `/projects/$slug` renders any published project record, so a normal new project does not need a dedicated route file.

Create a dedicated route only when a project has a genuinely different experience. Never create a second indexable URL for the same project. If an old/shorthand URL exists, add a permanent redirect to `/projects/{slug}` and keep the old URL out of the sitemap and internal navigation.

Unknown or unpublished project slugs must return a genuine 404, not a soft-404 template.

## 5. Connect discovery hubs

Relationships drive automatic inclusion:

- Add the relevant locality slug to `relatedLocationSlugs`.
- Add `3-bhk-ahmedabad`, `luxury-4bhk-ahmedabad` or `luxury-5bhk-ahmedabad` only when the verified configuration supports it.
- Add closely comparable published projects to `relatedProjectSlugs`.
- Add only live article slugs to `relatedArticleSlugs`.

For a new location page, add a genuinely unique record to `DISCOVERY_HUBS`. Its market and decision copy must describe that locality; do not make a citywide template with only the place name swapped. Do not publish an empty location hub.

## 6. Metadata and schema

The project head builder supplies canonical, robots, Open Graph, Twitter and JSON-LD metadata. Verify the resulting server HTML contains:

- one title and meta description;
- one self-referencing canonical;
- one visible H1;
- one primary `og:image`;
- valid `WebPage`/project, `BreadcrumbList` and `FAQPage` data where applicable;
- only factual values that are also visible on the page.

Never add self-authored review/rating schema, unsupported availability, fake pricing or a business address copied from a different location.

## 7. Lead flow

- Keep the basic project content public and readable without OTP.
- Gate brochure/floor-plan downloads or lead submission actions, not core copy.
- Pass the project name into the lead form.
- Preserve OTP validation and CRM notification behavior.
- Send analytics events without name, email, phone, address or other PII.
- Test form validation, OTP start, incorrect OTP, successful OTP, submission, duplicate clicks and backend failure messaging.

## 8. Required local QA

Run:

```bash
npm run audit:seo:source
npx tsc --noEmit
npm run lint
npm run build
npm run validate:seo
```

Also verify:

- project lookup by slug;
- `/projects` card and filters;
- matching configuration and location hubs;
- project-to-project and project-to-article links;
- sitemap inclusion only when published/indexable;
- redirect and 404 behavior;
- desktop and mobile layout;
- lead capture and CRM delivery;
- no console errors or failed assets.

The source audit must report no duplicate metadata/canonicals, broken relationships, route collisions or internal links to redirects. Advisory title/description lengths require editorial review but are not automatically fatal.

## 9. Pre-deploy approval

Obtain explicit owner approval for:

- project facts and last-verified date;
- RERA and legal wording;
- images and usage rights;
- price/possession wording;
- destination phone, WhatsApp and CRM routing;
- analytics environment;
- canonical URL and redirect list.

## 10. Post-deploy verification

On production, request each of these directly (not only through client navigation):

- project URL returns 200;
- canonical matches the final HTTPS URL;
- page appears once in `/sitemap.xml`;
- matching hub cards link directly to the project;
- retired aliases return one-hop 301/308;
- unknown project slug returns 404;
- structured-data validator has no parsing errors;
- Search Console URL Inspection sees indexable server HTML.

Submit or refresh the sitemap, request indexing for the project and its affected hubs, and monitor Coverage, Enhancements, Core Web Vitals, queries and lead events for at least four weeks.
