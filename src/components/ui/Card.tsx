/* eslint-disable @typescript-eslint/no-explicit-any */
import { cn } from "@/utils/cn";
import { GlassPanel } from "./GlassPanel";
import { HTMLAttributes, forwardRef } from "react";
import { m } from "framer-motion";

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <m.div
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <GlassPanel ref={ref} className={cn("p-6 hover:border-white/20 transition-colors", className)} {...(props as any)}>
          {children}
        </GlassPanel>
      </m.div>
    );
  }
);
Card.displayName = "Card";
