import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface PageHeaderProps {
  readonly breadcrumb: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly tag?: string;
  readonly compact?: boolean;
}

/**
 * Reusable dark Charcoal (.bg-kinetic-grid-dark) header banner for standalone agency routes.
 */
export function PageHeader({
  breadcrumb,
  eyebrow,
  title,
  description,
  tag,
  compact = false,
}: PageHeaderProps) {
  return (
    <section
      aria-labelledby="page-header-heading"
      className={cn(
        "surface-dark relative -mt-16 overflow-hidden border-b-[1.5px] border-ivory/15 bg-kinetic-grid-dark text-ivory sm:-mt-[68px]",
        compact
          ? "pt-32 pb-10 lg:pt-36 lg:pb-12"
          : "pt-32 pb-14 lg:pt-36 lg:pb-16"
      )}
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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/65"
          >
            <Link
              href="/"
              className="transition-colors hover:text-exylet-orange focus-visible:text-exylet-orange"
            >
              HOME
            </Link>
            <span
              aria-hidden="true"
              className="exylet-shear inline-block h-2.5 w-2 bg-brick-red"
            />
            <span className="text-exylet-orange">{breadcrumb}</span>
          </nav>

          {tag ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/5 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/80">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-exylet-orange"
              />
              <span>{tag}</span>
            </span>
          ) : null}
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-exylet-orange">
          {eyebrow}
        </p>

        <h1
          id="page-header-heading"
          className="mt-3 max-w-4xl font-heading text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-ivory sm:text-5xl lg:text-6xl"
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
