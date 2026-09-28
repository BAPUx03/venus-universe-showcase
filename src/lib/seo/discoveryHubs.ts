import { VENUS_PROJECTS, type ProjectConfig } from "./venusProjects";
import { PRIMARY_SOCIAL_IMAGE } from "./socialImages";

const BASE = "https://venusuniverse.in";

export interface DiscoveryHubConfig {
  path: string;
  kind: "city" | "configuration" | "location";
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  keywords: string;
  projectSlugs: string[];
  sections: Array<{ heading: string; paragraphs: string[] }>;
  browseLinks: Array<{ href: string; label: string; description: string }>;
  checklist: string[];
  faq: Array<{ q: string; a: string }>;
  lastModified: string;
  published: boolean;
  indexable: boolean;
}

export const DISCOVERY_HUBS: Record<string, DiscoveryHubConfig> = {
  "/luxury-real-estate-ahmedabad": {
    path: "/luxury-real-estate-ahmedabad",
    kind: "city",
    title: "Luxury Properties in Ahmedabad | Venus Projects",
    description:
      "Explore verified Venus residential and commercial projects across Ahmedabad by location, configuration and project status. Prices and availability on request.",
    h1: "Luxury Properties in Ahmedabad by Venus",
    eyebrow: "Ahmedabad property discovery",
    intro:
      "Compare Venus projects across Nehru Nagar, Bodakdev, Naranpura and Shela without reducing a city-wide search to one development. Each profile below is tied to a published project record and current details should be confirmed for the exact unit or space.",
    keywords:
      "luxury properties Ahmedabad, luxury real estate Ahmedabad, premium property Ahmedabad, Venus projects Ahmedabad",
    projectSlugs: [
      "the-universe-by-venus-nehrunagar",
      "venus-pashmina-bodakdev",
      "the-planet-by-venus-shela",
      "venus-deshna-naranpura",
      "stratum-venus-grounds-nehrunagar",
    ],
    sections: [
      {
        heading: "A portfolio view of Ahmedabad",
        paragraphs: [
          "The current Venus portfolio covers central and west Ahmedabad as well as the Club O7 Road corridor. The mix includes premium 3 BHK and 4 BHK homes, a ready 4 and 5 BHK option, and commercial office and retail space.",
          "Use the project status, approved area statement, possession documents and full cost sheet for the specific unit as the basis of comparison. Broad city labels should only help you narrow the shortlist.",
        ],
      },
      {
        heading: "Choose location before features",
        paragraphs: [
          "Daily travel, family routines and the maturity of the surrounding neighbourhood usually matter more than a long amenity list. Review the relevant location guide, then visit the actual route at the times you expect to use it.",
        ],
      },
    ],
    browseLinks: [
      {
        href: "/luxury-4bhk-ahmedabad",
        label: "4 BHK in Ahmedabad",
        description: "Compare The Universe and ready-to-move Venus Pashmina.",
      },
      {
        href: "/luxury-5bhk-ahmedabad",
        label: "5 BHK in Ahmedabad",
        description: "Review the verified ready 5 BHK option in Bodakdev.",
      },
      {
        href: "/3-bhk-ahmedabad",
        label: "3 BHK in Ahmedabad",
        description: "Compare ongoing projects in Shela and Naranpura.",
      },
      {
        href: "/projects",
        label: "All Venus projects",
        description: "Browse the complete published residential and commercial portfolio.",
      },
    ],
    checklist: [
      "Shortlist the location and daily route",
      "Compare RERA carpet or approved usable area",
      "Confirm construction and possession status",
      "Request the unit-specific total cost sheet",
      "Verify project records before paying a booking amount",
    ],
    faq: [
      {
        q: "Which Ahmedabad areas currently have a published Venus project on this website?",
        a: "The current published profiles cover Nehru Nagar, Bodakdev, Naranpura and the Club O7 Road / Shela corridor.",
      },
      {
        q: "Can I compare ready and under-construction options?",
        a: "Yes. Project cards and profiles state the published status. Confirm the latest unit-level status and documents directly before deciding.",
      },
      {
        q: "Are prices shown on this page?",
        a: "No unverified price is published. Request the latest written cost sheet for the exact unit or space you are considering.",
      },
    ],
    lastModified: "2026-09-26",
    published: true,
    indexable: true,
  },
  "/luxury-4bhk-ahmedabad": {
    path: "/luxury-4bhk-ahmedabad",
    kind: "configuration",
    title: "Luxury 4 BHK Apartments in Ahmedabad | Venus Projects",
    description:
      "Compare verified Venus 4 BHK options in Ahmedabad: The Universe in Nehru Nagar and ready-to-move Venus Pashmina in Bodakdev.",
    h1: "Luxury 4 BHK Apartments in Ahmedabad",
    eyebrow: "4 BHK project comparison",
    intro:
      "Compare two different 4 BHK purchase paths: a new flagship development in central Nehru Nagar and a ready-to-move residence in Bodakdev. The right option depends on location, approved area, possession preference and the exact unit available.",
    keywords: "luxury 4 BHK Ahmedabad, 4 BHK flats Ahmedabad, premium 4 BHK apartments Ahmedabad",
    projectSlugs: ["the-universe-by-venus-nehrunagar", "venus-pashmina-bodakdev"],
    sections: [
      {
        heading: "New launch or ready to move",
        paragraphs: [
          "The Universe by Venus is the current flagship development in Nehru Nagar with brochure-documented 4 BHK plans. Venus Pashmina in Bodakdev is ready to move, allowing buyers to inspect the actual apartment and completed common areas.",
          "Do not compare only headline size or price. Match the unit number to its approved plan, carpet-area statement, parking allocation and complete cost sheet.",
        ],
      },
      {
        heading: "How to compare 4 BHK layouts",
        paragraphs: [
          "Review bedroom privacy, living and dining proportions, utility and staff circulation, balcony usability, lift access and the relationship between carpet area and other stated areas. A larger number does not automatically mean a better family plan.",
        ],
      },
    ],
    browseLinks: [
      {
        href: "/locations/nehrunagar",
        label: "Nehru Nagar guide",
        description: "Understand the central Ahmedabad setting around The Universe.",
      },
      {
        href: "/locations/bodakdev",
        label: "Bodakdev guide",
        description: "Review the neighbourhood context around Venus Pashmina.",
      },
      {
        href: "/luxury-5bhk-ahmedabad",
        label: "Explore 5 BHK",
        description: "See the verified 5 BHK portfolio option.",
      },
    ],
    checklist: [
      "Ask for the exact approved unit plan",
      "Compare RERA carpet area consistently",
      "Check status and possession documents",
      "Confirm parking and recurring charges",
      "Visit the actual approach and apartment where possible",
    ],
    faq: [
      {
        q: "Which Venus projects offer 4 BHK homes in Ahmedabad?",
        a: "The published portfolio currently includes The Universe by Venus in Nehru Nagar and Venus Pashmina in Bodakdev.",
      },
      {
        q: "Is there a ready-to-move Venus 4 BHK option?",
        a: "Venus Pashmina is listed as ready to move. Confirm current availability and handover documents for the apartment offered.",
      },
      {
        q: "Are all 4 BHK plans the same size?",
        a: "No. Plans and stated areas vary by project, block and unit. Compare the approved documents for the exact homes on your shortlist.",
      },
    ],
    lastModified: "2026-09-26",
    published: true,
    indexable: true,
  },
  "/luxury-5bhk-ahmedabad": {
    path: "/luxury-5bhk-ahmedabad",
    kind: "configuration",
    title: "Luxury 5 BHK Apartments in Ahmedabad | Venus Pashmina",
    description:
      "Explore the published Venus 5 BHK option in Ahmedabad: ready-to-move Venus Pashmina in Bodakdev. Verify current inventory, plans and cost sheet.",
    h1: "Luxury 5 BHK Apartments in Ahmedabad",
    eyebrow: "Verified 5 BHK portfolio option",
    intro:
      "Venus Pashmina in Bodakdev is the current published Venus project with a stated 5 BHK configuration. This page intentionally does not present unrelated 4 BHK inventory as 5 BHK or create empty area pages without a matching project.",
    keywords: "luxury 5 BHK Ahmedabad, 5 BHK flats Ahmedabad, premium 5 BHK Bodakdev",
    projectSlugs: ["venus-pashmina-bodakdev"],
    sections: [
      {
        heading: "What a 5 BHK comparison should verify",
        paragraphs: [
          "Ask for the approved plan and area statement for the specific apartment, then review bedroom privacy, family and formal living zones, staff and utility circulation, parking and the completed common areas.",
          "Because the project is listed as ready to move, a physical inspection can replace many assumptions. Confirm current inventory, occupancy or handover documents and all charges in writing.",
        ],
      },
      {
        heading: "Why this page has one project",
        paragraphs: [
          "A focused page with one verified match is more useful than a long list of projects that do not offer the requested configuration. Additional Venus projects will appear here automatically only when their published structured data includes 5 BHK.",
        ],
      },
    ],
    browseLinks: [
      {
        href: "/locations/bodakdev",
        label: "Bodakdev location guide",
        description: "Review the area context before arranging a visit.",
      },
      {
        href: "/luxury-4bhk-ahmedabad",
        label: "Compare 4 BHK options",
        description: "Broaden the shortlist to verified 4 BHK projects.",
      },
      {
        href: "/projects",
        label: "All Venus projects",
        description: "Browse the full published portfolio.",
      },
    ],
    checklist: [
      "Confirm that the available unit is a documented 5 BHK",
      "Inspect the completed apartment",
      "Review occupancy and handover records",
      "Confirm parking and maintenance terms",
      "Obtain a complete written cost sheet",
    ],
    faq: [
      {
        q: "Which Venus project currently offers 5 BHK homes in Ahmedabad?",
        a: "Venus Pashmina in Bodakdev is the current published Venus project with a stated 5 BHK configuration.",
      },
      {
        q: "Is Venus Pashmina ready to move?",
        a: "It is listed as ready to move. Confirm readiness, documents and availability for the exact apartment offered.",
      },
      {
        q: "Will future Venus 5 BHK projects appear here?",
        a: "Yes. A published project tagged with the 5 BHK relationship can be included automatically without creating another competing city page.",
      },
    ],
    lastModified: "2026-09-26",
    published: true,
    indexable: true,
  },
  "/3-bhk-ahmedabad": {
    path: "/3-bhk-ahmedabad",
    kind: "configuration",
    title: "Premium 3 BHK Apartments in Ahmedabad | Venus Projects",
    description:
      "Compare published Venus 3 BHK projects in Ahmedabad: The Planet on Club O7 Road and Venus Deshna in Naranpura. Plans and prices on request.",
    h1: "Premium 3 BHK Apartments in Ahmedabad",
    eyebrow: "3 BHK project comparison",
    intro:
      "The current published Venus 3 BHK portfolio covers two distinct settings: The Planet by Venus on Club O7 Road in the Shela corridor and Venus Deshna in established Naranpura.",
    keywords: "3 BHK Ahmedabad, premium 3 BHK flats Ahmedabad, Venus 3 BHK projects",
    projectSlugs: ["the-planet-by-venus-shela", "venus-deshna-naranpura"],
    sections: [
      {
        heading: "Compare the neighbourhood fit",
        paragraphs: [
          "The Planet suits buyers considering the Club O7 Road and S.P. Ring Road corridor, while Venus Deshna addresses buyers who prefer an established Naranpura neighbourhood. Test the real daily route rather than relying on a generic city comparison.",
          "Both projects are listed as under construction. Request the current construction update, proposed possession schedule, payment plan and exact unit documents before booking.",
        ],
      },
      {
        heading: "Compare the actual home",
        paragraphs: [
          "Use approved carpet-area statements and floor plans. Check room dimensions, ventilation, storage, utility space, lift access, parking and the relationship between residential circulation and any retail component.",
        ],
      },
    ],
    browseLinks: [
      {
        href: "/locations/shela",
        label: "Shela / Club O7 Road guide",
        description: "Explore the setting around The Planet.",
      },
      {
        href: "/locations/naranpura",
        label: "Naranpura guide",
        description: "Explore the established neighbourhood around Deshna.",
      },
      {
        href: "/projects",
        label: "All Venus projects",
        description: "Compare residential and commercial projects together.",
      },
    ],
    checklist: [
      "Confirm current construction progress",
      "Match the unit to its approved plan",
      "Review possession and payment schedule",
      "Compare total cost rather than headline price",
      "Check residential and retail access where applicable",
    ],
    faq: [
      {
        q: "Which Venus projects offer 3 BHK homes?",
        a: "The Planet by Venus on Club O7 Road and Venus Deshna in Naranpura are the current published 3 BHK projects.",
      },
      {
        q: "Are these projects ready to move?",
        a: "Both are listed as under construction. Ask for the latest construction and possession information.",
      },
      {
        q: "How should I compare the two locations?",
        a: "Compare your daily route, surrounding services, approved unit plan, project status and full unit cost rather than relying on a generic area label.",
      },
    ],
    lastModified: "2026-09-26",
    published: true,
    indexable: true,
  },
};

