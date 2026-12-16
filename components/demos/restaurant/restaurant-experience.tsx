import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { restaurantData } from "@/lib/data/restaurant";

/**
 * Asymmetric 4-pillar Dining Experience section for Osteria Campo.
 */
export function RestaurantExperience() {
  const { experience } = restaurantData;

  return (
    <section
      aria-labelledby="osteria-experience-heading"
      className="bg-[#F7F3EB] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7A3238]">
                {experience.eyebrow}
              </p>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="osteria-experience-heading"
                className="mt-3 font-[family-name:var(--font-cormorant)] text-4xl font-semibold leading-[1.08] tracking-tight text-[#2A211B] sm:text-5xl"
              >
                {experience.headline}
              </h2>
            </FadeIn>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
              {experience.pillars.map((pillar, index) => (
                <FadeIn
                  key={pillar.number}
                  inView
                  delay={0.08 + index * 0.06}
                  yOffset={12}
                >
                  <article className="border-t border-[#2A211B]/15 pt-5">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#C15B3E]">
                      {pillar.number}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[#2A211B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#2A211B]/75 sm:text-base">
                      {pillar.description}
                    </p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <FadeIn inView delay={0.14} yOffset={14}>
              <div className="relative aspect-[3/4] overflow-hidden border border-[#2A211B]/12 bg-[#EFE8DA] p-2">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src={experience.featuredImage.src}
                    alt={experience.featuredImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
