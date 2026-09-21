import { motion } from "framer-motion";
import { Section } from "./Section";
import type { SiteContent } from "@/content/defaultContent";
import { PREMIUM_IMAGES } from "@/lib/premiumImages";
import { ResponsiveProjectImage } from "./ResponsiveProjectImage";

export function Residences({ items }: { items: SiteContent["residences"] }) {
  return (
    <Section
      id="residences"
      eyebrow="The Residences"
      title={<>Two homes. <span className="text-gradient-gold italic">One philosophy.</span></>}
      intro="Explore brochure-backed 4 BHK plans across Blocks A–J, with exact RERA carpet ranges and block-specific layouts."
    >
      <motion.figure
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9 }}
        className="group relative mb-7 aspect-[16/9] overflow-hidden border border-gold/25 shadow-luxe md:mb-9"
      >
        <ResponsiveProjectImage
          image={PREMIUM_IMAGES.residence}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/10 to-transparent" />
        <figcaption className="absolute inset-y-0 left-0 flex max-w-md flex-col justify-end p-5 sm:p-8 md:justify-center">
          <span className="eyebrow text-gold">The home experience</span>
          <h3 className="mt-3 font-display text-2xl leading-tight text-white sm:text-4xl">
            Warm, expansive and made for family life.
          </h3>
        </figcaption>
      </motion.figure>
      <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
        {items.map((r, i) => (
          <motion.div
            key={`${r.title}-${i}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="relative bg-card luxe-border p-7 md:p-10 flex flex-col"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow">{r.type}</span>
                <h3 className="mt-3 font-display text-2xl md:text-3xl text-ivory leading-tight">{r.title}</h3>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[10.5px] uppercase tracking-[0.25em] text-muted-foreground">Starting</div>
                <div className="font-display text-xl md:text-2xl text-gradient-gold mt-1">{r.price}</div>
              </div>
            </div>

            <div className="gold-divider my-6" />

            <div className="grid grid-cols-2 gap-5">
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">Carpet Area</div>
                <div className="mt-1 text-ivory text-lg">{r.carpet}</div>
              </div>
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">Saleable</div>
                <div className="mt-1 text-ivory text-lg">{r.saleable}</div>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5">
              {r.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[13.5px] text-muted-foreground">
                  <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="px-5 py-3 bg-gradient-gold text-black font-semibold uppercase tracking-[0.2em] text-[11.5px] shadow-gold hover:brightness-110 transition"
              >
                Request Floor Plan
              </a>
              <a
                href="#contact"
                className="px-5 py-3 border border-gold/50 text-ivory uppercase tracking-[0.2em] text-[11.5px] hover:bg-gold/10 transition"
              >
                See Website Price
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
