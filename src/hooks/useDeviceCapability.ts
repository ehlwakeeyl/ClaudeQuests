"use client";

import { useEffect, useState } from "react";

/**
 * Rough heuristic for dialing back decorative effects (particle counts, blur layers)
 * on lower-end devices, independent of the user's reduced-motion preference.
 */
export function useDeviceCapability(): "high" | "low" {
  const [capability, setCapability] = useState<"high" | "low">("high");

  useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const isSmallViewport = window.innerWidth < 760;

    if (cores <= 4 || memory <= 4 || (isCoarsePointer && isSmallViewport)) {
      setCapability("low");
    }
  }, []);

  return capability;
}
