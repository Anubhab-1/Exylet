import { FadeIn } from "@/components/animations/fade-in";
import { whyChooseData } from "@/lib/data/why-choose";

/**
 * Editorial "Why Choose Exylet" section on Warm Ivory (#FAF7F1) background.
 */
export function WhyChooseSection() {
  return (
    <section
      id="why-exylet"
      aria-labelledby="why-exylet-heading"
      className="bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Heading */}
          <div className="lg:col-span-5">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brick-red">
                {whyChooseData.eyebrow}
              </p>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="why-exylet-heading"
                className="mt-4 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem]"
              >
                {whyChooseData.heading}
              </h2>
            </FadeIn>

            <FadeIn inView delay={0.18} yOffset={8}>
              <div
                aria-hidden="true"
                className="mt-8 hidden items-center gap-3 lg:flex"
              >
                <span className="h-2 w-2 rounded-full bg-exylet-orange" />
                <span className="h-px w-24 bg-charcoal/20" />
              </div>
            </FadeIn>
          </div>

          {/* Right 2x2 Editorial Content Grid */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {whyChooseData.items.map((item, index) => (
              <FadeIn
                key={item.number}
                inView
                delay={0.08 + index * 0.06}
                yOffset={14}
              >
                <article className="border-t border-charcoal/15 pt-6">
                  <span className="font-heading text-xs font-semibold tracking-[0.2em] text-brick-red">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-charcoal sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 sm:text-base">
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
