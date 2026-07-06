/* eslint-disable @typescript-eslint/no-explicit-any */
import { cn } from "@/utils/cn";
import { HTMLAttributes, forwardRef } from "react";
import { m } from "framer-motion";

export const SectionHeading = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <m.h2
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={cn("text-3xl md:text-5xl font-bold tracking-tight mb-8", className)}
        {...(props as any)}
      >
        {children}
      </m.h2>
    );
  }
);
SectionHeading.displayName = "SectionHeading";
