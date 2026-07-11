"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeInText } from "@/components/ui/AnimatedText";
import { PopInGroup, PopInItem } from "@/components/ui/PopInGroup";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSectionParallax } from "@/hooks/useSectionParallax";

/** Chapter 1 — the land itself: the mountains, the rain, the roads, before any person enters the frame. */
export function ChapterLand() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const heading = useSectionParallax<HTMLDivElement>();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-80, 120]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.08]);

  return (
    <Section
      id="land"
      label="Chapter one: The Land"
      aura="gold"
      className="bg-forest-300 pb-32 pt-28 md:pb-48 md:pt-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div ref={heading.ref} style={heading.style}>
          <ChapterHeading number="01" kicker="Where every story begins" title="The Land" />
        </motion.div>

        <div ref={heroRef} className="relative mt-16 h-[70vh] overflow-hidden rounded-sm md:h-[85vh]">
          <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
            <PlaceholderImage
              mediaId="mountains-highland-mist"
              reveal="scale"
              className="h-full w-full"
              rounded="rounded-sm"
            />
          </motion.div>
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-forest-300 via-transparent to-transparent"
          />
          <div className="absolute bottom-8 left-6 right-6 md:bottom-12 md:left-12 md:right-auto md:max-w-xl">
            <FadeInText
              as="p"
              text="Before it is a district on a map, it is soil that has fed six generations, rain that decides a whole season, and roads that either connect us or leave us behind."
              className="font-display text-fluid-h2 font-light leading-snug text-soft"
            />
          </div>
        </div>

        <PopInGroup className="mt-10 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-12 md:gap-8" stagger={0.16}>
          <PopInItem className="md:col-span-4">
            <LandTile mediaId="rain-first-storm" rotate={-2} />
          </PopInItem>
          <PopInItem className="md:col-span-5 md:-translate-y-8">
            <LandTile mediaId="roads-winding-village" rotate={1.5} />
          </PopInItem>
          <PopInItem className="md:col-span-3">
            <LandTile mediaId="nature-savanna-baobab" rotate={-1} />
          </PopInItem>
        </PopInGroup>

        <div className="mt-16 max-w-3xl md:mt-24">
          <FadeInText
            as="p"
            text="This is where every promise has to be kept, in daylight, in front of the people who live here — not in a headline, but in the harvest, the commute, and the water that reaches every tap."
            className="font-body text-fluid-body leading-relaxed text-ivory/80"
          />
        </div>
      </div>
    </Section>
  );
}

function LandTile({ mediaId, rotate = 0 }: { mediaId: string; rotate?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotation = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [rotate * 3, -rotate * 3]
  );

  return (
    <motion.div ref={ref} style={{ rotate: rotation }}>
      <PlaceholderImage mediaId={mediaId} reveal="fade" rounded="rounded-sm" className="w-full" />
    </motion.div>
  );
}
