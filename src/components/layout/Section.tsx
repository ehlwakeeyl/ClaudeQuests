import { type ReactNode } from "react";
import clsx from "clsx";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  label: string;
}

/** Consistent chapter wrapper: gives every chapter a stable scroll anchor and a landmark for assistive tech. */
export function Section({ id, children, className, label }: SectionProps) {
  return (
    <section
      id={`chapter-${id}`}
      aria-label={label}
      className={clsx("relative w-full", className)}
    >
      {children}
    </section>
  );
}
