import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/page-banner";
import { CommitmentSection } from "@/components/sections/commitment-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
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
  return (
    <main className="flex-1">
      <PageBanner
        breadcrumbLabel="Services"
        eyebrow="CAPABILITIES & PROCESS"
        title="Services & Craft."
        description="From focused landing pages to complete digital storefronts, explore how we design, build, and support websites for growing businesses."
      />
      <ServicesSection />
      <ProcessSection />
      <CommitmentSection />
      <ContactSection />
    </main>
  );
}
