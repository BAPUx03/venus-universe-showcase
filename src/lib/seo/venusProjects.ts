/**
 * Venus Group project portfolio — indexable pages for every currently
 * marketed / recent Venus project in Ahmedabad, plus a hub page.
 * Each project gets its own title, meta, H1, long-form content, FAQ and
 * JSON-LD so it can rank for its own brand + micro-market queries.
 */

import { PRIMARY_SOCIAL_IMAGE } from "@/lib/seo/socialImages";

const BASE = "https://venusuniverse.in";

/**
 * NRI-only payment plan at The Universe by Venus. The name is published on
 * venusinfra.in; the split and NRI-only eligibility were confirmed by the team
 * on 2026-12-23. Payment dates and conditions are not published: do not add any
 * without the team's confirmation.
 */
export const NRI_PAYMENT_PLAN = {
  ratio: "20:80",
  name: "Special 20:80 Payment Plan",
  summary:
    "NRI buyers at The Universe by Venus can pay 20% first and the remaining 80% later. This plan is only for NRIs.",
  terms:
    "Ask the sales team for the payment dates, eligibility and full terms in writing before booking.",
};

/** Same question and answer wherever the plan has an FAQ entry. */
export const NRI_PAYMENT_PLAN_FAQ = {
  q: "Is there a special payment plan for NRI buyers?",
  a: `Yes. The ${NRI_PAYMENT_PLAN.name} is only for NRIs buying at The Universe by Venus: 20% is paid first and the remaining 80% later. ${NRI_PAYMENT_PLAN.terms}`,
};

export interface ProjectConfig {
  slug: string;
  name: string;
  shortName: string;
  developer: string;
  city: "Ahmedabad";
  area: string;
  microMarket: string;
  lastVerified: string;
  published: boolean;
  indexable: boolean;
  featured: boolean;
  status: "New launch" | "Under construction" | "Ready to move";
  projectType: "Residential" | "Commercial" | "Mixed use";
  configurations: string[];
  priceDisplay: "On Request";
  possession: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  carpetArea?: string;
  unitSizes?: string[];
  reraUrl?: string;
  architect?: string;
  floorPlans?: Array<{ label: string; previewImage?: string; gated: boolean }>;
  brochure?: { url?: string; gated: boolean };
  nearbyLandmarks?: string[];
  connectivity?: string[];
  relatedLocationSlugs: string[];
  relatedConfigurationSlugs: string[];
  relatedProjectSlugs: string[];
  relatedArticleSlugs: string[];
  ogImage: string;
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
  reraNumber?: string;
  /** Shows the NRI-only 20:80 plan section on the project page. */
  nriPaymentPlan?: boolean;
  images: Array<{ src: string; alt: string; caption: string }>;
  amenities: string[];
  /** Optional link to the dedicated project site/section */
  internalLink?: { label: string; to: string };
}

