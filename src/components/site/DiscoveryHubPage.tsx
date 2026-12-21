import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Check, MapPin } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Contact } from "./Contact";
import { FAQ } from "./FAQ";
import { WhatsAppButton } from "./WhatsAppButton";
import { projectsForHub, type DiscoveryHubConfig } from "@/lib/seo/discoveryHubs";
import { INSIGHTS, INSIGHT_SLUGS } from "@/content/insights";

export function DiscoveryHubPage({ config }: { config: DiscoveryHubConfig }) {
  const { content } = useSiteContent();
  const projects = projectsForHub(config);
  const relatedGuides = INSIGHT_SLUGS.map((slug) => INSIGHTS[slug])
    .filter((post) => {
      const haystack = `${post.title} ${post.excerpt}`.toLowerCase();
      return projects.some((project) =>
        [project.name, project.area, ...project.configurations].some((term) =>
          haystack.includes(term.toLowerCase()),
        ),
      );
    })
    .slice(0, 3);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Header brand={content.brand.name} />
      <main>
        <section className="relative overflow-hidden bg-charcoal pb-16 pt-32 noise-overlay md:pb-20 md:pt-40">
          <div className="container-luxe">
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
              <Link to="/" className="hover:text-gold">
                Home
              </Link>
              <span className="mx-2">/</span>
              {config.kind === "location" ? (
                <>
                  <Link to="/projects" className="hover:text-gold">
                    Locations
                  </Link>
                  <span className="mx-2">/</span>
                </>
              ) : null}
              <span className="text-ivory">{config.h1}</span>
            </nav>
            <p className="eyebrow mt-10">{config.eyebrow}</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-ivory md:text-6xl">
              {config.h1}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {config.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#matching-projects"
                className="inline-flex min-h-11 items-center rounded-md bg-gold px-6 text-sm font-semibold text-black"
              >
                View matching projects
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center rounded-md border border-white/25 px-6 text-sm font-medium text-ivory hover:border-gold"
              >
                Request current details
              </a>
            </div>
          </div>
        </section>

        <section
          id="matching-projects"
          className="scroll-mt-24 border-t border-white/5 py-16 md:py-20"
          aria-labelledby="matching-projects-heading"
        >
          <div className="container-luxe">
            <div className="max-w-3xl">
              <p className="eyebrow">Published matches</p>
              <h2
                id="matching-projects-heading"
                className="mt-3 font-display text-3xl text-ivory md:text-4xl"
              >
                Relevant Venus projects
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Only published projects whose structured location or configuration matches this page
                are shown. Filters do not create extra indexable URLs.
              </p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  to={("/projects/" + project.slug) as never}
                  className="group flex h-full flex-col overflow-hidden border border-white/10 bg-card transition hover:-translate-y-1 hover:border-gold/60"
                >
                  <div className="relative h-60 overflow-hidden bg-charcoal-deep">
                    <img
                      src={project.images[0].src}
                      alt={project.images[0].alt}
                      loading="lazy"
                      width={960}
                      height={640}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-4 left-4 border border-gold/50 bg-charcoal-deep/90 px-3 py-1.5 text-[11px] uppercase tracking-wider text-gold">
                      {project.status}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl text-ivory group-hover:text-gold">
                      {project.name}
                    </h3>
                    <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
                      {project.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.configuration}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 text-xs">
                      <span className="flex items-center gap-2 text-ivory/70">
                        <Building2 size={14} />
                        {project.projectType}
                      </span>
                      <span className="inline-flex items-center gap-1 text-gold">
                        View profile <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {config.comparison ? (
          <section
            className="border-t border-white/5 py-16 md:py-20"
            aria-labelledby="comparison-heading"
          >
            <div className="container-luxe">
              <div className="max-w-3xl">
                <p className="eyebrow">Side by side</p>
                <h2
                  id="comparison-heading"
                  className="mt-3 font-display text-3xl text-ivory md:text-4xl"
                >
                  {config.comparison.heading}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                  {config.comparison.intro}
                </p>
              </div>
              <div className="mt-8 overflow-x-auto border border-white/10">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead className="bg-charcoal">
                    <tr>
                      <th scope="col" className="p-4 font-semibold text-ivory/70">
                        <span className="sr-only">Detail</span>
                      </th>
                      {config.comparison.columns.map((column) => (
                        <th
                          key={column}
                          scope="col"
                          className="p-4 font-display text-lg font-normal text-ivory"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {config.comparison.rows.map((row) => (
                      <tr key={row.label} className="border-t border-white/10">
                        <th
                          scope="row"
                          className="p-4 align-top text-xs font-semibold uppercase tracking-wider text-gold"
                        >
                          {row.label}
                        </th>
                        {row.values.map((value, index) => (
                          <td
                            key={index}
                            className="p-4 align-top leading-relaxed text-muted-foreground"
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
                {config.comparison.note}
              </p>
            </div>
          </section>
        ) : null}

        <section className="border-y border-white/5 bg-charcoal py-16 md:py-20">
          <div className="container-luxe grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.7fr)]">
            <div className="space-y-10">
              {config.sections.map((section) => (
                <article key={section.heading}>
                  <h2 className="font-display text-3xl text-ivory">{section.heading}</h2>
                  <div className="gold-divider my-5" />
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>
            <aside
              className="border border-white/10 bg-background/55 p-6"
              aria-labelledby="checklist-heading"
            >
              <p className="eyebrow">Buyer checklist</p>
              <h2 id="checklist-heading" className="mt-2 font-display text-2xl text-ivory">
                Before you shortlist
              </h2>
              <ul className="mt-6 space-y-4">
                {config.checklist.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="py-16" aria-labelledby="browse-heading">
          <div className="container-luxe">
            <p className="eyebrow">Continue exploring</p>
            <h2 id="browse-heading" className="mt-3 font-display text-3xl text-ivory">
              Browse by buyer need
            </h2>
            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {config.browseLinks.map((item) => (
                <Link
                  key={item.href}
                  to={item.href as never}
                  className="group border border-white/10 bg-card p-6 hover:border-gold/50"
                >
                  <h3 className="text-lg text-ivory group-hover:text-gold">{item.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-gold">
                    Explore <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {relatedGuides.length ? (
          <section
            className="border-t border-white/5 bg-charcoal py-16"
            aria-labelledby="guides-heading"
          >
            <div className="container-luxe">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Buyer resources</p>
                  <h2 id="guides-heading" className="mt-3 font-display text-3xl text-ivory">
                    Related guides
                  </h2>
                </div>
                <Link to="/insights" className="text-sm text-gold hover:text-ivory">
                  All insights
                </Link>
              </div>
              <div className="mt-7 grid gap-4 md:grid-cols-3">
                {relatedGuides.map((post) => (
                  <Link
                    key={post.slug}
                    to="/insights/$slug"
                    params={{ slug: post.slug }}
                    className="border border-white/10 bg-background/60 p-5 hover:border-gold/50"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-gold">
                      {post.category}
                    </p>
                    <h3 className="mt-2 text-lg text-ivory">{post.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <FAQ
          items={config.faq}
          title={<>Frequently asked questions</>}
          intro={`Questions buyers ask about ${config.h1.toLowerCase()}.`}
          ctaLabel="Request current project details"
        />
        <Contact contact={content.contact} projectName={config.h1} />
      </main>
      <Footer brand={content.brand.name} contact={content.contact} rera="" />
      <WhatsAppButton phone={content.contact.whatsapp} />
    </div>
  );
}
