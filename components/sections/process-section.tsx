import { FadeIn } from "@/components/animations/fade-in";
import { processData } from "@/lib/data/process";

/**
 * Editorial "Development Process" timeline section on Warm Ivory (#FAF7F1).
 * Horizontal connected timeline on desktop, vertical timeline on mobile/tablet.
 */
export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brick-red">
              {processData.eyebrow}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="process-heading"
              className="mt-4 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem]"
            >
              {processData.heading}
            </h2>
          </FadeIn>
        </div>

        {/* Desktop Connected Horizontal Timeline */}
        <div className="relative mt-16 hidden lg:block">
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 left-0 h-px bg-charcoal/15"
          />
          <div className="grid grid-cols-4 gap-8">
            {processData.steps.map((step, index) => (
              <FadeIn
                key={step.number}
                inView
                delay={0.08 + index * 0.08}
                yOffset={14}
              >
                <article className="relative pt-14">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/15 bg-ivory font-heading text-sm font-semibold text-charcoal shadow-xs"
                  >
                    <span className="text-brick-red">{step.number}</span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold tracking-wider text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                    {step.description}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="relative mt-12 ml-5 border-l border-charcoal/20 pl-8 lg:hidden">
          <div className="flex flex-col gap-10">
            {processData.steps.map((step, index) => (
              <FadeIn
                key={step.number}
                inView
                delay={0.06 + index * 0.07}
                yOffset={12}
              >
                <article className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -left-[53px] top-0 flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-ivory font-heading text-xs font-semibold text-brick-red"
                  >
                    {step.number}
                  </div>
                  <h3 className="font-heading text-base font-semibold tracking-wider text-charcoal sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75 sm:text-base">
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
