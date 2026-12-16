"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { WorkConcept } from "@/lib/data/work";
import { cn } from "@/lib/utils/cn";

interface WorkCardProps {
  readonly concept: WorkConcept;
  readonly index: number;
  readonly isFiltered?: boolean;
}

/**
 * Dark architectural showcase card with subtle desktop pointer spotlight and hover lift.
 */
export function WorkCard({
  concept,
  index,
  isFiltered = false,
}: WorkCardProps) {
  const [spotlight, setSpotlight] = useState<{ x: number; y: number } | null>(
    null
  );

  const isLead = !isFiltered && index === 0;
  const isCompanion = !isFiltered && index === 1;
  const isFifth = !isFiltered && index === 4;

  const imageAspectClass = isLead
    ? "aspect-[16/10] lg:aspect-auto lg:h-[310px]"
    : isCompanion
      ? "aspect-[16/10] lg:aspect-auto lg:h-[310px]"
      : isFifth
        ? "aspect-[16/10] md:aspect-[16/9] lg:aspect-auto lg:h-[230px]"
        : "aspect-[16/10] lg:aspect-auto lg:h-[240px]";

  const imageSizes = isLead
    ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 660px"
    : isCompanion
      ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 470px"
      : isFifth
        ? "(max-width: 1024px) 100vw, 370px"
        : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 540px";

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="h-full"
    >
      <Link
        href={concept.href}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight(null)}
        className="group relative flex h-full flex-col overflow-hidden rounded-xl border-[1.5px] border-ivory/15 bg-[#1E1D1A] transition-colors duration-200 hover:border-exylet-orange focus-visible:border-exylet-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
      >
        {/* Subtle cursor-following warm amber sheen */}
        {spotlight ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 hidden opacity-70 transition-opacity duration-300 md:block"
            style={{
              background: `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, rgba(233, 161, 95, 0.12), transparent 65%)`,
            }}
          />
        ) : null}

        {/* Top Coordinate Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-ivory/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span className="truncate text-ivory/80">
            <span className="font-bold text-exylet-orange">
              {concept.number}
            </span>{" "}
            <span className="text-ivory/35">{"//"}</span>{" "}
            <span>{concept.category}</span>
          </span>
          <span className="flex shrink-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="exylet-shear inline-block h-2.5 w-2 bg-brick-red opacity-45 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 text-ivory/50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-exylet-orange group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:text-exylet-orange"
            />
          </span>
        </div>

        {/* Framed Visual Stage */}
        <div
          className={cn(
            "relative z-10 overflow-hidden border-b border-ivory/10 bg-charcoal",
            imageAspectClass
          )}
        >
          <Image
            src={concept.imageSrc}
            alt={concept.imageAlt}
            fill
            sizes={imageSizes}
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1D1A]/80 via-transparent to-transparent"
          />

          {/* Kinetic Floating Pill on Hover / Focus */}
          <span
            aria-hidden="true"
            className="absolute right-3.5 bottom-3.5 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-exylet-orange px-3.5 py-1.5 text-[11px] font-bold text-charcoal opacity-0 shadow-lg transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          >
            <span>Explore Live Concept</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Bottom Editorial Footer */}
        <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <h3 className="font-heading text-xl font-bold tracking-tight text-ivory transition-colors duration-200 group-hover:text-exylet-orange lg:text-2xl">
              {concept.brand}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory/70">
              {concept.description}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-ivory/10 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory/50">
            <span>{concept.href}</span>
            <span className="text-exylet-orange/85 transition-colors group-hover:text-exylet-orange">
              View Demo
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
