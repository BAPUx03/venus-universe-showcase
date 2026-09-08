import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Contact } from "@/components/site/Contact";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { VENUS_PROJECTS, PROJECT_SLUGS, buildProjectHubHead } from "@/lib/seo/venusProjects";

export const Route = createFileRoute("/venus-projects-ahmedabad")({
  head: () => buildProjectHubHead(),
  component: ProjectHub,
});

function ProjectHub() {
  const { content } = useSiteContent();
  const projects = PROJECT_SLUGS.map((s) => VENUS_PROJECTS[s]);

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header brand={content.brand.name} />
      <main>
        <section className="relative pt-28 md:pt-32 pb-12 bg-charcoal noise-overlay">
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
                  Venus · Ahmedabad Portfolio
                </span>
              </div>
              <h1 className="font-display font-bold text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.1] text-ivory tracking-tight">
                Venus Projects in Ahmedabad — Currently Marketed &amp; Recent Launches
              </h1>
              <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                A single, verified view of every currently marketed and recent Venus development in
                Ahmedabad — from the newly launched ultra-luxury Universe by Venus in Nehru Nagar to
                ready-to-move residences in Bodakdev and commercial space in Nehru Nagar.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-14 md:py-16">
          <div className="container-luxe">
            <div className="grid gap-5 md:grid-cols-2">
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  to={"/projects/" + p.slug as never}
                  className="group luxe-border bg-card p-6 transition hover:border-gold/60"
                >
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold">{p.location}</p>
                  <h2 className="mt-2 font-display text-2xl text-ivory leading-tight">{p.name}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{p.typeStatus}</p>
                  <p className="mt-3 text-[14px] text-muted-foreground leading-relaxed">{p.intro}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[13px] text-gold">
                    View {p.name} <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Page-end content section for topical depth */}
        <section className="py-14 bg-charcoal border-t border-white/5">
          <div className="container-luxe max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl text-ivory">How to choose between Venus projects</h2>
            <div className="gold-divider my-5" />
            <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
              The portfolio deliberately spans different budgets, locations and possession timelines.
              If you want a central, ultra-luxury 4 BHK with pre-launch pricing, The Universe by Venus
              in Nehru Nagar is the flagship. If you need possession now in a prime western address,
              Venus Pashmina in Bodakdev offers ready 4 and 5 BHK homes.
            </p>
            <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
              Buyers shortlisting a well-planned 3 BHK usually compare The Planet by Venus on Club O7
              Road, Shela — a newer, fast-growing corridor with shops at grade — against Venus Deshna
              in Naranpura, which suits families who want a new building inside a mature, end-user
              neighbourhood. For offices, clinics and retail brands, Stratum @ Venus Grounds provides
              ready commercial space in the same central Nehru Nagar catchment.
            </p>
            <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
              Whichever project you shortlist, compare RERA carpet area rather than saleable area,
              confirm the approved plan and price sheet for the exact unit offered, and check the
              possession timeline and payment schedule before booking.
            </p>
          </div>
        </section>

        <Contact contact={content.contact} />
      </main>
      <Footer brand={content.brand.name} contact={content.contact} rera={content.brand.rera} />
      <WhatsAppButton phone={content.contact.whatsapp} />
    </div>
  );
}
