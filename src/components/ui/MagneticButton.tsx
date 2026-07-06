"use client";
import { useRef, useState, ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";

import { Button, ButtonProps } from "@/components/ui/Button";

interface MagneticButtonProps extends ButtonProps {
  children: ReactNode;
  magneticStrength?: number;
}

export function MagneticButton({ children, magneticStrength = 0.2, className, ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * magneticStrength, y: middleY * magneticStrength });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <m.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block relative z-10"
    >
      <Button className={className} {...props}>
        {children}
      </Button>
    </m.div>
  );
}
