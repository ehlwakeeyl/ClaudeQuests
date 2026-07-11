"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const variants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.92 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 22, mass: 0.8, delay },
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
