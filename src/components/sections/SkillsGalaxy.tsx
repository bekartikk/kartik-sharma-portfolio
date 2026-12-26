"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import { useReducedMotion } from "framer-motion";
import { SKILLS, CATEGORIES } from "@/data/skills";
import { SkillNode } from "./SkillNode";
import { useSkills } from "@/providers/SkillsProvider";

interface Line {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export function SkillsGalaxy() {
  const { activeFilters, hoveredSkill, selectedProject } = useSkills();
  const prefersReducedMotion = useReducedMotion();
  const [lines, setLines] = useState<Line[]>([]);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const resizeTimeout = useRef<NodeJS.Timeout | null>(null);

  const filteredCategories = activeFilters.length > 0 
    ? CATEGORIES.filter(c => activeFilters.includes(c.id))
    : CATEGORIES;

  const getElementCenter = (id: string, containerRect: DOMRect) => {
    const el = document.getElementById(`skill-${id}`);
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      x: rect.left - containerRect.left + rect.width / 2,
      y: rect.top - containerRect.top + rect.height / 2,
    };
  };

  const drawConnections = useCallback(() => {
    if (!containerRef.current || window.innerWidth < 768) {
      setLines([]);
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const newLines: Line[] = [];

    if (hoveredSkill) {
      const sourceSkill = SKILLS.find(s => s.id === hoveredSkill);
      const sourceCenter = getElementCenter(hoveredSkill, containerRect);
      
      if (sourceSkill && sourceCenter) {
        sourceSkill.relatedSkills.forEach(targetId => {
          const targetCenter = getElementCenter(targetId, containerRect);
          if (targetCenter) {
            newLines.push({
              id: `${hoveredSkill}-${targetId}`,
              x1: sourceCenter.x,
              y1: sourceCenter.y,
              x2: targetCenter.x,
              y2: targetCenter.y
            });
          }
        });
      }
    } else if (selectedProject) {
      const projectSkills = SKILLS.filter(s => s.projects.includes(selectedProject));
      for (let i = 0; i < projectSkills.length - 1; i++) {
        const sourceCenter = getElementCenter(projectSkills[i].id, containerRect);
        const targetCenter = getElementCenter(projectSkills[i+1].id, containerRect);
        if (sourceCenter && targetCenter) {
           newLines.push({
             id: `proj-${projectSkills[i].id}-${projectSkills[i+1].id}`,
             x1: sourceCenter.x,
             y1: sourceCenter.y,
             x2: targetCenter.x,
             y2: targetCenter.y
           });
        }
      }
    }

    setLines(newLines);
  }, [hoveredSkill, selectedProject]);

  useEffect(() => {
    const t = setTimeout(drawConnections, 100);
    return () => clearTimeout(t);
  }, [drawConnections, activeFilters, hoveredSkill, selectedProject]);

  useEffect(() => {
    const handleResize = () => {
      setIsResizing(true);
      setLines([]); 
      if (resizeTimeout.current) clearTimeout(resizeTimeout.current);
      resizeTimeout.current = setTimeout(() => {
        setIsResizing(false);
        drawConnections();
      }, 300);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      if (resizeTimeout.current) clearTimeout(resizeTimeout.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [drawConnections]);

  const getColorHex = (colorName: string) => {
    switch (colorName) {
      case "electric-blue": return "#00C3FF";
      case "success-emerald": return "#10B981";
      case "royal-purple": return "#7B61FF";
      case "warning-amber": return "#F59E0B";
      default: return "#9CA3AF";
    }
  };

  return (
    <div className="relative w-full min-h-[500px]" ref={containerRef}>
      
      {/* SVG Connection Layer */}
      {!isResizing && lines.length > 0 && (
        <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block">
          {lines.map((line) => (
            <path
              key={line.id}
              d={`M ${line.x1} ${line.y1} Q ${(line.x1 + line.x2) / 2} ${(line.y1 + line.y2) / 2 - 50} ${line.x2} ${line.y2}`}
              fill="none"
              stroke="rgba(0,195,255,0.4)"
              strokeWidth="2"
              className={prefersReducedMotion ? undefined : "motion-safe:animate-[draw_0.5s_ease-out_forwards]"}
              style={prefersReducedMotion ? undefined : { strokeDasharray: 1000, strokeDashoffset: 1000 }}
            />
          ))}
          <style jsx>{`
            @keyframes draw {
              to { stroke-dashoffset: 0; }
            }
          `}</style>
        </svg>
      )}

      {/* Grid of Categories */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredCategories.map(category => {
          const categorySkills = SKILLS.filter(s => s.categoryId === category.id);
          if (categorySkills.length === 0) return null;

          return (
            <div key={category.id} className="flex flex-col p-6 rounded-2xl bg-black/20 border border-white/5 transition-all">
              <h3 className="text-xl font-bold text-white mb-6 tracking-wide flex items-center gap-3">
                 <span className="w-3 h-3 rounded-full shadow-lg" style={{ backgroundColor: getColorHex(category.color) }} />
                 {category.label}
              </h3>
              <div className="flex flex-wrap gap-3">
                {categorySkills.map(skill => (
                  <SkillNode key={skill.id} skill={skill} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
