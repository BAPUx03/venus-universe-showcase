import { INSIGHTS, INSIGHT_SLUGS } from "./insights";

export const INSIGHT_CATEGORIES = {
  "project-guides": {
    label: "Project Guide",
    title: "Venus project guides",
    description:
      "Project-specific guides covering published facts, current status and the unit-level checks to complete before a decision.",
  },
  "buyer-guides": {
    label: "Buyer Guide",
    title: "Home buying guides",
    description:
      "Practical guides to comparing layouts, usable area and the details to check before choosing a home in Ahmedabad.",
  },
  "location-guides": {
    label: "Location Guide",
    title: "Ahmedabad location guides",
    description:
      "Explore Ahmedabad neighbourhoods through connectivity, daily convenience and the questions buyers should ask locally.",
  },
  "nri-guides": {
    label: "NRI Guide",
    title: "NRI property guides",
    description:
      "Guides for overseas buyers planning a property purchase in Ahmedabad, from documentation to remote enquiries.",
  },
  "tax-and-legal": {
    label: "Tax & Legal",
    title: "Property tax and legal guides",
    description:
      "General information on the documents, taxes and checks involved in an Ahmedabad property purchase. Confirm current rules with a qualified adviser.",
  },
} as const;

export type InsightCategorySlug = keyof typeof INSIGHT_CATEGORIES;
export const INSIGHT_CATEGORY_SLUGS = Object.keys(INSIGHT_CATEGORIES) as InsightCategorySlug[];
export function postsInCategory(slug: InsightCategorySlug) {
  return INSIGHT_SLUGS.map((postSlug) => INSIGHTS[postSlug]).filter(
    (post) => post.category === INSIGHT_CATEGORIES[slug].label,
  );
}
export function categorySlugFor(label: string): InsightCategorySlug | undefined {
  return INSIGHT_CATEGORY_SLUGS.find((slug) => INSIGHT_CATEGORIES[slug].label === label);
}
