"use client";

import { motion, type Variants } from "framer-motion";
import clsx from "clsx";
import { type ReactNode } from "react";
import { useMagneticHover } from "@/hooks/useMagneticHover";
import { useCursor } from "@/components/layout/CursorContext";
import { SPRING_MICRO } from "@/lib/motion";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: "primary" | "ghost";
  cursorLabel?: string;
  /** Show the sliding arrow. On by default — set false for a button that isn't "going" anywhere (e.g. a toggle). */
  arrow?: boolean;
}

const buttonVariants: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.04 },
};

const arrowVariants: Variants = {
  rest: { x: 0 },
  hover: { x: 6 },
};

function ArrowIcon() {
  return (
    <motion.svg
      aria-hidden
      variants={arrowVariants}
      transition={SPRING_MICRO}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="ml-2"
    >
      <path
        d="M2 8H14M14 8L9 3M14 8L9 13"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

/** A button that gently pulls toward the cursor, enlarges softly on hover, and settles back with a spring on release. */
export function MagneticButton({
  children,
  onClick,
  href,
  className,
  variant = "primary",
  cursorLabel = "",
  arrow = true,
}: MagneticButtonProps) {
  const magnetic = useMagneticHover(0.3);
  const { setCursor, resetCursor } = useCursor();

  const base =
    "relative inline-flex items-center justify-center rounded-full px-8 py-4 font-body text-sm uppercase tracking-widest transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-golden";
  const variants = {
    primary: "bg-ivory text-charcoal hover:bg-golden hover:text-charcoal",
    ghost: "border border-ivory/40 text-ivory hover:border-golden hover:text-golden",
  };

  const content = (
    <motion.span
      ref={magnetic.ref as React.RefObject<HTMLSpanElement>}
      style={magnetic.style}
      onMouseMove={magnetic.onMouseMove}
      onMouseEnter={() => setCursor("hover", cursorLabel)}
      onMouseLeave={() => {
        magnetic.onMouseLeave();
        resetCursor();
      }}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      variants={buttonVariants}
      transition={SPRING_MICRO}
      className={clsx(base, variants[variant], className)}
    >
      {children}
      {arrow && <ArrowIcon />}
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block">
      {content}
    </button>
  );
}
