"use client";
import { useState, useId } from "react";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

export const Accordion = ({ items, className }: { items: AccordionItem[], className?: string }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const baseId = useId();

  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${baseId}-trigger-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;
        return (
          <div key={idx} className="border border-white/10 rounded-xl bg-white/5 overflow-hidden backdrop-blur-sm">
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex justify-between items-center p-5 text-left text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric-blue rounded-xl"
            >
              <span className="font-semibold text-lg">{item.title}</span>
              <m.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                aria-hidden="true"
              >
                <ChevronDown className="text-gray-400" />
              </m.div>
            </button>
            <AnimatePresence>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={prefersReducedMotion ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReducedMotion ? { height: 0, opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="p-5 pt-0 text-gray-300 leading-relaxed border-t border-white/5">
                    {item.content}
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
