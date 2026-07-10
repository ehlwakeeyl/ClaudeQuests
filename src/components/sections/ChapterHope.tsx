import { Section } from "@/components/layout/Section";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { ImagineSection } from "./ImagineSection";

/** Chapter 6 — hope, spoken plainly: a sequence of futures worth scrolling toward. */
export function ChapterHope() {
  return (
    <Section id="hope" label="Chapter six: Hope" className="bg-charcoal">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 md:px-12 md:pt-40">
        <ChapterHeading number="06" kicker="What we dare to imagine" title="Hope" />
      </div>
      <ImagineSection />
    </Section>
  );
}
