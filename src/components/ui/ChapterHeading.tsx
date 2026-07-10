"use client";

import { AnimatedText, FadeInText } from "./AnimatedText";

interface ChapterHeadingProps {
  number: string;
  kicker: string;
  title: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

/** The recurring "chapter slate" — number, kicker, and huge title — that opens every chapter. */
export function ChapterHeading({
  number,
  kicker,
  title,
  align = "left",
  tone = "light",
}: ChapterHeadingProps) {
  const textColor = tone === "light" ? "text-ivory" : "text-charcoal";
  const mutedColor = tone === "light" ? "text-ivory/60" : "text-charcoal/60";

  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <div
        className={`mb-4 flex items-center gap-4 font-body text-xs uppercase tracking-widest2 ${mutedColor} ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <FadeInText as="span" text={`Chapter ${number}`} />
        <span aria-hidden>·</span>
        <FadeInText as="span" text={kicker} />
      </div>
      <AnimatedText
        as="h2"
        text={title}
        splitBy="word"
        stagger={0.08}
        className={`font-display text-fluid-h1 font-medium leading-[0.95] ${textColor}`}
      />
    </div>
  );
}
