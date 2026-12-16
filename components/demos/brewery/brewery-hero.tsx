import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { breweryData } from "@/lib/data/brewery";

/**
 * Bold dark industrial hero with oversized condensed typography and taproom photography.
 */
export function BreweryHero() {
  const { hero } = breweryData;

  return (
    <section
      id="foundry-home"
      aria-labelledby="foundry-hero-heading"
      className="relative overflow-hidden bg-[#171916] text-[#F1EBDD]"
    >
      <div className="relative min-h-[600px] w-full sm:min-h-[660px] lg:min-h-[720px]">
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
          className="absolute inset-0 bg-gradient-to-r from-[#171916]/95 via-[#171916]/75 to-[#171916]/45"
        />

        <div className="relative z-10 mx-auto flex min-h-[600px] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:min-h-[660px] sm:px-6 lg:min-h-[720px]">
          <div className="max-w-3xl">
            <FadeIn delay={0.05} yOffset={10}>
              <span className="inline-block border border-[#D99A43]/50 bg-[#171916]/75 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D99A43]">
                {hero.batchBadge}
              </span>
            </FadeIn>

            <FadeIn delay={0.12} yOffset={14}>
              <h1
                id="foundry-hero-heading"
                className="mt-6 font-[family-name:var(--font-condensed)] text-5xl font-extrabold leading-[0.94] tracking-tight uppercase text-[#F1EBDD] sm:text-7xl lg:text-[5.5rem]"
              >
                {hero.headlineLines.map((line, index) => (
                  <span
                    key={line}
                    className={
                      index === 1 ? "block text-[#D99A43]" : "block"
                    }
                  >
                    {line}
                  </span>
                ))}
              </h1>
            </FadeIn>

            <FadeIn delay={0.2} yOffset={12}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F1EBDD]/80 sm:text-lg">
                {hero.supportingCopy}
              </p>
            </FadeIn>

            <FadeIn delay={0.26} yOffset={10}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center gap-2 bg-[#B66B43] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#F1EBDD] transition-colors hover:bg-[#D99A43] hover:text-[#171916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1EBDD]"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex items-center border border-[#F1EBDD]/35 bg-[#171916]/50 px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#F1EBDD] transition-colors hover:border-[#D99A43] hover:text-[#D99A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1EBDD]"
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
