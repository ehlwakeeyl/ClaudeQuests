"use client";

import { motion, type Variants } from "framer-motion";
import clsx from "clsx";
import { useId } from "react";
import { getMedia, toneGradients } from "@/lib/media";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SPRING_CINEMATIC, REVEAL_Y } from "@/lib/motion";

type RevealStyle = "mask" | "scale" | "fade" | "none";

interface PlaceholderImageProps {
  mediaId: string;
  className?: string;
  /** How the placeholder animates into view. Defaults to a slow scale + blur reveal. */
  reveal?: RevealStyle;
  /** Show the small corner tag identifying this as an unrendered AI placeholder. */
  showTag?: boolean;
  rounded?: string;
}

// Transform and opacity only — no `filter` animation here. A blurred entrance looks nice but
// filter isn't a compositor-only property like transform/opacity, so animating it risks janking
// on lower-end devices, especially with several images revealing in the same viewport.
const revealVariants: Record<RevealStyle, Variants> = {
  mask: {
    hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0.4 },
    visible: { clipPath: "inset(0 0 0% 0)", opacity: 1, transition: SPRING_CINEMATIC },
  },
  scale: {
    hidden: { scale: 1.08, opacity: 0, y: REVEAL_Y * 0.6 },
    visible: { scale: 1, opacity: 1, y: 0, transition: SPRING_CINEMATIC },
  },
  fade: {
    hidden: { opacity: 0, y: REVEAL_Y },
    visible: { opacity: 1, y: 0, transition: SPRING_CINEMATIC },
  },
  none: { hidden: {}, visible: {} },
};

/**
 * A production placeholder for a future AI- or photography-generated image.
 * Nothing is fetched from the network: the visual is a crafted gradient + texture
 * derived from the media's `tone`, and the full generation prompt travels with it
 * as metadata (title attribute + data-prompt) so real assets can be produced later
 * from an identical, consistent brief.
 */
export function PlaceholderImage({
  mediaId,
  className,
  reveal = "scale",
  showTag = true,
  rounded = "rounded-none",
}: PlaceholderImageProps) {
  const media = getMedia(mediaId);
  const prefersReducedMotion = usePrefersReducedMotion();
  const gradient = toneGradients[media.tone ?? "earth"];
  const filterId = `noise-${useId()}`;

  return (
    // The viewport trigger lives on this plain, never-clipped element. A `mask` reveal's hidden
    // state clips its own box down to zero visible area — if this same element carried both the
    // whileInView trigger and the clip-path, Chromium computes its IntersectionObserver ratio
    // against that already-zeroed area, so the 0.3 threshold can never be met and it never
    // reveals. Keeping the trigger unclipped and delegating the actual mask/scale/fade animation
    // to the inner element (which inherits "hidden"/"visible" via Framer's variant propagation)
    // avoids that deadlock.
    <motion.figure
      className={clsx("relative overflow-hidden", rounded, className)}
      style={{ aspectRatio: media.aspect.replace("/", " / ") }}
      initial={prefersReducedMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ hidden: {}, visible: {} }}
      title={media.prompt}
      data-prompt={media.prompt}
      data-media-id={media.id}
    >
      <motion.div className="absolute inset-0" variants={revealVariants[reveal]}>
        <div
          className={clsx(
            "absolute inset-0 bg-gradient-to-br",
            gradient,
            "bg-charcoal"
          )}
          aria-hidden
        />
        <svg
          aria-hidden
          className="absolute inset-0 h-full w-full opacity-[0.15] mix-blend-overlay"
          preserveAspectRatio="none"
        >
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${filterId})`} />
        </svg>
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(0,0,0,0.35),transparent_60%)]"
        />
        <div aria-hidden className="absolute inset-0 bg-charcoal/10 shadow-[inset_0_0_120px_rgba(0,0,0,0.45)]" />
      </motion.div>

      {showTag && (
        <span className="absolute bottom-3 left-3 rounded-full border border-soft/25 bg-charcoal/40 px-2.5 py-1 font-body text-[0.55rem] uppercase tracking-widest2 text-soft/70 backdrop-blur-xs">
          {media.category.replace("-", " ")} · concept
        </span>
      )}

      {/* Accessible description; the visible tag above is decorative, this carries real meaning. */}
      <figcaption className="sr-only">{media.alt}</figcaption>
    </motion.figure>
  );
}
