import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { restaurantData } from "@/lib/data/restaurant";

/**
 * Asymmetric introduction section for Osteria Campo.
 */
export function RestaurantStory() {
  const { story } = restaurantData;

  return (
    <section
      id="osteria-story"
      aria-labelledby="osteria-story-heading"
      className="bg-[#F7F3EB] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7A3238]">
              {story.eyebrow}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="osteria-story-heading"
              className="mt-4 font-[family-name:var(--font-cormorant)] text-4xl font-semibold leading-[1.08] tracking-tight text-[#2A211B] sm:text-5xl"
            >
              {story.headline}
            </h2>
          </FadeIn>

          <FadeIn inView delay={0.18} yOffset={12}>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#2A211B]/80 sm:text-lg">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>

          <FadeIn inView delay={0.24} yOffset={8}>
            <div className="mt-8 flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-12 bg-[#C15B3E]" />
              <span className="font-[family-name:var(--font-cormorant)] text-sm italic text-[#7A3238]">
                {restaurantData.tagline}
              </span>
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-5">
          <FadeIn inView delay={0.14} yOffset={14}>
            <div className="relative aspect-[3/4] overflow-hidden border border-[#2A211B]/12 bg-[#EFE8DA] p-2">
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={story.imageSrc}
                  alt={story.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
