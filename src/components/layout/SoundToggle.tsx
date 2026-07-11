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
      {/* Fixed-height bars scaled via `transform: scaleY()` (transform-origin: bottom) rather
          than an animated `height`, so the toggle never forces layout. */}
      <span className="flex items-end gap-[3px]" aria-hidden>
        {[6, 12, 8].map((h, i) => (
          <span
            key={i}
            className={`h-3 w-[2.5px] origin-bottom rounded-full bg-current transition-transform duration-300 ${
              enabled ? "animate-pulse" : ""
            }`}
            style={{ transform: `scaleY(${(enabled ? h : 4) / 12})`, transitionDelay: `${i * 80}ms` }}
          />
        ))}
      </span>
    </button>
  );
}
