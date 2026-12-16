import { FadeIn } from "@/components/animations/fade-in";
import { aboutData } from "@/lib/data/about";

/**
 * Editorial "About Exylet" section on Soft Beige (#EEE8DC) background.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-charcoal/10 bg-beige py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Top Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brick-red">
                {aboutData.eyebrow}
              </p>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="about-heading"
                className="mt-4 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem]"
              >
                {aboutData.heading}{" "}
                <span className="relative inline-block text-charcoal">
                  {aboutData.headingHighlight}
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-1 left-0 h-1 rounded-full bg-exylet-orange"
                  />
                </span>
              </h2>
            </FadeIn>

            {/* Restrained editorial accent rule */}
            <FadeIn inView delay={0.18} yOffset={8}>
              <div className="mt-8 hidden items-center gap-3 lg:flex" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-brick-red" />
                <span className="h-px w-20 bg-charcoal/20" />
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <FadeIn inView delay={0.15} yOffset={14}>
              <p className="text-lg leading-relaxed text-charcoal/85 sm:text-xl">
                {aboutData.introduction}
              </p>
            </FadeIn>

            {/* Mission & Vision Asymmetric Pair */}
            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-charcoal/12 pt-8 sm:grid-cols-2 sm:gap-10">
              {aboutData.statements.map((statement, index) => (
                <FadeIn
                  key={statement.label}
                  inView
                  delay={0.2 + index * 0.08}
                  yOffset={12}
                >
                  <div>
                    <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brick-red">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 rounded-full bg-exylet-orange"
                      />
                      {statement.label}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                      {statement.body}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Editorial Band: Our Values */}
        <div className="mt-16 border-t border-charcoal/12 pt-12 lg:mt-20 lg:pt-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <FadeIn inView delay={0.1} yOffset={10}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/70">
                  {aboutData.valuesLabel}
                </h3>
                <div
                  aria-hidden="true"
                  className="mt-3 h-0.5 w-10 bg-exylet-orange"
                />
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:col-span-9 lg:gap-10">
              {aboutData.values.map((value, index) => (
                <FadeIn
                  key={value.title}
                  inView
                  delay={0.15 + index * 0.08}
                  yOffset={14}
                >
                  <article className="border-t border-charcoal/15 pt-5">
                    <span className="font-heading text-sm font-semibold tracking-wider text-brick-red">
                      {value.number}
                    </span>
                    <h4 className="mt-2 font-heading text-xl font-semibold text-charcoal">
                      {value.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                      {value.description}
                    </p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
