// Pulls search and analytics data for the SEO agent into data/seo/.
// That folder is git-ignored: this repository is public and the data is private.
//
// Sources (all read-only):
//   - Google Search Console: queries, pages, query+page, for the last 28 days
//     and the 28 days before that, so changes can be measured.
//   - Google URL inspection: whether each page in the live sitemap is indexed.
//   - Google Analytics 4: landing pages (sessions, engagement, key events),
//     enquiries per landing page, page, source and device, all events, and
//     traffic sources, including AI
//     assistants (ChatGPT, Perplexity, Gemini...).
//
// Environment:
//   GOOGLE_SA_KEY     service-account JSON (the whole file contents)
//   GSC_SITE_URL      e.g. "sc-domain:venusuniverse.in" or "https://venusuniverse.in/"
//   GA4_PROPERTY_ID   numeric GA4 property id, e.g. "412345678"
//
// Any source whose credentials are missing is skipped with a note, so the agent
// can still run code-only audits. No dependencies: uses Node's built-in crypto.

import { createSign } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "data/seo";
const DAY = 24 * 60 * 60 * 1000;
// Search Console data lags by ~2-3 days; end the window where data is complete.
const LAG_DAYS = 3;
const WINDOW_DAYS = 28;
const ROW_LIMIT = 1000;
const SITEMAP_URL = "https://venusuniverse.in/sitemap.xml";
// Sent by the site after a visitor completes an enquiry (see src/lib/analytics.ts).
const LEAD_EVENT = "generate_lead";

const AI_SOURCES =
  /chatgpt|openai|perplexity|gemini|bard|copilot|claude|anthropic|you\.com|phind|deepseek|meta\.ai/i;

const isoDate = (d) => d.toISOString().slice(0, 10);

function windows() {
  const end = new Date(Date.now() - LAG_DAYS * DAY);
  const start = new Date(end.getTime() - (WINDOW_DAYS - 1) * DAY);
  const prevEnd = new Date(start.getTime() - DAY);
  const prevStart = new Date(prevEnd.getTime() - (WINDOW_DAYS - 1) * DAY);
  return {
    current: { startDate: isoDate(start), endDate: isoDate(end) },
    previous: { startDate: isoDate(prevStart), endDate: isoDate(prevEnd) },
  };
}

async function accessToken(serviceAccount, scope) {
  const now = Math.floor(Date.now() / 1000);
  const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: serviceAccount.client_email,
    scope,
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256")
    .update(unsigned)
    .sign(serviceAccount.private_key, "base64url");
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  if (!response.ok) throw new Error(`token request failed: ${response.status} ${await response.text()}`);
  return (await response.json()).access_token;
}

async function postJson(url, token, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${url} -> ${response.status} ${await response.text()}`);
  return response.json();
}

async function searchConsole(serviceAccount, siteUrl, range) {
  const token = await accessToken(serviceAccount, "https://www.googleapis.com/auth/webmasters.readonly");
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
  const query = async (dimensions, dates) => {
    const result = await postJson(url, token, { ...dates, dimensions, rowLimit: ROW_LIMIT });
    return (result.rows ?? []).map((row) => ({
      ...Object.fromEntries(dimensions.map((d, i) => [d, row.keys[i]])),
      clicks: row.clicks,
      impressions: row.impressions,
      ctr: Number(row.ctr.toFixed(4)),
      position: Number(row.position.toFixed(1)),
    }));
  };
  return {
    range,
    current: {
      queries: await query(["query"], range.current),
      pages: await query(["page"], range.current),
      queryPages: await query(["query", "page"], range.current),
      devices: await query(["device"], range.current),
    },
    previous: {
      queries: await query(["query"], range.previous),
      pages: await query(["page"], range.previous),
      queryPages: await query(["query", "page"], range.previous),
    },
  };
}

// Index status of every sitemap page. Google allows 2,000 inspections a day.
async function indexStatus(serviceAccount, siteUrl) {
  const token = await accessToken(serviceAccount, "https://www.googleapis.com/auth/webmasters.readonly");
  const sitemap = await fetch(SITEMAP_URL, { signal: AbortSignal.timeout(30_000) });
  if (!sitemap.ok) throw new Error(`sitemap -> ${sitemap.status}`);
  const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const pages = [];
  for (let i = 0; i < urls.length; i += 5) {
    const batch = urls.slice(i, i + 5).map(async (inspectionUrl) => {
      const { inspectionResult } = await postJson(
        "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
        token,
        { inspectionUrl, siteUrl },
      );
      const status = inspectionResult.indexStatusResult ?? {};
      return {
        url: inspectionUrl,
        verdict: status.verdict,
        coverage: status.coverageState,
        lastCrawl: status.lastCrawlTime,
        googleCanonical: status.googleCanonical,
        richResults: inspectionResult.richResultsResult?.verdict,
      };
    });
    pages.push(...(await Promise.all(batch)));
  }
  return pages;
}

async function analytics(serviceAccount, propertyId, range) {
  const token = await accessToken(serviceAccount, "https://www.googleapis.com/auth/analytics.readonly");
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`;
  const report = async (dimensions, metrics, dates, dimensionFilter) => {
    const result = await postJson(url, token, {
      dateRanges: [dates],
      dimensionFilter,
      dimensions: dimensions.map((name) => ({ name })),
      metrics: metrics.map((name) => ({ name })),
      limit: ROW_LIMIT,
    });
    return (result.rows ?? []).map((row) => ({
      ...Object.fromEntries(dimensions.map((d, i) => [d, row.dimensionValues[i].value])),
      ...Object.fromEntries(metrics.map((m, i) => [m, Number(row.metricValues[i].value)])),
    }));
  };
  const landingMetrics = ["sessions", "engagedSessions", "keyEvents"];
  const leadsOnly = {
    filter: { fieldName: "eventName", stringFilter: { matchType: "EXACT", value: LEAD_EVENT } },
  };
  const sources = await report(["sessionSource", "sessionMedium"], landingMetrics, range.current);
  return {
    range,
    current: {
      landingPages: await report(["landingPage"], landingMetrics, range.current),
      sources,
      aiAssistantReferrals: sources.filter((row) => AI_SOURCES.test(row.sessionSource)),
      events: await report(["eventName", "isKeyEvent"], ["eventCount"], range.current),
      enquiriesByLandingPage: await report(["landingPage"], ["eventCount"], range.current, leadsOnly),
      // Where buyers came from, and the page they were on when they enquired.
      enquiriesBySource: await report(
        ["sessionSource", "sessionMedium"],
        ["eventCount"],
        range.current,
        leadsOnly,
      ),
      enquiriesByPage: await report(["pagePath"], ["eventCount"], range.current, leadsOnly),
      enquiriesByDevice: await report(["deviceCategory"], ["eventCount"], range.current, leadsOnly),
      devices: await report(["deviceCategory"], landingMetrics, range.current),
    },
    previous: {
      landingPages: await report(["landingPage"], landingMetrics, range.previous),
      sources: await report(["sessionSource", "sessionMedium"], landingMetrics, range.previous),
      enquiriesByLandingPage: await report(["landingPage"], ["eventCount"], range.previous, leadsOnly),
      enquiriesBySource: await report(
        ["sessionSource", "sessionMedium"],
        ["eventCount"],
        range.previous,
        leadsOnly,
      ),
    },
  };
}

