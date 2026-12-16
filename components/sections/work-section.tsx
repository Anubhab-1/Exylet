import { FadeIn } from "@/components/animations/fade-in";
import { WorkCard } from "@/components/sections/work-card";
import { workData } from "@/lib/data/work";

/**
 * Editorial "Work Showcase" section displaying five industry concept demos.
 */
export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-charcoal/10 bg-beige py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Section Introduction */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brick-red">
                {workData.eyebrow}
              </p>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="work-heading"
                className="mt-4 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem]"
              >
                {workData.heading}
              </h2>
            </FadeIn>
          </div>

          <div className="lg:col-span-5">
            <FadeIn inView delay={0.18} yOffset={12}>
              <p className="text-base leading-relaxed text-charcoal/75 sm:text-lg">
                {workData.supportingText}
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Asymmetric Editorial Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-12 md:gap-7">
          {workData.concepts.map((concept, index) => (
            <FadeIn
              key={concept.id}
              inView
              delay={0.06 + index * 0.06}
              yOffset={14}
              className={
                concept.size === "feature"
                  ? "md:col-span-7"
                  : concept.size === "compact"
                    ? "md:col-span-5"
                    : concept.size === "wide"
                      ? "md:col-span-12"
                      : "md:col-span-6"
              }
            >
              <WorkCard concept={concept} exploreLabel={workData.exploreLabel} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
