import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SITE_METADATA, getSiteUrl } from "@/data/metadata";
import { CONTACT_DATA } from "@/data/contact";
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

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#00c3ff",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  keywords: SITE_METADATA.keywords,
  authors: [{ name: SITE_METADATA.author }],
  creator: SITE_METADATA.author,
  publisher: SITE_METADATA.author,
  robots: SITE_METADATA.robots,
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    ...(siteUrl ? { url: "/" } : {}),
    siteName: SITE_METADATA.title,
    ...(SITE_METADATA.ogImage
      ? {
          images: [
            {
              url: SITE_METADATA.ogImage,
              width: 1200,
              height: 630,
              alt: SITE_METADATA.title,
            },
          ],
        }
      : {}),
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: SITE_METADATA.twitterImage ? "summary_large_image" : "summary",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    ...(SITE_METADATA.twitterImage ? { images: [SITE_METADATA.twitterImage] } : {}),
  },
};

const personId = siteUrl ? `${siteUrl}/#person` : "#person";
const websiteId = siteUrl ? `${siteUrl}/#website` : "#website";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: SITE_METADATA.author,
      ...(siteUrl ? { url: siteUrl } : {}),
      jobTitle: "AI Software Engineer",
      sameAs: [CONTACT_DATA.github, CONTACT_DATA.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      ...(siteUrl ? { url: siteUrl } : {}),
      name: SITE_METADATA.title,
      description: SITE_METADATA.description,
      publisher: {
        "@id": personId,
      },
    },
    {
      "@type": "CreativeWork",
      name: "Kartik Sharma AI Portfolio",
      description: SITE_METADATA.description,
      ...(siteUrl ? { url: siteUrl } : {}),
      author: {
        "@id": personId,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased selection:bg-electric-blue selection:text-deep-space`}>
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
