"use client";

import { motion, type Variants } from "framer-motion";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { useCursor } from "@/components/layout/CursorContext";
import { SPRING_MICRO } from "@/lib/motion";
import type { CommunityStory } from "@/types/content";

const cardVariants: Variants = {
  rest: {
    y: 0,
    scale: 1,
    borderColor: "rgba(251, 250, 247, 0.08)",
    boxShadow: "0 8px 24px -18px rgba(0,0,0,0.5)",
  },
  hover: {
    y: -8,
    scale: 1.02,
    borderColor: "rgba(224, 138, 46, 0.45)",
    boxShadow: "0 28px 48px -20px rgba(0,0,0,0.55)",
  },
};

const imageVariants: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.06 },
};

const quoteVariants: Variants = {
  rest: { y: 16, opacity: 0 },
  hover: { y: 0, opacity: 1 },
};

/**
 * A handcrafted community story card. Hover/focus lifts the card and zooms the
 * portrait; the quote overlay is a hover flourish, but the same quote and the
 * full body copy are always present below so nothing essential is hover-only.
 * Never rotates — a lift, a whisper of scale, and a brighter edge is the whole vocabulary.
 */
export function StoryCard({ story }: { story: CommunityStory }) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <motion.article
      tabIndex={0}
      className="group relative flex flex-col overflow-hidden rounded-sm border bg-charcoal-light/40 outline-none focus-visible:ring-2 focus-visible:ring-golden/60"
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      variants={cardVariants}
      transition={SPRING_MICRO}
      onMouseEnter={() => setCursor("view", "Story")}
      onMouseLeave={resetCursor}
    >
      <div className="relative overflow-hidden">
        <motion.div variants={imageVariants} transition={SPRING_MICRO}>
          <PlaceholderImage mediaId={story.mediaId} reveal="fade" showTag={false} className="w-full" />
        </motion.div>

        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/10 to-transparent"
        />

        <motion.div
          aria-hidden
          variants={quoteVariants}
          transition={SPRING_MICRO}
          className="absolute inset-x-0 bottom-0 p-6"
        >
          <p className="font-display text-lg italic leading-snug text-soft">“{story.quote}”</p>
        </motion.div>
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
