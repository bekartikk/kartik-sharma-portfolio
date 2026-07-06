"use client";
import { m, useReducedMotion } from "framer-motion";
import { cn } from "@/utils/cn";
import { ReactNode } from "react";

export type DeviceType = "monitor" | "tablet" | "mobile" | "terminal" | "floating-panel";

interface DeviceMockupProps {
  type: DeviceType;
  children?: ReactNode;
  className?: string;
  parallaxOffset?: number;
}

export function DeviceMockup({ type, children, className, parallaxOffset = 0 }: DeviceMockupProps) {
  const prefersReducedMotion = useReducedMotion();
  const y = prefersReducedMotion ? 0 : parallaxOffset;

  switch (type) {
    case "monitor":
      return (
        <m.div style={{ y }} className={cn("relative w-full aspect-video rounded-xl border border-white/20 shadow-2xl bg-[#0a0a0a] flex flex-col overflow-hidden", className)}>
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none z-20" />
          <div className="h-6 bg-[#1a1b23] border-b border-white/10 flex items-center justify-center relative z-20">
            <div className="w-1.5 h-1.5 rounded-full bg-white/20 absolute left-1/2 -translate-x-1/2" />
          </div>
          <div className="flex-1 relative w-full h-full overflow-hidden bg-black z-10 flex items-center justify-center">
            {children}
          </div>
          <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-1/3 h-[10px] bg-white/10 blur-xl z-20" />
        </m.div>
      );
      
    case "tablet":
      return (
        <m.div style={{ y }} className={cn("relative w-[280px] md:w-[320px] aspect-[3/4] rounded-[1.5rem] border-[8px] border-[#1a1b23] shadow-2xl bg-black overflow-hidden ring-1 ring-white/10", className)}>
           <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none z-20" />
           <div className="flex-1 w-full h-full relative z-10 flex items-center justify-center overflow-hidden">
             {children}
           </div>
        </m.div>
      );

    case "mobile":
      return (
        <m.div style={{ y }} className={cn("relative w-[160px] md:w-[200px] aspect-[9/19] rounded-[2rem] border-[6px] border-[#1a1b23] shadow-2xl bg-black overflow-hidden ring-1 ring-white/10", className)}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-4 bg-[#1a1b23] rounded-b-xl z-30" />
          <div className="absolute inset-0 bg-gradient-to-bl from-white/10 to-transparent pointer-events-none z-20" />
          <div className="flex-1 w-full h-full relative z-10 flex items-center justify-center overflow-hidden">
            {children}
          </div>
        </m.div>
      );

    case "terminal":
      return (
        <m.div style={{ y }} className={cn("relative w-full aspect-video rounded-xl border border-white/20 bg-deep-space/90 backdrop-blur-md shadow-2xl overflow-hidden flex flex-col", className)}>
          <div className="h-10 bg-black/40 border-b border-white/10 flex items-center px-4 justify-between z-20">
             <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-red-500/80" />
               <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
               <div className="w-3 h-3 rounded-full bg-green-500/80" />
             </div>
             <span className="text-xs text-gray-400 font-mono">bash</span>
             <div className="w-8" />
          </div>
          <div className="flex-1 relative z-10 overflow-hidden">
            {children}
          </div>
        </m.div>
      );

    case "floating-panel":
      return (
        <m.div style={{ y }} className={cn("relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_40px_rgba(0,195,255,0.1)]", className)}>
          {children}
        </m.div>
      );
      
    default:
      return null;
  }
}
