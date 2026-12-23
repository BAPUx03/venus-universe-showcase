/**
 * Insights (blog) hub — top-of-funnel, topical-authority content.
 * Each post targets informational / commercial-investigation intent that the
 * marketing + landing pages don't, and lifts the whole domain. Rendered by
 * src/routes/insights/index.tsx (hub) and src/routes/insights/$slug.tsx (post).
 */

import heroTower from "@/assets/hero-tower.webp";
import { NRI_PAYMENT_PLAN, NRI_PAYMENT_PLAN_FAQ } from "@/lib/seo/venusProjects";
import { RESEARCHED_INSIGHTS } from "./researchedInsights";

export interface InsightBlock {
  type: "h2" | "p" | "ul";
  text?: string;
  items?: string[];
}

export interface InsightPost {
  slug: string;
  title: string; // <= 60 chars, SEO title
  h1: string;
  description: string; // <= 160 chars, meta description
  keywords: string;
  category: string;
  date: string; // ISO published date
  updated?: string; // ISO
  readMins: number;
  excerpt: string;
  body: InsightBlock[];
  faq?: Array<{ q: string; a: string }>;
  heroImage?: string;
  relatedProject?: string;
  sources?: Array<{ label: string; url: string }>;
}

const BASE = "https://venusuniverse.in";
const OG_IMAGE = new URL(heroTower, BASE).href;

