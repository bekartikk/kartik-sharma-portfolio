"use client";
import { m, useReducedMotion } from "framer-motion";
import { useRef, ReactNode } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Accordion } from "@/components/ui/Accordion";
import { Github } from "@/components/ui/BrandIcons";
import { ExternalLink, ArrowRight, Zap, Database, GitBranch, Briefcase } from "lucide-react";
import { useRecruiterMode } from "@/providers/RecruiterProvider";

export interface CaseStudyConfig {
  id: string;
  title: string;
  titleHighlight?: string;
  type: string;
  year: string;
  description: string;
  techStack: string[];
  links: {
    demo?: string;
    github?: string;
    caseStudy?: string;
  };
  metrics?: ReactNode; 
  heroMockup: ReactNode; 
  projectImpact?: {
    users?: string;
    features?: string;
    technologies?: string;
    challengesSolved?: string;
    performance?: string;
    futureScale?: string;
  };
  problemSolution?: {
    problem: string;
    solution: string;
  };
  architectureDiagram?: ReactNode; 
  deepDive?: { title: string; content: ReactNode }[]; 
  timeline?: ReactNode; 
  gallery?: ReactNode[]; 
  video?: ReactNode;
}

export function CaseStudyLayout({ config }: { config: CaseStudyConfig }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { isRecruiterMode } = useRecruiterMode();
  
  return (
    <div className="w-full relative py-12" ref={containerRef}>
      <GlassPanel className="w-full overflow-hidden border-white/10 bg-[#0a0a0a]/60 group/case-study">
        
        {/* 1. Hero Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 p-8 lg:p-12 items-center border-b border-white/5 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 via-transparent to-royal-purple/5 opacity-0 group-hover/case-study:opacity-100 transition-opacity duration-1000" />
          
          <m.div
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <Badge variant="glow">{config.type}</Badge>
              <Badge variant="outline">{config.year}</Badge>
            </div>
            
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 tracking-tight">
              {config.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-royal-purple">{config.titleHighlight}</span>
            </h3>
            
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              {config.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-10">
              {config.techStack.map(tech => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              {config.links.demo && /^https?:\/\//.test(config.links.demo) ? (
                <MagneticButton
                  magneticStrength={0.15}
                  href={config.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo for ${config.title}`}
                >
                  Live Demo <ExternalLink size={18} className="ml-2" aria-hidden="true" />
                </MagneticButton>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-gray-400 cursor-not-allowed"
                >
                  <ExternalLink size={16} className="mr-2" aria-hidden="true" />
                  Live Demo Unavailable
                </span>
              )}
              {config.links.github && /^https?:\/\//.test(config.links.github) ? (
                <MagneticButton
                  variant="outline"
                  magneticStrength={0.1}
                  href={config.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View source code for ${config.title} on GitHub`}
                >
                  <Github size={18} className="mr-2" aria-hidden="true" /> Source Code
                </MagneticButton>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-gray-400 cursor-not-allowed"
                >
                  <Github size={16} className="mr-2" aria-hidden="true" />
                  Source Code Link Pending
                </span>
              )}
            </div>
          </m.div>

          <div className="relative w-full flex items-center justify-center z-10 min-h-[300px]">
             {config.heroMockup}
          </div>
        </div>

        {/* 2. Metrics Strip */}
        {config.metrics && (
          <div className="p-8 lg:px-12 bg-white/[0.02] border-b border-white/5">
            {config.metrics}
          </div>
        )}

        {/* Recruiter Impact Section */}
        {config.projectImpact && isRecruiterMode && (
          <m.div 
             initial={prefersReducedMotion ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
             animate={{ opacity: 1, height: "auto" }}
             transition={prefersReducedMotion ? { duration: 0 } : undefined}
             className="p-8 lg:p-12 border-b border-electric-blue/30 bg-electric-blue/5 overflow-hidden"
          >
             <h4 className="text-xl font-bold text-electric-blue mb-6 flex items-center gap-2">
               <Briefcase size={20} /> Recruiter Highlights (Business Impact)
             </h4>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(config.projectImpact).map(([key, val]) => (
                  <div key={key} className="bg-deep-space/50 p-4 rounded-xl border border-white/10">
                    <span className="text-xs uppercase tracking-widest text-gray-400 mb-1 block">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <p className="text-sm text-gray-200">{val}</p>
                  </div>
                ))}
             </div>
          </m.div>
        )}

        {/* 3. Storytelling & Deep Dive Grid */}
        {(config.problemSolution || config.deepDive) && (
          <div className="p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start border-b border-white/5">
            
            {config.problemSolution && (
              <m.div
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="lg:sticky lg:top-32"
              >
                <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Zap className="text-warning-amber" /> Challenge & Innovation
                </h4>
                <div className="space-y-6 text-gray-300 leading-relaxed">
                  <p><strong>The Problem:</strong> {config.problemSolution.problem}</p>
                  <p><strong>The Solution:</strong> {config.problemSolution.solution}</p>
                </div>
              </m.div>
            )}

            {config.deepDive && (
              <m.div
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={prefersReducedMotion ? { duration: 0 } : { delay: 0.2 }}
              >
                <h4 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Database className="text-electric-blue" /> Technical Deep Dive
                </h4>
                <Accordion items={config.deepDive} />
              </m.div>
            )}
          </div>
        )}

        {/* 4. Architecture Diagram */}
        {config.architectureDiagram && (
          <div className="p-8 lg:p-12 border-b border-white/5 bg-black/20">
             <h4 className="text-2xl font-bold text-white mb-8 text-center flex items-center justify-center gap-3">
               <GitBranch className="text-royal-purple" /> System Architecture
             </h4>
             {config.architectureDiagram}
          </div>
        )}

        {/* 5. Development Timeline */}
        {config.timeline && (
          <div className="p-8 lg:p-12 border-b border-white/5">
             <h4 className="text-xl font-bold text-white mb-6 text-center">Development Roadmap</h4>
             {config.timeline}
          </div>
        )}

        {/* 6. Footer CTA */}
        {config.links.caseStudy && (
          <div className="p-8 lg:p-12 text-center border-t border-white/5 bg-gradient-to-t from-electric-blue/5 to-transparent relative overflow-hidden">
            <h4 className="text-xl md:text-2xl font-bold text-white mb-6 relative z-10">Dive deeper into the engineering process</h4>
            <MagneticButton
              variant="outline"
              className="group relative z-10"
              href={config.links.caseStudy}
              target={/^https?:\/\//.test(config.links.caseStudy) ? "_blank" : undefined}
              rel={/^https?:\/\//.test(config.links.caseStudy) ? "noopener noreferrer" : undefined}
            >
              Read the Full Case Study
              <ArrowRight size={18} aria-hidden="true" className="ml-2 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>
          </div>
        )}

      </GlassPanel>
    </div>
  );
}
