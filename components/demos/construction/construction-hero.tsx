import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { constructionData } from "@/lib/data/construction";

/**
 * Full-width architectural hero for Form & Frame.
 */
export function ConstructionHero() {
  const { hero } = constructionData;

  return (
    <section
      id="ff-home"
      aria-labelledby="ff-hero-heading"
      className="bg-[#F5F4EF] pt-8 pb-16 sm:pt-12 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <FadeIn delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C59]">
                {hero.eyebrow}
              </p>
            </FadeIn>

            <FadeIn delay={0.12} yOffset={14}>
              <h1
                id="ff-hero-heading"
                className="mt-4 font-[family-name:var(--font-arch)] text-4xl font-bold leading-[0.98] tracking-tight uppercase text-[#252824] sm:text-6xl lg:text-[4.25rem]"
              >
                {hero.headline}
              </h1>
            </FadeIn>
          </div>

          <div className="lg:col-span-4">
            <FadeIn delay={0.18} yOffset={12}>
              <p className="text-sm leading-relaxed text-[#252824]/80 sm:text-base">
                {hero.supportingCopy}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center gap-2 bg-[#252824] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F4EF] transition-colors hover:bg-[#A47C59]"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center border border-[#252824]/25 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#252824] transition-colors hover:border-[#252824]"
                >
                  {hero.secondaryCta.label}
                </a>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Full-width Architectural Feature Photograph */}
        <FadeIn delay={0.22} yOffset={16}>
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#252824]/15 bg-[#E9E7DF]">
            <Image
              src={hero.imageSrc}
              alt={hero.imageAlt}
              fill
              sizes="(max-width: 1280px) 100vw, 1152px"
              className="object-cover"
              priority
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
