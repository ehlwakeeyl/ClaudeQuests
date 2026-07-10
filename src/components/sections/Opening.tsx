"use client";

import { useEffect, useRef } from "react";
import opening from "@/content/opening.json";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * The wordless overture. Complete darkness, ambient sound, a slow dawn — then two
 * sentences and a figure walking into the community. No buttons, no chrome: the
 * only interaction available is the scroll itself.
 */
export function Opening() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pinTargetRef = useRef<HTMLDivElement | null>(null);
  const blackoutRef = useRef<HTMLDivElement | null>(null);
  const landscapeRef = useRef<HTMLDivElement | null>(null);
  const walkingRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLParagraphElement | null>(null);
  const line2Ref = useRef<HTMLParagraphElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion) {
      gsap.set(blackoutRef.current, { opacity: 0 });
      gsap.set(landscapeRef.current, { opacity: 0.6 });
      gsap.set(line1Ref.current, { opacity: 0 });
      gsap.set(line2Ref.current, { opacity: 1 });
      gsap.set(walkingRef.current, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(walkingRef.current, { opacity: 0, scale: 1.06 });
      gsap.set(line2Ref.current, { opacity: 0, y: 24 });
      gsap.set(landscapeRef.current, { opacity: 0, scale: 1.15 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinTargetRef.current,
          start: "top top",
          end: "+=350%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(cueRef.current, { opacity: 0, duration: 0.5 }, 0)
        .to(blackoutRef.current, { opacity: 0, duration: 2 }, 0.2)
        .to(landscapeRef.current, { opacity: 1, scale: 1, duration: 2.5, ease: "power2.out" }, 0.2)
        .to(line1Ref.current, { opacity: 1, duration: 1.5 }, 1.4)
        .to(line1Ref.current, { opacity: 0, duration: 1.2 }, 3.2)
        .to(line2Ref.current, { opacity: 1, y: 0, duration: 1.5 }, 3.6)
        .to(line2Ref.current, { opacity: 0, y: -16, duration: 1.2 }, 5.4)
        .to(landscapeRef.current, { opacity: 0, duration: 1.6 }, 5.8)
        .to(walkingRef.current, { opacity: 1, scale: 1, duration: 2.2, ease: "power2.out" }, 5.9);
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={containerRef} className="relative">
      <div ref={pinTargetRef} className="relative h-screen w-full overflow-hidden bg-navy-200">
        <div className="absolute inset-0">
          <div ref={landscapeRef} className="absolute inset-0">
            <PlaceholderImage
              mediaId={opening.mediaId}
              reveal="none"
              showTag={false}
              className="h-full w-full"
            />
          </div>
          <div ref={walkingRef} className="absolute inset-0">
            <PlaceholderImage
              mediaId={opening.walkingMediaId}
              reveal="none"
              showTag={false}
              className="h-full w-full"
            />
          </div>
        </div>

        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-charcoal/40"
        />

        <div ref={blackoutRef} aria-hidden className="absolute inset-0 z-20 bg-charcoal" />

        <div className="relative z-30 flex h-full w-full items-center justify-center px-6 text-center">
          <h1 className="sr-only">
            Our Next Chapter — the story of a community, the journey of a leader, the future we
            build together.
          </h1>
          <p
            ref={line1Ref}
            className="absolute max-w-3xl font-display text-fluid-hero font-light leading-tight text-soft"
          >
            {opening.lines[0]}
          </p>
          <p
            ref={line2Ref}
            className="absolute max-w-3xl font-display text-fluid-h1 font-light leading-tight text-soft"
          >
            {opening.lines[1]}
          </p>
        </div>

        <div
          ref={cueRef}
          className="absolute inset-x-0 bottom-10 z-30 flex flex-col items-center gap-3 text-soft/70"
        >
          <span className="font-body text-[0.65rem] uppercase tracking-widest2">Scroll</span>
          <span className="h-10 w-px animate-pulse bg-soft/50" aria-hidden />
        </div>
      </div>
    </div>
  );
}
