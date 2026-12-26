"use client";
import { m, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/utils/cn";

export interface FlowNode {
  id: string;
  label: string;
  icon?: React.ReactNode;
  color?: "blue" | "purple" | "emerald";
}

interface ArchitectureFlowProps {
  nodes: FlowNode[];
  direction?: "horizontal" | "vertical" | "adaptive";
  className?: string;
}

export function ArchitectureFlow({ nodes, direction = "adaptive", className }: ArchitectureFlowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion = useReducedMotion();

  const colorMap = {
    blue: "border-electric-blue text-electric-blue bg-electric-blue/10 shadow-[0_0_15px_rgba(0,195,255,0.2)]",
    purple: "border-royal-purple text-royal-purple bg-royal-purple/10 shadow-[0_0_15px_rgba(123,97,255,0.2)]",
    emerald: "border-success-emerald text-success-emerald bg-success-emerald/10 shadow-[0_0_15px_rgba(16,185,129,0.2)]",
  };

  const getContainerClasses = () => {
    if (direction === "horizontal") return "flex-row";
    if (direction === "vertical") return "flex-col";
    return "flex-col md:flex-row md:flex-wrap lg:flex-nowrap"; 
  };

  const getConnectorClasses = () => {
    if (direction === "horizontal") return "w-10 h-0.5";
    if (direction === "vertical") return "w-0.5 h-10";
    return "w-0.5 h-10 md:w-10 md:h-0.5 lg:w-16"; 
  };

  return (
    <div ref={ref} className={cn("relative flex items-center justify-center gap-2 md:gap-4 w-full p-4 lg:p-8", getContainerClasses(), className)}>
      
      {nodes.map((node, idx) => (
        <div key={node.id} className={cn("flex items-center gap-2 md:gap-4 group", getContainerClasses())}>
          
          <m.div 
            initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            animate={isInView || prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={prefersReducedMotion ? { duration: 0 } : { delay: idx * 0.15, type: "spring", stiffness: 100 }}
            className={cn("flex flex-col items-center justify-center p-3 md:p-4 rounded-xl border backdrop-blur-md min-w-[100px] md:min-w-[120px] transition-transform group-hover:scale-105 z-10", colorMap[node.color || "blue"])}
          >
            {node.icon && <div className="mb-2 opacity-80 group-hover:opacity-100 transition-opacity" aria-hidden="true">{node.icon}</div>}
            <span className="font-semibold text-xs md:text-sm text-center">{node.label}</span>
          </m.div>

          {idx < nodes.length - 1 && (
            <m.div 
              aria-hidden="true"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={isInView || prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { delay: (idx * 0.15) + 0.1, duration: 0.3 }}
              className={cn("relative bg-white/10 overflow-hidden rounded-full flex items-center justify-center", getConnectorClasses())}
            >
               {!prefersReducedMotion && (
                 <m.div
                   animate={{
                     x: ["-100%", "200%"],
                     y: ["-100%", "200%"]
                   }}
                   transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                   className="absolute w-full h-full bg-white/40 blur-[2px]"
                 />
               )}
            </m.div>
          )}

        </div>
      ))}
    </div>
  );
}
