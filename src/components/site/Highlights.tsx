import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Section } from "./Section";
import type { SiteContent } from "@/content/defaultContent";
import { PREMIUM_IMAGES } from "@/lib/premiumImages";
import { ResponsiveProjectImage } from "./ResponsiveProjectImage";

export function Highlights({ items }: { items: SiteContent["highlights"] }) {
  return (
    <Section
      id="highlights"
      eyebrow="The Highlights"
      title={<>Conceived once. <span className="text-gradient-gold italic">Crafted forever.</span></>}
      className="bg-charcoal noise-overlay"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {items.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
            className="group relative bg-card/70 luxe-border p-6 md:p-7 hover:bg-card transition"
          >
            <div className="flex items-start gap-4">
              <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-gold/10 text-gold border border-gold/30 group-hover:bg-gold/20 transition">
                <Sparkles size={16} />
              </span>
              <div>
                <h3 className="font-display text-lg md:text-xl text-ivory leading-snug">{h.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-muted-foreground leading-relaxed">{h.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.figure
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9 }}
        className="group relative mt-6 aspect-[16/9] overflow-hidden border border-gold/25 shadow-luxe md:mt-8"
      >
        <ResponsiveProjectImage
          image={PREMIUM_IMAGES.arrival}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <figcaption className="absolute bottom-0 left-0 p-5 sm:p-8">
          <span className="eyebrow text-gold">Arrival &amp; security</span>
          <h3 className="mt-2 font-display text-xl text-white sm:text-3xl">A composed welcome, every day.</h3>
        </figcaption>
      </motion.figure>
    </Section>
  );
}
