"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SCROLL_SPRING } from "@/lib/motion";

export type AuraTone = "gold" | "forest" | "earth" | "navy" | "sand";

const toneClass: Record<AuraTone, string> = {
  gold: "bg-golden/25",
  forest: "bg-forest-50/25",
  earth: "bg-earth-50/20",
  navy: "bg-golden/10",
  sand: "bg-sand/25",
};

/**
 * A soft glowing "aura" that drifts at its own rate as the chapter scrolls past — the ambient
 * parallax layer behind every chapter — plus a faint top/bottom vignette that blends the hard
 * chapter-to-chapter color cut into a softer dissolve. Purely decorative (aria-hidden) and lives
 * as a sibling within the section, never wrapping chapter content, so it can't interfere with a
 * GSAP-pinned descendant elsewhere in the same section.
 */
export function SectionAura({ tone = "gold" }: { tone?: AuraTone }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const y = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-140, 180]);
  const x = useTransform(smoothProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-40, 40]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        style={{ y, x }}
        className={`absolute left-1/2 top-1/4 h-[55vw] w-[55vw] max-h-[620px] max-w-[620px] -translate-x-1/2 rounded-full blur-[110px] ${toneClass[tone]}`}
      />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-charcoal/40 to-transparent md:h-48" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal/40 to-transparent md:h-48" />
    </div>
  );
}
