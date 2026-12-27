"use client";

import { m, useReducedMotion } from "framer-motion";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { HERO_DATA } from "@/data/hero";

export function AchievementStrip() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 mt-6 lg:mt-5 xl:mt-8 z-20 relative">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {HERO_DATA.achievements.map((achievement, i) => (
          <m.div
            key={i}
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : 0.35 + i * 0.06 }}
          >
            <GlassPanel className="p-3 sm:p-4 text-center h-full flex items-center justify-center transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:border-electric-blue/30 cursor-default">
              <span className="text-sm font-medium text-gray-300">
                {achievement}
              </span>
            </GlassPanel>
          </m.div>
        ))}
      </div>
    </div>
  );
}
