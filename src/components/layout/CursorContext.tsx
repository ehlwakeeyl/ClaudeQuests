"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type CursorVariant = "default" | "hover" | "view" | "drag";

interface CursorContextValue {
  variant: CursorVariant;
  label: string;
  setCursor: (variant: CursorVariant, label?: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");

  const value = useMemo<CursorContextValue>(
    () => ({
      variant,
      label,
      setCursor: (nextVariant, nextLabel = "") => {
        setVariant(nextVariant);
        setLabel(nextLabel);
      },
      resetCursor: () => {
        setVariant("default");
        setLabel("");
      },
    }),
    [variant, label]
  );

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) throw new Error("useCursor must be used within a CursorProvider");
  return ctx;
}
