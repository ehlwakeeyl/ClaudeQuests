"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { FadeInText } from "@/components/ui/AnimatedText";
import { PopIn } from "@/components/ui/PopIn";
import { DistrictMap } from "@/components/map/DistrictMap";
import { useSectionParallax } from "@/hooks/useSectionParallax";

/** Chapter 4 — before any plan is made, the map itself becomes a listening exercise. */
export function ChapterListening() {
  const heading = useSectionParallax<HTMLDivElement>();

  return (
    <Section id="listening" label="Chapter four: Listening" aura="navy" className="bg-navy-100 py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div ref={heading.ref} style={heading.style}>
          <ChapterHeading number="04" kicker="Before speaking, hear" title="Listening" />
          <div className="mt-8 max-w-2xl">
            <FadeInText
              as="p"
              text="Every district has its own voice. This map isn't a plan handed down — it's a record of hundreds of conversations, still being written."
              className="font-body text-fluid-body leading-relaxed text-ivory/70"
            />
          </div>
        </motion.div>
        <PopIn className="mt-16 md:mt-20" amount={0.15}>
          <DistrictMap />
        </PopIn>
      </div>
    </Section>
  );
}
