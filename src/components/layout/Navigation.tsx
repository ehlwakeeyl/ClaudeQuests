"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionTemplate,
  useMotionValueEvent,
} from "framer-motion";
import clsx from "clsx";
import chapters from "@/content/chapters.json";
import type { Chapter } from "@/types/content";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { SoundToggle } from "./SoundToggle";
import { useCursor } from "./CursorContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SPRING_MICRO } from "@/lib/motion";

const chapterList = chapters as Chapter[];

/** How many pixels of scroll, once the nav appears, it takes to fully solidify. */
const SOLIDIFY_WINDOW = 80;

/**
 * Fixed navigation. It stays out of the way during the wordless opening (a deliberate,
 * chrome-free first impression), fading in only as that sequence ends — then continuously
 * solidifies over an 80px scroll window: blur, background, padding, logo scale and link
 * opacity all interpolate together from a single scroll value rather than snapping between
 * two states. Scrolling back up unwinds the same interpolation, so nothing ever jumps.
 */
export function Navigation() {
  const [open, setOpen] = useState(false);
  const [revealPoint, setRevealPoint] = useState(0);
  const [interactive, setInteractive] = useState(false);
  const [visibleToAT, setVisibleToAT] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const { setCursor, resetCursor } = useCursor();
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollY } = useScroll();

  useEffect(() => {
    const update = () => setRevealPoint(window.innerHeight * 0.82);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const navOpacity = useTransform(scrollY, [Math.max(revealPoint - 160, 0), revealPoint], [0, 1]);
  const solid = useTransform(scrollY, [revealPoint, revealPoint + SOLIDIFY_WINDOW], [0, 1]);

  const blur = useTransform(solid, [0, 1], [0, 16]);
  const backdropFilter = useMotionTemplate`blur(${blur}px)`;
  const background = useTransform(solid, [0, 1], ["rgba(5, 15, 24, 0)", "rgba(5, 15, 24, 0.88)"]);
  const paddingBlock = useTransform(solid, [0, 1], [22, 14]);
  const logoScale = useTransform(solid, [0, 1], [1, 0.9]);
  const linkOpacity = useTransform(solid, [0, 1], [0.68, 1]);

  useMotionValueEvent(navOpacity, "change", (v) => setInteractive(v > 0.4));
  // Below this the nav is still invisible: pull it out of the tab order entirely so a keyboard
  // user tabbing during the wordless opening doesn't land on links they can't see.
  useMotionValueEvent(navOpacity, "change", (v) => setVisibleToAT(v > 0.02));

  const goTo = (id: string) => {
    scrollTo(`#chapter-${id}`, 0);
    setOpen(false);
  };

  return (
    <motion.header
      style={
        prefersReducedMotion
          ? undefined
          : {
              opacity: navOpacity,
              pointerEvents: interactive ? "auto" : "none",
              visibility: visibleToAT ? "visible" : "hidden",
              backdropFilter,
              WebkitBackdropFilter: backdropFilter,
              background,
              paddingTop: paddingBlock,
              paddingBottom: paddingBlock,
            }
      }
      className={clsx(
        "fixed inset-x-0 top-0 z-[110] flex items-center justify-between px-6 md:px-12",
        prefersReducedMotion && "bg-navy-200/90 py-4 backdrop-blur-md"
      )}
    >
      <motion.button
        type="button"
        onClick={() => scrollTo(0)}
        onMouseEnter={() => setCursor("hover")}
        onMouseLeave={resetCursor}
        style={prefersReducedMotion ? undefined : { scale: logoScale }}
        className="origin-left font-display text-sm uppercase tracking-widest2 text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-golden"
      >
        Our Next Chapter
      </motion.button>

      <motion.nav
        aria-label="Chapters"
        style={prefersReducedMotion ? undefined : { opacity: linkOpacity }}
        className="hidden items-center gap-8 lg:flex"
      >
        {chapterList.map((chapter) => (
          <button
            key={chapter.id}
            type="button"
            onClick={() => goTo(chapter.id)}
            onMouseEnter={() => setCursor("hover", chapter.number)}
            onMouseLeave={resetCursor}
            className="font-body text-xs uppercase tracking-widest text-ivory/90 transition-colors hover:text-golden focus-visible:outline focus-visible:outline-2 focus-visible:outline-golden"
          >
            {chapter.title}
          </button>
        ))}
      </motion.nav>

      <div className="flex items-center gap-3">
        <SoundToggle />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-chapter-menu"
          aria-label="Toggle chapter menu"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory lg:hidden"
        >
          <span aria-hidden>{open ? "×" : "☰"}</span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-chapter-menu"
            aria-label="Chapters"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={SPRING_MICRO}
            className="absolute left-0 right-0 top-full flex flex-col gap-1 bg-navy-100/95 p-4 backdrop-blur-md lg:hidden"
          >
            {chapterList.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => goTo(chapter.id)}
                className="rounded-lg px-4 py-3 text-left font-body text-sm uppercase tracking-widest text-ivory/80 hover:bg-ivory/5 hover:text-golden"
              >
                {chapter.number} — {chapter.title}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
