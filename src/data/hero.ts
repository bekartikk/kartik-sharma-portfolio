export interface HeroData {
  name: string;
  titles: string[];
  description: string;
  imagePath: string;
  buttons: {
    primary: { text: string; link: string };
    secondary: { text: string; link: string };
    tertiary: { text: string; link: string };
  };
  engineeringHighlights: string[];
  achievements: string[];
}

export const HERO_DATA: HeroData = {
  name: "Kartik Sharma",
  titles: [
    "AI Software Engineer",
    "Full-Stack Developer",
    "GenAI Product Builder"
  ],
  description: "I am an AI Software Engineer specializing in building intelligent, scalable full-stack applications. With a robust foundation in Computer Science and a focus on Generative AI, I architect solutions that bridge complex machine learning capabilities with intuitive, high-performance web experiences. My work spans rapid prototyping, advanced prompt engineering, and published patent application and AI research—driven by a relentless focus on solving real-world problems and delivering immediate business value.",
  imagePath: "/profile.jpg",
  buttons: {
    primary: { text: "Explore My Work", link: "#projects" },
    secondary: { text: "Download Resume", link: "/resume.pdf" },
    tertiary: { text: "Email Me", link: "mailto:bekartikk2580@gmail.com" }
  },
  engineeringHighlights: [
    "AI Architecture",
    "Full-Stack Engineering",
    "Advanced Prompt Engineering",
    "Workflow Automation",
    "Rapid Prototyping"
  ],
  achievements: [
    "1 Published Patent Application",
    "2 Patent Applications",
    "1 Published Research Paper",
    "AI Product Builder",
    "Computer Science Engineering Graduate"
  ]
};
