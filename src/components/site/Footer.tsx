import { Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { SiteContent } from "@/content/defaultContent";
import { trackEvent } from "@/lib/analytics";

const SOCIALS = [
  { label: "Instagram", icon: Instagram, url: "https://instagram.com/venusinfraofficial" },
  { label: "YouTube", icon: Youtube, url: "https://www.youtube.com/@VenusGroup" },
  { label: "LinkedIn", icon: Linkedin, url: "" },
] as const;

const GROUPS = [
  {
    title: "Projects",
    links: [
      ["All Venus Projects", "/projects"],
      ["The Universe", "/projects/the-universe-by-venus-nehrunagar"],
      ["Venus Pashmina", "/projects/venus-pashmina-bodakdev"],
      ["The Planet", "/projects/the-planet-by-venus-shela"],
      ["Venus Deshna", "/projects/venus-deshna-naranpura"],
      ["Stratum", "/projects/stratum-venus-grounds-nehrunagar"],
    ],
  },
  {
    title: "Locations",
    links: [
      ["Nehru Nagar", "/locations/nehrunagar"],
      ["Bodakdev", "/locations/bodakdev"],
      ["Naranpura", "/locations/naranpura"],
      ["Shela", "/locations/shela"],
    ],
  },
  {
    title: "Configurations",
    links: [
      ["3 BHK Ahmedabad", "/3-bhk-ahmedabad"],
      ["4 BHK Ahmedabad", "/luxury-4bhk-ahmedabad"],
      ["5 BHK Ahmedabad", "/luxury-5bhk-ahmedabad"],
      ["Luxury Property Ahmedabad", "/luxury-real-estate-ahmedabad"],
    ],
  },
  {
    title: "Buyer Guides",
    links: [
      ["All Insights", "/insights"],
      ["Project Guides", "/insights/category/project-guides"],
      ["Buyer Guides", "/insights/category/buyer-guides"],
      ["Location Guides", "/insights/category/location-guides"],
      ["NRI Guides", "/insights/category/nri-guides"],
      ["Tax & Legal", "/insights/category/tax-and-legal"],
    ],
  },
] as const;

export function Footer({
  brand,
  contact,
  rera,
}: {
  brand: string;
  contact: SiteContent["contact"];
  rera: string;
}) {
  return (
    <footer className="border-t border-border/60 bg-charcoal-deep pb-8 pt-16">
      <div className="container-luxe">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_2fr]">
          <div>
            <p className="font-display text-xl text-ivory">{brand}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Explore The Universe by Venus and a curated portfolio of Venus projects across
              Ahmedabad. Confirm current project and unit details before making a booking decision.
            </p>
            <p className="mt-5 text-sm text-ivory/80">{contact.address}</p>
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              onClick={() => trackEvent("phone_click", { cta: "footer_phone" })}
              className="mt-2 inline-block text-sm text-gold hover:text-ivory"
            >
              {contact.phone}
            </a>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map(({ label, icon: Icon, url }) =>
                url ? (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} Official`}
                    className="inline-flex h-10 w-10 items-center justify-center border border-border text-ivory/80 hover:border-gold hover:text-gold"
                  >
                    <Icon size={16} />
                  </a>
                ) : null,
              )}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  {group.title}
                </p>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  {group.links.map(([label, to]) => (
                    <li key={to}>
                      <Link to={to as never} className="hover:text-gold">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="gold-divider my-10" />
        <div className="flex flex-col gap-3 text-[11px] text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            <Link to="/studio" aria-label="Admin" title="Admin" className="hover:text-gold">
              ©
            </Link>{" "}
            {new Date().getFullYear()} {brand}. All rights reserved.
          </p>
          {rera ? <p className="uppercase tracking-[0.18em]">{rera}</p> : null}
        </div>
        <p className="mt-6 text-[10.5px] leading-relaxed text-muted-foreground/70">
          Disclaimer: Images, plans, dimensions, specifications, status and amenities may change or
          be illustrative. Confirm the approved documents, current availability and commercial terms
          for the exact unit or space before purchase.
        </p>
      </div>
    </footer>
  );
}
