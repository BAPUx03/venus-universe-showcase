# SEO / AEO Change Log

Every SEO change is recorded here with the period to compare against and a date to check its effect. This file is public, so it never contains traffic figures. The weekly agent reads this file first, fills in results that are due, and adds new entries. Format: see `docs/SEO_AGENT.md`. Newest entries first.

### 2026-12-28: FAQ answers visible in the page HTML on every page
- **Pages:** every page with a visible FAQ section (homepage, landing pages, project pages, configuration and location hubs)
- **Change:** The shared FAQ component used a script-driven accordion that left every answer out of the HTML sent to crawlers; only the questions were there, and the answers existed only in the FAQPage schema. It now uses native disclosure elements, so the answers are in the HTML and still open and close the same way.
- **Why:** Google expects FAQPage answers to be visible on the page, and AI crawlers that do not run JavaScript could not read any answer. Found while diagnosing why /projects/venus-deshna-naranpura is reported as a soft 404.
- **Metric to watch:** AI-assistant referrals in GA4; index status of /projects/venus-deshna-naranpura and /luxury-5bhk-ahmedabad; impressions for question-style queries
- **Baseline:** 2026-11-28 to 2026-12-25 in Search Console and GA4
- **Check on:** 2027-01-29 (assumes publishing on 2026-12-29; move the date if it goes live later)
- **Result:**

### 2026-12-28: Venus Deshna project page rebuilt to fix the soft 404
- **Pages:** /projects/venus-deshna-naranpura
- **Change:** Added an answer-first "at a glance" section with the towers, location and RERA number, a "what is confirmed and what to ask for" section, a Deshna vs The Planet comparison, an "arrange a visit" section and five buyer FAQs (location, RERA number, amenities, price and carpet area, site visits). New description and two highlights.
- **Why:** Google crawled the page and reported it as a soft 404, so it cannot rank; the Deshna buyer guide ranks for "venus deshna" in its place. Portal pages that rank (Housiey, Vitalspace, PropertyPistol) give prices, sizes and possession dates that disagree with each other; this page gives the confirmed facts, the RERA record and a clear way to enquire and visit.
- **Metric to watch:** Index status of /projects/venus-deshna-naranpura; impressions and clicks for "venus deshna" queries on the project page; enquiries from the page
- **Baseline:** 2026-11-28 to 2026-12-25 in Search Console and GA4 (the page has no search data yet)
- **Check on:** 2027-01-29 (assumes publishing on 2026-12-29; move the date if it goes live later)
- **Result:**

### 2026-12-28: Hafeez Contractor landing page answers its own search
- **Pages:** /hafeez-contractor-project-ahmedabad
- **Change:** Added four answer-first sections (which Hafeez Contractor project is in Ahmedabad, the rest of the design team, where the design shows in the master plan and the homes, how to judge the design before buying), a closing next step with enquiry and booking buttons, and two FAQs. Removed an unsourced "double-height arrival lobbies" claim and an unsupported comparison.
- **Why:** The page brings clicks, mostly from brand searches, and owns the architect search in `SEO_KEYWORD_MAP.md`, but it was the homepage with a short intro. Searches for a Hafeez Contractor project in Ahmedabad return mostly portal listings that name the architect in one line and disagree on plot size, floors and price.
- **Metric to watch:** Impressions, position and clicks for /hafeez-contractor-project-ahmedabad; enquiries from visitors landing there
- **Baseline:** 2026-11-28 to 2026-12-25 in Search Console and GA4
- **Check on:** 2027-01-29 (assumes publishing on 2026-12-29; move the date if it goes live later)
- **Result:**

### 2026-12-28: CG Road landing page answers distance and home-size questions
- **Pages:** /luxury-apartments-cg-road-ahmedabad
- **Change:** Added four answer-first sections (distance to CG Road, what else is nearby, which homes are available, what to check before buying), a closing next step with enquiry and booking buttons, and two FAQs. All travel times are the ones already on the homepage. Removed unsourced "best-in-city" and Law Garden claims.
- **Why:** The page shows on page one, mostly for brand searches, and owns the CG Road search in `SEO_KEYWORD_MAP.md`, but it was the homepage with a short intro and gave no travel times. Square Yards' Nehru Nagar page, which ranks for the area, has a full section on what is around it.
- **Metric to watch:** Impressions, position and clicks for /luxury-apartments-cg-road-ahmedabad; enquiries from visitors landing there
- **Baseline:** 2026-11-28 to 2026-12-25 in Search Console and GA4
- **Check on:** 2027-01-29 (assumes publishing on 2026-12-29; move the date if it goes live later)
- **Result:**

