"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, X } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import {
  constructionData,
  type ConstructionProject,
  type ProjectCategoryFilter,
} from "@/lib/data/construction";
import { cn } from "@/lib/utils/cn";

/**
 * Asymmetric featured projects portfolio with category filters and detail modal.
 */
export function ConstructionProjects() {
  const { projects } = constructionData;
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryFilter>("All");
  const [selectedProject, setSelectedProject] =
    useState<ConstructionProject | null>(null);

  const visibleProjects =
    activeCategory === "All"
      ? projects.items
      : projects.items.filter((p) => p.filterGroup === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="ff-projects"
      aria-labelledby="ff-projects-heading"
      className="border-y border-[#252824]/12 bg-[#E9E7DF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#252824]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C59]">
                {projects.eyebrow}
              </p>
            </FadeIn>
            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="ff-projects-heading"
                className="mt-3 font-[family-name:var(--font-arch)] text-4xl font-bold tracking-tight uppercase text-[#252824] sm:text-5xl"
              >
                {projects.headline}
              </h2>
            </FadeIn>
            <p className="mt-2.5 text-sm text-[#252824]/75">
              {projects.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap gap-2"
          >
            {projects.categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A47C59]",
                    isSelected
                      ? "border-[#252824] bg-[#252824] text-[#F5F4EF]"
                      : "border-[#252824]/20 bg-white/80 text-[#252824]/80 hover:border-[#252824]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={cn(
                "group flex flex-col justify-between border border-[#252824]/15 bg-white",
                activeCategory === "All" ? project.spanClass : "md:col-span-6"
              )}
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E9E7DF]">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em]">
                    <span className="text-[#A47C59]">{project.category}</span>
                    <span className="text-[#8A8A80]">{project.number}</span>
                  </div>
                  <h3 className="mt-2.5 font-[family-name:var(--font-arch)] text-2xl font-bold text-[#252824]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#8A8A80]">
                    {project.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#252824]/75">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#252824]/10 px-6 py-4 sm:px-7">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#252824] transition-colors hover:text-[#A47C59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A47C59]"
                >
                  <span>Project Dossier</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252824]/70 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="ff-project-modal-title"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#252824]/20 bg-[#F5F4EF] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#252824]/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C59]">
                    {selectedProject.number} · {selectedProject.category}
                  </p>
                  <h3
                    id="ff-project-modal-title"
                    className="mt-1 font-[family-name:var(--font-arch)] text-2xl font-bold text-[#252824] sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project dossier"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#252824]/20 text-[#252824]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative mt-5 aspect-[16/9] overflow-hidden border border-[#252824]/12 bg-[#E9E7DF]">
                <Image
                  src={selectedProject.imageSrc}
                  alt={selectedProject.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#252824]/85 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#252824]/15 pt-5 text-xs sm:grid-cols-3">
                <div>
                  <span className="block font-semibold uppercase tracking-wider text-[#8A8A80]">
                    Location
                  </span>
                  <span className="mt-1 flex items-center gap-1 font-medium text-[#252824]">
                    <MapPin className="h-3 w-3 text-[#A47C59]" aria-hidden="true" />
                    {selectedProject.location}
                  </span>
                </div>
                <div>
                  <span className="block font-semibold uppercase tracking-wider text-[#8A8A80]">
                    Scope
                  </span>
                  <span className="mt-1 block font-medium text-[#252824]">
                    {selectedProject.scope}
                  </span>
                </div>
                <div>
                  <span className="block font-semibold uppercase tracking-wider text-[#8A8A80]">
                    Footprint
                  </span>
                  <span className="mt-1 block font-medium text-[#252824]">
                    {selectedProject.area}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
