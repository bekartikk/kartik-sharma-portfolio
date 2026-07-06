"use client";
import { m, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Briefcase, GraduationCap, Monitor, Rocket } from "lucide-react";
import { JOURNEY_TIMELINE } from "@/data/timeline";

const getIconForCategory = (category: string) => {
  switch (category) {
    case "education": return <GraduationCap size={20} />;
    case "project": return <Monitor size={20} />;
    case "work": return <Briefcase size={20} />;
    default: return <Rocket size={20} />;
  }
};

export function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <SectionWrapper id="journey" className="flex justify-center items-center">
      <div className="w-full max-w-5xl px-4 sm:px-6" ref={containerRef}>
        <SectionHeading className="text-center">The Journey So Far</SectionHeading>
        
        <div className="relative mt-16 md:mt-24">
          {/* Progress Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 rounded-full -translate-x-1/2 overflow-hidden">
            <m.div 
              className="absolute top-0 w-full bg-gradient-to-b from-electric-blue via-royal-purple to-success-emerald"
              style={{ height: prefersReducedMotion ? "100%" : lineHeight }}
            />
          </div>

          <div className="space-y-12 md:space-y-24">
            {JOURNEY_TIMELINE.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={item.id} className="relative flex items-center md:justify-between flex-col md:flex-row w-full group">
                  {/* Dot on the timeline */}
                  <m.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                    className="absolute left-8 md:left-1/2 w-8 h-8 rounded-full bg-deep-space border-4 border-electric-blue -translate-x-1/2 flex items-center justify-center z-20 group-hover:shadow-[0_0_20px_rgba(0,195,255,0.6)] group-hover:scale-125 transition-all duration-300"
                  >
                    <div className="w-2 h-2 rounded-full bg-electric-blue group-hover:bg-white transition-colors" />
                  </m.div>

                  {/* Spacer for alternating layout */}
                  <div className={`hidden md:block w-5/12 ${isEven ? 'order-1' : 'order-3'}`} />

                  {/* Content Card */}
                  <m.div 
                    initial={{ opacity: 0, y: 50, x: prefersReducedMotion ? 0 : (isEven ? 50 : -50) }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className={`w-full md:w-5/12 pl-20 md:pl-0 z-10 ${isEven ? 'order-3 md:text-left' : 'order-1 md:text-right'}`}
                  >
                    <GlassPanel className="p-6 relative overflow-hidden group-hover:border-electric-blue/40 transition-colors duration-500 cursor-default">
                      {/* Hover Gradient Background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/0 to-royal-purple/0 group-hover:from-electric-blue/10 group-hover:to-royal-purple/10 transition-colors duration-500 -z-10" />
                      
                      <div className={`flex items-center gap-4 mb-3 ${!isEven && 'md:flex-row-reverse'}`}>
                        <div className="p-2 rounded-full bg-white/5 border border-white/10 text-electric-blue group-hover:bg-electric-blue/20 group-hover:text-white transition-colors">
                          {getIconForCategory(item.category)}
                        </div>
                        <span className="text-sm font-mono text-royal-purple font-semibold tracking-wider">
                          {item.date}
                        </span>
                      </div>
                      
                      <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                      
                      {/* Height animation for description on hover - hidden on desktop by default, always visible on mobile */}
                      <div className="text-gray-400 text-sm leading-relaxed md:h-0 md:opacity-0 md:-translate-y-2 group-hover:h-auto group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out overflow-hidden md:group-hover:mt-3 md:block flex h-auto opacity-100 translate-y-0 mt-3">
                        {item.description}
                      </div>
                    </GlassPanel>
                  </m.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
