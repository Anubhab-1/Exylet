import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";
import { brandConfig } from "@/lib/config/brand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore EXYLET web design, development, e-commerce, landing page, SEO, and website maintenance services.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Services | ${brandConfig.name}`,
    description:
      "Explore EXYLET web design, development, e-commerce, landing page, SEO, and website maintenance services.",
    url: "/services",
    images: [{ url: brandConfig.logo.src, alt: brandConfig.logo.alt }],
  },
};

export default function ServicesPage() {
  return <RoutePlaceholder title="Services" routePath="/services" />;
}