### 2026-12-23: NRI-only 20:80 payment plan added
- **Pages:** /, /nri-investment-ahmedabad, /nri-buy-property-ahmedabad-from-usa, /insights/nri-guide-buying-luxury-property-ahmedabad, /projects/the-universe-by-venus-nehrunagar
- **Change:** Added the Special 20:80 Payment Plan (20% first, 80% later, only for NRIs) as a highlighted card with an enquiry button in the NRI section of the homepage and the two NRI landing pages, a section on the project page, a section in the NRI guide, and one shared FAQ on all but the homepage. The wording lives once in `venusProjects.ts`.
- **Why:** The team asked for it. venusinfra.in names a "Special 20:80 Plan" for The Universe; the team confirmed the split and that it is only for NRIs. Payment dates and conditions are not published, so the pages send buyers to the sales team for them. It gives NRI buyers a concrete reason to enquire.
- **Metric to watch:** Enquiries from the NRI pages and `cta_click` events with cta `nri_20_80_plan`; impressions for NRI payment plan queries
- **Baseline:** 2026-11-25 to 2026-12-22 in Search Console and GA4
- **Check on:** 2027-01-24 (assumes publishing on 2026-12-24; move the date if it goes live later)
- **Result:**

### 2026-12-22: 14 thin landing pages merged into stronger pages
- **Pages:** 301 redirects from /luxury-flats-in-ahmedabad, /luxury-apartments-central-ahmedabad, /flats-for-sale-in-ahmedabad, /new-luxury-project-ahmedabad, /gated-community-ahmedabad and /ultra-luxury-apartments-ahmedabad to /; /4bhk-nehrunagar-ahmedabad and /luxury-4bhk-nehrunagar to /property-in-nehrunagar-ahmedabad; /large-carpet-area-flats-ahmedabad to /luxury-4bhk-ahmedabad; /flats-near-iim-ahmedabad and /luxury-apartments-ashram-road-ahmedabad to /locations/nehrunagar; /nri-buy-property-ahmedabad, /nri-property-investment-ahmedabad and /nri-buy-property-ahmedabad-from-dubai to /insights/nri-guide-buying-luxury-property-ahmedabad
- **Change:** Each page rendered the full homepage with only a short unique intro. Their routes now redirect permanently, their entries left `landingPages.ts` and the sitemap, and the redirect lists in the audit and validation scripts include them. Also restored "private elevator lobbies" on /property-in-ahmedabad-10-to-15-crore, removed in error on 2026-12-22 (the team confirmed it).
- **Why:** In Search Console over the last six months these pages together brought almost no clicks, mostly from beyond page one, and several were crawled but left out of the index. Each duplicated a stronger page for the same search. Merging concentrates links and relevance on the pages that already rank. The other landing pages, which bring visitors or own a distinct search, stay.
- **Metric to watch:** Clicks and average position for the five target pages; index coverage of the remaining landing pages. Note: the /property-in-nehrunagar-ahmedabad title check due 2027-01-21 now also includes this merge.
- **Baseline:** 2026-06-22 to 2026-12-21 in Search Console
- **Check on:** 2027-01-23 (assumes publishing on 2026-12-23; move the date if it goes live later)
- **Result:**

### 2026-12-22: Sky villa wording removed from the 10 to 15 Crore page
- **Pages:** /property-in-ahmedabad-10-to-15-crore
- **Change:** Removed "sky villas" and "sky residences" from the description, intro and first FAQ (a leftover mention in the longer body text, with "private elevator lobbies", was removed in a follow-up on 2026-12-22). They now describe the larger 4 BHK plans (up to approximately 2,459 sq ft RERA carpet) and say jodi or duplex formats depend on official availability. The description now says prices are on request.
- **Why:** The rest of the site lists only premium 4 BHK homes at The Universe and treats other formats as subject to availability, so buyers asking for a sky villa would be disappointed.
- **Metric to watch:** Impressions, clicks and enquiries from /property-in-ahmedabad-10-to-15-crore
- **Baseline:** 2026-11-21 to 2026-12-18 in Search Console and GA4
- **Check on:** 2027-01-22 (assumes publishing on 2026-12-23; move the date if it goes live later)
- **Result:**

### 2026-12-21: llms.txt rewritten as an accurate map of all five projects
- **Pages:** /llms.txt
- **Change:** Replaced the old file, which covered only The Universe, with one built from published facts for all five Venus projects and a one-line guide to each of the most useful pages. Removed claims that conflicted with the site: 5 BHK and sky villas at The Universe, a price range, travel times that differed from the published ones, and fixed tax rates. Tax and RERA checks now point to official government portals.
- **Why:** ChatGPT already sends visitors to the site, and the rulebook asks for one consistent set of facts. The old file contradicted the homepage, the RERA page and the tax guide.
- **Metric to watch:** AI-assistant referrals (chatgpt.com and others) in GA4, and which landing pages they reach
- **Baseline:** 2026-11-21 to 2026-12-18 in GA4
- **Check on:** 2027-01-22 (assumes publishing on 2026-12-22; move the date if it goes live later)
- **Result:**

### 2026-12-21: The Planet by Venus project page expanded for brand searches
- **Pages:** /projects/the-planet-by-venus-shela
- **Change:** Added an answer-first "at a glance" section with the RERA number and design team, a "what is confirmed and what to ask for" section, a Planet vs Venus Deshna comparison and four new buyer FAQs (design team, amenities, price and carpet area, Planet or Deshna). Title and description now name Shela.
- **Why:** Searches for "the planet by venus" and "venus shela" grew sharply, but Google does not know this page yet, so the insight guide ranks in its place. Portal listings that rank publish conflicting areas, prices and possession dates; this page gives the confirmed facts and the RERA record.
- **Metric to watch:** Index status of /projects/the-planet-by-venus-shela; impressions and clicks for "the planet by venus" queries on the project page
- **Baseline:** 2026-11-21 to 2026-12-18 in Search Console (the page has no data yet)
- **Check on:** 2027-01-22 (assumes publishing on 2026-12-22; move the date if it goes live later)
- **Result:**

