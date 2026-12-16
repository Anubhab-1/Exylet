"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { brandConfig } from "@/lib/config/brand";
import { footerData } from "@/lib/data/footer";

/**
 * Kinetic Modular creative agency footer with modular directory and monumental wordmark.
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
    <footer className="surface-dark relative overflow-hidden border-t-[1.5px] border-ivory/15 bg-charcoal pt-16 text-ivory sm:pt-20">
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Top Manifesto Bar */}
        <div className="flex flex-col justify-between gap-8 pb-12 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full bg-white px-4 py-2 shadow-sm">
              <Image
                src={brandConfig.logo.src}
                alt={brandConfig.logo.alt}
                width={116}
                height={32}
                className="h-5 w-auto object-contain sm:h-6"
              />
            </div>

            <h2 className="mt-6 font-heading text-3xl font-extrabold leading-[1.04] tracking-[-0.03em] text-ivory sm:text-4xl lg:text-5xl">
              {footerData.headline}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex w-fit items-center gap-2 rounded-full border-[1.5px] border-ivory/20 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ivory/90 transition-colors hover:border-exylet-orange hover:bg-exylet-orange hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange"
          >
            <span>{footerData.backToTopLabel}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Middle Architectural Directory Grid */}
        <div
          className={`grid grid-cols-2 gap-10 border-y-[1.5px] border-ivory/15 py-12 sm:grid-cols-3 ${
            brandConfig.socials.length > 0 ? "lg:grid-cols-5" : "lg:grid-cols-4"
          }`}
        >
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-exylet-orange">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {footerData.companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-ivory focus-visible:text-ivory"
                  >
                    <span
                      aria-hidden="true"
                      className="exylet-shear inline-block h-2 w-2 bg-brick-red opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-exylet-orange">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {footerData.serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-ivory focus-visible:text-ivory"
                  >
                    <span
                      aria-hidden="true"
                      className="exylet-shear inline-block h-2 w-2 bg-brick-red opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-exylet-orange">
              Demos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
              {footerData.demoLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-ivory focus-visible:text-ivory"
                  >
                    <span
                      aria-hidden="true"
                      className="exylet-shear inline-block h-2 w-2 bg-brick-red opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-exylet-orange">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/75">
              {brandConfig.contact.email ? (
                <li>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-ivory/40">
                    Email
                  </span>
                  <a
                    href={`mailto:${brandConfig.contact.email}`}
                    className="break-all transition-colors hover:text-ivory focus-visible:text-ivory"
                  >
                    {brandConfig.contact.email}
                  </a>
                </li>
              ) : null}
              {brandConfig.contact.whatsapp &&
              brandConfig.contact.whatsappHref ? (
                <li>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-ivory/40">
                    WhatsApp
                  </span>
                  <a
                    href={brandConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-ivory focus-visible:text-ivory"
                  >
                    {brandConfig.contact.whatsapp}
                  </a>
                </li>
              ) : null}
              {brandConfig.contact.location ? (
                <li>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-ivory/40">
                    Location
                  </span>
                  <span>{brandConfig.contact.location}</span>
                </li>
              ) : null}
              <li>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-1.5 text-exylet-orange transition-colors hover:text-ivory focus-visible:text-ivory"
                >
                  <span
                    aria-hidden="true"
                    className="exylet-shear inline-block h-2 w-2 bg-brick-red"
                  />
                  <span>Start a project</span>
                </Link>
              </li>
            </ul>
          </div>

          {brandConfig.socials.length > 0 ? (
            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-exylet-orange">
                Social
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
                {brandConfig.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 transition-colors hover:text-ivory focus-visible:text-ivory"
                    >
                      <span
                        aria-hidden="true"
                        className="exylet-shear inline-block h-2 w-2 bg-brick-red opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                      <span>{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-ivory/10 py-6 text-xs text-ivory/50 sm:flex-row sm:items-center">
          <p>{footerData.copyrightNotice}</p>
          <p>{brandConfig.tagline}</p>
        </div>
      </div>

      {/* Monumental EXYLET Wordmark Finale */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto flex w-full max-w-6xl select-none items-end justify-between overflow-hidden px-4 pt-4 sm:px-6"
      >
        <p className="font-heading text-[clamp(4.2rem,19vw,13.5rem)] font-extrabold leading-[0.84] tracking-[-0.04em] text-ivory/[0.07]">
          {brandConfig.name}
        </p>
        <span className="exylet-shear mb-3 hidden h-8 w-8 shrink-0 bg-brick-red/75 sm:inline-block lg:mb-5 lg:h-12 lg:w-12" />
      </div>
    </footer>
  );
}
