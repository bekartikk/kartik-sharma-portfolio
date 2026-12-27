"use client";

import { useState, useMemo } from "react";
import { m } from "framer-motion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  Lightbulb, 
  TerminalSquare, 
  Trophy,
  ExternalLink,
  ChevronRight,
  Filter,
  FileText
} from "lucide-react";
import { 
  EDUCATION_DATA, 
  CERTIFICATIONS_DATA, 
  PUBLICATION_DATA, 
  PATENT_SUMMARY_DATA, 
  PROFESSIONAL_DEVELOPMENT_DATA, 
  ACHIEVEMENTS_DATA, 
  VERIFIED_DOCUMENTS_DATA 
} from "@/data/education";

export function AcademicProfessionalJourney() {
  const [certSort, setCertSort] = useState<"Year" | "Organization" | "Category">("Year");

  const sortedCertifications = useMemo(() => {
    return [...CERTIFICATIONS_DATA].sort((a, b) => {
      if (certSort === "Year") {
        const dateA = new Date(a.completionDate).getTime();
        const dateB = new Date(b.completionDate).getTime();
        return dateB - dateA;
      }
      if (certSort === "Organization") {
        return a.organization.localeCompare(b.organization);
      }
      if (certSort === "Category") {
        return a.category.localeCompare(b.category);
      }
      return 0;
    });
  }, [certSort]);

  return (
    <SectionWrapper id="academic-journey" className="py-16 md:py-24">
      <SectionHeading className="text-center mb-16">Academic & Professional Journey</SectionHeading>
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-16">
        
        {/* Row 1: Education & Patent Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Education */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <GlassPanel className="p-8 h-full border-electric-blue/20 hover:border-electric-blue/40 transition-colors flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <GraduationCap size={120} />
              </div>
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="p-3 rounded-full bg-electric-blue/10 text-electric-blue">
                  <GraduationCap size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">Education</h3>
              </div>
              
              <div className="relative z-10 flex-grow">
                <h4 className="text-xl font-bold text-gray-200">{EDUCATION_DATA.degree}</h4>
                <p className="text-electric-blue font-medium mt-1">{EDUCATION_DATA.university}</p>
                <div className="inline-block mt-2 mb-6 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400">
                  {EDUCATION_DATA.duration ?? `Class of ${EDUCATION_DATA.graduationYear}`}
                </div>
                
                <h5 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Relevant Coursework</h5>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION_DATA.coursework.map(course => (
                    <Badge key={course} variant="outline" className="bg-deep-space/50 border-white/10 text-gray-300">
                      {course}
                    </Badge>
                  ))}
                </div>
              </div>
            </GlassPanel>
          </m.div>

          {/* Patent Summary & Verified Documents */}
          <div className="flex flex-col gap-8 h-full">
            <m.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-grow"
            >
              <GlassPanel className="p-8 h-full border-royal-purple/20 hover:border-royal-purple/40 transition-colors">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-full bg-royal-purple/10 text-royal-purple">
                    <Lightbulb size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Innovation Summary</h3>
                </div>
                
                <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
                  <div className="text-center p-2 sm:p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">{PATENT_SUMMARY_DATA.publishedPatents}</div>
                    <div className="text-[10px] sm:text-xs text-gray-400">Published Patent<br/>Application</div>
                  </div>
                  <div className="text-center p-2 sm:p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">{PATENT_SUMMARY_DATA.patentApplications}</div>
                    <div className="text-[10px] sm:text-xs text-gray-400">Patent<br/>Apps</div>
                  </div>
                  <div className="text-center p-2 sm:p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-2xl sm:text-3xl font-display font-bold text-white mb-1">{PATENT_SUMMARY_DATA.publishedResearchPapers}</div>
                    <div className="text-[10px] sm:text-xs text-gray-400">Published<br/>Paper</div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-300 leading-relaxed">
                  {PATENT_SUMMARY_DATA.description}
                </p>
              </GlassPanel>
            </m.div>

            {/* Verified Documents */}
            <m.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <GlassPanel className="p-6 border-white/10">
                <h4 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider flex items-center gap-2">
                  <FileText size={16} /> Verified Documents
                </h4>
                <div className="flex flex-wrap gap-3">
                  {VERIFIED_DOCUMENTS_DATA.resumeUrl && (
                    <Button variant="outline" size="sm" href={VERIFIED_DOCUMENTS_DATA.resumeUrl} target="_blank" rel="noopener noreferrer">
                      View Resume
                    </Button>
                  )}
                  {VERIFIED_DOCUMENTS_DATA.publishedPatentUrl && (
                    <Button variant="outline" size="sm" href={VERIFIED_DOCUMENTS_DATA.publishedPatentUrl} target="_blank" rel="noopener noreferrer">
                      View Patent
                    </Button>
                  )}
                  {VERIFIED_DOCUMENTS_DATA.researchPaperUrl && (
                    <Button variant="outline" size="sm" href={VERIFIED_DOCUMENTS_DATA.researchPaperUrl} target="_blank" rel="noopener noreferrer">
                      View Paper
                    </Button>
                  )}
                </div>
              </GlassPanel>
            </m.div>
          </div>

        </div>

        {/* Row 2: Publications & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Publications */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <GlassPanel className="p-8 h-full border-success-emerald/20 hover:border-success-emerald/40 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-full bg-success-emerald/10 text-success-emerald">
                  <BookOpen size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">Research Publication</h3>
              </div>

              <div className="flex flex-col h-full justify-between">
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-gray-200 mb-2 leading-snug">
                    {PUBLICATION_DATA.title}
                  </h4>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Badge variant="glow" className="bg-success-emerald/20 text-success-emerald border-success-emerald/30">
                      {PUBLICATION_DATA.status}
                    </Badge>
                    <span className="text-xs text-gray-400 px-2 py-1 bg-white/5 rounded-md border border-white/10">
                      {PUBLICATION_DATA.publicationYear}
                    </span>
                    <span className="text-xs text-gray-400 px-2 py-1 bg-white/5 rounded-md border border-white/10">
                      {PUBLICATION_DATA.researchArea}
                    </span>
                  </div>
                  
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-6">
                    {PUBLICATION_DATA.summary}
                  </p>
                </div>
                
                {PUBLICATION_DATA.url && (
                  <div className="mt-auto">
                    <Button variant="outline" size="sm" href={PUBLICATION_DATA.url} target="_blank" rel="noopener noreferrer">
                      View Publication <ExternalLink size={14} className="ml-2" />
                    </Button>
                  </div>
                )}
              </div>
            </GlassPanel>
          </m.div>

          {/* Achievements */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassPanel className="p-8 h-full border-warning-amber/20 hover:border-warning-amber/40 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-full bg-warning-amber/10 text-warning-amber">
                  <Trophy size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">Achievements</h3>
              </div>
              
              <ul className="space-y-4">
                {ACHIEVEMENTS_DATA.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <ChevronRight size={18} className="text-warning-amber mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 font-medium">{achievement}</span>
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </m.div>
        </div>

        {/* Row 3: Certifications */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-full bg-electric-blue/10 text-electric-blue">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Professional Certifications</h3>
            </div>

            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-2">
              <Filter size={16} className="text-gray-400" />
              <span className="text-sm text-gray-400 font-medium">Sort by:</span>
              <div role="group" aria-label="Sort certifications by" className="flex gap-2">
                {(["Year", "Organization", "Category"] as const).map(opt => (
                  <button 
                    key={opt}
                    type="button"
                    aria-pressed={certSort === opt}
                    onClick={() => setCertSort(opt)}
                    className={`text-xs px-3 py-1 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue ${
                      certSort === opt 
                      ? "bg-electric-blue text-deep-space font-semibold"
                      : "bg-transparent text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {sortedCertifications.map((cert, idx) => (
              <m.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <GlassPanel className="p-6 h-full flex flex-col group hover:border-electric-blue/30 transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="outline" className="bg-white/5 border-white/10 text-gray-300 text-[10px]">
                      {cert.category}
                    </Badge>
                    <span className="text-xs font-mono text-gray-400">{cert.completionDate}</span>
                  </div>
                  
                  <h4 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-electric-blue transition-colors">
                    {cert.title}
                  </h4>
                  
                  <p className="text-sm text-gray-400 mb-6 flex-grow">{cert.organization}</p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                    <span className="text-xs font-medium text-success-emerald bg-success-emerald/10 px-2 py-1 rounded-md flex items-center gap-1.5">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-success-emerald motion-safe:animate-pulse" />
                      {cert.status}
                    </span>
                    
                    {cert.verificationUrl && (
                      <a 
                        href={cert.verificationUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-electric-blue hover:text-white transition-colors flex items-center gap-1"
                      >
                        View Certificate <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </GlassPanel>
              </m.div>
            ))}
          </div>
        </m.div>

        {/* Row 4: Professional Development */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <GlassPanel className="p-8 border-white/10">
            <div className="flex flex-col items-center text-center mb-10">
              <div className="p-3 rounded-full bg-white/10 text-white mb-4">
                <TerminalSquare size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Professional Development Roadmap</h3>
              <p className="text-gray-400 max-w-2xl">Continuous learning journey mapping core technical domains to active engineering practice.</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {PROFESSIONAL_DEVELOPMENT_DATA.topics.map((topic, idx) => (
                <m.div 
                  key={topic}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="px-4 py-3 bg-deep-space border border-white/10 rounded-xl text-sm font-medium text-gray-200 shadow-md hover:border-electric-blue/50 hover:shadow-[0_0_15px_rgba(0,195,255,0.2)] transition-all cursor-default"
                >
                  <span className="text-electric-blue mr-2 font-mono">{String(idx + 1).padStart(2, '0')}</span> {topic}
                </m.div>
              ))}
            </div>
          </GlassPanel>
        </m.div>

      </div>
    </SectionWrapper>
  );
}
