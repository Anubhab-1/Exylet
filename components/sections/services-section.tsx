"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/lib/data/services";

/**
 * Soft Beige (#EEE8DC) Services section featuring a high-contrast interactive ledger.
 */
export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-t-[1.5px] border-charcoal bg-beige py-20 text-charcoal sm:py-24 lg:py-28"
    >
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="exylet-shear inline-block h-3 w-2.5 bg-brick-red"
              />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-charcoal">
                {servicesData.eyebrow}
              </p>
            </motion.div>

            <motion.h2
              id="services-heading"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 font-heading text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-[3.1rem]"
            >
              {servicesData.heading}
            </motion.h2>
          </div>

          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base leading-relaxed text-charcoal/80 sm:text-lg"
            >
              {servicesData.supportingText}
            </motion.p>
          </div>
        </div>

        {/* Six Typography-Led Interactive Service Rows */}
        <div className="mt-14 border-t-[1.5px] border-charcoal sm:mt-16">
          {servicesData.items.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: 0.04 + index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href="/contact"
                className="group relative block overflow-hidden border-b-[1.5px] border-charcoal/20 px-3 py-7 transition-colors duration-200 focus-visible:border-charcoal focus-visible:bg-charcoal focus-visible:outline-none md:px-5 md:py-8 md:hover:border-charcoal md:hover:bg-charcoal"
              >
                {/* Sliding Brick Red .exylet-shear bar on left edge */}
                <span
                  aria-hidden="true"
                  className="exylet-shear absolute top-6 bottom-6 left-0 w-2 -translate-x-full bg-brick-red transition-transform duration-200 group-focus-visible:translate-x-0 md:group-hover:translate-x-0"
                />

                <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12 md:gap-6">
                  <div className="flex items-center justify-between md:col-span-2">
                    <span className="font-mono text-2xl font-bold tabular-nums tracking-tight text-charcoal/40 transition-colors duration-200 group-focus-visible:text-exylet-orange md:text-3xl md:group-hover:text-exylet-orange">
                      {service.number}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-charcoal/50 transition-transform duration-200 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:text-exylet-orange md:hidden"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="font-heading text-xl font-bold text-charcoal transition-all duration-200 group-focus-visible:translate-x-1 group-focus-visible:text-ivory sm:text-2xl md:group-hover:translate-x-1 md:group-hover:text-ivory">
                      {service.title}
                    </h3>
                  </div>

                  <div className="md:col-span-4">
                    <p className="text-sm leading-relaxed text-charcoal/75 transition-colors duration-200 group-focus-visible:text-ivory/80 sm:text-base md:group-hover:text-ivory/80">
                      {service.description}
                    </p>
                  </div>

                  <div className="hidden justify-end md:col-span-1 md:flex">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal/25 bg-ivory/70 text-charcoal transition-all duration-200 group-focus-visible:border-exylet-orange group-focus-visible:bg-exylet-orange group-focus-visible:text-charcoal md:group-hover:border-exylet-orange md:group-hover:bg-exylet-orange md:group-hover:text-charcoal">
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
