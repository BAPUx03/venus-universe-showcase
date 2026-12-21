// Compares our key pages with the pages that compete for the same searches, and
// measures our mobile speed with Lighthouse. Public pages only, no credentials.
//
// Writes data/seo/competitors.json and data/seo/speed.json (git-ignored).
// A page that blocks us or times out is recorded as an error, never fatal.

import { execFile } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const OUT_DIR = "data/seo";
const SITE = "https://venusuniverse.in";
const LIGHTHOUSE = "lighthouse@13.9.1";
const SPEED_PAGES = [
  "/",
  "/property-in-nehrunagar-ahmedabad",
  "/luxury-4bhk-ahmedabad",
  "/projects",
];

// Rivals per search topic. Add pages found during research when they rank above us.
const TOPICS = [
  {
    topic: "4 BHK flats in Ahmedabad",
    ours: ["/luxury-4bhk-ahmedabad"],
    rivals: [
      "https://www.sobha.com/4bhk-flats-in-ahmedabad/",
      "https://www.homebazaar.com/4bhk-flats-in-ahmedabad",
      "https://www.adanirealty.com/residential-projects/ahmedabad/ambrosia",
    ],
  },
  {
    topic: "Property in Nehrunagar",
    ours: ["/property-in-nehrunagar-ahmedabad", "/locations/nehrunagar"],
    rivals: [
      "https://www.squareyards.com/projects-in-nehru-nagar-ahmedabad",
      "https://www.squareyards.com/nehru-nagar-in-ahmedabad-overview-66033",
    ],
  },
  {
    topic: "Under-construction projects in Ahmedabad",
    ours: ["/under-construction-projects-ahmedabad"],
    rivals: ["https://www.homebazaar.com/under-construction-projects-in-ahmedabad"],
  },
  {
    topic: "Ahmedabad developers",
    ours: ["/", "/projects"],
    rivals: ["https://shivalikgroup.com/", "https://www.goyalco.com/"],
  },
];

const strip = (html) =>
  html
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const count = (html, pattern) => (html.match(pattern) ?? []).length;

async function outline(url) {
  try {
    const response = await fetch(url, {
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; seo-page-check/1.0)",
        accept: "text/html",
      },
      signal: AbortSignal.timeout(25_000),
    });
    if (!response.ok) return { url, error: `HTTP ${response.status}` };
    const html = await response.text();
    const schema = new Set();
    for (const [, json] of html.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/gi))
      for (const [, type] of json.matchAll(/"@type"\s*:\s*"([^"]+)"/g)) schema.add(type);
    return {
      url,
      title: strip(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ""),
      words: strip(html).split(" ").length,
      images: count(html, /<img\b/gi),
      tables: count(html, /<table\b/gi),
      showsPrices: /₹\s?\d|Rs\.?\s?\d/.test(strip(html)),
      schema: [...schema],
      headings: [...html.matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/gi)]
        .map(([, level, text]) => `h${level}: ${strip(text)}`)
        .slice(0, 60),
    };
  } catch (error) {
    return { url, error: error.message };
  }
}

async function speed(path) {
  const file = join(OUT_DIR, "lighthouse.tmp.json");
  try {
    await run(
      "npx",
      [
        "--yes",
        LIGHTHOUSE,
        `${SITE}${path}`,
        "--quiet",
        "--chrome-flags=--headless=new",
        "--only-categories=performance,accessibility,seo",
        "--output=json",
        `--output-path=${file}`,
      ],
      { timeout: 150_000 },
    );
    const { categories, audits } = JSON.parse(readFileSync(file, "utf8"));
    return {
      path,
      scores: Object.fromEntries(
        Object.values(categories).map(({ id, score }) => [id, Math.round(score * 100)]),
      ),
      largestContentfulPaint: audits["largest-contentful-paint"].displayValue,
      layoutShift: audits["cumulative-layout-shift"].displayValue,
      blockingTime: audits["total-blocking-time"].displayValue,
      failedAudits: Object.values(audits)
        .filter((audit) => audit.score !== null && audit.score < 0.5)
        .map((audit) => audit.title),
    };
  } catch (error) {
    return { path, error: String(error.message).split("\n")[0] };
  } finally {
    rmSync(file, { force: true });
  }
}

mkdirSync(OUT_DIR, { recursive: true });
const topics = await Promise.all(
  TOPICS.map(async ({ topic, ours, rivals }) => ({
    topic,
    ours: await Promise.all(ours.map((path) => outline(`${SITE}${path}`))),
    rivals: await Promise.all(rivals.map(outline)),
  })),
);
writeFileSync(join(OUT_DIR, "competitors.json"), `${JSON.stringify(topics, null, 2)}\n`);

// One at a time: parallel runs slow each other down and distort the scores.
const speeds = [];
for (const path of SPEED_PAGES) speeds.push(await speed(path));
writeFileSync(join(OUT_DIR, "speed.json"), `${JSON.stringify(speeds, null, 2)}\n`);

const pages = topics.flatMap(({ ours, rivals }) => [...ours, ...rivals]);
console.log(
  `[seo-pages] compared ${pages.filter((page) => !page.error).length} of ${pages.length} pages`,
);
console.log(
  `[seo-pages] speed measured on ${speeds.filter((page) => !page.error).length} of ${speeds.length} pages`,
);
for (const page of [...pages, ...speeds].filter((item) => item.error))
  console.log(`[seo-pages] skipped ${page.url ?? page.path}: ${page.error}`);
