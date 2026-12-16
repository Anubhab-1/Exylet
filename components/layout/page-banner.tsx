import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  readonly breadcrumbLabel: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}

/**
 * Compact dark Charcoal (.bg-kinetic-grid-dark) page header banner for standalone routes.
 */
export function PageBanner({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
}: PageBannerProps) {
  return (
    <section
      aria-labelledby="page-banner-heading"
      className="surface-dark relative -mt-16 overflow-hidden border-b-[1.5px] border-ivory/15 bg-kinetic-grid-dark pt-28 pb-12 text-ivory sm:-mt-[68px] sm:pt-32 sm:pb-16"
    >
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      {/* Subtle radial warm spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 35%, rgba(233, 161, 95, 0.12), transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/65"
        >
          <span
            aria-hidden="true"
            className="exylet-shear inline-block h-2.5 w-2 bg-brick-red"
          />
          <Link
            href="/"
            className="transition-colors hover:text-exylet-orange focus-visible:text-exylet-orange"
          >
            Home
          </Link>
          <ChevronRight className="h-3 w-3 text-ivory/35" aria-hidden="true" />
          <span className="text-exylet-orange">{breadcrumbLabel}</span>
          <span className="hidden text-ivory/35 sm:inline">{"//"}</span>
          <span className="hidden text-ivory/75 sm:inline">{eyebrow}</span>
        </nav>

        <h1
          id="page-banner-heading"
          className="mt-5 font-heading text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] text-ivory sm:text-5xl lg:text-[3.5rem]"
        >
          {title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/75 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
