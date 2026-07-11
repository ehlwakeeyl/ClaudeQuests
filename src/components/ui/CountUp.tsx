"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface CountUpProps {
  value: number;
  duration?: number;
  className?: string;
  /** Formats the in-progress number on every frame. Defaults to locale thousands separators. */
  format?: (n: number) => string;
}

/**
 * A number that counts smoothly up from zero once it enters the viewport, and never repeats
 * the count on subsequent visits. Used anywhere a real figure from the site's content — not a
 * fabricated statistic — deserves a little weight (e.g. a district's population).
 */
export function CountUp({ value, duration = 1.4, className, format }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);
  const formatter = format ?? ((n: number) => Math.round(n).toLocaleString());

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;
    // A tween, not a spring: a spring can overshoot its target before settling, which for a
    // counter means briefly showing a number past the real one and dropping back — for a figure
    // like a population count, that reads as wrong, not organic.
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [inView, prefersReducedMotion, value, duration]);

  return (
    <span ref={ref} className={className}>
      {formatter(display)}
    </span>
  );
}