async function main() {
  const range = windows();
  const snapshot = { generatedAt: new Date().toISOString(), notes: [] };

  let serviceAccount = null;
  if (process.env.GOOGLE_SA_KEY) {
    try {
      serviceAccount = JSON.parse(process.env.GOOGLE_SA_KEY);
    } catch {
      snapshot.notes.push("GOOGLE_SA_KEY is not valid JSON; Google sources skipped.");
    }
  } else {
    snapshot.notes.push("GOOGLE_SA_KEY not set; Google sources skipped.");
  }

  if (serviceAccount && process.env.GSC_SITE_URL) {
    try {
      snapshot.searchConsole = await searchConsole(serviceAccount, process.env.GSC_SITE_URL, range);
    } catch (error) {
      snapshot.notes.push(`Search Console failed: ${error.message}`);
    }
    try {
      snapshot.indexStatus = await indexStatus(serviceAccount, process.env.GSC_SITE_URL);
    } catch (error) {
      snapshot.notes.push(`Index status failed: ${error.message}`);
    }
  } else if (serviceAccount) {
    snapshot.notes.push("GSC_SITE_URL not set; Search Console skipped.");
  }

  if (serviceAccount && process.env.GA4_PROPERTY_ID) {
    try {
      snapshot.analytics = await analytics(serviceAccount, process.env.GA4_PROPERTY_ID, range);
    } catch (error) {
      snapshot.notes.push(`GA4 failed: ${error.message}`);
    }
  } else if (serviceAccount) {
    snapshot.notes.push("GA4_PROPERTY_ID not set; GA4 skipped.");
  }

  mkdirSync(OUT_DIR, { recursive: true });
  const body = `${JSON.stringify(snapshot, null, 2)}\n`;
  const dated = join(OUT_DIR, `${isoDate(new Date())}.json`);
  writeFileSync(dated, body);
  writeFileSync(join(OUT_DIR, "latest.json"), body);

  const gsc = snapshot.searchConsole?.current;
  const ga = snapshot.analytics?.current;
  console.log(`[seo-data] wrote ${dated}`);
  if (gsc) console.log(`[seo-data] Search Console: ${gsc.queries.length} queries, ${gsc.pages.length} pages`);
  if (ga)
    console.log(
      `[seo-data] GA4: ${ga.landingPages.length} landing pages, ${ga.aiAssistantReferrals.length} AI-assistant sources`,
    );
  if (snapshot.indexStatus) console.log(`[seo-data] Index status: ${snapshot.indexStatus.length} pages inspected`);
  if (ga) {
    // Whether the event exists, never how often: these logs are public.
    const lead = ga.events.filter((row) => row.eventName === LEAD_EVENT);
    const state = !lead.length
      ? "not received in this period"
      : lead.some((row) => row.isKeyEvent === "true")
        ? "received, marked as a key event"
        : "received, NOT marked as a key event";
    console.log(`[seo-data] Enquiry event ${LEAD_EVENT}: ${state}`);
  }
  for (const note of snapshot.notes) console.log(`[seo-data] note: ${note}`);
}

await main();
