import { useEffect } from "react";
import { useSiteContent } from "@/hooks/useSiteContent";

/**
 * Loads the Meta (Facebook) Pixel base script once, on every page — not just
 * the homepage. Previously the pixel bootstrap only lived in the "/" route's
 * head(), so fbq('track', 'Lead') calls on /eoi and every SEO/NRI landing
 * page silently no-op'd (window.fbq was never defined there) and Meta Ads
 * never received those Lead conversions.
 */

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { loaded?: boolean; queue?: unknown[] };
    _fbq?: unknown;
  }
}

let pixelInitialized = false;

export function MetaPixel() {
  const { content } = useSiteContent();
  const pixelId = content.seo.facebookPixelId;

  useEffect(() => {
    if (typeof window === "undefined" || !pixelId || pixelInitialized) return;
    pixelInitialized = true;

    // Facebook's standard pixel bootstrap — unmodified except for formatting.
    const script = document.createElement("script");
    script.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`;
    document.head.appendChild(script);
  }, [pixelId]);

  return null;
}

export default MetaPixel;
