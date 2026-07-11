"use client";

import { useRef } from "react";
import { useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { SCROLL_SPRING } from "@/lib/motion";

interface SectionParallaxStyle {
  opacity: MotionValue<number> | undefined;
  y: MotionValue<number> | undefined;
  scale: MotionValue<number> | undefined;
}

/**
 * Tracks a (typically modestly-sized, e.g. a chapter's heading block) element through the
 * viewport and derives a gentle rise-scale-settle transform from it — the "immersive" entrance
 * every chapter uses. Deliberately meant for elements that are NOT ancestors of a GSAP
 * ScrollTrigger `pin: true` target: an ancestor with a live `transform` becomes the containing
 * block for `position: fixed` descendants, which would break the pin.
 */
export function useSectionParallax<T extends HTMLElement>(): {
  ref: React.RefObject<T | null>;
  style: SectionParallaxStyle;
} {
  const ref = useRef<T | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // A touch of physical trailing lag instead of tracking the raw scroll value 1:1 — this is
  // what makes the entrance read as "moving through space" rather than a scrollbar-driven puppet.
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);

  const opacity = useTransform(smoothProgress, [0, 0.2, 0.82, 1], [0, 1, 1, 0.88]);
  const y = useTransform(smoothProgress, [0, 0.2, 0.82, 1], [72, 0, 0, -28]);
  const scale = useTransform(smoothProgress, [0, 0.2, 1], [0.94, 1, 1.03]);

  if (prefersReducedMotion) {
    return { ref, style: { opacity: undefined, y: undefined, scale: undefined } };
  }

  return { ref, style: { opacity, y, scale } };
}
