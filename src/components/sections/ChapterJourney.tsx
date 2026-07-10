import { Section } from "@/components/layout/Section";
import { ChapterHeading } from "@/components/ui/ChapterHeading";
import { Timeline } from "@/components/timeline/Timeline";

/** Chapter 3 — the leader's own journey, told as a path walked rather than a résumé. */
export function ChapterJourney() {
  return (
    <Section id="journey" label="Chapter three: The Journey" className="bg-earth-200 pb-10 pt-28 md:pt-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <ChapterHeading number="03" kicker="A path walked together" title="The Journey" />
      </div>
      <div className="mt-16 md:mt-20">
        <Timeline />
      </div>
    </Section>
  );
}
