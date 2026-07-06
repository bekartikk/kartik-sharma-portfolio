"use client";
import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

export const Accordion = ({ items, className }: { items: AccordionItem[], className?: string }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="border border-white/10 rounded-xl bg-white/5 overflow-hidden backdrop-blur-sm">
            <button
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex justify-between items-center p-5 text-left text-white hover:bg-white/5 transition-colors focus:outline-none"
            >
              <span className="font-semibold text-lg">{item.title}</span>
              <m.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <ChevronDown className="text-gray-400" />
              </m.div>
            </button>
            <AnimatePresence>
              {isOpen && (
                <m.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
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
