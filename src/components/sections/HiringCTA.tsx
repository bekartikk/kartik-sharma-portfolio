"use client";
import { m, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Github, Linkedin } from "@/components/ui/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Mail, ArrowRight, Briefcase, FileText,  } from "lucide-react";
import { useRecruiterMode } from "@/providers/RecruiterProvider";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CONTACT_DATA } from "@/data/contact";

export function HiringCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion = useReducedMotion();
  const { isRecruiterMode } = useRecruiterMode();

  return (
    <SectionWrapper id="contact" className="py-12 md:py-24" >
      <m.div ref={ref}
        initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        animate={isInView || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.8 }}
        className="w-full max-w-5xl mx-auto px-4"
      >
        <GlassPanel className={`p-8 md:p-12 text-center relative overflow-hidden transition-all duration-700 ${isRecruiterMode ? 'border-electric-blue/40 shadow-[0_0_50px_rgba(0,195,255,0.1)]' : ''}`}>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-electric-blue/5 pointer-events-none" />
          
          <div className="inline-flex items-center justify-center p-4 rounded-full bg-electric-blue/10 mb-6 border border-electric-blue/20" aria-hidden="true">
             <Briefcase className="w-8 h-8 text-electric-blue" />
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
            Let&apos;s build something exceptional.
          </h2>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Currently open for new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
            <MagneticButton variant="primary" size="lg" className="group min-w-[200px]" href={`mailto:${CONTACT_DATA.email}`}>
              <Mail className="mr-2" size={18} aria-hidden="true" /> Email Me
              <ArrowRight size={18} aria-hidden="true" className="ml-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </MagneticButton>
            
            <MagneticButton variant="outline" size="lg" className="min-w-[200px]" href={CONTACT_DATA.resumeDownload} target="_blank" rel="noopener noreferrer">
              <FileText className="mr-2" size={18} aria-hidden="true" /> View Resume
            </MagneticButton>
            
            <div className="w-full sm:w-auto flex justify-center gap-4 mt-4 sm:mt-0">
               <a
                 href={CONTACT_DATA.github}
                 target="_blank"
                 rel="noopener noreferrer"
                 aria-label="Visit Kartik Sharma on GitHub"
                 className="p-3 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space"
               >
                 <Github size={20} aria-hidden="true" />
               </a>
               <a
                 href={CONTACT_DATA.linkedin}
                 target="_blank"
                 rel="noopener noreferrer"
                 aria-label="Visit Kartik Sharma on LinkedIn"
                 className="p-3 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:text-[#0a66c2] hover:bg-white/10 transition-colors inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space"
               >
                 <Linkedin size={20} aria-hidden="true" />
               </a>
            </div>
          </div>
        </GlassPanel>
      </m.div>
    </SectionWrapper>
  );
}
