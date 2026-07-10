"use client";

import { motion, type Variants } from "framer-motion";
import { ElementType } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const motionTags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
  div: motion.div,
  blockquote: motion.blockquote,
} as const;

type TagName = keyof typeof motionTags;

interface AnimatedTextProps {
  text: string;
  as?: TagName;
  className?: string;
  /** Split unit for the reveal animation. */
  splitBy?: "word" | "char";
  /** Delay, in seconds, before the stagger begins. */
  delay?: number;
  /** Seconds between each word/char reveal — slower reads as more deliberate. */
  stagger?: number;
  once?: boolean;
}

const container: Variants = {
  hidden: {},
  visible: (custom: { delay: number; stagger: number }) => ({
    transition: {
      delayChildren: custom.delay,
      staggerChildren: custom.stagger,
    },
  }),
};

const unitVariants: Variants = {
  hidden: { y: "115%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeOnlyVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};

/**
 * Letters or words breathe into view individually through a masked reveal,
 * used for headlines and quotes throughout the film's chapters.
 */
export function AnimatedText({
  text,
  as = "p",
  className,
  splitBy = "word",
  delay = 0,
  stagger = 0.06,
  once = true,
}: AnimatedTextProps) {
  const Component = motionTags[as];
  const prefersReducedMotion = usePrefersReducedMotion();
  const units = splitBy === "char" ? Array.from(text) : text.split(" ");

  if (prefersReducedMotion) {
    const Static = as as ElementType;
    return <Static className={className}>{text}</Static>;
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.6 }}
      variants={container}
      custom={{ delay, stagger }}
    >
      {units.map((unit, index) => (
        <span
          key={`${unit}-${index}`}
          className="inline-block overflow-hidden"
          style={{ verticalAlign: "top" }}
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={splitBy === "char" ? unitVariants : unitVariants}
          >
            {unit === " " ? " " : unit}
            {splitBy === "word" && index < units.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}

/** Simple fade-in for quotes and body copy that shouldn't feel too theatrical. */
export function FadeInText({
  text,
  as = "p",
  className,
}: {
  text: string;
  as?: TagName;
  className?: string;
}) {
  const Component = motionTags[as];
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    const Static = as as ElementType;
    return <Static className={className}>{text}</Static>;
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeOnlyVariants}
    >
      {text}
    </Component>
  );
}
