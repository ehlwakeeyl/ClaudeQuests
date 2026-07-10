import dynamic from "next/dynamic";
import { Opening } from "@/components/sections/Opening";
import { ChapterLand } from "@/components/sections/ChapterLand";
import { ChapterPeople } from "@/components/sections/ChapterPeople";
import { ChapterJourney } from "@/components/sections/ChapterJourney";
import { ChapterHope } from "@/components/sections/ChapterHope";
import { Footer } from "@/components/layout/Footer";

// ChapterJourney and ChapterHope pin the viewport with GSAP ScrollTrigger and insert several
// screen-heights of layout as a result. They're imported statically (above) so that height is
// established during initial hydration, not after an extra async chunk fetch — otherwise a
// visitor who jumps straight to one via the nav (or scrolls fast) can land on a scroll position
// that then shifts once the lazy chunk finishes loading and its pin spacer is inserted.
// Everything else below has no pinned scroll of its own, so it's safe to code-split.
const ChapterListening = dynamic(() =>
  import("@/components/sections/ChapterListening").then((m) => m.ChapterListening)
);
const ChapterService = dynamic(() =>
  import("@/components/sections/ChapterService").then((m) => m.ChapterService)
);
const Letter = dynamic(() => import("@/components/sections/Letter").then((m) => m.Letter));
const ChapterTomorrow = dynamic(() =>
  import("@/components/sections/ChapterTomorrow").then((m) => m.ChapterTomorrow)
);

export default function Home() {
  return (
    <main id="main-content">
      <Opening />
      <ChapterLand />
      <ChapterPeople />
      <ChapterJourney />
      <ChapterListening />
      <ChapterService />
      <ChapterHope />
      <Letter />
      <ChapterTomorrow />
      <Footer />
    </main>
  );
}
