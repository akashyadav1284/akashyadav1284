import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AKASH YADAV — Obsidian Architecture",
  description:
    "Full Stack Developer, AI/ML Engineer, and Software Architect. Engineering case studies, 3D technical architecture, and live GitHub telemetry.",
  keywords: [
    "Akash Yadav",
    "akashyadav1284",
    "Software Architect",
    "Full Stack Developer",
    "AI ML Engineer",
    "Next.js",
    "Three.js",
  ],
  authors: [{ name: "Akash Yadav" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#050505] text-[#F4F4F4] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
