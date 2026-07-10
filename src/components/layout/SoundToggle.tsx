"use client";

import { useAmbientAudioContext } from "./AmbientAudioProvider";
import { useCursor } from "./CursorContext";

/**
 * Lets visitors opt into the ambient soundscape that underscores the opening.
 * Audio never autoplays with sound — this is the explicit, always-available toggle.
 */
export function SoundToggle() {
  const { enabled, toggle } = useAmbientAudioContext();
  const { setCursor, resetCursor } = useCursor();

  return (
    <button
      type="button"
      onClick={toggle}
      onMouseEnter={() => setCursor("hover", enabled ? "Mute" : "Sound")}
      onMouseLeave={resetCursor}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute ambient sound" : "Play ambient sound"}
      className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-golden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
    >
      <span className="flex items-end gap-[3px]" aria-hidden>
        {[6, 12, 8].map((h, i) => (
          <span
            key={i}
            className={`w-[2.5px] rounded-full bg-current transition-all duration-300 ${
              enabled ? "animate-pulse" : ""
            }`}
            style={{ height: enabled ? h : 4, transitionDelay: `${i * 80}ms` }}
          />
        ))}
      </span>
    </button>
  );
}
