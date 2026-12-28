import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Highlights } from "@/components/site/Highlights";
import { Residences } from "@/components/site/Residences";
import { Amenities } from "@/components/site/Amenities";
import { Location } from "@/components/site/Location";
import { Gallery } from "@/components/site/Gallery";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { FAQ } from "@/components/site/FAQ";
import { InsightsTeaser } from "@/components/site/InsightsTeaser";
import { LeadGate } from "@/components/site/LeadGate";
import { DesignTeam } from "@/components/site/DesignTeam";
import { NriSection } from "@/components/site/NriSection";
import type { LandingConfig } from "@/lib/seo/landingPages";
import { LANDING_BODIES } from "@/lib/seo/landingPages";

/**
 * Shared landing template used by all programmatic SEO routes.
 * Renders the full home experience, but headed with a keyword-rich
 * H1 + intro block unique to each slug for topical ranking.
 */
export function LandingPage({ config }: { config: LandingConfig }) {
  const { content } = useSiteContent();
  const bodyParas = LANDING_BODIES[config.slug] ?? [];

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header brand={content.brand.name} />
      <main>
        {/* Keyword-focused SEO intro block — visible, not hidden */}
        <section className="relative pt-28 md:pt-32 pb-10 md:pb-14 bg-charcoal noise-overlay">
          <div className="container-luxe">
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
              <h1 className="font-display font-bold text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.1] text-ivory tracking-tight">
                {config.h1}
              </h1>
              <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                {config.intro}
              </p>
              {bodyParas.map((para, i) => (
                <p
                  key={i}
                  className="mt-4 text-[15px] text-muted-foreground/90 leading-relaxed max-w-3xl"
                >
                  {para}
                </p>
              ))}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-md text-black font-semibold text-[13px] shadow-gold hover:brightness-110 transition"
                  style={{ background: "var(--accent-red)" }}
                >
                  Book Site Visit
                </a>
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-md bg-white/10 backdrop-blur border border-white/25 text-white font-medium text-[13px] hover:bg-white/20 transition"
                >
                  Explore Residences
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {config.sections?.length ? (
          <section className="py-14 md:py-16 bg-background border-t border-white/5">
            <div className="container-luxe">
              <div className="grid gap-10 lg:grid-cols-2">
                {config.sections.map((block) => (
                  <article key={block.heading}>
                    <h2 className="font-display text-2xl md:text-3xl text-ivory leading-tight">
                      {block.heading}
                    </h2>
                    <div className="gold-divider my-5" />
                    {block.paras.map((para, i) => (
                      <p key={i} className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
              {config.nextStep ? (
                <div className="mt-12 max-w-3xl border-t border-white/10 pt-8">
                  <p className="text-[15px] text-ivory/90 leading-relaxed">{config.nextStep}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="#contact"
                      className="px-6 py-3 rounded-md text-black font-semibold text-[13px] shadow-gold hover:brightness-110 transition"
                      style={{ background: "var(--accent-red)" }}
                    >
                      Send an Enquiry
                    </a>
                    <Link
                      to="/eoi"
                      className="px-6 py-3 rounded-md bg-white/10 border border-white/25 text-white font-medium text-[13px] hover:bg-white/20 transition"
                    >
                      Book Your Unit
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        <Hero hero={content.hero} headingLevel="h2" />
        <About about={content.about} />
        <Highlights items={content.highlights} />
        <Residences items={content.residences} />
        <Amenities items={content.amenities} />
        <Location data={content.location} mapEmbed={content.contact.mapEmbed} />
        <Gallery items={content.gallery} />
        <DesignTeam />
        <NriSection showPaymentPlan={config.nriPaymentPlan} />
        <FAQ
          items={config.faq}
          title={<>{config.breadcrumbLabel} — Frequently Asked Questions</>}
          intro={`Verified project information about ${config.breadcrumbLabel} at The Universe by Venus in Nehrunagar.`}
        />
        <InsightsTeaser />
        <Contact contact={content.contact} />

        {/* Page-end content section: portfolio context + diligence copy */}
        <section className="py-14 bg-background border-t border-white/5">
          <div className="container-luxe grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl md:text-3xl text-ivory leading-tight">
                About {config.breadcrumbLabel} and the wider Venus portfolio
              </h2>
              <div className="gold-divider my-5" />
              <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                The Universe by Venus in Nehru Nagar is the group's flagship launch — ultra-luxury 4
                BHK residences with grade-level high-street retail, brochure-backed RERA carpet
                areas and a global design team led by Hafeez Contractor. If your requirement is
                different, the wider Venus portfolio covers other budgets, locations and possession
                timelines across Ahmedabad.
              </p>
              <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                Venus Pashmina in Bodakdev is ready to move with 4 and 5 BHK homes. The Planet by
                Venus on Club O7 Road, Shela and Venus Deshna in Naranpura are planned as 3 BHK
                residences, and Stratum @ Venus Grounds in Nehru Nagar offers ready commercial
                offices and retail.
              </p>
              <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                Whichever project you shortlist, compare RERA carpet area rather than saleable area,
                ask for the approved plan and price sheet for the exact unit offered, and confirm
                the payment schedule, possession timeline and statutory charges in writing before
                booking.
              </p>
            </div>
            <div>
              <p className="eyebrow">Venus Projects</p>
              <ul className="mt-5 space-y-2.5 text-[14px]">
                {[
                  {
                    to: "/projects/the-universe-by-venus-nehrunagar",
                    label: "The Universe by Venus, Nehru Nagar",
                  },
                  { to: "/projects/venus-pashmina-bodakdev", label: "Venus Pashmina, Bodakdev" },
                  {
                    to: "/projects/the-planet-by-venus-shela",
                    label: "The Planet by Venus, Shela",
                  },
                  { to: "/projects/venus-deshna-naranpura", label: "Venus Deshna, Naranpura" },
                  {
                    to: "/projects/stratum-venus-grounds-nehrunagar",
                    label: "Stratum @ Venus Grounds",
                  },
                  { to: "/projects", label: "All Venus projects in Ahmedabad" },
                ].map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to as never}
                      className="text-muted-foreground hover:text-gold transition"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Curated discovery links. Avoid a site-wide exact-match keyword cloud. */}
        <section className="py-12 bg-charcoal border-t border-white/5">
          <div className="container-luxe">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-white/60 mb-4">
              Explore more
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/"
                className="px-4 py-2 rounded-md border border-white/15 text-ivory text-sm hover:bg-white/5 transition"
              >
                The Universe by Venus
              </Link>
              {[
                { to: "/projects", label: "Venus Projects" },
                { to: "/luxury-real-estate-ahmedabad", label: "Ahmedabad Property" },
                { to: "/3-bhk-ahmedabad", label: "3 BHK" },
                { to: "/luxury-4bhk-ahmedabad", label: "4 BHK" },
                { to: "/luxury-5bhk-ahmedabad", label: "5 BHK" },
                { to: "/insights", label: "Buyer Guides" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to as never}
                  className="px-4 py-2 rounded-md border border-white/15 text-ivory text-sm hover:bg-white/5 transition"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer brand={content.brand.name} contact={content.contact} rera={content.brand.rera} />
      <WhatsAppButton phone={content.contact.whatsapp} />
      <LeadGate source={`lead_gate:${config.slug}`} />
    </div>
  );
}
