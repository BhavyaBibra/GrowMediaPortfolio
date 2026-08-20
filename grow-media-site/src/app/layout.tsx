import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grow Media — Branding, Digi Media & Strategies",
  description:
    "Grow Media is a full-service branding and digital media agency. 2+ years of expertise, 25M+ organic views delivered, and 20+ brands across automobile, real estate, architecture, fashion, and F&B.",
  keywords: [
    "Grow Media",
    "social media agency",
    "branding agency",
    "performance marketing",
    "digital media agency India",
  ],
  openGraph: {
    title: "Grow Media — Branding, Digi Media & Strategies",
    description:
      "25M+ organic views delivered. 20+ brands across 6 industries. Branding, content, and performance marketing under one roof.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#0a0a18] antialiased">
        {children}
      </body>
    </html>
  );
}
