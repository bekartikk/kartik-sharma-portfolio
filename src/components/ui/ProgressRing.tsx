"use client";
import { m, useInView, useReducedMotion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { cn } from "@/utils/cn";

interface ProgressRingProps {
  value: number; // 0-100
  label: string;
  icon?: React.ReactNode;
  size?: number;
  strokeWidth?: number;
  color?: "electric-blue" | "royal-purple" | "success-emerald";
  className?: string;
}

export function ProgressRing({
  value,
  label,
  icon,
  size = 120,
  strokeWidth = 8,
  color = "electric-blue",
  className
}: ProgressRingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  const colorMap = {
    "electric-blue": "text-electric-blue stroke-[#00C3FF]",
    "royal-purple": "text-royal-purple stroke-[#7B61FF]",
    "success-emerald": "text-success-emerald stroke-[#10B981]",
  };

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      const immediate = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(immediate);
    }
    
    // Animate the number counter
    let startTime: number;
    let rafId = 0;
    let isActive = true;
    const duration = 1500;
    
    const animate = (timestamp: number) => {
      if (!isActive) return;
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function (easeOutQuart)
      const easePercentage = 1 - Math.pow(1 - percentage, 4);
      
      setDisplayValue(Math.round(easePercentage * value));
      
      if (progress < duration) {
        rafId = requestAnimationFrame(animate);
      }
    };
    
    rafId = requestAnimationFrame(animate);

    return () => {
      isActive = false;
      cancelAnimationFrame(rafId);
    };
  }, [isInView, value, prefersReducedMotion]);

  return (
    <div ref={ref} className={cn("flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 transition-colors", className)}>
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        {/* Background Ring */}
        <svg aria-hidden="true" className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            className="stroke-white/10 fill-none"
          />
          {/* Foreground Animated Ring */}
          <m.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className={cn("fill-none", colorMap[color].split(' ')[1])}
            initial={prefersReducedMotion ? { strokeDashoffset: circumference - (value / 100) * circumference } : { strokeDashoffset: circumference }}
            animate={isInView || prefersReducedMotion ? { strokeDashoffset: circumference - (value / 100) * circumference } : { strokeDashoffset: circumference }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 1.5, ease: "easeOut", delay: 0.2 }}
            style={{ strokeDasharray: circumference }}
          />
        </svg>
        
        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {icon && <div className={cn("mb-1", colorMap[color].split(' ')[0])}>{icon}</div>}
          <div className="font-display font-bold text-2xl text-white">
            {displayValue}%
          </div>
        </div>
      </div>
      
      <span className="mt-4 text-xs font-mono uppercase tracking-wider text-gray-400 text-center">
        {label}
      </span>
    </div>
  );
}
