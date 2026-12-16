import { CafeExperience } from "@/components/demos/cafe/cafe-experience";
import { CafeFooter } from "@/components/demos/cafe/cafe-footer";
import { CafeGallery } from "@/components/demos/cafe/cafe-gallery";
import { CafeHero } from "@/components/demos/cafe/cafe-hero";
import { CafeMenu } from "@/components/demos/cafe/cafe-menu";
import { CafeNavbar } from "@/components/demos/cafe/cafe-navbar";
import { CafeStory } from "@/components/demos/cafe/cafe-story";
import { CafeVisit } from "@/components/demos/cafe/cafe-visit";

export default function CafeDemoPage() {
  return (
    <>
      <CafeNavbar />
      <main className="flex-1">
        <CafeHero />
        <CafeStory />
        <CafeMenu />
        <CafeExperience />
        <CafeGallery />
        <CafeVisit />
      </main>
      <CafeFooter />
    </>
  );
}
