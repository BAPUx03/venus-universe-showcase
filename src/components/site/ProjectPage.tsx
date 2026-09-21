import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, Building2, Layers, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Contact } from "@/components/site/Contact";
import { FAQ } from "@/components/site/FAQ";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { VENUS_PROJECTS, PROJECT_SLUGS, type ProjectConfig } from "@/lib/seo/venusProjects";

/** Shared template for every Venus project page. */
export function ProjectPage({ config }: { config: ProjectConfig }) {
  const { content } = useSiteContent();
  const others = PROJECT_SLUGS.map((s) => VENUS_PROJECTS[s]).filter((p) => p.slug !== config.slug);

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header brand={content.brand.name} />
      <main>
        <section className="relative pt-28 md:pt-32 pb-12 bg-charcoal noise-overlay">
          <div className="container-luxe">
            <nav aria-label="Breadcrumb" className="mb-5 text-[12px] text-muted-foreground">
              <Link to="/" className="hover:text-gold transition">Home</Link>
              <span className="mx-2">/</span>
              <Link to="/venus-projects-ahmedabad" className="hover:text-gold transition">Venus Projects</Link>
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

              <dl className="mt-8 grid gap-px bg-border/60 sm:grid-cols-3">
                {[
                  { icon: MapPin, label: "Location", value: config.location },
                  { icon: Building2, label: "Type & Status", value: config.typeStatus },
                  { icon: Layers, label: "Configuration", value: config.configuration },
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
            </motion.div>
          </div>
        </section>

        <section className="py-14 md:py-16 bg-background">
          <div className="container-luxe grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <p className="eyebrow">Project Highlights</p>
              <ul className="mt-5 space-y-3">
                {config.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[14px] text-muted-foreground leading-relaxed">
                    <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Page-end long-form content section for topical depth */}
            <div className="lg:col-span-2 space-y-8">
              {config.content.map((block) => (
                <article key={block.heading}>
                  <h2 className="font-display text-2xl md:text-3xl text-ivory leading-tight">{block.heading}</h2>
                  <div className="gold-divider my-5" />
                  {block.paras.map((p, i) => (
                    <p key={i} className="mt-3 text-[15px] text-muted-foreground leading-relaxed">{p}</p>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>

        <FAQ
          items={config.faq}
          title={<>{config.name} — Frequently Asked Questions</>}
          intro={`Commonly asked questions about ${config.name} in ${config.location}.`}
        />

        <Contact contact={content.contact} />

        <section className="py-12 bg-charcoal border-t border-white/5">
          <div className="container-luxe">
            <h2 className="font-display text-xl md:text-2xl text-ivory">Other Venus projects in Ahmedabad</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to={"/projects/" + p.slug as never}
                  className="group luxe-border bg-charcoal-deep p-5 transition hover:border-gold/60"
                >
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold">{p.location}</p>
                  <h3 className="mt-2 text-lg text-ivory">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.typeStatus}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-[13px] text-gold">
                    View project <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link
                to="/venus-projects-ahmedabad"
                className="inline-flex items-center gap-2 text-sm text-ivory hover:text-gold transition"
              >
                See all Venus projects <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer brand={content.brand.name} contact={content.contact} rera={content.brand.rera} />
      <WhatsAppButton phone={content.contact.whatsapp} />
    </div>
  );
}
