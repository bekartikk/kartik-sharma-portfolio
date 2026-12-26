"use client";
import { m, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Search, Lightbulb, PenTool, ShieldCheck, Rocket } from "lucide-react";
import { cn } from "@/utils/cn";

export function InnovationTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion = useReducedMotion();

  const steps = [
    { id: "research", label: "Applied Research", icon: <Search />, color: "text-electric-blue" },
    { id: "idea", label: "Concept & Idea", icon: <Lightbulb />, color: "text-warning-amber" },
    { id: "prototype", label: "Rapid Prototype", icon: <PenTool />, color: "text-royal-purple" },
    { id: "patent", label: "Patent Filing", icon: <ShieldCheck />, color: "text-success-emerald" },
    { id: "product", label: "Future Product", icon: <Rocket />, color: "text-electric-blue" },
  ];

  return (
    <div className="w-full py-12 overflow-hidden" ref={ref}>
      <div className="flex flex-col md:flex-row items-center justify-between relative max-w-4xl mx-auto">
        
        {/* Background Line */}
        <div aria-hidden="true" className="absolute left-[31px] md:left-0 top-0 md:top-8 -translate-x-1/2 md:-translate-x-0 w-1 md:w-full h-full md:h-1 bg-white/10 rounded-full z-0" />
        
        {/* Animated Fill Line (Desktop) */}
        <m.div 
          aria-hidden="true"
          initial={prefersReducedMotion ? { width: "100%" } : { width: 0 }}
          animate={isInView || prefersReducedMotion ? { width: "100%" } : {}}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 2, ease: "easeInOut" }}
          className="hidden md:block absolute left-0 top-8 h-1 bg-gradient-to-r from-electric-blue via-royal-purple to-success-emerald rounded-full z-0 origin-left"
        />

        {/* Animated Fill Line (Mobile) */}
        <m.div 
          aria-hidden="true"
          initial={prefersReducedMotion ? { height: "100%" } : { height: 0 }}
          animate={isInView || prefersReducedMotion ? { height: "100%" } : {}}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 2, ease: "easeInOut" }}
          className="md:hidden absolute left-[31px] top-0 -translate-x-1/2 w-1 bg-gradient-to-b from-electric-blue via-royal-purple to-success-emerald rounded-full z-0 origin-top"
        />

        {steps.map((step, idx) => (
          <div key={step.id} className="relative z-10 flex flex-row md:flex-col items-center gap-4 py-6 md:py-0 w-full md:w-auto px-4 group">
            <m.div
              aria-hidden="true"
              initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              animate={isInView || prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { delay: idx * 0.3, type: "spring", stiffness: 200 }}
              className="w-16 h-16 shrink-0 rounded-full bg-[#0a0a0a] border-2 border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:scale-110 group-hover:border-white/40 transition-all duration-300 z-10"
            >
              <div className={cn("w-6 h-6 md:w-8 md:h-8", step.color)}>
                {step.icon}
              </div>
            </m.div>
            <m.span 
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={isInView || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={prefersReducedMotion ? { duration: 0 } : { delay: (idx * 0.3) + 0.2 }}
              className="font-bold text-gray-300 tracking-wide uppercase text-sm text-left md:text-center"
            >
              {step.label}
            </m.span>
          </div>
        ))}
      </div>
    </div>
  );
}
