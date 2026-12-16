"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WorkCard } from "@/components/sections/work-card";
import { workData } from "@/lib/data/work";
import { cn } from "@/lib/utils/cn";

type WorkFilter = "all" | "hospitality" | "retail" | "architecture";

const WORK_FILTERS: readonly {
  readonly id: WorkFilter;
  readonly label: string;
  readonly ids: readonly string[];
}[] = [
  {
    id: "all",
    label: "All Concepts (05)",
    ids: ["cafe", "restaurant", "bookstore", "brewery", "construction"],
  },
  {
    id: "hospitality",
    label: "Hospitality",
    ids: ["cafe", "restaurant"],
  },
  {
    id: "retail",
    label: "Retail & Craft",
    ids: ["bookstore", "brewery"],
  },
  {
    id: "architecture",
    label: "Architecture",
    ids: ["construction"],
  },
];

const GRID_SPAN_CLASSES: readonly string[] = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
];

/**
 * Dark Charcoal (#292723) Kinetic Modular Showcase grid with animated industry filters.
 */
export function WorkSection() {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>("all");

  const activeIds =
    WORK_FILTERS.find((f) => f.id === activeFilter)?.ids ?? [];
  const filteredConcepts = workData.concepts.filter((c) =>
    activeIds.includes(c.id)
  );
  const isFiltered = activeFilter !== "all";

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

        {/* Interactive Industry Filter Bar with Gliding layoutId Pill */}
        <div
          role="tablist"
          aria-label="Filter showcase concepts by industry"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-ivory/12 pb-6 sm:mt-12"
        >
          {WORK_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange",
                  isSelected
                    ? "text-charcoal"
                    : "border border-ivory/15 bg-ivory/[0.03] text-ivory/75 hover:border-ivory/35 hover:text-ivory"
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="work-filter-pill"
                    aria-hidden="true"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-exylet-orange"
                  />
                ) : null}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Modular Exhibition Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredConcepts.map((concept, index) => (
              <motion.div
                key={concept.id}
                layout
                initial={{ opacity: 0, scale: 0.97, y: 14 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: 0.04 + index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  isFiltered
                    ? filteredConcepts.length === 1
                      ? "md:col-span-2 lg:col-span-8 lg:col-start-3"
                      : "lg:col-span-6"
                    : (GRID_SPAN_CLASSES[index] ?? "lg:col-span-4")
                }
              >
                <WorkCard
                  concept={concept}
                  index={index}
                  isFiltered={isFiltered}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
