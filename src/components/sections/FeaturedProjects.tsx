"use client";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyLayout, CaseStudyConfig } from "@/components/layout/CaseStudyLayout";
import { PROJECTS, ProjectData } from "@/data/projects";
import { ArchitectureFlow } from "@/components/ui/ArchitectureFlow";
import { DeviceMockup } from "@/components/ui/DeviceMockups";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Layers } from "lucide-react";

function ConceptualProjectPreview({ project }: { project: ProjectData }) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-deep-space via-[#0B1120] to-black p-4 sm:p-5 text-left">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-electric-blue">
          <Layers size={12} aria-hidden="true" />
          Conceptual Preview
        </span>
        <Badge variant="outline" className="text-[10px] px-2 py-0.5 text-gray-300 border-white/15">
          {project.status}
        </Badge>
      </div>

      <div className="my-auto space-y-2.5 py-3">
        <p className="text-xs font-mono text-gray-400">{project.category}{project.timeline ? ` • ${project.timeline}` : ""}</p>
        <p className="font-display text-sm sm:text-base font-bold text-white leading-snug">
          {project.title}
        </p>
        <ul className="space-y-1.5">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature.title} className="flex items-start gap-2 text-[11px] sm:text-xs text-gray-300 leading-snug">
              <CheckCircle2 size={12} aria-hidden="true" className="text-success-emerald shrink-0 mt-0.5" />
              <span>{feature.title}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="border-t border-white/10 pt-2 text-[10px] font-mono text-gray-400">
        Summary view — product screenshot pending
      </p>
    </div>
  );
}

export function FeaturedProjects() {
  return (
    <SectionWrapper id="projects" className="flex justify-center w-full overflow-hidden">
      <div className="w-full max-w-7xl px-4 sm:px-6">
        <SectionHeading className="mb-8 md:mb-16 text-center">Featured Work</SectionHeading>
        
        <div className="flex flex-col gap-12 md:gap-24 w-full">
          {PROJECTS.filter(p => p.featured).sort((a,b) => a.priority - b.priority).map(project => {
            const mockupType = project.visualization === "cnn" ? "mobile" : "monitor";
            const architectureNodes = project.architectureNodes && project.architectureNodes.length > 0
              ? project.architectureNodes
              : [{ id: `${project.id}-arch`, label: project.category, color: "blue" as const }];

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
              heroMockup: (
                <DeviceMockup type={mockupType}>
                  <ConceptualProjectPreview project={project} />
                </DeviceMockup>
              ),
              architectureDiagram: (
                <div role="img" aria-label={`Documented architecture flow for ${project.title}: ${architectureNodes.map(n => n.label).join(" to ")}`}>
                  <ArchitectureFlow nodes={architectureNodes} />
                  <p className="mt-2 text-center text-xs text-gray-400">
                    High-level flow based on documented project architecture.
                  </p>
                </div>
              ),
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
                ...(project.futureRoadmap.length > 0 ? [{ title: "Future Roadmap", content: (
                  <ul className="list-disc pl-5 space-y-2 text-gray-300">
                    {project.futureRoadmap.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                )}] : [])
              ],
              metrics: project.metrics && project.metrics.length > 0 ? (
                <div className="flex flex-wrap items-center justify-between gap-6">
                  {project.metrics.map((m, i) => (
                    <div key={i} className="text-center">
                      <div className="text-2xl font-bold text-white">{m.value}</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">{m.label}</div>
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
