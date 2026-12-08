/**
 * GBO Medizintechnik Route Layout
 *
 * ARCHITECTURAL REFERENCE:
 * 1. Font Configuration:
 *    - Loads `Cal_Sans`, `Outfit`, and `DM_Sans` via `next/font/google` and injects
 *      `--font-cal-sans`, `--font-outfit`, and `--font-dm-sans` onto `.gbo-fonts`.
 * 2. Scoped CSS & Video Context:
 *    - Injects scoped `globals.css` containing breakpoint REM scales and `.custom-container` rules.
 *    - Wraps children in `<VideoProvider website="GBO Medizintechnik">` for dynamic media lookup.
 */
import type { Metadata } from "next";
import { Cal_Sans, Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

const calSans = Cal_Sans({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-cal-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GBO Medizintechnik - Medical Technology Made in Germany",
  description:
    "gbo Medizintechnik AG combines over 25 years of experience and innovation to deliver high-quality physical therapy devices to healthcare professionals worldwide.",
};

export default function GBOMedizintechnikLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${calSans.variable} ${outfit.variable} ${dmSans.variable} gbo-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full`}
    >
      <VideoProvider website="GBO Medizintechnik">{children}</VideoProvider>
    </div>
  );
}
