export interface CaseStudyLink {
  label: string;
  href: string;
}

export interface CaseStudyGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudyFeatureGroup {
  title: string;
  items: string[];
}

/**
 * Evidence-based extended case study, rendered by the detail route when
 * present. Content distinguishes verified live-site observations from
 * personal contributions that still need confirmation.
 */
export interface PortfolioCaseStudy {
  headline: string;
  seoTitle: string;
  seoDescription: string;
  industry: string;
  country: string;
  projectCategory: string;
  role: string;
  overview: string[];
  challengePoints: string[];
  challengeNote: string;
  approach: string[];
  featureGroups: CaseStudyFeatureGroup[];
  liveTech: string[];
  personalTechNote: string;
  implementationNotes: string[];
  deliverables: string[];
  gallery: CaseStudyGalleryImage[];
  liveLinks: CaseStudyLink[];
  needsConfirmation: string[];
}

export interface PortfolioProject {
  name: string;
  slug: string;
  sector: string;
  category?: ArchiveCategory;
  url?: string;
  domain?: string;
  image?: string;
  alt?: string;
  coverLabel: string;
  challenge: string;
  solution: string;
  specs: string[];
  impact: string;
  caseStudy?: PortfolioCaseStudy;
}

export const archiveCategories = [
  "Wholesale",
  "Retail",
  "Education",
  "B2B",
  "Property",
  "Consultancy",
] as const;

export type ArchiveCategory = (typeof archiveCategories)[number];
export const archiveFilters = ["All projects", ...archiveCategories] as const;
export type ArchiveFilter = (typeof archiveFilters)[number];

