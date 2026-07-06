"use client";

import { LazyMotion, domAnimation, AnimatePresence } from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence mode="wait">
        {children}
      </AnimatePresence>
    </LazyMotion>
  );
}
