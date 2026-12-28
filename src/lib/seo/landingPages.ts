/**
 * Programmatic SEO landing pages.
 * Each slug renders the shared LandingPage UI with unique title, meta,
 * H1, keyword-rich intro copy, and JSON-LD. Google indexes them as
 * separate ranking pages targeting different intents.
 */

import { PRIMARY_SOCIAL_IMAGE } from "@/lib/seo/socialImages";
import { NRI_PAYMENT_PLAN, NRI_PAYMENT_PLAN_FAQ } from "@/lib/seo/venusProjects";

export interface LandingConfig {
  slug: string;
  title: string; // <= 60 chars
  description: string; // <= 160 chars
  h1: string;
  eyebrow: string;
  intro: string; // Visible SEO copy above the fold on the landing page
  keywords: string;
  faq: Array<{ q: string; a: string }>;
  breadcrumbLabel: string;
  /** Shows the NRI-only 20:80 plan card in the NRI section. */
  nriPaymentPlan?: boolean;
  /** Answer-first sections shown under the intro, one buyer question each. */
  sections?: Array<{ heading: string; paras: string[] }>;
  /** Closing paragraph that points to the enquiry options on the page. */
  nextStep?: string;
}

const BASE = "https://venusuniverse.in";

export const LANDING_PAGES: Record<string, LandingConfig> = {
  "venus-universe-ahmedabad": {
    slug: "venus-universe-ahmedabad",
    title: "The Universe by Venus | Premium 4 BHK Ahmedabad",
    description:
      "The Universe by Venus is a 10-block premium 4 BHK development in Nehrunagar, with brochure-backed RERA carpet areas and global design expertise.",
    h1: "The Universe by Venus — Premium 4 BHK Residences in Ahmedabad",
    eyebrow: "The Universe by Venus · Ahmedabad",
    intro:
      "The Universe by Venus is a landmark 10-block development in Nehrunagar offering premium 4 BHK residences with RERA carpet areas from approximately 1,546 to 2,459 sq ft. Architecture is by Hafeez Contractor, principal landscape design by SWA Group and interiors by Hirsch Bedner Associates.",
    keywords:
      "The Universe by Venus, Venus Universe Ahmedabad, luxury apartments Ahmedabad, 4 BHK Ahmedabad, premium 4 BHK Nehrunagar",
    breadcrumbLabel: "The Universe by Venus",
    faq: [
      {
        q: "Where is The Universe by Venus located?",
        a: "The Universe by Venus is in Nehrunagar, central Ahmedabad, with access to CG Road, Ashram Road, Paldi and IIM-A.",
      },
      {
        q: "Which residence types are brochure-confirmed?",
        a: "The approved brochure presents premium 4 BHK residences across Blocks A–J. Larger formats are subject to official availability.",
      },
      {
        q: "Is Venus Universe Ahmedabad live?",
        a: "Yes. The project is live and under construction; request current pricing, availability and floor plans from the sales team.",
      },
    ],
  },
  "penthouse-ahmedabad": {
    slug: "penthouse-ahmedabad",
    title: "Jodi, Duplex & Penthouse Ahmedabad | Availability",
    description:
      "Ask about officially available penthouse, duplex or larger-format options at The Universe by Venus in Nehrunagar, Ahmedabad.",
    h1: "Jodi, Duplex and Penthouse Options in Ahmedabad",
    eyebrow: "Larger Formats · Subject to Availability",
    intro:
      "Explore whether jodi, duplex, penthouse or other larger-format configurations are officially available at The Universe by Venus. Availability, approved plans and pricing must be confirmed with the sales team before booking.",
    keywords:
      "penthouse Ahmedabad, duplex Ahmedabad, jodi apartment Ahmedabad, larger format residences Ahmedabad, luxury penthouse Nehrunagar",
    breadcrumbLabel: "Penthouse Ahmedabad",
    faq: [
      {
        q: "Are penthouses available at The Universe by Venus?",
        a: "Penthouse, duplex and larger-format availability must be confirmed against the current official inventory and approved plans.",
      },
      {
        q: "Are jodi apartments or duplexes available?",
        a: "Jodi, duplex and other larger-format options are not presented as standard inventory and must be confirmed against current official availability and approved plans.",
      },
      {
        q: "What should buyers verify before booking a larger-format home?",
        a: "Request the exact approved plan, RERA carpet-area statement, inventory confirmation, price sheet and agreement documents for the specific unit.",
      },
    ],
  },
  "property-in-nehrunagar-ahmedabad": {
    slug: "property-in-nehrunagar-ahmedabad",
    title: "New Property in Nehrunagar, Ahmedabad | 4 BHK",
    description:
      "Buying in Nehrunagar? See The Universe by Venus: 4 BHK homes with RERA carpet areas of 1,546–2,459 sq ft, 10 blocks, near CG Road and IIM-A.",
    h1: "New Property in Nehrunagar, Ahmedabad — Venus Universe",
    eyebrow: "Nehrunagar · Ahmedabad",
    intro:
      "Looking for property in Nehrunagar, Ahmedabad? The Universe by Venus is a 10-block luxury development offering premium 4 BHK residences in a central address near CG Road, Ashram Road, Paldi and IIM-A.",
    keywords:
      "property in Nehrunagar Ahmedabad, new property Nehrunagar, flats in Nehrunagar Ahmedabad, real estate Nehrunagar, Venus Universe Nehrunagar",
    breadcrumbLabel: "Property in Nehrunagar",
    faq: [
      {
        q: "What new property is launching in Nehrunagar Ahmedabad?",
        a: "The Universe by Venus is a premium residential development with brochure-confirmed 4 BHK plans across Blocks A–J.",
      },
      {
        q: "Is Nehrunagar a good area to buy property in Ahmedabad?",
        a: "Nehrunagar is one of central Ahmedabad's most premium addresses, close to CG Road, Ashram Road, Paldi and IIM-A.",
      },
      {
        q: "How to enquire about property in Nehrunagar?",
        a: "Use the website enquiry form or contact the sales team directly for current pricing, floor plans and availability.",
      },
    ],
  },
  "nri-investment-ahmedabad": {
    slug: "nri-investment-ahmedabad",
    title: "NRI Property Investment in Ahmedabad | Venus Universe",
    description:
      "NRI-friendly premium 4 BHK property in Ahmedabad at The Universe by Venus, with a globally credited design and consulting team.",
    h1: "NRI Property Investment in Ahmedabad — Venus Universe Nehrunagar",
    eyebrow: "NRI · Ahmedabad",
    intro:
      "The Universe by Venus offers NRI buyers brochure-documented 4 BHK plans in Nehrunagar, with architecture by Hafeez Contractor, principal landscape design by SWA Group, interiors by Hirsch Bedner Associates and lighting by LET Design, Dubai.",
    keywords:
      "NRI investment Ahmedabad, NRI property Ahmedabad, NRI real estate Ahmedabad, buy property Ahmedabad NRI, luxury apartments for NRI Ahmedabad",
    breadcrumbLabel: "NRI Investment",
    nriPaymentPlan: true,
    faq: [
      {
        q: "Why should NRIs invest in Ahmedabad property?",
        a: "Ahmedabad offers strong capital appreciation, a booming corporate corridor and premium central addresses like Nehrunagar rarely available for new construction.",
      },
      {
        q: "Does Venus Universe support NRI buyers?",
        a: "Yes. The sales team supports remote enquiries, documentation and live project walkthroughs for NRI investors globally.",
      },
      {
        q: "What is the ticket size for NRI investment at The Universe by Venus?",
        a: "Premium 4 BHK residences span multiple brochure-listed RERA carpet ranges. Ask sales for current inventory and pricing.",
      },
      NRI_PAYMENT_PLAN_FAQ,
    ],
  },
  "venus-universe-nehrunagar": {
    slug: "venus-universe-nehrunagar",
    title: "Venus Universe Nehrunagar | Project Guide & 4 BHK",
    description:
      "The Universe by Venus — premium 4 BHK residences across Blocks A–J in Nehrunagar, Ahmedabad, with architecture by Hafeez Contractor.",
    h1: "Venus Universe Nehrunagar — Ultra Luxury Residences in Ahmedabad",
    eyebrow: "Venus Universe · Nehrunagar",
    intro:
      "The Universe by Venus is a landmark 10-block address with premium 4 BHK residences on 7 acres in central Ahmedabad. Architecture is by Hafeez Contractor, principal landscape design by SWA Group and interiors by Hirsch Bedner Associates.",
    keywords:
      "The Universe by Venus, Venus Universe Nehrunagar, Venus Nehrunagar, Venus luxury apartments Nehrunagar, Venus 4 BHK Nehrunagar",
    breadcrumbLabel: "Venus Universe Nehrunagar",
    faq: [
      {
        q: "What is The Universe by Venus?",
        a: "The Universe by Venus is a 7-acre, 10-block residential development with premium 4 BHK residences in Nehrunagar, Ahmedabad.",
      },
      {
        q: "Who is the architect of The Universe by Venus?",
        a: "Architecture is by Hafeez Contractor, with principal landscape design by SWA Group and interiors by Hirsch Bedner Associates.",
      },
      {
        q: "How to enquire at Venus Universe Nehrunagar?",
        a: "Request the current price list, residence availability and approved floor plans through the website enquiry form.",
      },
    ],
  },
  "luxury-apartments-cg-road-ahmedabad": {
    slug: "luxury-apartments-cg-road-ahmedabad",
    title: "Luxury Apartments near CG Road Ahmedabad | Venus Universe",
    description:
      "Premium 4 BHK residences near CG Road, Ahmedabad at The Universe by Venus, with block-specific brochure plans and Hafeez Contractor architecture.",
    h1: "Luxury Apartments near CG Road, Ahmedabad — Venus Universe",
    eyebrow: "CG Road · Ahmedabad",
    intro:
      "Explore premium 4 BHK residences near CG Road at The Universe by Venus in Nehrunagar. The 10-block development combines a central Ahmedabad address with architecture by Hafeez Contractor and brochure-backed unit plans.",
    keywords:
      "luxury apartments CG Road Ahmedabad, flats near CG Road, 4 BHK near CG Road Ahmedabad, premium apartments CG Road, The Universe by Venus CG Road",
    breadcrumbLabel: "Apartments near CG Road",
    sections: [
      {
        heading: "How far is The Universe by Venus from CG Road?",
        paras: [
          "The Universe by Venus is in Nehrunagar, central Ahmedabad, and CG Road Market is about 10 minutes away by road. Nehrunagar BRTS bus stand is about 2 minutes away and IIM Ahmedabad about 5 minutes. These travel times are indicative, so drive the route at the time of day you would normally travel before you decide.",
        ],
      },
      {
        heading: "What else is within easy reach?",
        paras: [
          "About 10 minutes: Shalby and Sterling hospitals, Ahmedabad University, CEPT University, the National Institute of Design, ITC Narmada, Ahmedabad One Mall and S.G. Highway. About 20 minutes: CIMS Hospital, Hyatt Regency and the railway station. The airport is about 25 minutes away.",
        ],
      },
      {
        heading: "What homes are available near CG Road?",
        paras: [
          "The Universe by Venus is an under-construction community of premium 4 BHK homes in ten blocks across 7 acres, with RERA carpet areas from approximately 1,546 to 2,459 sq ft depending on the block. Blocks C and D include a utility and servant room, and Blocks E and F have two master suites and a family lounge. Prices are shared on request.",
          "The project is RERA registered under MAA17082/080726/311232. Larger jodi, duplex or penthouse formats are subject to official availability, so ask which plans are currently offered.",
        ],
      },
      {
        heading: "What to check before buying near CG Road",
        paras: [
          "Compare RERA carpet area rather than saleable area, and ask for the approved plan of the exact block and floor. Check the route and parking entry at busy times, the construction-linked payment schedule, and the complete cost sheet including parking and statutory charges.",
        ],
      },
    ],
    nextStep:
      "To compare homes near CG Road, send the enquiry form on this page, message the sales team on WhatsApp or call +91 99049 69298 for the block-wise plans and current prices. Site visits to the Nehrunagar sales gallery are arranged by appointment.",
    faq: [
      {
        q: "How close is Venus Universe to CG Road?",
        a: "The Universe by Venus is in Nehrunagar, about 10 minutes by road from CG Road Market. Travel times are indicative, so check the route at the time you would usually travel.",
      },
      {
        q: "Are there new premium flats near CG Road?",
        a: "The Universe by Venus is a live under-construction project offering premium 4 BHK residences in Nehrunagar, near CG Road.",
      },
      {
        q: "What sizes are the 4 BHK homes near CG Road?",
        a: "The brochure lists block-specific RERA carpet areas from approximately 1,546 to 2,459 sq ft across Blocks A–J. Ask for the approved plan of the unit you are offered.",
      },
      {
        q: "Can I visit the project?",
        a: "Yes. Site visits to the Nehrunagar sales gallery are by appointment. Send an enquiry, message on WhatsApp or call +91 99049 69298 to arrange one.",
      },
    ],
  },
  "hafeez-contractor-project-ahmedabad": {
    slug: "hafeez-contractor-project-ahmedabad",
    title: "Hafeez Contractor Project in Ahmedabad | Venus Universe",
    description:
      "The Universe by Venus is a Hafeez Contractor-designed premium 4 BHK project in Ahmedabad, with SWA landscape and HBA interiors.",
    h1: "Hafeez Contractor Designed Luxury Project in Ahmedabad — Venus Universe",
    eyebrow: "Hafeez Contractor · Ahmedabad",
    intro:
      "The Universe by Venus is a Hafeez Contractor-designed residential project in central Ahmedabad. Principal landscape design is by SWA Group, interiors by HBA and lighting by LET Design, Dubai.",
    keywords:
      "Hafeez Contractor project Ahmedabad, Hafeez Contractor Nehrunagar, designer apartments Ahmedabad, architect luxury apartments Ahmedabad, SWA landscape Ahmedabad, HBA interiors Ahmedabad",
    breadcrumbLabel: "Hafeez Contractor Project",
    sections: [
      {
        heading: "Which Hafeez Contractor project is in Ahmedabad?",
        paras: [
          "The Universe by Venus in Nehrunagar, central Ahmedabad, credits its architecture to Hafeez Contractor. It is an under-construction community of premium 4 BHK homes in ten blocks across 7 acres, with RERA carpet areas from approximately 1,546 to 2,459 sq ft. It is RERA registered under MAA17082/080726/311232, and prices are shared on request.",
        ],
      },
      {
        heading: "Who else is on the design team?",
        paras: [
          "Hafeez Contractor leads the architecture. Principal landscape design is by SWA Group, interiors are by Hirsch Bedner Associates (HBA), and LET Design, Dubai designs the façade and landscape lighting. The brochure credits all four consultants.",
        ],
      },
      {
        heading: "Where you can see the design",
        paras: [
          "The master plan spreads ten blocks over 7 acres with 70% open area, centred on a 2.2-acre landscaped podium. Towers are positioned for light, cross-ventilation and views over gardens, water features and a jogging track of under 1 km.",
          "Inside, plans differ by block: Blocks A and B have four homes per typical floor, Blocks C and D add a utility and servant room, and Blocks E and F have two master suites and a family lounge. Ask for the plan of the exact block and floor, because the brochure renderings are illustrative.",
        ],
      },
      {
        heading: "How to judge the design before you buy",
        paras: [
          "Ask for the brochure and plan book, visit the sales gallery in Nehrunagar, and compare the RERA carpet area, light and ventilation of the specific unit rather than the architect's name alone. Check the registration and approved plans on the official Gujarat RERA portal.",
        ],
      },
    ],
    nextStep:
      "To see the Hafeez Contractor plans for yourself, send the enquiry form on this page, message the sales team on WhatsApp or call +91 99049 69298 for the brochure, plan book and current prices. Site visits to the Nehrunagar sales gallery are arranged by appointment.",
    faq: [
      {
        q: "Which Hafeez Contractor project is in Ahmedabad?",
        a: "The Universe by Venus in Nehrunagar is designed by Hafeez Contractor: a 7-acre, ten-block community of premium 4 BHK homes in central Ahmedabad, currently under construction.",
      },
      {
        q: "Who designed the landscape and interiors?",
        a: "Principal landscape design is by SWA Group, interiors by Hirsch Bedner Associates and lighting by LET Design, Dubai.",
      },
      {
        q: "What sizes are the Hafeez Contractor-designed homes?",
        a: "The brochure lists premium 4 BHK homes across Blocks A–J with RERA carpet areas from approximately 1,546 to 2,459 sq ft. Larger formats are subject to official availability.",
      },
      {
        q: "How can I enquire about a Hafeez Contractor apartment in Ahmedabad?",
        a: "Send the enquiry form, message on WhatsApp or call +91 99049 69298 for the current price list, floor plans and availability. Site visits to the Nehrunagar sales gallery are by appointment.",
      },
    ],
  },
  "best-luxury-project-ahmedabad": {
    slug: "best-luxury-project-ahmedabad",
    title: "Best Luxury Project in Ahmedabad | Venus Universe Nehrunagar",
    description:
      "Compare The Universe by Venus: a 7-acre, 10-block premium 4 BHK project in Nehrunagar with Hafeez Contractor architecture and multi-level amenities.",
    h1: "Best Luxury Project in Ahmedabad — Venus Universe Nehrunagar",
    eyebrow: "Best Luxury Project · Ahmedabad",
    intro:
      "When comparing luxury projects in Ahmedabad, assess location, approved plans, RERA carpet area, design team and amenities. The Universe by Venus combines a 7-acre Nehrunagar address, 10 blocks, premium 4 BHK plans and a brochure-credited consultant roster.",
    keywords:
      "best luxury project Ahmedabad, best luxury apartments Ahmedabad, top luxury project Ahmedabad, best real estate project Ahmedabad, best area to buy luxury home Ahmedabad, is Nehrunagar good for living",
    breadcrumbLabel: "Best Luxury Project Ahmedabad",
    faq: [
      {
        q: "Which is the best luxury project in Ahmedabad right now?",
        a: "Venus Universe Nehrunagar is among the top ultra-luxury launches — central location, global design team and a 7-acre landmark plot with 70% open landscape.",
      },
      {
        q: "Is Nehrunagar a good area to live in Ahmedabad?",
        a: "Nehrunagar is one of central Ahmedabad's most premium, low-density residential neighbourhoods — close to CG Road, Ashram Road, IIM-A and top hospitals.",
      },
      {
        q: "How does Venus Universe compare to other projects?",
        a: "Very few Ahmedabad projects offer this combination of location, plot scale, architect pedigree and open space.",
      },
    ],
  },
  "luxury-apartments-shivranjani-ahmedabad": {
    slug: "luxury-apartments-shivranjani-ahmedabad",
    title: "Luxury Apartments near Shivranjani Ahmedabad | Venus",
    description:
      "Explore premium 4 BHK apartments near the Shivranjani corridor at The Universe by Venus in Nehrunagar, central Ahmedabad.",
    h1: "Luxury 4 BHK Apartments near Shivranjani, Ahmedabad",
    eyebrow: "Shivranjani · Central Ahmedabad",
    intro:
      "The Universe by Venus offers premium 4 BHK residences in Nehrunagar, within the wider central Ahmedabad corridor that includes Shivranjani. Buyers can compare brochure-listed RERA carpet areas from approximately 1,546 to 2,459 sq ft across Blocks A–J.",
    keywords:
      "luxury apartments Shivranjani Ahmedabad, 4 BHK near Shivranjani, premium flats Shivranjani, apartments Nehru Nagar Ahmedabad, Venus Universe Shivranjani",
    breadcrumbLabel: "Apartments near Shivranjani",
    faq: [
      {
        q: "Where is The Universe by Venus relative to Shivranjani?",
        a: "The project is located in Nehrunagar within central Ahmedabad and is accessible from the Shivranjani corridor. Buyers should verify their preferred route and travel time during a site visit.",
      },
      {
        q: "What configuration is confirmed near Shivranjani?",
        a: "The approved project brochure confirms premium 4 BHK residences across Blocks A–J.",
      },
      {
        q: "What carpet areas are available?",
        a: "The brochure lists block-specific RERA carpet areas from approximately 1,546 to 2,459 sq ft. Current unit availability should be confirmed with sales.",
      },
    ],
  },
  "rera-registered-project-ahmedabad": {
    slug: "rera-registered-project-ahmedabad",
    title: "RERA Registered Project Ahmedabad: Number & Checks",
    description:
      "Brochure-listed RERA number and 4 BHK carpet areas for The Universe by Venus, Nehrunagar, plus what to verify on the Gujarat RERA portal.",
    h1: "RERA Information for The Universe by Venus, Ahmedabad",
    eyebrow: "Buyer Diligence · Project Documents",
    intro:
      "Buyers researching a RERA-registered project in Ahmedabad should verify the registration record, promoter details, approved plans, carpet area, completion timeline and unit documents through official sources. The supplied project brochure lists registration number MAA17082/080726/311232 for The Universe by Venus.",
    keywords:
      "RERA registered project Ahmedabad, RERA approved 4 BHK Ahmedabad, Venus Universe RERA, RERA carpet area Ahmedabad, Nehrunagar RERA project",
    breadcrumbLabel: "RERA Project Ahmedabad",
    faq: [
      {
        q: "What RERA number is listed for The Universe by Venus?",
        a: "The supplied project brochure lists RERA registration number MAA17082/080726/311232. Buyers should independently confirm the current record on the official Gujarat RERA portal.",
      },
      {
        q: "What should a buyer verify in the RERA record?",
        a: "Review the promoter, registered project details, approved plans, declared timeline, encumbrance information and updates relevant to the selected unit.",
      },
      {
        q: "Does RERA carpet area differ from saleable area?",
        a: "Yes. Buyers should use the applicable RERA carpet-area definition and compare it with separately stated balcony, wash, utility and other areas in the unit documents.",
      },
    ],
  },
  "property-in-ahmedabad-5-to-7-crore": {
    slug: "property-in-ahmedabad-5-to-7-crore",
    title: "Property in Ahmedabad 5 to 7 Crore | Venus Universe",
    description:
      "Explore luxury 4 BHK property options in Ahmedabad priced in the ₹5 to ₹7 Crore budget range at The Universe by Venus in Nehrunagar.",
    h1: "Luxury Property in Ahmedabad — ₹5 Crore to ₹7 Crore Band",
    eyebrow: "₹5Cr – ₹7Cr Budget Band · Nehrunagar",
    intro:
      "Looking for luxury property in Ahmedabad in the ₹5 to ₹7 Crore price range? The Universe by Venus in Nehrunagar offers brochure-backed 4 BHK residences with RERA carpet areas starting from 1,546 sq ft, global architect credentials and 70% open green space.",
    keywords:
      "property in Ahmedabad 5 to 7 crore, 5 crore flat Ahmedabad, luxury property Ahmedabad 5 Cr, 4 BHK 5 crore Ahmedabad",
    breadcrumbLabel: "Property 5 to 7 Crore",
    faq: [
      {
        q: "What property can you buy in Ahmedabad for ₹5 to ₹7 Crore?",
        a: "In the ₹5 to ₹7 Crore price band, buyers can acquire premium 4 BHK luxury residences at landmark central developments like The Universe by Venus in Nehrunagar.",
      },
      {
        q: "What carpet size is available in the ₹5 to ₹7 Crore range?",
        a: "At The Universe by Venus, brochure-listed RERA carpet areas start from approximately 1,546 sq ft with separate balcony and wash areas.",
      },
      {
        q: "Is Nehrunagar a prime location for ₹5–7 Cr homes?",
        a: "Yes — Nehrunagar is central Ahmedabad's established residential hub, minutes from CG Road, Ashram Road, and IIM Ahmedabad.",
      },
    ],
  },
  "property-in-ahmedabad-7-to-10-crore": {
    slug: "property-in-ahmedabad-7-to-10-crore",
    title: "Property in Ahmedabad 7 to 10 Crore | Venus Universe",
    description:
      "Explore premium large-format 4 BHK residences in central Ahmedabad priced between ₹7 to ₹10 Crore at The Universe by Venus.",
    h1: "Luxury Property in Ahmedabad — ₹7 Crore to ₹10 Crore Band",
    eyebrow: "₹7Cr – ₹10Cr Budget Band · Nehrunagar",
    intro:
      "Discover premium luxury residences in the ₹7 to ₹10 Crore ticket size at The Universe by Venus, Nehrunagar. Featuring larger 4 BHK unit plans, servant rooms, private elevator lobbies, and landscape design by SWA California.",
    keywords:
      "property in Ahmedabad 7 to 10 crore, 7 crore flat Ahmedabad, 10 crore property Ahmedabad, luxury 4 BHK 7 to 10 crore",
    breadcrumbLabel: "Property 7 to 10 Crore",
    faq: [
      {
        q: "What configuration is available in the ₹7 to ₹10 Crore band at Venus Universe?",
        a: "The ₹7 to ₹10 Crore budget band features expansive 4 BHK configurations with larger RERA carpet areas, servant quarters, and premium tower positions.",
      },
      {
        q: "Who are the architects behind this project?",
        a: "Architecture is by Hafeez Contractor, landscape design by SWA Group California, and interior design by Hirsch Bedner Associates (HBA).",
      },
      {
        q: "How can I see pricing in the ₹7–10 Cr range?",
        a: "Request the latest block-wise price list and matching residence availability through the website enquiry form.",
      },
    ],
  },
  "property-in-ahmedabad-10-to-15-crore": {
    slug: "property-in-ahmedabad-10-to-15-crore",
    title: "Property in Ahmedabad 10 to 15 Crore | Venus Universe",
    description:
      "Ultra-luxury 4 BHK residences in central Ahmedabad for the ₹10 to ₹15 Crore budget at The Universe by Venus, Nehrunagar. Prices on request.",
    h1: "Ultra Luxury Property in Ahmedabad — ₹10 Crore to ₹15 Crore",
    eyebrow: "₹10Cr – ₹15Cr Budget Band · Nehrunagar",
    intro:
      "For UHNI buyers seeking ultra-luxury residences in central Ahmedabad in the ₹10 to ₹15 Crore range, The Universe by Venus offers premium 4 BHK layouts, with larger jodi or duplex formats subject to official availability and approved plans.",
    keywords:
      "property in Ahmedabad 10 to 15 crore, 10 crore luxury flat Ahmedabad, ultra luxury property Ahmedabad 15 crore, UHNI homes Ahmedabad",
    breadcrumbLabel: "Property 10 to 15 Crore",
    faq: [
      {
        q: "What ultra-luxury residences are offered in the ₹10 to ₹15 Crore range?",
        a: "This band is served by the larger 4 BHK plans at The Universe, with RERA carpet areas up to approximately 2,459 sq ft. Jodi or duplex formats are subject to official inventory confirmation and approved plans.",
      },
      {
        q: "What amenities cater to UHNI buyers?",
        a: "Private elevator access, 2.2-acre central podium, multi-level security, concierge services, sky lounge, and 70% open green space.",
      },
      {
        q: "Can NRIs invest in ₹10+ Cr properties at Venus Universe?",
        a: "Yes — full remote assistance, digital documentation, and Power of Attorney registration support are provided for NRI buyers globally.",
      },
    ],
  },
  "under-construction-projects-ahmedabad": {
    slug: "under-construction-projects-ahmedabad",
    title: "Under Construction Projects in Ahmedabad | Venus Universe",
    description:
      "Under-construction luxury project in central Ahmedabad: The Universe by Venus, Nehrunagar. RERA registered, construction-linked payments, prices on request.",
    h1: "Under Construction Projects in Ahmedabad — What to Check Before You Book",
    eyebrow: "Under Construction · Ahmedabad",
    intro:
      "Buying an under-construction project in Ahmedabad means buying on documents: RERA registration, approved plans, construction-linked payment schedules and the developer's delivery record. The Universe by Venus is a RERA-registered ten-block development in Nehrunagar where each of those can be verified before you commit.",
    keywords:
      "under construction projects in Ahmedabad, under construction flats Ahmedabad, new construction project Ahmedabad, RERA under construction Ahmedabad, upcoming luxury project Ahmedabad",
    breadcrumbLabel: "Under Construction Ahmedabad",
    faq: [
      {
        q: "Why buy an under-construction project instead of ready possession?",
        a: "Under-construction inventory usually offers better pricing, wider choice of block and floor, and construction-linked payments — with delivery risk managed through RERA registration and approved plans.",
      },
      {
        q: "Is GST payable on under-construction flats?",
        a: "Yes. GST of 5% applies to under-construction residential property in India, in addition to stamp duty and registration charges.",
      },
      {
        q: "How do I verify an under-construction project in Ahmedabad?",
        a: "Check the RERA registration number, the approved plan and carpet-area statement for your exact unit, the payment schedule, and the developer's completed project record.",
      },
      {
        q: "What is the payment structure at Venus Universe?",
        a: "The sales team shares the current price list and construction-linked payment schedule for the specific residence offered.",
      },
    ],
  },
  "nri-buy-property-ahmedabad-from-usa": {
    slug: "nri-buy-property-ahmedabad-from-usa",
    title: "Buy Property in Ahmedabad from USA | NRI Guide",
    description:
      "How NRIs in the USA buy property in Ahmedabad — remittance limits, NRE/NRO payments, Power of Attorney registration and remote booking at Venus Universe.",
    h1: "Buy Property in Ahmedabad from the USA — A Practical NRI Guide",
    eyebrow: "NRI · USA",
    intro:
      "Buying from the United States is mostly a documentation exercise. Funds move as an inward remittance into an NRE or NRO account, the agreement is executed digitally, and registration is completed in Ahmedabad through a Power of Attorney. At The Universe by Venus in Nehrunagar, US-based buyers can review approved plans, request current pricing and take a video walkthrough remotely.",
    keywords:
      "buy property in Ahmedabad from USA, NRI property purchase from US, buy flat in India from America, NRI Ahmedabad real estate USA, remote property booking Ahmedabad",
    breadcrumbLabel: "Buy from USA",
    nriPaymentPlan: true,
    faq: [
      {
        q: "How does an NRI in the USA transfer money to buy a flat in Ahmedabad?",
        a: "Funds are remitted through normal banking channels into an NRE or NRO account and paid to the developer in rupees. Confirm your US bank's remittance limits and reporting requirements.",
      },
      {
        q: "Do I need to travel to India to register the property?",
        a: "No. Registration can be completed by a trusted representative holding a registered Power of Attorney, executed and attested as required from the USA.",
      },
      {
        q: "Are there US tax implications?",
        a: "US persons generally report worldwide income and may have FBAR or FATCA disclosure obligations. Speak to a cross-border tax adviser before purchase.",
      },
      {
        q: "How can I see the project from the USA?",
        a: "Request a scheduled video walkthrough, the approved plan set, RERA carpet-area statement and price sheet; international callbacks are arranged around US time zones.",
      },
      NRI_PAYMENT_PLAN_FAQ,
    ],
  },
};