### 2026-12-21: Side-by-side 4 BHK comparison table on the 4 BHK hub
- **Pages:** /luxury-4bhk-ahmedabad
- **Change:** Added a comparison table of The Universe and Venus Pashmina (location, status, home types, RERA carpet area, scale, amenities, design team, inspection, RERA number, price) and three answer-first FAQs on carpet area, new launch vs ready, and cost.
- **Why:** The page sits just off page one for its topic and far down for "4 bhk luxury flats in ahmedabad" style queries. All three rival pages compared (Sobha, Home Bazaar, Adani Realty) lead with comparison tables of size, status and price; ours had none.
- **Metric to watch:** Average position and impressions for 4 BHK Ahmedabad queries on /luxury-4bhk-ahmedabad
- **Baseline:** 2026-11-21 to 2026-12-18 in Search Console
- **Check on:** 2027-01-22 (assumes publishing on 2026-12-22; move the date if it goes live later)
- **Result:**

### 2026-12-21: Location guides answer area-specific buyer questions
- **Pages:** /locations/nehrunagar, /locations/bodakdev, /locations/naranpura, /locations/shela
- **Change:** Each guide gets an answer-first key-facts section for its Venus project (published travel times for Nehru Nagar; floors, amenity floor and RERA for Pashmina, Deshna and The Planet) and four local buyer FAQs. These replace two template FAQs that described the page rather than answering buyers.
- **Why:** The Shela guide is gaining impressions but sits on page two, and the Bodakdev guide is shown for "venus apartment bodakdev" searches. All four guides were the same template with no local facts, while the Square Yards locality page that ranks for Nehru Nagar covers what is nearby and commute times.
- **Metric to watch:** Average position and impressions for /locations/shela and /locations/nehrunagar; clicks to Venus Pashmina from /locations/bodakdev
- **Baseline:** 2026-11-21 to 2026-12-18 in Search Console
- **Check on:** 2027-01-22 (assumes publishing on 2026-12-22; move the date if it goes live later)
- **Result:**

### 2026-12-21: Homepage links all five Venus projects
- **Pages:** /
- **Change:** The "Explore Venus projects across Ahmedabad" section showed only the first four projects and left out Stratum @ Venus Grounds. It now shows all five.
- **Why:** The homepage is shown for "venus grounds" and "venus ground ahmedabad" searches but had no link in its main content to the Stratum page. Stratum is shown often in search but rarely clicked.
- **Metric to watch:** Impressions and position for "venus grounds" and "stratum" queries on /projects/stratum-venus-grounds-nehrunagar
- **Baseline:** 2026-11-21 to 2026-12-18 in Search Console
- **Check on:** 2027-01-22 (assumes publishing on 2026-12-22; move the date if it goes live later)
- **Result:**

### 2026-12-21: Sharper title and description for Nehrunagar property
- **Pages:** /property-in-nehrunagar-ahmedabad
- **Change:** Title and description rewritten around buying intent with the carpet-area range and nearby landmarks already published on the page.
- **Why:** Shown very often near the bottom of page one with no clicks.
- **Metric to watch:** CTR for Nehrunagar property queries on /property-in-nehrunagar-ahmedabad
- **Baseline:** 2026-11-21 to 2026-12-18 in Search Console
- **Check on:** 2027-01-21 (live since 2026-12-21)
- **Result:**

### 2026-12-21: RERA page title promises the number and checks
- **Pages:** /rera-registered-project-ahmedabad
- **Change:** Title and description now say the page gives the RERA number and what to verify on the official Gujarat RERA portal.
- **Why:** Shown regularly just off page one but rarely clicked.
- **Metric to watch:** CTR for RERA project Ahmedabad queries on /rera-registered-project-ahmedabad
- **Baseline:** 2026-11-21 to 2026-12-18 in Search Console
- **Check on:** 2027-01-21 (live since 2026-12-21)
- **Result:**

### 2026-12-18: Fit titles and descriptions within Google's display limits
- **Pages:** all 9 insight articles, 4 project pages, /projects, /under-construction-projects-ahmedabad, /nri-property-investment-ahmedabad, /luxury-apartments-ashram-road-ahmedabad
- **Change:** 24 titles over 60 characters and descriptions over 160 were shortened so search results stop truncating them. Insight titles carry " | Venus Universe" only when it fits. Audit warning thresholds lowered to 60/160.
- **Why:** truncated snippets hide the keyword and call to action and usually lower click-through rate.
- **Metric to watch:** CTR and clicks for these pages in Search Console.
- **Baseline:** the 28 days before this change is published, in Search Console.
- **Check on:** 2027-01-21 (live since 2026-12-21)
- **Result:**
