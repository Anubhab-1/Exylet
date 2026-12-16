import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { bookstoreData } from "@/lib/data/bookstore";

/**
 * Artistic split hero for Alder & Page.
 */
export function BookstoreHero() {
  const { hero } = bookstoreData;

  return (
    <section
      id="bookshop-home"
      aria-labelledby="bookshop-hero-heading"
      className="bg-[#F5F0E6] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <FadeIn delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
              {hero.eyebrow}
            </p>
          </FadeIn>

          <FadeIn delay={0.12} yOffset={14}>
            <h1
              id="bookshop-hero-heading"
              className="mt-4 font-[family-name:var(--font-playfair)] text-4xl font-semibold leading-[1.05] tracking-tight text-[#292720] sm:text-5xl lg:text-[3.75rem]"
            >
              {hero.headline}
            </h1>
          </FadeIn>

          <FadeIn delay={0.2} yOffset={12}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#292720]/80 sm:text-lg">
              {hero.supportingCopy}
            </p>
          </FadeIn>

          <FadeIn delay={0.26} yOffset={10}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-[#263B32] px-6 py-3.5 text-sm font-medium text-[#F5F0E6] transition-colors hover:bg-[#C66A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center rounded-full border border-[#292720]/25 bg-[#FFFCF5] px-6 py-3.5 text-sm font-medium text-[#292720] transition-colors hover:border-[#263B32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Layered Bookshop & Reading Composition */}
        <div className="lg:col-span-6">
          <FadeIn delay={0.16} yOffset={16}>
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#292720]/12 bg-[#FFFCF5] p-2 shadow-[0_20px_50px_rgba(41,39,32,0.08)] sm:w-[88%]">
                <div className="relative h-full w-full overflow-hidden rounded-lg">
                  <Image
                    src={hero.mainImageSrc}
                    alt={hero.mainImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="relative z-10 mt-4 ml-auto w-[68%] overflow-hidden rounded-xl border border-[#292720]/12 bg-[#FFFCF5] p-2 shadow-[0_18px_40px_rgba(41,39,32,0.12)] sm:-mt-20 sm:w-[52%]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                  <Image
                    src={hero.accentImageSrc}
                    alt={hero.accentImageAlt}
                    fill
                    sizes="(max-width: 1024px) 60vw, 280px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
