"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let rafId = 0;
    let isActive = false;

    const startLenis = () => {
      if (isActive || mediaQuery.matches) return;
      isActive = true;
      lenis = new Lenis({
        lerp: 0.1,
        wheelMultiplier: 1,
        smoothWheel: true,
      });

      function raf(time: number) {
        if (!isActive || !lenis) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);
    };

    const stopLenis = () => {
      isActive = false;
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenis = null;
    };

    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopLenis();
      } else {
        startLenis();
      }
    };

    startLenis();
    mediaQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handlePreferenceChange);
      stopLenis();
    };
  }, []);

  return <>{children}</>;
}
