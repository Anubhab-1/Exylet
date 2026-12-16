import { BreweryBrews } from "@/components/demos/brewery/brewery-brews";
import { BreweryFooter } from "@/components/demos/brewery/brewery-footer";
import { BreweryGallery } from "@/components/demos/brewery/brewery-gallery";
import { BreweryHero } from "@/components/demos/brewery/brewery-hero";
import { BreweryIntro } from "@/components/demos/brewery/brewery-intro";
import { BreweryJournal } from "@/components/demos/brewery/brewery-journal";
import { BreweryNavbar } from "@/components/demos/brewery/brewery-navbar";
import { BreweryPhilosophy } from "@/components/demos/brewery/brewery-philosophy";
import { BreweryProcess } from "@/components/demos/brewery/brewery-process";
import { BreweryVisit } from "@/components/demos/brewery/brewery-visit";

export default function BreweryDemoPage() {
  return (
    <>
      <BreweryNavbar />
      <main className="flex-1">
        <BreweryHero />
        <BreweryIntro />
        <BreweryBrews />
        <BreweryPhilosophy />
        <BreweryProcess />
        <BreweryGallery />
        <BreweryJournal />
        <BreweryVisit />
      </main>
      <BreweryFooter />
    </>
  );
}
