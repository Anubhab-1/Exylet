import { AboutSection } from "@/components/sections/about-section";
import { CommitmentSection } from "@/components/sections/commitment-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";
import { WorkSection } from "@/components/sections/work-section";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WorkSection />
      <WhyChooseSection />
      <CommitmentSection />
      <ProcessSection />
      <ContactSection />
    </main>
  );
}
