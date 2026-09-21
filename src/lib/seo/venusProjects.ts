/**
 * Venus Group project portfolio — indexable pages for every currently
 * marketed / recent Venus project in Ahmedabad, plus a hub page.
 * Each project gets its own title, meta, H1, long-form content, FAQ and
 * JSON-LD so it can rank for its own brand + micro-market queries.
 */

import { PRIMARY_SOCIAL_IMAGE } from "@/lib/seo/socialImages";

const BASE = "https://venusuniverse.in";

export interface ProjectConfig {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  location: string;
  typeStatus: string;
  configuration: string;
  intro: string;
  keywords: string;
  highlights: string[];
  /** Long-form, page-end content section paragraphs */
  content: Array<{ heading: string; paras: string[] }>;
  faq: Array<{ q: string; a: string }>;
  /** Optional link to the dedicated project site/section */
  internalLink?: { label: string; to: string };
}

export const VENUS_PROJECTS: Record<string, ProjectConfig> = {
  "the-universe-by-venus-nehrunagar": {
    slug: "the-universe-by-venus-nehrunagar",
    name: "The Universe by Venus",
    title: "Luxury Flats in Ahmedabad — The Universe by Venus, Nehrunagar",
    description:
      "Ultra-luxury 4 BHK flats in Ahmedabad at The Universe by Venus, Nehru Nagar — a newly launched under-construction project with RERA carpet areas from 1,546 sq ft and high-street retail.",
    h1: "The Universe by Venus, Nehru Nagar — Ultra-Luxury Residences & High-Street Retail",
    eyebrow: "Newly Launched · Nehru Nagar",
    location: "Nehru Nagar, Ahmedabad",
    typeStatus: "Ultra-luxury residential + high-street retail — Newly launched",
    configuration: "Premium 4 BHK residences (Blocks A–J)",
    intro:
      "The Universe by Venus is the group's flagship launch in Nehru Nagar: a ten-block ultra-luxury residential community with grade-level high-street retail, brochure-backed RERA carpet areas from approximately 1,546 to 2,459 sq ft, and a global design roster led by Hafeez Contractor.",
    keywords:
      "The Universe by Venus, Venus Universe Nehrunagar, Venus projects Ahmedabad, ultra luxury 4 BHK Nehru Nagar, newly launched project Ahmedabad",
    highlights: [
      "Ten residential blocks around a landscaped amenity podium",
      "Architecture by Hafeez Contractor; landscape by SWA Group",
      "Interiors by Hirsch Bedner Associates; lighting by LET Design, Dubai",
      "Grade-level high-street retail within the same address",
      "RERA registered — No. MAA17082/080726/311232",
    ],
    content: [
      {
        heading: "Why The Universe by Venus leads the portfolio",
        paras: [
          "Nehru Nagar is one of central Ahmedabad's most established addresses, and land of the scale required for a ten-tower community almost never comes free here. The Universe by Venus is that exception — a landmark plot planned around a green podium, a two-level wellness club and grade-level retail, so daily life happens within a single controlled address.",
          "For families upgrading within the city, this is a rare chance to buy brand-new construction of this calibre without moving to the periphery. CG Road, Ashram Road, Paldi and IIM-A are all within a short drive.",
        ],
      },
      {
        heading: "Homes, carpet areas and documentation",
        paras: [
          "The approved brochure documents premium 4 BHK residences across Blocks A–J, with block-specific RERA carpet areas from approximately 1,546 to 2,459 sq ft. Balcony, wash, utility and servant areas are stated separately, which lets buyers compare like-for-like rather than relying on a broad saleable figure.",
          "Any jodi, duplex or penthouse configuration must be confirmed against current official inventory and approved plans before booking. Always request the exact plan, RERA carpet statement, price sheet and draft agreement for the specific unit offered.",
        ],
      },
    ],
    faq: [
      { q: "Where is The Universe by Venus located?", a: "It is in Nehru Nagar, central Ahmedabad, with access to CG Road, Ashram Road, Paldi and IIM-A." },
      { q: "What is the status of The Universe by Venus?", a: "The project is live and under construction. Current pricing, availability and floor plans are shared directly by the sales team." },
      { q: "Does the project include retail?", a: "Yes. The scheme is planned as ultra-luxury residences with grade-level high-street retail within the same development." },
    ],
    internalLink: { label: "Explore the project", to: "/" },
  },

  "the-planet-by-venus-shela": {
    slug: "the-planet-by-venus-shela",
    name: "The Planet by Venus",
    title: "Under Construction Projects in Ahmedabad — The Planet by Venus, Shela",
    description:
      "The Planet by Venus on Club O7 Road, Shela — a newly launched under-construction project in Ahmedabad with 3 BHK premium flats and high-street shops. Location, configuration and prices on request.",
    h1: "The Planet by Venus, Shela — 3 BHK Premium Homes with High-Street Shops",
    eyebrow: "Newly Launched · Shela / Club O7 Road",
    location: "Shela, Club O7 Road, Ahmedabad",
    typeStatus: "3 BHK premium homes + shops — Newly launched",
    configuration: "3 BHK premium residences and retail shops",
    intro:
      "The Planet by Venus is a newly launched development on Club O7 Road in Shela, offering 3 BHK premium homes alongside retail shops. It suits buyers who want a newer, fast-growing south-west Ahmedabad address with a modern amenity plan and easy SP Ring Road access.",
    keywords:
      "The Planet by Venus, Venus Shela project, 3 BHK Shela Ahmedabad, Club O7 Road flats, new project Shela, Venus projects Ahmedabad",
    highlights: [
      "3 BHK premium residences, newly launched",
      "Retail shops planned within the same scheme",
      "Club O7 Road, Shela — quick SP Ring Road connectivity",
      "Growing school, hospital and retail catchment",
    ],
    content: [
      {
        heading: "Shela and Club O7 Road as an address",
        paras: [
          "Shela has become one of Ahmedabad's most active residential corridors, driven by SP Ring Road connectivity, the Club O7 lifestyle anchor and a steady pipeline of schools, clinics and retail. Prices here remain more accessible than central Ahmedabad while the infrastructure keeps maturing, which is why families and first-time luxury buyers keep shortlisting it.",
          "The Planet by Venus is positioned for exactly that buyer: a newly launched 3 BHK community with shops at grade, so everyday needs sit inside the address rather than a drive away.",
        ],
      },
      {
        heading: "Who The Planet suits",
        paras: [
          "If your budget or family size points to a well-planned 3 BHK rather than a 4 BHK, The Planet is the natural Venus option. Buyers who want a central, ultra-luxury 4 BHK usually compare it against The Universe by Venus in Nehru Nagar.",
          "Configuration, carpet areas, pricing and possession timelines should be confirmed with the sales team against the current approved plans and RERA disclosures for this project.",
        ],
      },
    ],
    faq: [
      { q: "Where is The Planet by Venus located?", a: "It is on Club O7 Road in Shela, south-west Ahmedabad, with quick access to SP Ring Road." },
      { q: "What configurations does The Planet by Venus offer?", a: "It is planned as 3 BHK premium homes along with retail shops, and is newly launched." },
      { q: "How does it compare with The Universe by Venus?", a: "The Planet is a 3 BHK project in Shela, while The Universe by Venus is an ultra-luxury 4 BHK development in central Nehru Nagar." },
    ],
  },

  "venus-deshna-naranpura": {
    slug: "venus-deshna-naranpura",
    name: "Venus Deshna",
    title: "Venus Deshna, Naranpura — Under Construction 3 BHK Flats in Ahmedabad",
    description:
      "Venus Deshna is an under-construction project in Naranpura, west Ahmedabad, with 3 BHK premium flats near schools, clubs and metro access. Plans, carpet areas and prices on request.",
    h1: "Venus Deshna, Naranpura — 3 BHK Premium Residences Under Construction",
    eyebrow: "Under Construction · Naranpura",
    location: "Naranpura, Ahmedabad",
    typeStatus: "3 BHK premium residences — Under construction",
    configuration: "3 BHK premium residences",
    intro:
      "Venus Deshna is a 3 BHK premium residential project under construction in Naranpura, a long-established west Ahmedabad neighbourhood known for schools, clubs, metro access and everyday convenience within walking distance.",
    keywords:
      "Venus Deshna, Venus Deshna Naranpura, 3 BHK Naranpura Ahmedabad, under construction project Naranpura, Venus projects Ahmedabad",
    highlights: [
      "3 BHK premium residences, under construction",
      "Naranpura — mature, family-oriented west Ahmedabad locality",
      "Close to metro connectivity, schools and daily retail",
      "Suited to end-users upgrading within the same neighbourhood",
    ],
    content: [
      {
        heading: "Why Naranpura keeps its value",
        paras: [
          "Naranpura is one of those Ahmedabad localities where demand is driven almost entirely by end-users rather than speculation. Families who grew up here tend to buy again here, close to the same schools, clubs, temples and markets — and because the area is largely built out, genuinely new premium supply is limited.",
          "Venus Deshna answers that demand with 3 BHK premium residences currently under construction, aimed at buyers who want a new building without leaving a neighbourhood they already trust.",
        ],
      },
      {
        heading: "What to verify before booking",
        paras: [
          "Ask for the RERA registration details, the block-wise carpet-area statement, the construction-linked payment plan and the expected possession timeline. Compare the carpet area rather than the saleable figure when shortlisting against other Naranpura options.",
          "If you are comparing a larger, ultra-luxury format instead, The Universe by Venus in Nehru Nagar documents premium 4 BHK plans with a global design team.",
        ],
      },
    ],
    faq: [
      { q: "What is the status of Venus Deshna?", a: "Venus Deshna is under construction in Naranpura, Ahmedabad." },
      { q: "What configuration is available at Venus Deshna?", a: "It is planned as 3 BHK premium residences. Exact carpet areas and pricing should be confirmed with the sales team." },
      { q: "Is Naranpura a good area to buy in Ahmedabad?", a: "Naranpura is a mature, end-user driven west Ahmedabad neighbourhood with metro access, schools and daily retail, and limited new premium supply." },
    ],
  },

  "venus-pashmina-bodakdev": {
    slug: "venus-pashmina-bodakdev",
    name: "Venus Pashmina",
    title: "Venus Pashmina, Bodakdev — Ready Luxury 4 & 5 BHK Flats in Ahmedabad",
    description:
      "Ready-to-move luxury flats in Ahmedabad: Venus Pashmina behind Rajpath Club, Bodakdev offers ultra-luxury 4 and 5 BHK residences with immediate possession. Site visits on request.",
    h1: "Venus Pashmina, Bodakdev — Ready-to-Move Ultra-Luxury 4 & 5 BHK Residences",
    eyebrow: "Ready to Move · Bodakdev",
    location: "Bodakdev, behind Rajpath Club, Ahmedabad",
    typeStatus: "Ultra-luxury 4 / 5 BHK residences — Ready to move",
    configuration: "4 BHK and 5 BHK ultra-luxury residences",
    intro:
      "Venus Pashmina is an ultra-luxury 4 and 5 BHK development behind Rajpath Club in Bodakdev, and it is ready to move. It is the natural choice for buyers who want possession now rather than waiting through a construction cycle.",
    keywords:
      "Venus Pashmina, Venus Pashmina Bodakdev, ready to move 5 BHK Ahmedabad, 4 BHK Bodakdev, Rajpath Club apartments, Venus projects Ahmedabad",
    highlights: [
      "Ultra-luxury 4 and 5 BHK residences",
      "Ready to move — immediate possession possible",
      "Bodakdev, behind Rajpath Club — prime west Ahmedabad",
      "Walking distance to SG Highway retail, dining and offices",
    ],
    content: [
      {
        heading: "Ready-to-move versus new launch",
        paras: [
          "A ready-to-move home removes construction risk and lets you inspect the actual apartment, finishes, light and views before you commit. Venus Pashmina offers that certainty in Bodakdev — one of Ahmedabad's most sought-after western addresses, behind Rajpath Club and minutes from SG Highway.",
          "The trade-off is pricing: completed inventory is usually priced at market, whereas a newly launched project such as The Universe by Venus in Nehru Nagar may offer different construction-linked pricing; request the current official price sheet.",
        ],
      },
      {
        heading: "Who buys a 5 BHK in Bodakdev",
        paras: [
          "Large-format buyers here are typically business families, senior professionals and NRIs who need genuine space — multiple en-suite bedrooms, staff quarters and formal entertaining areas — in a location their extended family and offices already revolve around.",
          "Availability of ready 4 and 5 BHK units changes quickly. Confirm current inventory, exact carpet areas, parking allocation and society charges with the sales team before finalising.",
        ],
      },
    ],
    faq: [
      { q: "Is Venus Pashmina ready to move?", a: "Yes. Venus Pashmina in Bodakdev is a ready-to-move ultra-luxury development." },
      { q: "What configurations are available at Venus Pashmina?", a: "It offers ultra-luxury 4 BHK and 5 BHK residences. Current availability should be confirmed with the sales team." },
      { q: "Where exactly is Venus Pashmina?", a: "It is in Bodakdev, behind Rajpath Club, in prime west Ahmedabad close to SG Highway." },
    ],
  },

  "stratum-venus-grounds-nehrunagar": {
    slug: "stratum-venus-grounds-nehrunagar",
    name: "Stratum @ Venus Grounds",
    title: "Stratum @ Venus Grounds — Ready Office & Retail Space in Ahmedabad",
    description:
      "Stratum @ Venus Grounds, Nehru Nagar — ready-to-move office floors and retail units in central Ahmedabad, part of the Venus projects portfolio. Sizes and pricing on request.",
    h1: "Stratum @ Venus Grounds, Nehru Nagar — Ready Commercial Offices & Retail",
    eyebrow: "Ready to Move · Nehru Nagar",
    location: "Nehru Nagar, Ahmedabad",
    typeStatus: "Commercial offices + retail — Ready to move",
    configuration: "Office floors and retail units",
    intro:
      "Stratum @ Venus Grounds is a ready-to-move commercial address in Nehru Nagar offering office spaces and retail units in the heart of Ahmedabad — a practical option for firms, clinics and brands that need a central, recognised location.",
    keywords:
      "Stratum Venus Grounds, commercial office Nehrunagar, office space Ahmedabad, retail shop Nehru Nagar, Venus commercial projects Ahmedabad",
    highlights: [
      "Ready-to-move offices and retail units",
      "Nehru Nagar — central Ahmedabad business catchment",
      "Suited to professional firms, clinics, studios and brand retail",
      "Strong footfall from surrounding residential density",
    ],
    content: [
      {
        heading: "Why a central commercial address still wins",
        paras: [
          "Nehru Nagar sits between CG Road, Ashram Road, Satellite and Ambawadi, so a business here is reachable from most of Ahmedabad within twenty minutes. For professional services, healthcare and premium retail, that centrality converts directly into client footfall and staff retention.",
          "Stratum @ Venus Grounds delivers that as ready inventory — you can inspect the floor plate, service cores, parking and signage potential before committing capital.",
        ],
      },
      {
        heading: "Buying or leasing checklist",
        paras: [
          "Confirm the carpet-to-chargeable ratio, floor-plate efficiency, power load, parking allotment, common-area maintenance and permitted usage for the exact unit. For retail, verify frontage, signage rights and access from the main road.",
          "Investors often pair a commercial unit here with a residence at The Universe by Venus in the same micro-market, keeping both assets in one central address.",
        ],
      },
    ],
    faq: [
      { q: "What is Stratum @ Venus Grounds?", a: "It is a ready-to-move commercial development in Nehru Nagar, Ahmedabad, offering office spaces and retail units." },
      { q: "Is Stratum @ Venus Grounds ready for possession?", a: "Yes, it is a ready-to-move commercial address. Current availability should be confirmed with the sales team." },
      { q: "Who is it suited to?", a: "Professional firms, clinics, studios, corporate offices and premium retail brands that need a central Ahmedabad location." },
    ],
  },
};

