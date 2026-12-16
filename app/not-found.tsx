import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { brandConfig } from "@/lib/config/brand";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center bg-ivory px-4 py-24 sm:px-6">
      <div className="w-full max-w-xl rounded-2xl border border-charcoal/12 bg-white p-8 sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brick-red">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
          The route you requested could not be found on {brandConfig.name}. You
          can return to the studio homepage or explore our industry concepts.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-charcoal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to EXYLET Home</span>
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center rounded-full border border-charcoal/20 px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-exylet-orange hover:bg-exylet-orange/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red"
          >
            Explore Concepts
          </Link>
        </div>
      </div>
    </main>
  );
}
