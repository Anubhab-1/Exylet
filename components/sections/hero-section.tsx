"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroPreviewStage } from "@/components/sections/hero-preview-stage";
import { heroData } from "@/lib/data/hero";

const CAPABILITIES = [
  "WEB DESIGN",
  "E-COMMERCE",
  "LANDING PAGES",
  "REDESIGN",
  "BASIC SEO",
] as const;

/**
 * Kinetic Modular Studio hero section on dark Charcoal (#292723) architectural grid.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="surface-dark relative -mt-16 flex flex-col justify-between overflow-x-clip bg-kinetic-grid-dark pt-28 pb-8 text-ivory sm:-mt-[68px] sm:pt-32 lg:min-h-[88vh] lg:pt-32 lg:pb-10"
    >
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      {/* Warm studio spotlight behind right showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 45%, rgba(233, 161, 95, 0.14), transparent 60%)",
        }}
      />

      {/* Main Split Content */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] xl:gap-14">
        {/* Left Column: Kinetic Typography & Controls */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span
              aria-hidden="true"
              className="exylet-shear inline-block h-3.5 w-3 bg-brick-red"
            />
            <div className="inline-flex items-center gap-2.5 rounded-full border border-ivory/15 bg-ivory/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/90">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-exylet-orange opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brick-red" />
              </span>
              <span>{heroData.eyebrow}</span>
              <span className="text-ivory/35">·</span>
              <span className="text-exylet-orange">
                {heroData.availabilityLabel}
              </span>
            </div>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-5 font-heading text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] text-ivory sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem]"
          >
            {heroData.headlineLines.map((line, index) => {
              const isLastLine = index === heroData.headlineLines.length - 1;
              return (
                <span key={line.text} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + index * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      isLastLine
                        ? "relative inline-block text-exylet-orange"
                        : "block text-ivory"
                    }
                  >
                    {line.text}
                    {isLastLine ? (
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.4,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="exylet-shear mt-2 block h-2 w-28 origin-left bg-brick-red sm:w-36"
                      />
                    ) : null}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg"
          >
            {heroData.supportingCopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href={heroData.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-full border-[1.5px] border-exylet-orange bg-exylet-orange px-6 py-3.5 text-sm font-bold text-charcoal transition-all duration-200 hover:border-ivory hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            >
              <span>{heroData.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={heroData.secondaryCta.href}
              className="group inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ivory/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-ivory transition-all duration-200 hover:border-ivory hover:bg-ivory hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
            >
              <span>{heroData.secondaryCta.label}</span>
              <ArrowUpRight
                className="h-4 w-4 text-exylet-orange transition-colors group-hover:text-brick-red"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>

        {/* Right Column: Dimensional Modular Showcase */}
        <div>
          <HeroPreviewStage />
        </div>
      </div>

      {/* Bottom Modular Capabilities Spec Strip */}
      <div className="relative z-10 mx-auto mt-8 w-full max-w-6xl px-4 sm:px-6 lg:mt-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ivory/12 pt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/65">
          {CAPABILITIES.map((cap, index) => (
            <span key={cap} className="inline-flex items-center gap-4">
              <span>{cap}</span>
              {index < CAPABILITIES.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="exylet-shear inline-block h-2.5 w-1.5 bg-brick-red"
                />
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