export const PROJECT_SLUGS = Object.keys(VENUS_PROJECTS);

export const PROJECT_HUB_SLUG = "venus-projects-ahmedabad";

export function projectUrl(slug: string) {
  return `${BASE}/projects/${slug}`;
}

export function projectHubUrl() {
  return `${BASE}/${PROJECT_HUB_SLUG}`;
}

const OG_IMAGE = PRIMARY_SOCIAL_IMAGE;

function baseMeta(title: string, description: string, keywords: string, url: string) {
  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: keywords },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
    { name: "geo.region", content: "IN-GJ" },
    { name: "geo.placename", content: "Ahmedabad" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Venus Universe" },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:locale", content: "en_IN" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE },
  ];
}

export function buildProjectHead(slug: string) {
  const c = VENUS_PROJECTS[slug];
  if (!c) return { meta: [], links: [], scripts: [] };
  const url = projectUrl(slug);

  const placeSchema = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: c.name,
    url,
    image: OG_IMAGE,
    description: c.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.location,
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Venus Projects Ahmedabad", item: projectHubUrl() },
      { "@type": "ListItem", position: 3, name: c.name, item: url },
    ],
  };

  return {
    meta: baseMeta(c.title, c.description, c.keywords, url),
    links: [{ rel: "canonical", href: url }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(placeSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
    ],
  };
}

export function buildProjectHubHead() {
  const url = projectHubUrl();
  const title = "Luxury Flats & Under Construction Projects in Ahmedabad | Venus";
  const description =
    "Venus projects in Ahmedabad: luxury flats and under-construction launches across Nehru Nagar, Shela, Naranpura and Bodakdev — The Universe, The Planet, Deshna, Pashmina and Stratum.";
  const keywords =
    "Venus projects Ahmedabad, Venus Group projects, Venus infra Ahmedabad, new Venus launches Ahmedabad, Venus real estate Ahmedabad";

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Venus projects in Ahmedabad",
    itemListElement: PROJECT_SLUGS.map((slug, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: VENUS_PROJECTS[slug].name,
      url: projectUrl(slug),
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Venus Projects Ahmedabad", item: url },
    ],
  };

  return {
    meta: baseMeta(title, description, keywords, url),
    links: [{ rel: "canonical", href: url }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(listSchema) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
    ],
  };
}
