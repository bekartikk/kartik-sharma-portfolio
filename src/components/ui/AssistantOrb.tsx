"use client";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { useAssistant } from "@/providers/AssistantProvider";
import { BrainCircuit } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function AssistantTriggerButton({
  isOpen,
  onOpen,
  prefersReducedMotion,
  consumeFocusRestore,
}: {
  isOpen: boolean;
  onOpen: () => void;
  prefersReducedMotion: boolean | null;
  consumeFocusRestore: () => boolean;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (consumeFocusRestore()) {
      buttonRef.current?.focus();
    }
  }, [consumeFocusRestore]);

  return (
    <m.button
      ref={buttonRef}
      id="assistant-orb-trigger"
      type="button"
      initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: prefersReducedMotion ? 1 : 0, opacity: 0 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.1 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
      transition={prefersReducedMotion ? { duration: 0 } : undefined}
      onClick={onOpen}
      className="relative w-12 h-12 sm:w-14 sm:h-14 bg-electric-blue rounded-full shadow-[0_0_30px_rgba(0,195,255,0.5)] flex items-center justify-center cursor-pointer overflow-hidden group border-2 border-transparent hover:border-white/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space"
      aria-label="Open AI Assistant"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-white/30 rounded-full motion-safe:animate-ping opacity-75" />
      <BrainCircuit aria-hidden="true" className="text-black w-6 h-6 relative z-10" />
    </m.button>
  );
}

export function AssistantOrb() {
  const { isOpen, setIsOpen, consumeFocusRestore } = useAssistant();
  const prefersReducedMotion = useReducedMotion();
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    // Show a subtle hint after 3 seconds on first visit
    const timer = setTimeout(() => {
      if (!isOpen) setShowHint(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {!isOpen && (
        <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+5rem)] right-4 sm:right-6 md:bottom-[calc(env(safe-area-inset-bottom)+6.25rem)] md:right-10 lg:bottom-12 lg:right-12 z-50 flex items-center gap-4">
          <AnimatePresence>
            {showHint && (
              <m.div
                initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: prefersReducedMotion ? 0 : 10 }}
                transition={prefersReducedMotion ? { duration: 0 } : undefined}
                className="hidden xl:block px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-medium text-white shadow-lg pointer-events-none"
              >
                Simulated AI Interviewer <span aria-hidden="true" className="ml-1 text-electric-blue">✨</span>
              </m.div>
            )}
          </AnimatePresence>
          <AssistantTriggerButton
            isOpen={isOpen}
            onOpen={() => {
              setShowHint(false);
              setIsOpen(true);
            }}
            prefersReducedMotion={prefersReducedMotion}
            consumeFocusRestore={consumeFocusRestore}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
