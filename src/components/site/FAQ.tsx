import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Section } from "./Section";

const faqs = [
  {
    q: "What configurations are available at The Universe by Venus?",
    a: "The approved brochure presents premium 4 BHK residences across Blocks A–J, with RERA carpet areas from approximately 1,546 to 2,459 sq ft. Larger-format, jodi, duplex or penthouse configurations are subject to official availability.",
  },
  {
    q: "Where is The Universe by Venus located?",
    a: "The Universe by Venus is located in Nehrunagar, Ahmedabad, with access to CG Road, Ashram Road, Paldi, IIM Ahmedabad and leading schools, hospitals and retail destinations.",
  },
  {
    q: "Is the project live?",
    a: "Yes. The Universe by Venus is live, and the sales gallery in Nehrunagar welcomes enquiries every day. Contact the team for current availability and a private project walkthrough.",
  },
  {
    q: "Who designed The Universe by Venus?",
    a: "Architecture is by Hafeez Contractor, principal landscape design by SWA Group, interiors by Hirsch Bedner Associates and lighting by LET Design, Dubai.",
  },
  {
    q: "What amenities are available?",
    a: "Residents enjoy a 2.2 acre landscaped podium, grand clubhouse, swimming pool, fully-equipped gymnasium, kids' play area, gardens, multiple sports courts, wellness lounge, guest suite and much more across the 7-acre development.",
  },
  {
    q: "What is the RERA number?",
    a: "Venus Universe is RERA-registered under registration number MAA17082/080726/311232. Full RERA details are shared with prospective buyers on request.",
  },
  {
    q: "What is the starting price?",
    a: "Current pricing is shared on request. Use the website enquiry form or WhatsApp the sales team for the latest block-wise price list and availability.",
  },
];

export function FAQ({
  items,
  title,
  intro,
  ctaLabel = "Book Your Site Visit · Limited Pre-Booking Slots",
}: {
  items?: { q: string; a: string }[];
  title?: ReactNode;
  intro?: string;
  ctaLabel?: string;
} = {}) {
  const list = items && items.length ? items : faqs;
  return (
    <Section
      id="faq"
      eyebrow="Frequently Asked"
      title={title ?? <>The Universe by Venus — Frequently Asked Questions</>}
      intro={
        intro ??
        "Verified project information about the premium 4 BHK residences at The Universe by Venus in Nehrunagar, Ahmedabad."
      }
    >
      <div className="mt-8 max-w-3xl mx-auto">
        {/* Native disclosure elements keep every answer in the server-rendered
            HTML, so crawlers and AI assistants that do not run JavaScript read
            the same answers as the FAQPage schema. */}
        <div className="w-full">
          {list.map((f, i) => (
            <details key={i} className="group border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-medium transition-all hover:underline md:text-lg [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="pb-4 pt-0 text-base leading-relaxed text-muted-foreground">{f.a}</div>
            </details>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-block px-8 py-4 rounded-md text-black font-semibold text-sm shadow-gold hover:brightness-110 transition"
            style={{ background: "var(--accent-red)" }}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </Section>
  );
}
