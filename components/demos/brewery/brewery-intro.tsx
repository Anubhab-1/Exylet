import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { breweryData } from "@/lib/data/brewery";

/**
 * Editorial split brand introduction on #252923 background.
 */
export function BreweryIntro() {
  const { intro } = breweryData;

  return (
    <section
      id="foundry-story"
      aria-labelledby="foundry-story-heading"
      className="border-y border-[#F1EBDD]/10 bg-[#252923] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B66B43]">
              {intro.eyebrow}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="foundry-story-heading"
              className="mt-4 font-[family-name:var(--font-condensed)] text-4xl font-bold leading-[0.98] tracking-tight uppercase text-[#F1EBDD] sm:text-5xl lg:text-6xl"
            >
              {intro.headline}
            </h2>
          </FadeIn>

          <FadeIn inView delay={0.18} yOffset={12}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#F1EBDD]/80 sm:text-lg">
              {intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </FadeIn>

          <FadeIn inView delay={0.24} yOffset={10}>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#F1EBDD]/15 pt-6">
              {intro.pillars.map((pillar) => (
                <div key={pillar} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 bg-[#D99A43]"
                  />
                  <span className="text-sm font-semibold tracking-wide text-[#F1EBDD]">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-5">
          <FadeIn inView delay={0.14} yOffset={14}>
            <div className="relative aspect-[4/5] overflow-hidden border border-[#F1EBDD]/15 bg-[#171916]">
              <Image
                src={intro.imageSrc}
                alt={intro.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
