import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { cafeData } from "@/lib/data/cafe";

/**
 * Asymmetric editorial hero section for Solstice Roasters.
 */
export function CafeHero() {
  const { hero } = cafeData;

  return (
    <section
      id="cafe-home"
      aria-labelledby="cafe-hero-heading"
      className="bg-[#F5F0E7] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <FadeIn delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#795C45]">
              {hero.eyebrow}
            </p>
          </FadeIn>

          <FadeIn delay={0.12} yOffset={14}>
            <h1
              id="cafe-hero-heading"
              className="mt-4 font-[family-name:var(--font-playfair)] text-4xl font-medium leading-[1.08] tracking-tight text-[#302820] sm:text-5xl lg:text-[3.5rem]"
            >
              {hero.headlineLines.map((line, index) => (
                <span
                  key={line}
                  className={
                    index === 1 ? "block italic text-[#795C45]" : "block"
                  }
                >
                  {line}
                </span>
              ))}
            </h1>
          </FadeIn>

          <FadeIn delay={0.2} yOffset={12}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#302820]/80 sm:text-lg">
              {hero.supportingCopy}
            </p>
          </FadeIn>

          <FadeIn delay={0.26} yOffset={10}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-[#302820] px-6 py-3.5 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#795C45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795C45]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center rounded-full border border-[#302820]/25 px-6 py-3.5 text-sm font-medium text-[#302820] transition-colors hover:border-[#302820] hover:bg-[#302820]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795C45]"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-7">
          <FadeIn delay={0.16} yOffset={16}>
            <div className="relative overflow-hidden rounded-2xl border border-[#302820]/10 bg-white p-2.5 shadow-[0_24px_60px_rgba(48,40,32,0.08)] sm:p-3">
              <div className="relative aspect-[16/11] overflow-hidden rounded-xl">
                <Image
                  src={hero.imageSrc}
                  alt={hero.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
