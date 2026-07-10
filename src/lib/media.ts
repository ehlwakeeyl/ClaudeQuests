import mediaPrompts from "@/content/mediaPrompts.json";
import type { MediaPrompt } from "@/types/content";

const catalog = mediaPrompts as MediaPrompt[];
const byId = new Map(catalog.map((entry) => [entry.id, entry]));

/** Look up a placeholder media prompt by id. Throws in dev if the id is missing so content drift is caught early. */
export function getMedia(id: string): MediaPrompt {
  const entry = byId.get(id);
  if (!entry) {
    throw new Error(`Unknown media prompt id: "${id}". Add it to src/content/mediaPrompts.json.`);
  }
  return entry;
}

export const toneGradients: Record<NonNullable<MediaPrompt["tone"]>, string> = {
  dawn: "from-golden/40 via-sand/30 to-ivory/20",
  earth: "from-earth/60 via-earth-200/40 to-sand/20",
  forest: "from-forest/70 via-forest-100/50 to-forest-300/30",
  dusk: "from-navy/60 via-earth/40 to-golden/30",
  night: "from-navy-200 via-navy to-forest-300",
  sand: "from-sand/60 via-ivory/40 to-golden/20",
};
