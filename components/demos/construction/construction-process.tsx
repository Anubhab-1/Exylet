import { FadeIn } from "@/components/animations/fade-in";
import { constructionData } from "@/lib/data/construction";

/**
 * Connected 5-stage Development Process timeline (01 Consultation -> 05 Handover).
 */
export function ConstructionProcess() {
  const { process } = constructionData;

  return (
    <section
      id="ff-process"
      aria-labelledby="ff-process-heading"
      className="border-y border-[#252824]/12 bg-[#E9E7DF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C59]">
              {process.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="ff-process-heading"
              className="mt-3 font-[family-name:var(--font-arch)] text-3xl font-bold tracking-tight text-[#252824] sm:text-4xl lg:text-5xl"
            >
              {process.headline}
            </h2>
          </FadeIn>
        </div>

        {/* Desktop 5-Column Connected Timeline */}
        <div className="relative mt-16 hidden lg:block">
          <div
            aria-hidden="true"
            className="absolute top-5 right-0 left-0 h-px bg-[#252824]/20"
          />
          <div className="grid grid-cols-5 gap-6">
            {process.steps.map((step, index) => (
              <FadeIn
                key={step.number}
                inView
                delay={0.06 + index * 0.06}
                yOffset={12}
              >
                <article className="relative pt-14">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 flex h-10 w-10 items-center justify-center border border-[#252824] bg-[#F5F4EF] font-[family-name:var(--font-arch)] text-xs font-bold text-[#252824]"
                  >
                    {step.number}
                  </div>
                  <h3 className="font-[family-name:var(--font-arch)] text-lg font-bold text-[#252824]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#252824]/75">
                    {step.description}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="relative mt-12 ml-5 border-l border-[#252824]/20 pl-8 lg:hidden">
          <div className="flex flex-col gap-9">
            {process.steps.map((step, index) => (
              <FadeIn
                key={step.number}
                inView
                delay={0.05 + index * 0.06}
                yOffset={10}
              >
                <article className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -left-[53px] top-0 flex h-10 w-10 items-center justify-center border border-[#252824] bg-[#F5F4EF] font-[family-name:var(--font-arch)] text-xs font-bold text-[#252824]"
                  >
                    {step.number}
                  </div>
                  <h3 className="font-[family-name:var(--font-arch)] text-lg font-bold text-[#252824]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#252824]/75">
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
