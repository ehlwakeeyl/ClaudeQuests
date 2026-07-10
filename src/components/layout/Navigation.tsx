"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import chapters from "@/content/chapters.json";
import type { Chapter } from "@/types/content";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { SoundToggle } from "./SoundToggle";
import { useCursor } from "./CursorContext";

const chapterList = chapters as Chapter[];

/** Fixed navigation that reveals itself once the visitor has moved past the wordless opening. */
export function Navigation() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.85);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id: string) => {
    scrollTo(`#chapter-${id}`, 0);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 top-0 z-[110] flex items-center justify-between bg-gradient-to-b from-navy-200/90 to-transparent px-6 py-5 backdrop-blur-sm md:px-12"
        >
          <button
            type="button"
            onClick={() => scrollTo(0)}
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
            className="font-display text-sm uppercase tracking-widest2 text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-golden"
          >
            Our Next Chapter
          </button>

          <nav aria-label="Chapters" className="hidden items-center gap-8 lg:flex">
            {chapterList.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => goTo(chapter.id)}
                onMouseEnter={() => setCursor("hover", chapter.number)}
                onMouseLeave={resetCursor}
                className="font-body text-xs uppercase tracking-widest text-ivory/70 transition-colors hover:text-golden focus-visible:outline focus-visible:outline-2 focus-visible:outline-golden"
              >
                {chapter.title}
              </button>
            ))}
          </nav>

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
      )}
    </AnimatePresence>
  );
}
