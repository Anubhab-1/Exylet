import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { HeroPreviewStage } from "@/components/sections/hero-preview-stage";
import { heroData } from "@/lib/data/hero";

/**
 * Editorial split-layout hero section for the EXYLET homepage.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Copy & CTAs */}
        <div className="lg:col-span-6">
          <FadeIn delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brick-red">
              {heroData.eyebrow}
            </p>
          </FadeIn>

          <FadeIn delay={0.12} yOffset={14}>
            <h1
              id="hero-heading"
              className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[3.35rem]"
            >
              {heroData.headlineLines.map((line) => (
                <span
                  key={line.text}
                  className={
                    line.accent ? "block text-brick-red" : "block text-charcoal"
                  }
                >
                  {line.text}
                </span>
              ))}
            </h1>
          </FadeIn>

          <FadeIn delay={0.2} yOffset={12}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/80 sm:text-lg">
              {heroData.supportingCopy}
            </p>
          </FadeIn>

          <FadeIn delay={0.28} yOffset={12}>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={heroData.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-ivory transition-all duration-200 hover:-translate-y-0.5 hover:bg-charcoal/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                <span>{heroData.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={heroData.secondaryCta.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/20 bg-white/70 px-6 py-3.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:border-exylet-orange hover:bg-exylet-orange/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick-red focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                <span>{heroData.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 text-brick-red" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.34} yOffset={8}>
            <div className="mt-6 flex items-center gap-2.5 text-sm text-charcoal/70">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-exylet-orange ring-4 ring-exylet-orange/25"
              />
              <span>{heroData.availabilityLabel}</span>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Layered Website Preview Composition */}
        <div className="lg:col-span-6">
          <HeroPreviewStage />
        </div>
      </div>
    </section>
  );
}
