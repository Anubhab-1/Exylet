"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Returns true on touch/coarse-pointer devices or mobile viewports (< 768px)
 * where continuous mouse hover is unavailable.
 */
export function useIsTouchOrMobile(): boolean {
  const [isTouchOrMobile, setIsTouchOrMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      "(hover: none), (pointer: coarse), (max-width: 767px)"
    );
    const update = () => setIsTouchOrMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isTouchOrMobile;
}

/**
 * Tracks which item in a list is currently centered in the mobile viewport
 * so scroll-driven highlights replace desktop mouse-hover interactions.
 */
export function useCenterActiveIndex(enabled: boolean) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  const setItemRef = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      itemRefs.current[index] = el;
    },
    []
  );

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const elements = itemRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const visibleSet = new Set<number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idxAttr = entry.target.getAttribute("data-scroll-index");
          if (idxAttr === null) continue;
          const idx = Number(idxAttr);
          if (entry.isIntersecting) {
            visibleSet.add(idx);
          } else {
            visibleSet.delete(idx);
          }
        }

        if (visibleSet.size === 0) {
          setActiveIndex(null);
          return;
        }

        // Pick the item closest to the vertical center of the viewport
        const viewportCenter = window.innerHeight / 2;
        let closestIdx: number | null = null;
        let closestDist = Number.POSITIVE_INFINITY;

        for (const idx of visibleSet) {
          const el = itemRefs.current[idx];
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const elCenter = rect.top + rect.height / 2;
          const dist = Math.abs(elCenter - viewportCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        }

        setActiveIndex(closestIdx);
      },
      {
        rootMargin: "-32% 0px -32% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [enabled]);

  return {
    setItemRef,
    activeIndex: enabled ? activeIndex : null,
  };
}
