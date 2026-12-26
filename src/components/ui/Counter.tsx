"use client";
import { m, useInView, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { useRef, useEffect } from "react";
import { cn } from "@/utils/cn";

export const Counter = ({ value, label, prefix = "", suffix = "", className }: { value: number, label: string, prefix?: string, suffix?: string, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const prefersReducedMotion = useReducedMotion();
  
  const spring = useSpring(prefersReducedMotion ? value : 0, { mass: 1, stiffness: 50, damping: 20 });
  const display = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    if (prefersReducedMotion) {
      spring.jump(value);
    } else if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value, prefersReducedMotion]);

  return (
    <div ref={ref} className={cn("flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-electric-blue/30 transition-colors", className)}>
      <div className="flex items-baseline text-3xl md:text-5xl font-display font-bold text-white mb-2">
        <span className="text-electric-blue text-2xl md:text-4xl mr-1">{prefix}</span>
        <m.span>{display}</m.span>
        <span className="text-royal-purple text-2xl md:text-4xl ml-1">{suffix}</span>
      </div>
      <span className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-medium text-center">{label}</span>
    </div>
  );
};
