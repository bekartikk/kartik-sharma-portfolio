"use client";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SkillsProvider, useSkills } from "@/providers/SkillsProvider";
import { SkillsGalaxy } from "./SkillsGalaxy";
import { CurrentLearningRoadmap } from "./CurrentLearningRoadmap";
import { m } from "framer-motion";
import { CATEGORIES } from "@/data/skills";
import { Search, BrainCircuit, X, Database } from "lucide-react";

function SkillsControls() {
  const { searchQuery, setSearchQuery, activeFilters, toggleFilter } = useSkills();

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 items-center justify-between mb-12 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md relative z-20">
      
      <div className="relative w-full lg:w-96">
        <label htmlFor="skills-search" className="sr-only">
          Search skills, projects, or research
        </label>
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none" aria-hidden="true">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          id="skills-search"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search skills, projects, research..."
          className="block w-full pl-11 pr-10 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent transition-all"
        />
        {searchQuery && (
          <button 
            type="button"
            aria-label="Clear search"
            onClick={() => setSearchQuery("")}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded-r-xl"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      <div role="group" aria-label="Filter skills by category" className="flex flex-wrap gap-2 w-full lg:w-auto justify-start lg:justify-end">
        {CATEGORIES.map(cat => {
          const isActive = activeFilters.includes(cat.id);
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => toggleFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase transition-all duration-300 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space ${
                isActive 
                  ? "bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.4)] scale-105" 
                  : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white hover:border-white/30"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SkillsIntelligenceHub() {
  return (
    <SkillsProvider>
      <SectionWrapper id="skills" className="py-24 md:py-32 relative overflow-hidden">
        
        {/* Background Atmosphere */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-blue rounded-full blur-[250px]" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-royal-purple rounded-full blur-[200px]" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="w-full md:w-2/3">
              <m.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 mb-6"
              >
                 <BrainCircuit className="w-8 h-8 text-electric-blue" />
              </m.div>
              <m.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6"
              >
                Skills <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-success-emerald">Intelligence</span>
              </m.h2>
              <m.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-xl text-gray-400 max-w-2xl"
              >
                An interactive map of my technical expertise, showing how different domains connect to power real-world products.
              </m.p>
            </div>
            
            {/* Interactive Graph Summary */}
            <m.div 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="w-full md:w-1/3 p-6 bg-black/40 rounded-2xl border border-white/10 text-left relative overflow-hidden group"
            >
               <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-royal-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <h3 className="text-sm font-bold text-white mb-3 uppercase tracking-widest flex items-center gap-2">
                 <Database size={16} aria-hidden="true" className="text-royal-purple" /> Local Filtering
               </h3>
               <p className="text-xs text-gray-400 leading-relaxed relative z-10">
                 Search by skill name or description, filter by domain pills, and focus or hover any skill node to inspect details and connected skills within this section.
               </p>
            </m.div>
          </div>

          <SkillsControls />
          
          <SkillsGalaxy />

          <CurrentLearningRoadmap />
          
        </div>
      </SectionWrapper>
    </SkillsProvider>
  );
}
