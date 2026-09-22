import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { INSIGHTS, INSIGHT_SLUGS } from "@/content/insights";
import { Section } from "./Section";

const EASE = [0.2, 0.7, 0.2, 1] as const;

/**
 * Homepage teaser for the Insights (blog) section — mirrors the card
 * language used on /insights itself so visitors get a preview of buyer
 * guides without leaving the homepage.
 */
export function InsightsTeaser() {
  const posts = INSIGHT_SLUGS.map((s) => INSIGHTS[s]).slice(-3).reverse();
  if (posts.length === 0) return null;

  return (
    <Section
      id="insights"
      eyebrow="Insights"
      title={<>Guides before you <span className="text-gradient-gold italic">decide.</span></>}
      intro="Perspectives on buying, investing and living well in central Ahmedabad — from the team behind Venus Universe."
      className="bg-charcoal noise-overlay"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((p, index) => (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
          >
            <Link
              to="/insights/$slug"
              params={{ slug: p.slug }}
              className="group flex h-full flex-col overflow-hidden bg-card luxe-border transition duration-300 hover:-translate-y-1 hover:bg-card/80 hover:shadow-luxe"
            >
              {p.heroImage ? (
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={p.heroImage}
                    alt={`${p.title} architectural rendering`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="flex h-44 items-center justify-center bg-charcoal-deep">
                  <BookOpen size={26} className="text-gold/30" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="text-[10.5px] uppercase tracking-[0.22em] text-gold">{p.category}</div>
                <h3 className="mt-2 font-display text-lg leading-snug text-ivory transition group-hover:text-gold">
                  {p.title}
                </h3>
                <div className="mt-auto flex items-center gap-1.5 pt-4 text-[11px] text-muted-foreground/70">
                  <Clock size={12} />
                  {p.readMins} min read
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mt-8 text-center"
      >
        <Link to="/insights" className="group inline-flex items-center gap-2 text-sm text-gold hover:text-ivory">
          Explore all guides and insights <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </Section>
  );
}
