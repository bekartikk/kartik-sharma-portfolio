"use client";

import { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/providers/CursorProvider";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const { isHovering } = useCursor();
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const smoothX = useSpring(pointerX, { stiffness: 500, damping: 28, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 500, damping: 28, mass: 0.5 });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");

    const updateEnabled = () => {
      setEnabled(!motionQuery.matches && pointerQuery.matches);
    };

    updateEnabled();
    motionQuery.addEventListener("change", updateEnabled);
    pointerQuery.addEventListener("change", updateEnabled);

    return () => {
      motionQuery.removeEventListener("change", updateEnabled);
      pointerQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const updateMousePosition = (e: MouseEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, [enabled, pointerX, pointerY]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-electric-blue bg-electric-blue/20 mix-blend-screen shadow-[0_0_15px_rgba(0,195,255,0.5)] hidden md:block"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        scale: isHovering ? 1.5 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
    />
  );
}
