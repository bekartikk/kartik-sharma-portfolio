export interface SiteMetadata {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  ogImage: string;
  twitterImage: string;
  canonical: string;
  robots: string;
}

export const SITE_METADATA: SiteMetadata = {
  title: "Kartik Sharma | AI Engineer & Full-Stack Developer",
  description: "Portfolio of Kartik, an AI Engineer building intelligent, scalable, and autonomous software systems.",
  keywords: ["AI Engineer", "Full-Stack Developer", "Next.js", "React", "Python", "Generative AI", "RAG"],
  author: "Kartik",
  ogImage: "/og-image.jpg",
  twitterImage: "/twitter-image.jpg",
  canonical: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  robots: "index, follow"
};
