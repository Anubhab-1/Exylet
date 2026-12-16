import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { cafeData } from "@/lib/data/cafe";

/**
 * Two-column editorial brand story for Solstice Roasters.
 */
export function CafeStory() {
  const { story } = cafeData;

  return (
    <section
      id="cafe-story"
      aria-labelledby="cafe-story-heading"
      className="border-y border-[#302820]/10 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <FadeIn inView delay={0.1} yOffset={14}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-[#302820]/10 bg-[#F5F0E7]">
              <Image
                src={story.imageSrc}
                alt={story.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </FadeIn>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#92947B]">
              {story.eyebrow}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="cafe-story-heading"
              className="mt-4 font-[family-name:var(--font-playfair)] text-3xl font-medium leading-[1.14] tracking-tight text-[#302820] sm:text-4xl lg:text-[2.75rem]"
            >
              {story.headline}
            </h2>
          </FadeIn>

          <FadeIn inView delay={0.18} yOffset={12}>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#302820]/80 sm:text-lg">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
