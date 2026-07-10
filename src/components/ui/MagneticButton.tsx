"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { type ReactNode } from "react";
import { useMagneticHover } from "@/hooks/useMagneticHover";
import { useCursor } from "@/components/layout/CursorContext";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: "primary" | "ghost";
  cursorLabel?: string;
}

/** A button that gently pulls toward the cursor and grows the custom cursor on hover. */
export function MagneticButton({
  children,
  onClick,
  href,
  className,
  variant = "primary",
  cursorLabel = "",
}: MagneticButtonProps) {
  const magnetic = useMagneticHover(0.3);
  const { setCursor, resetCursor } = useCursor();

  const base =
    "relative inline-flex items-center justify-center rounded-full px-8 py-4 font-body text-sm uppercase tracking-widest transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-golden";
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
      className={clsx(base, variants[variant], className)}
    >
      {children}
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
