export interface PatentData {
  id: string;
  title: string;
  status: "Published" | "Patent Filed";
  number: string;
  year: string;
  problem: string;
  innovation: string;
  technology: string[];
  futureApplications: string;
}

export const PATENTS: PatentData[] = [
  {
    id: "pat-01",
    title: "Mind Track",
    status: "Published",
    number: "Awaiting Verification",
    year: "2026",
    problem: "Need for continuous, real-time monitoring and analysis of user mood and mental states without relying on intrusive, manual self-reporting.",
    innovation: "A robust AI-driven behavioral tracking engine that securely analyzes passive user activity and contextual patterns to generate actionable mental well-being insights.",
    technology: ["Behavioral Analytics", "Machine Learning", "Pattern Recognition", "Data Privacy"],
    futureApplications: "Personalized digital health platforms and adaptive clinical support tools."
  },
  {
    id: "pat-02",
    title: "Traffic Management System",
    status: "Patent Filed",
    number: "Awaiting Verification",
    year: "2026",
    problem: "Inefficient routing and severe congestion caused by static, time-based traffic light scheduling that fails to adapt to real-time traffic volumes.",
    innovation: "An adaptive, real-time traffic flow orchestration model utilizing distributed sensor networks and edge computing to dynamically adjust signaling based on current vehicle density.",
    technology: ["Edge AI", "Computer Vision", "IoT Networks", "Optimization Algorithms"],
    futureApplications: "Smart city infrastructure and autonomous vehicle coordination."
  },
  {
    id: "pat-03",
    title: "Routine Management Application",
    status: "Patent Filed",
    number: "Awaiting Verification",
    year: "2026",
    problem: "Generic productivity tools do not account for an individual's changing emotional state, lifestyle constraints, or fluctuating motivation levels.",
    innovation: "A closed-loop life guidance workflow combining dynamic skill discovery with adaptive schedule generation, continuously refined via feedback and progress monitoring.",
    technology: ["Adaptive Algorithms", "Contextual Profiling", "State Management", "Feedback Loops"],
    futureApplications: "Integrated personal development ecosystems and automated coaching software."
  }
];

export interface ResearchData {
  id: string;
  title: string;
  status: string;
  year: string;
  area: string;
  abstract: string;
  contribution: string;
  technologies: string[];
  futureWork: string;
  link?: string;
}

export const RESEARCH: ResearchData[] = [
  {
    id: "res-01",
    title: "Recurrent Neural Networks in Genomics Enhancing Disease Identification and Mutation Analysis",
    status: "Research Published",
    year: "2025",
    area: "Bioinformatics / Deep Learning",
    abstract: "This research investigates the application of Recurrent Neural Networks (RNNs) in parsing genomic sequences. By modeling complex temporal dependencies within DNA, the architecture improves the identification of disease markers and genetic mutations over traditional sequencing analysis methods.",
    contribution: "Demonstrated the efficacy of RNNs in isolating subtle mutation patterns within large-scale genomic datasets, offering a scalable computational approach to disease identification.",
    technologies: ["Recurrent Neural Networks", "Genomic Sequencing", "Deep Learning", "Bioinformatics"],
    futureWork: "Integrating attention mechanisms to highlight the most statistically significant sequence anomalies."
  }
];