function locationHub(
  area: string,
  path: string,
  projectSlugs: string[],
  intro: string,
  marketContext: string,
  decisionContext: string,
  nearbyHref: string,
  nearbyLabel: string,
): DiscoveryHubConfig {
  const projectNames = projectSlugs.map((slug) => VENUS_PROJECTS[slug].name).join(" and ");
  return {
    path,
    kind: "location",
    title: `Luxury Property in ${area}, Ahmedabad | Venus Projects`,
    description: `Explore published Venus projects in ${area}, Ahmedabad. Review configuration, status, buyer considerations and current project information.`,
    h1: `Luxury Property in ${area}, Ahmedabad`,
    eyebrow: `${area} property guide`,
    intro,
    keywords: `property in ${area} Ahmedabad, luxury property ${area}, premium projects ${area}`,
    projectSlugs,
    sections: [
      {
        heading: `How to assess a home or space in ${area}`,
        paragraphs: [
          marketContext,
          `The published Venus match${projectSlugs.length > 1 ? "es are" : " is"} ${projectNames}. This page does not claim that projects in nearby areas are physically located in ${area}.`,
        ],
      },
      {
        heading: "Local due diligence",
        paragraphs: [decisionContext],
      },
    ],
    browseLinks: [
      {
        href: nearbyHref,
        label: nearbyLabel,
        description: "Compare another published Venus location.",
      },
      {
        href: "/projects",
        label: "All Venus projects",
        description: "Return to the portfolio-wide comparison.",
      },
    ],
    checklist: [
      "Visit the exact approach at useful times",
      "Confirm the project is actually in the stated area",
      "Review the unit-level approved plan",
      "Check status and possession documents",
      "Get pricing and charges in writing",
    ],
    faq: [
      {
        q: `Which Venus project is published for ${area}?`,
        a: `${projectNames} ${projectSlugs.length > 1 ? "are" : "is"} currently linked to this location guide.`,
      },
      {
        q: "Does this page include nearby projects as if they are in the area?",
        a: "No. Only project records whose structured area relationship matches this location are listed.",
      },
      {
        q: "How current are price and availability details?",
        a: "They are not published without current verification. Request a written unit-specific update from the sales team.",
      },
    ],
    lastModified: "2026-09-26",
    published: true,
    indexable: true,
  };
}

