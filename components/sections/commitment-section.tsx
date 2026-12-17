"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { commitmentData } from "@/lib/data/commitment";

/**
 * Full-bleed EXYLET Orange (#E9A15F) kinetic manifesto break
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
                <span
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-8"
                >
                  <span>{item.replace(/\.$/, "")}</span>
                  <span className="exylet-shear inline-block h-2.5 w-2 bg-exylet-orange" />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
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

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full border-[1.5px] border-charcoal bg-charcoal px-7 py-3.5 text-sm font-bold text-ivory transition-colors duration-200 hover:bg-ivory hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-exylet-orange"
            >
              <span>Start a conversation</span>
              <ArrowUpRight
                className="h-4 w-4 text-exylet-orange transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brick-red"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
