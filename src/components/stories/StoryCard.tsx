"use client";

import { motion } from "framer-motion";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { useCursor } from "@/components/layout/CursorContext";
import type { CommunityStory } from "@/types/content";

/**
 * A handcrafted community story card. Hover/focus lifts the card and zooms the
 * portrait; the quote overlay is a hover flourish, but the same quote and the
 * full body copy are always present below so nothing essential is hover-only.
 */
export function StoryCard({ story }: { story: CommunityStory }) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <motion.article
      tabIndex={0}
      className="group relative flex flex-col overflow-hidden rounded-sm bg-charcoal-light/40 outline-none ring-golden/60 focus-visible:ring-2"
      whileHover={{ y: -10 }}
      whileFocus={{ y: -10 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      onMouseEnter={() => setCursor("view", "Story")}
      onMouseLeave={resetCursor}
    >
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-[1400ms] ease-cinematic group-hover:scale-110 group-focus-within:scale-110">
          <PlaceholderImage mediaId={story.mediaId} reveal="fade" showTag={false} className="w-full" />
        </div>

        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/10 to-transparent"
        />

        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 translate-y-4 p-6 opacity-0 transition-all duration-500 ease-cinematic group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
        >
          <p className="font-display text-lg italic leading-snug text-soft">“{story.quote}”</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <h3 className="font-display text-xl text-ivory">{story.name}</h3>
          <p className="font-body text-xs uppercase tracking-widest text-golden/80">{story.role}</p>
        </div>
        <blockquote className="sr-only">{story.quote}</blockquote>
        <p className="font-body text-sm leading-relaxed text-ivory/70">{story.body}</p>
      </div>
    </motion.article>
  );
}
