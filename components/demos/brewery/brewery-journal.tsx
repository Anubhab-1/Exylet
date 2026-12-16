"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import {
  breweryData,
  type BreweryJournalArticle,
} from "@/lib/data/brewery";

/**
 * Editorial journal section with lightweight article reader modal.
 */
export function BreweryJournal() {
  const { journal } = breweryData;
  const [activeArticle, setActiveArticle] =
    useState<BreweryJournalArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveArticle(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeArticle]);

  return (
    <section
      id="foundry-journal"
      aria-labelledby="foundry-journal-heading"
      className="bg-[#171916] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B66B43]">
              {journal.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="foundry-journal-heading"
              className="mt-3 font-[family-name:var(--font-condensed)] text-4xl font-extrabold tracking-tight uppercase text-[#F1EBDD] sm:text-5xl lg:text-6xl"
            >
              {journal.headline}
            </h2>
          </FadeIn>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {journal.articles.map((article, index) => (
            <FadeIn
              key={article.id}
              inView
              delay={0.06 + index * 0.06}
              yOffset={12}
            >
              <article className="group flex h-full flex-col justify-between border border-[#F1EBDD]/12 bg-[#252923] p-5">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#171916]">
                    <Image
                      src={article.imageSrc}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D99A43]">
                    {article.category}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-condensed)] text-3xl font-bold leading-tight uppercase text-[#F1EBDD]">
                    {article.headline}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F1EBDD]/75">
                    {article.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F1EBDD]/12 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F1EBDD] transition-colors hover:text-[#D99A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99A43]"
                  >
                    <span>Read Dispatch</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          >
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-labelledby="foundry-journal-modal-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#F1EBDD]/20 bg-[#252923] p-6 text-[#F1EBDD] shadow-2xl sm:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#F1EBDD]/15 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D99A43]">
                    {activeArticle.category} · {activeArticle.readTime}
                  </p>
                  <h3
                    id="foundry-journal-modal-title"
                    className="mt-1.5 font-[family-name:var(--font-condensed)] text-3xl font-extrabold uppercase text-[#F1EBDD] sm:text-4xl"
                  >
                    {activeArticle.headline}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close dispatch"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#F1EBDD]/20 text-[#F1EBDD]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative mt-6 aspect-[16/9] overflow-hidden bg-[#171916]">
                <Image
                  src={activeArticle.imageSrc}
                  alt={activeArticle.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#F1EBDD]/85">
                {activeArticle.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
