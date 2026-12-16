import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { bookstoreData } from "@/lib/data/bookstore";
import { cn } from "@/lib/utils/cn";

/**
 * Varied-proportion bookshop photography gallery.
 */
export function BookstoreGallery() {
  const { gallery } = bookstoreData;

  return (
    <section
      aria-labelledby="bookshop-gallery-heading"
      className="bg-[#F5F0E6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
              {gallery.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="bookshop-gallery-heading"
              className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold tracking-tight text-[#292720] sm:text-4xl lg:text-[2.75rem]"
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
                "group relative overflow-hidden rounded-xl border border-[#292720]/12 bg-[#FFFCF5]",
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
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#292720]/75 via-[#292720]/25 to-transparent px-4 pt-8 pb-3.5 text-xs font-medium tracking-wide text-[#F5F0E6]">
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
