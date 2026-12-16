"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { brandConfig } from "@/lib/config/brand";
import { footerData } from "@/lib/data/footer";

/**
 * Creative agency footer with navigation columns, placeholders, back-to-top, and oversized typography.
 */
export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/demos")) {
    return null;
  }

  function handleBackToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="overflow-hidden border-t border-ivory/12 bg-charcoal pt-16 text-ivory sm:pt-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Top Headline & Back to Top */}
        <div className="flex flex-col justify-between gap-8 border-b border-ivory/12 pb-12 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full bg-ivory px-4 py-2">
              <Image
                src={brandConfig.logo.src}
                alt={brandConfig.logo.alt}
                width={116}
                height={32}
                className="h-5 w-auto object-contain mix-blend-multiply sm:h-6"
              />
            </div>

            <h2 className="mt-6 font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-4xl lg:text-5xl">
              {footerData.headline}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-ivory/20 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory/85 transition-colors hover:border-exylet-orange hover:text-exylet-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange"
          >
            <span>{footerData.backToTopLabel}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Multi-Column Links & Placeholders */}
        <div className="grid grid-cols-2 gap-10 py-12 sm:grid-cols-3 lg:grid-cols-5">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-exylet-orange">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {footerData.companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-ivory focus-visible:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-exylet-orange">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {footerData.serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-ivory focus-visible:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-exylet-orange">
              Demos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {footerData.demoLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-ivory focus-visible:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-exylet-orange">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/65">
              {footerData.contactPlaceholders.map((item) => (
                <li key={item.label}>
                  <span className="block text-[11px] uppercase tracking-wider text-ivory/40">
                    {item.label}
                  </span>
                  <span>{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-exylet-orange">
              Social
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/65">
              {footerData.socialPlaceholders.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-6 pb-8 text-xs text-ivory/50 sm:flex-row sm:items-center">
          <p>{footerData.copyrightNotice}</p>
          <p>{brandConfig.tagline}</p>
        </div>
      </div>

      {/* Oversized Editorial Brand Typography */}
      <div
        aria-hidden="true"
        className="mx-auto w-full max-w-6xl select-none px-4 sm:px-6"
      >
        <p className="font-heading text-[21vw] font-bold leading-[0.82] tracking-tighter text-ivory/[0.06] sm:text-[18vw] lg:text-[12.5rem]">
          {brandConfig.name}
        </p>
      </div>
    </footer>
  );
}
