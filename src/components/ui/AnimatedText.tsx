"use client";
import { cn } from "@/utils/cn";
import { m, useReducedMotion } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const AnimatedText = ({ text, className, delay = 0 }: AnimatedTextProps) => {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: delay },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  if (prefersReducedMotion) {
    return <span className={cn("inline-block", className)}>{text}</span>;
  }

  return (
    <m.span
      className={cn("inline-flex flex-wrap justify-center", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {words.map((word, index) => (
        <m.span variants={child} key={index} className="mr-[0.25em] last:mr-0 inline-block">
          {word}
        </m.span>
      ))}
    </m.span>
  );
};
