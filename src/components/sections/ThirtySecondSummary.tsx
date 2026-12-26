"use client";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Download, Mail, ExternalLink, CheckCircle2 } from "lucide-react";
import { useRecruiterMode } from "@/providers/RecruiterProvider";
import { Badge } from "@/components/ui/Badge";
import { CONTACT_DATA } from "@/data/contact";
import { PROJECTS } from "@/data/projects";
import { PATENTS, RESEARCH } from "@/data/patents";
import { CERTIFICATIONS_DATA } from "@/data/education";

export function ThirtySecondSummary() {
  const { isRecruiterMode } = useRecruiterMode();
  const prefersReducedMotion = useReducedMotion();
  const featuredProjectCount = PROJECTS.filter((p) => p.featured).length;
  const publishedPatentCount = PATENTS.filter((p) => p.status === "Published").length;
  const patentApplicationCount = PATENTS.filter((p) => p.status === "Patent Filed").length;
  const researchCount = RESEARCH.length;
  const certificationCount = CERTIFICATIONS_DATA.length;

  return (
    <AnimatePresence>
      {isRecruiterMode && (
        <m.div
          initial={prefersReducedMotion ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : undefined}
          className="w-full max-w-7xl mx-auto px-4 sm:px-6 mt-12 z-20 relative overflow-hidden"
        >
          <GlassPanel className="p-8 md:p-12 border-electric-blue/30 shadow-[0_0_40px_rgba(0,195,255,0.15)] bg-deep-space/80 my-8">
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Badge variant="glow" className="motion-safe:animate-pulse">Recruiter View Enabled</Badge>
              <Badge variant="outline" className="text-gray-400 border-white/10 bg-white/5">Estimated Reading Time: 30 Seconds</Badge>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-8">30-Second Summary</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-10">
              
              {/* Column 1: Identity & Education */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Kartik Sharma</h3>
                  <p className="text-electric-blue font-medium mt-1">AI-Focused Software Engineer</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">Education</h4>
                  <p className="text-gray-200">Bachelor of Engineering (CSE)</p>
                  <p className="text-sm text-gray-400">Chandigarh University • 2026</p>
                </div>
              </div>

              {/* Column 2: Key Metrics */}
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Track Record</h4>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} aria-hidden="true" className="text-success-emerald flex-shrink-0" />
                    <span className="font-medium">{featuredProjectCount} Featured Projects</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} aria-hidden="true" className="text-success-emerald flex-shrink-0" />
                    <span className="font-medium">{publishedPatentCount} Published Patent Application{publishedPatentCount === 1 ? "" : "s"}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} aria-hidden="true" className="text-success-emerald flex-shrink-0" />
                    <span className="font-medium">{patentApplicationCount} Patent Application{patentApplicationCount === 1 ? "" : "s"}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} aria-hidden="true" className="text-success-emerald flex-shrink-0" />
                    <span className="font-medium">{researchCount} Published Research Paper{researchCount === 1 ? "" : "s"}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 size={16} aria-hidden="true" className="text-success-emerald flex-shrink-0" />
                    <span className="font-medium">{certificationCount} Professional Certifications</span>
                  </li>
                </ul>
              </div>

              {/* Column 3: Core Expertise */}
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Core Expertise</h4>
                <div className="flex flex-col gap-2">
                  <Badge className="bg-white/5 border border-white/10 text-gray-300 w-fit">AI Engineering</Badge>
                  <Badge className="bg-white/5 border border-white/10 text-gray-300 w-fit">Full-Stack Development</Badge>
                  <Badge className="bg-white/5 border border-white/10 text-gray-300 w-fit">Automation</Badge>
                  <Badge className="bg-white/5 border border-white/10 text-gray-300 w-fit">Research & Innovation</Badge>
                </div>
              </div>

            </div>

            {/* Hiring-Ready Links Stacked Below */}
            <div className="border-t border-white/10 pt-8">
              <h3 className="text-lg font-bold text-white mb-6 text-center">Hiring-Ready Links</h3>
              <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
                <MagneticButton className="justify-center sm:w-auto min-w-[200px]" variant="primary" href={CONTACT_DATA.resumeDownload} target="_blank" rel="noopener noreferrer">
                  <Download size={18} className="mr-3" /> Download Resume
                </MagneticButton>
                <MagneticButton className="justify-center sm:w-auto min-w-[200px]" variant="outline" href={`mailto:${CONTACT_DATA.email}`}>
                  <Mail size={18} className="mr-3" /> Email Me
                </MagneticButton>
                <MagneticButton className="justify-center sm:w-auto min-w-[200px] border-none bg-white/5 hover:bg-white/10" variant="outline" href={CONTACT_DATA.github} target="_blank" rel="noopener noreferrer">
                  <Github size={18} className="mr-3 text-gray-400" /> GitHub <ExternalLink size={14} className="ml-2 text-gray-400" />
                </MagneticButton>
                <MagneticButton className="justify-center sm:w-auto min-w-[200px] border-none bg-[#0a66c2]/20 hover:bg-[#0a66c2]/30" variant="outline" href={CONTACT_DATA.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={18} className="mr-3 text-[#0a66c2]" /> LinkedIn <ExternalLink size={14} className="ml-2 text-gray-400" />
                </MagneticButton>
              </div>
            </div>
            
          </GlassPanel>
        </m.div>
      )}
    </AnimatePresence>
  );
}
