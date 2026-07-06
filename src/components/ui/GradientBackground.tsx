import { cn } from "@/utils/cn";

export const GradientBackground = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "absolute inset-0 -z-10 h-full w-full bg-[#030712] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,195,255,0.15),rgba(255,255,255,0))]",
        className
      )}
    />
  );
};
