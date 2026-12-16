import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { servicesData } from "@/lib/data/services";

/**
 * Editorial "Our Services" section on Warm Ivory (#FAF7F1) background.
 */
export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-ivory py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brick-red">
                {servicesData.eyebrow}
              </p>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="services-heading"
                className="mt-4 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem]"
              >
                {servicesData.heading}
              </h2>
            </FadeIn>
          </div>

          <div className="lg:col-span-5">
            <FadeIn inView delay={0.18} yOffset={12}>
              <p className="text-base leading-relaxed text-charcoal/75 sm:text-lg">
                {servicesData.supportingText}
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Editorial Numbered Service Rows */}
        <div className="mt-14 border-t border-charcoal/12 sm:mt-16">
          {servicesData.items.map((service, index) => (
            <FadeIn
              key={service.number}
              inView
              delay={0.05 + index * 0.06}
              yOffset={12}
            >
              <Link
                href="/contact"
                className="group block border-b border-charcoal/12 px-2 py-7 transition-colors duration-200 hover:bg-beige/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red focus-visible:ring-inset sm:px-4 sm:py-8"
              >
                <div className="grid grid-cols-1 items-baseline gap-3 md:grid-cols-12 md:gap-6">
                  <div className="flex items-center justify-between md:col-span-2">
                    <span className="font-heading text-2xl font-semibold tracking-tight text-charcoal/35 transition-colors duration-200 group-hover:text-exylet-orange sm:text-3xl">
                      {service.number}.
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-charcoal/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brick-red md:hidden"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="font-heading text-xl font-semibold text-charcoal transition-transform duration-200 group-hover:translate-x-1 sm:text-2xl">
                      {service.title}
                    </h3>
                  </div>

                  <div className="md:col-span-4">
                    <p className="text-sm leading-relaxed text-charcoal/75 sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="hidden justify-end md:col-span-1 md:flex">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/12 bg-white/60 text-charcoal/55 transition-all duration-200 group-hover:border-exylet-orange group-hover:bg-exylet-orange group-hover:text-charcoal">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
