"use client";
import { m, useInView } from "framer-motion";
import { useRef } from "react";
import { LEARNING_ROADMAP } from "@/data/skills";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { GraduationCap, Target } from "lucide-react";
import { useSkills } from "@/providers/SkillsProvider";
import { cn } from "@/utils/cn";

export function CurrentLearningRoadmap() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const { searchQuery } = useSkills();

  return (
    <div className="w-full mt-24" ref={ref}>
      <h3 className="text-3xl font-display font-bold text-white mb-8 flex items-center gap-3 border-b border-white/10 pb-4">
        <GraduationCap className="text-electric-blue w-8 h-8" />
        Current Learning Roadmap
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {LEARNING_ROADMAP.map((topic, idx) => {
          const matchesSearch = searchQuery 
            ? topic.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
              topic.focus.toLowerCase().includes(searchQuery.toLowerCase())
            : true;

          return (
            <m.div
              key={topic.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: matchesSearch ? 1 : 0.3, y: 0, scale: matchesSearch ? 1 : 0.95 } : { opacity: 0, y: 30 }}
              transition={{ delay: idx * 0.15 }}
            >
              <GlassPanel className={cn(
                "p-6 h-full flex flex-col group transition-all duration-300",
                matchesSearch ? "hover:border-electric-blue/50 shadow-lg hover:shadow-[0_0_30px_rgba(0,195,255,0.2)]" : "border-white/5"
              )}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-bold text-white group-hover:text-electric-blue transition-colors">
                    {topic.name}
                  </h4>
                </div>
                
                <div className="flex-1 space-y-4">
                  <div>
                    <h5 className="text-xs uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-2">
                      <Target size={14} className="text-warning-amber" /> Current Focus
                    </h5>
                    <p className="text-sm text-gray-300 leading-relaxed">{topic.focus}</p>
                  </div>
                </div>
              </GlassPanel>
            </m.div>
          );
        })}
      </div>
    </div>
  );
}
