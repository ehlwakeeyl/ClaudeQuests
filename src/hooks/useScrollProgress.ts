"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap";

interface Options {
  start?: string;
  end?: string;
  pin?: boolean;
  scrub?: boolean | number;
}

/**
 * Tracks 0→1 scroll progress of an element through the viewport via GSAP ScrollTrigger.
 * Used by sections that need to drive their own timeline (chapter reveals, timeline scrubs, maps).
 */
export function useScrollProgress<T extends HTMLElement>(
  options: Options = {}
): { ref: RefObject<T | null>; progress: number } {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);
  const { start = "top bottom", end = "bottom top", pin = false, scrub = true } = options;

  useEffect(() => {
    ensureGsapRegistered();
    if (!ref.current) return;

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start,
      end,
      pin,
      scrub,
      onUpdate: (self) => setProgress(self.progress),
    });

    return () => trigger.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, end, pin, scrub]);

  return { ref, progress };
}
