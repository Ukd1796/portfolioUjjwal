import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ujjwal Kumar — Researcher & Builder",
  description:
    "Ujjwal Kumar is a federated learning researcher and entrepreneur building at the intersection of AI, autonomous systems, and data infrastructure.",
  keywords: [
    "Ujjwal Kumar",
    "federated learning",
    "machine learning",
    "portfolio",
    "researcher",
    "entrepreneur",
    "DonutData",
    "Tactiq",
  ],
  authors: [{ name: "Ujjwal Kumar" }],
  openGraph: {
    title: "Ujjwal Kumar — Researcher & Builder",
    description:
      "Federated learning researcher and entrepreneur building at the intersection of AI, autonomous systems, and data infrastructure.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ujjwal Kumar — Researcher & Builder",
    description:
      "Federated learning researcher and entrepreneur building at the intersection of AI, autonomous systems, and data infrastructure.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#07070f] text-white">{children}</body>
    </html>
  );
}
