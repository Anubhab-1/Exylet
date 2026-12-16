import { ConstructionApproach } from "@/components/demos/construction/construction-approach";
import { ConstructionContact } from "@/components/demos/construction/construction-contact";
import { ConstructionFooter } from "@/components/demos/construction/construction-footer";
import { ConstructionHero } from "@/components/demos/construction/construction-hero";
import { ConstructionIntro } from "@/components/demos/construction/construction-intro";
import { ConstructionMaterials } from "@/components/demos/construction/construction-materials";
import { ConstructionNavbar } from "@/components/demos/construction/construction-navbar";
import { ConstructionProcess } from "@/components/demos/construction/construction-process";
import { ConstructionProjects } from "@/components/demos/construction/construction-projects";
import { ConstructionServices } from "@/components/demos/construction/construction-services";
import { ConstructionWhy } from "@/components/demos/construction/construction-why";

export default function ConstructionDemoPage() {
  return (
    <>
      <ConstructionNavbar />
      <main className="flex-1">
        <ConstructionHero />
        <ConstructionIntro />
        <ConstructionServices />
        <ConstructionProjects />
        <ConstructionApproach />
        <ConstructionProcess />
        <ConstructionMaterials />
        <ConstructionWhy />
        <ConstructionContact />
      </main>
      <ConstructionFooter />
    </>
  );
}
