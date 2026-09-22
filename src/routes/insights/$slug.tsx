import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { INSIGHTS, INSIGHT_SLUGS, buildInsightHead } from "@/content/insights";
import { categorySlugFor } from "@/content/insightCategories";

const EASE = [0.2, 0.7, 0.2, 1] as const;

export const Route = createFileRoute("/insights/$slug")({
  beforeLoad: ({ params }) => {
    if (!INSIGHTS[params.slug]) throw notFound();
  },
  head: ({ params }) => buildInsightHead(params.slug),
  component: InsightPostPage,
});

function headingId(text: string, index: number) {
  return `section-${index}-${text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

function InsightPostPage() {
  const { slug } = Route.useParams();
  const { content } = useSiteContent();
  const post = INSIGHTS[slug];

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header brand={content.brand.name} />
        <div className="container-luxe pt-40 pb-24 text-center">
          <h1 className="font-display text-3xl text-ivory">Article not found</h1>
          <Link to="/insights" className="mt-4 inline-block text-gold underline">
            Back to Insights
          </Link>
        </div>
        <Footer brand={content.brand.name} contact={content.contact} rera={content.brand.rera} />
      </div>
    );
  }

  const related = INSIGHT_SLUGS.filter((s) => s !== slug).map((s) => INSIGHTS[s]).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 2);
  const categorySlug = categorySlugFor(post.category);
  const sections = post.body.flatMap((block, index) => block.type === "h2" && block.text ? [{ title: block.text, id: headingId(block.text, index) }] : []);

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header brand={content.brand.name} />
      <main className="pt-28 md:pt-32 pb-20">
        <article className="container-luxe">
          <nav className="text-[11px] text-muted-foreground mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-gold">Home</Link>
            <span className="mx-1.5">/</span>
            <Link to="/insights" className="hover:text-gold">Insights</Link>
            <span className="mx-1.5">/</span>
            {categorySlug ? <Link to="/insights/category/$category" params={{ category: categorySlug }} className="text-ivory/70 hover:text-gold">{post.category}</Link> : <span className="text-ivory/70">{post.category}</span>}
          </nav>

          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="max-w-3xl"
          >
            <div className="text-[10.5px] uppercase tracking-[0.22em] text-gold">{post.category}</div>
            <h1 className="mt-2 font-display text-3xl md:text-4xl leading-[1.12] text-ivory">{post.h1}</h1>
            <div className="mt-4 flex items-center gap-1.5 text-[12px] text-muted-foreground">
              <Clock size={13} />
              {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {post.readMins} min read
            </div>
            {post.updated ? <p className="mt-1 text-xs text-muted-foreground">Updated {new Date(post.updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p> : null}
          </motion.header>

          {post.heroImage ? (
            <motion.figure
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className="mt-8 max-w-4xl overflow-hidden border border-white/10 bg-card"
            >
              <img src={post.heroImage} alt={`${post.h1} — developer architectural rendering`} className="h-72 w-full object-cover md:h-[430px]" fetchPriority="high" />
              <figcaption className="px-4 py-3 text-xs text-muted-foreground">Official developer image · Artist's impression</figcaption>
            </motion.figure>
          ) : null}

          {sections.length >= 3 ? <nav aria-label="In this guide" className="mt-9 max-w-3xl border border-white/10 bg-card p-6"><p className="text-xs font-semibold uppercase tracking-wider text-gold">In this guide</p><ol className="mt-4 grid gap-2 sm:grid-cols-2">{sections.map((section) => <li key={section.id}><a href={`#${section.id}`} className="text-sm text-muted-foreground hover:text-gold">{section.title}</a></li>)}</ol></nav> : null}

          <div className="mt-10 max-w-3xl space-y-5">
            {post.body.map((b, i) => {
              if (b.type === "h2")
                return (
                  <h2 key={i} id={headingId(b.text ?? "section", i)} className="scroll-mt-28 font-display text-2xl text-ivory pt-4">
                    {b.text}
                  </h2>
                );
              if (b.type === "ul")
                return (
                  <ul key={i} className="list-disc pl-5 space-y-2 text-[15px] text-muted-foreground leading-relaxed">
                    {b.items?.map((it, j) => (
                      <li key={j}>{it}</li>
                    ))}
                  </ul>
                );
              return (
                <p key={i} className="text-[15px] text-muted-foreground leading-relaxed">
                  {b.text}
                </p>
              );
            })}
          </div>

          {post.sources?.length ? <aside className="mt-12 max-w-3xl border-t border-white/10 pt-6" aria-label="Sources"><h2 className="font-display text-xl text-ivory">Sources and verification</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Project details were checked against these primary sources on 22 September 2026. Confirm live availability and unit documents directly before booking.</p><ul className="mt-3 space-y-2">{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm text-gold underline underline-offset-4">{source.label} ↗</a></li>)}</ul></aside> : null}

          {post.relatedProject ? <Link to={("/projects/" + post.relatedProject) as never} className="mt-8 flex max-w-3xl items-center justify-between border border-gold/35 bg-card p-5 text-sm text-ivory hover:border-gold"><span>Explore the full project profile, gallery and FAQs</span><span className="text-gold">View project →</span></Link> : null}

          {post.faq && post.faq.length > 0 && (
            <div className="mt-14 max-w-3xl">
              <h2 className="font-display text-2xl text-ivory">Frequently asked</h2>
              <div className="mt-5 space-y-4">
                {post.faq.map((f, i) => (
                  <div key={i} className="border-l-2 border-gold/40 pl-4">
                    <div className="text-ivory font-medium">{f.q}</div>
                    <div className="mt-1 text-[14px] text-muted-foreground leading-relaxed">{f.a}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-14 max-w-3xl bg-card luxe-border p-6 md:p-8 text-center"
          >
            <h2 className="font-display text-2xl text-ivory">Discover Venus Universe</h2>
            <p className="mt-2 text-[14px] text-muted-foreground">
              Premium 4 BHK residences at The Universe by Venus in Nehrunagar, with larger formats subject to official availability.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 justify-center">
              <Link
                to="/"
                hash="contact"
                className="px-6 py-3 rounded-md text-black font-semibold text-[13px] shadow-gold hover:brightness-110 transition"
                style={{ background: "var(--accent-red)" }}
              >
                Book Your Unit · ₹5L Token
              </Link>
              <Link
                to="/"
                className="px-6 py-3 rounded-md border border-border text-ivory text-[13px] hover:border-gold hover:text-gold transition"
              >
                Explore the project
              </Link>
            </div>
          </motion.div>

          {related.length > 0 && (
            <div className="mt-16 max-w-3xl">
              <p className="eyebrow mb-4">More insights</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {related.map((p, index) => (
                  <motion.div
                    key={p.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.55, delay: index * 0.08, ease: EASE }}
                  >
                    <Link
                      to="/insights/$slug"
                      params={{ slug: p.slug }}
                      className="group flex h-full flex-col bg-card/60 luxe-border p-5 transition duration-300 hover:-translate-y-1 hover:bg-card hover:shadow-luxe"
                    >
                      <div className="text-[10px] uppercase tracking-[0.22em] text-gold">{p.category}</div>
                      <div className="mt-1.5 text-ivory group-hover:text-gold transition leading-snug">{p.title}</div>
                      <span className="mt-auto flex items-center gap-1 pt-3 text-xs text-gold opacity-0 transition group-hover:opacity-100">
                        Read guide <ArrowRight size={13} className="transition group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer brand={content.brand.name} contact={content.contact} rera="" />
      <WhatsAppButton phone={content.contact.whatsapp} />
    </div>
  );
}
