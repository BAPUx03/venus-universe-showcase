// Checks the live website the way a visitor and Google receive it.
//   node scripts/seo-live-check.mjs
// Every sitemap page must load with a title, heading, canonical and analytics, and the
// enquiry address must answer. Also reports when a merged change is still unpublished:
// public/seo-version.txt on main names the newest one, and Lovable's Publish puts it live.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const SITE = process.env.SEO_SITE ?? "https://venusuniverse.in";
const ANALYTICS = "G-0ZYZ0P3K5W";
const VERSION_FILE = "public/seo-version.txt";
const HOURS_TO_PUBLISH = 30;

async function get(path, options = {}) {
  let last;
  // A second and third try, so one hiccup is not reported as a broken website.
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await new Promise((done) => setTimeout(done, 4000));
    try {
      last = await fetch(SITE + path, { signal: AbortSignal.timeout(20000), ...options });
      if (last.status < 500) return { status: last.status, text: await last.text() };
    } catch (error) {
      last = { status: error.name };
    }
  }
  return { status: last.status, text: "" };
}

const problems = [];
const sitemap = await get("/sitemap.xml");
const paths = [...sitemap.text.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
if (paths.length < 30) problems.push(`the sitemap lists only ${paths.length} pages (status ${sitemap.status})`);

async function checkPage(path) {
  const { status, text } = await get(path);
  if (status !== 200) return problems.push(`${path} does not load (${status})`);
  for (const [name, pattern] of [
    ["a title", /<title>[^<]+<\/title>/i],
    ["a heading", /<h1[\s>]/i],
    ["a canonical link", /<link[^>]+rel="canonical"/i],
    ["analytics", new RegExp(ANALYTICS)],
  ])
    if (!pattern.test(text)) problems.push(`${path} lost ${name}`);
}
const queue = [...paths, "/eoi"];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const path = queue.shift();
      if (path === "/eoi") {
        const { status } = await get(path);
        if (status !== 200) problems.push(`the booking page ${path} does not load (${status})`);
      } else await checkPage(path);
    }
  }),
);

// An empty request must be refused as incomplete. It creates no lead.
const lead = await get("/api/public/notify-lead", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: "{}",
});
if (lead.status < 400 || lead.status >= 500 || lead.status === 404)
  problems.push(`the enquiry address answered ${lead.status} to an empty enquiry, expected a refusal`);

if (existsSync(VERSION_FILE)) {
  const wanted = readFileSync(VERSION_FILE, "utf8").trim();
  const merged = execFileSync("git", ["log", "-1", "-m", "--first-parent", "--format=%cI", "--", VERSION_FILE], { encoding: "utf8" }).trim();
  const live = (await get(`/seo-version.txt?${Date.now()}`)).text.trim();
  const hours = (Date.now() - Date.parse(merged)) / 3600000;
  if (wanted === live) console.log("[live-check] the newest change is live");
  else if (hours > HOURS_TO_PUBLISH) problems.push("a merged change is not live yet: click Publish in Lovable");
  else console.log("[live-check] a merged change is waiting for Publish in Lovable");
}

if (problems.length) {
  console.error(`[live-check] FAIL\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`[live-check] PASS: ${paths.length} pages, the booking page and the enquiry address work`);
