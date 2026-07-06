export type CategoryId = "programming" | "frontend" | "backend" | "ai" | "cloud" | "tools" | "networking" | "cybersecurity" | "software-engineering" | "research" | "professional";

export interface SkillCategory {
  id: CategoryId;
  label: string;
  color: string;
}

export interface Skill {
  id: string;
  categoryId: CategoryId;
  name: string;
  description: string;
  level: "Practical Experience" | "Working Knowledge" | "Basic Practical Exposure" | "Learning Through Projects" | "Currently Learning";
  relatedSkills: string[];
  projects: string[];
  patents: string[];
  research: string[];
}

export interface LearningTopic {
  id: string;
  name: string;
  focus: string;
}

export const CATEGORIES: SkillCategory[] = [
  { id: "programming", label: "Programming", color: "electric-blue" },
  { id: "frontend", label: "Frontend Development", color: "success-emerald" },
  { id: "backend", label: "Backend & APIs", color: "royal-purple" },
  { id: "ai", label: "Artificial Intelligence", color: "warning-amber" },
  { id: "cloud", label: "Databases & Cloud", color: "electric-blue" },
  { id: "tools", label: "Development Tools", color: "gray-300" },
  { id: "networking", label: "Networking & Systems", color: "success-emerald" },
  { id: "cybersecurity", label: "Cybersecurity", color: "warning-amber" },
  { id: "software-engineering", label: "Software Engineering", color: "royal-purple" },
  { id: "research", label: "Research & Innovation", color: "electric-blue" },
  { id: "professional", label: "Professional Skills", color: "gray-400" },
];

