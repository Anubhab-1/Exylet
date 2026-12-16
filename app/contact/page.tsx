import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/page-banner";
import { ContactSection } from "@/components/sections/contact-section";
import { brandConfig } from "@/lib/config/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with EXYLET about your website design or development project.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${brandConfig.name}`,
    description:
      "Start a conversation with EXYLET about your website design or development project.",
    url: "/contact",
    images: [{ url: brandConfig.logo.src, alt: brandConfig.logo.alt }],
  },
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageBanner
        breadcrumbLabel="Contact"
        eyebrow="START A PROJECT"
        title="Let's Talk."
        description="Share a few details about your business, goals, and timeline to start a conversation."
      />
      <ContactSection />
    </main>
  );
}
