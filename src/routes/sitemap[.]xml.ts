import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { defaultContent } from "@/content/defaultContent";
import { LANDING_SLUGS } from "@/lib/seo/landingPages";
import { INSIGHT_SLUGS } from "@/content/insights";
import { INSIGHTS } from "@/content/insights";
import { INSIGHT_CATEGORY_SLUGS, postsInCategory } from "@/content/insightCategories";
import { INDEXABLE_PROJECTS, PROJECT_HUB_SLUG } from "@/lib/seo/venusProjects";
import { DISCOVERY_HUBS, DISCOVERY_PATHS } from "@/lib/seo/discoveryHubs";

// Update this only after a meaningful change to the homepage or landing-page
// content. Sitemap lastmod must describe the content, not the request date.
const SITE_CONTENT_LAST_MODIFIED = "2026-07-20";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        let seo = defaultContent.seo;
        try {
          const { data } = await supabase
            .from("site_content")
            .select("value")
            .eq("key", "seo")
            .maybeSingle();
          if (data?.value) seo = { ...seo, ...(data.value as object) };
        } catch {
          // Keep the checked-in SEO defaults when the CMS is unavailable.
        }
        const base = (seo.siteUrl || "").replace(/\/$/, "");
        const discoveryLandingSlugs = new Set(
          DISCOVERY_PATHS.filter((path) => !path.startsWith("/locations/")).map((path) =>
            path.slice(1),
          ),
        );
        const urls = [
          { loc: `${base}/`, lastmod: SITE_CONTENT_LAST_MODIFIED },
          ...LANDING_SLUGS.filter((slug) => !discoveryLandingSlugs.has(slug)).map((slug) => ({
            loc: `${base}/${slug}`,
            lastmod: SITE_CONTENT_LAST_MODIFIED,
          })),
          ...DISCOVERY_PATHS.map((path) => ({
            loc: `${base}${path}`,
            lastmod: DISCOVERY_HUBS[path].lastModified,
          })),
          {
            loc: `${base}/${PROJECT_HUB_SLUG}`,
            lastmod: INDEXABLE_PROJECTS.reduce(
              (latest, project) => (project.lastVerified > latest ? project.lastVerified : latest),
              "2026-09-22",
            ),
          },
          ...INDEXABLE_PROJECTS.map((project) => ({
            loc: `${base}/projects/${project.slug}`,
            lastmod: project.lastVerified,
          })),
          {
            loc: `${base}/insights`,
            lastmod: INSIGHT_SLUGS.reduce((latest, slug) => {
              const post = INSIGHTS[slug];
              const date = post.updated ?? post.date;
              return date > latest ? date : latest;
            }, "2026-09-22"),
          },
          ...INSIGHT_CATEGORY_SLUGS.filter((slug) => postsInCategory(slug).length > 1).map(
            (slug) => ({
              loc: `${base}/insights/category/${slug}`,
              lastmod: postsInCategory(slug).reduce((latest, post) => {
                const date = post.updated ?? post.date;
                return date > latest ? date : latest;
              }, "2026-09-22"),
            }),
          ),
          ...INSIGHT_SLUGS.map((s) => ({
            loc: `${base}/insights/${s}`,
            lastmod: INSIGHTS[s].updated ?? INSIGHTS[s].date,
          })),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
