"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const containerVariants: Variants = {
  hidden: {},
  visible: (stagger: number) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.05 },
  }),
};

/** Exported so elements that can't be a `motion.div` (e.g. phrasing content inside a `<button>`) can still inherit the same pop-in state from a `PopInGroup` ancestor. */
export const popInItemVariants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 22, mass: 0.8 },
  },
};

/**
 * Wraps a grid or row of items (cards, tiles, pillars) so they pop into place one after another
 * instead of all at once. Children should be `PopInItem` — they inherit the "hidden"/"visible"
 * label from this container via Framer's variant propagation rather than tracking their own
 * viewport intersection, so the whole group reveals as a single, deliberate beat.
 */
export function PopInGroup({
  children,
  className,
  stagger = 0.12,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  amount?: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={containerVariants}
      custom={stagger}
    >
      {children}
    </motion.div>
  );
}

export function PopInItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={popInItemVariants}>
      {children}
    </motion.div>
  );
}
