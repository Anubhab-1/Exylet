"use client";

import { motion, useReducedMotion } from "framer-motion";
import { commitmentData } from "@/lib/data/commitment";

/**
 * Full-bleed EXYLET Orange (#E9A15F) kinetic manifesto pledge band
 * topped by a restrained studio marquee ticker.
 */
export function CommitmentSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="commitment"
      aria-labelledby="commitment-heading"
      className="relative overflow-hidden border-y-[1.5px] border-charcoal bg-exylet-orange text-charcoal"
    >
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      {/* Top Kinetic Studio Ticker */}
      <div
        aria-hidden="true"
        className="relative z-10 overflow-hidden border-b-[1.5px] border-charcoal bg-charcoal py-2.5 text-ivory"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-8 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.22em]"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8">
              {commitmentData.items.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                  <span>{item.replace(/\.$/, "")}</span>
                  <span className="exylet-shear inline-block h-2.5 w-2 bg-exylet-orange" />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:py-28">
        {/* Top Asymmetric Editorial Header */}
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full bg-charcoal px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-ivory"
          >
            <span
              aria-hidden="true"
              className="exylet-shear inline-block h-2.5 w-2.5 bg-brick-red"
            />
            <span>{commitmentData.eyebrow}</span>
          </motion.div>

          <motion.h2
            id="commitment-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-6 font-heading text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-[3.25rem]"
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
                {commitmentData.heading}
              </motion.span>
            </span>
          </motion.h2>
        </div>

        {/* Bottom Hairline-Divided 4-Column Pledge Strip */}
        <div className="mt-14 grid grid-cols-1 border-t-[1.5px] border-charcoal sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {commitmentData.items.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: 0.05 + index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between gap-6 border-b-[1.5px] border-charcoal py-7 transition-colors duration-200 sm:px-6 sm:odd:border-r-[1.5px] md:hover:bg-charcoal/[0.06] lg:border-r-[1.5px] lg:border-b-0 lg:py-8 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center bg-charcoal px-2.5 py-1 font-mono text-xs font-bold tabular-nums tracking-wider text-ivory transition-transform duration-200 md:group-hover:-translate-y-0.5">
                  0{index + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="exylet-shear inline-block h-2.5 w-2.5 bg-brick-red transition-transform duration-200 md:group-hover:scale-125"
                />
              </div>

              <p className="font-heading text-xl font-bold leading-snug text-charcoal sm:text-2xl">
                {item}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
