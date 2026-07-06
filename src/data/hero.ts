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
    "AI-Focused Software Engineer",
    "Web Application Builder",
    "Problem Solver"
  ],
  description: "Computer Science Engineering graduate with hands-on experience developing AI-powered applications, automation solutions, and full-stack web projects that solve real-world problems. Passionate about Artificial Intelligence, software engineering, and emerging technologies, with practical experience in AI-assisted development, prompt engineering, research, and rapid prototyping. Demonstrated innovation through a published patent, AI research contributions, and self-driven projects. Strong analytical, communication, and problem-solving skills with a continuous learning mindset, eager to build impactful technology and grow in dynamic, innovation-focused teams.",
  imagePath: "/profile.jpg",
  buttons: {
    primary: { text: "Explore My Work", link: "#projects" },
    secondary: { text: "Download Resume", link: "/resume.pdf" },
    tertiary: { text: "Email Me", link: "mailto:bekartikk2580@gmail.com" }
  },
  engineeringHighlights: [
    "AI Product Builder",
    "Full-Stack Developer",
    "Prompt Engineering",
    "Automation Solutions",
    "Continuous Learning"
  ],
  achievements: [
    "1 Published Patent",
    "2 Patent Applications",
    "1 Published Research Paper",
    "AI Product Builder",
    "Computer Science Engineering Graduate"
  ]
};
