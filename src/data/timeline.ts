export interface TimelineMilestone {
  id: string;
  title: string;
  date: string;
  description: string;
  category: "work" | "education" | "project" | "achievement";
  icon?: string;
  relatedProjects?: string[];
  relatedSkills?: string[];
}

export const JOURNEY_TIMELINE: TimelineMilestone[] = [
  {
    id: "milestone-2026",
    title: "Building Real Products",
    date: "2026",
    description: "Developed Life Guidance Pro, AI Desktop Assistant, published a patent application and filed additional patent applications, and built a professional engineering portfolio.",
    category: "project",
  },
  {
    id: "milestone-2025",
    title: "Research & Innovation",
    date: "2025",
    description: "Published research, began innovation-focused development, and started building AI-powered software.",
    category: "achievement",
  },
  {
    id: "milestone-2024",
    title: "Expanded Technical Foundation",
    date: "2024",
    description: "Completed certifications, explored AI, networking, cloud computing, and IoT while strengthening practical development skills.",
    category: "education",
  },
  {
    id: "milestone-2022",
    title: "Started Computer Science Engineering",
    date: "2022",
    description: "Built a strong foundation in programming, problem solving, and software engineering.",
    category: "education",
  }
];
