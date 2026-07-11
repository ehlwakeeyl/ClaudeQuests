"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { AnimatedText, FadeInText } from "@/components/ui/AnimatedText";
import { PopIn } from "@/components/ui/PopIn";
import { useSectionParallax } from "@/hooks/useSectionParallax";
import service from "@/content/service.json";
import type { ServicePillar } from "@/types/content";

const pillars = service as ServicePillar[];

/** Chapter 5 — service made tangible: five commitments, each carried by real hands. */
export function ChapterService() {
  const heading = useSectionParallax<HTMLDivElement>();

  return (
    <Section id="service" label="Chapter five: Service" aura="forest" className="bg-forest-200 py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div ref={heading.ref} style={heading.style}>
          <ChapterHeading number="05" kicker="What we build with our hands" title="Service" />
        </motion.div>

        <div className="mt-20 flex flex-col gap-24 md:mt-28 md:gap-32">
          {pillars.map((pillar, index) => (
            <PopIn
              key={pillar.id}
              amount={0.3}
              className={clsx(
                "flex flex-col items-center gap-8 md:gap-16",
                index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              )}
            >
              <div className="w-full md:w-1/2">
                <PlaceholderImage mediaId={pillar.mediaId} reveal="mask" rounded="rounded-sm" />
              </div>
              <div className="w-full md:w-1/2">
                <span className="font-body text-xs uppercase tracking-widest2 text-golden/80">
                  0{index + 1}
                </span>
                <AnimatedText
                  as="h3"
                  text={pillar.title}
                  splitBy="word"
                  className="mt-3 font-display text-fluid-h2 font-medium leading-tight text-ivory"
                />
                <FadeInText
                  as="p"
                  text={pillar.body}
                  className="mt-5 max-w-md font-body text-base leading-relaxed text-ivory/70"
                />
              </div>
            </PopIn>
          ))}
        </div>
      </div>
    </Section>
  );
}
