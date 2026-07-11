"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { Timeline } from "@/components/timeline/Timeline";
import { useSectionParallax } from "@/hooks/useSectionParallax";

/**
 * Chapter 3 — the leader's own journey, told as a path walked rather than a résumé.
 * Only the heading gets the ambient parallax entrance: `Timeline` pins the viewport with
 * GSAP ScrollTrigger, and an ancestor `transform` would break that pin (it becomes the
 * containing block for the pinned element's `position: fixed`), so nothing above it here
 * animates via transform.
 */
export function ChapterJourney() {
  const heading = useSectionParallax<HTMLDivElement>();

  return (
    <Section
      id="journey"
      label="Chapter three: The Journey"
      aura="earth"
      className="bg-earth-200 pb-10 pt-28 md:pt-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div ref={heading.ref} style={heading.style}>
          <ChapterHeading number="03" kicker="A path walked together" title="The Journey" />
        </motion.div>
      </div>
      <div className="mt-16 md:mt-20">
        <Timeline />
      </div>
    </Section>
  );
}
