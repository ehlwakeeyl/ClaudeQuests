"use client";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** A faint, animated film-grain layer that keeps every flat gradient feeling like celluloid. */
export function GrainOverlay() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <svg
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-[90] h-full w-full opacity-[0.05] mix-blend-overlay ${
        prefersReducedMotion ? "" : "animate-grain"
      }`}
      style={{ transform: "scale(1.5)" }}
    >
      <filter id="site-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#site-grain)" />
    </svg>
  );
}
