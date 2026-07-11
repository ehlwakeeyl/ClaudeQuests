"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import letter from "@/content/letter.json";
import type { LetterContent } from "@/types/content";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SPRING_CINEMATIC } from "@/lib/motion";

const content = letter as LetterContent;

/** A handwritten letter, ink settling onto textured paper as the visitor arrives — no buttons, just a quiet read. */
export function Letter() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [playedSound, setPlayedSound] = useState(false);

  useEffect(() => {
    if (!inView || playedSound) return;
    setPlayedSound(true);
    const sfx = new Audio("/audio/paper-ink.mp3");
    sfx.volume = 0.35;
    sfx.play().catch(() => {
      // Autoplay may still be blocked at this point — the letter reads fine in silence.
    });
  }, [inView, playedSound]);

  const paragraphDelay = (index: number) => 0.6 + index * 0.9;

  return (
    <section aria-label="A letter to the community" className="relative bg-sand-50 py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(122,78,43,0.4), transparent 40%), radial-gradient(circle at 80% 70%, rgba(122,78,43,0.35), transparent 45%)",
        }}
      />

      <div ref={ref} className="relative mx-auto max-w-3xl px-6 md:px-0">
        <div className="relative rounded-sm border border-earth/15 bg-ivory-50/90 p-8 shadow-[0_30px_80px_-40px_rgba(24,22,20,0.5)] md:p-16">
          <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]">
            <filter id="paper-texture">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#paper-texture)" />
          </svg>

          <p className="relative font-script text-3xl text-earth md:text-4xl">{content.salutation}</p>

          <div className="relative mt-8 flex flex-col gap-6">
            {content.paragraphs.map((paragraph, index) => (
              <motion.p
                key={paragraph}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={
                  inView
                    ? { opacity: 1, y: 0 }
                    : prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14 }
                }
                transition={{ ...SPRING_CINEMATIC, delay: prefersReducedMotion ? 0 : paragraphDelay(index) }}
                className="font-script text-2xl leading-relaxed text-charcoal/85 md:text-[1.75rem]"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={
              inView
                ? { opacity: 1, y: 0 }
                : prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10 }
            }
            transition={{
              ...SPRING_CINEMATIC,
              delay: prefersReducedMotion ? 0 : paragraphDelay(content.paragraphs.length),
            }}
            className="relative mt-10"
          >
            <p className="font-script text-xl text-charcoal/70">{content.signOff}</p>
            <p className="mt-2 font-script text-4xl text-earth">{content.signature}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
