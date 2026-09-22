import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { INSIGHT_CATEGORIES, INSIGHT_CATEGORY_SLUGS, postsInCategory, type InsightCategorySlug } from "@/content/insightCategories";

const BASE = "https://venusuniverse.in";
const EASE = [0.2, 0.7, 0.2, 1] as const;

export const Route = createFileRoute("/insights/category/$category")({
  beforeLoad: ({ params }) => { if (!INSIGHT_CATEGORY_SLUGS.includes(params.category as InsightCategorySlug)) throw notFound(); },
  head: ({ params }) => {
    const category = INSIGHT_CATEGORIES[params.category as InsightCategorySlug];
    if (!category) return { meta: [{ name: "robots", content: "noindex" }] };
    const url = `${BASE}/insights/category/${params.category}`;
    return {
      meta: [{ title: `${category.title} | Venus Universe Insights` }, { name: "description", content: category.description }, { property: "og:title", content: category.title }, { property: "og:description", content: category.description }, { property: "og:url", content: url }, { name: "robots", content: postsInCategory(params.category as InsightCategorySlug).length > 1 ? "index, follow" : "noindex, follow" }],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE }, { "@type": "ListItem", position: 2, name: "Insights", item: `${BASE}/insights` }, { "@type": "ListItem", position: 3, name: category.title, item: url }] }) }],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category: slug } = Route.useParams();
  const category = INSIGHT_CATEGORIES[slug as InsightCategorySlug];
  const posts = postsInCategory(slug as InsightCategorySlug);
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header brand={content.brand.name} />
      <main className="container-luxe pt-32 pb-20">
        <nav className="text-xs text-muted-foreground" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-gold">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/insights" className="hover:text-gold">Insights</Link>
          <span className="mx-2">/</span>
          {category.label}
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <div className="mt-10 flex items-center gap-3">
            <span className="gold-rule" />
            <p className="eyebrow">Venus Universe Insights</p>
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-4xl text-ivory md:text-5xl">{category.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{category.description}</p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: EASE }}
            >
              <Link
                to="/insights/$slug"
                params={{ slug: post.slug }}
                className="group flex h-full flex-col border border-white/10 bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-luxe"
              >
                <span className="text-xs uppercase tracking-wider text-gold">{post.category}</span>
                <h2 className="mt-3 font-display text-xl text-ivory group-hover:text-gold transition">{post.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground/70">
                    <Clock size={12} />
                    {post.readMins} min read
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-gold">
                    Read guide <ArrowRight size={13} className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <Link to="/insights" className="group inline-flex items-center gap-2 text-sm text-gold hover:text-ivory">
            <ArrowLeft size={15} className="transition group-hover:-translate-x-1" /> All insights
          </Link>
        </div>
      </main>
      <Footer brand={content.brand.name} contact={content.contact} rera="" />
      <WhatsAppButton phone={content.contact.whatsapp} />
    </div>
  );
}
