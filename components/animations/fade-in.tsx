"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface FadeInProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly yOffset?: number;
  readonly inView?: boolean;
}

/**
 * Subtle editorial fade-in wrapper powered by Framer Motion.
 * Supports both immediate mount animations and scroll-triggered viewport reveals.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  yOffset = 12,
  inView = false,
}: FadeInProps) {
  if (inView) {
    return (
      <motion.div
        initial={{ opacity: 0, y: yOffset }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
