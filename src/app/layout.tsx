import type { Metadata } from "next";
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
import { PortfolioAssistant } from "@/components/ui/PortfolioAssistant";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", preload: false });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  keywords: SITE_METADATA.keywords,
  authors: [{ name: SITE_METADATA.author }],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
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
      </body>
    </html>
  );
}
