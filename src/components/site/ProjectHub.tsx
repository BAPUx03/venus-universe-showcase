import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Building2, MapPin, LayoutGrid } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Contact } from "./Contact";
import { WhatsAppButton } from "./WhatsAppButton";
import { PUBLISHED_PROJECTS } from "@/lib/seo/venusProjects";

const FILTERS = [
  "All",
  "Residential",
  "Commercial",
  "3 BHK",
  "4 BHK",
  "5 BHK",
  "Ready to move",
  "Under construction",
  "New launch",
] as const;
type Filter = (typeof FILTERS)[number];

const EASE = [0.2, 0.7, 0.2, 1] as const;

const STATUS_TONE: Record<string, string> = {
  "New launch": "border-gold/50 text-gold",
  "Under construction": "border-amber-400/40 text-amber-300",
  "Ready to move": "border-emerald-400/40 text-emerald-300",
};

export function ProjectHub() {
  const { content } = useSiteContent();
  const [filter, setFilter] = useState<Filter>("All");
  const projects = PUBLISHED_PROJECTS;
  const visibleProjects = projects.filter(
    (project) =>
      filter === "All" ||
      project.status === filter ||
      project.projectType === filter ||
      project.configurations.includes(filter) ||
      ((filter === "Residential" || filter === "Commercial") &&
        project.projectType === "Mixed use"),
  );
  const featured = projects.find((project) => project.featured) ?? projects[0];

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Header brand={content.brand.name} />
      <main>
        {/* ─────────── Hero ─────────── */}
        <section className="relative overflow-hidden bg-charcoal noise-overlay pt-32 pb-16 md:pt-40 md:pb-24">
          <div
            className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-[0.14] blur-3xl"
            style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
            aria-hidden="true"
          />
          <div className="container-luxe relative">
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
              <Link to="/" className="hover:text-gold">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-ivory">Projects</span>
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <div className="mt-10 flex items-center gap-3">
                <span className="gold-rule" />
                <p className="eyebrow">Venus portfolio · Ahmedabad</p>
              </div>
              <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-ivory md:text-6xl">
                Venus Projects in <span className="text-gradient-gold italic">Ahmedabad</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Explore residences and commercial spaces across Ahmedabad. Compare location,
                configuration and construction status, then request the latest project information.
              </p>
              <div className="mt-9 flex flex-wrap gap-3 text-xs text-ivory/70">
                <span>{projects.length} project profiles</span>
                <span aria-hidden="true">·</span>
                <span>Residential and commercial</span>
                <span aria-hidden="true">·</span>
                <span>Ahmedabad</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─────────── Featured project spotlight ─────────── */}
        {featured ? (
          <section
            className="border-t border-white/5 py-14 md:py-20"
            aria-labelledby="featured-heading"
          >
            <div className="container-luxe">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <p className="eyebrow">Flagship development</p>
                <h2
                  id="featured-heading"
                  className="mt-2 font-display text-3xl text-ivory md:text-4xl"
                >
                  Currently in the spotlight
                </h2>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
              >
                <Link
                  to={("/projects/" + featured.slug) as never}
                  className="group mt-8 grid gap-0 overflow-hidden border border-gold/30 bg-card shadow-luxe transition hover:border-gold md:grid-cols-2"
                >
                  <div className="relative h-72 overflow-hidden bg-charcoal-deep md:h-full">
                    <img
                      src={featured.images[0].src}
                      alt={featured.images[0].alt}
                      loading="eager"
                      fetchPriority="high"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent md:bg-gradient-to-r" />
                    <span
                      className={`absolute left-5 top-5 rounded-full border bg-charcoal-deep/85 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] ${STATUS_TONE[featured.status] ?? "border-white/25 text-ivory"}`}
                    >
                      {featured.status}
                    </span>
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <span className="flex items-center gap-2 text-xs text-ivory/70">
                      <Building2 size={15} className="text-gold" />
                      {featured.projectType}
                    </span>
                    <h3 className="mt-4 font-display text-3xl leading-tight text-ivory group-hover:text-gold md:text-4xl">
                      {featured.name}
                    </h3>
                    <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
                      {featured.location}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {featured.configuration}
                    </p>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-gold">
                      View project{" "}
                      <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>
          </section>
        ) : null}

        {/* ─────────── Portfolio grid ─────────── */}
        <section
          className="border-t border-white/5 py-14 md:py-20"
          aria-labelledby="portfolio-heading"
        >
          <div className="container-luxe">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="flex flex-wrap items-end justify-between gap-4"
            >
              <div>
                <p className="eyebrow flex items-center gap-2">
                  <LayoutGrid size={14} className="text-gold" /> The portfolio
                </p>
                <h2
                  id="portfolio-heading"
                  className="mt-2 font-display text-3xl text-ivory md:text-4xl"
                >
                  Explore projects
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                Showing {visibleProjects.length} of {projects.length}
              </p>
            </motion.div>

            <div
              className="relative mt-8 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter projects"
            >
              {FILTERS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  aria-pressed={filter === option}
                  className="relative min-h-11 rounded-full border border-white/20 px-4 text-xs font-medium text-ivory/80 transition hover:border-gold/60"
                >
                  {filter === option ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full border border-gold bg-gold"
                    />
                  ) : null}
                  <span className={`relative z-10 ${filter === option ? "text-black" : ""}`}>
                    {option}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: EASE }}
                  >
                    <Link
                      to={("/projects/" + project.slug) as never}
                      className="group flex h-full flex-col overflow-hidden border border-white/10 bg-card transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-card/80 hover:shadow-luxe"
                    >
                      <div className="relative h-64 overflow-hidden bg-charcoal-deep">
                        <img
                          src={project.images[0].src}
                          alt={project.images[0].alt}
                          loading={index < 2 ? "eager" : "lazy"}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                        <span
                          className={`absolute bottom-4 left-5 rounded-full border bg-charcoal-deep/85 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] ${STATUS_TONE[project.status] ?? "border-white/25 text-ivory"}`}
                        >
                          {project.status}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display text-2xl leading-tight text-ivory group-hover:text-gold">
                            {project.name}
                          </h3>
                          <span className="font-display text-3xl text-gold/25">0{index + 1}</span>
                        </div>
                        <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                          <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
                          {project.location}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                          {project.configuration}
                        </p>
                        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                          <span className="flex items-center gap-2 text-xs text-ivory/70">
                            <Building2 size={15} />
                            {project.projectType}
                          </span>
                          <span className="flex items-center gap-1 text-xs font-medium text-gold">
                            View project{" "}
                            <ArrowRight
                              size={15}
                              className="transition group-hover:translate-x-1"
                            />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {visibleProjects.length === 0 ? (
              <p className="mt-8 border border-dashed border-white/15 p-8 text-center text-sm text-muted-foreground">
                No projects match this filter yet. Try a different category.
              </p>
            ) : null}
            <p className="mt-7 text-sm text-muted-foreground">
              Availability, specifications and prices can change. Confirm the latest details for the
              unit you select.
            </p>
          </div>
        </section>

        {/* ─────────── How to compare ─────────── */}
        <section className="border-t border-white/5 bg-charcoal py-16 md:py-20">
          <div className="container-luxe grid gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <p className="eyebrow">A clearer shortlist</p>
              <h2 className="mt-3 font-display text-3xl text-ivory">How to compare projects</h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Start with the location and the home or workspace you actually need. Compare the
                approved carpet area and layout, construction or possession status, and the total
                cost for the specific unit. Ask for the current brochure and official documents
                before making a booking decision.
              </p>
            </motion.div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Location and daily travel",
                "Configuration and usable area",
                "Project status and timeline",
                "Current inventory and price",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
                  className="group border border-white/10 bg-background/50 p-5 transition hover:border-gold/40"
                >
                  <span className="text-xs text-gold">0{index + 1}</span>
                  <p className="mt-3 text-sm text-ivory">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────── Buyer resources CTA ─────────── */}
        <section className="border-t border-white/5 py-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="container-luxe flex flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="eyebrow">Buyer resources</p>
              <h2 className="mt-2 font-display text-2xl text-ivory">Learn before you choose.</h2>
            </div>
            <Link
              to="/insights"
              className="group inline-flex items-center gap-2 text-sm text-gold hover:text-ivory"
            >
              Explore guides and insights{" "}
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </section>
        <Contact contact={content.contact} />
      </main>
      <Footer brand={content.brand.name} contact={content.contact} rera="" />
      <WhatsAppButton phone={content.contact.whatsapp} />
    </div>
  );
}
