"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { breweryData } from "@/lib/data/brewery";

/**
 * Industrial sticky navigation bar for Foundry Brewing Co.
 */
export function BreweryNavbar() {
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
    <header className="sticky top-0 z-50 border-b border-[#F1EBDD]/12 bg-[#171916]/95 text-[#F1EBDD] backdrop-blur-md">
      <nav
        aria-label="Foundry Brewing Co. navigation"
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
      >
        <a
          href="#foundry-home"
          className="font-[family-name:var(--font-condensed)] text-xl font-extrabold tracking-[0.08em] uppercase text-[#F1EBDD] sm:text-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99A43]"
        >
          {breweryData.brand}
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {breweryData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F1EBDD]/75 transition-colors hover:text-[#D99A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99A43]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={breweryData.navCta.href}
            className="hidden bg-[#B66B43] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F1EBDD] transition-colors hover:bg-[#D99A43] hover:text-[#171916] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1EBDD] sm:inline-flex"
          >
            {breweryData.navCta.label}
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="foundry-mobile-menu"
            aria-label={isOpen ? "Close brewery menu" : "Open brewery menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F1EBDD]/20 text-[#F1EBDD] transition-colors hover:border-[#D99A43] lg:hidden"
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
            id="foundry-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#F1EBDD]/12 bg-[#171916] lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {breweryData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-3 text-sm font-semibold uppercase tracking-widest text-[#F1EBDD]/85 hover:bg-[#252923]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={breweryData.navCta.href}
                onClick={() => setIsOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center bg-[#B66B43] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F1EBDD]"
              >
                {breweryData.navCta.label}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
