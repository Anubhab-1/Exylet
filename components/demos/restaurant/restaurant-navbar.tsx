"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { restaurantData } from "@/lib/data/restaurant";

/**
 * Sticky Deep Olive Green navigation bar for Osteria Campo.
 */
export function RestaurantNavbar() {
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
    <header className="sticky top-0 z-50 border-b border-[#F7F3EB]/12 bg-[#2B3A2C]/95 text-[#F7F3EB] backdrop-blur-md">
      <nav
        aria-label="Osteria Campo navigation"
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        <a
          href="#osteria-home"
          className="flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15B3E]"
        >
          <span className="font-[family-name:var(--font-cormorant)] text-xl font-semibold tracking-[0.14em] text-[#F7F3EB] sm:text-2xl">
            {restaurantData.brand}
          </span>
          <span className="hidden text-[10px] italic tracking-wider text-[#F7F3EB]/65 sm:block">
            {restaurantData.tagline}
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {restaurantData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#F7F3EB]/80 transition-colors hover:text-[#F7F3EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15B3E]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={restaurantData.navCta.href}
            className="hidden rounded-sm bg-[#C15B3E] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#F7F3EB] transition-colors hover:bg-[#a94d32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EB] sm:inline-flex"
          >
            {restaurantData.navCta.label}
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="osteria-mobile-menu"
            aria-label={isOpen ? "Close restaurant menu" : "Open restaurant menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F7F3EB]/20 text-[#F7F3EB] transition-colors hover:bg-[#F7F3EB]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C15B3E] lg:hidden"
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
            id="osteria-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#F7F3EB]/12 bg-[#2B3A2C] lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {restaurantData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-3 text-base font-medium text-[#F7F3EB]/85 transition-colors hover:bg-[#F7F3EB]/10 hover:text-[#F7F3EB]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={restaurantData.navCta.href}
                onClick={() => setIsOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center rounded-sm bg-[#C15B3E] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#F7F3EB]"
              >
                {restaurantData.navCta.label}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
