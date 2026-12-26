"use client";

import { useEffect, useState } from "react";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";

const bootMessages = [
  "Initializing Neural Interface...",
  "Loading Knowledge Base...",
  "Preparing AI Workspace...",
  "Building Interactive Experience...",
  "Calibrating Motion Engine...",
  "Portfolio Online."
];

export function LoadingSequence({ onComplete }: { onComplete: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }
    if (currentIndex < bootMessages.length - 1) {
      const timer = setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 600); // adjust speed
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, onComplete, prefersReducedMotion]);

  return (
    <m.div
      role="status"
      aria-live="polite"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-deep-space font-mono text-electric-blue"
    >
      <div className="w-full max-w-md px-6">
        {bootMessages.map((msg, idx) => (
          <AnimatePresence key={msg}>
            {idx <= currentIndex && (
              <m.div
                initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                className="mb-2 flex items-center"
              >
                <span aria-hidden="true" className="mr-3 text-royal-purple">{">"}</span>
                <span className="text-sm md:text-base">{msg}</span>
                {!prefersReducedMotion && idx === currentIndex && idx !== bootMessages.length - 1 && (
                  <m.span
                    aria-hidden="true"
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="ml-1 h-4 w-2 bg-electric-blue inline-block"
                  />
                )}
              </m.div>
            )}
          </AnimatePresence>
        ))}
      </div>
    </m.div>
  );
}
