"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeInText } from "@/components/ui/AnimatedText";
import { PopInGroup, PopInItem } from "@/components/ui/PopInGroup";
import { StoryCard } from "@/components/stories/StoryCard";
import { useSectionParallax } from "@/hooks/useSectionParallax";
import stories from "@/content/stories.json";
import type { CommunityStory } from "@/types/content";

const storyList = stories as CommunityStory[];

/** Chapter 2 — the true protagonists. The leader never appears larger than the community here. */
export function ChapterPeople() {
  const heading = useSectionParallax<HTMLDivElement>();

  return (
    <Section id="people" label="Chapter two: The People" aura="sand" className="bg-charcoal py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div ref={heading.ref} style={heading.style}>
          <ChapterHeading number="02" kicker="The true protagonists" title="The People" />
        </motion.div>

        <PopInGroup
          className="relative mt-16 grid grid-cols-2 gap-4 md:mt-24 md:grid-cols-6 md:gap-6"
          stagger={0.18}
        >
          <PopInItem className="col-span-1 mt-6 md:col-span-2">
            <PlaceholderImage mediaId="portrait-farmer-maize" reveal="mask" rounded="rounded-sm" />
          </PopInItem>
          <PopInItem className="col-span-1 md:col-span-2 md:-mt-4">
            <PlaceholderImage mediaId="women-entrepreneur-cooperative" reveal="mask" rounded="rounded-sm" />
          </PopInItem>
          <PopInItem className="col-span-2 mt-10 md:col-span-2">
            <PlaceholderImage mediaId="youth-football" reveal="mask" rounded="rounded-sm" />
          </PopInItem>
        </PopInGroup>

        <div className="mt-16 max-w-3xl md:mt-24">
          <FadeInText
            as="p"
            text="A leader does not carry a community. A community carries itself — a leader simply learns where to stand, and when to get out of the way."
            className="font-display text-fluid-h2 font-light leading-snug text-ivory"
          />
        </div>

        <PopInGroup
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-24 md:gap-8 lg:grid-cols-4"
          stagger={0.1}
        >
          {storyList.map((story) => (
            <PopInItem key={story.id}>
              <StoryCard story={story} />
            </PopInItem>
          ))}
        </PopInGroup>
      </div>
    </Section>
  );
}
