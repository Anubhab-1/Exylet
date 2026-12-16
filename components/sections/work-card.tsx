import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WorkCardSize, WorkCardTone, WorkConcept } from "@/lib/data/work";
import { cn } from "@/lib/utils/cn";

interface WorkCardProps {
  readonly concept: WorkConcept;
  readonly exploreLabel: string;
}

const SIZE_CLASSES: Record<WorkCardSize, string> = {
  feature: "md:col-span-7",
  compact: "md:col-span-5",
  medium: "md:col-span-6",
  wide: "md:col-span-12",
};

const TONE_CLASSES: Record<WorkCardTone, string> = {
  ivory: "bg-ivory text-charcoal border-charcoal/12",
  beige: "bg-ivory/85 text-charcoal border-charcoal/12",
  white: "bg-white text-charcoal border-charcoal/12",
  charcoal: "bg-charcoal text-ivory border-charcoal",
};

/**
 * Editorial showcase card for a single EXYLET demo concept.
 */
export function WorkCard({ concept, exploreLabel }: WorkCardProps) {
  const isDark = concept.tone === "charcoal";
  const isWide = concept.size === "wide";

  return (
    <Link
      href={concept.href}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(41,39,35,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red focus-visible:ring-offset-2 focus-visible:ring-offset-beige",
        SIZE_CLASSES[concept.size],
        TONE_CLASSES[concept.tone]
      )}
    >
      <article
        className={cn(
          "flex h-full flex-col",
          isWide && "lg:grid lg:grid-cols-12 lg:items-stretch"
        )}
      >
        {/* Visual Photography */}
        <div
          className={cn(
            "relative overflow-hidden bg-beige/50",
            isWide
              ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]"
              : concept.size === "compact"
                ? "aspect-[16/11] md:aspect-[4/3]"
                : "aspect-[16/10]"
          )}
        >
          <Image
            src={concept.imageSrc}
            alt={concept.imageAlt}
            fill
            sizes={
              isWide
                ? "(max-width: 1024px) 100vw, 680px"
                : concept.size === "feature"
                  ? "(max-width: 768px) 100vw, 660px"
                  : "(max-width: 768px) 100vw, 540px"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/10"
          />
        </div>

        {/* Editorial Content */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between p-6 sm:p-7",
            isWide && "lg:col-span-5 lg:p-9"
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span
                className={cn(
                  "text-[11px] font-semibold uppercase tracking-[0.18em]",
                  isDark ? "text-exylet-orange" : "text-brick-red"
                )}
              >
                {concept.category}
              </span>
              <span
                className={cn(
                  "font-heading text-xs font-semibold tracking-wider",
                  isDark ? "text-ivory/45" : "text-charcoal/40"
                )}
              >
                {concept.number}
              </span>
            </div>

            <h3
              className={cn(
                "mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-[1.65rem]",
                isDark ? "text-ivory" : "text-charcoal"
              )}
            >
              {concept.brand}
            </h3>

            <p
              className={cn(
                "mt-2.5 text-sm leading-relaxed sm:text-base",
                isDark ? "text-ivory/75" : "text-charcoal/75"
              )}
            >
              {concept.description}
            </p>
          </div>

          <div
            className={cn(
              "mt-6 flex items-center justify-between border-t pt-4",
              isDark ? "border-ivory/15" : "border-charcoal/10"
            )}
          >
            <span
              className={cn(
                "text-sm font-semibold transition-colors",
                isDark
                  ? "text-ivory group-hover:text-exylet-orange"
                  : "text-charcoal group-hover:text-brick-red"
              )}
            >
              {exploreLabel}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                "h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                isDark ? "text-exylet-orange" : "text-brick-red"
              )}
            />
          </div>
        </div>
      </article>
    </Link>
  );
}
