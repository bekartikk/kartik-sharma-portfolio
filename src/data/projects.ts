export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectImpact {
  users?: string;
  performance?: string;
  features?: string;
  technologies?: string;
  challengesSolved?: string;
  futureScale?: string;
}

export interface ProjectData {
  id: string;
  slug: string;
  featured: boolean;
  priority: number;
  title: string;
  subtitle: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string;
  technicalChallenges: string[];
  lessonsLearned: string[];
  futureRoadmap: string[];
  implementation?: string[];
  features: ProjectFeature[];
  metrics?: ProjectMetric[];
  timeline: string;
  gallery: string[];
  videos: string[];
  techStack: string[];
  visualization?: "desktop-ai" | "cnn" | "dashboard" | "none";
  github: string;
  liveDemo: string;
  status: "Completed" | "In Progress" | "Beta";
  year: string;
  category: string;
  relatedSkills: string[];
  relatedPatents: string[];
  relatedResearch: string[];
  impact?: ProjectImpact;
}

export const PROJECTS: ProjectData[] = [
  {
    id: "proj_life_guidance_pro",
    slug: "life-guidance-pro",
    featured: true,
    priority: 1,
    title: "Life Guidance Pro",
    subtitle: "AI-Powered Personal Growth Platform",
    summary: "A robust AI coaching platform that retains deep conversational context across extended sessions, generating adaptive daily plans using a hybrid database architecture.",
    problem: "General LLMs lose conversational context quickly and fail at providing long-term, personalized coaching that adapts to the user's emotional state and progress.",
    solution: "Developed a custom Node.js orchestration engine combining Firestore for real-time state management with Supabase for context-aware memory retrieval, allowing the AI to understand the user holistically.",
    architecture: "React/Vite Frontend, Firebase Authentication, Firestore, Node.js/Express Backend, Supabase (pgvector), and OpenAI/Gemini API integration.",
    technicalChallenges: [
      "Managing context window eviction: Aggressively clipping and sanitizing memory logs to prevent token limit exhaustion.",
      "Latency masking: Designing comprehensive loading skeletons in the UI to handle inevitable AI generation wait times.",
      "Offline resilience: Handling spotty connections securely via a custom safeFirestore wrapper."
    ],
    implementation: [
      "Built a strictly modular React frontend, separating data-fetching logic via custom hooks (useWorkspaceData) from presentation layers.",
      "Engineered an adaptive context builder on the Node.js backend that queries Supabase for semantic memories before interacting with the LLM.",
      "Integrated Firebase Authentication middleware on the Express server to ensure strict authorization for expensive AI tasks."
    ],
    lessonsLearned: [
      "A hybrid database strategy (Firestore + Supabase) is extremely effective for isolating transactional state from vector search.",
      "Structuring prompt engineering to explicitly handle edge cases (like urgent support requests) is critical for AI product safety."
    ],
    futureRoadmap: [
      "Enhanced personalization and smarter adaptive recommendations.",
      "Improved analytics to provide deeper insights into behavioral habits.",
      "Cross-device synchronization and mobile experience improvements."
    ],
    features: [
      { title: "Personalized AI Guidance", description: "Generates custom daily plans based on emotional signals and goals." },
      { title: "Context-Aware Memory System", description: "Recalls past interactions seamlessly via vector retrieval." },
      { title: "Progress Tracking", description: "Monitors momentum points, focus, and behavioral patterns." }
    ],
    timeline: "3 Months",
    gallery: [],
    videos: [],
    techStack: ["React", "Vite", "Firebase", "Supabase", "Node.js", "OpenAI"],
    visualization: "dashboard",
    github: "",
    liveDemo: "",
    status: "Completed",
    year: "2024",
    category: "Generative AI",
    relatedSkills: ["react", "nodejs", "openai"],
    relatedPatents: [],
    relatedResearch: []
  },
  {
    id: "proj_ai_desktop_assistant",
    slug: "ai-desktop-assistant",
    featured: true,
    priority: 2,
    title: "Personal AI Desktop Assistant",
    subtitle: "Voice-Activated Desktop Automation Engine",
    summary: "Personal AI Desktop Assistant (internally developed under the codename 'Jarvis') is a modular desktop application that combines conversational AI, local voice interaction, and operating system automation through a decoupled Python backend and Electron/React frontend. It enables natural voice and text interactions while securely executing desktop actions and maintaining a responsive real-time interface.",
    problem: "Cloud-based AI assistants lack the necessary permissions to securely control local operating systems, while basic local scripts lack intelligent conversational reasoning.",
    solution: "Built a hybrid architecture decoupling heavy local OS access and Vosk speech-to-text on a Python backend from a fluid Electron/React frontend, bridged via WebSockets.",
    architecture: "Python 3.10 Backend, Vosk (Offline Voice), pyttsx3 (TTS), Electron/React Frontend, WebSocket Realtime Hub, Provider API Failover (OpenAI/Gemini/Groq).",
    technicalChallenges: [
      "Managing audio feedback loops: Preventing the assistant's own TTS output from triggering the microphone and causing false interruptions.",
      "Securing desktop automation: Building a strict alias dictionary to prevent arbitrary or malicious code execution.",
      "Decoupling the UI: Ensuring Python's GIL and heavy ML tasks did not freeze the desktop dashboard."
    ],
    implementation: [
      "Engineered a custom WebSocket RealtimeHub to instantly sync Python backend state with the React UI.",
      "Designed a robust ProviderManager to automatically failover across OpenAI, Gemini, and Groq during rate limits.",
      "Developed an IntentParser to cheaply route executable desktop commands without sending unnecessary API calls to cloud LLMs."
    ],
    lessonsLearned: [
      "Decoupling the architecture into Python (for ML/OS) and Electron (for UI) allowed for the best use of domain-specific tooling.",
      "A custom Modular Task Orchestration System can be significantly faster and more predictable than heavy frameworks like LangChain."
    ],
    futureRoadmap: [
      "Replace hardcoded application paths with native Windows Registry lookups.",
      "Upgrade the IntentParser to use a lightweight local LLM (like Llama.cpp)."
    ],
    features: [
      { title: "Offline-First Voice", description: "Zero-latency wake-word detection using local Vosk models." },
      { title: "Dynamic API Failover", description: "Automatically switches between OpenAI, Gemini, and Groq." },
      { title: "Local Desktop Control", description: "Safely opens apps and executes scripts via voice." }
    ],
    timeline: "2 Months",
    gallery: [],
    videos: [],
    techStack: ["Python", "Vosk", "Electron", "React", "WebSockets", "OpenAI"],
    visualization: "desktop-ai",
    github: "",
    liveDemo: "",
    status: "Completed",
    year: "2023",
    category: "Edge AI",
    relatedSkills: ["python", "react", "openai", "electron"],
    relatedPatents: [],
    relatedResearch: []
  },
  {
    id: "proj_plant_disease_detection",
    slug: "plant-disease-detection",
    featured: true,
    priority: 3,
    title: "Plant Disease Detection",
    subtitle: "Edge-Optimized CNN Diagnostic Tool",
    summary: "A mobile application utilizing heavily pruned Convolutional Neural Networks to detect crop diseases offline in remote agricultural areas.",
    problem: "Farmers in remote areas lack internet access, rendering cloud-based diagnostic tools useless.",
    solution: "Developed an extremely lightweight CNN using advanced pruning and quantization techniques to fit the entire model inside a mobile application bundle.",
    architecture: "Model trained in TensorFlow/Keras, converted to TFLite. Mobile app built in React Native.",
    technicalChallenges: [
      "Maintaining high accuracy (>90%) while reducing model size to under 10MB.",
      "Handling varying lighting conditions in user-submitted photos."
    ],
    lessonsLearned: [
      "Data augmentation (rotations, brightness shifts) is more important than network depth in field conditions.",
      "Quantization from float32 to int8 has negligible impact on CNN accuracy for this specific domain."
    ],
    futureRoadmap: [
      "Drone integration for automated aerial scanning."
    ],
    features: [
      { title: "Offline Inference", description: "Runs entirely on-device." },
      { title: "High Accuracy", description: "Identifies 30+ distinct plant diseases." }
    ],
    metrics: [
      { label: "Model Size", value: "[PLACEHOLDER_MODEL_SIZE]" },
      { label: "Inference Time", value: "[PLACEHOLDER_INFERENCE_TIME]" },
      { label: "Accuracy", value: "[PLACEHOLDER_ACCURACY]" }
    ],
    timeline: "4 Months",
    gallery: [],
    videos: [],
    techStack: ["TensorFlow", "Python", "React Native", "TFLite"],
    visualization: "cnn",
    github: "[PLACEHOLDER_GITHUB_LINK]",
    liveDemo: "[PLACEHOLDER_LIVE_LINK]",
    status: "Completed",
    year: "2022",
    category: "Computer Vision",
    relatedSkills: ["tensorflow", "python"],
    relatedPatents: ["pat-02"],
    relatedResearch: [],
    impact: {
      users: "[PLACEHOLDER_USER_COUNT]",
      performance: "[PLACEHOLDER_PERFORMANCE]",
      features: "Quantized CNN, Camera Integration",
      technologies: "TensorFlow Lite, React Native",
      challengesSolved: "Offline AI model compression",
      futureScale: "Drone integration"
    }
  }
];
