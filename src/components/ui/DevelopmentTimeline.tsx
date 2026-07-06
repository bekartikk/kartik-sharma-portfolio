"use client";
import { m, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/utils/cn";

export interface TimelineMilestone {
  title: string;
  status: "completed" | "in-progress" | "planned";
}

interface DevelopmentTimelineProps {
  milestones: TimelineMilestone[];
  className?: string;
}

export function DevelopmentTimeline({ milestones, className }: DevelopmentTimelineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const getStatusColor = (status: TimelineMilestone["status"]) => {
    switch (status) {
      case "completed": return "bg-success-emerald shadow-[0_0_10px_rgba(16,185,129,0.5)]";
      case "in-progress": return "bg-electric-blue shadow-[0_0_10px_rgba(0,195,255,0.5)] animate-pulse";
      case "planned": return "bg-white/20";
    }
  };

  return (
    <div ref={ref} className={cn("w-full py-8 overflow-x-auto hide-scrollbar", className)}>
      <div className="min-w-[600px] flex items-center justify-between relative px-4">
        
        {/* Background Track */}
        <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-white/10 rounded-full" />
        
        {/* Animated Progress Track */}
        <m.div 
          className="absolute left-4 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-success-emerald to-electric-blue rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: "100%" } : { width: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Milestones */}
        {milestones.map((milestone, idx) => (
          <div key={idx} className="relative z-10 flex flex-col items-center gap-3">
            <m.div 
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: idx * 0.15, type: "spring" }}
              className={cn("w-4 h-4 rounded-full border-2 border-[#0a0a0a]", getStatusColor(milestone.status))}
            />
            <m.span 
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ delay: (idx * 0.15) + 0.1 }}
              className={cn("text-xs md:text-sm font-medium whitespace-nowrap", milestone.status === "planned" ? "text-gray-500" : "text-gray-200")}
            >
              {milestone.title}
            </m.span>
          </div>
        ))}

      </div>
    </div>
  );
}
