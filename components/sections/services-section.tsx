"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/lib/data/services";
import {
  useCenterActiveIndex,
  useIsTouchOrMobile,
} from "@/lib/hooks/use-mobile-scroll-active";
import { cn } from "@/lib/utils/cn";

/**
 * Soft Beige (#EEE8DC) Services section featuring a gliding layoutId highlight ledger.
 */
export function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const isTouchOrMobile = useIsTouchOrMobile();
  const { setItemRef, activeIndex: scrollActiveIndex } =
    useCenterActiveIndex(isTouchOrMobile);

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
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-4 font-heading text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-[3.1rem]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={{
                    hidden: { y: "100%", opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="block"
                >
                  {servicesData.heading}
                </motion.span>
              </span>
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

        {/* Six Typography-Led Interactive Service Rows with Gliding layoutId Background */}
        <div
          onMouseLeave={() => setHoveredIndex(null)}
          className="mt-14 border-t-[1.5px] border-charcoal sm:mt-16"
        >
          {servicesData.items.map((service, index) => {
            const isActive =
              (isTouchOrMobile ? scrollActiveIndex : hoveredIndex) === index;
            return (
              <motion.div
                key={service.number}
                ref={setItemRef(index)}
                data-scroll-index={index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.04 + index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileTap={{ scale: 0.99 }}
                className="relative"
              >
                <Link
                  href={`/contact?category=${service.categoryValue}`}
                  onMouseEnter={() => {
                    if (!isTouchOrMobile) setHoveredIndex(index);
                  }}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  className="group relative block overflow-hidden border-b-[1.5px] border-charcoal/20 px-3 py-7 transition-colors duration-200 focus-visible:outline-none md:px-5 md:py-8"
                >
                  {/* Smooth Gliding Shared-Element Charcoal Background */}
                  {isActive ? (
                    <motion.span
                      layoutId="service-ledger-active-bg"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-0 bg-charcoal"
                    />
                  ) : null}

                  {/* Sliding Brick Red .exylet-shear bar on left edge */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "exylet-shear absolute top-6 bottom-6 left-0 z-10 w-2 bg-brick-red transition-transform duration-200",
                      isActive ? "translate-x-0" : "-translate-x-full"
                    )}
                  />

                  <div className="relative z-10 grid grid-cols-1 items-center gap-3 md:grid-cols-12 md:gap-6">
                    <div className="flex items-center justify-between md:col-span-2">
                      <span
                        className={cn(
                          "font-mono text-2xl font-bold tabular-nums tracking-tight transition-colors duration-200 md:text-3xl",
                          isActive ? "text-exylet-orange" : "text-charcoal/40"
                        )}
                      >
                        {service.number}
                      </span>
                      <ArrowUpRight
                        className={cn(
                          "h-4 w-4 transition-all duration-200 md:hidden",
                          isActive
                            ? "translate-x-0.5 -translate-y-0.5 text-exylet-orange"
                            : "text-charcoal/50"
                        )}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="md:col-span-5">
                      <h3
                        className={cn(
                          "font-heading text-xl font-bold transition-all duration-200 sm:text-2xl",
                          isActive ? "translate-x-1 text-ivory" : "text-charcoal"
                        )}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <div className="md:col-span-4">
                      <p
                        className={cn(
                          "text-sm leading-relaxed transition-colors duration-200 sm:text-base",
                          isActive ? "text-ivory/80" : "text-charcoal/75"
                        )}
                      >
                        {service.description}
                      </p>
                    </div>

                    <div className="hidden justify-end md:col-span-1 md:flex">
                      <span
                        className={cn(
                          "inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] transition-all duration-200",
                          isActive
                            ? "border-exylet-orange bg-exylet-orange text-charcoal"
                            : "border-charcoal/25 bg-ivory/70 text-charcoal"
                        )}
                      >
                        <ArrowUpRight
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            isActive && "translate-x-0.5 -translate-y-0.5"
                          )}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
