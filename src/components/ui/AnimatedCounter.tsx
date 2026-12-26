"use client";
import { useEffect, useRef } from "react";
import { m, useInView, useSpring, useTransform, useReducedMotion } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  label: string;
  suffix?: string;
}

export function AnimatedCounter({ value, label, suffix = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const prefersReducedMotion = useReducedMotion();
  
  const springValue = useSpring(prefersReducedMotion ? value : 0, {
    stiffness: 50,
    damping: 20,
    mass: 1,
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      springValue.jump(value);
    } else if (isInView) {
      springValue.set(value);
    }
  }, [isInView, springValue, value, prefersReducedMotion]);

  const display = useTransform(springValue, (current) => Math.round(current));

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm shadow-xl hover:border-electric-blue/30 transition-colors group">
      <div className="flex items-baseline text-4xl md:text-5xl font-display font-bold text-white mb-2 group-hover:scale-105 transition-transform">
        <m.span>{display}</m.span>
        <span className="text-electric-blue ml-1">{suffix}</span>
      </div>
      <span className="text-xs md:text-sm font-medium text-gray-400 uppercase tracking-widest text-center">{label}</span>
    </div>
  );
}
