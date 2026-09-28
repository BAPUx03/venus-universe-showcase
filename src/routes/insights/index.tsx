import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { INSIGHTS, INSIGHT_SLUGS } from "@/content/insights";
import { INSIGHT_CATEGORIES, INSIGHT_CATEGORY_SLUGS } from "@/content/insightCategories";

const EASE = [0.2, 0.7, 0.2, 1] as const;

const BASE = "https://venusuniverse.in";

export const Route = createFileRoute("/insights/")({
  head: () => ({
    meta: [
      { title: "Ahmedabad Property Insights & Venus Project Guides" },
      {
        name: "description",
        content:
          "Ahmedabad property insights, Venus project guides, location comparisons, NRI resources and practical buyer due diligence.",
      },
      {
        name: "keywords",
        content:
          "Ahmedabad property insights, Venus project guides, location guides Ahmedabad, NRI property Ahmedabad, buyer guides",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Ahmedabad Property Insights & Venus Project Guides" },
      {
        property: "og:description",
        content: "Project, location, NRI and buyer guides for Ahmedabad property decisions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE}/insights` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${BASE}/insights` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Venus Universe Insights",
          url: `${BASE}/insights`,
          publisher: { "@type": "Organization", name: "Venus Universe", url: BASE },
          blogPost: INSIGHT_SLUGS.map((s) => ({
            "@type": "BlogPosting",
            headline: INSIGHTS[s].title,
            url: `${BASE}/insights/${s}`,
            datePublished: INSIGHTS[s].date,
            description: INSIGHTS[s].description,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE },
            { "@type": "ListItem", position: 2, name: "Insights", item: `${BASE}/insights` },
          ],
        }),
      },
    ],
  }),
  component: InsightsIndex,
});

function InsightsIndex() {
  const { content } = useSiteContent();
  const posts = INSIGHT_SLUGS.map((s) => INSIGHTS[s]);
  const featured = posts[posts.length - 1];
  const rest = featured ? posts.filter((p) => p.slug !== featured.slug) : posts;

  return (
    <div className="bg-background text-foreground overflow-x-hidden min-h-screen">
      <Header brand={content.brand.name} />
      <main className="pt-28 md:pt-32 pb-20">
        {/* ─────────── Hero ─────────── */}
        <section className="relative overflow-hidden pb-4">
          <div
            className="pointer-events-none absolute -top-24 left-[-10%] h-[420px] w-[420px] rounded-full opacity-[0.12] blur-3xl"
            style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
            aria-hidden="true"
          />
          <div className="container-luxe relative">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="gold-rule" />
                <span className="eyebrow flex items-center gap-2">
                  <BookOpen size={13} className="text-gold" /> Insights
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl leading-[1.05] text-ivory">
                Ahmedabad Property Insights &amp;{" "}
                <span className="text-gradient-gold italic">Venus Project Guides</span>
              </h1>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Project, location, NRI and buyer guides designed to help you compare verified
                details before choosing a property in Ahmedabad.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              className="mt-10 flex flex-wrap gap-2"
              aria-label="Insight categories"
            >
              {INSIGHT_CATEGORY_SLUGS.map((slug) => (
                <Link
                  key={slug}
                  to="/insights/category/$category"
                  params={{ category: slug }}
                  className="rounded-full border border-white/20 px-4 py-2 text-xs text-ivory/80 transition hover:border-gold hover:text-gold"
                >
                  {INSIGHT_CATEGORIES[slug].label}
                </Link>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ─────────── Featured guide ─────────── */}
        {featured ? (
          <section className="container-luxe mt-10">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <Link
                to="/insights/$slug"
                params={{ slug: featured.slug }}
                className="group grid overflow-hidden border border-gold/30 bg-charcoal shadow-luxe transition hover:border-gold md:grid-cols-2"
              >
                {featured.heroImage ? (
                  <div className="relative h-64 overflow-hidden bg-charcoal-deep md:h-full">
                    <img
                      src={featured.heroImage}
                      alt={`${featured.title} architectural rendering`}
                      loading="eager"
                      fetchPriority="high"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:bg-gradient-to-r" />
                  </div>
                ) : null}
                <div className="flex flex-col justify-center p-7 md:p-10">
                  <span className="eyebrow">Featured guide · {featured.category}</span>
                  <h2 className="mt-4 max-w-3xl font-display text-2xl text-ivory group-hover:text-gold md:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {featured.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-[11px] text-muted-foreground/70">
                    <Clock size={13} />
                    {new Date(featured.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}{" "}
                    · {featured.readMins} min read
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold">
                    Read the guide{" "}
                    <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </section>
        ) : null}

        {/* ─────────── All guides ─────────── */}
        <section className="container-luxe mt-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-display text-2xl text-ivory"
          >
            All guides
          </motion.h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, index) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: EASE }}
              >
                <Link
                  to="/insights/$slug"
                  params={{ slug: p.slug }}
                  className="group flex h-full flex-col overflow-hidden bg-card luxe-border transition duration-300 hover:-translate-y-1 hover:bg-card/80 hover:shadow-luxe"
                >
                  {p.heroImage ? (
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={p.heroImage}
                        alt={`${p.title} architectural rendering`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-charcoal-deep">
                      <BookOpen size={28} className="text-gold/30" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="text-[10.5px] uppercase tracking-[0.22em] text-gold">
                      {p.category}
                    </div>
                    <h3 className="mt-2 font-display text-xl text-ivory group-hover:text-gold transition leading-snug">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[13px] text-muted-foreground leading-relaxed">
                      {p.excerpt}
                    </p>
                    <div className="mt-auto flex items-center gap-2 pt-4 text-[11px] text-muted-foreground/70">
                      <Clock size={12} />
                      {new Date(p.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}{" "}
                      · {p.readMins} min read
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer brand={content.brand.name} contact={content.contact} rera="" />
      <WhatsAppButton phone={content.contact.whatsapp} />
    </div>
  );
}
