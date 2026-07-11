"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { useSectionParallax } from "@/hooks/useSectionParallax";
import { ImagineSection } from "./ImagineSection";

/**
 * Chapter 6 — hope, spoken plainly: a sequence of futures worth scrolling toward.
 * As with Journey, only the heading animates via transform — `ImagineSection` pins the
 * viewport with GSAP, and a transformed ancestor would break that pin.
 */
export function ChapterHope() {
  const heading = useSectionParallax<HTMLDivElement>();

  return (
    <Section id="hope" label="Chapter six: Hope" aura="gold" className="bg-charcoal">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 md:px-12 md:pt-40">
        <motion.div ref={heading.ref} style={heading.style}>
          <ChapterHeading number="06" kicker="What we dare to imagine" title="Hope" />
        </motion.div>
      </div>
      <ImagineSection />
    </Section>
  );
}
