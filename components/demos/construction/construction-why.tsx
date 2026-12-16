import { FadeIn } from "@/components/animations/fade-in";
import { constructionData } from "@/lib/data/construction";

/**
 * "Why Form & Frame" brand commitments section on #E9E7DF background.
 */
export function ConstructionWhy() {
  const { whyFormFrame } = constructionData;

  return (
    <section
      aria-labelledby="ff-why-heading"
      className="border-t border-[#252824]/12 bg-[#E9E7DF] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C59]">
              {whyFormFrame.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="ff-why-heading"
              className="mt-3 font-[family-name:var(--font-arch)] text-3xl font-bold tracking-tight text-[#252824] sm:text-4xl lg:text-5xl"
            >
              {whyFormFrame.headline}
            </h2>
          </FadeIn>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#252824]/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyFormFrame.commitments.map((item, index) => (
            <FadeIn
              key={item.title}
              inView
              delay={0.05 + index * 0.06}
              yOffset={10}
            >
              <article>
                <div
                  aria-hidden="true"
                  className="mb-4 h-0.5 w-8 bg-[#A47C59]"
                />
                <h3 className="font-[family-name:var(--font-arch)] text-lg font-bold text-[#252824]">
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
    </section>
  );
}
