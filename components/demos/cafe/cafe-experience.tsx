import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { cafeData } from "@/lib/data/cafe";

/**
 * Editorial image-led experience section with varied image proportions.
 */
export function CafeExperience() {
  const { experience } = cafeData;
  const [first, second, third] = experience.items;

  return (
    <section
      id="cafe-experience"
      aria-labelledby="cafe-experience-heading"
      className="border-y border-[#302820]/10 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#92947B]">
              {experience.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="cafe-experience-heading"
              className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-medium leading-[1.14] tracking-tight text-[#302820] sm:text-4xl lg:text-[2.75rem]"
            >
              {experience.headline}
            </h2>
          </FadeIn>
        </div>

        {/* Asymmetric Varied-Size Editorial Composition */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* 01 — Tall Vertical Feature */}
          <FadeIn inView delay={0.08} yOffset={14} className="lg:col-span-5">
            <article className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-[#302820]/10 bg-[#F5F0E7]">
                <Image
                  src={first.imageSrc}
                  alt={first.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#795C45]">
                  {first.number}
                </span>
                <h3 className="mt-1.5 font-[family-name:var(--font-playfair)] text-2xl font-medium text-[#302820]">
                  {first.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#302820]/75 sm:text-base">
                  {first.description}
                </p>
              </div>
            </article>
          </FadeIn>

          {/* 02 & 03 — Stacked Asymmetric Right Column */}
          <div className="flex flex-col gap-10 lg:col-span-7">
            <FadeIn inView delay={0.16} yOffset={14}>
              <article className="group grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#302820]/10 bg-[#F5F0E7] sm:col-span-7">
                  <Image
                    src={second.imageSrc}
                    alt={second.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="sm:col-span-5">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#795C45]">
                    {second.number}
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-playfair)] text-2xl font-medium text-[#302820]">
                    {second.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#302820]/75 sm:text-base">
                    {second.description}
                  </p>
                </div>
              </article>
            </FadeIn>

            <FadeIn inView delay={0.22} yOffset={14}>
              <article className="group grid grid-cols-1 items-center gap-6 border-t border-[#302820]/10 pt-10 sm:grid-cols-12">
                <div className="order-2 sm:order-1 sm:col-span-5">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#795C45]">
                    {third.number}
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-playfair)] text-2xl font-medium text-[#302820]">
                    {third.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#302820]/75 sm:text-base">
                    {third.description}
                  </p>
                </div>
                <div className="order-1 relative aspect-[16/11] overflow-hidden rounded-xl border border-[#302820]/10 bg-[#F5F0E7] sm:order-2 sm:col-span-7">
                  <Image
                    src={third.imageSrc}
                    alt={third.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </article>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
