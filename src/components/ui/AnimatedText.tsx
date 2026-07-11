"use client";

import { motion, type Variants } from "framer-motion";
import { ElementType } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SPRING_CINEMATIC, REVEAL_Y, REVEAL_STAGGER } from "@/lib/motion";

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
  /** Delay, in seconds, before the stagger begins. */
  delay?: number;
  /** Seconds between each word's reveal — slower reads as more deliberate. */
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

const wordVariants: Variants = {
  hidden: { y: "115%", opacity: 0 },
  visible: { y: "0%", opacity: 1, transition: SPRING_CINEMATIC },
};

const fadeOnlyVariants: Variants = {
  hidden: { opacity: 0, y: REVEAL_Y },
  visible: { opacity: 1, y: 0, transition: SPRING_CINEMATIC },
};

/**
 * Headlines reveal word by word through a masked rise — never letter by letter, which reads
 * as gimmicky and hurts legibility. Used for headlines and quotes throughout the film's chapters.
 */
export function AnimatedText({
  text,
  as = "p",
  className,
  delay = 0,
  stagger = REVEAL_STAGGER,
  once = true,
}: AnimatedTextProps) {
  const Component = motionTags[as];
  const prefersReducedMotion = usePrefersReducedMotion();
  const words = text.split(" ");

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
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden"
          style={{ verticalAlign: "top" }}
        >
          <motion.span className="inline-block" variants={wordVariants}>
            {word}
            {index < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}

/** A calm rise-and-fade for quotes and body copy that shouldn't feel too theatrical. */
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
