"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SPRING_CINEMATIC, REVEAL_Y } from "@/lib/motion";

const variants: Variants = {
  hidden: { opacity: 0, y: REVEAL_Y, scale: 0.94 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { ...SPRING_CINEMATIC, delay },
  }),
};

/** A single element popping gently into place — the default "item appears" moment throughout the site. */
export function PopIn({
  children,
  className,
  delay = 0,
  amount = 0.35,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={variants}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}