export const SKILLS: Skill[] = [
  // Programming
  { id: "python", categoryId: "programming", name: "Python", description: "Primary language for AI, backend scripting, and automation.", level: "Practical Experience", relatedSkills: ["prompt-engineering", "ai-integration", "openai-api", "gemini-api"], projects: ["ai-desktop-assistant"], patents: [], research: [] },
  { id: "javascript", categoryId: "programming", name: "JavaScript", description: "Interactive frontend logic.", level: "Basic Practical Exposure", relatedSkills: ["react"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "html5", categoryId: "programming", name: "HTML5", description: "Semantic web structure.", level: "Working Knowledge", relatedSkills: ["css3", "react"], projects: [], patents: [], research: [] },
  { id: "css3", categoryId: "programming", name: "CSS3", description: "Web styling and layouts.", level: "Working Knowledge", relatedSkills: ["html5", "tailwind"], projects: [], patents: [], research: [] },

  // Frontend Development
  { id: "react", categoryId: "frontend", name: "React", description: "Building interactive user interfaces.", level: "Practical Experience", relatedSkills: ["javascript", "vite", "tailwind", "responsive-ui", "component-architecture"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "vite", categoryId: "frontend", name: "Vite", description: "Next-generation frontend tooling.", level: "Working Knowledge", relatedSkills: ["react"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "tailwind", categoryId: "frontend", name: "Tailwind CSS", description: "Utility-first CSS framework.", level: "Practical Experience", relatedSkills: ["react", "responsive-ui"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "responsive-ui", categoryId: "frontend", name: "Responsive Web Design", description: "Designing interfaces for all device sizes.", level: "Practical Experience", relatedSkills: ["tailwind", "css3"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "component-architecture", categoryId: "frontend", name: "Component-Based Architecture", description: "Modular and reusable UI development.", level: "Practical Experience", relatedSkills: ["react"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "framer-motion", categoryId: "frontend", name: "Framer Motion", description: "UI animations and transitions.", level: "Learning Through Projects", relatedSkills: ["react"], projects: [], patents: [], research: [] },

  // Backend & APIs
  { id: "nodejs", categoryId: "backend", name: "Node.js", description: "JavaScript runtime for backend services.", level: "Basic Practical Exposure", relatedSkills: ["express", "rest-apis"], projects: [], patents: [], research: [] },
  { id: "express", categoryId: "backend", name: "Express.js", description: "Web framework for Node.js.", level: "Basic Practical Exposure", relatedSkills: ["nodejs", "rest-apis"], projects: [], patents: [], research: [] },
  { id: "rest-apis", categoryId: "backend", name: "REST APIs", description: "Building and consuming RESTful services.", level: "Working Knowledge", relatedSkills: ["api-integration", "json", "http"], projects: [], patents: [], research: [] },
  { id: "api-integration", categoryId: "backend", name: "API Integration", description: "Connecting frontend apps with external services.", level: "Practical Experience", relatedSkills: ["rest-apis"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "firebase-auth", categoryId: "backend", name: "Firebase Authentication", description: "Secure user authentication systems.", level: "Practical Experience", relatedSkills: ["firebase", "auth"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "firestore-api", categoryId: "backend", name: "Firestore API", description: "NoSQL cloud database integration.", level: "Practical Experience", relatedSkills: ["firebase"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "auth", categoryId: "backend", name: "Authentication & Authorization", description: "Securing applications and managing roles.", level: "Working Knowledge", relatedSkills: ["firebase-auth"], projects: ["life-guidance-pro"], patents: [], research: [] },

  // Artificial Intelligence
  { id: "prompt-engineering", categoryId: "ai", name: "Prompt Engineering", description: "Designing prompts for optimal LLM outputs.", level: "Practical Experience", relatedSkills: ["generative-ai", "openai-api"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "generative-ai", categoryId: "ai", name: "Generative AI", description: "Building applications powered by generative models.", level: "Practical Experience", relatedSkills: ["prompt-engineering", "ai-integration"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "ai-assisted-dev", categoryId: "ai", name: "AI-Assisted Development", description: "Leveraging AI to accelerate software development.", level: "Practical Experience", relatedSkills: [], projects: [], patents: [], research: [] },
  { id: "ai-integration", categoryId: "ai", name: "AI Integration", description: "Embedding AI capabilities into software.", level: "Practical Experience", relatedSkills: ["openai-api", "gemini-api"], projects: ["life-guidance-pro", "ai-desktop-assistant"], patents: [], research: [] },
  { id: "openai-api", categoryId: "ai", name: "OpenAI API", description: "Integrating OpenAI models into applications.", level: "Practical Experience", relatedSkills: ["ai-integration"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "gemini-api", categoryId: "ai", name: "Gemini API", description: "Integrating Google's Gemini models.", level: "Working Knowledge", relatedSkills: ["ai-integration"], projects: [], patents: [], research: [] },
  { id: "ai-workflow", categoryId: "ai", name: "AI Workflow Design", description: "Designing multi-step AI reasoning pipelines.", level: "Working Knowledge", relatedSkills: ["ai-integration"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "context-engineering", categoryId: "ai", name: "Context Engineering", description: "Managing state and memory for AI applications.", level: "Practical Experience", relatedSkills: ["prompt-engineering"], projects: ["life-guidance-pro"], patents: [], research: [] },

  // Databases & Cloud
  { id: "firebase", categoryId: "cloud", name: "Firebase", description: "Backend-as-a-service platform.", level: "Practical Experience", relatedSkills: ["firebase-auth", "firestore"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "firestore", categoryId: "cloud", name: "Firestore", description: "Scalable NoSQL database.", level: "Practical Experience", relatedSkills: ["firebase"], projects: ["life-guidance-pro"], patents: [], research: [] },
  { id: "supabase", categoryId: "cloud", name: "Supabase", description: "Open-source Firebase alternative.", level: "Basic Practical Exposure", relatedSkills: [], projects: [], patents: [], research: [] },
  { id: "azure", categoryId: "cloud", name: "Azure Cloud", description: "Enterprise cloud services.", level: "Currently Learning", relatedSkills: [], projects: [], patents: [], research: [] },

  // Development Tools
  { id: "git", categoryId: "tools", name: "Git", description: "Distributed version control.", level: "Practical Experience", relatedSkills: ["github"], projects: [], patents: [], research: [] },
  { id: "github", categoryId: "tools", name: "GitHub", description: "Code hosting and collaboration.", level: "Practical Experience", relatedSkills: ["git"], projects: [], patents: [], research: [] },
  { id: "vscode", categoryId: "tools", name: "VS Code", description: "Primary code editor.", level: "Practical Experience", relatedSkills: [], projects: [], patents: [], research: [] },
  { id: "vercel", categoryId: "tools", name: "Vercel", description: "Frontend deployment and hosting.", level: "Working Knowledge", relatedSkills: [], projects: [], patents: [], research: [] },
  { id: "firebase-console", categoryId: "tools", name: "Firebase Console", description: "Managing Firebase projects.", level: "Working Knowledge", relatedSkills: ["firebase"], projects: [], patents: [], research: [] },
  { id: "npm", categoryId: "tools", name: "npm", description: "Node package manager.", level: "Practical Experience", relatedSkills: [], projects: [], patents: [], research: [] },

  // Networking & Systems
  { id: "networking", categoryId: "networking", name: "Computer Networking", description: "Fundamentals of computer networks.", level: "Working Knowledge", relatedSkills: ["http", "rest-apis", "json", "websockets"], projects: [], patents: [], research: [] },
  { id: "client-server", categoryId: "networking", name: "Client-Server Architecture", description: "Understanding distributed application structures.", level: "Working Knowledge", relatedSkills: ["rest-apis"], projects: [], patents: [], research: [] },
  { id: "http", categoryId: "networking", name: "HTTP / HTTPS", description: "Web communication protocols.", level: "Working Knowledge", relatedSkills: ["networking"], projects: [], patents: [], research: [] },
  { id: "json", categoryId: "networking", name: "JSON", description: "Data interchange format.", level: "Practical Experience", relatedSkills: ["rest-apis"], projects: [], patents: [], research: [] },
  { id: "websockets", categoryId: "networking", name: "WebSockets", description: "Real-time, bidirectional communication.", level: "Basic Practical Exposure", relatedSkills: ["networking"], projects: [], patents: [], research: [] },
  { id: "windows-automation", categoryId: "networking", name: "Windows Automation", description: "Automating OS-level tasks.", level: "Practical Experience", relatedSkills: ["python"], projects: ["ai-desktop-assistant"], patents: [], research: [] },

  // Cybersecurity
  { id: "linux", categoryId: "cybersecurity", name: "Linux Basics", description: "Fundamental Linux commands and administration.", level: "Working Knowledge", relatedSkills: ["kali-linux"], projects: [], patents: [], research: [] },
  { id: "kali-linux", categoryId: "cybersecurity", name: "Kali Linux", description: "Penetration testing distribution.", level: "Basic Practical Exposure", relatedSkills: ["linux", "cyber-fundamentals"], projects: [], patents: [], research: [] },
  { id: "wireshark", categoryId: "cybersecurity", name: "Wireshark", description: "Network protocol analyzer.", level: "Basic Practical Exposure", relatedSkills: ["networking"], projects: [], patents: [], research: [] },
  { id: "cyber-fundamentals", categoryId: "cybersecurity", name: "Cybersecurity Fundamentals", description: "Core concepts of information security.", level: "Working Knowledge", relatedSkills: ["kali-linux"], projects: [], patents: [], research: [] },

  // Software Engineering
  { id: "software-architecture", categoryId: "software-engineering", name: "Software Architecture", description: "Designing robust software systems.", level: "Working Knowledge", relatedSkills: ["system-design"], projects: [], patents: [], research: [] },
  { id: "oop", categoryId: "software-engineering", name: "Object-Oriented Programming", description: "Paradigm based on objects and classes.", level: "Practical Experience", relatedSkills: ["clean-code"], projects: [], patents: [], research: [] },
  { id: "problem-solving", categoryId: "software-engineering", name: "Problem Solving", description: "Algorithmic thinking and issue resolution.", level: "Practical Experience", relatedSkills: ["debugging"], projects: [], patents: [], research: [] },
  { id: "debugging", categoryId: "software-engineering", name: "Debugging", description: "Identifying and resolving code defects.", level: "Practical Experience", relatedSkills: ["problem-solving"], projects: [], patents: [], research: [] },
  { id: "modular-design", categoryId: "software-engineering", name: "Modular Application Design", description: "Building systems with interchangeable parts.", level: "Practical Experience", relatedSkills: ["component-reusability"], projects: ["ai-desktop-assistant"], patents: [], research: [] },
  { id: "clean-code", categoryId: "software-engineering", name: "Clean Code Principles", description: "Writing readable and maintainable code.", level: "Practical Experience", relatedSkills: ["oop"], projects: [], patents: [], research: [] },
  { id: "system-design", categoryId: "software-engineering", name: "System Design Fundamentals", description: "Architecting scalable applications.", level: "Learning Through Projects", relatedSkills: ["software-architecture"], projects: [], patents: [], research: [] },
  { id: "component-reusability", categoryId: "software-engineering", name: "Component Reusability", description: "Designing UI elements for reuse.", level: "Practical Experience", relatedSkills: ["react"], projects: ["life-guidance-pro"], patents: [], research: [] },

  // Research & Innovation
  { id: "technical-research", categoryId: "research", name: "Technical Research", description: "Investigating new technologies and methods.", level: "Practical Experience", relatedSkills: ["research-doc"], projects: [], patents: ["pat-01", "pat-02", "pat-03"], research: ["res-01"] },
  { id: "patent-writing", categoryId: "research", name: "Patent Writing", description: "Drafting technical invention disclosures.", level: "Practical Experience", relatedSkills: ["technical-research"], projects: [], patents: ["pat-01", "pat-02", "pat-03"], research: [] },
  { id: "research-doc", categoryId: "research", name: "Research Documentation", description: "Documenting findings and experiments.", level: "Practical Experience", relatedSkills: ["tech-doc"], projects: [], patents: [], research: ["res-01"] },
  { id: "tech-doc", categoryId: "research", name: "Technical Documentation", description: "Writing clear system and code documentation.", level: "Practical Experience", relatedSkills: [], projects: ["life-guidance-pro", "ai-desktop-assistant"], patents: [], research: [] },

  // Professional Skills
  { id: "analytical-thinking", categoryId: "professional", name: "Analytical Thinking", description: "Evaluating complex problems logically.", level: "Practical Experience", relatedSkills: ["problem-solving"], projects: [], patents: [], research: [] },
  { id: "communication", categoryId: "professional", name: "Communication", description: "Effectively conveying technical concepts.", level: "Practical Experience", relatedSkills: [], projects: [], patents: [], research: [] },
  { id: "continuous-learning", categoryId: "professional", name: "Continuous Learning", description: "Adapting to new technologies rapidly.", level: "Practical Experience", relatedSkills: [], projects: [], patents: [], research: [] },
  { id: "collaboration", categoryId: "professional", name: "Collaboration", description: "Working effectively in teams.", level: "Working Knowledge", relatedSkills: [], projects: [], patents: [], research: [] },
  { id: "time-management", categoryId: "professional", name: "Time Management", description: "Prioritizing tasks and meeting deadlines.", level: "Practical Experience", relatedSkills: [], projects: [], patents: [], research: [] }
];

export const LEARNING_ROADMAP: LearningTopic[] = [
  { id: "adv-ai", name: "Advanced AI Applications", focus: "Building intelligent systems that solve real-world problems." },
  { id: "azure-cloud", name: "Azure Cloud", focus: "Mastering enterprise cloud infrastructure and deployment." },
  { id: "ai-agents", name: "AI Agents", focus: "Creating autonomous programs that can plan and execute complex tasks." },
  { id: "automation", name: "Automation Systems", focus: "Streamlining workflows through scripted and intelligent automation." },
  { id: "fullstack", name: "Modern Full-Stack Development", focus: "Building scalable, performant end-to-end web applications." },
  { id: "soft-arch", name: "Software Architecture", focus: "Designing robust, maintainable, and scalable software systems." }
];
