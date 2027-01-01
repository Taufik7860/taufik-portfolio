import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import CustomCursor from "./components/CustomCursor";
import PortfolioLightControl from "./components/PortfolioLightControl";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#08070c",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://taufik-ali-portfolio.vercel.app"
  ),
  title: "Taufik Ali — Data Science & AI/ML",
  description:
    "Portfolio of Taufik Ali, an aspiring data scientist and AI/ML enthusiast building useful things with data, intelligent systems, and IoT.",
  openGraph: {
    title: "Taufik Ali — Data Science & AI/ML",
    description:
      "Exploring intelligence. Engineering the future. Discover Taufik Ali's projects in data science, AI, machine learning, and IoT.",
    type: "website",
    url: "https://taufik-ali-portfolio.vercel.app",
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
      <body className="min-h-full flex flex-col">

        {children}

        {/* Premium Neural Intelligence Cursor */}
        <CustomCursor />

        {/* Portfolio Light Control */}
        <PortfolioLightControl />

      </body>
    </html>
  );
}