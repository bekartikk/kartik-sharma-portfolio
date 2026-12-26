"use client";

import { LazyMotion, domAnimation, AnimatePresence, MotionConfig } from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <AnimatePresence mode="wait">
          {children}
        </AnimatePresence>
      </LazyMotion>
    </MotionConfig>
  );
}
