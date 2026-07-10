"use client";

import { useEffect, useRef } from "react";
import imagine from "@/content/imagine.json";
import type { ImagineLine } from "@/types/content";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const lines = imagine as ImagineLine[];

/** One sentence per screen, each dissolving into the next as the visitor scrolls — no clicks, just breath. */
export function ImagineSection() {
  const pinTargetRef = useRef<HTMLDivElement | null>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const pinTarget = pinTargetRef.current;
      if (!pinTarget) return;

      const image = (i: number) => imageRefs.current[i] ?? null;
      const text = (i: number) => textRefs.current[i] ?? null;

      gsap.set(imageRefs.current, { opacity: 0 });
      gsap.set(image(0), { opacity: 1 });
      gsap.set(textRefs.current, { opacity: 0, y: 28 });
      gsap.set(text(0), { opacity: 1, y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinTarget,
          start: "top top",
          end: `+=${lines.length * 100}%`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      lines.forEach((_, index) => {
        if (index === lines.length - 1) return;
        const segment = index;
        tl.to(text(index), { opacity: 0, y: -28, duration: 0.4 }, segment + 0.55)
          .to(image(index), { opacity: 0, duration: 0.5 }, segment + 0.55)
          .to(image(index + 1), { opacity: 1, duration: 0.5 }, segment + 0.6)
          .to(text(index + 1), { opacity: 1, y: 0, duration: 0.5 }, segment + 0.75);
      });
    }, pinTargetRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className="flex flex-col">
        {lines.map((line) => (
          <div key={line.id} className="relative flex h-[70vh] items-center justify-center px-6 text-center">
            <PlaceholderImage
              mediaId={line.mediaId}
              reveal="fade"
              showTag={false}
              className="absolute inset-0 h-full w-full opacity-30"
              rounded=""
            />
            <p className="relative font-display text-fluid-h1 font-light text-soft">
              {line.lead} <span className="italic text-golden">{line.emphasis}</span>
            </p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={pinTargetRef} className="relative h-screen w-full overflow-hidden bg-charcoal">
      {lines.map((line, index) => (
        <div
          key={line.id}
          ref={(el) => {
            imageRefs.current[index] = el;
          }}
          className="absolute inset-0"
        >
          <PlaceholderImage
            mediaId={line.mediaId}
            reveal="none"
            showTag={false}
            className="h-full w-full opacity-30"
            rounded=""
          />
        </div>
      ))}

      <div aria-hidden className="absolute inset-0 bg-charcoal/60" />

      <div className="relative flex h-full items-center justify-center px-6 text-center">
        {lines.map((line, index) => (
          <div
            key={line.id}
            ref={(el) => {
              textRefs.current[index] = el;
            }}
            className="absolute max-w-4xl"
          >
            <p className="font-display text-fluid-hero font-light leading-tight text-soft">
              {line.lead}
              <br />
              <span className="italic text-golden">{line.emphasis}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
