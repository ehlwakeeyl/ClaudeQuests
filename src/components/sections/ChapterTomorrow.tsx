"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { AnimatedText, FadeInText } from "@/components/ui/AnimatedText";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Starfield } from "@/components/ui/Starfield";
import { MagneticButton } from "@/components/ui/MagneticButton";

/** Chapter 7 — the quiet close. Night falls, the pace slows, and the invitation is offered gently. */
export function ChapterTomorrow() {
  return (
    <Section
      id="tomorrow"
      label="Chapter seven: Tomorrow"
      aura="none"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-navy-200 px-6 py-28 text-center md:py-40"
    >
      {/* The letter's warm paper gives way to this chapter's night — a soft seam instead of a hard cut. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-sand-100/25 to-transparent md:h-56"
      />
      <div aria-hidden className="absolute inset-0">
        <Starfield />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-navy-200 via-navy-200/40 to-navy-200/80"
      />

      <div className="relative z-10 flex max-w-4xl flex-col items-center">
        <FadeInText
          as="span"
          text="Chapter 07 · Tomorrow"
          className="font-body text-xs uppercase tracking-widest2 text-soft/50"
        />

        <AnimatedText
          as="h2"
          text="The next chapter belongs to all of us."
          splitBy="word"
          stagger={0.09}
          delay={0.2}
          className="mt-6 font-display text-fluid-hero font-light leading-tight text-soft"
        />

        <motion.div
          initial={{ opacity: 0, scale: 1.05, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-16 w-56 overflow-hidden rounded-full border border-soft/15 md:w-72"
        >
          <PlaceholderImage
            mediaId="leader-portrait-final"
            reveal="none"
            showTag={false}
            rounded="rounded-full"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-14 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton variant="primary" cursorLabel="Join">
            Join the Movement
          </MagneticButton>
          <MagneticButton variant="ghost" cursorLabel="Read">
            Read the Full Plan
          </MagneticButton>
        </motion.div>
      </div>
    </Section>
  );
}
