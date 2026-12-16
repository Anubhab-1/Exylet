"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { aboutData } from "@/lib/data/about";
import {
  useCenterActiveIndex,
  useIsTouchOrMobile,
} from "@/lib/hooks/use-mobile-scroll-active";
import { cn } from "@/lib/utils/cn";

/**
 * Stark Warm Ivory (#FAF7F1) About section with scroll-linked slat motion
 * and a 1.5px Charcoal modular manifesto grid.
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isTouchOrMobile = useIsTouchOrMobile();
  const { setItemRef, activeIndex: scrollActiveIndex } =
    useCenterActiveIndex(isTouchOrMobile);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-linked horizontal glide for the 3-bar EXYLET slat motif
  const bar1X = useTransform(scrollYProgress, [0, 1], [-8, 16]);
  const bar2X = useTransform(scrollYProgress, [0, 1], [6, -10]);
  const bar3X = useTransform(scrollYProgress, [0, 1], [-4, 20]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t-[1.5px] border-charcoal bg-ivory py-20 text-charcoal sm:py-24 lg:py-28"
    >
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Top Split Header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-6">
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
                {aboutData.eyebrow}
              </p>
            </motion.div>

            <motion.h2
              id="about-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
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
                  {aboutData.heading}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={{
                    hidden: { y: "100%", opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.55,
                        delay: 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="inline-block text-brick-red"
                >
                  {aboutData.headingHighlight}
                </motion.span>
              </span>
            </motion.h2>
          </div>

          {/* Right: 1.5px vertical Charcoal rule + scroll-reactive 3-bar slat motif */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 lg:border-l-[1.5px] lg:border-charcoal lg:pl-10"
          >
            <div aria-hidden="true" className="mb-5 flex flex-col gap-1.5">
              <motion.span
                style={{ x: bar1X }}
                className="h-1.5 w-12 bg-exylet-orange"
              />
              <motion.span
                style={{ x: bar2X }}
                className="h-1.5 w-8 bg-charcoal"
              />
              <motion.span
                style={{ x: bar3X }}
                className="h-1.5 w-12 bg-brick-red"
              />
            </div>

            <p className="text-base leading-relaxed text-charcoal/85 sm:text-lg">
              {aboutData.introduction}
            </p>
          </motion.div>
        </div>

        {/* Mission & Vision High-Contrast Architectural Block */}
        <div className="mt-14 grid grid-cols-1 border-[1.5px] border-charcoal md:grid-cols-2 lg:mt-16">
          {aboutData.statements.map((statement, index) => {
            const isMission = index === 0;
            return (
              <motion.article
                key={statement.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08 + index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -2 }}
                className={
                  isMission
                    ? "group relative flex flex-col justify-between bg-exylet-orange p-7 text-charcoal transition-shadow duration-200 sm:p-9 lg:p-10"
                    : "surface-dark group relative flex flex-col justify-between border-t-[1.5px] border-charcoal bg-charcoal p-7 text-ivory transition-shadow duration-200 sm:p-9 md:border-t-0 md:border-l-[1.5px] lg:p-10"
                }
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={
                      isMission
                        ? "font-mono text-xs font-bold uppercase tracking-[0.2em] text-charcoal"
                        : "font-mono text-xs font-bold uppercase tracking-[0.2em] text-exylet-orange"
                    }
                  >
                    0{index + 1} {"//"} {statement.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={
                      isMission
                        ? "exylet-shear inline-block h-3 w-3 bg-brick-red transition-transform duration-300 group-hover:scale-125"
                        : "exylet-shear inline-block h-3 w-3 bg-exylet-orange transition-transform duration-300 group-hover:scale-125"
                    }
                  />
                </div>

                <p
                  className={
                    isMission
                      ? "mt-6 font-heading text-xl font-bold leading-snug text-charcoal sm:text-2xl"
                      : "mt-6 font-heading text-xl font-bold leading-snug text-ivory sm:text-2xl"
                  }
                >
                  {statement.body}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Three Values Strip: Hairline-Divided Architectural Ledger */}
        <div className="mt-14 lg:mt-16">
          <div className="mb-4 flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="exylet-shear inline-block h-2.5 w-2 bg-brick-red"
            />
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-charcoal/80">
              {aboutData.valuesLabel}
            </h3>
          </div>

          <div className="grid grid-cols-1 divide-y-[1.5px] divide-charcoal border-y-[1.5px] border-charcoal md:grid-cols-3 md:divide-x-[1.5px] md:divide-y-0">
            {aboutData.values.map((value, index) => {
              const isMobileActive =
                isTouchOrMobile && scrollActiveIndex === index;
              return (
                <motion.article
                  key={value.title}
                  ref={setItemRef(index)}
                  data-scroll-index={index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.06 + index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ backgroundColor: "rgba(238, 232, 220, 0.7)" }}
                  className={cn(
                    "group relative overflow-hidden p-6 transition-colors duration-300 sm:p-8",
                    isMobileActive && "bg-beige/70"
                  )}
                >
                  {/* Animated top sweep line on hover or mobile scroll focus */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 right-0 left-0 h-[3px] origin-left bg-brick-red transition-transform duration-300 md:group-hover:scale-x-100",
                      isMobileActive ? "scale-x-100" : "scale-x-0"
                    )}
                  />

                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-heading text-3xl font-extrabold tabular-nums tracking-tight transition-colors duration-200 group-hover:text-brick-red sm:text-4xl",
                        isMobileActive ? "text-brick-red" : "text-charcoal/30"
                      )}
                    >
                      {value.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "exylet-shear inline-block h-3 w-2.5 bg-brick-red transition-all duration-200 group-hover:scale-110 group-hover:opacity-100",
                        isMobileActive
                          ? "scale-110 opacity-100"
                          : "opacity-45"
                      )}
                    />
                  </div>
                  <h4 className="mt-5 font-heading text-xl font-bold text-charcoal sm:text-2xl">
                    {value.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                    {value.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
