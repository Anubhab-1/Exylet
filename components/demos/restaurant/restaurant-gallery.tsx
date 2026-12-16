import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { restaurantData } from "@/lib/data/restaurant";
import { cn } from "@/lib/utils/cn";

/**
 * 6-image asymmetric editorial gallery for Osteria Campo.
 */
export function RestaurantGallery() {
  const { gallery } = restaurantData;

  return (
    <section
      id="osteria-gallery"
      aria-labelledby="osteria-gallery-heading"
      className="border-y border-[#2A211B]/10 bg-[#EFE8DA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C15B3E]">
              {gallery.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="osteria-gallery-heading"
              className="mt-3 font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-[#2A211B] sm:text-5xl"
            >
              {gallery.headline}
            </h2>
          </FadeIn>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {gallery.items.map((item, index) => (
            <FadeIn
              key={item.id}
              inView
              delay={0.04 + index * 0.05}
              yOffset={12}
              className={cn(
                "group relative overflow-hidden border border-[#2A211B]/12 bg-[#F7F3EB]",
                item.spanClass
              )}
            >
              <figure className="relative h-full w-full min-h-[220px]">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A211B]/80 via-[#2A211B]/30 to-transparent px-4 pt-8 pb-3.5 text-xs font-medium tracking-wide text-[#F7F3EB]">
                  {item.caption}
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