export const LANDING_SLUGS = Object.keys(LANDING_PAGES);

/** Unique long-form body copy per landing page — reduces duplicate content and
 *  gives each programmatic page its own indexable, intent-specific prose. */
export const LANDING_BODIES: Record<string, string[]> = {
  "venus-universe-ahmedabad": [
    "The Universe by Venus brings a globally benchmarked design team to central Ahmedabad. Planned as a 10-block community in Nehrunagar, it combines architecture by Hafeez Contractor, principal landscape design by SWA Group and interiors by HBA.",
    "Homes are arranged around a green amenity podium, with grade-level retail and a resort-scale club at the heart of the scheme. For buyers upgrading within the city or returning from abroad, it is a rare opportunity to own brand-new construction of this calibre in an address that is otherwise entirely built out.",
  ],
  "penthouse-ahmedabad": [
    "Penthouse and duplex formats can provide additional privacy, zoning or outdoor space, but their availability at The Universe by Venus must be confirmed against current approved inventory.",
    "The supplied brochure primarily documents premium 4 BHK plans across Blocks A–J. Request the latest approved plan and price sheet before relying on any larger-format configuration.",
  ],
  "property-in-nehrunagar-ahmedabad": [
    "New property in Nehrunagar is scarce by nature — the neighbourhood is one of central Ahmedabad's most established addresses, and large parcels for a landmark community almost never come free. Venus Universe is the exception: a ten-tower gated development on a prime plot with a green podium and grade-level retail.",
    "For buyers who want to stay central — close to CG Road, Ashram Road, Paldi and IIM-A — rather than move to the periphery, it is a rare chance to buy new. Current pricing and availability are shared by the sales team.",
  ],
  "nri-investment-ahmedabad": [
    "For NRIs, Ahmedabad combines a fast-growing economy with the reassurance of a home city, and Venus Universe is built for exactly this buyer. A central, appreciating Nehrunagar address, a globally recognised design team and RERA registration (No. MAA17082/080726/311232) make diligence from abroad straightforward.",
    "The sales team supports the full journey remotely — video walkthroughs, digital documentation, current price guidance and registration coordination by Power of Attorney.",
    `${NRI_PAYMENT_PLAN.name}: ${NRI_PAYMENT_PLAN.summary} ${NRI_PAYMENT_PLAN.terms}`,
  ],
  "venus-universe-nehrunagar": [
    "The Universe by Venus is a new address in one of Ahmedabad's established micro-markets. Ten blocks are arranged around landscaped amenity areas, with brochure-listed 4 BHK RERA carpet areas from approximately 1,546 to 2,459 sq ft.",
    "Architecture is by Hafeez Contractor, principal landscape design by SWA Group, interiors by Hirsch Bedner Associates and lighting by LET Design, Dubai.",
  ],
  "luxury-apartments-cg-road-ahmedabad": [
    "CG Road is one of central Ahmedabad's established commercial and lifestyle stretches, and the neighbourhoods around it are largely built out. The Universe by Venus, in Nehrunagar, is a new gated community about 10 minutes from CG Road Market.",
    "Homes are planned around a 2.2-acre landscaped podium with 70% open area, and the architecture is by Hafeez Contractor.",
  ],
  "hafeez-contractor-project-ahmedabad": [
    "The Universe by Venus credits Hafeez Contractor for architecture across its 10 blocks. The brochure also credits SWA Group for principal landscape design, Hirsch Bedner Associates for interiors and LET Design, Dubai for lighting.",
    "For buyers who value architecture, the sections below explain where that design shows in the master plan and the homes, and how to check it for the unit you are offered.",
  ],
  "best-luxury-project-ahmedabad": [
    "Comparing the best luxury projects in Ahmedabad usually comes down to a few things: location, plot scale, the design team and open space. Venus Universe leads on each — a rare landmark plot in central Nehrunagar, ten towers around a green podium, and a design roster led by Hafeez Contractor.",
    "Add SWA landscape, HBA interiors, LET lighting and brochure-backed 4 BHK plans, and buyers have a clear set of facts to compare against other Ahmedabad projects.",
  ],
  "luxury-apartments-shivranjani-ahmedabad": [
    "Shivranjani and Nehrunagar form part of an established central Ahmedabad residential and commercial belt. The Universe by Venus gives buyers searching this corridor a brochure-documented 4 BHK option in a 7-acre, 10-block community.",
    "Rather than relying on a generic proximity claim, buyers should review the project location, preferred commuting route and actual travel time during their site visit.",
  ],
  "rera-registered-project-ahmedabad": [
    "RERA-led research is a diligence step, not just a keyword. Prospective buyers should match the project name and registration number with the official authority record, then examine plans, carpet-area disclosures, promoter information and filed updates.",
    "The Universe by Venus brochure lists block-specific 4 BHK RERA carpet areas from approximately 1,546 to 2,459 sq ft. The exact unit documents and current official record should govern every purchase decision.",
  ],
  "property-in-ahmedabad-5-to-7-crore": [
    "In the ₹5 to ₹7 Crore budget segment, luxury buyers in Ahmedabad expect central connectivity, low-density living, and verified space credentials. The Universe by Venus in Nehrunagar meets these demands on a 7-acre plot with 70% open green landscape.",
    "Brochure-documented 4 BHK layouts start from 1,546 sq ft RERA carpet area, with architecture designed by Hafeez Contractor and interiors by HBA Singapore.",
  ],
  "property-in-ahmedabad-7-to-10-crore": [
    "The ₹7 to ₹10 Crore price band represents premium large-format luxury living in Ahmedabad. At The Universe by Venus, residences in this bracket feature expanded carpet areas, dedicated staff quarters, and multi-tier security.",
    "Set in central Nehrunagar, residents enjoy immediate access to CG Road, Ashram Road, and IIM Ahmedabad while coming home to a 2.2-acre central amenity podium.",
  ],
  "property-in-ahmedabad-10-to-15-crore": [
    "For ultra-high-net-worth individuals (UHNIs), business leaders, and top executives, properties in the ₹10 to ₹15 Crore bracket at Venus Universe include the larger 4 BHK plans, with RERA carpet areas up to approximately 2,459 sq ft, and private elevator lobbies. Jodi or duplex formats are subject to official availability and approved plans.",
    "Subject to official availability, jodi, duplex, and penthouse options allow for bespoke living spaces framed by international design partners.",
  ],
  "under-construction-projects-ahmedabad": [
    "Buyers choose under-construction projects in Ahmedabad for two reasons: entry pricing before completion, and the ability to select block, floor and view while inventory is still open. The trade-off is execution risk, which is why the developer's delivery record and the project's RERA registration matter more than the marketing.",
    "The Universe by Venus is a RERA-registered, under-construction landmark in central Nehrunagar from the Venus Group, with construction progress, approved plans and a stage-linked payment schedule available for review. Design is led by Hafeez Contractor, with SWA California landscape and HBA Singapore interiors.",
    "Before committing to any under-construction home, verify the RERA number and completion date, the block-specific carpet area, the payment milestones and what is included in the fit-out specification. The sales team shares all four on request.",
  ],
  "nri-buy-property-ahmedabad-from-usa": [
    "NRIs buying property in Ahmedabad from the USA generally fund the purchase by remitting from a US bank account into an NRE or NRO account, or directly through normal banking channels. Keep the remittance trail clean — bank advices and FIRCs make repatriation on a future sale far simpler.",
    "Because a US-based buyer rarely travels for each stage, the standard route is a registered Power of Attorney executed before an Indian consulate in the US or notarised and apostilled, then adjudicated in Gujarat. That single document lets a nominee sign the agreement, complete registration and take possession on your behalf.",
    "The Venus Universe sales team runs live video walkthroughs across US time zones and shares the approved plan, RERA carpet-area statement, current availability and price sheet digitally. US tax reporting on Indian assets should be reviewed with your own CPA.",
    `${NRI_PAYMENT_PLAN.name}: ${NRI_PAYMENT_PLAN.summary} ${NRI_PAYMENT_PLAN.terms}`,
  ],
};

export function landingUrl(slug: string): string {
  return `${BASE}/${slug}`;
}

const OG_IMAGE = PRIMARY_SOCIAL_IMAGE;

export function buildLandingHead(slug: string) {
  const c = LANDING_PAGES[slug];
  if (!c) return { meta: [], links: [], scripts: [] };
  const url = landingUrl(slug);

  const meta: Array<Record<string, string>> = [
    { title: c.title },
    { name: "description", content: c.description },
    { name: "keywords", content: c.keywords },
    { name: "author", content: "Venus" },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
    // Open Graph
    { property: "og:title", content: c.title },
    { property: "og:description", content: c.description },
    { property: "og:url", content: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "The Universe by Venus" },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:locale", content: "en_IN" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: c.title },
    { name: "twitter:description", content: c.description },
    { name: "twitter:image", content: OG_IMAGE },
  ];

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: c.h1,
    url,
    image: OG_IMAGE,
    description: c.description,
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
      { "@type": "ListItem", position: 1, name: "Home", item: "https://venusuniverse.in" },
      { "@type": "ListItem", position: 2, name: c.breadcrumbLabel, item: url },
    ],
  };

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPageSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
    ],
  };
}
