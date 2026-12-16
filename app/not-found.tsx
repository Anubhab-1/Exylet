import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { brandConfig } from "@/lib/config/brand";

export default function NotFound() {
  return (
    <main className="surface-dark relative -mt-16 flex flex-1 items-center justify-center overflow-hidden bg-kinetic-grid-dark px-4 pt-28 pb-20 text-ivory sm:-mt-[68px] sm:px-6 sm:pt-32">
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      <div className="relative z-10 w-full max-w-2xl rounded-xl border-[1.5px] border-ivory/15 bg-[#1E1D1A] p-8 shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:p-12">
        <div className="flex items-center justify-between border-b border-ivory/12 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/65">
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="exylet-shear inline-block h-2.5 w-2 bg-brick-red"
            />
            <span>ERROR // ROUTE NOT FOUND</span>
          </span>
          <span className="text-exylet-orange">{brandConfig.name}</span>
        </div>

        <div className="mt-7 flex items-baseline gap-4">
          <p className="font-heading text-6xl font-extrabold leading-none tracking-[-0.04em] text-exylet-orange sm:text-8xl">
            404
          </p>
          <span
            aria-hidden="true"
            className="exylet-shear inline-block h-6 w-5 bg-brick-red sm:h-8 sm:w-6"
          />
        </div>

        <h1 className="mt-4 font-heading text-2xl font-bold tracking-tight text-ivory sm:text-3xl">
          This page doesn&apos;t exist.
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-ivory/75 sm:text-base">
          The route you requested could not be found on {brandConfig.name}. You
          can return to the studio homepage or explore our industry concepts.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-exylet-orange px-6 py-3 text-sm font-bold text-charcoal transition-colors hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ivory/25 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange"
          >
            <span>Explore Concepts</span>
            <ArrowUpRight className="h-4 w-4 text-exylet-orange" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
