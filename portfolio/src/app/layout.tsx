import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AKASH YADAV — BLACK MATTER",
  description:
    "Black Matter Digital Architecture. Full Stack Developer, AI/ML Engineer, 3D Engineering Systems, and Live GitHub Telemetry.",
  keywords: [
    "Akash Yadav",
    "akashyadav1284",
    "Black Matter",
    "Full Stack Developer",
    "AI ML Engineer",
    "Three.js",
    "Next.js",
  ],
  authors: [{ name: "Akash Yadav" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-[#030303] text-[#EEEEEE] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