Object.assign(DISCOVERY_HUBS, {
  "/locations/nehrunagar": locationHub(
    "Nehru Nagar",
    "/locations/nehrunagar",
    ["the-universe-by-venus-nehrunagar", "stratum-venus-grounds-nehrunagar"],
    "Nehru Nagar is represented by both the flagship residential and high-street development The Universe by Venus and the ready commercial project Stratum @ Venus Grounds. Compare them by use, status and the exact unit rather than treating residential and commercial intent as interchangeable.",
    "Nehru Nagar is a central, mixed-use setting, so a residential shortlist and a commercial shortlist require different checks. For a home, review privacy, traffic and daily family routes; for an office or shop, focus on visitor access, parking, signage and permitted use.",
    "Inspect the exact approach to The Universe or Stratum and distinguish shared neighbourhood context from project-specific access. Confirm the current circulation plan, parking allocation and surrounding uses during a visit.",
    "/locations/naranpura",
    "Naranpura property guide",
  ),
  "/locations/bodakdev": locationHub(
    "Bodakdev",
    "/locations/bodakdev",
    ["venus-pashmina-bodakdev"],
    "Bodakdev buyers on this site can evaluate Venus Pashmina, a published ready-to-move 4 and 5 BHK project behind Rajpath Club. Inspect the completed apartment and current documents for the exact unit.",
    "The relevant published option is a completed large-format residential project behind Rajpath Club. That makes apartment condition, natural light, lift access, completed amenities and the lived approach more useful than brochure projections.",
    "Visit the specific apartment, review parking and maintenance terms, and confirm the handover or occupancy records that apply to it. Do not treat a general Bodakdev label as proof of a particular view, access route or travel time.",
    "/locations/nehrunagar",
    "Nehru Nagar property guide",
  ),
  "/locations/naranpura": locationHub(
    "Naranpura",
    "/locations/naranpura",
    ["venus-deshna-naranpura"],
    "Naranpura is represented by Venus Deshna, a published under-construction 3 BHK residential project. Review current progress, the approved plan and possession information before comparing it with other neighbourhoods.",
    "The current match is an under-construction 3 BHK project in an established residential district. Buyers should compare the benefits of a familiar neighbourhood with the construction schedule and the exact approved layout they are being offered.",
    "Review current site progress, proposed possession, access, parking and the services your household uses. Any claim about metro, schools or clubs should be checked against the exact route from the project rather than assumed from the locality name.",
    "/locations/nehrunagar",
    "Nehru Nagar property guide",
  ),
  "/locations/shela": locationHub(
    "Shela",
    "/locations/shela",
    ["the-planet-by-venus-shela"],
    "The Planet by Venus is the published 3 BHK and retail project associated with the Club O7 Road / Shela corridor. Confirm the exact address, residential and retail access, current construction stage and unit plan.",
    "The Planet combines 3 BHK homes and retail off S.P. Ring Road on Club O7 Road. Buyers should study how residential entry, shop frontage, visitor movement and service access are separated on the approved plan.",
    "Drive the route you expect to use, inspect current construction progress and ask how future retail operation may affect parking and circulation. Confirm the possession schedule and unit-specific area statement in writing.",
    "/locations/bodakdev",
    "Bodakdev property guide",
  ),
});