export const featuredProjects: PortfolioProject[] = [
  {
    name: "Sunlite Mortgage",
    slug: "sunlite-mortgage",
    sector: "Mortgage brokerage",
    url: "https://www.sunlitemortgage.ca/",
    domain: "sunlitemortgage.ca",
    image: "/images/sunlite/hero.webp",
    alt: "Sunlite Mortgage homepage hero photograph of a business consultation",
    coverLabel: "MORTGAGE BROKERAGE · CANADA",
    challenge:
      "Visitors comparing mortgage options across provinces need clear service paths, rates context and planning tools before they talk to a broker.",
    solution:
      "A WordPress brokerage site organizing personal and commercial mortgage services, province pages, rates information and a suite of mortgage calculators around a clear pre-approval path.",
    specs: [
      "WordPress",
      "Service & province structure",
      "Rates & resources hub",
      "Calculator suite",
      "Pre-approval path",
    ],
    impact:
      "Gives Canadian borrowers a structured route from exploring services and running calculators to starting a pre-approval conversation.",
    caseStudy: {
      headline: "Building a Digital Mortgage Experience for a Canadian Brokerage",
      seoTitle: "Sunlite Mortgage Website Development | WordPress Portfolio — Mohammad Risad",
      seoDescription:
        "WordPress case study: Sunlite Mortgage (Canada) — personal and commercial mortgage service architecture, rates hub, ten planning calculators and province content sections built around a clear pre-approval path.",
      industry: "Financial services · Mortgage brokerage",
      country: "Canada",
      projectCategory: "Business website · Mortgage services",
      role: "Independent WordPress Developer",
      overview: [
        "Sunlite Mortgage is a Canadian mortgage brokerage serving borrowers nationwide. Its website explains personal and commercial mortgage options, publishes current rate context, and connects visitors with brokers and planning tools.",
        "The site serves first-time buyers, homeowners renewing or refinancing, self-employed and newcomer borrowers, investors, and commercial clients. A typical visitor journey is to identify a relevant service, understand rates and qualification factors, test scenarios in a calculator, then start a pre-approval or contact request.",
      ],
      challengePoints: [
        "Communicate more than twenty personal mortgage products — first-time buyer, new-to-Canada, self-employed, renewal, refinance, debt consolidation, HELOC/home equity, second/private and specialty lending — without overwhelming visitors.",
        "Present a parallel commercial range (land financing, multi-family, student and retirement housing, mixed-use, retail, office, industrial, storage) in a structure distinct from personal services.",
        "Give undecided visitors trustworthy planning content: rates explained by term type, qualification factors, down-payment and closing-cost guidance, FAQs, terminology, and buyer/refinance guides.",
        "Offer self-serve calculators so visitors can model payments, GDS/TDS qualification, affordability, refinance savings, payoff, comparison, rent-vs-buy and debt payoff before speaking to a broker.",
        "Reflect province audiences — Ontario, Alberta, British Columbia, Nova Scotia and New Brunswick — while keeping one national brand and navigation.",
        "Create clear conversion paths from education to action: a hosted pre-approval application, broker contact options, phone and email.",
      ],
      challengeNote:
        "These are needs observed in the finished website. The original client requirements document was not available for this case study, so original requirements are marked as needing confirmation below.",
      approach: [
        "The build is organized around grouped service navigation: Personal (Home Buyers / Renewal & Refinance / Alternative Lending / Specialty) and Commercial menus sit alongside Rates and Resources, so depth is available without cluttering the primary paths.",
        "Content follows repeatable page patterns — service explainers with FAQs and related calculators, a rates hub, resource articles, and province sections — implemented in WordPress with responsive layouts across desktop and mobile.",
        "Conversion is kept explicit: prominent pre-approval calls to action link to the brokerage's hosted application widget, complemented by contact details and broker content.",
      ],
      featureGroups: [
        {
          title: "Website structure & navigation",
          items: [
            "Grouped Personal and Commercial mortgage menus with sub-services",
            "Rates hub and Resources section (blogs, FAQ, terminology, guides, videos)",
            "Province sections for Ontario, Alberta, British Columbia, Nova Scotia and New Brunswick",
          ],
        },
        {
          title: "Mortgage service presentation",
          items: [
            "Personal: first-time buyer, new-to-Canada, self-employed, purchase-plus-improvements, investment property",
            "Renewal & refinance: renewal, refinance, debt consolidation, home equity loan / HELOC",
            "Specialty & alternative: bad credit, consumer proposal, second/private mortgage, bridge financing, reverse, construction, high-net-worth, equity",
            "Commercial: land financing, multi-family, student/retirement housing, mixed-use, retail, office, industrial, storage",
          ],
        },
        {
          title: "Interactive planning tools",
          items: [
            "Ten mortgage calculators published on the live site: payment, refinance savings, affordability, bi-weekly amortization, GDS/TDS qualification, amortization payoff, comparison, rent vs buy, qualification, debt payoff",
            "Verified flow: the payment calculator takes price, down payment, rate and amortization inputs and returns an estimated payment, interest cost and amortization schedule",
            "Calculator authorship is not claimed here — see confirmation notes below",
          ],
        },
        {
          title: "Responsive experience & conversion paths",
          items: [
            "Responsive WordPress layouts for service, rates and calculator pages",
            "Pre-approval calls to action linking to the hosted application widget (getmy.mortgage)",
            "Contact page, phone/email paths and broker content",
          ],
        },
      ],
      liveTech: [
        "WordPress (live-site evidence: /wp-content/ paths and generator metadata)",
        "Redux-based theme framework (generator: Redux 4.5.20)",
        "WPForms and Rank Math detected on the live site",
        "Site Kit by Google for analytics integration",
        "jQuery and Bootstrap front-end libraries",
        "Hosted mortgage application widget (getmy.mortgage) linked from pre-approval calls to action",
      ],
      personalTechNote:
        "The stack above describes what was observed on sunlitemortgage.ca in December 2026; it is not automatically my personal stack. My exact deliverables — theme customization scope, page-building approach, calculator implementation or integration, and maintenance duties — are listed as needing confirmation below.",
      implementationNotes: [
        "Information architecture: fitting two dozen service pages plus rates, resources and province content into one coherent navigation required grouped menus rather than a flat page list.",
        "Province sections repeat service patterns per province (Ontario has its own services, rates, calculators, FAQ and contact subtree), multiplying content maintenance; whether this is multisite or subdirectory content needs confirmation.",
        "Calculator continuity: calculator links repeat across service and province pages, so URL and page consistency matters for the tools to stay discoverable.",
      ],
      deliverables: [
        "A national WordPress brokerage website presenting personal and commercial mortgage services, current-rate content, educational resources and province sections.",
        "A published suite of ten mortgage calculators linked from the calculators hub and service pages.",
        "Clear pre-approval and contact paths from service, rates and calculator pages to the hosted application widget and broker contact options.",
        "No traffic, conversion, ranking or performance metrics are claimed for this project; measured outcomes were not available for this case study.",
      ],
      gallery: [
        {
          src: "/images/sunlite/hero.webp",
          alt: "Sunlite Mortgage homepage hero photograph of professionals reviewing work on laptops",
          caption:
            "Homepage hero photography used on the live site. Full-page desktop/mobile screenshots are still to be captured.",
        },
        {
          src: "/images/sunlite/consultation.webp",
          alt: "Couple reviewing a tablet with a mortgage advisor at Sunlite Mortgage",
          caption: "Broker consultation imagery from the live site.",
        },
        {
          src: "/images/sunlite/calculators.webp",
          alt: "Homeowner reviewing mortgage paperwork and a calculator beside a house model",
          caption:
            "Calculator/planning imagery from the live site, reflecting the calculators hub.",
        },
        {
          src: "/images/sunlite/ontario.webp",
          alt: "Ontario homeowners reviewing mortgage documents with a laptop",
          caption: "Province-section imagery from the live Ontario pages.",
        },
      ],
      liveLinks: [
        { label: "Live homepage", href: "https://www.sunlitemortgage.ca/" },
        {
          label: "Mortgage calculators",
          href: "https://www.sunlitemortgage.ca/mortgage-calculators/",
        },
        { label: "Mortgage rates", href: "https://www.sunlitemortgage.ca/mortgage-rates/" },
        { label: "Ontario province page", href: "https://www.sunlitemortgage.ca/ontario/" },
        { label: "Contact page", href: "https://www.sunlitemortgage.ca/contact-us/" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] Exact task breakdown: full build, redesign, customization, or ongoing development and maintenance.",
        "[NEEDS CONFIRMATION] Whether I designed, customized or integrated each of the ten calculators, or integrated a third-party calculator/plugin.",
        "[NEEDS CONFIRMATION] Theme used (a Redux-based framework is observed live) and the extent of custom PHP/template work.",
        "[NEEDS CONFIRMATION] Whether province sections are WordPress multisite installs or subdirectory content, and who maintains them.",
        "[NEEDS CONFIRMATION] Project timeline, engagement model (direct vs. agency), and any measurable outcomes.",
      ],
    },
  },
  {
    name: "Homeington Land Developments",
    slug: "homeington-land-developments",
    sector: "Land development",
    category: "Property",
    url: "https://homeington.com.au/",
    domain: "homeington.com.au",
    image: "/images/homeington.webp",
    alt: "Homeington Land Developments homepage with an aerial view of a development site",
    coverLabel: "LAND DEVELOPMENT · AUSTRALIA",
    challenge:
      "A broad mix of land services and active development projects needs to be easy to navigate for landowners and partners.",
    solution:
      "A WordPress and Elementor site organizes service areas, showcases developments and explains the path from planning through delivery.",
    specs: ["WordPress", "Elementor", "Service structure", "Project showcase"],
    impact:
      "Gives visitors a clear overview of services and current developments before they make contact.",
    caseStudy: {
      headline: "Building a Digital Experience for Land Development",
      seoTitle: "Homeington Land Developments Website | WordPress Portfolio — Mohammad Risad",
      seoDescription:
        "WordPress case study: Homeington Land Developments (Australia) — Elementor-built corporate site with land-development service architecture, a filterable development portfolio and structured project-detail pages.",
      industry: "Real estate · Land development & consultancy",
      country: "Australia",
      projectCategory: "Corporate website · Property development portfolio",
      role: "WordPress / Web Developer",
      overview: [
        "Homeington Land Developments is an Australian land development and project consultancy working across residential, commercial, industrial and mixed-use projects since 2017.",
        "Its services span the development lifecycle: feasibility, town planning, urban design, engineering, traffic and transport, landscape architecture, civil construction, Statement of Compliance, project financing, project management, and sales and marketing.",
        "The website serves landowners, property investors, developers and prospective buyers. Visitors explore service capabilities, browse current developments with status, area and type details, and make a project enquiry.",
      ],
      challengePoints: [
        "Present a broad, technical service range — eleven services, several grouped under Land Subdivision — so landowners and investors can grasp capability quickly.",
        "Organize a growing development portfolio where each project carries commercially sensitive specifics: status, land area, lot sizes, pricing, master plans, galleries and enquiry paths.",
        "Help different audiences (landowners, investors, buyers, business partners) self-select relevant content across residential, commercial, industrial and mixed-use categories.",
        "Communicate credibility — mission and vision, awards, statistics, testimonials and news — while keeping project discovery effortless through faceted filters and search.",
      ],
      challengeNote:
        "These are needs observed in the finished website. The original client requirements were not available for this case study, so original requirements are marked as needing confirmation below.",
      approach: [
        "The live site is implemented in WordPress with Elementor (generator metadata confirms Elementor 3.33.4) on the ReHomes theme framework, using Slider Revolution for the homepage hero and Contact Form 7 for enquiry flows.",
        "Services use a hub-and-spoke structure: a Land Subdivision parent with dedicated sub-pages (town planning, urban design, traffic and transport, landscape architecture, Statement of Compliance) alongside standalone project financing and project management pages.",
        "Developments use a repeatable structured template. Archive cards carry status, area and type, and each project page follows Overview, Amenities, Plans, Gallery, Video, Location and Enquiry anchors (verified on Venus Hill Estate Stage 1).",
      ],
      featureGroups: [
        {
          title: "Corporate homepage",
          items: [
            "Hero slider with business messaging and quote/consultation calls to action",
            "Company introduction with mission and vision",
            "Featured developments, why-choose section, awards and video presentation",
            "Company statistics and residential / commercial / industrial / mixed-use categories",
            "Testimonials, news and events, and newsletter subscription",
          ],
        },
        {
          title: "Service presentation",
          items: [
            "Land Subdivision hub with town planning, urban design, traffic and transport, landscape architecture and Statement of Compliance sub-pages",
            "Standalone project financing and project management pages",
            "Engineering & technology, civil construction and sales & marketing presented in the services index",
          ],
        },
        {
          title: "Development portfolio & discovery",
          items: [
            "Projects archive with filters for project status, project type and location, plus search",
            "Project cards showing image, location, status, area and type — seven developments live at inspection",
            "Examples: Cassandra Estate (Tarneit), PARWAN EPZ (Parwan), Icon Morwell Stages 2–3, Venus Hill Estate Stage 1, ReHomes Riverside – The Harmony",
          ],
        },
        {
          title: "Project-detail template",
          items: [
            "Structured metadata: status, area, location, type, lot count, lot-size range and published price range (Venus Hill Estate Stage 1)",
            "Amenities grid, master plan with downloadable PDF, dated progress gallery and video tours",
            "Location section with address and transport/facility distances, followed by a per-project enquiry form",
          ],
        },
        {
          title: "Responsive experience & enquiry paths",
          items: [
            "Responsive Elementor layouts across homepage, services and project pages",
            "Site-wide enquiry modal (inquiry type, referral source, opt-in) and per-project enquiry forms",
            "Contact page and “Get a Quote” / consultation calls to action",
          ],
        },
      ],
      liveTech: [
        "WordPress 7.2 with Elementor 3.33.4 (generator metadata on the live site)",
        "ReHomes theme framework by Opal (theme/asset evidence on the live site)",
        "Slider Revolution for the homepage hero slider",
        "Contact Form 7 for enquiry and newsletter forms",
        "Site Kit by Google",
        "Structured development posts with status/area/type metadata and faceted archive filtering",
      ],
      personalTechNote:
        "The stack above describes what was observed on homeington.com.au in December 2026. This portfolio already describes Homeington as a WordPress + Elementor build; the exact split of my work — theme configuration, Elementor implementation, custom templates/PHP, and filter logic — is listed as needing confirmation below.",
      implementationNotes: [
        "Faceted discovery: archive filtering by status, type and location plus search runs over structured post metadata, so new developments can be added without redesign.",
        "Detail-page consistency: every development reuses one anchored template (overview to enquiry), keeping commercially sensitive fields such as price range and lot sizes formatted uniformly.",
        "Content growth: dated progress galleries (2022–2025) and news posts show the template absorbing ongoing updates after launch.",
      ],
      deliverables: [
        "A corporate WordPress site presenting Homeington's introduction, mission/vision, awards and development categories.",
        "A service architecture covering land subdivision (with five sub-services), project financing, project management and sales & marketing.",
        "A filterable development portfolio (status/type/location + search) with a repeatable structured project-detail template.",
        "Responsive layouts and enquiry paths (modal form, per-project forms, contact page and newsletter).",
        "No traffic, lead, ranking or performance metrics are claimed for this project; measured outcomes were not available for this case study.",
      ],
      gallery: [
        {
          src: "/images/homeington.webp",
          alt: "Homeington Land Developments homepage with an aerial view of a development site",
          caption: "Homepage (portfolio screenshot of the live site).",
        },
        {
          src: "/images/homeington/cassandra.jpg",
          alt: "Cassandra Estate street frontage in Tarneit, Victoria",
          caption: "Cassandra Estate project imagery from the live portfolio.",
        },
        {
          src: "/images/homeington/venus-hill.jpg",
          alt: "Venus Hill Estate Stage 1 development imagery in Victoria, Australia",
          caption: "Venus Hill Estate Stage 1 imagery from its project-detail page.",
        },
        {
          src: "/images/homeington/services.jpg",
          alt: "Homeington services presentation imagery",
          caption:
            "Services-section imagery from the live site. A mobile-view screenshot is still to be captured.",
        },
      ],
      liveLinks: [
        { label: "Live homepage", href: "https://homeington.com.au/" },
        { label: "Services", href: "https://homeington.com.au/services/" },
        { label: "Projects archive", href: "https://homeington.com.au/projects/" },
        {
          label: "Venus Hill Estate Stage 1 (example project)",
          href: "https://homeington.com.au/projects/venus-hill-estate-stage-1/",
        },
        { label: "Contact page", href: "https://homeington.com.au/contact-us/" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] Exact split of work: theme configuration, Elementor page building, custom PHP/templates, and filter implementation.",
        "[NEEDS CONFIRMATION] Whether project metadata and filtering use a custom post type with custom fields (e.g., ACF) or the theme's built-in property structure; no ACF evidence was found on the homepage.",
        "[NEEDS CONFIRMATION] Project timeline, engagement model, and any measurable outcomes; none are claimed here.",
        "[NEEDS CAPTURE] Full-page mobile screenshot and a dedicated services-page screenshot for this gallery.",
      ],
    },
  },
  {
    name: "DocAid",
    slug: "docaid",
    sector: "Healthcare & clinic",
    url: "https://preview.themeforest.net/item/docaid-medical-health-care-wordpress-theme/full_screen_preview/65101501",
    domain: "themeforest.net",
    image: "/images/docaid-medical-center.jpg",
    alt: "DocAid medical center demo homepage with hero, appointment call to action and clinic navigation",
    coverLabel: "HEALTHCARE · CLINIC",
    challenge:
      "Healthcare and clinic information needs to feel clear, trustworthy, and easy for visitors to navigate.",
    solution:
      "A WordPress healthcare theme project presenting clinic services, doctor profiles, appointments and patient-facing content in a calm, structured layout.",
    specs: [
      "WordPress",
      "Healthcare / clinic",
      "Service-led structure",
      "Appointment & doctor flows",
    ],
    impact:
      "A calm, organized presentation gives clinics a clear foundation for patient-facing information and appointment paths.",
    caseStudy: {
      headline: "A Calm Digital Experience for Healthcare & Clinics",
      seoTitle: "DocAid Healthcare WordPress Project | Portfolio — Mohammad Risad",
      seoDescription:
        "WordPress case study: DocAid, a medical and healthcare website project with clinic-focused service pages, doctor profiles, appointment flows and responsive Elementor layouts. Personal contribution details marked for confirmation.",
      industry: "Healthcare · Medical & clinic",
      country: "International (ThemeForest product)",
      projectCategory: "Healthcare website · WordPress theme/project",
      role: "WordPress / Web Developer — contribution scope to be confirmed",
      overview: [
        "DocAid is a medical and healthcare WordPress website project aimed at hospitals, clinics, doctors and healthcare professionals. The public demos present a clean, trust-focused interface for patient-facing information.",
        "The demo set covers multiple healthcare verticals — medical center, dermatology, child care and online consultations among others — with pages for services, doctors, appointments, blog/insights and contact.",
      ],
      challengePoints: [
        "Healthcare visitors need to find the right service, doctor and appointment path quickly, without navigating dense clinical content.",
        "A clinic site must balance trust signals (credentials, experience, testimonials, stats) with clear calls to action such as booking or emergency contact.",
        "The design needs to work across multiple clinic types (medical center, dermatology, child care, consultations) while keeping a consistent visual system.",
        "Service, doctor and appointment content must be structured so clinics can update it without breaking layouts.",
      ],
      challengeNote:
        "These are needs observed in the public demo. The original project brief and my exact task breakdown were not available for this case study; personal contribution is marked as needing confirmation below.",
      approach: [
        "The public demo is built on WordPress with Elementor (live demo generator metadata: WordPress 7.1.5, Elementor 4.4.1), using reusable section patterns for hero, services, doctors, stats and calls to action.",
        "Content is organized around patient intent: service pages explain care areas, doctor profiles build trust, and appointment/contact paths provide a clear next step.",
        "Responsive layouts and consistent typography/spacing keep the medical content readable across desktop and mobile.",
      ],
      featureGroups: [
        {
          title: "Clinic homepage & trust signals",
          items: [
            "Hero with primary appointment CTA and supporting emergency/contact context",
            "Clinic stats and experience highlights (patients treated, professionals, satisfaction)",
            "About/mission section and trust-building content blocks",
          ],
        },
        {
          title: "Services & care areas",
          items: [
            "Service cards for specialties (e.g., orthopedics, neurology, pulmonology, urology, radiology, rehabilitation in the medical-center demo)",
            "Service detail page pattern for deeper care information",
            "Consistent iconography and scan/readable layouts",
          ],
        },
        {
          title: "Doctors & appointments",
          items: [
            "Doctor listing and profile patterns with role/specialty and profile link",
            "Appointment page and scheduling call-to-action paths",
            "Contact information and location/support blocks in header/footer",
          ],
        },
        {
          title: "Content & responsive delivery",
          items: [
            "Blog/insight listing and article detail templates",
            "Reusable header/footer and section patterns across demo verticals",
            "Responsive Elementor layouts for desktop and mobile",
          ],
        },
      ],
      liveTech: [
        "WordPress (live demo: WordPress 7.1.5)",
        "Elementor 4.4.1 page builder (live demo generator metadata)",
        "ThemeForest product page lists: Header/Footer Builder, Theme Builder, popup builder, GSAP animations, Swiper slider, mega menu, Contact Form 7, WooCommerce compatibility",
        "Responsive layouts and cross-browser support (per product listing)",
      ],
      personalTechNote:
        "The stack above is observed from the public demo and the ThemeForest listing. DocAid is published on ThemeForest by DevsBlink; I do not claim authorship of the theme. My exact personal contribution (customization, page building, content setup, fixes, or other work) is not evidenced in this repository and needs confirmation.",
      implementationNotes: [
        "Healthcare IA: service, doctor and appointment flows need to stay one click apart so a visitor can move from symptom/service to a trusted provider to booking.",
        "Reusable patterns: the same section system supports different clinic verticals (medical center, dermatology, child care, online consultations) without redesigning each page.",
        "Trust and clarity: medical sites carry dense information; consistent spacing, iconography and CTA placement reduce cognitive load.",
      ],
      deliverables: [
        "Public demo presents a healthcare WordPress site with homepage, about, services, service details, doctors, doctor details, appointment and blog templates.",
        "Multiple demo verticals visible (medical center, dermatology, child care, online consultations).",
        "No traffic, conversion, booking or performance metrics are claimed; measured outcomes were not available.",
      ],
      gallery: [
        {
          src: "/images/docaid-medical-center.jpg",
          alt: "DocAid medical center demo homepage with hero and appointment call to action",
          caption: "Medical Center demo homepage (captured from the public demo).",
        },
        {
          src: "/images/docaid-dermatology.jpg",
          alt: "DocAid dermatology demo homepage",
          caption: "Dermatology demo homepage showing a vertical-specific layout.",
        },
        {
          src: "/images/docaid-about.jpg",
          alt: "DocAid about page layout",
          caption: "About page template from the medical-center demo.",
        },
        {
          src: "/images/docaid-doctors.jpg",
          alt: "DocAid doctors listing page",
          caption: "Doctor listing template from the medical-center demo.",
        },
      ],
      liveLinks: [
        {
          label: "ThemeForest preview",
          href: "https://preview.themeforest.net/item/docaid-medical-health-care-wordpress-theme/full_screen_preview/65101501",
        },
        { label: "Medical Center demo", href: "https://docaid.devsblink.net/medical-center/" },
        { label: "Dermatology demo", href: "https://docaid.devsblink.net/dermatology/" },
        { label: "Child Care demo", href: "https://docaid.devsblink.net/child-care/" },
        { label: "Theme listing (Envato)", href: "https://themeforest.net/item/docaid-medical-health-care-wordpress-theme/65101501" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] My exact contribution to DocAid (theme customization, page building, content setup, bug fixes, or other work) — no repo/git evidence available.",
        "[NEEDS CONFIRMATION] Whether this was client work, theme customization, or a demo/build exercise, and the project timeline.",
        "[NEEDS CONFIRMATION] Which demos/pages were personally implemented versus provided by the theme.",
        "Note: DocAid is published on ThemeForest by DevsBlink; this case study does not claim theme authorship.",
      ],
    },
  },
];

