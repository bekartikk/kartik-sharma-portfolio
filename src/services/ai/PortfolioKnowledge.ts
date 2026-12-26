import { KnowledgeEntity } from "./types";
import { ABOUT_DATA } from "@/data/about";
import { PROJECTS } from "@/data/projects";
import { PATENTS, RESEARCH } from "@/data/patents";
import { CONTACT_DATA } from "@/data/contact";
import { KNOWLEDGE_CONFIG } from "@/data/knowledge";
import { CERTIFICATIONS_DATA } from "@/data/education";

const FAQ_STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "did", "do", "does",
  "for", "from", "have", "how", "i", "in", "is", "it", "me", "my", "of", "on",
  "or", "should", "tell", "that", "the", "this", "to", "use", "we", "what",
  "which", "while", "who", "why", "with", "you", "your", "yourself", "about",
  "explain", "show", "see", "first", "ai"
]);

function extractFaqKeywords(question: string): string[] {
  return Array.from(
    new Set(
      question
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, "")
        .split(/\s+/)
        .filter((word) => word.length >= 3 && !FAQ_STOP_WORDS.has(word))
    )
  );
}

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
      "Overview": p.status === "Published"
        ? `The patent application "${p.title}" is listed as Published (${p.year}). It is not a granted patent; the official publication number is pending verification.`
        : `The patent application "${p.title}" is listed as Filed (${p.year}). It is not a granted patent; official filing number is pending verification.`,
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
    id: "resume_doc",
    title: "Resume",
    entityType: "Contact",
    keywords: ["resume", "cv", "download resume"],
    stages: {
      "Overview": `You can view or download Kartik Sharma's resume here: ${CONTACT_DATA.resumeDownload}`,
    },
    related: ["Contact Information", "About Kartik", "Projects"]
  },
  {
    id: "contact_info",
    title: "Contact Information",
    entityType: "Contact",
    keywords: ["contact", "email", "hire", "github", "linkedin", "reach", "connect"],
    stages: {
      "Overview": `You can reach Kartik Sharma via Email (${CONTACT_DATA.email}), GitHub (${CONTACT_DATA.github}), or LinkedIn (${CONTACT_DATA.linkedin}). ${CONTACT_DATA.availability}.`,
      "Details": `Email: ${CONTACT_DATA.email}\n\nGitHub: ${CONTACT_DATA.github}\n\nLinkedIn: ${CONTACT_DATA.linkedin}\n\nResume: ${CONTACT_DATA.resumeDownload}`
    },
    related: ["About Kartik", "Resume"]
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
    keywords: extractFaqKeywords(faq.question),
    stages: {
      "Overview": faq.answer
    },
    related: []
  }))
];
