export interface AboutData {
  whoIAm: {
    intro: string;
    highlights: string[];
  };
  beliefs: string[];
  motivation: string[];
  philosophy: {
    intro: string;
    principles: { title: string; description: string }[];
  };
  currentLearning: {
    intro: string;
    topics: string[];
  };
  recruiterSummary: {
    profile: string[];
    highlights: string[];
  };
}

export const ABOUT_DATA: AboutData = {
  whoIAm: {
    intro: "I am a Computer Science Engineering graduate and an AI-focused software engineer passionate about creating useful technology. My background bridges the gap between software engineering fundamentals and modern web application development. I consider myself a curious learner and problem solver who constantly seeks to understand the root of a challenge before writing a single line of code.",
    highlights: [
      "Computer Science Engineering Graduate",
      "AI-Focused Software Engineer",
      "Web Application Builder",
      "Curious Learner",
      "Research-Oriented Engineer",
      "Problem Solver"
    ]
  },
  beliefs: [
    "Software engineering fundamentals matter above all else.",
    "Good software begins with understanding the problems of the end-user.",
    "AI accelerates engineering productivity but does not replace deep engineering thinking.",
    "Practical, reliable implementation is more valuable than theoretical complexity.",
    "Continuous improvement and learning from experienced engineers are vital.",
    "Collaboration and clear communication are the backbone of great technology.",
    "The ultimate goal of code is to build technology that solves real-world problems."
  ],
  motivation: [
    "Learn emerging technologies continuously.",
    "Apply AI and software advancements responsibly.",
    "Build meaningful, scalable software.",
    "Help organizations create better products.",
    "Contribute beyond assigned work to elevate the entire team.",
    "Continue improving technical and problem-solving abilities.",
    "Learn from experienced teammates and mentors.",
    "Create technology that positively impacts people's daily lives."
  ],
  philosophy: {
    intro: "My engineering philosophy is rooted in the belief that curiosity drives innovation. While AI and new frameworks offer incredible velocity, they must be paired with structured thinking and strong architectural foundations.",
    principles: [
      {
        title: "Engineering Fundamentals",
        description: "Relying on established software principles to build scalable, performant systems."
      },
      {
        title: "Structured Problem Solving",
        description: "Analyzing the root cause before implementing a solution."
      },
      {
        title: "Responsible AI-Assisted Development",
        description: "Using AI to accelerate coding while maintaining full ownership and understanding."
      },
      {
        title: "Ownership of Implementation",
        description: "Writing, testing, and debugging solutions completely."
      },
      {
        title: "Clean Architecture",
        description: "Structuring code for clarity, scalability, and long-term maintainability."
      },
      {
        title: "Continuous Learning",
        description: "Adapting to new paradigms while mastering the underlying concepts."
      },
      {
        title: "Collaboration",
        description: "Valuing code reviews, pair programming, and diverse technical perspectives."
      }
    ]
  },
  currentLearning: {
    intro: "These represent the areas I am actively exploring through hands-on projects, research, and continuous learning.",
    topics: [
      "Advanced AI Applications",
      "Azure Cloud",
      "Modern Full-Stack Development",
      "Prompt Engineering",
      "Software Architecture",
      "Automation Systems",
      "AI Agents"
    ]
  },
  recruiterSummary: {
    profile: [
      "AI-Focused Software Engineer",
      "Computer Science Engineering Graduate",
      "Open to new opportunities"
    ],
    highlights: [
      "Published Patent Application",
      "Two Additional Patent Applications",
      "Published Research Paper",
      "AI-powered software projects",
      "Full-stack web development",
      "Automation",
      "Problem solving",
      "Continuous learning"
    ]
  }
};
