const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const ROOT = process.cwd();
const failures = [];
const warnings = [];

function loadTypeScript(relativePath, dependencies = {}) {
  const file = path.resolve(ROOT, relativePath);
  const source = fs.readFileSync(file, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const module = { exports: {} };
  const localRequire = (id) => dependencies[id] ?? require(id);
  new Function("require", "module", "exports", "__filename", "__dirname", output)(
    localRequire,
    module,
    module.exports,
    file,
    path.dirname(file),
  );
  return module.exports;
}

const social = {
  PRIMARY_SOCIAL_IMAGE: "https://venusuniverse.in/project-og/the-universe-by-venus-nehrunagar.png",
};
const projects = loadTypeScript("src/lib/seo/venusProjects.ts", {
  "@/lib/seo/socialImages": social,
});
const discovery = loadTypeScript("src/lib/seo/discoveryHubs.ts", {
  "./venusProjects": projects,
  "./socialImages": social,
});
const landings = loadTypeScript("src/lib/seo/landingPages.ts", {
  "@/lib/seo/socialImages": social,
  "@/lib/seo/venusProjects": projects,
});
const researched = loadTypeScript("src/content/researchedInsights.ts");
const insights = loadTypeScript("src/content/insights.ts", {
  "@/assets/hero-tower.webp": "/assets/hero-tower.webp",
  "./researchedInsights": researched,
  "@/lib/seo/venusProjects": projects,
});
const categories = loadTypeScript("src/content/insightCategories.ts", {
  "./insights": insights,
});

const records = [
  {
    path: "/",
    title: "The Universe by Venus | Premium 4 BHK Nehrunagar",
    description:
      "Discover The Universe by Venus, a 7-acre, 10-block luxury community in Nehrunagar with premium 4 BHK residences and RERA carpet areas from 1,546 sq ft.",
    canonical: "https://venusuniverse.in",
    h1: "Premium 4 BHK Residences in Nehrunagar, Ahmedabad",
  },
  (() => {
    const head = projects.buildProjectHubHead();
    return headRecord("/projects", "Venus Projects in Ahmedabad", head);
  })(),
];

const discoverySlugs = new Set(
  discovery.DISCOVERY_PATHS.filter((item) => !item.startsWith("/locations/")).map((item) =>
    item.slice(1),
  ),
);
for (const slug of landings.LANDING_SLUGS.filter((item) => !discoverySlugs.has(item))) {
  const config = landings.LANDING_PAGES[slug];
  records.push(headRecord(`/${slug}`, config.h1, landings.buildLandingHead(slug)));
}
for (const routePath of discovery.DISCOVERY_PATHS) {
  const config = discovery.DISCOVERY_HUBS[routePath];
  records.push(headRecord(routePath, config.h1, discovery.buildDiscoveryHead(routePath)));
}
for (const project of projects.INDEXABLE_PROJECTS) {
  records.push(
    headRecord(`/projects/${project.slug}`, project.h1, projects.buildProjectHead(project.slug)),
  );
}
records.push({
  path: "/insights",
  title: "Ahmedabad Property Insights & Venus Project Guides",
  description:
    "Ahmedabad property insights, Venus project guides, location comparisons, NRI resources and practical buyer due diligence.",
  canonical: "https://venusuniverse.in/insights",
  h1: "Ahmedabad Property Insights & Venus Project Guides",
});
for (const slug of categories.INSIGHT_CATEGORY_SLUGS.filter(
  (item) => categories.postsInCategory(item).length > 1,
)) {
  const category = categories.INSIGHT_CATEGORIES[slug];
  records.push({
    path: `/insights/category/${slug}`,
    title: `${category.title} | Venus Universe Insights`,
    description: category.description,
    canonical: `https://venusuniverse.in/insights/category/${slug}`,
    h1: category.title,
  });
}
for (const slug of insights.INSIGHT_SLUGS) {
  const post = insights.INSIGHTS[slug];
  records.push(headRecord(`/insights/${slug}`, post.h1, insights.buildInsightHead(slug)));
}

function headRecord(pathname, h1, head) {
  const meta = head.meta ?? [];
  return {
    path: pathname,
    title: meta.find((item) => item.title)?.title ?? "",
    description: meta.find((item) => item.name === "description")?.content ?? "",
    canonical: head.links?.find((item) => item.rel === "canonical")?.href ?? "",
    h1,
    scripts: head.scripts ?? [],
  };
}

function duplicates(field) {
  const map = new Map();
  for (const record of records) {
    const value = record[field];
    if (!value) continue;
    map.set(value, [...(map.get(value) ?? []), record.path]);
  }
  return [...map.entries()].filter(([, paths]) => paths.length > 1);
}

for (const record of records) {
  if (!record.title) failures.push(`${record.path}: missing title`);
  if (!record.description) failures.push(`${record.path}: missing meta description`);
  if (!record.h1) failures.push(`${record.path}: missing H1 configuration`);
  const expected = `https://venusuniverse.in${record.path === "/" ? "" : record.path}`;
  if (record.canonical !== expected)
    failures.push(
      `${record.path}: canonical ${record.canonical || "missing"}, expected ${expected}`,
    );
  if (record.title.length > 60)
    warnings.push(`${record.path}: title is ${record.title.length} characters`);
  if (record.description.length > 160)
    warnings.push(`${record.path}: description is ${record.description.length} characters`);
  for (const script of record.scripts ?? []) {
    if (script.type !== "application/ld+json") continue;
    try {
      JSON.parse(script.children);
    } catch {
      failures.push(`${record.path}: invalid JSON-LD`);
    }
  }
}
for (const [value, paths] of duplicates("title"))
  failures.push(`duplicate title on ${paths.join(", ")}: ${value}`);
for (const [value, paths] of duplicates("description"))
  failures.push(`duplicate description on ${paths.join(", ")}: ${value}`);
for (const [value, paths] of duplicates("canonical"))
  failures.push(`duplicate canonical on ${paths.join(", ")}: ${value}`);

for (const project of projects.PUBLISHED_PROJECTS) {
  for (const slug of project.relatedProjectSlugs)
    if (!projects.VENUS_PROJECTS[slug])
      failures.push(`${project.slug}: missing related project ${slug}`);
  for (const slug of project.relatedArticleSlugs)
    if (!insights.INSIGHTS[slug]) failures.push(`${project.slug}: missing related article ${slug}`);
  for (const location of project.relatedLocationSlugs)
    if (!discovery.DISCOVERY_HUBS[`/locations/${location}`])
      failures.push(`${project.slug}: missing location hub ${location}`);
  for (const configuration of project.relatedConfigurationSlugs)
    if (!discovery.DISCOVERY_HUBS[`/${configuration}`])
      failures.push(`${project.slug}: missing configuration hub ${configuration}`);
}

const routeTree = fs.readFileSync(path.resolve(ROOT, "src/routeTree.gen.ts"), "utf8");
const fullPaths = [...routeTree.matchAll(/fullPath:\s*'([^']+)'/g)].map((match) => match[1]);
for (const [route, count] of Object.entries(
  Object.fromEntries(
    [...new Set(fullPaths)].map((item) => [
      item,
      fullPaths.filter((candidate) => candidate === item).length,
    ]),
  ),
)) {
  if (count > 1) failures.push(`route collision: ${route}`);
}
for (const required of [
  "/projects/$slug",
  "/locations/$location",
  "/3-bhk-ahmedabad",
  "/luxury-5bhk-ahmedabad",
]) {
  if (!routeTree.includes(required)) failures.push(`generated route tree missing ${required}`);
}
if (routeTree.includes("/4-bhk-ahmedabad"))
  failures.push("competing /4-bhk-ahmedabad route exists");
if (JSON.stringify(projects.VENUS_PROJECTS).includes("qa-test-project"))
  failures.push("temporary QA project was not removed");

// A page takes its title and text from one file. An entry its route does not use
// looks editable but changes nothing on the site, so it must not exist.
for (const slug of Object.keys(landings.LANDING_PAGES))
  requireRouteUses(slug, "buildLandingHead", `"${slug}"`, "landingPages.ts LANDING_PAGES");
for (const slug of Object.keys(landings.LANDING_BODIES))
  if (!landings.LANDING_PAGES[slug])
    failures.push(`landingPages.ts LANDING_BODIES: "${slug}" has no LANDING_PAGES entry`);
for (const slug of discoverySlugs)
  requireRouteUses(slug, "buildDiscoveryHead", `"/${slug}"`, "discoveryHubs.ts");

function requireRouteUses(slug, builder, reference, source) {
  const route = `src/routes/${slug}.tsx`;
  const file = path.resolve(ROOT, route);
  if (!fs.existsSync(file)) {
    failures.push(`${source}: "${slug}" is unused, ${route} does not exist`);
    return;
  }
  const code = fs.readFileSync(file, "utf8");
  if (!code.includes(`${builder}(`) || !code.includes(reference))
    failures.push(`${source}: "${slug}" is unused, ${route} takes its content from elsewhere`);
}

const redirectTargets = new Set([
  "/pashmina",
  "/venus-projects-ahmedabad",
  "/5bhk-nehrunagar-ahmedabad",
  "/luxury-5bhk-nehrunagar",
  "/luxury-flats-in-ahmedabad",
  "/luxury-apartments-central-ahmedabad",
  "/flats-for-sale-in-ahmedabad",
  "/new-luxury-project-ahmedabad",
  "/gated-community-ahmedabad",
  "/ultra-luxury-apartments-ahmedabad",
  "/4bhk-nehrunagar-ahmedabad",
  "/luxury-4bhk-nehrunagar",
  "/large-carpet-area-flats-ahmedabad",
  "/flats-near-iim-ahmedabad",
  "/luxury-apartments-ashram-road-ahmedabad",
  "/nri-buy-property-ahmedabad",
  "/nri-property-investment-ahmedabad",
  "/nri-buy-property-ahmedabad-from-dubai",
]);
const sourceFiles = walk(path.resolve(ROOT, "src")).filter((file) => /\.(ts|tsx)$/.test(file));
for (const file of sourceFiles) {
  const routeMatch = file.match(/routes[\\/]([^\\/]+)\.tsx$/);
  if (routeMatch && redirectTargets.has(`/${routeMatch[1]}`)) continue;
  const source = fs.readFileSync(file, "utf8");
  for (const match of source.matchAll(/(?:href|to)(?:=|:)\s*["'`]([^"'`#?]+)["'`]/g)) {
    if (redirectTargets.has(match[1]))
      failures.push(`${path.relative(ROOT, file)} links to redirect ${match[1]}`);
  }
}

function walk(directory) {
  const output = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) output.push(...walk(file));
    else output.push(file);
  }
  return output;
}

if (warnings.length)
  console.warn(`[seo-source] ${warnings.length} advisory warnings:\n- ${warnings.join("\n- ")}`);
if (failures.length) {
  console.error(`[seo-source] ${failures.length} failures:\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log(
  `[seo-source] PASS ${records.length} indexable records: unique metadata/canonicals, valid JSON-LD, valid relationships, no route collisions or links to redirects.`,
);
