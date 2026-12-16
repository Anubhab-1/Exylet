import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Subtle top utility strip on all industry demo pages providing:
 * 1. A clear return link to the main EXYLET website.
 * 2. A transparent disclosure that the demo business is fictional.
 */
export function DemoBanner() {
  return (
    <aside
      aria-label="EXYLET demonstration notice"
      className="border-b border-white/10 bg-[#1F1D1A] px-4 py-2 text-[#FAF7F1]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-2">
        <Link
          href="/#work"
          className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold tracking-wide text-[#E9A15F] transition-colors hover:text-[#FAF7F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A15F]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to EXYLET</span>
        </Link>
        <p className="text-[11px] leading-snug text-[#FAF7F1]/75">
          An illustrative website concept by Exylet. Business details and
          content are fictional.
        </p>
      </div>
    </aside>
  );
}
