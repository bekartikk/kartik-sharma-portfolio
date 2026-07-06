import { KnowledgeEntity } from "./types";
import { ABOUT_DATA } from "@/data/about";
import { PROJECTS } from "@/data/projects";
import { PATENTS, RESEARCH } from "@/data/patents";
import { CONTACT_DATA } from "@/data/contact";
import { KNOWLEDGE_CONFIG } from "@/data/knowledge";
import { CERTIFICATIONS_DATA } from "@/data/education";

// Dynamically generate the knowledge base from the single source of truth data files.
export const PORTFOLIO_KNOWLEDGE: KnowledgeEntity[] = [
  {
    id: "about_me",
    title: "About Kartik",
    entityType: "Career",
    keywords: ["who are you", "about", "kartik", "background", "bio", "yourself", "career"],
    stages: {
      "Overview": ABOUT_DATA.recruiterSummary.profile.join(" | "),
      "Introduction": ABOUT_DATA.whoIAm.intro,
      "Core Beliefs": ABOUT_DATA.beliefs.join(" ")
    },
    related: ["Skills", "Projects", "Contact Information"]
  },
  ...PROJECTS.map(p => ({
    id: p.id,
    title: p.title,
    entityType: "Project" as const,
    keywords: [p.title.toLowerCase(), p.slug.toLowerCase(), ...p.techStack.map(t => t.toLowerCase())],
    stages: {
      "Overview": p.summary,
      "Problem Being Solved": p.problem,
      "Architecture": p.architecture,
      "Implementation": p.implementation?.join(" ") || p.solution,
      "Technologies": p.techStack.join(", "),
      "Engineering Challenges": p.technicalChallenges?.join(" ") || "Overcame various technical hurdles to deliver a robust solution.",
      "Lessons Learned": p.lessonsLearned?.join(" ") || "Gained valuable experience in scaling and optimizing the stack.",
      "Future Improvements": p.futureRoadmap?.join(" ") || "Continuous optimization and feature expansion."
    },
    related: [...(p.relatedSkills || []), ...(p.relatedPatents || []), ...(p.relatedResearch || [])]
  })),
  ...PATENTS.map(p => ({
    id: p.id,
    title: p.title,
    entityType: "Patent" as const,
    keywords: ["patent", "innovation", p.title.toLowerCase()],
    stages: {
      "Overview": `The patent "${p.title}" was filed in ${p.year}.`,
      "Problem Being Solved": p.problem,
      "Innovation": p.innovation,
      "Technology": p.technology.join(", "),
      "Current Status": `Status: ${p.status}. Patent Number: ${p.number}`
    },
    related: ["Research Paper", "Innovation Hub", "Certifications", "Projects"]
  })),
  ...RESEARCH.map(r => ({
    id: r.id,
    title: r.title,
    entityType: "Research" as const,
    keywords: ["research", "publication", "paper", r.title.toLowerCase()],
    stages: {
      "Overview": r.abstract,
      "Contribution": r.contribution,
      "Current Status": `Status: ${r.status}`
    },
    related: ["Innovation Hub", "Projects", "Certifications"]
  })),
  ...CERTIFICATIONS_DATA.map(c => ({
    id: c.id,
    title: c.title,
    entityType: "Certification" as const,
    keywords: ["certification", "certificate", "course", c.title.toLowerCase(), c.organization.toLowerCase()],
    stages: {
      "Overview": c.category,
      "Details": `Issued by ${c.organization} in ${c.completionDate}. Status: ${c.status}.`
    },
    related: []
  })),
  {
    id: "contact_info",
    title: "Contact Information",
    entityType: "Contact",
    keywords: ["contact", "email", "hire", "resume", "github", "linkedin"],
    stages: {
      "Overview": "Available for collaboration and hiring.",
      "Details": `Email: ${CONTACT_DATA.email}. GitHub: ${CONTACT_DATA.github}. LinkedIn: ${CONTACT_DATA.linkedin}.`
    },
    related: ["About Kartik"]
  },
  {
    id: "skills_overview",
    title: "Technical Skills",
    entityType: "Skill",
    keywords: ["tech", "technologies", "skills", "stack", "tools", "programming", "languages", "learning"],
    stages: {
      "Overview": "Expertise across Frontend, Backend, AI & ML, Cloud, and Databases.",
      "Highlights": ABOUT_DATA.whoIAm.highlights.join(", "),
      "Current Learning": ABOUT_DATA.currentLearning.topics.join(", ")
    },
    related: ["Projects", "About Kartik"]
  },
  ...KNOWLEDGE_CONFIG.faqs.map((faq, idx) => ({
    id: `faq_${idx}`,
    title: faq.question,
    entityType: "General" as const,
    keywords: faq.question.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" "),
    stages: {
      "Overview": faq.answer
    },
    related: []
  }))
];
