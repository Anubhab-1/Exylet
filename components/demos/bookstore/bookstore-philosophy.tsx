import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { bookstoreData } from "@/lib/data/bookstore";

/**
 * Asymmetric "Our Philosophy" section on Muted Sage (#DDE2D2) background.
 */
export function BookstorePhilosophy() {
  const { philosophy } = bookstoreData;

  return (
    <section
      id="bookshop-story"
      aria-labelledby="bookshop-story-heading"
      className="border-y border-[#292720]/10 bg-[#DDE2D2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <FadeIn inView delay={0.1} yOffset={14}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-[#292720]/12 bg-[#FFFCF5] p-2">
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <Image
                  src={philosophy.imageSrc}
                  alt={philosophy.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-7">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#263B32]">
              {philosophy.eyebrow}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="bookshop-story-heading"
              className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold leading-[1.12] tracking-tight text-[#292720] sm:text-4xl lg:text-[2.85rem]"
            >
              {philosophy.headline}
            </h2>
          </FadeIn>

          <FadeIn inView delay={0.18} yOffset={12}>
            <p className="mt-5 text-base leading-relaxed text-[#292720]/80 sm:text-lg">
              {philosophy.intro}
            </p>
          </FadeIn>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#292720]/15 pt-8 sm:grid-cols-2 sm:gap-8">
            {philosophy.pillars.map((pillar, index) => (
              <FadeIn
                key={pillar.title}
                inView
                delay={0.1 + index * 0.06}
                yOffset={10}
              >
                <div>
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#263B32]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#292720]/75">
                    {pillar.detail}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
