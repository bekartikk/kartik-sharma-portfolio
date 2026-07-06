import { cn } from "@/utils/cn";
import { HTMLAttributes, forwardRef } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "glow";
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    const variants = {
      default: "bg-white/10 text-gray-200 border border-white/10",
      outline: "bg-transparent text-gray-300 border border-gray-600",
      glow: "bg-electric-blue/10 text-electric-blue border border-electric-blue/30 shadow-[0_0_10px_rgba(0,195,255,0.3)]",
    };

    return (
      <span
        ref={ref}
        className={cn("inline-flex items-center px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm", variants[variant], className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);
Badge.displayName = "Badge";
