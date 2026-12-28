// Tests scripts/seo-guard.mjs with made-up changes.   node scripts/test-seo-guard.mjs
import { guard } from "./seo-guard.mjs";

const siteText = 'carpet: "RERA carpet area 2,051 to 2,459 sq ft", rera: "PR/GJ/AHMEDABAD/OLD123", title: "Property from 5 to 7 Crore"';
const FILE = "src/lib/seo/landingPages.ts";
const change = (line, file = FILE) => guard({ changed: [file], added: { [file]: [line] }, siteText });
const passes = (label, result) => [label, result.problems.length === 0];
const blocks = (label, result) => [label, result.problems.length > 0];

const cases = [
  passes("a normal sentence", change('"Homes sit close to the Nehrunagar circle."')),
  passes("a budget already on the site", change('"Compare homes from 5 to 7 Crore."')),
  passes("a RERA number already on the site", change('"RERA: PR/GJ/AHMEDABAD/OLD123"')),
  passes("asking for the price", change('"Price is shared on request."')),
  passes("the change log", change("### 2027-01-04: x", "docs/seo-log.md")),
  passes("the homepage", change('"New answer"', "src/routes/index.tsx")),
  passes("a project page", change('"New answer"', "src/routes/projects/venus-pashmina-bodakdev.tsx")),
  passes("llms.txt", change('"New line"', "src/routes/llms[.]txt.ts")),
  blocks("a new price in crore", change('"Homes start at 9.5 crore."')),
  blocks("a price in rupees", change('"From ₹ 9,50,00,000"')),
  blocks("a new RERA number", change('"RERA: PR/GJ/AHMEDABAD/NEW999"')),
  blocks("a possession date", change('"Possession is expected by December 2029."')),
  blocks("a new carpet area", change('"The carpet area is 4,200 sq ft."')),
  blocks("a portal link", change('"https://www.99acres.com/venus"')),
  blocks("an embedded page", change('<iframe src="x">')),
  blocks("hiding a page from Google", change('content: "noindex"')),
  blocks("the enquiry popup", change("x", "src/components/site/LeadGate.tsx")),
  blocks("the OTP form", change("x", "src/components/site/OtpModal.tsx")),
  blocks("the contact form", change("x", "src/components/site/Contact.tsx")),
  blocks("the booking page", change("x", "src/routes/eoi.tsx")),
  blocks("analytics", change("x", "src/lib/analytics.ts")),
  blocks("lead delivery", change("x", "src/lib/notifyLead.ts")),
  blocks("an API route", change("x", "src/routes/api/public/notify-lead.ts")),
  blocks("the database", change("x", "src/integrations/supabase/client.ts")),
  blocks("its own checks", change("x", "scripts/seo-guard.mjs")),
  blocks("its own rules", change("x", "docs/SEO_AGENT.md")),
  blocks("the workflow", change("x", ".github/workflows/seo-agent.yml")),
  blocks("packages", change("x", "package.json")),
  blocks("a deleted file", guard({ changed: [FILE], deleted: [FILE], added: {}, siteText })),
  blocks("far too much text", guard({ changed: [FILE], added: { [FILE]: Array(1000).fill("x") }, siteText })),
  ["a new figure is shown to the reviewer", change('"The airport is 22 km away."').notes.length === 1],
];
const failed = cases.filter(([, ok]) => !ok);
for (const [label] of failed) console.error(`FAIL ${label}`);
console.log(`[test-seo-guard] ${cases.length - failed.length} of ${cases.length} passed`);
process.exitCode = failed.length ? 1 : 0;
