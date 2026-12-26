export interface SiteMetadata {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  ogImage?: string;
  twitterImage?: string;
  robots: string;
}

export function getSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed.origin;
      }
    } catch {
      return null;
    }
  }

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }

  return null;
}

export const SITE_METADATA: SiteMetadata = {
  title: "Kartik Sharma | AI Engineer & Full-Stack Developer",
  description: "Portfolio of Kartik Sharma, an AI Engineer building intelligent, scalable, and autonomous software systems.",
  keywords: ["AI Engineer", "Full-Stack Developer", "Next.js", "React", "Python", "Generative AI", "RAG"],
  author: "Kartik Sharma",
  ogImage: "/og-image.jpg",
  twitterImage: "/og-image.jpg",
  robots: "index, follow"
};
