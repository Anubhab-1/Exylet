import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { breweryData } from "@/lib/data/brewery";

/**
 * Oversized typography Brewing Philosophy section with copper vessels backdrop.
 */
export function BreweryPhilosophy() {
  const { philosophy } = breweryData;

  return (
    <section
      aria-labelledby="foundry-philosophy-heading"
      className="relative overflow-hidden border-y border-[#F1EBDD]/12 bg-[#252923]"
    >
      <div className="relative min-h-[460px] w-full sm:min-h-[520px]">
        <Image
          src={philosophy.imageSrc}
          alt={philosophy.imageAlt}
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171916] via-[#171916]/60 to-[#171916]/80"
        />

        <div className="relative z-10 mx-auto flex min-h-[460px] w-full max-w-6xl flex-col justify-center px-4 py-20 sm:min-h-[520px] sm:px-6">
          <div className="max-w-3xl">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D99A43]">
                {philosophy.eyebrow}
              </p>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="foundry-philosophy-heading"
                className="mt-4 font-[family-name:var(--font-condensed)] text-5xl font-extrabold leading-[0.95] tracking-tight uppercase text-[#F1EBDD] sm:text-6xl lg:text-7xl"
              >
                {philosophy.headline}
              </h2>
            </FadeIn>

            <FadeIn inView delay={0.18} yOffset={12}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F1EBDD]/80 sm:text-lg">
                {philosophy.body}
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
