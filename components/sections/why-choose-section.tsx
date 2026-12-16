"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { whyChooseData } from "@/lib/data/why-choose";
import {
  useCenterActiveIndex,
  useIsTouchOrMobile,
} from "@/lib/hooks/use-mobile-scroll-active";
import { cn } from "@/lib/utils/cn";

/**
 * Warm Ivory (#FAF7F1) Why Choose EXYLET section with scroll-linked progress rail
 * and animated blueprint crosshairs.
 */
export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isTouchOrMobile = useIsTouchOrMobile();
  const { setItemRef, activeIndex: scrollActiveIndex } =
    useCenterActiveIndex(isTouchOrMobile);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
  });

  return (
    <section
      ref={sectionRef}
      id="why-exylet"
      aria-labelledby="why-exylet-heading"
      className="relative overflow-x-clip border-t-[1.5px] border-charcoal bg-ivory py-20 text-charcoal sm:py-24 lg:py-28"
    >
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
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
                {whyChooseData.eyebrow}
              </p>
            </motion.div>

            <motion.h2
              id="why-exylet-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-4 font-heading text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-[3rem]"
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
                  {whyChooseData.heading}
                </motion.span>
              </span>
            </motion.h2>

            {/* 3-bar EXYLET geometric slat motif + Scroll Progress Rail */}
            <div
              aria-hidden="true"
              className="mt-8 hidden items-center gap-5 lg:flex"
            >
              <div className="flex flex-col gap-1.5">
                <span className="h-1.5 w-12 bg-exylet-orange" />
                <span className="h-1.5 w-8 bg-charcoal" />
                <span className="h-1.5 w-12 bg-brick-red" />
              </div>
              <div className="relative h-[2px] w-32 overflow-hidden bg-charcoal/15">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-full w-full origin-left bg-brick-red"
                />
              </div>
            </div>
          </div>

          {/* Right 2x2 Architectural Blueprint Matrix */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 border-t-[1.5px] border-l-[1.5px] border-charcoal sm:grid-cols-2">
              {whyChooseData.items.map((item, index) => {
                const isMobileActive =
                  isTouchOrMobile && scrollActiveIndex === index;
                return (
                  <motion.article
                    key={item.number}
                    ref={setItemRef(index)}
                    data-scroll-index={index}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.05 + index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "group relative border-r-[1.5px] border-b-[1.5px] border-charcoal p-7 transition-colors duration-300 sm:p-8 md:hover:bg-beige/80",
                      isMobileActive ? "bg-beige/80" : "bg-ivory"
                    )}
                  >
                    {/* Animated Corner Crosshairs on Hover or Mobile Scroll Focus */}
                    <svg
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 text-brick-red transition-all duration-200 md:group-hover:scale-100 md:group-hover:opacity-100",
                        isMobileActive
                          ? "scale-100 opacity-100"
                          : "scale-90 opacity-0"
                      )}
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path d="M4 1H11V8" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <svg
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 text-brick-red transition-all duration-200 md:group-hover:scale-100 md:group-hover:opacity-100",
                        isMobileActive
                          ? "scale-100 opacity-100"
                          : "scale-90 opacity-0"
                      )}
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path d="M1 4V11H8" stroke="currentColor" strokeWidth="1.5" />
                    </svg>

                    {/* Left Brick Red accent bar on hover or mobile scroll focus */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-0 bottom-0 left-0 w-1 origin-top bg-brick-red transition-transform duration-200 md:group-hover:scale-y-100",
                        isMobileActive ? "scale-y-100" : "scale-y-0"
                      )}
                    />

                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tabular-nums tracking-[0.2em] text-brick-red">
                        {item.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "exylet-shear inline-block h-2.5 w-2 bg-brick-red transition-all duration-200 md:group-hover:scale-110 md:group-hover:opacity-100",
                          isMobileActive
                            ? "scale-110 opacity-100"
                            : "opacity-40"
                        )}
                      />
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold text-charcoal sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
