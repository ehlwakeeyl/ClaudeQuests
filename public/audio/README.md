# Audio assets to add

No audio ships with this repo (no external/binary assets were fetched). Add these two files to
complete the intended experience — the site degrades gracefully (silently) without them.

1. **`ambient-morning.mp3`** — looped ambient bed for the opening and the persistent `SoundToggle`.
   Soft birdsong, light wind, distant morning village sounds. ~30–60s seamless loop, low in the mix
   (the site fades it to ~35% volume).
2. **`paper-ink.mp3`** — a single short (1–2s) pen-on-paper / page-turn sound, played once when the
   `Letter` section scrolls into view.

Both are referenced by absolute path (`/audio/...`) from `useAmbientAudio` and `Letter.tsx`.
