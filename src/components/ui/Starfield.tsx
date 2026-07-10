"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";

/**
 * A lightweight canvas starfield for the closing night chapter.
 * Deliberately plain 2D canvas rather than react-three-fiber: the effect this
 * calls for — scattered twinkling points — doesn't need a 3D scene graph, and
 * canvas keeps the closing chapter light on the GPU after a long scroll.
 */
export function Starfield({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const capability = useDeviceCapability();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    const starCount = capability === "low" ? 60 : 160;
    let stars: { x: number; y: number; r: number; phase: number; speed: number }[] = [];

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        r: Math.random() * 1.4 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const twinkle = prefersReducedMotion
          ? 0.7
          : 0.4 + Math.abs(Math.sin(time * 0.001 * star.speed + star.phase)) * 0.6;
        ctx.beginPath();
        ctx.fillStyle = `rgba(251, 250, 247, ${twinkle})`;
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    animationId = requestAnimationFrame(draw);
    if (prefersReducedMotion) draw(0);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, [prefersReducedMotion, capability]);

  return <canvas ref={canvasRef} aria-hidden className={`h-full w-full ${className}`} />;
}
