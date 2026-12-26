"use client";

import { m, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export function SectionWrapper({ children, id, className }: SectionWrapperProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.section
      id={id}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn("w-full py-24 md:py-32 relative overflow-hidden", className)}
    >
      {children}
    </m.section>
  );
}
