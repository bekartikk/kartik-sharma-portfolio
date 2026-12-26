"use client";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { PatentCard } from "@/components/ui/PatentCard";
import { ResearchCard } from "@/components/ui/ResearchCard";
import { InnovationTimeline } from "@/components/ui/InnovationTimeline";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { m } from "framer-motion";
import { Lightbulb, Network } from "lucide-react";
import { PATENTS, RESEARCH } from "@/data/patents";

export function InnovationHub() {
  const publishedPatents = PATENTS.filter((p) => p.status === "Published").length;
  const filedPatents = PATENTS.filter((p) => p.status === "Patent Filed").length;
  const publishedResearch = RESEARCH.length;
  const totalInnovations = publishedPatents + filedPatents + publishedResearch;

  return (
    <SectionWrapper id="innovation" className="py-24 md:py-32 relative overflow-hidden">
      
      {/* Immersive Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-royal-purple rounded-full blur-[200px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-electric-blue rounded-full blur-[200px]" />
        
        {/* Knowledge graph placeholder pattern */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-20 text-center">
          <m.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="inline-flex items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 mb-6"
          >
             <Lightbulb className="w-8 h-8 text-electric-blue" />
          </m.div>
          <m.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6"
          >
            Innovation <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-royal-purple">Hub</span>
          </m.h2>
          <m.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            A dedicated space for patents, research, and exploring the bleeding edge of AI technology. Evidence of problem-solving beyond just writing code.
          </m.p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-24">
          <AnimatedCounter value={publishedPatents} label={publishedPatents === 1 ? "Published Patent Application" : "Published Patent Applications"} />
          <AnimatedCounter value={filedPatents} label={filedPatents === 1 ? "Patent Application Filed" : "Patent Applications Filed"} />
          <AnimatedCounter value={publishedResearch} label={publishedResearch === 1 ? "Published Research Paper" : "Published Research Papers"} />
          <AnimatedCounter value={totalInnovations} label="Total Innovations" />
        </div>

        {/* Innovation Timeline */}
        <div className="mb-24">
          <h3 className="text-2xl font-display font-bold text-center mb-12 flex items-center justify-center gap-3">
             <Network className="text-royal-purple" />
             The Innovation Lifecycle
          </h3>
          <InnovationTimeline />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
          
          {/* Patents */}
          <div>
            <h3 className="text-3xl font-display font-bold text-white mb-8 border-b border-white/10 pb-4">
              Patents & Inventions
            </h3>
            <div className="flex flex-col gap-6">
              {PATENTS.map((pat, i) => (
                <m.div 
                  key={pat.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1 }}
                >
                  <PatentCard patent={pat} />
                </m.div>
              ))}
            </div>
          </div>

          {/* Research */}
          <div>
            <h3 className="text-3xl font-display font-bold text-white mb-8 border-b border-white/10 pb-4">
              Applied Research
            </h3>
            <div className="grid grid-cols-1 gap-6">
              {RESEARCH.map((res, i) => (
                <m.div 
                  key={res.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1 }}
                  className="h-full"
                >
                  <ResearchCard research={res} />
                </m.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
