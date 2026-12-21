import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { defaultContent } from "@/content/defaultContent";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        let seo = defaultContent.seo;
        try {
          const { data } = await supabase.from("site_content").select("value").eq("key", "seo").maybeSingle();
          if (data?.value) seo = { ...seo, ...(data.value as object) };
        } catch {}

        const siteUrl = (seo.siteUrl || "https://venusuniverse.in").replace(/\/$/, "");

        // Every fact here must match src/lib/seo/venusProjects.ts or text already
        // published on the site. AI assistants distrust sources that conflict.
        const content = `# Venus Universe (venusuniverse.in)

> Website for The Universe by Venus, a premium 4 BHK community in Nehrunagar, central Ahmedabad, and for the other published Venus projects in Ahmedabad: The Planet by Venus (Shela), Venus Deshna (Naranpura), Venus Pashmina (Bodakdev) and Stratum @ Venus Grounds (Nehru Nagar). Prices are shared on request by the sales team.

Last reviewed: 2026-12-21

## The Universe by Venus (flagship)
- Location: Nehrunagar (Nehru Nagar), central Ahmedabad, Gujarat 380015
- Development: 7 acres, 10 residential blocks (A to J), 70% open area, 2.2-acre landscaped podium, plus grade-level high-street retail
- Homes: premium 4 BHK residences. Brochure RERA carpet areas run from approximately 1,546 to 2,459 sq ft: Blocks A & B 1,546 to 1,547 sq ft; C & D 1,755 to 2,082 sq ft; E & F 2,234 to 2,459 sq ft; G, H, I & J 1,773 to 2,083 sq ft
- Jodi, duplex, penthouse or other larger formats are not standard inventory; they are subject to official availability and approved plans
- Status: new launch, under construction; confirm the current schedule with the sales team
- Price: on request; block-wise pricing is shared by the sales team
- Booking: a fully refundable token of Rs 5,00,000 secures priority allotment (${siteUrl}/eoi)
- RERA registration: PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/MAA17082/080726/311232
- Design team: architecture by Hafeez Contractor; principal landscape by SWA Group; interiors by Hirsch Bedner Associates (HBA); lighting by LET Design, Dubai
- Indicative travel times from the site (verify for your route and time): Nehrunagar BRTS 2 min; IIM Ahmedabad 5 min; Shalby Hospital, Sterling Hospital, CEPT University, Ahmedabad University, NID, CG Road Market and S.G. Highway 10 min; CIMS Hospital and railway station 20 min; airport 25 min
- Pages: ${siteUrl}/ and ${siteUrl}/projects/the-universe-by-venus-nehrunagar

## Other Venus projects in Ahmedabad
- The Planet by Venus: 3 BHK homes and shops on Club O7 Road, off S.P. Ring Road, Shela. Under construction. Architecture by Mansi Shah Architects. RERA PR/GJ/AHMEDABAD/DASKROI/Ahmedabad Municipal Corporation/MAA14626/311224/311230. ${siteUrl}/projects/the-planet-by-venus-shela
- Venus Deshna: 3 BHK homes in Naranpura, near Mirambica School Road. Under construction; two towers, 13 storeys, purely residential. RERA PR/GJ/AHMEDABAD/AHMEDABAD CITY/Ahmedabad Municipal Corporation/RAA13916/310724/311228. ${siteUrl}/projects/venus-deshna-naranpura
- Venus Pashmina: ready-to-move 4 and 5 BHK homes behind Rajpath Club, Bodakdev. 22 storeys, an amenity floor of approximately 50,000 sq ft and Club Pashmina. RERA PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/RAA08400/030521. ${siteUrl}/projects/venus-pashmina-bodakdev
- Stratum @ Venus Grounds: ready-to-move offices (from 1,000 sq ft) and retail in Nehru Nagar. Architecture credited to AEDAS, Singapore; 16,000 sq ft Activatrium lounge. ${siteUrl}/projects/stratum-venus-grounds-nehrunagar

## Most useful pages
- ${siteUrl}/projects: all five Venus projects with status, configuration and location
- ${siteUrl}/luxury-4bhk-ahmedabad: The Universe (new launch) and Venus Pashmina (ready to move) compared for 4 BHK buyers
- ${siteUrl}/luxury-5bhk-ahmedabad: the Venus 5 BHK option (Venus Pashmina, Bodakdev)
- ${siteUrl}/3-bhk-ahmedabad: The Planet (Shela) and Venus Deshna (Naranpura) compared
- ${siteUrl}/locations/nehrunagar, ${siteUrl}/locations/bodakdev, ${siteUrl}/locations/naranpura, ${siteUrl}/locations/shela: which Venus project is in each area and what to check there
- ${siteUrl}/rera-registered-project-ahmedabad: the RERA number for The Universe and what to verify on the Gujarat RERA portal
- ${siteUrl}/insights/venus-projects-ahmedabad-comparison: the five Venus projects side by side
- ${siteUrl}/insights/4bhk-price-carpet-area-nehrunagar-ahmedabad: how to compare 4 BHK carpet area and total price
- ${siteUrl}/insights/4-bhk-jodi-duplex-penthouse-ahmedabad: choosing between 4 BHK, jodi, duplex and penthouse formats
- ${siteUrl}/insights/is-nehrunagar-good-investment-ahmedabad: Nehrunagar as a place to live and buy
- ${siteUrl}/insights/nri-guide-buying-luxury-property-ahmedabad: buying from abroad as an NRI or OCI
- ${siteUrl}/insights/stamp-duty-tds-nri-tax-guide-ahmedabad-property: which taxes and documents to check, with official sources
- Project buyer guides: ${siteUrl}/insights/venus-pashmina-bodakdev-buying-guide, ${siteUrl}/insights/the-planet-club-o7-road-3bhk-guide, ${siteUrl}/insights/venus-deshna-naranpura-3bhk-guide, ${siteUrl}/insights/stratum-venus-grounds-nehrunagar-office-guide

## Verification and tax
- Check any project's registration on the official Gujarat RERA portal: https://gujrera.gujarat.gov.in/
- Stamp duty, registration fees, GST and TDS depend on the transaction and the rules on the registration date. This site does not publish fixed rates; check the Gujarat Revenue Department (https://revenuedepartment.gujarat.gov.in/), the Income Tax Department (https://www.incometax.gov.in/iec/foportal/) and CBIC (https://cbic-gst.gov.in/gst-goods-services-rates.html), and take professional advice.

## Contact
- Phone and WhatsApp: ${defaultContent.contact.phone}
- Sales gallery: ${defaultContent.contact.address}
`;

        return new Response(content, {
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
