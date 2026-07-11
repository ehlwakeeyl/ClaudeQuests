import type { Transition } from "framer-motion";

/**
 * The site's motion vocabulary in one place. Two springs cover almost everything:
 *
 * - `SPRING_CINEMATIC` — the slow, floaty settle used for content entering the frame
 *   (section reveals, headings, images, the hero, nav solidifying). Roughly a 0.7s settle.
 * - `SPRING_MICRO` — the quick, tactile response for direct interaction (card hover,
 *   button hover/press, the cursor, magnetic pull). ~250ms.
 *
 * Nothing in the component layer should hand-roll a `duration`/`ease` tween — reach for one
 * of these first. A tween is only justified for things a spring can't express (e.g. a fixed
 * multi-keyframe crossfade timeline).
 */
export const SPRING_CINEMATIC: Transition = {
  type: "spring",
  stiffness: 110,
  damping: 18,
  mass: 0.8,
};

/** Plain spring coefficients shared by `SPRING_MICRO` (below) and any `useSpring(motionValue, ...)`
 * call, which wants bare `SpringOptions` rather than a full `Transition` (no `type` field allowed). */
export const MICRO_SPRING_OPTIONS = { stiffness: 300, damping: 24, mass: 0.6 };

export const SPRING_MICRO: Transition = {
  type: "spring",
  ...MICRO_SPRING_OPTIONS,
};

/** For scroll-bound (not time-bound) values: passed through `useSpring` so they trail the
 * actual scroll position with a touch of physical inertia instead of tracking it rigidly. */
export const SCROLL_SPRING = { stiffness: 90, damping: 20, mass: 0.5 };

/** Default vertical travel + stagger for the site's standard "content rises into place" reveal. */
export const REVEAL_Y = 40;
export const REVEAL_STAGGER = 0.1;
