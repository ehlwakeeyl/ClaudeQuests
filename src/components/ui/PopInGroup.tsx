"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SPRING_CINEMATIC, REVEAL_Y } from "@/lib/motion";

const containerVariants: Variants = {
  hidden: {},
  visible: (stagger: number) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.05 },
  }),
};

/** Exported so elements that can't be a `motion.div` (e.g. phrasing content inside a `<button>`) can still inherit the same pop-in state from a `PopInGroup` ancestor. */
export const popInItemVariants: Variants = {
  hidden: { opacity: 0, y: REVEAL_Y, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: SPRING_CINEMATIC,
  },
};

type Direction = "bottom" | "left" | "right";

/** A gallery-style variant per entrance direction, for rows where alternating left/right/bottom reads as more considered than every item rising from the same place. */
const directionalVariants: Record<Direction, Variants> = {
  bottom: popInItemVariants,
  left: {
    hidden: { opacity: 0, x: -REVEAL_Y, scale: 0.94 },
    visible: { opacity: 1, x: 0, scale: 1, transition: SPRING_CINEMATIC },
  },
  right: {
    hidden: { opacity: 0, x: REVEAL_Y, scale: 0.94 },
    visible: { opacity: 1, x: 0, scale: 1, transition: SPRING_CINEMATIC },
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

export function PopInItem({
  children,
  className,
  direction = "bottom",
}: {
  children: ReactNode;
  className?: string;
  direction?: Direction;
}) {
  return (
    <motion.div className={className} variants={directionalVariants[direction]}>
      {children}
    </motion.div>
  );
}
