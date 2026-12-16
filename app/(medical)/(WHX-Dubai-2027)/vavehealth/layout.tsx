/**
 * Vave Health Route Layout
 *
 * 1. Font Configuration:
 *    - Loads Inter and Barlow Condensed via next/font/google as CSS variables (`--font-inter`, `--font-barlow`).
 *    - Loads Clash Display via Fontshare stylesheet link so it is never dropped by CSS bundler @import ordering.
 * 2. Scoped CSS & Video Context:
 *    - Injects scoped `globals.css` containing breakpoint REM scales and `.custom-container` definitions.
 *    - Wraps children in `<VideoProvider website="vavehealth">` for dynamic media lookup.
 */
import type { Metadata } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vave Health - Portable Handheld Ultrasound",
  description:
    "Portable, affordable, and simple point-of-care ultrasound technology designed to make medical imaging limitless.",
};

export default function VaveHealthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${inter.variable} ${barlowCondensed.variable} vavehealth-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full`}
    >
      <link
        rel="stylesheet"
        href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
      />
      <VideoProvider website="vavehealth">{children}</VideoProvider>
    </div>
  );
}
