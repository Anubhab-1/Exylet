import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { brandConfig } from "@/lib/config/brand";

interface RoutePlaceholderProps {
  readonly title: string;
  readonly routePath: string;
  readonly category?: string;
}

/**
 * Minimal structural placeholder for scaffolded routes prior to implementation.
 */
export function RoutePlaceholder({
  title,
  routePath,
  category,
}: RoutePlaceholderProps) {
  return (
    <main className="flex-1 flex items-center justify-center px-6 py-24">
      <div className="w-full max-w-xl rounded-2xl border border-charcoal/10 bg-beige/40 p-8 sm:p-10">
        {category ? (
          <p className="text-xs font-medium uppercase tracking-widest text-brick-red">
            {category}
          </p>
        ) : null}
        <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-charcoal/70">
          Route <code className="rounded bg-beige px-1.5 py-0.5 text-charcoal">{routePath}</code> is initialized for {brandConfig.name}. Content will be implemented in a later phase.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-charcoal transition-colors hover:text-brick-red"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to foundation home
          </Link>
        </div>
      </div>
    </main>
  );
}
