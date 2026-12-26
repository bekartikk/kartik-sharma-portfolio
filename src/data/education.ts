export interface Education {
  degree: string;
  university: string;
  duration?: string;
  graduationYear: string;
  coursework: string[];
}

export interface Certification {
  id: string;
  title: string;
  organization: string;
  completionDate: string;
  status: string;
  verificationUrl?: string;
  category: "AI & Machine Learning" | "Software Engineering" | "Cloud & Infrastructure" | "Networking" | "Cybersecurity" | "Management";
}

export interface Publication {
  title: string;
  researchArea: string;
  publicationYear: string;
  status: string;
  summary: string;
  url?: string;
}

export interface PatentSummary {
  publishedPatents: number;
  patentApplications: number;
  publishedResearchPapers: number;
  description: string;
}

export interface ProfessionalDevelopment {
  topics: string[];
}

export interface VerifiedDocuments {
  resumeUrl: string;
  publishedPatentUrl?: string;
  researchPaperUrl?: string;
}

export const EDUCATION_DATA: Education = {
  degree: "Bachelor of Engineering (Computer Science Engineering)",
  university: "Chandigarh University",
  duration: "2022–2026",
  graduationYear: "2026",
  coursework: [
    "Artificial Intelligence",
    "Cloud Computing",
    "Computer Networks",
    "Internet of Things (IoT)",
    "Database Management Systems",
    "Operating Systems",
    "Object-Oriented Programming",
    "Software Engineering"
  ]
};

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: "cert-1",
    title: "Introduction to Generative AI with GPT",
    organization: "LinkedIn Learning",
    completionDate: "October 2024",
    status: "Completed",
    category: "AI & Machine Learning"
  },
  {
    id: "cert-2",
    title: "Foundations of Project Management",
    organization: "Google (Coursera)",
    completionDate: "March 2024",
    status: "Completed",
    category: "Management"
  },
  {
    id: "cert-3",
    title: "React Native",
    organization: "Meta (Coursera)",
    completionDate: "April 2025",
    status: "Completed",
    category: "Software Engineering"
  },
  {
    id: "cert-4",
    title: "Industrial IoT Markets and Security",
    organization: "University of Colorado Boulder (Coursera)",
    completionDate: "April 2025",
    status: "Completed",
    category: "Cybersecurity"
  },
  {
    id: "cert-5",
    title: "SQL: A Practical Introduction for Querying Databases",
    organization: "IBM (Coursera)",
    completionDate: "June 2025",
    status: "Completed",
    category: "Software Engineering"
  },
  {
    id: "cert-6",
    title: "Principles and Technologies of 5G Mobile Networks",
    organization: "LearnQuest (Coursera)",
    completionDate: "August 2025",
    status: "Completed",
    category: "Networking"
  },
  {
    id: "cert-7",
    title: "4G Network Fundamentals",
    organization: "Institut Mines-Télécom (Coursera)",
    completionDate: "November 2025",
    status: "Completed",
    category: "Networking"
  },
  {
    id: "cert-8",
    title: "Introduction to Artificial Intelligence (AI)",
    organization: "IBM (Coursera)",
    completionDate: "November 2025",
    status: "Completed",
    category: "AI & Machine Learning"
  },
  {
    id: "cert-9",
    title: "Security Principles",
    organization: "ISC2 (Coursera)",
    completionDate: "November 2025",
    status: "Completed",
    category: "Cybersecurity"
  }
];

export const PUBLICATION_DATA: Publication = {
  title: "Recurrent Neural Networks in Genomics Enhancing Disease Identification and Mutation Analysis",
  researchArea: "Bioinformatics & Artificial Intelligence",
  publicationYear: "2025",
  status: "Published",
  summary: "This research demonstrates the efficacy of Recurrent Neural Networks (RNNs) in isolating subtle mutation patterns within large-scale genomic datasets. It provides a novel approach to predictive genomics and mutation-driven disease analysis."
};

export const PATENT_SUMMARY_DATA: PatentSummary = {
  publishedPatents: 1,
  patentApplications: 2,
  publishedResearchPapers: 1,
  description: "My innovation efforts focus on leveraging Artificial Intelligence, software engineering, and rigorous research methodologies to solve complex real-world problems. By transitioning theoretical research into tangible solutions and patentable inventions, I aim to create scalable systems that positively impact people's daily lives and push the boundaries of modern technology."
};

export const PROFESSIONAL_DEVELOPMENT_DATA: ProfessionalDevelopment = {
  topics: [
    "Artificial Intelligence",
    "Software Engineering",
    "Full Stack Development",
    "Prompt Engineering",
    "Cloud Technologies",
    "Automation",
    "Modern Development Practices",
    "Azure Cloud",
    "AI Agents"
  ]
};

export const ACHIEVEMENTS_DATA: string[] = [
  "Published Patent Application",
  "Two Patent Applications",
  "Published Research Paper",
  "AI Product Development",
  "Full Stack Projects",
  "Continuous Learning"
];

export const VERIFIED_DOCUMENTS_DATA: VerifiedDocuments = {
  resumeUrl: "/resume.pdf"
};
