"use client";
import { useRef, useState, useLayoutEffect } from "react";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { Skill, CATEGORIES } from "@/data/skills";
import { useSkills } from "@/providers/SkillsProvider";
import { cn } from "@/utils/cn";
import { BookOpen, FolderGit2, ShieldCheck } from "lucide-react";

const colorMap = {
  "electric-blue": {
    bg: "bg-electric-blue",
    text: "text-electric-blue",
    hoverBg: "bg-electric-blue/10",
    border: "border-electric-blue/50",
    shadow: "shadow-[0_0_30px_rgba(0,195,255,0.3)]"
  },
  "success-emerald": {
    bg: "bg-success-emerald",
    text: "text-success-emerald",
    hoverBg: "bg-success-emerald/10",
    border: "border-success-emerald/50",
    shadow: "shadow-[0_0_30px_rgba(16,185,129,0.3)]"
  },
  "royal-purple": {
    bg: "bg-royal-purple",
    text: "text-royal-purple",
    hoverBg: "bg-royal-purple/10",
    border: "border-royal-purple/50",
    shadow: "shadow-[0_0_30px_rgba(123,97,255,0.3)]"
  },
  "warning-amber": {
    bg: "bg-warning-amber",
    text: "text-warning-amber",
    hoverBg: "bg-warning-amber/10",
    border: "border-warning-amber/50",
    shadow: "shadow-[0_0_30px_rgba(245,158,11,0.3)]"
  },
  "gray-400": {
    bg: "bg-gray-400",
    text: "text-gray-400",
    hoverBg: "bg-gray-400/10",
    border: "border-gray-400/50",
    shadow: "shadow-[0_0_30px_rgba(156,163,175,0.3)]"
  },
  "gray-300": {
    bg: "bg-gray-300",
    text: "text-gray-300",
    hoverBg: "bg-gray-300/10",
    border: "border-gray-300/50",
    shadow: "shadow-[0_0_30px_rgba(209,213,219,0.3)]"
  }
};

export function SkillNode({ skill }: { skill: Skill }) {
  const { hoveredSkill, setHoveredSkill, selectedProject, searchQuery } = useSkills();
  const prefersReducedMotion = useReducedMotion();
  const nodeRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [tooltipOffsetX, setTooltipOffsetX] = useState(0);

  const category = CATEGORIES.find(c => c.id === skill.categoryId);
  const colorKey = category?.color as keyof typeof colorMap || "gray-400";
  const styles = colorMap[colorKey];

  const isHovered = hoveredSkill === skill.id;

  useLayoutEffect(() => {
    if (!isHovered) return;

    const updatePosition = () => {
      const nodeEl = nodeRef.current;
      const tipEl = tooltipRef.current;
      if (!nodeEl || !tipEl) return;

      const nodeRect = nodeEl.getBoundingClientRect();
      const tipWidth = tipEl.offsetWidth;
      const margin = 12;
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth;

      let desiredLeft = nodeRect.left;
      if (desiredLeft + tipWidth > viewportWidth - margin) {
        desiredLeft = viewportWidth - margin - tipWidth;
      }
      if (desiredLeft < margin) {
        desiredLeft = margin;
      }

      setTooltipOffsetX(Math.round(desiredLeft - nodeRect.left));
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, [isHovered]);
  const isRelatedToHovered = hoveredSkill ? skill.relatedSkills.includes(hoveredSkill) || skill.id === hoveredSkill : false;
  const isRelatedToProject = selectedProject ? skill.projects.includes(selectedProject) : false;
  const matchesSearch = searchQuery ? skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || skill.description.toLowerCase().includes(searchQuery.toLowerCase()) : true;

  let opacity = 1;
  let scale = 1;
  let isDimmed = false;

  if (searchQuery && !matchesSearch) isDimmed = true;
  else if (selectedProject && !isRelatedToProject) isDimmed = true;
  else if (hoveredSkill && !isRelatedToHovered) isDimmed = true;

  if (isDimmed) {
    opacity = 0.3;
    scale = 0.95;
  }
  if (isHovered) {
    scale = prefersReducedMotion ? 1 : 1.05;
    opacity = 1;
  }

  const tooltipId = `skill-tooltip-${skill.id}`;

  return (
    <m.button
      ref={nodeRef}
      id={`skill-${skill.id}`}
      type="button"
      aria-describedby={isHovered ? tooltipId : undefined}
      layout={!prefersReducedMotion}
      animate={{ opacity, scale, zIndex: isHovered ? 50 : 1 }}
      transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 25 }}
      onMouseEnter={() => setHoveredSkill(skill.id)}
      onMouseLeave={() => setHoveredSkill(null)}
      onFocus={() => setHoveredSkill(skill.id)}
      onBlur={() => setHoveredSkill(null)}
      className={cn(
        "relative flex flex-col items-start p-3 md:p-4 rounded-2xl cursor-pointer transition-colors text-left min-w-[120px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space",
        isHovered ? `${styles.hoverBg} border-2 ${styles.border} ${styles.shadow} backdrop-blur-xl z-[60]` : `bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-md z-10`
      )}
    >
      <div className="flex items-center gap-3 w-full">
         <div aria-hidden="true" className={cn(`w-2 h-2 rounded-full ${styles.bg}`, isHovered && "motion-safe:animate-pulse")} />
         <span className={cn("font-bold text-sm md:text-base whitespace-nowrap", isHovered ? "text-white" : "text-gray-300")}>{skill.name}</span>
      </div>

      <AnimatePresence>
        {isHovered && (
          <m.div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            style={{ left: tooltipOffsetX }}
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
            transition={prefersReducedMotion ? { duration: 0 } : undefined}
            className="absolute top-[calc(100%+8px)] p-4 rounded-xl bg-[#0a0a0a]/95 border border-white/20 shadow-2xl backdrop-blur-2xl overflow-hidden w-max min-w-[200px] max-w-[min(280px,calc(100vw-2rem))] z-[70] pointer-events-none"
          >
            <p className="text-xs text-gray-400 mb-4 whitespace-normal">{skill.description}</p>
            
            <div className="grid grid-cols-1 gap-2 mb-4">
               <div className="flex items-center justify-center gap-1.5 text-xs text-gray-300 bg-black/40 p-2 rounded-lg text-center">
                 <span className={styles.text}>●</span> {skill.level}
               </div>
            </div>

            {(skill.projects.length > 0 || skill.patents.length > 0 || skill.research.length > 0) && (
              <div className="space-y-2 pt-2 border-t border-white/10">
                {skill.projects.length > 0 && (
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <FolderGit2 size={12} className="text-electric-blue" /> {skill.projects.length} Project(s)
                  </div>
                )}
                {skill.patents.length > 0 && (
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <ShieldCheck size={12} className="text-success-emerald" /> {skill.patents.length} Patent(s)
                  </div>
                )}
                {skill.research.length > 0 && (
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <BookOpen size={12} className="text-royal-purple" /> {skill.research.length} Paper(s)
                  </div>
                )}
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </m.button>
  );
}
