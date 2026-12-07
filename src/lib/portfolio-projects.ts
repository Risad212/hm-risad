import applypointSite from "@/assets/applypoint-site.png.asset.json";
import bidesheJaboSite from "@/assets/bideshe-jabo.png.asset.json";
import homeingtonSite from "@/assets/homeington-site.png.asset.json";
import redMermaidSite from "@/assets/red-mermaid-site.png.asset.json";
import rplApartmentsSite from "@/assets/rpl-apartments.webp.asset.json";
import sonaliBazarSite from "@/assets/sonali-bazar-case.png.asset.json";

export interface PortfolioProject {
  name: string;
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
}

export const archiveCategories = [
  "Wholesale",
  "Education",
  "B2B",
  "Property",
  "Logistics",
  "Consultancy",
] as const;

export type ArchiveCategory = (typeof archiveCategories)[number];
export const archiveFilters = ["All projects", ...archiveCategories] as const;
export type ArchiveFilter = (typeof archiveFilters)[number];

export const featuredProjects: PortfolioProject[] = [
  {
    name: "Sunlight Mortgage",
    sector: "Mortgage services",
    url: "https://sunlight-mortgage.com/",
    domain: "sunlight-mortgage.com",
    coverLabel: "MORTGAGE SERVICES",
    challenge:
      "Homebuyers and homeowners need to understand their options and find a clear path to the right mortgage advisor.",
    solution:
      "A WordPress experience organized around buying, refinancing, loan options, advisor profiles and direct application paths.",
    specs: ["WordPress", "Mortgage service structure", "Advisor profiles", "Application paths"],
    impact:
      "A clear, client-ready website helps visitors find relevant services and see how to take the next step.",
  },
  {
    name: "DocAid",
    sector: "Healthcare & clinic",
    coverLabel: "HEALTHCARE · CLINIC",
    challenge:
      "Healthcare and clinic information needs to feel clear, trustworthy, and easy for visitors to navigate.",
    solution:
      "A WordPress project focused on presenting clinic information with a straightforward, accessible content structure.",
    specs: ["WordPress", "Healthcare / clinic", "Service-led structure", "Accessibility-minded content"],
    impact:
      "A calm, organized presentation gives agency teams a clear foundation to review and hand over.",
  },
  {
    name: "Sonali Bazar",
    sector: "WooCommerce retail",
    url: "https://sonalibazar.com",
    domain: "sonalibazar.com",
    image: sonaliBazarSite.url,
    alt: "Sonali Bazar online store homepage and product catalogue",
    coverLabel: "WOOCOMMERCE RETAIL",
    challenge:
      "A high-volume product range needed to feel easy to browse, with less friction between finding an item and completing checkout.",
    solution:
      "A WooCommerce storefront built around catalogue structure, dynamic product discovery and a streamlined path to purchase.",
    specs: ["WooCommerce", "Complex product catalogues", "Dynamic filtering", "Fast checkout"],
    impact:
      "The agency gains a capable commerce build partner while keeping its focus on the client, the brief and the wider campaign.",
  },
];

