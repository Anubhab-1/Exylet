"use client";

import { ArrowUp } from "lucide-react";
import { constructionData } from "@/lib/data/construction";

/**
 * Minimal architectural footer for Form & Frame.
 */
export function ConstructionFooter() {
  function handleBackToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="border-t border-[#F5F4EF]/12 bg-[#252824] py-16 text-[#F5F4EF]">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F5F4EF]/12 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-[family-name:var(--font-arch)] text-xl font-bold tracking-[0.16em] uppercase text-[#F5F4EF]">
              {constructionData.brand}
            </p>
            <p className="mt-1 text-xs tracking-wider text-[#8A8A80]">
              {constructionData.discipline}
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex w-fit items-center gap-2 border border-[#F5F4EF]/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#F5F4EF]/85 transition-colors hover:border-[#A47C59] hover:text-[#A47C59]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-[#F5F4EF]/70">
              {constructionData.footer.statement}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47C59]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F4EF]/75">
              {constructionData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F5F4EF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47C59]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F4EF]/75">
              {constructionData.services.items.map((service) => (
                <li key={service.number}>
                  <a
                    href="#ff-services"
                    className="transition-colors hover:text-[#F5F4EF]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47C59]">
              Contact &amp; Social (Demo)
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-[#F5F4EF]/65">
              {constructionData.footer.contactPlaceholders.map((item) => (
                <li key={item}>{item}</li>
              ))}
              {constructionData.footer.socialPlaceholders.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#F5F4EF]/10 pt-6 text-xs text-[#8A8A80]">
          <p>{constructionData.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
