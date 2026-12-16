"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { BrewCanArt } from "@/components/demos/brewery/brew-can-art";
import { FadeIn } from "@/components/animations/fade-in";
import {
  breweryData,
  type BrewCategory,
  type BrewProduct,
} from "@/lib/data/brewery";
import { cn } from "@/lib/utils/cn";

/**
 * Interactive "Our Brews" showcase with category filters and product detail modal.
 */
export function BreweryBrews() {
  const { brews } = breweryData;
  const [activeCategory, setActiveCategory] = useState<BrewCategory>("All");
  const [selectedBrew, setSelectedBrew] = useState<BrewProduct | null>(null);

  const visibleBrews =
    activeCategory === "All"
      ? brews.items
      : brews.items.filter((b) => b.filterGroup === activeCategory);

  useEffect(() => {
    if (!selectedBrew) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedBrew(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedBrew]);

  return (
    <section
      id="foundry-brews"
      aria-labelledby="foundry-brews-heading"
      className="bg-[#171916] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F1EBDD]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D99A43]">
                {brews.eyebrow}
              </p>
            </FadeIn>
            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="foundry-brews-heading"
                className="mt-3 font-[family-name:var(--font-condensed)] text-4xl font-extrabold tracking-tight uppercase text-[#F1EBDD] sm:text-5xl lg:text-6xl"
              >
                {brews.headline}
              </h2>
            </FadeIn>
            <p className="mt-2.5 max-w-xl text-sm text-[#F1EBDD]/70">
              {brews.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Brew categories"
            className="flex flex-wrap gap-2"
          >
            {brews.categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "border px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99A43]",
                    isSelected
                      ? "border-[#D99A43] bg-[#D99A43] text-[#171916]"
                      : "border-[#F1EBDD]/20 bg-[#252923] text-[#F1EBDD]/80 hover:border-[#B66B43] hover:text-[#F1EBDD]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleBrews.map((brew) => (
            <article
              key={brew.id}
              className="group flex flex-col justify-between border border-[#F1EBDD]/12 bg-[#252923] p-6 transition-colors hover:border-[#B66B43]/60"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-[#F1EBDD]/55">
                  <span>{brew.style}</span>
                  <span className="text-[#D99A43]">{brew.abv}</span>
                </div>

                <div className="my-7 transition-transform duration-300 group-hover:-translate-y-1.5">
                  <BrewCanArt
                    batch={brew.batch}
                    name={brew.name}
                    style={brew.style}
                    abv={brew.abv}
                    tone={brew.tone}
                  />
                </div>

                <h3 className="font-[family-name:var(--font-condensed)] text-3xl font-bold tracking-tight uppercase text-[#F1EBDD]">
                  {brew.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F1EBDD]/75">
                  {brew.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#F1EBDD]/12 pt-4">
                <span className="font-[family-name:var(--font-condensed)] text-xl font-bold text-[#D99A43]">
                  ₹{brew.priceInr}{" "}
                  <span className="font-sans text-[10px] font-normal text-[#F1EBDD]/50">
                    (Demo)
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedBrew(brew)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F1EBDD] transition-colors hover:text-[#D99A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99A43]"
                >
                  <span>Brew Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedBrew ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBrew(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="brew-modal-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl border border-[#F1EBDD]/20 bg-[#252923] p-6 text-[#F1EBDD] shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#F1EBDD]/15 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D99A43]">
                    {selectedBrew.batch} · {selectedBrew.style} ·{" "}
                    {selectedBrew.abv}
                  </p>
                  <h3
                    id="brew-modal-title"
                    className="mt-1 font-[family-name:var(--font-condensed)] text-4xl font-extrabold uppercase text-[#F1EBDD]"
                  >
                    {selectedBrew.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBrew(null)}
                  aria-label="Close brew details"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#F1EBDD]/20 text-[#F1EBDD]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <BrewCanArt
                    batch={selectedBrew.batch}
                    name={selectedBrew.name}
                    style={selectedBrew.style}
                    abv={selectedBrew.abv}
                    tone={selectedBrew.tone}
                  />
                </div>
                <div className="space-y-4 sm:col-span-7">
                  <p className="text-sm leading-relaxed text-[#F1EBDD]/85">
                    {selectedBrew.description}
                  </p>
                  <div className="border-t border-[#F1EBDD]/12 pt-3 text-xs">
                    <p className="font-bold uppercase tracking-wider text-[#D99A43]">
                      Tasting Notes
                    </p>
                    <p className="mt-1 text-[#F1EBDD]/80">
                      {selectedBrew.tastingNotes}
                    </p>
                  </div>
                  <div className="border-t border-[#F1EBDD]/12 pt-3 text-xs">
                    <p className="font-bold uppercase tracking-wider text-[#D99A43]">
                      Hops
                    </p>
                    <p className="mt-1 text-[#F1EBDD]/80">
                      {selectedBrew.hops}
                    </p>
                  </div>
                  <div className="border-t border-[#F1EBDD]/12 pt-3">
                    <p className="font-[family-name:var(--font-condensed)] text-2xl font-bold text-[#F1EBDD]">
                      ₹{selectedBrew.priceInr}{" "}
                      <span className="font-sans text-xs font-normal text-[#F1EBDD]/60">
                        — Fictional portfolio demo only
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
