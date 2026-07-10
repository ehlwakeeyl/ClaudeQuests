"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import timeline from "@/content/timeline.json";
import type { TimelineMilestone } from "@/types/content";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeInText } from "@/components/ui/AnimatedText";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const milestones = timeline as TimelineMilestone[];

/**
 * The Journey: instead of clicking through history, the visitor walks it —
 * vertical scroll drives horizontal motion across the years. Each milestone
 * expands as it reaches the center; the rest recede.
 */
export function Timeline() {
  const pinTargetRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const pinTarget = pinTargetRef.current;
      if (!track || !pinTarget) return;

      const distance = track.scrollWidth - pinTarget.clientWidth;

      const tween = gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: pinTarget,
          start: "top top",
          end: () => `+=${distance + window.innerHeight}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const index = Math.round(self.progress * (milestones.length - 1));
            setActiveIndex(index);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }, pinTargetRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className="flex flex-col gap-16 px-6 md:px-12">
        {milestones.map((milestone, index) => (
          <MilestoneCard key={milestone.id} milestone={milestone} active index={index} />
        ))}
      </div>
    );
  }

  return (
    <div ref={pinTargetRef} className="relative h-screen w-full overflow-hidden">
      <div
        ref={trackRef}
        className="flex h-full items-center gap-10 pl-6 pr-[15vw] will-change-transform md:gap-16 md:pl-12"
      >
        {milestones.map((milestone, index) => (
          <MilestoneCard
            key={milestone.id}
            milestone={milestone}
            active={index === activeIndex}
            index={index}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center gap-2">
        {milestones.map((milestone, index) => (
          <span
            key={milestone.id}
            aria-hidden
            className={clsx(
              "h-1 rounded-full transition-all duration-500",
              index === activeIndex ? "w-8 bg-golden" : "w-1.5 bg-ivory/30"
            )}
          />
        ))}
      </div>
    </div>
  );
}

function MilestoneCard({
  milestone,
  active,
  index,
}: {
  milestone: TimelineMilestone;
  active: boolean;
  index: number;
}) {
  return (
    <div
      className={clsx(
        "flex w-[82vw] shrink-0 flex-col items-center gap-8 transition-all duration-700 ease-cinematic md:w-[52vw] md:flex-row md:gap-12",
        active ? "opacity-100" : "opacity-40"
      )}
      aria-current={active ? "step" : undefined}
    >
      <div
        className={clsx(
          "w-full shrink-0 transition-all duration-700 ease-cinematic md:w-2/5",
          active ? "scale-100" : "scale-90"
        )}
      >
        <PlaceholderImage mediaId={milestone.mediaId} reveal="fade" rounded="rounded-sm" />
      </div>
      <div className="flex-1">
        <span className="font-display text-fluid-h1 font-light text-golden/90">{milestone.year}</span>
        <h3 className="mt-2 font-display text-2xl text-ivory md:text-3xl">{milestone.title}</h3>
        <FadeInText
          as="p"
          text={milestone.body}
          className="mt-4 max-w-md font-body text-sm leading-relaxed text-ivory/70 md:text-base"
        />
        <span className="sr-only">
          Milestone {index + 1} of {milestones.length}
        </span>
      </div>
    </div>
  );
}
