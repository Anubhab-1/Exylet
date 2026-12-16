import { FadeIn } from "@/components/animations/fade-in";
import { constructionData } from "@/lib/data/construction";

/**
 * Typography-led "Our Approach" section on #F5F4EF background.
 */
export function ConstructionApproach() {
  const { approach } = constructionData;

  return (
    <section
      aria-labelledby="ff-approach-heading"
      className="bg-[#F5F4EF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C59]">
                {approach.eyebrow}
              </p>
            </FadeIn>
            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="ff-approach-heading"
                className="mt-4 font-[family-name:var(--font-arch)] text-4xl font-bold leading-[1.04] tracking-tight text-[#252824] sm:text-5xl"
              >
                {approach.headline}
              </h2>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
            {approach.principles.map((item, index) => (
              <FadeIn
                key={item.number}
                inView
                delay={0.06 + index * 0.06}
                yOffset={12}
              >
                <article className="border-t border-[#252824]/18 pt-5">
                  <span className="font-[family-name:var(--font-arch)] text-xs font-bold tracking-[0.2em] text-[#A47C59]">
                    {item.number}
                  </span>
                  <h3 className="mt-2.5 font-[family-name:var(--font-arch)] text-xl font-bold text-[#252824]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#252824]/75">
                    {item.description}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