export const VENUS_PROJECTS: Record<string, ProjectConfig> = {
  "the-universe-by-venus-nehrunagar": {
    slug: "the-universe-by-venus-nehrunagar",
    name: "The Universe by Venus",
    shortName: "The Universe",
    developer: "Venus",
    city: "Ahmedabad",
    area: "Nehru Nagar",
    microMarket: "Central Ahmedabad",
    lastVerified: "2026-09-22",
    published: true,
    indexable: true,
    featured: true,
    configurations: ["4 BHK"],
    priceDisplay: "On Request",
    possession: "Under construction; confirm the current schedule",
    carpetArea: "Approx. 1,546 to 2,459 sq ft RERA carpet across published 4 BHK plans",
    architect: "Hafeez Contractor",
    floorPlans: [{ label: "Block-specific 4 BHK plans", gated: true }],
    brochure: { gated: true },
    relatedLocationSlugs: ["nehrunagar"],
    relatedConfigurationSlugs: ["luxury-4bhk-ahmedabad"],
    relatedProjectSlugs: ["venus-pashmina-bodakdev", "stratum-venus-grounds-nehrunagar"],
    relatedArticleSlugs: [],
    reraNumber: "PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/MAA17082/080726/311232",
    nriPaymentPlan: true,
    images: [
      {
        src: "/projects/universe-hero.webp",
        alt: "The Universe by Venus residential towers at Nehru Nagar, architectural rendering",
        caption: "The Universe by Venus · Architectural rendering",
      },
      {
        src: "/projects/universe-architecture.webp",
        alt: "The Universe by Venus tower architecture at night, artist's impression",
        caption: "Tower architecture · Artist's impression",
      },
      {
        src: "/projects/universe-gallery.webp",
        alt: "The Universe by Venus project gallery rendering",
        caption: "Project gallery · Artist's impression",
      },
    ],
    amenities: [
      "Grand clubhouse",
      "Swimming pool",
      "Gymnasium",
      "Pickleball and basketball courts",
      "Jogging track",
      "Children's play areas",
      "Landscaped gardens",
      "High-street retail",
    ],
    status: "New launch",
    projectType: "Mixed use",
    ogImage: "/projects/universe-hero.webp",
    title: "Luxury 4 BHK Flats in Nehrunagar | The Universe by Venus",
    description:
      "Ultra-luxury 4 BHK flats at The Universe by Venus, Nehru Nagar, Ahmedabad: a new under-construction launch with RERA carpet areas from 1,546 sq ft.",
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
      {
        q: "Where is The Universe by Venus located?",
        a: "It is in Nehru Nagar, central Ahmedabad, with access to CG Road, Ashram Road, Paldi and IIM-A.",
      },
      {
        q: "What is the status of The Universe by Venus?",
        a: "The project is live and under construction. Current pricing, availability and floor plans are shared directly by the sales team.",
      },
      {
        q: "Does the project include retail?",
        a: "Yes. The scheme is planned as ultra-luxury residences with grade-level high-street retail within the same development.",
      },
      {
        q: "Who is designing The Universe by Venus?",
        a: "The project lists Hafeez Contractor for architecture, SWA Group for principal landscape, HBA for interiors and LET Design for lighting.",
      },
      {
        q: "How can I check a specific apartment?",
        a: "Ask for its approved plan, RERA carpet statement, current inventory status, full price sheet and draft agreement before making a booking decision.",
      },
      NRI_PAYMENT_PLAN_FAQ,
    ],
    internalLink: { label: "Explore the project", to: "/" },
  },

  "the-planet-by-venus-shela": {
    slug: "the-planet-by-venus-shela",
    name: "The Planet by Venus",
    shortName: "The Planet",
    developer: "Venus",
    city: "Ahmedabad",
    area: "Shela",
    microMarket: "South-west Ahmedabad",
    lastVerified: "2026-09-22",
    published: true,
    indexable: true,
    featured: false,
    configurations: ["3 BHK", "Retail"],
    priceDisplay: "On Request",
    possession: "Under construction; confirm the current schedule",
    architect: "Mansi Shah Architects",
    floorPlans: [{ label: "3 BHK unit plans", gated: true }],
    brochure: { gated: true },
    relatedLocationSlugs: ["shela"],
    relatedConfigurationSlugs: ["3-bhk-ahmedabad"],
    relatedProjectSlugs: ["venus-deshna-naranpura"],
    relatedArticleSlugs: ["the-planet-club-o7-road-3bhk-guide"],
    reraNumber: "PR/GJ/AHMEDABAD/DASKROI/Ahmedabad Municipal Corporation/MAA14626/311224/311230",
    images: [
      {
        src: "/projects/planet-hero.webp",
        alt: "The Planet by Venus residential project on Club O7 Road, artist's impression",
        caption: "The Planet by Venus · Artist's impression",
      },
      {
        src: "/projects/planet-gallery.webp",
        alt: "The Planet by Venus amenity and building rendering",
        caption: "Project gallery · Artist's impression",
      },
      {
        src: "/projects/planet-site.webp",
        alt: "The Planet by Venus construction progress photograph from developer",
        caption: "Developer construction update · May 2026; confirm current progress",
      },
    ],
    amenities: [
      "Central landscaped garden",
      "Clubhouse",
      "Banquet and multipurpose hall",
      "Library",
      "Children's play spaces",
      "Gym and yoga spaces",
      "Sports areas",
      "Retail shops",
    ],
    status: "Under construction",
    projectType: "Mixed use",
    ogImage: "/projects/planet-hero.webp",
    title: "The Planet by Venus, Shela | 3 BHK on Club O7 Road",
    description:
      "The Planet by Venus on Club O7 Road, Shela: under-construction 3 BHK homes and shops off S.P. Ring Road. RERA number, amenities, design team and what to verify.",
    h1: "The Planet by Venus — 3 Bed Homes and Shops on Club O7 Road",
    eyebrow: "Ongoing · Club O7 Road",
    location: "Club O7 Road, off S.P. Ring Road, Ahmedabad",
    typeStatus: "3 BHK premium homes + shops — Ongoing",
    configuration: "3 BHK premium residences and retail shops",
    intro:
      "The Planet by Venus is an ongoing development off S.P. Ring Road on Club O7 Road, offering 3 Bed homes and shops around a central landscaped garden. Buyers should verify the current construction stage, unit plan and payment schedule before booking.",
    keywords:
      "The Planet by Venus, Venus Shela project, 3 BHK Shela Ahmedabad, Club O7 Road flats, new project Shela, Venus projects Ahmedabad",
    highlights: [
      "3 Bed residences in an ongoing project",
      "Retail shops included in the development",
      "Club O7 Road, Shela — quick SP Ring Road connectivity",
      "Central landscaped garden and clubhouse amenities",
      "Architecture by Mansi Shah Architects; landscape by SWA Group",
      "RERA registered — No. MAA14626/311224/311230",
    ],
    content: [
      {
        heading: "The Planet by Venus at a glance",
        paras: [
          "The Planet by Venus is an under-construction project on Club O7 Road, off S.P. Ring Road in Shela, south-west Ahmedabad. It combines 3 BHK homes with retail shops around a central landscaped garden. Architecture is by Mansi Shah Architects, landscape design by SWA Group, and the project is registered with Gujarat RERA.",
          "The full RERA registration is PR/GJ/AHMEDABAD/DASKROI/Ahmedabad Municipal Corporation/MAA14626/311224/311230. Search for it on the official Gujarat RERA portal to see the promoter, approved plans and declared timeline before you pay a booking amount.",
        ],
      },
      {
        heading: "Shela and Club O7 Road as an address",
        paras: [
          "Shela has become one of Ahmedabad's most active residential corridors, driven by SP Ring Road connectivity, the Club O7 lifestyle anchor and a steady pipeline of schools, clinics and retail. Compare current unit prices and total charges directly; the approved plan and your daily route will tell you more than a broad neighbourhood comparison.",
          "The Planet combines 3 Bed homes and shops within one ongoing development. Ask for the approved layout to understand access and separation between residential and retail areas.",
        ],
      },
      {
        heading: "What is confirmed, and what to ask for",
        paras: [
          "This page publishes only what the developer has confirmed: the 3 BHK and retail mix, the Club O7 Road location, the ongoing status, the design team, the amenity list and the RERA number. The gallery includes a developer construction photograph from May 2026; ask for the latest progress update rather than relying on it.",
          "Plan-wise RERA carpet area, tower and unit counts, the proposed possession date and prices are not published here. If you see these figures on property portals, check them against the RERA record and the developer's written cost sheet for the exact unit before relying on them.",
        ],
      },
      {
        heading: "The Planet or Venus Deshna?",
        paras: [
          "Both are the current Venus 3 BHK options and both are under construction, but they suit different buyers. The Planet sits in the growing Club O7 Road and S.P. Ring Road corridor and mixes homes with shops, a banquet and multipurpose hall, a library and a central garden.",
          "Venus Deshna is a purely residential project of two 13-storey towers in established Naranpura, near Mirambica School Road. Choose The Planet if the Shela corridor fits your daily routes; choose Deshna if you want a new home inside a mature neighbourhood you already know.",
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
      {
        q: "Where is The Planet by Venus located?",
        a: "It is on Club O7 Road in Shela, south-west Ahmedabad, with quick access to SP Ring Road.",
      },
      {
        q: "What configurations does The Planet by Venus offer?",
        a: "It offers 3 Bed residences and shops. The project is currently listed as ongoing.",
      },
      {
        q: "Is The Planet ready to move?",
        a: "No. The Planet is listed as ongoing. Ask for the current construction update and proposed possession schedule.",
      },
      {
        q: "What is The Planet's RERA registration?",
        a: "The developer lists PR/GJ/AHMEDABAD/DASKROI/Ahmedabad Municipal Corporation/MAA14626/311224/311230. Verify the live record on the official Gujarat RERA portal before booking.",
      },
      {
        q: "Who designed The Planet by Venus?",
        a: "The developer names Mansi Shah Architects for the architecture and SWA Group for the landscape design.",
      },
      {
        q: "What amenities are planned at The Planet?",
        a: "The amenity list includes a central landscaped garden, clubhouse, banquet and multipurpose hall, library, children's play spaces, gym and yoga spaces and sports areas. Ask for the signed amenity schedule and delivery timeline.",
      },
      {
        q: "What is the price and carpet area of a 3 BHK at The Planet?",
        a: "Prices and plan-wise RERA carpet areas are shared on request for the specific unit. Ask for the approved plan, carpet-area statement and complete cost sheet, and check any portal figure against them.",
      },
      {
        q: "Should I choose The Planet or Venus Deshna for a 3 BHK?",
        a: "The Planet suits buyers who want the Club O7 Road and S.P. Ring Road corridor and a mixed homes-and-shops project. Venus Deshna suits buyers who prefer a purely residential project in established Naranpura.",
      },
      {
        q: "How does it compare with The Universe by Venus?",
        a: "The Planet is a 3 BHK project in Shela, while The Universe by Venus is an ultra-luxury 4 BHK development in central Nehru Nagar.",
      },
    ],
  },

  "venus-deshna-naranpura": {
    slug: "venus-deshna-naranpura",
    name: "Venus Deshna",
    shortName: "Deshna",
    developer: "Venus",
    city: "Ahmedabad",
    area: "Naranpura",
    microMarket: "West Ahmedabad",
    lastVerified: "2026-09-22",
    published: true,
    indexable: true,
    featured: false,
    configurations: ["3 BHK"],
    priceDisplay: "On Request",
    possession: "Under construction; confirm the current schedule",
    floorPlans: [{ label: "3 BHK unit plans", gated: true }],
    brochure: { gated: true },
    relatedLocationSlugs: ["naranpura"],
    relatedConfigurationSlugs: ["3-bhk-ahmedabad"],
    relatedProjectSlugs: ["the-planet-by-venus-shela"],
    relatedArticleSlugs: ["venus-deshna-naranpura-3bhk-guide"],
    reraNumber:
      "PR/GJ/AHMEDABAD/AHMEDABAD CITY/Ahmedabad Municipal Corporation/RAA13916/310724/311228",
    images: [
      {
        src: "/projects/deshna-hero.webp",
        alt: "Venus Deshna residential building in Naranpura, artist's impression",
        caption: "Venus Deshna · Artist's impression",
      },
      {
        src: "/projects/deshna-gallery.webp",
        alt: "Venus Deshna residential project rendering",
        caption: "Project gallery · Artist's impression",
      },
    ],
    amenities: [
      "Air-conditioned clubhouse",
      "Gym",
      "Children's play area",
      "Open-to-sky play area",
      "Indoor games",
      "Gathering lawn",
      "Gated entry and CCTV",
      "Piped gas supply",
    ],
    status: "Under construction",
    projectType: "Residential",
    ogImage: "/projects/deshna-hero.webp",
    title: "Venus Deshna, Naranpura | 3 BHK Flats in Ahmedabad",
    description:
      "Venus Deshna, Naranpura: under-construction 3 BHK homes in two 13-storey towers near Mirambica School Road. RERA number, amenities and site visits.",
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
      "Ongoing 3 Bed residential project in Naranpura",
      "Naranpura — mature, family-oriented west Ahmedabad locality",
      "Purely residential community near Mirambica School Road",
      "Two towers in a 13-storey development, as described by the developer",
      "Clubhouse, gym, play areas and gathering lawn",
      "RERA registered — No. RAA13916/310724/311228",
    ],
    content: [
      {
        heading: "Venus Deshna at a glance",
        paras: [
          "Venus Deshna is an under-construction project of 3 BHK homes in Naranpura, west Ahmedabad, near Mirambica School Road and AEC Char Rasta. The developer describes two towers in a 13-storey, purely residential development. It is registered with Gujarat RERA under PR/GJ/AHMEDABAD/AHMEDABAD CITY/Ahmedabad Municipal Corporation/RAA13916/310724/311228.",
          "The developer's overview emphasises natural light, ventilation, parking and gated security. Listed amenities include an air-conditioned clubhouse, gym, children's and open-to-sky play areas, indoor games, a gathering lawn, gated entry with CCTV and piped gas. Search the RERA number on the official Gujarat RERA portal to see the promoter, approved plans and declared timeline.",
        ],
      },
      {
        heading: "Venus Deshna and the Naranpura address",
        paras: [
          "Naranpura is one of those Ahmedabad localities where demand is driven almost entirely by end-users rather than speculation. Families who grew up here tend to buy again here, close to the same schools, clubs, temples and markets — and because the area is largely built out, genuinely new premium supply is limited.",
          "Venus Deshna answers that demand with 3 BHK premium residences currently under construction, aimed at buyers who want a new building without leaving a neighbourhood they already trust. The developer places it near Mirambica School Road, AEC Char Rasta, Jain Derasar and Upashray, so walk the street and check the gate and parking entry during school hours.",
        ],
      },
      {
        heading: "What is confirmed, and what to ask for",
        paras: [
          "This page publishes only what the developer has confirmed: 3 BHK homes, the two-tower, 13-storey residential plan, the Naranpura location, the under-construction status, the amenity list and the RERA number. The project images are architectural renditions, so judge the home from current drawings and site progress.",
          "Plan-wise RERA carpet area, unit counts, the proposed possession date and prices are not published here. If a property portal shows a size, price or possession date for Deshna, check it against the RERA record and the developer's written cost sheet for the exact unit. Compare RERA carpet area rather than a saleable figure when you shortlist.",
        ],
      },
      {
        heading: "Venus Deshna or The Planet?",
        paras: [
          "They are the two published Venus 3 BHK projects, and both are under construction. Venus Deshna is purely residential and sits inside established Naranpura, where schools, clubs, temples and markets are already in place.",
          "The Planet by Venus is on Club O7 Road off S.P. Ring Road in Shela, and combines homes with shops, a banquet and multipurpose hall, a library and a central garden. Choose Deshna if you want a new home in a mature neighbourhood you already know; choose The Planet if the Shela corridor suits your daily routes. If you need a larger, ultra-luxury 4 BHK instead, compare The Universe by Venus in Nehru Nagar.",
        ],
      },
      {
        heading: "Arrange a Venus Deshna visit",
        paras: [
          "Site visits are by appointment and are arranged after your enquiry. Use the enquiry form on this page, WhatsApp, or call +91 99049 69298, and ask for the unit plan, RERA carpet-area statement, current construction update and complete cost sheet for the homes you are considering, so you can compare them before you visit.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the status of Venus Deshna?",
        a: "Venus Deshna is under construction in Naranpura, Ahmedabad. It is not ready to move, so ask for the current construction update, the proposed possession schedule and the payment milestones before booking.",
      },
      {
        q: "What configuration is available at Venus Deshna?",
        a: "It is planned as 3 BHK premium residences. Exact carpet areas and pricing should be confirmed with the sales team.",
      },
      {
        q: "How many towers are planned at Venus Deshna?",
        a: "The developer describes two towers in a 13-storey, purely residential development.",
      },
      {
        q: "Where exactly is Venus Deshna?",
        a: "The developer places Venus Deshna in Naranpura, west Ahmedabad, near Mirambica School Road, AEC Char Rasta, Jain Derasar and Upashray. Visit the actual gate and parking entry, especially during school hours.",
      },
      {
        q: "What is Venus Deshna's RERA number?",
        a: "The developer lists PR/GJ/AHMEDABAD/AHMEDABAD CITY/Ahmedabad Municipal Corporation/RAA13916/310724/311228. Search it on the official Gujarat RERA portal to check the promoter, approved plans and declared timeline before you pay a booking amount.",
      },
      {
        q: "What amenities are planned at Venus Deshna?",
        a: "The amenity list includes an air-conditioned clubhouse, gym, children's play area, open-to-sky play area, indoor games, a gathering lawn, gated entry with CCTV and piped gas supply. Ask for the approved amenity schedule for your tower.",
      },
      {
        q: "What is the price and carpet area of a 3 BHK at Venus Deshna?",
        a: "Prices and plan-wise RERA carpet areas are shared on request for the specific unit. Ask for the approved plan, carpet-area statement and complete cost sheet, and check any portal figure against them.",
      },
      {
        q: "Can I visit Venus Deshna?",
        a: "Yes. Site visits are by appointment and are arranged after your enquiry. Send the enquiry form on this page, message on WhatsApp or call +91 99049 69298.",
      },
      {
        q: "Should I choose Venus Deshna or The Planet for a 3 BHK?",
        a: "Venus Deshna suits buyers who want a purely residential project in established Naranpura. The Planet by Venus suits buyers who prefer the Club O7 Road and S.P. Ring Road corridor in Shela and a mixed homes-and-shops project.",
      },
      {
        q: "Is Naranpura a good area to buy in Ahmedabad?",
        a: "Naranpura is a mature, end-user driven west Ahmedabad neighbourhood with metro access, schools and daily retail, and limited new premium supply.",
      },
    ],
  },

  "venus-pashmina-bodakdev": {
    slug: "venus-pashmina-bodakdev",
    name: "Venus Pashmina",
    shortName: "Pashmina",
    developer: "Venus",
    city: "Ahmedabad",
    area: "Bodakdev",
    microMarket: "West Ahmedabad",
    lastVerified: "2026-09-22",
    published: true,
    indexable: true,
    featured: true,
    configurations: ["4 BHK", "5 BHK"],
    priceDisplay: "On Request",
    possession: "Ready to move; confirm unit-level handover documents",
    floorPlans: [{ label: "4 and 5 BHK unit plans", gated: true }],
    brochure: { gated: true },
    relatedLocationSlugs: ["bodakdev"],
    relatedConfigurationSlugs: ["luxury-4bhk-ahmedabad", "luxury-5bhk-ahmedabad"],
    relatedProjectSlugs: ["the-universe-by-venus-nehrunagar"],
    relatedArticleSlugs: ["venus-pashmina-bodakdev-buying-guide"],
    reraNumber: "PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/RAA08400/030521",
    images: [
      {
        src: "/projects/pashmina-hero.webp",
        alt: "Venus Pashmina tower behind Rajpath Club, artist's impression",
        caption: "Venus Pashmina · Artist's impression",
      },
      {
        src: "/projects/pashmina-gallery.webp",
        alt: "Venus Pashmina luxury residence rendering",
        caption: "Project gallery · Artist's impression",
      },
    ],
    amenities: [
      "Club Pashmina",
      "Approx. 50,000 sq ft amenity floor",
      "Podium garden",
      "Community hall",
      "Gathering lawn",
      "Gym",
      "Indoor games",
      "Children's play area",
      "Senior citizen sit-out",
    ],
    status: "Ready to move",
    projectType: "Residential",
    ogImage: "/projects/pashmina-hero.webp",
    title: "Venus Pashmina, Bodakdev | Ready 4 & 5 BHK Flats",
    description:
      "Ready-to-move ultra-luxury 4 and 5 BHK flats at Venus Pashmina, behind Rajpath Club, Bodakdev, Ahmedabad, with immediate possession. Site visits on request.",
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
      "Ready-to-move 4 and 5 Bed residences",
      "Ready to move — immediate possession possible",
      "Bodakdev, behind Rajpath Club — prime west Ahmedabad",
      "Approx. 50,000 sq ft amenity floor listed by developer",
    ],
    content: [
      {
        heading: "Ready-to-move versus new launch",
        paras: [
          "A ready-to-move home removes construction risk and lets you inspect the actual apartment, finishes, light and views before you commit. Venus Pashmina offers that certainty in Bodakdev — one of Ahmedabad's most sought-after western addresses, behind Rajpath Club in Bodakdev.",
          "Compare current written quotations and the full cost sheet for any ready or ongoing project. Payment schedules and charges can differ by unit and project.",
        ],
      },
      {
        heading: "How to assess a 5 Bed home in Bodakdev",
        paras: [
          "Large-format buyers here are typically business families, senior professionals and NRIs who need genuine space — multiple en-suite bedrooms, staff quarters and formal entertaining areas — in a location their extended family and offices already revolve around.",
          "Availability of ready 4 and 5 BHK units changes quickly. Confirm current inventory, exact carpet areas, parking allocation and society charges with the sales team before finalising.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Venus Pashmina ready to move?",
        a: "Yes. Venus Pashmina in Bodakdev is a ready-to-move ultra-luxury development.",
      },
      {
        q: "What configurations are available at Venus Pashmina?",
        a: "It offers ultra-luxury 4 BHK and 5 BHK residences. Current availability should be confirmed with the sales team.",
      },
      {
        q: "Where exactly is Venus Pashmina?",
        a: "It is in Bodakdev, behind Rajpath Club, in prime west Ahmedabad close to SG Highway.",
      },
      {
        q: "What amenities are listed at Pashmina?",
        a: "The project lists Club Pashmina, a podium garden, community hall, gathering lawn, gym, indoor games and children's play space. Inspect which spaces are operational.",
      },
      {
        q: "What documents matter for a ready home?",
        a: "Ask for the exact apartment plan and area statement, parking allocation, occupancy or handover documents and a complete cost sheet.",
      },
    ],
  },

  "stratum-venus-grounds-nehrunagar": {
    slug: "stratum-venus-grounds-nehrunagar",
    name: "Stratum @ Venus Grounds",
    shortName: "Stratum",
    developer: "Venus",
    city: "Ahmedabad",
    area: "Nehru Nagar",
    microMarket: "Central Ahmedabad",
    lastVerified: "2026-09-22",
    published: true,
    indexable: true,
    featured: false,
    configurations: ["Office", "Retail"],
    priceDisplay: "On Request",
    possession: "Ready to move; confirm space-level handover terms",
    architect: "AEDAS, Singapore",
    floorPlans: [{ label: "Office and retail layouts", gated: true }],
    brochure: { gated: true },
    relatedLocationSlugs: ["nehrunagar"],
    relatedConfigurationSlugs: [],
    relatedProjectSlugs: ["the-universe-by-venus-nehrunagar"],
    relatedArticleSlugs: ["stratum-venus-grounds-nehrunagar-office-guide"],
    images: [
      {
        src: "/projects/stratum-hero.webp",
        alt: "Stratum at Venus Grounds commercial building in Nehru Nagar, artist's impression",
        caption: "Stratum @ Venus Grounds · Artist's impression",
      },
      {
        src: "/projects/stratum-gallery.webp",
        alt: "Stratum at Venus Grounds commercial project rendering",
        caption: "Project gallery · Artist's impression",
      },
    ],
    amenities: [
      "Office spaces",
      "Retail and showroom spaces",
      "Activatrium lounge",
      "Customisable office layouts",
      "Leasing options subject to availability",
    ],
    status: "Ready to move",
    projectType: "Commercial",
    ogImage: "/projects/stratum-hero.webp",
    title: "Stratum @ Venus Grounds | Office & Retail, Ahmedabad",
    description:
      "Stratum @ Venus Grounds, Nehru Nagar: ready-to-move office floors and retail units in central Ahmedabad by Venus. Sizes and pricing on request.",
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
      "Ready-to-move office and retail spaces",
      "Nehru Nagar — central Ahmedabad business catchment",
      "Architecture credited to AEDAS, Singapore",
      "16,000 sq ft Activatrium lounge listed by developer",
    ],
    content: [
      {
        heading: "Assessing a Nehru Nagar commercial address",
        paras: [
          "Nehru Nagar offers a central Ahmedabad address with access to surrounding residential and commercial neighbourhoods. For any business, inspect actual visitor access, parking and the route customers will use.",
          "Stratum @ Venus Grounds delivers that as ready inventory — you can inspect the floor plate, service cores, parking and signage potential before committing capital.",
        ],
      },
      {
        heading: "Buying or leasing checklist",
        paras: [
          "Confirm the carpet-to-chargeable ratio, floor-plate efficiency, power load, parking allotment, common-area maintenance and permitted usage for the exact unit. For retail, verify frontage, signage rights and access from the main road.",
          "Compare the specific unit against your business or leasing requirements. A projected rental yield is only meaningful when supported by a signed lease and full cost sheet.",
        ],
      },
    ],
    faq: [
      {
        q: "What is Stratum @ Venus Grounds?",
        a: "It is a ready-to-move commercial development in Nehru Nagar, Ahmedabad, offering office spaces and retail units.",
      },
      {
        q: "Is Stratum @ Venus Grounds ready for possession?",
        a: "Yes, it is a ready-to-move commercial address. Current availability should be confirmed with the sales team.",
      },
      {
        q: "Who is it suited to?",
        a: "Professional firms, clinics, studios, corporate offices and premium retail brands that need a central Ahmedabad location.",
      },
      {
        q: "What office size is listed?",
        a: "Office spaces are advertised from 1,000 sq ft onwards. Confirm the available unit's exact approved area.",
      },
      {
        q: "Can a Stratum office be leased?",
        a: "The developer mentions leasing options. Ask for current inventory, permitted use and the draft lease terms for the specific space.",
      },
    ],
  },
};

