// Fails if Search Console or GA4 figures appear in text that will be public.
//
// This repository is public, so real traffic numbers must stay out of commits,
// pull requests and workflow logs. Checks the SEO log and the agent's hand-off
// files. Prints file and line only, never the matching text, because workflow
// logs are public too.

import { existsSync, readFileSync } from "node:fs";

const FILES = [
  "docs/seo-log.md",
  ".seo-run/pr-title.txt",
  ".seo-run/pr-body.md",
  ".seo-run/no-changes.md",
];

const METRIC =
  "(?:clicks?|impressions?|impr|ctr|click-through rate|sessions?|users|visits|visitors|key events?|conversions|referrals)";
const NUMBER = "\\d[\\d,.]*\\s*[%k]?";
// Words that join a metric to its value; "CTR rewrites for 3 pages" must pass.
const LINK =
  "(?:is|are|was|were|of|at|by|to|from|up|down|rose|fell|grew|dropped|increased|decreased|went|about|around|roughly|only|just|over|under|nearly|now)";
const PATTERNS = [
  // "25 clicks", "5% CTR", "1,000 organic impressions"
  new RegExp(`${NUMBER}\\s+(?:[a-z-]+\\s+)?${METRIC}\\b`, "i"),
  // "CTR: 5%", "clicks rose from 25", "impressions | 1,000"
  new RegExp(`\\b${METRIC}\\b(?:\\s*[:=|(~]\\s*|\\s+(?:${LINK}\\s+){0,3})${NUMBER}`, "i"),
  // "30% increase in clicks", "20 % more impressions"
  new RegExp(`\\d\\s*%\\s+(?:[a-z]+\\s+){0,3}${METRIC}\\b`, "i"),
  // "position 5.5", "ranked at 12"
  /\b(?:position|pos|rank(?:s|ed|ing)?)\b\.?(?:\s*[:=|(~]\s*|\s+(?:[a-z]+\s+){0,2})#?\d/i,
];

const problems = [];
for (const file of FILES) {
  if (!existsSync(file)) continue;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, index) => {
      if (PATTERNS.some((pattern) => pattern.test(line))) problems.push(`${file}:${index + 1}`);
    });
}

if (problems.length) {
  console.error("[private-numbers] FAIL: possible traffic figures in public text. Describe them in words:");
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log("[private-numbers] PASS");
