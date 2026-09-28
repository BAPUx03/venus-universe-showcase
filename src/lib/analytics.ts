type EventValue = string | number | boolean;

const BLOCKED_KEYS = /email|phone|mobile|name|address/i;

/** Pushes only non-PII interaction context to GA/GTM-compatible queues. */
export function trackEvent(event: string, parameters: Record<string, EventValue | undefined> = {}) {
  if (typeof window === "undefined") return;
  const safe = Object.fromEntries(
    Object.entries(parameters).filter(
      ([key, value]) => value !== undefined && !BLOCKED_KEYS.test(key),
    ),
  ) as Record<string, EventValue>;
  safe.page_path = window.location.pathname;

  const browser = window as typeof window & {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (command: string, eventName: string, params: Record<string, EventValue>) => void;
  };
  browser.dataLayer = browser.dataLayer ?? [];
  browser.dataLayer.push({ event, ...safe });
  browser.gtag?.("event", event, safe);
}

export function contextualLeadSource(source = "website") {
  if (typeof window === "undefined") return source.slice(0, 100);
  const query = new URLSearchParams(window.location.search);
  const parts = [
    source,
    `path:${window.location.pathname}`,
    query.get("utm_source") ? `src:${query.get("utm_source")}` : "",
    query.get("utm_medium") ? `med:${query.get("utm_medium")}` : "",
    query.get("utm_campaign") ? `cmp:${query.get("utm_campaign")}` : "",
    "otp:verified",
  ].filter(Boolean);
  return parts.join("|").slice(0, 100);
}