export const INSIGHTS: Record<string, InsightPost> = {
  "is-nehrunagar-good-investment-ahmedabad": {
    slug: "is-nehrunagar-good-investment-ahmedabad",
    title: "Is Nehrunagar a Good Area to Invest in Ahmedabad?",
    h1: "Is Nehrunagar a Good Area to Invest in Ahmedabad?",
    description:
      "A clear look at why Nehrunagar is one of central Ahmedabad's most sought-after addresses for luxury home buyers and investors in 2026.",
    keywords:
      "Nehrunagar investment, is Nehrunagar good to invest, property investment Ahmedabad, best area to buy home Ahmedabad, Nehrunagar real estate",
    category: "Location Guide",
    date: "2026-07-01",
    readMins: 6,
    excerpt:
      "Central location, mature social infrastructure and scarce new-build supply make Nehrunagar one of the most resilient addresses in Ahmedabad. Here's what buyers should weigh.",
    body: [
      { type: "p", text: "Nehrunagar sits at the heart of west-central Ahmedabad — a mature, high-demand micro-market that has held its value through every cycle. For buyers comparing neighbourhoods, the question is rarely whether Nehrunagar is desirable, but whether new luxury inventory is even available here. It rarely is, which is a large part of the investment case." },
      { type: "h2", text: "Why location still decides value" },
      { type: "p", text: "In a spread-out city, minutes matter. Nehrunagar is within a short drive of the CG Road and Ashram Road commercial corridors, Paldi, Ellisbridge and the Sabarmati Riverfront, and it is genuinely close to the institutions that anchor demand — IIM Ahmedabad, CEPT University, Ahmedabad University and the National Institute of Design. That proximity supports both end-user demand and rental depth." },
      { type: "h2", text: "Mature social infrastructure" },
      { type: "p", text: "Unlike newer peripheral corridors, Nehrunagar is already surrounded by the amenities families actually use day to day:" },
      { type: "ul", items: ["Leading hospitals such as Shalby, Sterling and CIMS within minutes", "Established schools and universities in the immediate catchment", "The city's most recognised retail, dining and hospitality on CG Road and S.G. Highway", "Fast connections to the airport, railway station and the wider ring-road network"] },
      { type: "h2", text: "The scarcity that drives premiums" },
      { type: "p", text: "New large developments in central Ahmedabad can be difficult to compare with older homes. Check the approved plan, usable area and full price for each shortlisted unit. No location guarantees appreciation." },
      { type: "h2", text: "Who Nehrunagar suits" },
      { type: "p", text: "Households upgrading within west Ahmedabad may value a central address, but the choice still depends on everyday travel, usable layout, maintenance and total cost." },
      { type: "h2", text: "Where Venus Universe fits" },
      { type: "p", text: "The Universe by Venus is a 10-block development in Nehrunagar with brochure-confirmed 4 BHK plans, architecture by Hafeez Contractor, principal landscape design by SWA Group and interiors by HBA. Larger formats must be confirmed against current official availability." },
    ],
    faq: [
      { q: "Is Nehrunagar a good area to invest in Ahmedabad?", a: "Yes — Nehrunagar is one of central Ahmedabad's most established premium micro-markets, close to CG Road, Ashram Road and IIM-A, with very limited new luxury supply, which supports long-term value." },
      { q: "What new luxury projects are launching in Nehrunagar?", a: "The Universe by Venus is a live 10-block gated community with brochure-confirmed premium 4 BHK plans." },
    ],
  },

  "4-bhk-jodi-duplex-penthouse-ahmedabad": {
    slug: "4-bhk-jodi-duplex-penthouse-ahmedabad",
    title: "4 BHK, Jodi, Duplex or Penthouse: Which to Choose?",
    h1: "4 BHK, Jodi, Duplex or Penthouse: Choosing Your Home",
    description:
      "Understand the difference between 4 BHK, jodi, duplex and penthouse residences in Ahmedabad — carpet areas, layouts and who each suits.",
    keywords:
      "4 BHK vs 5 BHK Ahmedabad, jodi apartment meaning, duplex vs penthouse, large apartments Ahmedabad, luxury home configuration",
    category: "Buyer Guide",
    date: "2026-07-05",
    readMins: 7,
    excerpt:
      "Large-format luxury homes come in several forms. Here's how 4 BHK, jodi, duplex and penthouse layouts differ — and how to match one to how you actually live.",
    body: [
      { type: "p", text: "Once you move into the large-format luxury segment, \"4 BHK\" is only the starting point. Jodi, duplex and penthouse configurations open up more space and more distinctive living — but they suit different households. Here is a plain-language guide, with the carpet ranges you can expect at a project like Venus Universe." },
      { type: "h2", text: "The 4 BHK" },
      { type: "p", text: "The core of most premium projects. At Venus Universe, 4 BHK residences span roughly 1,546 to 2,083 sq ft of RERA carpet area across the towers, with the larger layouts adding a servant room, utility, powder room and wide balconies. A 4 BHK suits families who want four genuine bedrooms plus space to work and host, without stepping into duplex territory." },
      { type: "h2", text: "The jodi apartment" },
      { type: "p", text: "A \"jodi\" is two adjacent apartments combined into one larger home on a single level. It is the answer for multi-generational families or buyers who want the footprint of a bungalow with the security and convenience of an apartment. Because it is planned as a single residence, circulation and privacy are far better than simply owning two flats side by side." },
      { type: "h2", text: "The duplex" },
      { type: "p", text: "A duplex spans two connected floors, typically with living, dining and kitchen below and private bedrooms above. The vertical separation gives clear zoning between social and private life, and the internal staircase becomes an architectural feature. Duplexes suit buyers who love the feel of a villa but want it in the sky." },
      { type: "h2", text: "The penthouse" },
      { type: "p", text: "Penthouses are generally top-floor residences and may include additional privacy or outdoor space. At The Universe by Venus, any penthouse or duplex availability must be confirmed against the current approved inventory; the supplied brochure primarily documents 4 BHK plans." },
      { type: "h2", text: "How to choose" },
      { type: "ul", items: ["Count real bedrooms you'll use, then add one for a study or guest room", "Decide if you want everything on one level (4 BHK / jodi) or zoned across floors (duplex / penthouse)", "Factor in staff and utility needs — larger units add servant rooms and multiple washes", "Always read the RERA carpet area, not the marketing \"super built-up\" figure"] },
      { type: "h2", text: "See the layouts in person" },
      { type: "p", text: "Floor plans only tell part of the story. Venus Universe's sales gallery in Nehrunagar lets you walk the layouts and compare configurations side by side. Request the current price list and availability directly from the sales team." },
    ],
    faq: [
      { q: "What is a jodi apartment?", a: "A jodi apartment is two adjacent flats combined into a single larger home on one level, giving a bungalow-sized footprint with apartment security and convenience." },
      { q: "What is the difference between a duplex and a penthouse?", a: "A duplex is a home spread across two connected floors; a penthouse is a top-floor luxury residence, usually the largest and most private, often with large private decks." },
      { q: "What carpet sizes does The Universe by Venus offer?", a: "The supplied brochure lists 4 BHK RERA carpet areas from approximately 1,546 to 2,459 sq ft, depending on block and plan." },
    ],
  },

  "nri-guide-buying-luxury-property-ahmedabad": {
    slug: "nri-guide-buying-luxury-property-ahmedabad",
    title: "NRI Guide to Buying Luxury Property in Ahmedabad",
    h1: "An NRI's Guide to Buying Luxury Property in Ahmedabad",
    description:
      "A practical guide for NRIs buying luxury property in Ahmedabad — eligibility, documents, payments, RERA protection and remote booking.",
    keywords:
      "NRI buying property Ahmedabad, NRI property investment India, NRI home loan Ahmedabad, FEMA property rules NRI, buy luxury apartment Ahmedabad NRI",
    category: "NRI Guide",
    date: "2026-07-10",
    updated: "2026-12-23",
    readMins: 8,
    excerpt:
      "Buying from abroad is more straightforward than most NRIs expect. Here's a practical walk-through of eligibility, paperwork, payments and the protections RERA gives you.",
    body: [
      { type: "p", text: "For non-resident Indians, a home in Ahmedabad is both an emotional anchor and a hard asset in a fast-growing city. The process of buying from abroad is well-established — here is what to know before you begin. (This is general guidance, not legal or tax advice; confirm specifics with your advisor.)" },
      { type: "h2", text: "Can NRIs buy property in India?" },
      { type: "p", text: "Yes. Under FEMA rules, NRIs and OCIs can freely purchase residential and commercial property in India. The main restriction is on agricultural land, plantations and farmhouses, which generally cannot be bought. A luxury apartment or penthouse is entirely within the rules." },
      { type: "h2", text: "The documents you'll need" },
      { type: "ul", items: ["Valid passport and, for OCIs, the OCI card", "PAN card (required for the transaction and for tax)", "Overseas and Indian address proof", "A Power of Attorney if you cannot be present for registration"] },
      { type: "h2", text: "How payments work" },
      { type: "p", text: "Purchases must be routed through banking channels using an NRE, NRO or FCNR account — never foreign currency in cash. Many NRIs fund the purchase from an NRE account for easier repatriation later. Indian banks also offer home loans to NRIs, typically with repayment from NRE/NRO income." },
      { type: "h2", text: `${NRI_PAYMENT_PLAN.name} for NRIs` },
      { type: "p", text: `${NRI_PAYMENT_PLAN.summary} ${NRI_PAYMENT_PLAN.terms}` },
      { type: "h2", text: "Why RERA matters for you" },
      { type: "p", text: "The Real Estate (Regulation and Development) Act is a significant protection for remote buyers. A RERA-registered project must disclose approvals, timelines and carpet areas, and hold buyer funds accountable. Always confirm the project's RERA registration before booking — Venus Universe is registered under RERA No. MAA17082/080726/311232." },
      { type: "h2", text: "Buying remotely" },
      { type: "p", text: "You do not need to fly in to begin. A serious developer will support the full journey from abroad — video walkthroughs of the sales gallery and show homes, digital documentation, a relationship manager in your time zone, and registration via Power of Attorney. Request current pricing and availability while you complete your diligence." },
      { type: "h2", text: "Repatriation, briefly" },
      { type: "p", text: "Sale proceeds are generally repatriable within FEMA limits, subject to the funds having come through proper channels and applicable taxes being paid. Because the details depend on your residency and how you funded the purchase, plan this with a chartered accountant early." },
      { type: "h2", text: "A central Ahmedabad option" },
      { type: "p", text: "The Universe by Venus in Nehru Nagar may be worth a remote shortlist because the developer lists its design team and project details. Confirm video-viewing and documentation arrangements with the sales team." },
    ],
    faq: [
      { q: "Can NRIs buy an apartment in Ahmedabad?", a: "Yes. NRIs and OCIs can freely buy residential property such as apartments and penthouses in India under FEMA; only agricultural land, plantations and farmhouses are restricted." },
      { q: "How do NRIs pay for property in India?", a: "Payments must go through banking channels using an NRE, NRO or FCNR account. NRE funding makes later repatriation of sale proceeds simpler." },
      { q: "Can an NRI explore Venus Universe from abroad?", a: "Yes. Venus Universe supports remote enquiries with video walkthroughs and digital documentation; registration can be completed via Power of Attorney." },
      NRI_PAYMENT_PLAN_FAQ,
    ],
  },

  "stamp-duty-tds-nri-tax-guide-ahmedabad-property": {
    slug: "stamp-duty-tds-nri-tax-guide-ahmedabad-property",
    title: "Ahmedabad Property Tax and Document Checklist",
    h1: "Ahmedabad property purchase: tax and document checklist",
    description: "Understand which tax, registration and property documents to verify for an Ahmedabad purchase, with links to the official government portals.",
    keywords: "Ahmedabad property tax checklist, Gujarat stamp duty verification, property TDS India, Ahmedabad registration documents",
    category: "Tax & Legal",
    date: "2026-07-22",
    updated: "2026-09-22",
    readMins: 5,
    excerpt: "A practical checklist for checking stamp duty, tax treatment and the paperwork for a property purchase without relying on stale rate tables.",
    sources: [
      { label: "Income Tax Department", url: "https://www.incometax.gov.in/iec/foportal/" },
      { label: "CBIC GST rates", url: "https://cbic-gst.gov.in/gst-goods-services-rates.html" },
      { label: "Gujarat Revenue Department", url: "https://revenuedepartment.gujarat.gov.in/" },
    ],
    body: [
      { type: "p", text: "The total cost of an Ahmedabad property purchase depends on the agreement, buyer and seller status, project stage and applicable state and central rules. Ask your conveyancing lawyer and tax adviser to calculate current charges for your specific transaction before signing or paying a booking amount." },
      { type: "h2", text: "Get a written cost sheet" },
      { type: "p", text: "Request a unit-specific cost sheet showing the agreement value, stamp duty basis, registration, any applicable GST, parking, club, corpus and maintenance amounts. Check which figures are estimates and when each amount is payable. The final calculation should use the rules in force on your registration date." },
      { type: "h2", text: "Check the transaction's tax treatment" },
      { type: "p", text: "Tax treatment can differ between an under-construction sale and a completed property, and between a resident and non-resident seller. If tax must be withheld from a payment, the applicable provision, rate and filing process need transaction-specific advice. Verify current instructions on the Income Tax Department and CBIC portals rather than copying a fixed percentage from an older article." },
      { type: "h2", text: "Review the documents behind the numbers" },
      { type: "ul", items: ["The signed agreement and the exact unit's approved plan and area statement", "Seller or developer authority to sell, title documents and encumbrance checks", "Project registration and current disclosures where RERA applies", "Applicable completion or occupancy documents for a ready building", "A written statement of taxes, statutory charges, maintenance and payment deadlines"] },
      { type: "p", text: "For an NRI transaction, also confirm the permitted payment route, source-of-funds documents and any remittance requirements with the bank and a qualified adviser. Keep the final tax computation and payment receipts with the registered agreement." },
    ],
    faq: [
      { q: "How do I find current stamp duty for a Gujarat purchase?", a: "Ask the registering professional for a transaction-specific calculation and verify the current Gujarat government schedule before signing." },
      { q: "Is the same TDS rule used for every seller?", a: "No. The seller's tax residency and the transaction facts affect the applicable rule. Obtain current advice before making payment." },
      { q: "What should an under-construction buyer check?", a: "Request the complete cost sheet, tax treatment, approved plan, RERA disclosures and construction-linked payment schedule for the exact unit." },
    ],
  },

  "4bhk-price-carpet-area-nehrunagar-ahmedabad": {
    slug: "4bhk-price-carpet-area-nehrunagar-ahmedabad",
    title: "4 BHK Carpet Area and Price Checklist: Nehrunagar",
    h1: "Comparing 4 BHK carpet area and total price in Nehrunagar",
    description: "How to compare 4 BHK layouts in Nehrunagar using RERA carpet area, unit-specific price sheets and a complete cost checklist.",
    keywords: "4 BHK price Nehrunagar, 4 BHK carpet area Ahmedabad, RERA carpet area Nehrunagar, Nehrunagar apartment cost",
    category: "Buyer Guide",
    date: "2026-08-18",
    updated: "2026-09-22",
    readMins: 5,
    excerpt: "Compare approved usable area, layout and the full unit cost without relying on unsourced market price bands.",
    body: [
      { type: "p", text: "A headline apartment price is only useful when paired with the exact unit's layout and complete cost sheet. Two 4 BHK homes can have different usable space, balconies, views, parking and payment schedules. Start with documents for the units actually available." },
      { type: "h2", text: "Compare the area statement" },
      { type: "p", text: "Request the approved unit plan and RERA carpet-area statement. Check whether balcony, wash, utility and staff areas are shown separately. Work through actual room dimensions and circulation; a larger marketed area does not automatically mean a more useful plan." },
      { type: "h2", text: "Build the full price comparison" },
      { type: "ul", items: ["Unit price and any floor or view premium", "Parking, club and corpus charges", "Stamp duty, registration and any applicable GST calculated for the transaction", "Maintenance deposit and recurring charges", "Payment milestones, cancellation terms and handover schedule"] },
      { type: "p", text: "Ask for a dated written quotation. Ahmedabad prices change with the specific inventory and cannot be stated reliably as a single neighbourhood band. For The Universe by Venus, request the current block-wise inventory and approved area statement directly." },
      { type: "h2", text: "Visit with a comparison sheet" },
      { type: "p", text: "Record the exact block, floor, orientation, usable dimensions, parking and likely daily route for each option. Confirm whether an advertised view is shown in the approved site plan. This makes the decision about the home you will occupy rather than a promotional rate per square foot." },
    ],
    faq: [
      { q: "What is the price of a 4 BHK in Nehrunagar?", a: "There is no single reliable project price. Ask for a current dated quote for the exact unit and its complete charges." },
      { q: "Which area should I compare?", a: "Start with the unit-specific RERA carpet-area statement and review balcony, utility and other areas separately." },
      { q: "What costs sit beyond the unit price?", a: "Ask for parking, club, corpus, taxes, registration, maintenance and other charges in a written cost sheet." },
    ],
  },

  "4bhk-vs-5bhk-nehrunagar-ahmedabad": {
    slug: "4bhk-vs-5bhk-nehrunagar-ahmedabad",
    title: "4 BHK vs 5 BHK in Nehrunagar: Which Should You Buy?",
    h1: "4 BHK vs 5 BHK in Nehrunagar, Ahmedabad — How to Choose",
    description:
      "Compare a premium 4 BHK against a combined-unit 5 BHK in Nehrunagar — space, cost, resale depth and who each configuration actually suits.",
    keywords:
      "4 BHK vs 5 BHK Ahmedabad, 5 BHK Nehrunagar, jodi flat Ahmedabad, combined unit 5 BHK Nehrunagar, luxury apartment configuration Ahmedabad",
    category: "Buyer Guide",
    date: "2026-08-19",
    readMins: 6,
    excerpt:
      "In central Ahmedabad a 5 BHK is usually two 4 BHK homes merged. Here is how the two options compare on cost, layout, resale and family fit.",
    body: [
      { type: "p", text: "Central Ahmedabad has almost no standing five-bedroom new-build inventory. So the real choice in Nehrunagar is not between two listings — it is between a well-planned premium 4 BHK and a combined-unit or jodi 5 BHK created from two adjacent homes on approved plans." },
      { type: "h2", text: "Space and layout" },
      { type: "p", text: "A premium 4 BHK in this market runs roughly 1,546 to 2,459 sq ft of RERA carpet area — enough for a family of four to five with a study or guest room. A combined 5 BHK starts from about 3,100 sq ft aggregate carpet area and unlocks something a single unit cannot: genuinely separate zones. A private parents' wing, a formal living and dining spine, a family lounge, and utility or staff space that stays out of the main house." },
      { type: "h2", text: "Cost, honestly" },
      { type: "p", text: "A combined home may involve two separate units and costs. Ask for the exact pairing, approved merged plan, area statement and written total price. Any structural changes and approvals must be confirmed before booking." },
      { type: "h2", text: "Resale and liquidity" },
      { type: "p", text: "The 4 BHK is the deepest end-user segment in central Ahmedabad, which means a wider buyer pool at resale. Combined 5 BHK homes are rarer and can command a strong premium, but the buyer pool is narrower and sale timelines are typically longer. If liquidity matters more than absolute space, that trade-off should decide it." },
      { type: "h2", text: "Who each one suits" },
      { type: "ul", items: ["Premium 4 BHK: nuclear families, first-time luxury upgraders, NRIs wanting a low-maintenance central base with easy exit", "Combined 5 BHK: multi-generational households, families with live-in help, buyers who entertain formally and want a long-hold trophy home", "Either: buyers who prioritise the Nehrunagar address itself over raw square footage on the periphery"] },
      { type: "h2", text: "Practical steps before you commit" },
      { type: "p", text: "Walk both options on plan. Ask for the specific pairing available in your preferred block, the aggregate RERA carpet-area statement, the structural clearance for merging, and the full charge sheet for both configurations. Availability of jodi and duplex layouts changes with inventory, so confirm it in writing before proceeding." },
      { type: "h2", text: "At The Universe by Venus" },
      { type: "p", text: "Brochure-documented 4 BHK plans run across Blocks A–J in Nehrunagar. Five-bedroom outcomes may be offered as jodi, duplex or combined-unit configurations on approved plans, subject to current official availability and written confirmation." },
    ],
    faq: [
      { q: "Is a 5 BHK available in Nehrunagar, Ahmedabad?", a: "Standalone five-bedroom new-build stock is effectively unavailable in Nehrunagar. At The Universe by Venus, 5 BHK outcomes are created as jodi, duplex or combined-unit configurations on approved 4 BHK plans, subject to current inventory." },
      { q: "How much more does a 5 BHK cost than a 4 BHK?", a: "There is no reliable fixed price ratio. Request current unit-specific quotes and all charges for both options." },
      { q: "Which resells more easily in Ahmedabad, a 4 BHK or a 5 BHK?", a: "Resale depends on the exact home, price and demand at the time. Ask a local adviser for recent comparable transactions rather than assuming a resale premium." },
      { q: "Can two apartments be merged after possession?", a: "Merging should be planned at design stage where officially permitted, so that the approved plan, structural clearance and agreement all reflect the combined unit before booking." },
    ],
  },
  "venus-projects-ahmedabad-comparison": {
    slug: "venus-projects-ahmedabad-comparison",
    title: "Luxury Flats in Ahmedabad: 5 Venus Projects Compared",
    h1: "Luxury Flats & Under Construction Projects in Ahmedabad — Venus Projects Compared",
    description:
      "Compare 5 Venus projects in Ahmedabad: The Universe, The Planet, Deshna, Pashmina and Stratum. Locations, home types, status and possession side by side.",
    keywords:
      "luxury flats in ahmedabad, under construction projects in ahmedabad, Venus projects Ahmedabad, luxury apartments ahmedabad, ready to move flats ahmedabad, The Universe by Venus, Venus Pashmina Bodakdev, Venus Deshna Naranpura, The Planet Venus Shela, Stratum Venus Grounds",
    category: "Buyer Guide",
    date: "2026-09-08",
    readMins: 7,
    excerpt:
      "Five Venus addresses, five very different buyers. Here is how location, configuration, possession timeline and budget separate them.",
    body: [
      { type: "p", text: "Venus markets several projects across Ahmedabad at any given time, and buyers often shortlist two or three before realising they serve completely different needs. The differences that actually matter are location, configuration, possession timeline and whether the asset is residential or commercial." },
      { type: "h2", text: "The Universe by Venus, Nehru Nagar" },
      { type: "p", text: "The flagship: a newly launched ten-block ultra-luxury residential community with grade-level high-street retail in central Nehru Nagar. Brochure-documented 4 BHK RERA carpet areas run from approximately 1,546 to 2,459 sq ft, with architecture by Hafeez Contractor, landscape by SWA Group and interiors by Hirsch Bedner Associates. It suits buyers comparing a newly launched central address with a broad amenity plan. Request current pricing and approved plans." },
      { type: "h2", text: "The Planet by Venus, Shela" },
      { type: "p", text: "An ongoing 3 Bed development with shops off S.P. Ring Road on Club O7 Road. The developer lists a central landscaped garden and family amenities. Compare its current construction schedule and a complete cost sheet with any completed project on your shortlist." },
      { type: "h2", text: "Venus Deshna, Naranpura" },
      { type: "p", text: "3 BHK premium residences under construction in Naranpura — a mature, end-user driven west Ahmedabad neighbourhood with metro access, established schools and everyday retail. Demand here comes largely from families who already live in the area and want a new building without leaving it." },
      { type: "h2", text: "Venus Pashmina, Bodakdev" },
      { type: "p", text: "Ready-to-move ultra-luxury 4 and 5 BHK residences behind Rajpath Club in Bodakdev. Ready inventory removes construction risk and lets you inspect the actual home, and lets you inspect the actual home. Compare a current written quote and total costs with other options." },
      { type: "h2", text: "Stratum @ Venus Grounds, Nehru Nagar" },
      { type: "p", text: "Ready commercial offices and retail in Nehru Nagar. It is the portfolio's answer for professional firms, clinics, studios and brand retail that need a central Ahmedabad catchment, and for investors seeking a rent-yielding asset alongside a residence." },
      { type: "h2", text: "How to decide" },
      { type: "ul", items: ["Want a newly launched central luxury project: The Universe by Venus, Nehru Nagar", "Need to inspect a ready residence: Venus Pashmina, Bodakdev", "Shortlisting an ongoing 3 Bed project: The Planet by Venus, Club O7 Road", "Want a new 3 Bed project in Naranpura: Venus Deshna", "Looking for ready commercial or retail space: Stratum @ Venus Grounds, Nehru Nagar"] },
      { type: "h2", text: "Diligence that applies to all of them" },
      { type: "p", text: "Compare RERA carpet area rather than saleable area, ask for the approved plan and price sheet for the exact unit offered, and confirm the payment schedule, possession timeline and all statutory charges in writing. For commercial space, also verify carpet-to-chargeable ratio, power load, parking and permitted usage." },
    ],
    faq: [
      { q: "Which Venus project in Ahmedabad is ready to move?", a: "Venus Pashmina in Bodakdev offers ready-to-move ultra-luxury 4 and 5 BHK residences, and Stratum @ Venus Grounds in Nehru Nagar is ready commercial space." },
      { q: "Which Venus project is newly launched?", a: "The Universe by Venus in Nehru Nagar is newly launched. The Planet and Deshna are listed as ongoing." },
      { q: "Does Venus have a commercial project in Ahmedabad?", a: "Yes. Stratum @ Venus Grounds in Nehru Nagar offers commercial offices and retail units, ready to move." },
      { q: "Which Venus project offers 3 BHK homes?", a: "The Planet by Venus in Shela and Venus Deshna in Naranpura are planned as 3 BHK premium residences." },
    ],
  },
  ...RESEARCHED_INSIGHTS,
};

