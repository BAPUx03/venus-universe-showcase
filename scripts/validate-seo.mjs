// Post-build validation of the actual SSR responses that crawlers receive.

import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const serverBundle = [resolve(".output/server/index.mjs"), resolve("dist/server/server.js")].find(
  existsSync,
);
if (!serverBundle) {
  console.error("[seo] Build output is missing. Run npm run build first.");
  process.exit(1);
}

const mod = await import(pathToFileURL(serverBundle).href);
const handler = mod.default ?? mod.server;
const origin = "https://venusuniverse.in";
const failures = [];

async function get(pathname) {
  return handler.fetch(
    new Request(`${origin}${pathname}`, { headers: { "user-agent": "venus-seo-validator" } }),
    { ASSETS: { fetch: () => new Response(null, { status: 404 }) } },
    { waitUntil: () => undefined },
  );
}

function extract(html, pattern) {
  return (
    html
      .match(pattern)?.[1]
      ?.replace(/<[^>]+>/g, "")
      .trim() ?? ""
  );
}

const sitemapResponse = await get("/sitemap.xml");
if (!sitemapResponse.ok) failures.push(`sitemap returned ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (match) => new URL(match[1]).pathname,
);

for (const retired of [
  "/venus-projects-ahmedabad",
  "/5bhk-nehrunagar-ahmedabad",
  "/luxury-5bhk-nehrunagar",
  "/eoi",
]) {
  if (paths.includes(retired)) failures.push(`${retired} must not be in the sitemap`);
}

const titles = new Map();
for (const pathname of paths) {
  const response = await get(pathname);
  if (response.status !== 200) {
    failures.push(`${pathname} returned ${response.status}`);
    continue;
  }
  const html = await response.text();
  const title = extract(html, /<title>(.*?)<\/title>/is);
  const description = extract(
    html,
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/is,
  );
  const canonical = extract(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/is);
  const h1 = extract(html, /<h1[^>]*>(.*?)<\/h1>/is);

  if (!title) failures.push(`${pathname} has no title`);
  if (!description) failures.push(`${pathname} has no meta description`);
  if (!canonical) failures.push(`${pathname} has no canonical`);
  if (!h1) failures.push(`${pathname} has no H1`);
  if (canonical && new URL(canonical).pathname.replace(/\/$/, "") !== pathname.replace(/\/$/, "")) {
    failures.push(`${pathname} canonical points to ${canonical}`);
  }
  if (titles.has(title))
    failures.push(`${pathname} duplicates the title used by ${titles.get(title)}`);
  titles.set(title, pathname);
}

const eoiHtml = await (await get("/eoi")).text();
if (!/name=["']robots["'][^>]+content=["']noindex, follow["']/i.test(eoiHtml)) {
  failures.push("/eoi must be noindex, follow");
}

const notFound = await get("/__seo_not_found__");
if (notFound.status !== 404)
  failures.push(`unknown route returned ${notFound.status}, expected 404`);

for (const pathname of [
  "/projects",
  "/projects/venus-pashmina-bodakdev",
  "/3-bhk-ahmedabad",
  "/luxury-4bhk-ahmedabad",
  "/luxury-5bhk-ahmedabad",
  "/locations/nehrunagar",
  "/locations/bodakdev",
  "/locations/naranpura",
  "/locations/shela",
  "/insights/category/buyer-guides",
]) {
  if (!paths.includes(pathname)) failures.push(`${pathname} is missing from the sitemap`);
}

for (const [pathname, destination] of [
  ["/venus-projects-ahmedabad", "/projects"],
  ["/5bhk-nehrunagar-ahmedabad", "/luxury-5bhk-ahmedabad"],
  ["/luxury-5bhk-nehrunagar", "/luxury-5bhk-ahmedabad"],
  ["/luxury-flats-in-ahmedabad", "/"],
  ["/luxury-apartments-central-ahmedabad", "/"],
  ["/flats-for-sale-in-ahmedabad", "/"],
  ["/new-luxury-project-ahmedabad", "/"],
  ["/gated-community-ahmedabad", "/"],
  ["/ultra-luxury-apartments-ahmedabad", "/"],
  ["/4bhk-nehrunagar-ahmedabad", "/property-in-nehrunagar-ahmedabad"],
  ["/luxury-4bhk-nehrunagar", "/property-in-nehrunagar-ahmedabad"],
  ["/large-carpet-area-flats-ahmedabad", "/luxury-4bhk-ahmedabad"],
  ["/flats-near-iim-ahmedabad", "/locations/nehrunagar"],
  ["/luxury-apartments-ashram-road-ahmedabad", "/locations/nehrunagar"],
  ["/nri-buy-property-ahmedabad", "/insights/nri-guide-buying-luxury-property-ahmedabad"],
  ["/nri-property-investment-ahmedabad", "/insights/nri-guide-buying-luxury-property-ahmedabad"],
  [
    "/nri-buy-property-ahmedabad-from-dubai",
    "/insights/nri-guide-buying-luxury-property-ahmedabad",
  ],
]) {
  const response = await get(pathname);
  if (![301, 308].includes(response.status))
    failures.push(`${pathname} returned ${response.status}, expected a permanent redirect`);
  const location = response.headers.get("location");
  if (location && new URL(location, origin).pathname !== destination)
    failures.push(`${pathname} redirects to ${location}, expected ${destination}`);
}

const fiveBhkHtml = await (await get("/luxury-5bhk-ahmedabad")).text();
if (!fiveBhkHtml.includes("Luxury 5 BHK Apartments in Ahmedabad"))
  failures.push("5 BHK hub H1 is absent from server HTML");
if (!fiveBhkHtml.includes("Venus Pashmina"))
  failures.push("5 BHK hub does not include its verified matching project");

const pashminaHtml = await (await get("/projects/venus-pashmina-bodakdev")).text();
if (!pashminaHtml.includes("Is Venus Pashmina ready to move?"))
  failures.push("Pashmina FAQ question is absent from server HTML");
if (!pashminaHtml.includes("Pashmina in Bodakdev is a ready-to-move"))
  failures.push("Pashmina FAQ answer is absent from server HTML");
if (!pashminaHtml.includes("projects/pashmina-hero.webp"))
  failures.push("Pashmina project social image is absent from server HTML");
const pashminaOgImages = [
  ...pashminaHtml.matchAll(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"[^>]*>/g),
].map((match) => match[1]);
if (pashminaOgImages.length !== 1 || !pashminaOgImages[0].includes("projects/pashmina-hero.webp"))
  failures.push(`Pashmina has incorrect OG images: ${pashminaOgImages.join(", ")}`);

if (failures.length) {
  console.error(`[seo] Validation failed:\n- ${failures.join("\n- ")}`);
  process.exit(1);
}

console.log(
  `[seo] Validated ${paths.length} indexable URLs, /eoi noindex, and genuine 404 handling.`,
);
