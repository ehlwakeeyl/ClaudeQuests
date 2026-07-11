import { type ReactNode } from "react";
import clsx from "clsx";
import { SectionAura, type AuraTone } from "@/components/ui/SectionAura";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  label: string;
  /** Ambient parallax glow tone behind the chapter. Pass "none" to skip it (e.g. the map/starfield chapters bring their own background treatment). */
  aura?: AuraTone | "none";
}

/** Consistent chapter wrapper: gives every chapter a stable scroll anchor and a landmark for assistive tech. */
export function Section({ id, children, className, label, aura = "gold" }: SectionProps) {
  return (
    <section
      id={`chapter-${id}`}
      aria-label={label}
      className={clsx("relative w-full", className)}
    >
      {aura !== "none" && <SectionAura tone={aura} />}
      {children}
    </section>
  );
}
