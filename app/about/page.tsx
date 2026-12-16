import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { AboutSection } from "@/components/sections/about-section";
import { CommitmentSection } from "@/components/sections/commitment-section";
import { ContactSection } from "@/components/sections/contact-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";
import { brandConfig } from "@/lib/config/brand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about EXYLET, an independent web design and development studio focused on thoughtful digital experiences.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${brandConfig.name}`,
    description:
      "Learn about EXYLET, an independent web design and development studio focused on thoughtful digital experiences.",
    url: "/about",
    images: [{ url: brandConfig.logo.src, alt: brandConfig.logo.alt }],
  },
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHeader
        breadcrumb="About"
        eyebrow="ABOUT EXYLET"
        title="Thoughtful web design, built around real businesses."
        description="An independent web design and development studio helping businesses build a stronger, more intentional presence online."
        tag="STUDIO // 01"
      />
      <AboutSection />
      <CommitmentSection />
      <WhyChooseSection />
      <ContactSection />
    </main>
  );
}
