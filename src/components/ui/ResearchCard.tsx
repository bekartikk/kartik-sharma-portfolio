"use client";
import { useState, useId } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { ExternalLink, Beaker } from "lucide-react";

export interface ResearchData {
  id: string;
  title: string;
  status: string;
  year: string;
  area: string;
  abstract: string;
  contribution: string;
  technologies: string[];
  futureWork: string;
  link?: string;
}

export function ResearchCard({ research }: { research: ResearchData }) {
  const [isAbstractExpanded, setIsAbstractExpanded] = useState(false);
  const abstractId = useId();
  const isLongAbstract = research.abstract.length > 180;

  return (
    <GlassPanel className="p-6 md:p-8 flex flex-col h-full hover:border-royal-purple/50 transition-colors group">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
        <div className="flex items-center gap-3">
          <span className="px-2 py-1 text-xs font-bold rounded-full border tracking-wide uppercase text-success-emerald border-success-emerald/30 bg-success-emerald/10">
            {research.status}
          </span>
          <span className="text-xs text-gray-400">{research.year}</span>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="glow" className="bg-royal-purple/20 text-royal-purple border-royal-purple/30">
            <Beaker className="w-3 h-3 mr-1 inline" aria-hidden="true" /> {research.area}
          </Badge>
          {research.link && research.link.trim() !== "" && !research.link.includes("PLACEHOLDER") && (
            <a
              href={research.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open publication: ${research.title}`}
              className="text-gray-400 hover:text-white transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
            >
              <ExternalLink className="w-5 h-5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      
      <h4 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-royal-purple transition-colors">
        {research.title}
      </h4>
      
      <div className="flex-1 space-y-6">
        <div>
          <h5 className="text-xs uppercase tracking-widest text-gray-400 mb-2">Abstract</h5>
          <p
            id={abstractId}
            className={`text-gray-300 text-sm leading-relaxed ${isLongAbstract && !isAbstractExpanded ? "line-clamp-3" : ""}`}
          >
            {research.abstract}
          </p>
          {isLongAbstract && (
            <button
              type="button"
              aria-expanded={isAbstractExpanded}
              aria-controls={abstractId}
              onClick={() => setIsAbstractExpanded(!isAbstractExpanded)}
              className="mt-2 text-xs font-medium text-electric-blue hover:text-white transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space"
            >
              {isAbstractExpanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>
        
        <div>
          <h5 className="text-xs uppercase tracking-widest text-gray-400 mb-2">Core Contribution</h5>
          <p className="text-gray-300 text-sm leading-relaxed">
            {research.contribution}
          </p>
        </div>
        
        <div>
          <h5 className="text-xs uppercase tracking-widest text-gray-400 mb-3">Methodology / Tech</h5>
          <div className="flex flex-wrap gap-2">
            {research.technologies.map(tech => (
              <Badge key={tech} variant="outline" className="text-xs py-0.5">{tech}</Badge>
            ))}
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}
