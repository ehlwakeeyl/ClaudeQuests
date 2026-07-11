"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";

interface FloatingParticlesProps {
  count?: number;
  color?: string;
  className?: string;
}

/** Soft floating light motes — a light-touch atmosphere layer, never the focal point. */
export function FloatingParticles({
  count = 18,
  color = "bg-golden/40",
  className = "",
}: FloatingParticlesProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const capability = useDeviceCapability();
  const total = capability === "low" ? Math.min(6, count) : count;

  const particles = useMemo(
    () =>
      Array.from({ length: total }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 6,
      })),
    [total]
  );

  if (prefersReducedMotion) return null;

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute rounded-full blur-[1px] ${color}`}
          style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
          animate={{ y: [-14, 14, -14], opacity: [0.15, 0.7, 0.15] }}
          // An infinitely-looping ambient drift is the one place a spring is the wrong tool: it
          // decelerates hard into each keyframe then "kicks" again at full velocity on repeat,
          // which reads as mechanical. A smooth ease-in-out loop is what breathing/floating motion
          // actually wants.
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
