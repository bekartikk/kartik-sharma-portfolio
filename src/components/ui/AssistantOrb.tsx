"use client";
import { m, AnimatePresence } from "framer-motion";
import { useAssistant } from "@/providers/AssistantProvider";
import { BrainCircuit } from "lucide-react";
import { useState, useEffect } from "react";

export function AssistantOrb() {
  const { isOpen, setIsOpen } = useAssistant();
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
        <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] right-6 md:bottom-[calc(env(safe-area-inset-bottom)+6.5rem)] md:right-10 lg:bottom-12 lg:right-12 z-50 flex items-center gap-4">
          <AnimatePresence>
            {showHint && (
              <m.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="hidden md:block px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-medium text-white shadow-lg pointer-events-none"
              >
                Simulated AI Interviewer <span className="ml-1 text-electric-blue">✨</span>
              </m.div>
            )}
          </AnimatePresence>
          <m.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setShowHint(false);
              setIsOpen(true);
            }}
            className="w-14 h-14 bg-electric-blue rounded-full shadow-[0_0_30px_rgba(0,195,255,0.5)] flex items-center justify-center cursor-pointer overflow-hidden group border-2 border-transparent hover:border-white/50 transition-colors"
            aria-label="Open AI Assistant"
          >
            <div className="absolute inset-0 bg-white/30 rounded-full animate-ping opacity-75" />
            <BrainCircuit className="text-black w-6 h-6 relative z-10" />
          </m.button>
        </div>
      )}
    </AnimatePresence>
  );
}
