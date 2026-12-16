import { brandConfig, type NavItem } from "@/lib/config/brand";

export interface FooterData {
  readonly headline: string;
  readonly companyLinks: readonly NavItem[];
  readonly serviceLinks: readonly NavItem[];
  readonly demoLinks: readonly NavItem[];
  readonly contactPlaceholders: readonly {
    readonly label: string;
    readonly value: string;
  }[];
  readonly socialPlaceholders: readonly string[];
  readonly backToTopLabel: string;
  readonly copyrightNotice: string;
}

export const footerData: FooterData = {
  headline: "LET'S BUILD SOMETHING REMARKABLE.",
  companyLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Our Work", href: "/#work" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ],
  serviceLinks: [
    { label: "Business Websites", href: "/#services" },
    { label: "E-commerce", href: "/#services" },
    { label: "Landing Pages", href: "/#services" },
    { label: "Website Redesign", href: "/#services" },
    { label: "Maintenance & SEO", href: "/#services" },
  ],
  demoLinks: brandConfig.demoRoutes.map((demo) => ({
    label: demo.title,
    href: demo.href,
  })),
  contactPlaceholders: [
    { label: "Email", value: "Email to be configured" },
    { label: "Location", value: "Studio location pending" },
  ],
  socialPlaceholders: ["LinkedIn (pending)", "Instagram (pending)", "GitHub (pending)"],
  backToTopLabel: "Back to top",
  copyrightNotice: `© ${new Date().getFullYear()} ${brandConfig.legalName}. All rights reserved.`,
} as const;
