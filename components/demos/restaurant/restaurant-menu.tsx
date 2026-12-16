"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import {
  restaurantData,
  type RestaurantMenuCategory,
} from "@/lib/data/restaurant";
import { cn } from "@/lib/utils/cn";

/**
 * Signature menu with working category filters and Full Menu modal.
 */
export function RestaurantMenu() {
  const { menu } = restaurantData;
  const [activeCategory, setActiveCategory] =
    useState<RestaurantMenuCategory>("antipasti");
  const [showFullMenu, setShowFullMenu] = useState(false);

  const visibleDishes = menu.dishes.filter(
    (dish) => dish.category === activeCategory
  );

  useEffect(() => {
    if (!showFullMenu) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setShowFullMenu(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showFullMenu]);

  return (
    <section
      id="osteria-menu"
      aria-labelledby="osteria-menu-heading"
      className="border-y border-[#2A211B]/10 bg-[#EFE8DA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#2A211B]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C15B3E]">
                {menu.eyebrow}
              </p>
            </FadeIn>
            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="osteria-menu-heading"
                className="mt-3 font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-[#2A211B] sm:text-5xl"
              >
                {menu.headline}
              </h2>
            </FadeIn>
            <p className="mt-2.5 text-sm text-[#2A211B]/70 sm:text-base">
              {menu.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Restaurant menu courses"
            className="flex flex-wrap gap-2"
          >
            {menu.categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15B3E]",
                    isSelected
                      ? "border-[#2B3A2C] bg-[#2B3A2C] text-[#F7F3EB]"
                      : "border-[#2A211B]/20 bg-[#F7F3EB]/70 text-[#2A211B]/80 hover:border-[#2B3A2C] hover:text-[#2A211B]"
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Course Dishes */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleDishes.map((dish) => (
            <article
              key={dish.name}
              className="flex flex-col justify-between border border-[#2A211B]/12 bg-[#F7F3EB] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[#2A211B]">
                    {dish.name}
                  </h3>
                  <span className="shrink-0 text-sm font-semibold text-[#C15B3E]">
                    {dish.price}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#2A211B]/75">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <button
            type="button"
            onClick={() => setShowFullMenu(true)}
            className="inline-flex items-center rounded-sm border border-[#2B3A2C] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#2B3A2C] transition-colors hover:bg-[#2B3A2C] hover:text-[#F7F3EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15B3E]"
          >
            {menu.ctaLabel}
          </button>
        </div>
      </div>

      {/* Full Menu Modal */}
      <AnimatePresence>
        {showFullMenu ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211B]/65 p-4 backdrop-blur-xs"
            onClick={() => setShowFullMenu(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="osteria-full-menu-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-3xl overflow-y-auto border border-[#2A211B]/20 bg-[#F7F3EB] p-6 shadow-2xl sm:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#2A211B]/15 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C15B3E]">
                    {restaurantData.brand}
                  </p>
                  <h3
                    id="osteria-full-menu-title"
                    className="mt-1 font-[family-name:var(--font-cormorant)] text-3xl font-semibold text-[#2A211B]"
                  >
                    Full Sample Menu
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFullMenu(false)}
                  aria-label="Close full menu"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#2A211B]/20 text-[#2A211B] hover:bg-[#2A211B]/5"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                {menu.categories.map((cat) => (
                  <div key={cat.id}>
                    <h4 className="border-b border-[#2A211B]/12 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7A3238]">
                      {cat.label}
                    </h4>
                    <ul className="mt-3 divide-y divide-[#2A211B]/10">
                      {menu.dishes
                        .filter((d) => d.category === cat.id)
                        .map((dish) => (
                          <li key={dish.name} className="py-3">
                            <div className="flex items-baseline justify-between gap-3">
                              <span className="font-[family-name:var(--font-cormorant)] text-lg font-semibold text-[#2A211B]">
                                {dish.name}
                              </span>
                              <span className="text-xs font-semibold text-[#C15B3E]">
                                {dish.price}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#2A211B]/70">
                              {dish.description}
                            </p>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
