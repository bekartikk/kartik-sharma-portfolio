"use client";
import { m } from "framer-motion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Terminal, Code, Cpu, BrainCircuit, Globe } from "lucide-react";
import { ABOUT_DATA } from "@/data/about";

export function AboutMe() {
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <SectionWrapper id="about" className="flex flex-col justify-center items-center py-16">
      <div className="w-full max-w-7xl px-4 sm:px-6">
        <SectionHeading className="text-center md:text-left mb-12">The Architecture of My Mind</SectionHeading>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Narrative Sections */}
          <m.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12 text-gray-300 text-lg font-light leading-relaxed"
          >
            {/* SECTION 1: Who I Am */}
            <m.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-display font-bold text-white border-b border-white/10 pb-2 flex items-center gap-2">
                <Terminal className="text-electric-blue w-5 h-5" /> Who I Am
              </h3>
              <p>{ABOUT_DATA.whoIAm.intro}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {ABOUT_DATA.whoIAm.highlights.map((highlight, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-xs font-medium text-gray-300 hover:bg-electric-blue/10 hover:text-white transition-colors cursor-default">
                    {highlight}
                  </span>
                ))}
              </div>
            </m.div>

            {/* SECTION 2: What I Believe */}
            <m.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-display font-bold text-white border-b border-white/10 pb-2 flex items-center gap-2">
                <Code className="text-royal-purple w-5 h-5" /> What I Believe
              </h3>
              <ul className="space-y-3">
                {ABOUT_DATA.beliefs.map((belief, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-royal-purple mt-1 flex-shrink-0">✦</span>
                    <span className="leading-snug">{belief}</span>
                  </li>
                ))}
              </ul>
            </m.div>

            {/* SECTION 3: What Drives Me */}
            <m.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-display font-bold text-white border-b border-white/10 pb-2 flex items-center gap-2">
                <Globe className="text-success-emerald w-5 h-5" /> What Drives Me
              </h3>
              <ul className="space-y-3">
                {ABOUT_DATA.motivation.map((motive, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-success-emerald mt-1 flex-shrink-0">✦</span>
                    <span className="leading-snug">{motive}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          </m.div>

          {/* Right Column: Engineering Philosophy & Learning */}
          <m.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {/* Engineering Philosophy Panel */}
            <m.div variants={itemVariants}>
              <GlassPanel className="p-8 relative overflow-hidden group border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.02)] hover:border-white/20 transition-all duration-500">
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-72 h-72 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none group-hover:bg-electric-blue/20 transition-colors duration-1000" />
                
                <h3 className="text-2xl font-display font-bold text-white mb-4 flex items-center gap-3">
                  <Cpu className="text-electric-blue" />
                  Engineering Philosophy
                </h3>
                
                <p className="text-gray-300 text-base mb-6 leading-relaxed">
                  {ABOUT_DATA.philosophy.intro}
                </p>
                
                <div className="space-y-4 relative z-10">
                  {ABOUT_DATA.philosophy.principles.map((principle, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-white font-semibold text-sm">{principle.title}</span>
                      <span className="text-gray-400 text-sm">{principle.description}</span>
                    </div>
                  ))}
                </div>
              </GlassPanel>
            </m.div>

            {/* Currently Learning */}
            <m.div variants={itemVariants}>
              <GlassPanel className="p-8 relative overflow-hidden group border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.02)] hover:border-royal-purple/30 transition-all duration-500">
                <div className="absolute top-0 left-0 -mt-20 -ml-20 w-72 h-72 bg-royal-purple/10 rounded-full blur-3xl pointer-events-none group-hover:bg-royal-purple/20 transition-colors duration-1000" />
                
                <h3 className="text-2xl font-display font-bold text-white mb-3 flex items-center gap-3">
                  <BrainCircuit className="text-royal-purple" />
                  Current Learning
                </h3>
                
                <p className="text-gray-400 text-sm mb-6">
                  {ABOUT_DATA.currentLearning.intro}
                </p>
                
                <div className="flex flex-wrap gap-2 relative z-10">
                  {ABOUT_DATA.currentLearning.topics.map((topic, idx) => (
                    <m.div
                      key={topic}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + idx * 0.1, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-gray-200 hover:border-royal-purple/50 hover:bg-royal-purple/10 transition-colors cursor-default"
                    >
                      {topic}
                    </m.div>
                  ))}
                </div>
              </GlassPanel>
            </m.div>
          </m.div>

        </div>
      </div>
    </SectionWrapper>
  );
}
