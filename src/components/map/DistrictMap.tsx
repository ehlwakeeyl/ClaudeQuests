"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import districts from "@/content/districts.json";
import type { District } from "@/types/content";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { PopInGroup, popInItemVariants } from "@/components/ui/PopInGroup";
import { CountUp } from "@/components/ui/CountUp";
import { useCursor } from "@/components/layout/CursorContext";
import { SPRING_MICRO } from "@/lib/motion";

const districtList = districts as District[];

/** Splits "142,000 residents" into a numeric target (142000) and the trailing label (" residents"). */
function parsePopulation(text: string): { count: number; suffix: string } {
  const match = text.match(/^([\d,]+)(.*)$/);
  const digits = match?.[1];
  if (!digits) return { count: 0, suffix: text };
  return { count: Number(digits.replace(/,/g, "")), suffix: match?.[2] ?? "" };
}

/** An interactive constellation-style map: hover or focus a district to hear what it needs. */
export function DistrictMap() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const { setCursor, resetCursor } = useCursor();
  const active = districtList.find((d) => d.id === activeId) ?? null;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm border border-ivory/10 bg-navy-100">
        <PlaceholderImage
          mediaId="drone-community-overhead"
          reveal="fade"
          showTag={false}
          className="absolute inset-0 h-full w-full opacity-40"
          rounded=""
        />
        <div aria-hidden className="absolute inset-0 bg-navy-200/40" />

        <svg aria-hidden className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          {districtList.map((district, index) =>
            districtList.slice(index + 1).map((other) => (
              <line
                key={`${district.id}-${other.id}`}
                x1={`${district.x}%`}
                y1={`${district.y}%`}
                x2={`${other.x}%`}
                y2={`${other.y}%`}
                stroke="rgba(251,250,247,0.12)"
                strokeWidth={1}
              />
            ))
          )}
        </svg>

        <PopInGroup stagger={0.09} amount={0.4}>
          <ul className="contents">
            {districtList.map((district) => {
              const isActive = district.id === activeId;
              return (
                <li key={district.id} className="contents">
                  <button
                    type="button"
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-golden"
                    style={{ left: `${district.x}%`, top: `${district.y}%` }}
                    onMouseEnter={() => {
                      setActiveId(district.id);
                      setCursor("view", district.name);
                    }}
                    onFocus={() => setActiveId(district.id)}
                    onMouseLeave={resetCursor}
                    aria-pressed={isActive}
                    aria-label={`${district.name}: ${district.headline}`}
                  >
                    <motion.span variants={popInItemVariants} className="block h-5 w-5">
                      {/* Active state toggles `scale`, never `width`/`height` — a transform stays
                          off the layout/paint-heavy path a resize would take. */}
                      <span
                        className={clsx(
                          "block h-full w-full rounded-full bg-golden transition-[transform,box-shadow] duration-500 ease-out",
                          isActive ? "scale-100 shadow-[0_0_28px_10px_rgba(224,138,46,0.55)]" : "scale-[0.6]"
                        )}
                      />
                    </motion.span>
                    <span
                      className={clsx(
                        "absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap font-body text-[0.65rem] uppercase tracking-widest text-ivory transition-opacity duration-300",
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                    >
                      {district.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </PopInGroup>
      </div>

      <div className="relative min-h-[22rem] overflow-hidden rounded-sm bg-charcoal-light/40 p-8">
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
              transition={SPRING_MICRO}
              className="flex h-full flex-col gap-5"
            >
              <PlaceholderImage
                mediaId={active.mediaId}
                reveal="fade"
                showTag={false}
                rounded="rounded-sm"
                className="w-full"
              />
              <div>
                <p className="font-body text-xs uppercase tracking-widest text-golden/80">
                  <CountUp value={parsePopulation(active.population).count} />
                  {parsePopulation(active.population).suffix}
                </p>
                <h3 className="mt-1 font-display text-2xl text-ivory">{active.name}</h3>
                <p className="mt-1 font-display text-lg italic text-ivory/80">{active.headline}</p>
                <p className="mt-3 font-body text-sm leading-relaxed text-ivory/70">{active.detail}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-full flex-col items-center justify-center text-center"
            >
              <p className="font-body text-sm uppercase tracking-widest text-ivory/50">
                Hover or focus a point on the map
              </p>
              <p className="mt-2 font-display text-xl text-ivory/70">to hear what that district needs.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
