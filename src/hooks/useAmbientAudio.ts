"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Manages the ambient soundscape (birds, wind, morning) that opens the experience.
 * Browsers block autoplay-with-sound, so audio starts muted and unlocks on first
 * user gesture; visitors can also mute manually at any time via the SoundToggle.
 */
export function useAmbientAudio(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = "auto";
    audioRef.current = audio;
    setReady(true);
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  const fadeTo = useCallback((target: number, duration = 1400) => {
    const audio = audioRef.current;
    if (!audio) return;
    const start = audio.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      audio.volume = start + (target - start) * t;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, []);

  const enable = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      fadeTo(0.35);
      setEnabled(true);
    } catch {
      // Autoplay blocked until the visitor interacts again — safe to ignore.
    }
  }, [fadeTo]);

  const disable = useCallback(() => {
    fadeTo(0, 600);
    setEnabled(false);
  }, [fadeTo]);

  const toggle = useCallback(() => {
    if (enabled) disable();
    else enable();
  }, [enabled, enable, disable]);

  return { enabled, ready, enable, disable, toggle };
}
