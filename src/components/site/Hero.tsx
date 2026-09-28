import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HERO_VIDEO_MP4_FALLBACK_URL, HERO_VIDEO_URL } from "@/lib/media";
import { PREMIUM_IMAGES } from "@/lib/premiumImages";
import type { SiteContent } from "@/content/defaultContent";

export function Hero({
  hero,
  headingLevel = "h1",
}: {
  hero: SiteContent["hero"];
  headingLevel?: "h1" | "h2";
}) {
  const [loadVideo, setLoadVideo] = useState(false);
  const configuredVideo = hero.videoUrl?.trim();
  const webmSrc =
    configuredVideo && /\.webm(?:\?|$)/i.test(configuredVideo) ? configuredVideo : HERO_VIDEO_URL;
  const mp4Src =
    configuredVideo && /\.mp4(?:\?|$)/i.test(configuredVideo)
      ? configuredVideo
      : HERO_VIDEO_MP4_FALLBACK_URL;
  const Heading = headingLevel;

  useEffect(() => {
    let timer: number | undefined;
    const enableVideo = () => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection;
      const avoidsMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const compactViewport = window.matchMedia("(max-width: 767px)").matches;

      if (!connection?.saveData && !avoidsMotion && !compactViewport) {
        timer = window.setTimeout(() => setLoadVideo(true), 1200);
      }
    };

    if (document.readyState === "complete") enableVideo();
    else window.addEventListener("load", enableVideo, { once: true });

    return () => {
      window.removeEventListener("load", enableVideo);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[92svh] flex items-center overflow-hidden"
      style={{ background: "oklch(0.17 0.025 45)" }}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={PREMIUM_IMAGES.arrival.src}
          srcSet={PREMIUM_IMAGES.arrival.srcSet}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
          aria-hidden="true"
          className="w-full h-full object-cover"
          style={{ objectPosition: PREMIUM_IMAGES.arrival.position }}
        />
        {loadVideo && (
          <video
            key={webmSrc}
            poster={PREMIUM_IMAGES.arrival.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={webmSrc} type="video/webm" />
            <source src={mp4Src} type="video/mp4" />
          </video>
        )}
        {/* Gradient overlays — softer for clean editorial look */}
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.03_35/0.9)] via-[oklch(0.16_0.035_35/0.45)] to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.16_0.05_25/0.72)] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container-luxe pb-16 pt-24 sm:pt-28 md:pb-24 md:pt-36 z-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          className="max-w-3xl will-change-transform"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="gold-rule" />
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/90">
              Nehrunagar · Ahmedabad
            </span>
          </div>
          <Heading className="font-display font-bold text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.1] text-white tracking-tight">
            Premium <span className="text-gradient-gold italic">4 BHK Residences</span> in
            Nehrunagar, Ahmedabad
          </Heading>
          <p className="mt-5 text-[11px] font-semibold tracking-[0.22em] uppercase text-white/75">
            The Universe by Venus · Nehrunagar, Ahmedabad · Now Live
          </p>
          <p className="mt-5 max-w-xl text-base md:text-lg text-white/85 leading-relaxed font-light">
            {hero.subtitle}
          </p>

          <div className="mt-7 grid w-full gap-3 sm:flex sm:flex-wrap">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center px-5 sm:px-7 py-3.5 rounded-md text-center text-black font-semibold text-[13px] shadow-gold hover:brightness-110 hover:-translate-y-0.5 transition-all"
              style={{ background: "var(--accent-red)" }}
            >
              Book Site Visit · Site Office Open
            </a>
            <a
              href="#eoi"
              className="inline-flex min-h-12 items-center justify-center px-5 sm:px-7 py-3.5 rounded-md bg-white/10 backdrop-blur-md border border-white/30 text-center text-white font-medium text-[13px] hover:bg-white/20 transition"
            >
              Book Your Unit · ₹5L Token Price
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/70">Scroll</span>
        <span className="w-px h-12 bg-gradient-to-b from-white/80 to-transparent animate-float-slow" />
      </div>
    </section>
  );
}
