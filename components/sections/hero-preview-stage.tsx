"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroData } from "@/lib/data/hero";

/**
 * Layered visual showcase of three editorial website mockups (Cafe, Bookstore, Restaurant).
 * Uses subtle Framer Motion floating loops that respect prefers-reduced-motion via MotionConfig.
 */
export function HeroPreviewStage() {
  const { cafe, bookstore, restaurant } = heroData.previews;

  return (
    <div
      aria-label="Preview of website designs crafted by EXYLET"
      className="relative mx-auto w-full max-w-xl pt-4 pb-8 sm:pb-14 lg:max-w-none lg:py-8"
    >
      {/* Subtle warm editorial backdrop shape */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 top-8 bottom-12 -z-10 rounded-[2rem] bg-beige/70"
      />

      {/* 1. Large Desktop Website Preview: Cafe */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full sm:w-[90%]"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ y: -4 }}
          className="overflow-hidden rounded-2xl border border-charcoal/12 bg-white shadow-[0_20px_50px_rgba(41,39,35,0.09)]"
        >
          {/* Minimal browser chrome */}
          <div className="flex items-center justify-between border-b border-charcoal/10 bg-ivory px-3.5 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-charcoal/20" />
              <span className="h-2 w-2 rounded-full bg-charcoal/20" />
              <span className="h-2 w-2 rounded-full bg-charcoal/20" />
            </div>
            <span className="rounded-full bg-beige/70 px-3 py-0.5 text-[10px] font-medium tracking-wide text-charcoal/65">
              {cafe.domain}
            </span>
            <span className="w-8" aria-hidden="true" />
          </div>

          {/* Cafe editorial mockup content */}
          <div className="grid grid-cols-1 bg-ivory/60 sm:grid-cols-12">
            <div className="flex flex-col justify-between p-5 sm:col-span-6 sm:p-6">
              <div>
                <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-widest text-charcoal/55">
                  <span>{cafe.brand}</span>
                  <span>Menu</span>
                </div>
                <p className="mt-5 text-[10px] font-semibold uppercase tracking-widest text-brick-red">
                  {cafe.eyebrow}
                </p>
                <h2 className="mt-1.5 font-heading text-lg font-semibold leading-snug text-charcoal sm:text-xl">
                  {cafe.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
                  {cafe.subtitle}
                </p>
              </div>
              <div className="mt-5">
                <span className="inline-flex items-center rounded-full bg-charcoal px-3 py-1 text-[11px] font-medium text-ivory">
                  {cafe.cta}
                </span>
              </div>
            </div>

            <div className="relative aspect-[16/10] sm:col-span-6 sm:aspect-auto sm:min-h-[220px]">
              <Image
                src={cafe.imageSrc}
                alt={cafe.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 280px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Overlapping lower row on mobile, absolute layered on sm+ */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-0 sm:block">
        {/* 2. Smaller Overlapping Preview: Bookstore */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 sm:-mt-10 sm:ml-4 sm:w-[54%]"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: 7,
              delay: 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ y: -3 }}
            className="overflow-hidden rounded-xl border border-charcoal/12 bg-white shadow-[0_16px_40px_rgba(41,39,35,0.1)]"
          >
            <div className="grid grid-cols-12 items-stretch">
              <div className="relative col-span-5 min-h-[112px]">
                <Image
                  src={bookstore.imageSrc}
                  alt={bookstore.imageAlt}
                  fill
                  sizes="(max-width: 640px) 40vw, 150px"
                  className="object-cover"
                />
              </div>
              <div className="col-span-7 flex flex-col justify-between bg-ivory p-3.5">
                <div>
                  <span className="inline-block rounded-full bg-exylet-orange/25 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-charcoal">
                    {bookstore.editionLabel}
                  </span>
                  <p className="mt-2 font-heading text-xs font-semibold leading-snug text-charcoal sm:text-sm">
                    {bookstore.title}
                  </p>
                </div>
                <p className="mt-2 text-[10px] font-medium text-charcoal/60">
                  {bookstore.brand} · {bookstore.eyebrow}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* 3. Mobile Website Preview: Restaurant */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 mx-auto w-[210px] sm:mx-0 sm:ml-auto sm:-mt-40 sm:mr-1 sm:w-[196px]"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 5.5,
              delay: 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ y: -4 }}
            className="rounded-[1.75rem] border-[5px] border-charcoal bg-charcoal p-1 shadow-[0_22px_50px_rgba(41,39,35,0.18)]"
          >
            {/* Mobile screen */}
            <div className="overflow-hidden rounded-[1.35rem] bg-ivory">
              {/* Notch bar */}
              <div className="flex justify-center bg-ivory pt-2 pb-1.5">
                <span
                  aria-hidden="true"
                  className="h-1 w-10 rounded-full bg-charcoal/20"
                />
              </div>

              <div className="relative h-28 w-full">
                <Image
                  src={restaurant.imageSrc}
                  alt={restaurant.imageAlt}
                  fill
                  sizes="196px"
                  className="object-cover"
                />
              </div>

              <div className="p-3.5 text-left">
                <p className="text-[9px] font-semibold uppercase tracking-widest text-brick-red">
                  {restaurant.eyebrow}
                </p>
                <p className="mt-0.5 font-heading text-sm font-semibold text-charcoal">
                  {restaurant.brand}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-charcoal/75">
                  {restaurant.title}
                </p>
                <p className="mt-2 text-[9px] text-charcoal/55">
                  {restaurant.hours}
                </p>
                <span className="mt-2.5 block w-full rounded-full bg-exylet-orange py-1.5 text-center text-[10px] font-semibold text-charcoal">
                  {restaurant.cta}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
