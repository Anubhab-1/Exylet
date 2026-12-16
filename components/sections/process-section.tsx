"use client";

import { motion } from "framer-motion";
import { processData } from "@/lib/data/process";

/**
 * Soft Beige (#EEE8DC) Development Process section with a connected horizontal rail on desktop
 * and a vertical spine timeline on tablet/mobile.
 */
export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-beige py-20 text-charcoal sm:py-24 lg:py-28"
    >
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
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
              {processData.eyebrow}
            </p>
          </motion.div>

          <motion.h2
            id="process-heading"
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
                {processData.heading}
              </motion.span>
            </span>
          </motion.h2>
        </div>

        {/* Desktop Connected Horizontal Modular Rail */}
        <div className="relative mt-16 hidden lg:block">
          {/* Base architectural rail */}
          <div
            aria-hidden="true"
            className="absolute top-[22px] right-0 left-0 h-[1.5px] bg-charcoal/20"
          />
          {/* Scroll-triggered progress line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[22px] right-0 left-0 h-[2px] origin-left bg-brick-red"
          />

          <div className="grid grid-cols-4 gap-6">
            {processData.steps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.08 + index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between border-b-[2px] border-charcoal/20 pt-16 pb-7 transition-colors duration-200 hover:border-brick-red"
              >
                {/* Kinetic node marker on the rail */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 flex h-11 w-11 items-center justify-center border-[1.5px] border-charcoal bg-charcoal font-mono text-xs font-bold tabular-nums text-ivory transition-colors duration-200 group-hover:bg-exylet-orange group-hover:text-charcoal"
                >
                  {step.number}
                </div>

                <div>
                  <span className="font-heading text-4xl font-extrabold tabular-nums tracking-tight text-charcoal/15 transition-colors duration-200 group-hover:text-brick-red/35">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-bold tracking-wider text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                    {step.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Tablet & Mobile Vertical Spine Timeline */}
        <div className="relative mt-12 ml-5 border-l-[1.5px] border-charcoal/30 pl-8 lg:hidden">
          <div className="flex flex-col gap-9">
            {processData.steps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.05 + index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative border-b border-charcoal/15 pb-6 last:border-b-0 last:pb-0"
              >
                <div
                  aria-hidden="true"
                  className="absolute -left-[53px] top-0 flex h-10 w-10 items-center justify-center border-[1.5px] border-charcoal bg-charcoal font-mono text-xs font-bold tabular-nums text-ivory"
                >
                  {step.number}
                </div>
                <h3 className="font-heading text-lg font-bold tracking-wider text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
