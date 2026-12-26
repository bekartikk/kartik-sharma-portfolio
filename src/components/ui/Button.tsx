/* eslint-disable @typescript-eslint/no-explicit-any */
import { cn } from "@/utils/cn";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from "react";
import { m } from "framer-motion";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, href, ...props }, ref) => {
    const variants = {
      primary: "bg-electric-blue text-deep-space hover:bg-electric-blue/90 shadow-[0_0_15px_rgba(0,195,255,0.4)]",
      secondary: "bg-royal-purple text-white hover:bg-royal-purple/90",
      outline: "border-2 border-electric-blue text-electric-blue hover:bg-electric-blue/10",
      ghost: "text-white hover:bg-white/10",
    };
    
    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    const commonProps = {
      whileHover: { scale: 1.02 },
      whileTap: { scale: 0.98 },
      className: cn(
        "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )
    };

    if (href) {
      return (
        <m.a
          ref={ref as any}
          href={href}
          {...commonProps}
          {...(props as any)}
        >
          {children}
        </m.a>
      );
    }

    return (
      <m.button
        ref={ref as any}
        {...commonProps}
        {...(props as any)}
      >
        {children}
      </m.button>
    );
  }
);
Button.displayName = "Button";
