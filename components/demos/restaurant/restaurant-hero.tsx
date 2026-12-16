import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { restaurantData } from "@/lib/data/restaurant";

/**
 * Full-bleed atmospheric editorial hero for Osteria Campo.
 */
export function RestaurantHero() {
  const { hero } = restaurantData;

  return (
    <section
      id="osteria-home"
      aria-labelledby="osteria-hero-heading"
      className="relative overflow-hidden bg-[#2B3A2C] text-[#F7F3EB]"
    >
      {/* Background Atmospheric Dining Photograph */}
      <div className="relative min-h-[560px] w-full sm:min-h-[640px] lg:min-h-[700px]">
        <Image
          src={hero.imageSrc}
          alt={hero.imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2A211B]/90 via-[#2A211B]/50 to-[#2B3A2C]/40"
        />

        <div className="relative z-10 mx-auto flex min-h-[560px] w-full max-w-6xl flex-col justify-end px-4 pt-20 pb-14 sm:min-h-[640px] sm:px-6 sm:pb-20 lg:min-h-[700px] lg:pb-24">
          <div className="max-w-2xl">
            <FadeIn delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E6B89C]">
                {hero.eyebrow}
              </p>
            </FadeIn>

            <FadeIn delay={0.12} yOffset={14}>
              <h1
                id="osteria-hero-heading"
                className="mt-4 font-[family-name:var(--font-cormorant)] text-4xl font-semibold leading-[1.04] tracking-tight text-[#F7F3EB] sm:text-6xl lg:text-[4.25rem]"
              >
                {hero.headline}
              </h1>
            </FadeIn>

            <FadeIn delay={0.2} yOffset={12}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F3EB]/85 sm:text-lg">
                {hero.supportingCopy}
              </p>
            </FadeIn>

            <FadeIn delay={0.26} yOffset={10}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#C15B3E] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#F7F3EB] transition-colors hover:bg-[#a94d32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EB]"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center rounded-sm border border-[#F7F3EB]/45 bg-[#2A211B]/30 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#F7F3EB] backdrop-blur-xs transition-colors hover:border-[#F7F3EB] hover:bg-[#F7F3EB]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EB]"
                >
                  {hero.secondaryCta.label}
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
