"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { brandConfig } from "@/lib/config/brand";
import { cn } from "@/lib/utils/cn";

/**
 * Floating pill navigation bar with responsive mobile drawer and keyboard support.
 */
export function Navbar() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const isOpen = openPathname === pathname;

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (pathname.startsWith("/demos")) {
    return null;
  }

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between rounded-full border border-charcoal/10 bg-ivory/85 px-4 py-2.5 shadow-[0_8px_30px_rgba(41,39,35,0.06)] backdrop-blur-md sm:px-6"
      >
        <Link
          href="/"
          aria-label={`${brandConfig.name} home`}
          className="flex shrink-0 items-center rounded-full py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
        >
          <Image
            src={brandConfig.logo.src}
            alt={brandConfig.logo.alt}
            width={132}
            height={36}
            className="h-6 w-auto object-contain mix-blend-multiply sm:h-7"
            priority
          />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {brandConfig.navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : !item.href.includes("#") && pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red focus-visible:ring-offset-2 focus-visible:ring-offset-ivory",
                  isActive
                    ? "bg-beige text-charcoal"
                    : "text-charcoal/75 hover:bg-beige/60 hover:text-charcoal"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={brandConfig.primaryCta.href}
            className="hidden items-center gap-1.5 rounded-full bg-exylet-orange px-4 py-2 text-sm font-semibold text-charcoal transition-all duration-200 hover:bg-exylet-orange/90 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:inline-flex"
          >
            <span>{brandConfig.primaryCta.label}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpenPathname(isOpen ? null : pathname)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-white/80 text-charcoal transition-colors hover:bg-beige focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red focus-visible:ring-offset-2 focus-visible:ring-offset-ivory md:hidden"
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
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 rounded-3xl border border-charcoal/10 bg-ivory/95 p-4 shadow-[0_16px_40px_rgba(41,39,35,0.1)] backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
              {brandConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.includes("#") && pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenPathname(null)}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red",
                      isActive
                        ? "bg-beige text-charcoal"
                        : "text-charcoal/80 hover:bg-beige/60 hover:text-charcoal"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 border-t border-charcoal/10 pt-3">
              <Link
                href={brandConfig.primaryCta.href}
                onClick={() => setOpenPathname(null)}
                className="flex w-full items-center justify-center gap-1.5 rounded-full bg-exylet-orange px-5 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-exylet-orange/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red"
              >
                <span>{brandConfig.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
