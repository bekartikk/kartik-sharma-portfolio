import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SITE_METADATA } from "@/data/metadata";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { LenisProvider } from "@/providers/LenisProvider";
import { MotionProvider } from "@/providers/MotionProvider";
import { CursorProvider } from "@/providers/CursorProvider";
import { AssistantProvider } from "@/providers/AssistantProvider";
import { RecruiterProvider } from "@/providers/RecruiterProvider";
import { AssistantOrb } from "@/components/ui/AssistantOrb";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { PortfolioAssistant } from "@/components/ui/PortfolioAssistant";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", preload: false, display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", preload: false, display: "swap" });

export const viewport: Viewport = {
  themeColor: "#00c3ff",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  keywords: SITE_METADATA.keywords,
  authors: [{ name: SITE_METADATA.author }],
  creator: SITE_METADATA.author,
  publisher: SITE_METADATA.author,
  robots: SITE_METADATA.robots,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    url: "/",
    siteName: SITE_METADATA.title,
    images: [
      {
        url: SITE_METADATA.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_METADATA.title,
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [SITE_METADATA.twitterImage],
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/#person`,
      "name": SITE_METADATA.author,
      "url": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      "jobTitle": "AI Software Engineer",
      "sameAs": [
        "https://github.com/bekartikk",
        "https://www.linkedin.com/in/kartik-sharma-14a938210/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/#website`,
      "url": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      "name": SITE_METADATA.title,
      "description": SITE_METADATA.description,
      "publisher": {
        "@id": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/#person`
      }
    },
    {
      "@type": "CreativeWork",
      "additionalType": ["SoftwareEngineer", "Portfolio"],
      "name": "Kartik Sharma AI Portfolio",
      "author": {
        "@id": `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/#person`
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="beforeInteractive"
        />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased selection:bg-electric-blue selection:text-white`}>
        <RecruiterProvider>
          <ThemeProvider>
            <LenisProvider>
              <MotionProvider>
                <CursorProvider>
                  <AssistantProvider>
                    <main className="w-full flex flex-col relative">
                      {children}
                    </main>
                    <AssistantOrb />
                    <PortfolioAssistant />
                  </AssistantProvider>
                </CursorProvider>
              </MotionProvider>
            </LenisProvider>
          </ThemeProvider>
        </RecruiterProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
