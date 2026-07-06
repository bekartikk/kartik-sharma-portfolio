import { cn } from "@/utils/cn";
import { HTMLAttributes, forwardRef } from "react";

export const GlowBorder = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("relative rounded-2xl group", className)}
        {...props}
      >
        <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-electric-blue to-royal-purple opacity-50 group-hover:opacity-100 transition-opacity blur-sm" />
        <div className="relative h-full w-full rounded-2xl bg-black/90">
          {children}
        </div>
      </div>
    );
  }
);
GlowBorder.displayName = "GlowBorder";
