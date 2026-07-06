"use client";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyLayout, CaseStudyConfig } from "@/components/layout/CaseStudyLayout";
import { PROJECTS } from "@/data/projects";
import { ArchitectureFlow } from "@/components/ui/ArchitectureFlow";
import { DeviceMockup } from "@/components/ui/DeviceMockups";


export function FeaturedProjects() {
  return (
    <SectionWrapper id="projects" className="flex justify-center w-full overflow-hidden">
      <div className="w-full max-w-7xl px-4 sm:px-6">
        <SectionHeading className="mb-8 md:mb-16 text-center">Featured Work</SectionHeading>
        
        <div className="flex flex-col gap-12 md:gap-24 w-full">
          {PROJECTS.filter(p => p.featured).sort((a,b) => a.priority - b.priority).map(project => {
            
            // Map the data to the expected layout config
            const config: CaseStudyConfig = {
              id: project.id,
              title: project.title,
              titleHighlight: project.subtitle,
              type: project.category,
              year: project.year,
              description: project.summary,
              techStack: project.techStack,
              links: {
                demo: project.liveDemo,
                github: project.github
              },
              projectImpact: project.impact,
              problemSolution: {
                problem: project.problem,
                solution: project.solution
              },
              heroMockup: project.visualization === "desktop-ai" 
                  ? <DeviceMockup type="monitor" /> 
                  : project.visualization === "cnn"
                  ? <DeviceMockup type="mobile" />
                  : <DeviceMockup type="monitor" />,
              architectureDiagram: <ArchitectureFlow nodes={[{id: "node1", label: "Frontend"}, {id: "node2", label: "Backend"}, {id: "node3", label: "Database"}]} />, // We will genericize this if needed
              deepDive: [
                { title: "Technical Architecture", content: <p className="text-gray-300">{project.architecture}</p> },
                ...(project.implementation ? [{ title: "Implementation Details", content: (
                  <ul className="list-disc pl-5 space-y-2 text-gray-300">
                    {project.implementation.map((l, i) => <li key={i}>{l}</li>)}
                  </ul>
                ) }] : []),
                { title: "Challenges Solved", content: (
                  <ul className="list-disc pl-5 space-y-2 text-gray-300">
                    {project.technicalChallenges.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                )},
                { title: "Lessons Learned", content: (
                  <ul className="list-disc pl-5 space-y-2 text-gray-300">
                    {project.lessonsLearned.map((l, i) => <li key={i}>{l}</li>)}
                  </ul>
                )},
                { title: "Future Roadmap", content: (
                  <ul className="list-disc pl-5 space-y-2 text-gray-300">
                    {project.futureRoadmap.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                )}
              ],
              metrics: project.metrics && project.metrics.length > 0 ? (
                <div className="flex flex-wrap items-center justify-between gap-6">
                  {project.metrics.map((m, i) => (
                    <div key={i} className="text-center">
                      <div className="text-2xl font-bold text-white">{m.value}</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">{m.label}</div>
                    </div>
                  ))}
                </div>
              ) : undefined
            };

            return <CaseStudyLayout key={project.id} config={config} />;
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