export const PROJECT_SLUGS = Object.keys(VENUS_PROJECTS);

export const PUBLISHED_PROJECTS = PROJECT_SLUGS.map((slug) => VENUS_PROJECTS[slug]).filter(
  (project) => project.published,
);

export const INDEXABLE_PROJECTS = PUBLISHED_PROJECTS.filter((project) => project.indexable);

export function getPublishedProject(slug: string) {
  const project = VENUS_PROJECTS[slug];
  return project?.published ? project : undefined;
}

export const PROJECT_HUB_SLUG = "projects";

export function projectUrl(slug: string) {
  return `${BASE}/projects/${slug}`;
}

export function projectHubUrl() {
  return `${BASE}/${PROJECT_HUB_SLUG}`;
}

const OG_IMAGE = PRIMARY_SOCIAL_IMAGE;

function baseMeta(
  title: string,
  description: string,
  keywords: string,
  url: string,
  image = OG_IMAGE,
) {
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
    { property: "og:image", content: image },
    { property: "og:locale", content: "en_IN" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

export function buildProjectHead(slug: string) {
  const c = VENUS_PROJECTS[slug];
  if (!c) return { meta: [], links: [], scripts: [] };
  const url = projectUrl(slug);
  const image = new URL(c.ogImage, BASE).href;

  const placeSchema = {
    "@context": "https://schema.org",
    "@type": c.projectType === "Commercial" ? "Place" : "ApartmentComplex",
    name: c.name,
    url,
    image: c.images.map((item) => new URL(item.src, BASE).href),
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

  const meta = baseMeta(c.title, c.description, c.keywords, url, image);
  if (!c.indexable) {
    const robots = meta.find((item) => item.name === "robots");
    if (robots) robots.content = "noindex, follow";
  }

  return {
    meta,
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
  const title = "Venus Projects in Ahmedabad | Homes & Commercial Spaces";
  const description =
    "Venus projects in Ahmedabad: luxury flats and new launches in Nehru Nagar, Shela, Naranpura and Bodakdev. The Universe, The Planet, Deshna, Pashmina, Stratum.";
  const keywords =
    "Venus projects Ahmedabad, Venus Group projects, new Venus launches Ahmedabad, Venus real estate Ahmedabad";

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Venus projects in Ahmedabad",
    itemListElement: INDEXABLE_PROJECTS.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: project.name,
      url: projectUrl(project.slug),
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
