"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { heroData } from "@/lib/data/hero";

const Hero3DCanvas = dynamic(
  () =>
    import("@/components/sections/hero-3d-canvas").then(
      (mod) => mod.Hero3DCanvas
    ),
  { ssr: false }
);

const CAPABILITIES = [
  "WEB DESIGN",
  "E-COMMERCE",
  "LANDING PAGES",
  "REDESIGN",
  "BASIC SEO",
] as const;

/**
 * Minimal futuristic 3D spatial Hero section on Deep Obsidian (#141210).
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="surface-dark relative -mt-16 flex min-h-screen flex-col justify-between overflow-hidden bg-[#141210] pt-28 pb-8 text-ivory sm:-mt-[68px] sm:pt-32 lg:pt-36 lg:pb-10"
    >
      {/* Slow-breathing warm amber & brick-red atmospheric glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 48%, rgba(233, 161, 95, 0.14), transparent 55%), radial-gradient(circle at 58% 54%, rgba(215, 53, 37, 0.08), transparent 45%)",
        }}
      />

      {/* Live 3D Smoked Obsidian & Molten Amber Ribbon Scene */}
      <Hero3DCanvas />

      {/* Left-to-right obsidian readability gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141210]/85 via-[#141210]/45 to-transparent"
      />

      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      {/* Minimal Foreground Typography & Controls */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          {/* Micro-Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/70"
          >
            <span>{heroData.eyebrow}</span>
            <span aria-hidden="true" className="text-ivory/30">
              ·
            </span>
            <span className="inline-flex items-center gap-2 text-ivory/85">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brick-red opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brick-red" />
              </span>
              <span>{heroData.availabilityLabel}</span>
            </span>
          </motion.div>

          {/* Monumental Minimal Headline */}
          <h1
            id="hero-heading"
            className="mt-6 font-heading text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-ivory sm:text-5xl lg:text-[4rem]"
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
                        ? "inline-block bg-gradient-to-r from-[#FAF7F1] via-[#E9A15F] to-[#D73525] bg-clip-text text-transparent"
                        : "block text-ivory"
                    }
                  >
                    {line.text}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          {/* Concise Support Copy */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed text-ivory/70 sm:text-lg"
          >
            {heroData.supportingCopy}
          </motion.p>

          {/* Sleek Futuristic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href={heroData.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-full bg-exylet-orange px-7 py-3.5 text-sm font-bold text-charcoal transition-all duration-200 hover:bg-ivory hover:shadow-[0_0_32px_rgba(233,161,95,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210]"
            >
              <span>{heroData.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href={heroData.secondaryCta.href}
              className="group inline-flex items-center gap-1.5 rounded-full border border-ivory/20 bg-ivory/[0.05] px-7 py-3.5 text-sm font-semibold text-ivory backdrop-blur-md transition-all duration-200 hover:border-exylet-orange hover:bg-ivory/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange focus-visible:ring-offset-2 focus-visible:ring-offset-[#141210]"
            >
              <span>{heroData.secondaryCta.label}</span>
              <ArrowUpRight
                className="h-4 w-4 text-exylet-orange transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Minimal Bottom Edge Strip */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/55">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {CAPABILITIES.map((cap, index) => (
              <span key={cap} className="inline-flex items-center gap-2.5">
                <span>{cap}</span>
                {index < CAPABILITIES.length - 1 ? (
                  <span aria-hidden="true" className="text-exylet-orange/60">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </p>

          <a
            href="#about"
            className="inline-flex items-center gap-1.5 text-ivory/65 transition-colors hover:text-exylet-orange focus-visible:text-exylet-orange"
          >
            <span>SCROLL</span>
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