export const INSIGHT_SLUGS = Object.keys(INSIGHTS);

export function insightUrl(slug: string): string {
  return `${BASE}/insights/${slug}`;
}

const TITLE_SUFFIX = " | Venus Universe";
const MAX_TITLE_LENGTH = 60;

// Google truncates titles past ~60 characters, so the brand suffix is only
// appended when the full title still fits.
function insightTitle(title: string): string {
  return title.length + TITLE_SUFFIX.length <= MAX_TITLE_LENGTH ? `${title}${TITLE_SUFFIX}` : title;
}

export function buildInsightHead(slug: string) {
  const p = INSIGHTS[slug];
  if (!p) {
    return {
      meta: [
        { title: "Article not found — Venus Universe" },
        { name: "robots", content: "noindex, follow" },
      ],
      links: [],
      scripts: [],
    };
  }
  const url = insightUrl(slug);

  const articleImage = new URL(p.heroImage ?? OG_IMAGE, BASE).href;
  const meta: Array<Record<string, string>> = [
    { title: insightTitle(p.title) },
    { name: "description", content: p.description },
    { name: "keywords", content: p.keywords },
    { name: "author", content: "Venus Universe" },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
    { property: "og:title", content: p.title },
    { property: "og:description", content: p.description },
    { property: "og:url", content: url },
    { property: "og:type", content: "article" },
    { property: "og:site_name", content: "Venus Universe Nehrunagar" },
    { property: "og:image", content: articleImage },
    { property: "article:published_time", content: p.date },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: p.title },
    { name: "twitter:description", content: p.description },
    { name: "twitter:image", content: articleImage },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.h1,
    description: p.description,
    image: articleImage,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    inLanguage: "en-IN",
    author: { "@type": "Organization", name: "Venus Universe", url: BASE },
    publisher: {
      "@type": "Organization",
      name: "Venus Universe",
      logo: { "@type": "ImageObject", url: OG_IMAGE },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Insights", item: `${BASE}/insights` },
      { "@type": "ListItem", position: 3, name: p.title, item: url },
    ],
  };

  const scripts: Array<Record<string, string>> = [
    { type: "application/ld+json", children: JSON.stringify(articleSchema) },
    { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
  ];

  if (p.faq && p.faq.length) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: p.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    });
  }

  return { meta, links: [{ rel: "canonical", href: url }], scripts };
}
