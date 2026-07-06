"use client";
import { m, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { Lightbulb, ChevronDown, Fingerprint } from "lucide-react";
import { cn } from "@/utils/cn";

export interface PatentData {
  id: string;
  title: string;
  status: "Published" | "Patent Filed";
  number: string;
  year: string;
  problem: string;
  innovation: string;
  technology: string[];
  futureApplications: string;
}

export function PatentCard({ patent }: { patent: PatentData }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const statusColor = {
    "Published": "text-success-emerald border-success-emerald/30 bg-success-emerald/10",
    "Patent Filed": "text-electric-blue border-electric-blue/30 bg-electric-blue/10",
  }[patent.status as string] || "text-gray-400 border-gray-400/30 bg-gray-400/10";

  return (
    <GlassPanel className="p-6 transition-all duration-300 hover:border-white/20 group overflow-hidden">
      <div 
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
             <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
               <Fingerprint className="text-electric-blue w-5 h-5" />
             </div>
             <span className={cn("px-2 py-1 text-xs font-bold rounded-full border tracking-wide uppercase", statusColor)}>
               {patent.status}
             </span>
             <span className="text-xs text-gray-500 font-mono">{patent.number}</span>
             <span className="text-xs text-gray-500">•</span>
             <span className="text-xs text-gray-400">{patent.year}</span>
          </div>
          <h4 className="text-xl md:text-2xl font-bold text-white group-hover:text-electric-blue transition-colors">
            {patent.title}
          </h4>
        </div>
        <div className="flex-shrink-0 p-2 bg-white/5 rounded-full border border-white/10 group-hover:bg-white/10 transition-colors hidden md:block">
          <m.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}>
            <ChevronDown className="text-gray-400" />
          </m.div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="overflow-hidden"
          >
            <div className="pt-6 mt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <div className="space-y-6">
                <div>
                  <h5 className="text-sm uppercase tracking-widest text-gray-500 mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-warning-amber" /> The Problem
                  </h5>
                  <p className="text-gray-300 text-sm leading-relaxed">{patent.problem}</p>
                </div>
                <div>
                  <h5 className="text-sm uppercase tracking-widest text-gray-500 mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-success-emerald" /> The Innovation
                  </h5>
                  <p className="text-gray-300 text-sm leading-relaxed">{patent.innovation}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h5 className="text-sm uppercase tracking-widest text-gray-500 mb-3">Core Technologies</h5>
                  <div className="flex flex-wrap gap-2">
                    {patent.technology.map(tech => (
                      <Badge key={tech} variant="outline" className="text-xs py-0.5">{tech}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h5 className="text-sm uppercase tracking-widest text-gray-500 mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-electric-blue" /> Future Applications
                  </h5>
                  <p className="text-gray-300 text-sm leading-relaxed">{patent.futureApplications}</p>
                </div>
              </div>

            </div>
          </m.div>
        )}
      </AnimatePresence>
    </GlassPanel>
  );
}
