"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { cafeData, type MenuCategory } from "@/lib/data/cafe";
import { cn } from "@/lib/utils/cn";

/**
 * Interactive signature menu showcase with Coffee / Bakery tabs and full-menu overlay.
 */
export function CafeMenu() {
  const { menu } = cafeData;
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("coffee");
  const [showFullMenu, setShowFullMenu] = useState(false);

  const items = activeCategory === "coffee" ? menu.coffee : menu.bakery;
  const featureImage = menu.featureImages[activeCategory];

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
      id="cafe-menu"
      aria-labelledby="cafe-menu-heading"
      className="bg-[#F5F0E7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#302820]/12 pb-8 md:flex-row md:items-end">
          <div>
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#795C45]">
                {menu.eyebrow}
              </p>
            </FadeIn>
            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="cafe-menu-heading"
                className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-medium tracking-tight text-[#302820] sm:text-4xl lg:text-[2.75rem]"
              >
                {menu.headline}
              </h2>
            </FadeIn>
            <p className="mt-2.5 text-sm text-[#302820]/70 sm:text-base">
              {menu.subtitle}
            </p>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex w-fit rounded-full border border-[#302820]/15 bg-white p-1"
          >
            {(["coffee", "bakery"] as const).map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795C45]",
                    isSelected
                      ? "bg-[#302820] text-[#F5F0E7]"
                      : "text-[#302820]/70 hover:text-[#302820]"
                  )}
                >
                  {category === "coffee" ? "Coffee" : "Bakery"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Items & Paired Photograph */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ul className="divide-y divide-[#302820]/12 border-b border-[#302820]/12">
              {items.map((item) => (
                <li key={item.name} className="py-5 first:pt-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl font-medium text-[#302820] sm:text-2xl">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-base font-semibold text-[#795C45]">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#302820]/75">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setShowFullMenu(true)}
                className="inline-flex items-center rounded-full border border-[#302820] px-6 py-3 text-sm font-medium text-[#302820] transition-colors hover:bg-[#302820] hover:text-[#F5F0E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795C45]"
              >
                {menu.ctaLabel}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#302820]/10 bg-white">
              <Image
                src={featureImage.src}
                alt={featureImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full Menu Modal Overlay */}
      <AnimatePresence>
        {showFullMenu ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#302820]/60 p-4 backdrop-blur-xs"
            onClick={() => setShowFullMenu(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="full-menu-modal-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#302820]/15 bg-[#F5F0E7] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#302820]/12 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#795C45]">
                    {cafeData.brand}
                  </p>
                  <h3
                    id="full-menu-modal-title"
                    className="mt-1 font-[family-name:var(--font-playfair)] text-2xl font-medium text-[#302820]"
                  >
                    Full Sample Menu
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFullMenu(false)}
                  aria-label="Close full menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#302820]/15 text-[#302820] hover:bg-[#302820]/5"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-8">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#92947B]">
                    Coffee Bar
                  </h4>
                  <ul className="mt-3 divide-y divide-[#302820]/10">
                    {menu.coffee.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-4 py-3"
                      >
                        <div>
                          <p className="font-medium text-[#302820]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#302820]/70">
                            {item.note}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-semibold text-[#795C45]">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#92947B]">
                    Bakery Counter
                  </h4>
                  <ul className="mt-3 divide-y divide-[#302820]/10">
                    {menu.bakery.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-4 py-3"
                      >
                        <div>
                          <p className="font-medium text-[#302820]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#302820]/70">
                            {item.note}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-semibold text-[#795C45]">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
