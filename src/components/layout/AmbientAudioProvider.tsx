"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useAmbientAudio } from "@/hooks/useAmbientAudio";

interface AmbientAudioContextValue {
  enabled: boolean;
  enable: () => void;
  disable: () => void;
  toggle: () => void;
}

const AmbientAudioContext = createContext<AmbientAudioContextValue | null>(null);

/**
 * One shared ambient soundscape for the whole visit — birds, wind, morning quiet —
 * so the opening's auto-unlock and the manual SoundToggle stay in sync.
 * Browsers won't allow audio before a gesture, so this listens for the visitor's
 * very first scroll, tap, or keypress and starts the fade-in right then.
 */
export function AmbientAudioProvider({ children }: { children: ReactNode }) {
  const audio = useAmbientAudio("/audio/ambient-morning.mp3");

  useEffect(() => {
    if (audio.enabled) return;

    const unlock = () => {
      audio.enable();
      window.removeEventListener("scroll", unlock);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };

    window.addEventListener("scroll", unlock, { once: true, passive: true });
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });

    return () => {
      window.removeEventListener("scroll", unlock);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audio.enabled]);

  return (
    <AmbientAudioContext.Provider
      value={{ enabled: audio.enabled, enable: audio.enable, disable: audio.disable, toggle: audio.toggle }}
    >
      {children}
    </AmbientAudioContext.Provider>
  );
}

export function useAmbientAudioContext() {
  const ctx = useContext(AmbientAudioContext);
  if (!ctx) throw new Error("useAmbientAudioContext must be used within AmbientAudioProvider");
  return ctx;
}
