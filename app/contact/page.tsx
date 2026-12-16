import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ContactSection } from "@/components/sections/contact-section";
import { ProcessSection } from "@/components/sections/process-section";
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
      <PageHeader
        compact
        breadcrumb="Contact"
        eyebrow="START A PROJECT"
        title="Tell us what you're building."
        description="Share a few details about your business, goals, and timeline to start a conversation."
        tag="INQUIRY // DIRECT"
      />
      <ContactSection />
      <ProcessSection />
    </main>
  );
}
