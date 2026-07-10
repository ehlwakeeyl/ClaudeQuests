"use client";

import { Section } from "@/components/layout/Section";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeInText } from "@/components/ui/AnimatedText";
import { StoryCard } from "@/components/stories/StoryCard";
import stories from "@/content/stories.json";
import type { CommunityStory } from "@/types/content";

const storyList = stories as CommunityStory[];

/** Chapter 2 — the true protagonists. The leader never appears larger than the community here. */
export function ChapterPeople() {
  return (
    <Section id="people" label="Chapter two: The People" className="bg-charcoal py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <ChapterHeading number="02" kicker="The true protagonists" title="The People" />

        <div className="relative mt-16 grid grid-cols-2 gap-4 md:mt-24 md:grid-cols-6 md:gap-6">
          <div className="col-span-1 translate-y-6 md:col-span-2">
            <PlaceholderImage mediaId="portrait-farmer-maize" reveal="mask" rounded="rounded-sm" />
          </div>
          <div className="col-span-1 md:col-span-2 md:-translate-y-4">
            <PlaceholderImage mediaId="women-entrepreneur-cooperative" reveal="mask" rounded="rounded-sm" />
          </div>
          <div className="col-span-2 translate-y-10 md:col-span-2">
            <PlaceholderImage mediaId="youth-football" reveal="mask" rounded="rounded-sm" />
          </div>
        </div>

        <div className="mt-16 max-w-3xl md:mt-24">
          <FadeInText
            as="p"
            text="A leader does not carry a community. A community carries itself — a leader simply learns where to stand, and when to get out of the way."
            className="font-display text-fluid-h2 font-light leading-snug text-ivory"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-24 md:gap-8 lg:grid-cols-4">
          {storyList.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </div>
    </Section>
  );
}
