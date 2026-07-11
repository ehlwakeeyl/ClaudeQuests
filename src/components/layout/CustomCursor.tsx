"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "./CursorContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** A soft, growing cursor that reacts to interactive elements. Hidden on touch devices. */
export function CustomCursor() {
  const { variant, label } = useCursor();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isTouch, setIsTouch] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // Deliberately tighter than the site's standard micro-spring: the cursor has to track the
  // actual pointer closely or it reads as laggy rather than "soft."
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (isTouch || prefersReducedMotion) return null;

  // Base box stays at the largest size; every other variant is expressed as a `scale` of it so
  // resizing the cursor animates a transform, not `width`/`height` (which would force layout on
  // every frame of the transition).
  const BASE = 88;
  const scales: Record<typeof variant, number> = {
    default: 14 / BASE,
    hover: 56 / BASE,
    view: 1,
    drag: 72 / BASE,
  };

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        width: BASE,
        height: BASE,
      }}
    >
      <motion.div
        animate={{ scale: scales[variant], opacity: variant === "default" ? 0.85 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="flex h-full w-full items-center justify-center rounded-full border border-soft bg-soft/90"
      >
        {label && (
          <span className="font-body text-[0.6rem] uppercase tracking-widest text-charcoal">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