export const DISCOVERY_PATHS = Object.values(DISCOVERY_HUBS)
  .filter((hub) => hub.published && hub.indexable)
  .map((hub) => hub.path);

export function getDiscoveryHub(path: string) {
  const hub = DISCOVERY_HUBS[path];
  return hub?.published ? hub : undefined;
}

export function projectsForHub(hub: DiscoveryHubConfig): ProjectConfig[] {
  const configurationSlug = hub.path.startsWith("/locations/") ? undefined : hub.path.slice(1);
  const locationSlug = hub.path.startsWith("/locations/") ? hub.path.split("/").at(-1) : undefined;
  const related = Object.values(VENUS_PROJECTS).filter((project) => {
    if (!project.published) return false;
    if (hub.path === "/luxury-real-estate-ahmedabad") return true;
    if (locationSlug && project.relatedLocationSlugs.includes(locationSlug)) return true;
    if (configurationSlug && project.relatedConfigurationSlugs.includes(configurationSlug))
      return true;
    return false;
  });
  const projects = [...hub.projectSlugs.map((slug) => VENUS_PROJECTS[slug]), ...related];
  return [
    ...new Map(
      projects.filter((project) => project?.published).map((project) => [project.slug, project]),
    ).values(),
  ];
}

export function buildDiscoveryHead(path: string) {
  const hub = getDiscoveryHub(path);
  if (!hub) return { meta: [{ name: "robots", content: "noindex" }] };
  const url = `${BASE}${hub.path}`;
  const projects = projectsForHub(hub);
  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE },
    ...(hub.kind === "location"
      ? [{ "@type": "ListItem", position: 2, name: "Locations", item: `${BASE}/projects` }]
      : []),
    { "@type": "ListItem", position: hub.kind === "location" ? 3 : 2, name: hub.h1, item: url },
  ];
  return {
    meta: [
      { title: hub.title },
      { name: "description", content: hub.description },
      { name: "keywords", content: hub.keywords },
      {
        name: "robots",
        content: hub.indexable
          ? "index, follow, max-image-preview:large, max-snippet:-1"
          : "noindex, follow",
      },
      { property: "og:title", content: hub.title },
      { property: "og:description", content: hub.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Venus Universe" },
      { property: "og:image", content: PRIMARY_SOCIAL_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: hub.title },
      { name: "twitter:description", content: hub.description },
      { name: "twitter:image", content: PRIMARY_SOCIAL_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: hub.h1,
          description: hub.description,
          url,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: hub.h1,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.name,
            url: `${BASE}/projects/${project.slug}`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: hub.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbItems,
        }),
      },
    ],
  };
}
