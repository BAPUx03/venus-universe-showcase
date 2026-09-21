import { motion } from "framer-motion";
import { Section } from "./Section";
import type { SiteContent } from "@/content/defaultContent";
import { PREMIUM_IMAGES } from "@/lib/premiumImages";
import { ResponsiveProjectImage } from "./ResponsiveProjectImage";

export function About({ about }: { about: SiteContent["about"] }) {
  return (
    <Section id="about" eyebrow={about.eyebrow} title={<>{about.title}</>} intro={about.body}>
      <motion.figure
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        className="group relative mb-7 aspect-[16/9] overflow-hidden border border-gold/25 bg-card shadow-luxe"
      >
        <ResponsiveProjectImage
          image={PREMIUM_IMAGES.balcony}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
        <figcaption className="absolute bottom-0 left-0 max-w-xl p-5 sm:p-7">
          <span className="eyebrow text-gold">A private point of view</span>
          <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
            Landscaped open space, framed by architecture and experienced from home.
          </p>
        </figcaption>
      </motion.figure>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/60 mt-6">
        {about.stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="bg-charcoal-deep px-5 py-8 md:py-10 text-center"
          >
            <div className="font-display text-3xl md:text-5xl text-gradient-gold">{s.value}</div>
            <div className="mt-2 text-[10.5px] md:text-xs uppercase tracking-[0.25em] text-muted-foreground">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
