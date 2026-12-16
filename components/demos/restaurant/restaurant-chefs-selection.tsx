import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { restaurantData } from "@/lib/data/restaurant";

/**
 * Deep Olive Green (#2B3A2C) featured-dish showcase for Osteria Campo.
 */
export function RestaurantChefsSelection() {
  const { chefsSelection } = restaurantData;

  return (
    <section
      aria-labelledby="osteria-chef-heading"
      className="bg-[#2B3A2C] py-20 text-[#F7F3EB] sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <FadeIn inView delay={0.08} yOffset={14}>
            <div className="relative aspect-[4/3] overflow-hidden border border-[#F7F3EB]/15 bg-[#2A211B]">
              <Image
                src={chefsSelection.imageSrc}
                alt={chefsSelection.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-6">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6B89C]">
              {chefsSelection.eyebrow}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F7F3EB]/15 pb-4">
              <h2
                id="osteria-chef-heading"
                className="font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-[#F7F3EB] sm:text-5xl"
              >
                {chefsSelection.title}
              </h2>
              <span className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[#C15B3E] sm:text-3xl">
                {chefsSelection.price}
              </span>
            </div>
          </FadeIn>

          <FadeIn inView delay={0.18} yOffset={12}>
            <p className="mt-6 text-base leading-relaxed text-[#F7F3EB]/80 sm:text-lg">
              {chefsSelection.description}
            </p>
            <p className="mt-4 text-xs italic text-[#F7F3EB]/55">
              {chefsSelection.note}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.24} yOffset={10}>
            <div className="mt-8">
              <a
                href="#osteria-reservations"
                className="inline-flex items-center rounded-sm bg-[#C15B3E] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#F7F3EB] transition-colors hover:bg-[#a94d32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EB]"
              >
                Reserve for Dinner
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
