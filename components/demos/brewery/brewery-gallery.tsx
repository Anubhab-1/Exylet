import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { breweryData } from "@/lib/data/brewery";
import { cn } from "@/lib/utils/cn";

/**
 * Asymmetric "The Brewery" industrial & taproom image grid.
 */
export function BreweryGallery() {
  const { breweryGallery } = breweryData;

  return (
    <section
      id="foundry-brewery"
      aria-labelledby="foundry-brewery-heading"
      className="border-y border-[#F1EBDD]/12 bg-[#252923] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D99A43]">
              {breweryGallery.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="foundry-brewery-heading"
              className="mt-3 font-[family-name:var(--font-condensed)] text-4xl font-extrabold tracking-tight uppercase text-[#F1EBDD] sm:text-5xl lg:text-6xl"
            >
              {breweryGallery.headline}
            </h2>
          </FadeIn>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {breweryGallery.items.map((item, index) => (
            <FadeIn
              key={item.id}
              inView
              delay={0.05 + index * 0.06}
              yOffset={12}
              className={cn(
                "group relative overflow-hidden border border-[#F1EBDD]/12 bg-[#171916]",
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
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171916]/90 via-[#171916]/35 to-transparent px-4 pt-8 pb-3.5 text-xs font-semibold uppercase tracking-wider text-[#F1EBDD]">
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
