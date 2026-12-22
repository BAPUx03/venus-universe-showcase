import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), ".output", "public");
const htmlFiles = [];
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name.endsWith(".html")) htmlFiles.push(path);
  }
}
walk(root);

const redirects = new Set([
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
const missing = new Map();
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const [, href] of html.matchAll(/\bhref="(\/[^"]*)"/g)) {
    const pathname = decodeURIComponent(href.split(/[?#]/, 1)[0]).replace(/\/$/, "") || "/";
    // Lovable serves these media URLs on the production domain outside Netlify's static output.
    if (
      pathname.startsWith("/assets/") ||
      pathname.startsWith("/api/") ||
      pathname.startsWith("/__l5e/assets-v1/") ||
      redirects.has(pathname)
    )
      continue;
    const target =
      pathname === "/" ? join(root, "index.html") : join(root, pathname.slice(1), "index.html");
    const asset = join(root, pathname.slice(1));
    if (!existsSync(target) && !existsSync(asset)) {
      const sources = missing.get(pathname) ?? new Set();
      sources.add(file.slice(root.length + 1));
      missing.set(pathname, sources);
    }
  }
}

if (missing.size) {
  for (const [path, sources] of missing)
    console.error(`${path} linked from ${[...sources].slice(0, 3).join(", ")}`);
  process.exitCode = 1;
} else console.log(`[links] ${htmlFiles.length} HTML files have no missing internal link targets.`);