export const archiveProjects: PortfolioProject[] = [
  {
    name: "Sunlight Mortgage",
    slug: "sunlight-mortgage",
    sector: "Mortgage services",
    category: "Consultancy",
    url: "https://sunlight-mortgage.com/",
    domain: "sunlight-mortgage.com",
    image: "/images/sunlight-mortgage.webp",
    alt: "Sunlight Mortgage homepage with navigation and consultation call to action",
    coverLabel: "MORTGAGE SERVICES",
    challenge:
      "Homebuyers and homeowners need to understand their options and find a clear path to the right mortgage advisor.",
    solution:
      "A WordPress experience organized around buying, refinancing, loan options, advisor profiles and direct application paths.",
    specs: ["WordPress", "Mortgage service structure", "Advisor profiles", "Application paths"],
    impact:
      "A clear, client-ready website helps visitors find relevant services and see how to take the next step.",
    caseStudy: {
      headline: "Guiding Florida Homebuyers to the Right Mortgage Path",
      seoTitle: "Sunlight Mortgage Website | WordPress Portfolio — Mohammad Risad",
      seoDescription:
        "WordPress case study: Sunlight Mortgage (Florida) — service-led mortgage website with buy/refinance paths, loan options, advisor profiles and application/contact flows.",
      industry: "Financial services · Mortgage brokerage",
      country: "United States (Florida)",
      projectCategory: "Business website · Mortgage services",
      role: "WordPress / Web Developer — contribution scope to be confirmed",
      overview: [
        "Sunlight Mortgage is a Florida mortgage brokerage (Miami, FL; NMLS #2582663) helping homebuyers and homeowners compare options and connect with advisors.",
        "The site guides visitors through buying, refinancing and debt consolidation paths, with loan program pages, quick tools and a clear apply/contact route.",
      ],
      challengePoints: [
        "Mortgage visitors need to quickly understand which path fits them: buy, refinance, or debt consolidation.",
        "Loan options (conventional 30-year, ARM, FHA, VA, jumbo, 203K, USDA, reverse) must be explained clearly without overwhelming first-time buyers.",
        "Trust signals — advisor/team info, reviews, licensing, contact details — need to be visible alongside conversion actions.",
        "Calls to action (pre-qualification, refinance analysis, rate quote, apply) must be easy to find on every device.",
      ],
      challengeNote:
        "These are needs observed on the live site. Original client requirements and my exact task breakdown were not available; personal contribution is marked for confirmation.",
      approach: [
        "The site is structured around intent-led navigation: Buy A Home, Refinance, Today's Rates, Loan Options and Popular Tools, with Apply/phone CTAs persistent in the header.",
        "Loan program pages and tool entry points (pre-qualification letter, refinance analysis, payment calculator, rate quote) give visitors a self-serve path before speaking to an advisor.",
        "Team/about/reviews/contact pages support trust and provide direct advisor contact.",
      ],
      featureGroups: [
        {
          title: "Service paths & navigation",
          items: [
            "Primary journeys for home purchase, refinance and debt consolidation",
            "Loan options menu: 30-year fixed, ARM, FHA, VA, jumbo, 203K, USDA, reverse mortgage",
            "Today's Rates and Popular Tools entry points",
          ],
        },
        {
          title: "Tools & conversion",
          items: [
            "Payment calculator page and tool funnels (pre-qualification, refinance analysis, rate comparison)",
            "Apply-online and contact/phone CTAs (305) 686-0200",
            "Lead capture form for loan type selection",
          ],
        },
        {
          title: "Trust & credibility",
          items: [
            "About Sunlight Mortgage, Our Team and Reviews pages",
            "Licensing/NMLS disclosure and privacy/compliance links in footer",
            "Customer testimonial highlight on homepage",
          ],
        },
        {
          title: "Responsive delivery",
          items: [
            "Responsive WordPress layouts for service, tool and contact pages",
            "Clear mobile access to call/apply actions",
          ],
        },
      ],
      liveTech: [
        "WordPress site (live-site structure and wp-content/theme assets observed)",
        "LeadPops-style mortgage funnel/tool integrations linked from tools and rates CTAs",
        "Standard WordPress pages for loan programs, about/team/reviews and contact",
      ],
      personalTechNote:
        "The stack above is observed from the live site. My exact personal contribution (theme setup, page build, tool integration, content, or maintenance) is not evidenced in this repository and needs confirmation.",
      implementationNotes: [
        "Intent routing: buy/refinance/debt-consolidation paths reduce choice overload for first-time visitors.",
        "Tool funnel integration: external/embedded tool flows must stay connected to the main site navigation and CTAs.",
        "Compliance visibility: NMLS/licensing and privacy disclosures are surfaced in the footer for a regulated service.",
      ],
      deliverables: [
        "Service-led mortgage website with buy/refinance/loan-option structure and advisor contact paths.",
        "Tool entry points for payment calculation, pre-qualification, refinance analysis and rate comparison.",
        "No traffic, lead or conversion metrics claimed; outcomes not available.",
      ],
      gallery: [
        {
          src: "/images/case-studies/sunlight-mortgage.jpg",
          alt: "Sunlight Mortgage Florida homepage screenshot",
          caption: "Live homepage capture (Florida, sunlight-mortgage.com).",
        },
      ],
      liveLinks: [
        { label: "Live homepage", href: "https://sunlight-mortgage.com/" },
        { label: "Buy a home", href: "https://sunlight-mortgage.com/buy/" },
        { label: "Refinance", href: "https://sunlight-mortgage.com/refinance/" },
        { label: "Payment calculator", href: "https://sunlight-mortgage.com/mortgage-calculator/" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] My exact contribution (full build vs customization/maintenance) and timeline.",
        "[NEEDS CONFIRMATION] Whether mortgage tool/funnel integrations were implemented by me.",
        "[NEEDS CONFIRMATION] Any measured outcomes (leads, conversion, traffic).",
      ],
    },
  },
  {
    name: "Sonali Bazar",
    slug: "sonali-bazar",
    sector: "WooCommerce retail",
    category: "Retail",
    url: "https://sonalibazar.com",
    domain: "sonalibazar.com",
    image: "/images/sonali-bazar.webp",
    alt: "Sonali Bazar online store homepage and product catalogue",
    coverLabel: "WOOCOMMERCE RETAIL",
    challenge:
      "A high-volume product range needed to feel easy to browse, with less friction between finding an item and completing checkout.",
    solution:
      "A WooCommerce storefront built around catalogue structure, dynamic product discovery and a streamlined path to purchase.",
    specs: ["WooCommerce", "Complex product catalogues", "Dynamic filtering", "Fast checkout"],
    impact:
      "The agency gains a capable commerce build partner while keeping its focus on the client, the brief and the wider campaign.",
    caseStudy: {
      headline: "Making a Large Product Catalogue Easy to Shop",
      seoTitle: "Sonali Bazar WooCommerce Store | WordPress Portfolio — Mohammad Risad",
      seoDescription:
        "WordPress/WooCommerce case study: Sonali Bazar — category-led retail storefront with product catalogue, offers, cart/wishlist flows and mobile-friendly shopping.",
      industry: "Retail · eCommerce",
      country: "Bangladesh",
      projectCategory: "WooCommerce storefront",
      role: "WordPress / WooCommerce Developer — contribution scope to be confirmed",
      overview: [
        "Sonali Bazar is an eCommerce store offering household and personal-care products including tissue, paper, cleaning, grooming, water filters and more.",
        "The site is built to help shoppers browse categories, view offers, and move from product discovery to cart/checkout with minimal friction.",
      ],
      challengePoints: [
        "A broad catalogue across many categories needs clear navigation and product discovery.",
        "Promotional offers and pricing need to be visible without cluttering the shopping flow.",
        "Shoppers expect familiar eCommerce actions: search, wishlist, compare, cart, account and checkout.",
        "The store must remain usable on mobile for everyday retail customers.",
      ],
      challengeNote:
        "Observed from the live store. Original brief and my exact contribution are not evidenced in this repo; marked for confirmation.",
      approach: [
        "Category-first navigation (Personal Care & Grooming, Home Cleaning, Paper, Tissue, Aluminium Foil, etc.) structures the catalogue for fast browsing.",
        "WooCommerce product cards expose price/offer, quick view, wishlist/compare and add-to-cart actions to shorten the purchase path.",
        "Standard store pages (shop, cart, wishlist, compare, my account, blog/contact) support the full retail journey.",
      ],
      featureGroups: [
        { title: "Catalogue & categories", items: ["Category landing blocks with product counts", "Product collections (Special Offer, featured categories like Paper/Tissue/Water Filter)", "Search and category browsing"] },
        { title: "Commerce flows", items: ["WooCommerce product cards with sale pricing", "Add to cart, wishlist, compare and quick view actions", "Cart and account/login flows"] },
        { title: "Content & trust", items: ["Homepage promotional sections and branded category imagery", "Blog and policy/contact links in footer", "Social/contact information"] },
        { title: "Responsive shopping", items: ["Mobile-friendly storefront layout", "Accessible product imagery and clear CTAs"] },
      ],
      liveTech: ["WordPress + WooCommerce storefront (live site /product-category/ and cart endpoints)", "WoodMart theme assets observed in markup", "Standard WooCommerce cart/wishlist/compare patterns"],
      personalTechNote:
        "Tech observed on the live site. My exact contribution (theme customization, WooCommerce setup, catalogue structure, performance or maintenance) needs confirmation.",
      implementationNotes: [
        "Category taxonomy keeps a mixed FMCG catalogue scannable.",
        "Sale/offer presentation needs to stay consistent across product cards and category pages.",
      ],
      deliverables: [
        "WooCommerce retail storefront with category-led catalogue and shopping flows.",
        "No revenue/conversion metrics claimed.",
      ],
      gallery: [
        { src: "/images/case-studies/sonali-bazar.jpg", alt: "Sonali Bazar homepage screenshot", caption: "Live homepage capture (sonalibazar.com)." },
      ],
      liveLinks: [
        { label: "Live store", href: "https://sonalibazar.com/" },
        { label: "Personal care category", href: "https://sonalibazar.com/product-category/personal-care-grooming/" },
        { label: "Home cleaning category", href: "https://sonalibazar.com/product-category/home-cleaning-products/" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] My exact WooCommerce/theme contribution and timeline.",
        "[NEEDS CONFIRMATION] Any custom filtering/catalogue logic implemented by me.",
        "[NEEDS CONFIRMATION] Measured outcomes (sales, conversion, speed).",
      ],
    },
  },
  {
    name: "Red Mermaid",
    slug: "red-mermaid",
    sector: "International wholesale",
    category: "Wholesale",
    url: "https://redmermaid.com.au",
    domain: "redmermaid.com.au",
    image: "/images/red-mermaid.webp",
    alt: "Red Mermaid seafood wholesale homepage with its product range and navigation",
    coverLabel: "INTERNATIONAL WHOLESALE",
    challenge:
      "An international B2B brand needed to present its product range clearly and support future content and search growth.",
    solution:
      "A structured WordPress platform with custom content groupings, clear product navigation and semantic page markup.",
    specs: ["Custom post structures", "Semantic HTML", "SEO-ready markup", "Responsive WordPress"],
    impact:
      "A cohesive wholesale presence the agency can confidently present under its own brand, without adding internal build pressure.",
    caseStudy: {
      headline: "A Global Seafood Brand Presented with Clarity",
      seoTitle: "Red Mermaid Seafood Website | WordPress Portfolio — Mohammad Risad",
      seoDescription:
        "WordPress case study: Red Mermaid (Australia) — wholesale seafood website with product-range navigation, certifications, recipes and B2B contact paths.",
      industry: "Food & beverage · Seafood wholesale",
      country: "Australia (global supply)",
      projectCategory: "Corporate website · Wholesale product catalogue",
      role: "WordPress / Web Developer — contribution scope to be confirmed",
      overview: [
        "Red Mermaid is an Australian seafood business (founded 2012) supplying premium seafood products with a global sourcing network.",
        "The website presents the brand story, product ranges, quality certifications, recipes and contact/distributor pathways for B2B customers.",
      ],
      challengePoints: [
        "A large product range (prawns, crab, lobster, squid, cuttlefish, octopus, clams, fish, food service, chilled produce) must be navigable for buyers.",
        "Quality and compliance signals (HACCP, Halal, ASC, MSC) need prominence for wholesale trust.",
        "The site must communicate global reach and full supply-chain capability while staying easy to scan.",
        "Buyers need clear contact/distributor enquiry routes.",
      ],
      challengeNote:
        "Observed from the live site. Original brief and my exact contribution are not evidenced in this repo; marked for confirmation.",
      approach: [
        "The homepage uses anchored sections (Our Story, Our Roots, Services, Product Range, Recipe Hub, FAQs, Contact) for a long-form but navigable B2B story.",
        "Product ranges are grouped by type with dedicated product detail pages, supporting catalogue depth without a flat list.",
        "Certifications, vision/purpose, and global reach sections build credibility; recipes add content depth and engagement.",
      ],
      featureGroups: [
        { title: "Brand & credibility", items: ["Vision/purpose, foods overview, beginnings/brands sections", "Quality assurance with HACCP/Halal/ASC/MSC certifications", "Global sourcing/supply-chain messaging"] },
        { title: "Product catalogue", items: ["Grouped ranges: seafood, food service, fresh chilled produce", "Deep product taxonomy (crab, prawns, squid, fish, lobster, octopus etc.) with detail pages", "Product imagery and descriptions"] },
        { title: "Engagement & support", items: ["Recipe hub with recipe detail pages", "FAQ section for distributor/import/order questions", "Contact details and enquiry form/map"] },
        { title: "Responsive B2B UX", items: ["Responsive layouts and anchored navigation", "Clear contact phone/email and distributor CTA"] },
      ],
      liveTech: ["Custom web stack observed (PHP/Laravel-style routes and /uploads/ asset structure on live site)", "Responsive front-end with structured product/recipe content", "Semantic content sections and media assets"],
      personalTechNote:
        "Tech observed from live site behavior/markup patterns; this may not be a standard WordPress theme. My exact contribution needs confirmation.",
      implementationNotes: [
        "Large taxonomy needs grouped navigation to avoid overwhelming buyers.",
        "Certification proof links and product detail pages support B2B due diligence.",
      ],
      deliverables: ["Wholesale seafood website with structured product range, certifications, recipes and contact paths.", "No lead/traffic metrics claimed."],
      gallery: [{ src: "/images/case-studies/red-mermaid.jpg", alt: "Red Mermaid homepage screenshot", caption: "Live homepage capture (redmermaid.com.au)." }],
      liveLinks: [
        { label: "Live site", href: "https://redmermaid.com.au/" },
        { label: "Product range", href: "https://redmermaid.com.au/#products-area" },
        { label: "Recipes", href: "https://redmermaid.com.au/recipes" },
        { label: "Contact", href: "https://redmermaid.com.au/#contact" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] My exact contribution and whether this was WordPress or custom PHP/Laravel work.",
        "[NEEDS CONFIRMATION] Product/recipe CMS implementation ownership.",
        "[NEEDS CONFIRMATION] Measured outcomes.",
      ],
    },
  },
  {
    name: "ApplyPoint",
    slug: "applypoint",
    sector: "Education & consultancy",
    category: "Education",
    url: "https://applypoint.org",
    domain: "applypoint.org",
    image: "/images/applypoint.webp",
    alt: "ApplyPoint education consultancy homepage and study application messaging",
    coverLabel: "EDUCATION & CONSULTANCY",
    challenge:
      "Prospective students needed a more direct route from exploring study options to starting an application conversation.",
    solution:
      "A focused WordPress journey with multi-step application enquiries, service-led page structure and performance-minded delivery.",
    specs: [
      "Multi-step inquiry funnel",
      "Custom WordPress",
      "Mobile-first journeys",
      "Performance-minded build",
    ],
    impact:
      "A reliable production partner helps the agency move from approved direction to a finished client experience with less handoff friction.",
    caseStudy: {
      headline: "A Clear Path from Study Dreams to Application",
      seoTitle: "ApplyPoint Education Consultancy Website | Portfolio — Mohammad Risad",
      seoDescription:
        "Case study: ApplyPoint — education and visa consultancy website with country-led study paths, service structure and enquiry/contact flows. Personal contribution marked for confirmation.",
      industry: "Education · Study abroad & consultancy",
      country: "Bangladesh (international services)",
      projectCategory: "Consultancy website · Lead generation",
      role: "Web Developer — contribution scope to be confirmed",
      overview: [
        "ApplyPoint is a consultancy firm helping clients with study abroad, work, migration, citizenship and related visa services.",
        "The website presents destination countries and services so prospective students can explore options and start a consultation or contact conversation.",
      ],
      challengePoints: [
        "Prospective students need to find the right country/program path quickly among many destinations.",
        "Service categories (visit, study, work, invest, sponsorship, migration, citizenship) must be easy to scan.",
        "Trust signals — experience, partner institutions, country coverage and satisfaction — need to support enquiries.",
        "Contact/consultation CTAs must be visible for users ready to apply.",
      ],
      challengeNote:
        "Observed from the live site. Original brief and my exact contribution are not evidenced in this repo; marked for confirmation.",
      approach: [
        "Country-led navigation (USA, UK, Canada, Ireland, Australia, Hungary, Lithuania, Malaysia, China, South Korea and more) organizes study options.",
        "Service cards separate study/work/migration/citizenship journeys, with a clear contact CTA and phone/email details.",
        "Stats and partner-institution logos provide credibility for prospective applicants.",
      ],
      featureGroups: [
        { title: "Destination & service structure", items: ["Study destinations by country with dedicated pages", "Service categories: visit, study, work, invest, sponsorship, migration, citizenship", "Citizenship-by-investment country pages"] },
        { title: "Lead generation", items: ["Contact page and consultation CTAs", "Phone/email and office details in header/footer", "Application-oriented messaging"] },
        { title: "Trust signals", items: ["Countries/partner institutions/program counts and satisfaction stats", "Partner university logo strip", "About/company profile content"] },
        { title: "Responsive UX", items: ["Mobile-friendly navigation and content layout", "Clear CTA placement"] },
      ],
      liveTech: ["PHP/Laravel-style application observed (X-Powered-By PHP, Laravel session cookies on live site)", "Server-rendered pages with structured country/service routes", "Responsive front-end"],
      personalTechNote:
        "Tech observed from live response headers/structure; not a WordPress install. My exact contribution (front-end, templates, CMS, maintenance) needs confirmation.",
      implementationNotes: ["Country/service taxonomy supports many destinations without burying key CTAs.", "Contact paths need to remain consistent across country pages."],
      deliverables: ["Consultancy website with country-led study/service structure and enquiry paths.", "No lead/conversion metrics claimed."],
      gallery: [{ src: "/images/case-studies/applypoint.jpg", alt: "ApplyPoint homepage screenshot", caption: "Live homepage capture (applypoint.org)." }],
      liveLinks: [
        { label: "Live site", href: "https://applypoint.org/" },
        { label: "Study destinations", href: "https://applypoint.org/study" },
        { label: "Contact", href: "https://applypoint.org/contact" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] My exact contribution and stack ownership (appears PHP/Laravel, not WordPress).",
        "[NEEDS CONFIRMATION] Whether I implemented the inquiry funnel/forms.",
        "[NEEDS CONFIRMATION] Timeline and measured outcomes.",
      ],
    },
  },
  {
    name: "Perfume Chemical",
    slug: "perfume-chemical",
    sector: "B2B chemical & perfume supply",
    category: "B2B",
    url: "https://perfumechemical.com/",
    domain: "perfumechemical.com",
    image: "/images/perfume-chemical.webp",
    alt: "Perfume Chemical Industries homepage with product categories and brand slider",
    coverLabel: "B2B CHEMICAL & PERFUME SUPPLY",
    challenge:
      "Trade buyers need a clear way to understand a specialist chemical and fragrance supply business.",
    solution:
      "A product-focused WordPress presentation that keeps the business offering and key information easy to scan.",
    specs: [
      "Custom WordPress",
      "B2B content structure",
      "Product-focused navigation",
      "Accessible markup",
    ],
    impact:
      "A considered supplier website gives the agency a clear, reviewable handoff for a specialist business.",
    caseStudy: {
      headline: "A Product-Led Presence for Chemical & Fragrance Supply",
      seoTitle: "Perfume Chemical Industries Website | WordPress Portfolio — Mohammad Risad",
      seoDescription:
        "WordPress/WooCommerce case study: Perfume Chemical Industries — product-led corporate and commerce website with category structure, offers and investor/media pages.",
      industry: "Manufacturing · Chemicals, cosmetics & FMCG",
      country: "Bangladesh",
      projectCategory: "Corporate website · Product catalogue / eCommerce",
      role: "WordPress / WooCommerce Developer — contribution scope to be confirmed",
      overview: [
        "Perfume Chemical Industries (Manola brand) presents personal care, home cleaning, laundry, fragrance and related products.",
        "The website combines product catalogue commerce with corporate/investor information (about, board/management, reports, share/PSI, media, contact).",
      ],
      challengePoints: [
        "A diverse product range needs category structure for both consumers and trade buyers.",
        "Corporate credibility requires investor relations, reports and company information alongside shopping.",
        "Offers and product pricing must be easy to browse and act on.",
        "The site must support standard eCommerce actions (cart, wishlist, account).",
      ],
      challengeNote:
        "Observed from the live site. Original brief and my exact contribution are not evidenced in this repo; marked for confirmation.",
      approach: [
        "WooCommerce category structure separates Personal Care & Grooming, Laundry & Fabric Care, Home Cleaning, Beauty & Fragrance and special offers.",
        "Corporate navigation exposes About/Board/Mission/Management and Investor Relations/Financial Report/NRC/Share Info/PSI/Media pages.",
        "Product cards support quick view, compare, wishlist and add-to-cart flows.",
      ],
      featureGroups: [
        { title: "Product catalogue", items: ["Category-led product collections and special offers", "WooCommerce product cards with sale pricing and cart actions", "Search, wishlist and account flows"] },
        { title: "Corporate & investor pages", items: ["About, Board of Directors, Mission/Vision/Values, Management team", "Investor relations: notices, annual/financial reports, share info, PSI, NRC report", "Media and contact pages"] },
        { title: "Brand presentation", items: ["Manola brand product imagery and category visuals", "Promotional offer sections and loyalty/combo messaging"] },
        { title: "Responsive delivery", items: ["Responsive WooCommerce storefront layouts", "Mobile navigation and shopping actions"] },
      ],
      liveTech: ["WordPress 6.x + WooCommerce (wp-json and WooCommerce assets observed)", "Elementor present (live markup/assets observed)", "Standard WooCommerce cart/wishlist/compare patterns"],
      personalTechNote:
        "Tech observed on the live site. My exact contribution (theme/Elementor build, WooCommerce setup, corporate pages, maintenance) needs confirmation.",
      implementationNotes: ["Blending corporate/investor content with commerce requires clear navigation separation.", "Product category taxonomy supports both FMCG and brand browsing."],
      deliverables: ["Product-led WordPress/WooCommerce site with corporate and investor information.", "No sales/conversion metrics claimed."],
      gallery: [{ src: "/images/case-studies/perfume-chemical.jpg", alt: "Perfume Chemical Industries homepage screenshot", caption: "Live homepage capture (perfumechemical.com)." }],
      liveLinks: [
        { label: "Live site", href: "https://perfumechemical.com/" },
        { label: "Products", href: "https://perfumechemical.com/product/" },
        { label: "About", href: "https://perfumechemical.com/about-us/" },
        { label: "Contact", href: "https://perfumechemical.com/contact-us/" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] My exact contribution and timeline.",
        "[NEEDS CONFIRMATION] Scope of WooCommerce/corporate-page implementation.",
        "[NEEDS CONFIRMATION] Measured outcomes.",
      ],
    },
  },
  {
    name: "RPL Apartments",
    slug: "rpl-apartments",
    sector: "Real estate & property",
    category: "Property",
    image: "/images/rpl-apartments.webp",
    alt: "RPL Apartments real estate and residential property website",
    coverLabel: "REAL ESTATE & PROPERTY",
    challenge:
      "Property information should be easy to navigate for people comparing apartments and locations.",
    solution:
      "A property-led WordPress site with clear page hierarchy and a straightforward route through the offering.",
    specs: [
      "Custom WordPress",
      "Property content structure",
      "Clear page hierarchy",
      "Responsive delivery",
    ],
    impact:
      "The finished site presents property information in a clear format that is straightforward for the agency to hand over.",
    caseStudy: {
      headline: "Property Information Made Easy to Compare",
      seoTitle: "RPL Apartments Property Website | WordPress Portfolio — Mohammad Risad",
      seoDescription:
        "Case study: RPL Apartments — property website with clear hierarchy for apartment and location information. Personal contribution marked for confirmation.",
      industry: "Real estate · Residential property",
      country: "[NEEDS CONFIRMATION]",
      projectCategory: "Property website",
      role: "WordPress / Web Developer — contribution scope to be confirmed",
      overview: [
        "RPL Apartments is a residential property website project presenting apartment and property information for prospective residents/buyers.",
        "The site focuses on making property details easy to scan and compare, with a clear route through the offering.",
      ],
      challengePoints: [
        "Property seekers need to compare apartments, locations and key details quickly.",
        "Information hierarchy must keep property features, visuals and contact/enquiry paths clear.",
        "The site should work well on mobile for on-the-go property browsing.",
      ],
      challengeNote:
        "Limited live public evidence was available for this project (no verified public URL in the portfolio record). Details are based on the portfolio record and available screenshot; contribution needs confirmation.",
      approach: [
        "A property-led page structure organizes the offering into scannable sections with clear hierarchy.",
        "Responsive WordPress layouts support browsing across devices.",
        "Contact/enquiry paths give prospective residents a next step. [NEEDS CONFIRMATION]",
      ],
      featureGroups: [
        { title: "Property presentation", items: ["Property-led content structure", "Clear page hierarchy for apartment/location information", "Visual property presentation"] },
        { title: "User journey", items: ["Scannable sections for comparison", "Contact/enquiry path [NEEDS CONFIRMATION]"] },
        { title: "Responsive delivery", items: ["Responsive WordPress layout", "Mobile-friendly browsing"] },
      ],
      liveTech: ["WordPress (portfolio record; live stack not re-verified)", "Responsive front-end layout"],
      personalTechNote:
        "No live public URL or repo evidence was available to verify the stack or my exact contribution. The notes above are based on the existing portfolio record and need confirmation.",
      implementationNotes: ["Property sites need clear hierarchy so key details are found before contact.", "Image-led presentation should remain fast and readable on mobile."],
      deliverables: ["Property website with clear hierarchy for apartment information.", "No measured outcomes claimed."],
      gallery: [{ src: "/images/rpl-apartments.webp", alt: "RPL Apartments property website screenshot", caption: "Portfolio screenshot (public live URL not confirmed)." }],
      liveLinks: [],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] Public live URL and current status of the site.",
        "[NEEDS CONFIRMATION] My exact contribution, stack and timeline.",
        "[NEEDS CONFIRMATION] Property features, enquiry flow and any measured outcomes.",
      ],
    },
  },
  {
    name: "Glocal",
    slug: "glocal",
    sector: "Immigration & visa services",
    category: "Consultancy",
    url: "https://glocalrc.ca/",
    domain: "glocalrc.ca",
    image: "/images/glocal.webp",
    alt: "Glocal immigration services homepage with study, work and residency navigation",
    coverLabel: "IMMIGRATION SERVICES",
    challenge:
      "An immigration consultancy needs its study, work, residency and citizenship services to read clearly for prospective applicants.",
    solution:
      "A service-led WordPress site with clear navigation across study, work, immigration, entrepreneurship and residency pathways.",
    specs: [
      "Custom WordPress",
      "Service-led structure",
      "Semantic content hierarchy",
      "Accessibility-minded delivery",
    ],
    impact:
      "A structured web presence helps prospective applicants find the right service and start a conversation.",
    caseStudy: {
      headline: "Clear Pathways for Study, Work and Immigration",
      seoTitle: "Glocal Immigration Consultancy Website | Portfolio — Mohammad Risad",
      seoDescription:
        "Case study: Glocal — immigration consultancy website with study, work, immigration, entrepreneurship, citizenship and residency service pathways. Personal contribution marked for confirmation.",
      industry: "Immigration & consultancy",
      country: "Canada / Bangladesh / UAE (multi-office)",
      projectCategory: "Consultancy website · Service pathways",
      role: "Web Developer — contribution scope to be confirmed",
      overview: [
        "Glocal provides study, work, entrepreneurship, immigration and settlement services, with offices/contacts across Canada, Bangladesh and UAE.",
        "The website helps prospective applicants understand pathways (study, work permits, Express Entry/PNP, startup/entrepreneurship, citizenship/residency) and contact the team.",
      ],
      challengePoints: [
        "Immigration services span many programs and countries; users need clear pathways, not dense legal text.",
        "Different audiences (students, workers, entrepreneurs, immigrants) need to self-select quickly.",
        "Trust and legitimacy matter: office locations, contact details and testimonials support confidence.",
        "Calls to action should make appointment/contact easy.",
      ],
      challengeNote:
        "Observed from the live site. Original brief and my exact contribution are not evidenced in this repo; marked for confirmation.",
      approach: [
        "Top-level navigation separates Study, Work, Immigration, Entrepreneurship, Citizenship and Residency, with country/program subpages.",
        "The homepage explains the 5-step process and highlights services, stats and testimonials.",
        "Multiple office locations and contact channels are surfaced for credibility and conversion.",
      ],
      featureGroups: [
        { title: "Service pathways", items: ["Study, Work, Immigration, Entrepreneurship, Citizenship, Residency navigation", "Program pages (Express Entry, CEC, FSTP, PNP, Start-Up Visa, Self-Employed, etc.)", "Country-specific pathways (e.g., Canada)"] },
        { title: "Trust & conversion", items: ["Testimonials and stats (countries/students/institutions/immigrants)", "Multi-office contact details (Bangladesh, Canada, UAE)", "Appointment/contact calls to action"] },
        { title: "Content structure", items: ["5-step process section", "About/mission/vision and team-note sections (per site navigation)", "Institution/partner messaging"] },
        { title: "Responsive UX", items: ["Responsive layout for service content", "Mobile-friendly navigation"] },
      ],
      liveTech: ["PHP/Laravel-style application observed (PHP X-Powered-By, Laravel session cookies)", "Server-rendered service pages with structured routes", "Responsive front-end"],
      personalTechNote:
        "Tech observed from live response headers/structure; not a WordPress install. My exact contribution needs confirmation.",
      implementationNotes: ["Program taxonomy must stay understandable for non-expert applicants.", "Multi-office contact details need to be consistent and prominent."],
      deliverables: ["Service-pathway consultancy website with program pages and contact/appointment CTAs.", "No lead/conversion metrics claimed."],
      gallery: [{ src: "/images/case-studies/glocal.jpg", alt: "Glocal homepage screenshot", caption: "Live homepage capture (glocalrc.ca)." }],
      liveLinks: [
        { label: "Live site", href: "https://glocalrc.ca/" },
        { label: "Study", href: "https://glocalrc.ca/study" },
        { label: "Immigration", href: "https://glocalrc.ca/immigration" },
        { label: "About", href: "https://glocalrc.ca/about" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] My exact contribution and stack ownership (appears PHP/Laravel, not WordPress).",
        "[NEEDS CONFIRMATION] Which pages/features I implemented vs maintained.",
        "[NEEDS CONFIRMATION] Timeline and measured outcomes.",
      ],
    },
  },
  {
    name: "Bideshe Jabo",
    slug: "bideshe-jabo",
    sector: "Consultancy",
    category: "Consultancy",
    url: "https://www.bideshejabo.com",
    domain: "bideshejabo.com",
    image: "/images/bideshe-jabo.webp",
    alt: "Bideshe Jabo consultancy website",
    coverLabel: "CONSULTANCY",
    challenge:
      "Consultancy services need to be presented in a way that helps prospective clients find the information they need.",
    solution:
      "A focused WordPress build with a service-first content structure and a clear path through the site.",
    specs: [
      "Custom WordPress",
      "Consultancy content structure",
      "Clear navigation",
      "Responsive delivery",
    ],
    impact: "The agency receives a clear, maintainable site that is ready for review and handover.",
    caseStudy: {
      headline: "Helping Job Seekers Find the Right Overseas Path",
      seoTitle: "Bideshe Jabo Consultancy Website | Portfolio — Mohammad Risad",
      seoDescription:
        "Case study: Bideshe Jabo — overseas job/consultancy website with job search, CV upload, service information and contact flows. Personal contribution marked for confirmation.",
      industry: "Recruitment & overseas consultancy",
      country: "Bangladesh (international placement)",
      projectCategory: "Consultancy website · Job/search & lead capture",
      role: "Web Developer — contribution scope to be confirmed",
      overview: [
        "Bideshe Jabo (\"বিদেশে যাবো\") is a Bengali-language consultancy platform focused on overseas jobs and travel/visa assistance.",
        "The site helps users search jobs by country/category, learn about services, upload a CV and contact the team for free consultation.",
      ],
      challengePoints: [
        "Job seekers need a simple way to search opportunities by country and category.",
        "Users may not find a matching job immediately, so CV upload/lead capture is important.",
        "Trust and clarity are needed for visa/application assistance services.",
        "The experience must be accessible in Bengali with clear contact options.",
      ],
      challengeNote:
        "Observed from the live site. Original brief and my exact contribution are not evidenced in this repo; marked for confirmation.",
      approach: [
        "Homepage centers on job search (country/category) with a fallback CV upload CTA when no suitable job is found.",
        "Service messaging explains job assistance, visa application support and immigration advice.",
        "Contact/consultation CTAs and office/contact details support lead capture.",
      ],
      featureGroups: [
        { title: "Job discovery", items: ["Job search by country and category", "Recent jobs/career listing section", "CV upload flow for unmatched candidates"] },
        { title: "Service & trust", items: ["Why-choose-us/service points (job assistance, visa support, immigration advice)", "About, blog and contact pages", "Free consultation CTA"] },
        { title: "Localization & contact", items: ["Bengali-first content with language switcher", "Phone/email/office address and social links"] },
        { title: "Responsive UX", items: ["Mobile-friendly layout", "Clear CTAs for search/upload/contact"] },
      ],
      liveTech: ["PHP/Laravel-style application observed (PHP X-Powered-By, Laravel session cookies)", "Server-rendered pages with routes for career/blog/contact/cv-upload", "Responsive front-end"],
      personalTechNote:
        "Tech observed from live response headers/structure; not a WordPress install. My exact contribution needs confirmation.",
      implementationNotes: ["Search + CV-upload fallback captures both matched and unmatched job seekers.", "Bengali content and clear CTAs reduce friction for the target audience."],
      deliverables: ["Overseas job/consultancy website with search, CV upload and contact flows.", "No lead/conversion metrics claimed."],
      gallery: [{ src: "/images/case-studies/bideshe-jabo.jpg", alt: "Bideshe Jabo homepage screenshot", caption: "Live homepage capture (bideshejabo.com)." }],
      liveLinks: [
        { label: "Live site", href: "https://www.bideshejabo.com/" },
        { label: "Career/jobs", href: "https://www.bideshejabo.com/career" },
        { label: "CV upload", href: "https://www.bideshejabo.com/cv-upload" },
        { label: "Contact", href: "https://www.bideshejabo.com/contact" },
      ],
      needsConfirmation: [
        "[NEEDS CONFIRMATION] My exact contribution and stack ownership (appears PHP/Laravel, not WordPress).",
        "[NEEDS CONFIRMATION] Job search/CV upload implementation ownership.",
        "[NEEDS CONFIRMATION] Timeline and measured outcomes.",
      ],
    },
  },
];

export const allProjects = [...featuredProjects, ...archiveProjects];

export function filterArchiveProjects(activeFilter: ArchiveFilter): PortfolioProject[] {
  if (activeFilter === "All projects") return archiveProjects;

  return archiveProjects.filter((project) => project.category === activeFilter);
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return allProjects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: PortfolioProject, limit = 3): PortfolioProject[] {
  const others = allProjects.filter((item) => item.slug !== project.slug);
  const sameCategory = project.category
    ? others.filter((item) => item.category === project.category)
    : [];
  const remaining = others.filter((item) => !sameCategory.includes(item));

  return [...sameCategory, ...remaining].slice(0, limit);
}

export function getAdjacentProjects(slug: string): {
  previous?: PortfolioProject;
  next?: PortfolioProject;
} {
  const index = allProjects.findIndex((project) => project.slug === slug);

  if (index === -1) return {};

  const adjacent: { previous?: PortfolioProject; next?: PortfolioProject } = {};
  const previous = index > 0 ? allProjects[index - 1] : undefined;
  const next = index < allProjects.length - 1 ? allProjects[index + 1] : undefined;

  if (previous) adjacent.previous = previous;
  if (next) adjacent.next = next;

  return adjacent;
}
