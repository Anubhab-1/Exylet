"use client";

import { motion } from "framer-motion";
import { WorkCard } from "@/components/sections/work-card";
import { workData } from "@/lib/data/work";

const GRID_SPAN_CLASSES: readonly string[] = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
];

/**
 * Dark Charcoal (#292723) Kinetic Modular Showcase grid for the five demo concepts.
 */
export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="surface-dark relative overflow-hidden border-t-[1.5px] border-ivory/15 bg-kinetic-grid-dark py-20 text-ivory sm:py-24 lg:py-28"
    >
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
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
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-exylet-orange">
                {workData.eyebrow}
              </p>
            </motion.div>

            <motion.h2
              id="work-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-4 font-heading text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-ivory sm:text-5xl lg:text-[3rem]"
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
                  {workData.heading}
                </motion.span>
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-ivory/75 sm:text-lg">
              {workData.supportingText}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/5 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/80">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-exylet-orange"
              />
              <span>05 INTERACTIVE CONCEPTS {"//"} FICTIONAL DEMO BRANDS</span>
            </div>
          </motion.div>
        </div>

        {/* Asymmetric Modular Exhibition Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-12">
          {workData.concepts.map((concept, index) => (
            <motion.div
              key={concept.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: 0.05 + index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={GRID_SPAN_CLASSES[index] ?? "lg:col-span-4"}
            >
              <WorkCard concept={concept} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
