"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { heroData } from "@/lib/data/hero";

/**
 * Dimensional modular showcase frame displaying three clickable EXYLET demo concepts
 * layered over the studio sculpture backdrop.
 */
export function HeroPreviewStage() {
  const { cafe, bookstore, restaurant } = heroData.previews;

  return (
    <div
      aria-label="Preview of website designs crafted by EXYLET"
      className="relative mx-auto w-full max-w-xl lg:max-w-none"
    >
      <div className="relative overflow-hidden rounded-2xl border-[1.5px] border-ivory/15 bg-[#1E1D1A] p-4 shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:p-5">
        {/* SVG Corner Crosshairs */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-2.5 z-20 h-3.5 w-3.5 text-exylet-orange/65"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path d="M1 8V1H8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-2.5 z-20 h-3.5 w-3.5 text-exylet-orange/65"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path d="M8 1H15V8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-3.5 w-3.5 text-exylet-orange/65"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path d="M1 8V15H8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 bottom-2.5 z-20 h-3.5 w-3.5 text-exylet-orange/65"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path d="M8 15H15V8" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        {/* Studio Sculpture Backdrop — clearly visible in upper-right & lower-left negative space */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <Image
            src="/images/art-direction/hero-modular-sculpture.png"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover object-center opacity-80"
            priority
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 60% 42%, transparent 32%, rgba(30, 29, 26, 0.78) 100%)",
            }}
          />
        </div>

        {/* Coordinate Header Bar */}
        <div className="relative z-10 mb-3.5 flex items-center justify-between border-b border-ivory/15 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/75">
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="exylet-shear inline-block h-2 w-2.5 bg-brick-red"
            />
            <span>CONCEPT SHOWCASE {"//"} 01–03</span>
          </span>
          <span className="text-exylet-orange">INTERACTIVE DEMOS</span>
        </div>

        {/* Layered Interactive Demo Previews */}
        <div className="relative z-10 pb-1 sm:pb-2">
          {/* 1. Large Desktop Website Preview: Solstice Roasters (Cafe) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, scale: 1.01 }}
            className="relative z-10 w-full sm:w-[80%]"
          >
            <Link
              href="/demos/cafe"
              className="group block overflow-hidden rounded-xl border-[1.5px] border-ivory/25 bg-ivory shadow-[0_24px_50px_rgba(0,0,0,0.45)] transition-colors hover:border-exylet-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange"
            >
              <div className="flex items-center justify-between border-b border-charcoal/10 bg-white px-3.5 py-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-charcoal/25" />
                  <span className="h-2 w-2 rounded-full bg-charcoal/25" />
                  <span className="h-2 w-2 rounded-full bg-charcoal/25" />
                </div>
                <span className="rounded-full bg-beige/70 px-3 py-0.5 text-[10px] font-medium tracking-wide text-charcoal/70">
                  {cafe.domain}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-charcoal/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brick-red"
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 bg-ivory sm:grid-cols-12">
                <div className="flex flex-col justify-between p-4 sm:col-span-6 sm:p-4">
                  <div>
                    <span className="inline-block rounded-sm bg-exylet-orange/25 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-charcoal">
                      01 · Cafe Concept
                    </span>
                    <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-widest text-brick-red">
                      {cafe.eyebrow}
                    </p>
                    <h2 className="mt-1 font-heading text-base font-bold leading-snug text-charcoal">
                      {cafe.title}
                    </h2>
                    <p className="mt-1 text-[11px] leading-relaxed text-charcoal/70">
                      {cafe.subtitle}
                    </p>
                  </div>
                  <div className="mt-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-charcoal px-3 py-1 text-[10px] font-semibold text-ivory transition-colors group-hover:bg-brick-red">
                      <span>{cafe.cta}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="relative aspect-[16/10] sm:col-span-6 sm:aspect-auto sm:min-h-[184px]">
                  <Image
                    src={cafe.imageSrc}
                    alt={cafe.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover"
                    priority
                    loading="eager"
                  />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Lower Cards: clear of "View Menu" button, letting sculpture peek in upper-right & lower-left */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-3 sm:block">
            {/* 2. Bookstore Preview: Alder & Page */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="relative z-20 sm:ml-4 sm:w-[54%]"
            >
              <Link
                href="/demos/bookstore"
                className="group block overflow-hidden rounded-xl border-[1.5px] border-ivory/25 bg-white shadow-[0_20px_44px_rgba(0,0,0,0.45)] transition-colors hover:border-exylet-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange"
              >
                <div className="grid grid-cols-12 items-stretch">
                  <div className="relative col-span-5 min-h-[104px]">
                    <Image
                      src={bookstore.imageSrc}
                      alt={bookstore.imageAlt}
                      fill
                      sizes="(max-width: 640px) 40vw, 130px"
                      className="object-cover"
                    />
                  </div>
                  <div className="col-span-7 flex flex-col justify-between bg-ivory p-3">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="inline-block rounded-sm bg-exylet-orange px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-charcoal">
                          02 · Bookstore
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-charcoal/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brick-red"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1.5 font-heading text-xs font-bold leading-snug text-charcoal">
                        {bookstore.title}
                      </p>
                    </div>
                    <p className="mt-1.5 text-[10px] font-medium text-charcoal/65">
                      {bookstore.brand}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* 3. Mobile Device Frame: Osteria Campo (Restaurant) */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.015 }}
              className="relative z-30 mx-auto w-[200px] sm:mx-0 sm:ml-auto sm:-mt-40 sm:mr-0 sm:w-[178px]"
            >
              <Link
                href="/demos/restaurant"
                className="group block rounded-[1.65rem] border-[4px] border-[#3A3732] bg-[#171614] p-1 shadow-[0_24px_54px_rgba(0,0,0,0.55)] transition-colors hover:border-exylet-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange"
              >
                <div className="overflow-hidden rounded-[1.25rem] bg-ivory">
                  <div className="flex items-center justify-between bg-ivory px-3 pt-2 pb-1">
                    <span className="text-[8px] font-bold uppercase tracking-wider text-brick-red">
                      03 · Dining
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1 w-7 rounded-full bg-charcoal/20"
                    />
                    <ArrowUpRight
                      className="h-3 w-3 text-charcoal/50 group-hover:text-brick-red"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative h-20 w-full">
                    <Image
                      src={restaurant.imageSrc}
                      alt={restaurant.imageAlt}
                      fill
                      sizes="178px"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-2.5 text-left">
                    <p className="font-heading text-xs font-bold text-charcoal">
                      {restaurant.brand}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-snug text-charcoal/75">
                      {restaurant.title}
                    </p>
                    <p className="mt-1 text-[8.5px] text-charcoal/55">
                      {restaurant.hours}
                    </p>
                    <span className="mt-2 block w-full rounded-full bg-exylet-orange py-1 text-center text-[9.5px] font-bold text-charcoal transition-colors group-hover:bg-charcoal group-hover:text-ivory">
                      {restaurant.cta}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
