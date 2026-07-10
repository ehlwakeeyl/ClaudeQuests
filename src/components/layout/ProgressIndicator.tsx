"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** A hairline progress bar tracking how far into the story the visitor has traveled. */
export function ProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      role="progressbar"
      aria-label="Reading progress"
      className="fixed left-0 right-0 top-0 z-[120] h-[2px] origin-left bg-golden"
      style={{ scaleX }}
    />
  );
}
