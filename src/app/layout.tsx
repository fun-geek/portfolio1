import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meghna Chatterjee | AI Engineer & Product Builder",
  description:
    "AI Engineer, Full Stack Developer, Java Backend Developer & Founder building intelligent production systems — from LLM pipelines and deepfake detection to scalable microservices.",
  keywords: [
    "AI Engineer",
    "Full Stack Developer",
    "Java Backend Developer",
    "Machine Learning",
    "LLM",
    "Gemini API",
    "Next.js",
    "Spring Boot",
    "Computer Vision",
    "Deepfake Detection",
    "AI Agents",
    "Agentic AI",
    "Meghna Chatterjee",
    "Portfolio",
  ],
  authors: [{ name: "Meghna Chatterjee" }],
  creator: "Meghna Chatterjee",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Meghna Chatterjee | AI Engineer & Product Builder",
    description:
      "Building intelligent production systems — LLM pipelines, deepfake detection, agentic AI, and scalable software.",
    siteName: "Meghna Chatterjee Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meghna Chatterjee | AI Engineer & Product Builder",
    description:
      "Building intelligent production systems — LLM pipelines, deepfake detection, agentic AI, and scalable software.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${syne.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-foreground">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
