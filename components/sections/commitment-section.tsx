import { FadeIn } from "@/components/animations/fade-in";
import { commitmentData } from "@/lib/data/commitment";

/**
 * Typography-led "Our Commitment" section on Soft Beige (#EEE8DC) background.
 */
export function CommitmentSection() {
  return (
    <section
      id="commitment"
      aria-labelledby="commitment-heading"
      className="border-y border-charcoal/10 bg-beige py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Expressive Headline */}
          <div className="lg:col-span-6">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brick-red">
                {commitmentData.eyebrow}
              </p>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="commitment-heading"
                className="mt-4 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-charcoal sm:text-4xl lg:text-[2.85rem]"
              >
                {commitmentData.heading}
              </h2>
            </FadeIn>
          </div>

          {/* Right Typographic Commitment List */}
          <div className="lg:col-span-6">
            <ul className="border-t border-charcoal/15">
              {commitmentData.items.map((item, index) => (
                <li key={item} className="border-b border-charcoal/15">
                  <FadeIn
                    inView
                    delay={0.08 + index * 0.07}
                    yOffset={10}
                    className="flex items-center justify-between gap-4 py-6 sm:py-7"
                  >
                    <span className="font-heading text-xl font-semibold tracking-tight text-charcoal sm:text-2xl">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-exylet-orange"
                    />
                  </FadeIn>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
