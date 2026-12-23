import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, Building2, Layers, ArrowRight, CalendarClock, IndianRupee } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Contact } from "@/components/site/Contact";
import { FAQ } from "@/components/site/FAQ";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { NriPaymentPlan } from "@/components/site/NriPaymentPlan";
import { PUBLISHED_PROJECTS, type ProjectConfig } from "@/lib/seo/venusProjects";
import { INSIGHTS, INSIGHT_SLUGS } from "@/content/insights";
import { trackEvent } from "@/lib/analytics";

/** Shared template for every Venus project page. */
export function ProjectPage({ config }: { config: ProjectConfig }) {
  const { content } = useSiteContent();
  const others = PUBLISHED_PROJECTS.filter((project) => project.slug !== config.slug);
  const configuredGuides = config.relatedArticleSlugs.map((slug) => INSIGHTS[slug]).filter(Boolean);
  const guides = configuredGuides.length
    ? configuredGuides
    : INSIGHT_SLUGS.map((slug) => INSIGHTS[slug])
        .filter((post) => {
          const text = `${post.title} ${post.excerpt}`.toLowerCase();
          return (
            text.includes(config.name.toLowerCase()) ||
            text.includes(config.location.split(",")[0].toLowerCase())
          );
        })
        .slice(0, 3);
  const relatedGuides = guides.length
    ? guides
    : INSIGHT_SLUGS.slice(0, 3).map((slug) => INSIGHTS[slug]);

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header brand={content.brand.name} />
      <main>
        <section className="relative isolate overflow-hidden bg-charcoal pt-28 pb-12 md:pt-32 md:pb-16">
          <img
            src={config.images[0].src}
            alt={config.images[0].alt}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-45"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal-deep via-charcoal-deep/90 to-charcoal-deep/35" />
          <div className="container-luxe">
            <nav aria-label="Breadcrumb" className="mb-5 text-[12px] text-muted-foreground">
              <Link to="/" className="hover:text-gold transition">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link to="/projects" className="hover:text-gold transition">
                Venus Projects
              </Link>
              <span className="mx-2">/</span>
              <span className="text-ivory/80">{config.name}</span>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="gold-rule" />
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/80">
                  {config.eyebrow}
                </span>
              </div>
              <h1 className="font-display font-bold text-[clamp(1.7rem,4vw,3.1rem)] leading-[1.12] text-ivory tracking-tight">
                {config.h1}
              </h1>
              <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                {config.intro}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.15em]">
                <span className="border border-gold/50 px-3 py-2 text-gold">{config.status}</span>
                <span className="border border-white/20 px-3 py-2 text-ivory/75">
                  {config.projectType}
                </span>
              </div>

              <dl className="mt-8 grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  { icon: MapPin, label: "Location", value: config.location },
                  { icon: Building2, label: "Type & Status", value: config.typeStatus },
                  { icon: Layers, label: "Configuration", value: config.configuration },
                  { icon: IndianRupee, label: "Price", value: config.priceDisplay },
                  { icon: CalendarClock, label: "Possession", value: config.possession },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-charcoal-deep p-5">
                    <dt className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.22em] text-muted-foreground">
                      <Icon size={14} className="text-gold" /> {label}
                    </dt>
                    <dd className="mt-2 text-sm text-ivory leading-relaxed">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={() =>
                    trackEvent("cta_click", { cta: "project_enquiry", project_slug: config.slug })
                  }
                  className="px-6 py-3 rounded-md text-black font-semibold text-[13px] shadow-gold hover:brightness-110 transition"
                  style={{ background: "var(--accent-red)" }}
                >
                  Enquire About {config.name}
                </a>
                {config.internalLink ? (
                  <Link
                    to={config.internalLink.to as never}
                    className="px-6 py-3 rounded-md bg-white/10 backdrop-blur border border-white/25 text-white font-medium text-[13px] hover:bg-white/20 transition"
                  >
                    {config.internalLink.label}
                  </Link>
                ) : null}
              </div>
              <p className="mt-8 text-xs text-ivory/65">
                {config.images[0].caption}. Visuals are illustrative; inspect the completed space or
                approved plans for the exact unit.
              </p>
            </motion.div>
          </div>
        </section>

        <nav
          aria-label={`${config.name} sections`}
          className="sticky top-[3.5rem] z-30 border-y border-white/10 bg-charcoal-deep/95 backdrop-blur"
        >
          <div className="container-luxe flex gap-6 overflow-x-auto py-4 text-xs text-ivory/80">
            <a href="#project-overview" className="shrink-0 hover:text-gold">
              Overview
            </a>
            <a href="#project-details" className="shrink-0 hover:text-gold">
              Details
            </a>
            <a href="#project-gallery" className="shrink-0 hover:text-gold">
              Gallery
            </a>
            {config.nriPaymentPlan ? (
              <a href="#nri-payment-plan" className="shrink-0 hover:text-gold">
                NRI Plan
              </a>
            ) : null}
            <a href="#project-amenities" className="shrink-0 hover:text-gold">
              Amenities
            </a>
            <a href="#faq" className="shrink-0 hover:text-gold">
              FAQs
            </a>
            <a href="#contact" className="shrink-0 hover:text-gold">
              Enquire
            </a>
          </div>
        </nav>

        <section
          id="project-gallery"
          className="scroll-mt-28 border-b border-white/10 bg-charcoal-deep py-14 md:py-20"
        >
          <div className="container-luxe">
            <div>
              <p className="eyebrow">Project gallery</p>
              <h2 className="mt-2 font-display text-3xl text-ivory md:text-4xl">
                A closer look at {config.name}
              </h2>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {config.images.slice(1).map((image) => (
                <figure
                  key={image.src}
                  className="overflow-hidden border border-white/10 bg-background"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-64 w-full object-cover md:h-80"
                  />
                  <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Artist's impressions may differ from delivered finishes, views and layouts.
            </p>
          </div>
        </section>

        <section id="project-overview" className="scroll-mt-28 py-14 md:py-16 bg-background">
          <div className="container-luxe grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <p className="eyebrow">Project Highlights</p>
              <ul className="mt-5 space-y-3">
                {config.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-3 text-[14px] text-muted-foreground leading-relaxed"
                  >
                    <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Page-end long-form content section for topical depth */}
            <div id="project-details" className="lg:col-span-2 space-y-8 scroll-mt-28">
              {config.content.map((block) => (
                <article key={block.heading}>
                  <h2 className="font-display text-2xl md:text-3xl text-ivory leading-tight">
                    {block.heading}
                  </h2>
                  <div className="gold-divider my-5" />
                  {block.paras.map((p, i) => (
                    <p key={i} className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                      {p}
                    </p>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>

        {config.nriPaymentPlan ? (
          <section
            id="nri-payment-plan"
            className="scroll-mt-28 border-t border-white/10 bg-charcoal-deep py-14 md:py-16"
          >
            <div className="container-luxe">
              <NriPaymentPlan headingLevel="h2" />
            </div>
          </section>
        ) : null}

        <section
          id="project-amenities"
          className="scroll-mt-28 border-t border-white/10 bg-charcoal py-14 md:py-16"
        >
          <div className="container-luxe grid gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="eyebrow">Project details</p>
              <h2 className="mt-3 font-display text-3xl text-ivory">Spaces and features</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                These features are listed by the developer. Confirm the applicable amenity schedule,
                access and maintenance terms for the space you choose.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {config.amenities.map((amenity, index) => (
                <div
                  key={amenity}
                  className="flex gap-3 border border-white/10 bg-background/50 p-4"
                >
                  <span className="text-xs text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-sm text-ivory">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="container-luxe mt-8 border-t border-white/10 pt-6 text-sm text-muted-foreground">
            <span className="text-ivory">Verification:</span>{" "}
            {config.reraNumber ? (
              <>
                RERA registration: <span className="break-all text-ivory">{config.reraNumber}</span>
                .{" "}
              </>
            ) : null}
            Confirm current project records and approvals before paying a booking amount.
          </div>
        </section>

        <section
          className="border-t border-white/5 bg-charcoal py-14 md:py-16"
          aria-labelledby="project-planning-heading"
        >
          <div className="container-luxe">
            <p className="eyebrow">Before your visit</p>
            <h2
              id="project-planning-heading"
              className="mt-3 font-display text-2xl text-ivory md:text-3xl"
            >
              Plan your {config.name} enquiry
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              The right comparison starts with the current documents for the exact unit or space you
              are considering. Ask the team for these details before making a decision.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Current availability",
                  detail:
                    "Confirm the units or spaces currently offered and their position in the project.",
                },
                {
                  title: "Floor plan & area",
                  detail:
                    "Request the approved layout and clearly labelled usable or RERA carpet area.",
                },
                {
                  title: "Complete price sheet",
                  detail:
                    "Ask for the latest unit price, taxes, parking and other applicable charges.",
                },
                {
                  title: "Project documents",
                  detail:
                    "Review the relevant approvals, registration details and possession documents.",
                },
              ].map((item, index) => (
                <div key={item.title} className="border border-white/10 bg-background/50 p-5">
                  <span className="text-xs text-gold">0{index + 1}</span>
                  <h3 className="mt-4 text-sm font-semibold text-ivory">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() =>
                trackEvent("site_visit_request", {
                  cta: "project_planning",
                  project_slug: config.slug,
                })
              }
              className="mt-8 inline-flex min-h-11 items-center rounded-md px-6 text-sm font-semibold text-black"
              style={{ background: "var(--accent-red)" }}
            >
              Request project details
            </a>
            <p className="mt-4 text-xs text-muted-foreground">
              Project information last reviewed{" "}
              {new Date(config.lastVerified).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              . Availability and commercial terms require a fresh confirmation.
            </p>
          </div>
        </section>

        <FAQ
          items={config.faq}
          title={<>{config.name} — Frequently Asked Questions</>}
          intro={`Commonly asked questions about ${config.name} in ${config.location}.`}
          ctaLabel={`Enquire about ${config.name}`}
        />

        <section
          className="border-t border-white/5 bg-charcoal py-14"
          aria-labelledby="project-discovery-heading"
        >
          <div className="container-luxe">
            <p className="eyebrow">Explore the wider market</p>
            <h2
              id="project-discovery-heading"
              className="mt-2 font-display text-2xl text-ivory md:text-3xl"
            >
              Related location and configuration guides
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.relatedLocationSlugs.map((slug) => (
                <Link
                  key={slug}
                  to={`/locations/${slug}` as never}
                  className="border border-white/10 bg-background/50 p-5 text-sm text-ivory hover:border-gold/50"
                >
                  <span className="text-[11px] uppercase tracking-wider text-gold">Location</span>
                  <span className="mt-2 block">
                    Property guide for{" "}
                    {slug
                      .split("-")
                      .map((word) => word[0].toUpperCase() + word.slice(1))
                      .join(" ")}
                  </span>
                </Link>
              ))}
              {config.relatedConfigurationSlugs.map((slug) => (
                <Link
                  key={slug}
                  to={`/${slug}` as never}
                  className="border border-white/10 bg-background/50 p-5 text-sm text-ivory hover:border-gold/50"
                >
                  <span className="text-[11px] uppercase tracking-wider text-gold">
                    Configuration
                  </span>
                  <span className="mt-2 block">
                    {slug === "3-bhk-ahmedabad"
                      ? "3 BHK in Ahmedabad"
                      : slug === "luxury-5bhk-ahmedabad"
                        ? "5 BHK in Ahmedabad"
                        : "4 BHK in Ahmedabad"}
                  </span>
                </Link>
              ))}
              <Link
                to="/projects"
                className="border border-white/10 bg-background/50 p-5 text-sm text-ivory hover:border-gold/50"
              >
                <span className="text-[11px] uppercase tracking-wider text-gold">Portfolio</span>
                <span className="mt-2 block">All Venus projects in Ahmedabad</span>
              </Link>
            </div>
          </div>
        </section>

        <Contact contact={content.contact} projectName={config.name} />

        <section className="border-t border-white/5 bg-background py-14">
          <div className="container-luxe">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Helpful reading</p>
                <h2 className="mt-2 font-display text-2xl text-ivory">Guides for your decision</h2>
              </div>
              <Link to="/insights" className="text-sm text-gold hover:text-ivory">
                All insights
              </Link>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {relatedGuides.map((post) => (
                <Link
                  key={post.slug}
                  to="/insights/$slug"
                  params={{ slug: post.slug }}
                  className="group border border-white/10 bg-card p-5 hover:border-gold/50"
                >
                  <p className="text-[11px] uppercase tracking-wider text-gold">{post.category}</p>
                  <h3 className="mt-2 text-base text-ivory group-hover:text-gold">{post.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-charcoal border-t border-white/5">
          <div className="container-luxe">
            <h2 className="font-display text-xl md:text-2xl text-ivory">
              Other Venus projects in Ahmedabad
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to={("/projects/" + p.slug) as never}
                  className="group luxe-border bg-charcoal-deep p-5 transition hover:border-gold/60"
                >
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold">
                    {p.location}
                  </p>
                  <h3 className="mt-2 text-lg text-ivory">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.typeStatus}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-[13px] text-gold">
                    View project{" "}
                    <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm text-ivory hover:text-gold transition"
              >
                See all Venus projects <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer brand={content.brand.name} contact={content.contact} rera="" />
      <WhatsAppButton phone={content.contact.whatsapp} />
    </div>
  );
}
