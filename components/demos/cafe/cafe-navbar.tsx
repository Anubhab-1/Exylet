"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cafeData } from "@/lib/data/cafe";

/**
 * Sticky editorial navigation bar for Solstice Roasters.
 */
export function CafeNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#302820]/10 bg-[#F5F0E7]/95 backdrop-blur-md">
      <nav
        aria-label="Solstice Roasters navigation"
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
      >
        <a
          href="#cafe-home"
          className="font-[family-name:var(--font-playfair)] text-base font-semibold tracking-[0.14em] text-[#302820] sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795C45]"
        >
          {cafeData.brand}
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {cafeData.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#302820]/75 transition-colors hover:text-[#302820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795C45]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={cafeData.navCta.href}
            className="hidden rounded-full bg-[#302820] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F0E7] transition-colors hover:bg-[#795C45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795C45] sm:inline-flex"
          >
            {cafeData.navCta.label}
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="cafe-mobile-menu"
            aria-label={isOpen ? "Close cafe menu" : "Open cafe menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#302820]/15 text-[#302820] transition-colors hover:bg-[#302820]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795C45] lg:hidden"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="cafe-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#302820]/10 bg-[#F5F0E7] lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {cafeData.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-[#302820]/85 transition-colors hover:bg-[#302820]/5 hover:text-[#302820]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={cafeData.navCta.href}
                onClick={() => setIsOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#302820] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5F0E7]"
              >
                {cafeData.navCta.label}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
