import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { constructionData } from "@/lib/data/construction";
import { cn } from "@/lib/utils/cn";

/**
 * Materials & Craftsmanship showcase (Concrete, Natural Stone, Timber, Glass, Metal).
 */
export function ConstructionMaterials() {
  const { materials } = constructionData;

  return (
    <section
      aria-labelledby="ff-materials-heading"
      className="bg-[#F5F4EF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <FadeIn inView delay={0.08} yOffset={14}>
            <div className="relative aspect-[4/3] overflow-hidden border border-[#252824]/15 bg-[#E9E7DF]">
              <Image
                src={materials.imageSrc}
                alt={materials.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-6">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C59]">
              {materials.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="ff-materials-heading"
              className="mt-3 font-[family-name:var(--font-arch)] text-3xl font-bold tracking-tight text-[#252824] sm:text-4xl lg:text-5xl"
            >
              {materials.headline}
            </h2>
          </FadeIn>

          <ul className="mt-8 divide-y divide-[#252824]/12 border-y border-[#252824]/12">
            {materials.items.map((item) => (
              <li
                key={item.name}
                className="flex items-center gap-4 py-4"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-8 w-8 shrink-0 border border-[#252824]/15",
                    item.swatchClass
                  )}
                />
                <div>
                  <h3 className="font-[family-name:var(--font-arch)] text-base font-bold text-[#252824]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#252824]/75 sm:text-sm">
                    {item.note}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
