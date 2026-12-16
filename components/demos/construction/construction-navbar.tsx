"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { constructionData } from "@/lib/data/construction";

/**
 * Minimal architectural sticky navigation bar for Form & Frame.
 */
export function ConstructionNavbar() {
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
    <header className="sticky top-0 z-50 border-b border-[#252824]/12 bg-[#F5F4EF]/95 backdrop-blur-md">
      <nav
        aria-label="Form and Frame navigation"
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
      >
        <a
          href="#ff-home"
          className="font-[family-name:var(--font-arch)] text-base font-bold tracking-[0.16em] uppercase text-[#252824] sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A47C59]"
        >
          {constructionData.brand}
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {constructionData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#252824]/75 transition-colors hover:text-[#252824] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A47C59]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={constructionData.navCta.href}
            className="hidden bg-[#252824] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F4EF] transition-colors hover:bg-[#A47C59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A47C59] sm:inline-flex"
          >
            {constructionData.navCta.label}
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="ff-mobile-menu"
            aria-label={isOpen ? "Close studio menu" : "Open studio menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#252824]/20 text-[#252824] lg:hidden"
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
            id="ff-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#252824]/12 bg-[#F5F4EF] lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {constructionData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-3 text-sm font-medium uppercase tracking-widest text-[#252824]/85 hover:bg-[#E9E7DF]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={constructionData.navCta.href}
                onClick={() => setIsOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center bg-[#252824] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F4EF]"
              >
                {constructionData.navCta.label}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
