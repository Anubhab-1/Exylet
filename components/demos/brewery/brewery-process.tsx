import { FadeIn } from "@/components/animations/fade-in";
import { breweryData } from "@/lib/data/brewery";

/**
 * Connected 4-stage "Behind the Brew" timeline (01 Select -> 04 Refine).
 */
export function BreweryProcess() {
  const { process } = breweryData;

  return (
    <section
      aria-labelledby="foundry-process-heading"
      className="bg-[#171916] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B66B43]">
              {process.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="foundry-process-heading"
              className="mt-3 font-[family-name:var(--font-condensed)] text-4xl font-extrabold tracking-tight uppercase text-[#F1EBDD] sm:text-5xl lg:text-6xl"
            >
              {process.headline}
            </h2>
          </FadeIn>
        </div>

        {/* Desktop Horizontal Connected Timeline */}
        <div className="relative mt-16 hidden lg:block">
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 left-0 h-px bg-[#F1EBDD]/20"
          />
          <div className="grid grid-cols-4 gap-8">
            {process.steps.map((step, index) => (
              <FadeIn
                key={step.number}
                inView
                delay={0.08 + index * 0.08}
                yOffset={14}
              >
                <article className="relative pt-14">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 flex h-12 w-12 items-center justify-center border border-[#D99A43] bg-[#171916] font-[family-name:var(--font-condensed)] text-lg font-bold text-[#D99A43]"
                  >
                    {step.number}
                  </div>
                  <h3 className="font-[family-name:var(--font-condensed)] text-2xl font-bold tracking-wider uppercase text-[#F1EBDD]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F1EBDD]/75">
                    {step.description}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="relative mt-12 ml-5 border-l border-[#F1EBDD]/20 pl-8 lg:hidden">
          <div className="flex flex-col gap-10">
            {process.steps.map((step, index) => (
              <FadeIn
                key={step.number}
                inView
                delay={0.06 + index * 0.07}
                yOffset={12}
              >
                <article className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -left-[53px] top-0 flex h-10 w-10 items-center justify-center border border-[#D99A43] bg-[#171916] font-[family-name:var(--font-condensed)] text-sm font-bold text-[#D99A43]"
                  >
                    {step.number}
                  </div>
                  <h3 className="font-[family-name:var(--font-condensed)] text-2xl font-bold tracking-wider uppercase text-[#F1EBDD]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F1EBDD]/75">
                    {step.description}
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