export const archiveProjects: PortfolioProject[] = [
  {
    name: "Red Mermaid",
    sector: "International wholesale",
    category: "Wholesale",
    url: "https://redmermaid.com.au",
    domain: "redmermaid.com.au",
    image: redMermaidSite.url,
    alt: "Red Mermaid seafood wholesale homepage with its product range and navigation",
    coverLabel: "INTERNATIONAL WHOLESALE",
    challenge:
      "An international B2B brand needed to present its product range clearly and support future content and search growth.",
    solution:
      "A structured WordPress platform with custom content groupings, clear product navigation and semantic page markup.",
    specs: ["Custom post structures", "Semantic HTML", "SEO-ready markup", "Responsive WordPress"],
    impact:
      "A cohesive wholesale presence the agency can confidently present under its own brand, without adding internal build pressure.",
  },
  {
    name: "ApplyPoint",
    sector: "Education & consultancy",
    category: "Education",
    url: "https://applypoint.org",
    domain: "applypoint.org",
    image: applypointSite.url,
    alt: "ApplyPoint education consultancy homepage and study application messaging",
    coverLabel: "EDUCATION & CONSULTANCY",
    challenge:
      "Prospective students needed a more direct route from exploring study options to starting an application conversation.",
    solution:
      "A focused WordPress journey with multi-step application enquiries, service-led page structure and performance-minded delivery.",
    specs: ["Multi-step inquiry funnel", "Custom WordPress", "Mobile-first journeys", "Performance-minded build"],
    impact:
      "A reliable production partner helps the agency move from approved direction to a finished client experience with less handoff friction.",
  },
  {
    name: "Perfume Chemical",
    sector: "B2B chemical & perfume supply",
    category: "B2B",
    coverLabel: "B2B CHEMICAL & PERFUME SUPPLY",
    challenge:
      "Trade buyers need a clear way to understand a specialist chemical and fragrance supply business.",
    solution:
      "A product-focused WordPress presentation that keeps the business offering and key information easy to scan.",
    specs: ["Custom WordPress", "B2B content structure", "Product-focused navigation", "Accessible markup"],
    impact:
      "A considered supplier website gives the agency a clear, reviewable handoff for a specialist business.",
  },
  {
    name: "RPL Apartments",
    sector: "Real estate & property",
    category: "Property",
    url: "https://www.rpl-apartments.com",
    domain: "rpl-apartments.com",
    image: rplApartmentsSite.url,
    alt: "RPL Apartments real estate and residential property website",
    coverLabel: "REAL ESTATE & PROPERTY",
    challenge:
      "Property information should be easy to navigate for people comparing apartments and locations.",
    solution:
      "A property-led WordPress site with clear page hierarchy and a straightforward route through the offering.",
    specs: ["Custom WordPress", "Property content structure", "Clear page hierarchy", "Responsive delivery"],
    impact:
      "The finished site presents property information in a clear format that is straightforward for the agency to hand over.",
  },
  {
    name: "Homeington Land Developments",
    sector: "Land development",
    category: "Property",
    url: "https://homeington.com.au/",
    domain: "homeington.com.au",
    image: homeingtonSite.url,
    alt: "Homeington Land Developments homepage with an aerial view of a development site",
    coverLabel: "LAND DEVELOPMENT · AUSTRALIA",
    challenge:
      "A broad mix of land services and active development projects needs to be easy to navigate for landowners and partners.",
    solution:
      "A WordPress and Elementor site organizes service areas, showcases developments and explains the path from planning through delivery.",
    specs: ["WordPress", "Elementor", "Service structure", "Project showcase"],
    impact:
      "Gives visitors a clear overview of services and current developments before they make contact.",
  },
  {
    name: "Glocal",
    sector: "Logistics & supply chain",
    category: "Logistics",
    coverLabel: "LOGISTICS · SUPPLY CHAIN",
    challenge:
      "A logistics and supply chain business needs its services and operating focus to read clearly to business clients.",
    solution:
      "A service-led WordPress presentation that gives the business information a clear, consistent structure.",
    specs: ["Custom WordPress", "Service-led structure", "Semantic content hierarchy", "Accessibility-minded delivery"],
    impact:
      "A structured web presence helps agency teams deliver a focused business site without unnecessary complexity.",
  },
  {
    name: "Bideshe Jabo",
    sector: "Consultancy",
    category: "Consultancy",
    url: "https://www.bideshejabo.com",
    domain: "bideshejabo.com",
    image: bidesheJaboSite.url,
    alt: "Bideshe Jabo consultancy website",
    coverLabel: "CONSULTANCY",
    challenge:
      "Consultancy services need to be presented in a way that helps prospective clients find the information they need.",
    solution:
      "A focused WordPress build with a service-first content structure and a clear path through the site.",
    specs: ["Custom WordPress", "Consultancy content structure", "Clear navigation", "Responsive delivery"],
    impact:
      "The agency receives a clear, maintainable site that is ready for review and handover.",
  },
];

export function filterArchiveProjects(activeFilter: ArchiveFilter): PortfolioProject[] {
  if (activeFilter === "All projects") return archiveProjects;

  return archiveProjects.filter((project) => project.category === activeFilter);
}