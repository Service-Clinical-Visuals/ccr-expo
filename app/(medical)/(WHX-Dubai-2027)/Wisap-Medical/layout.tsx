/**
 * Wisap Medical Route Layout
 *
 * ARCHITECTURAL REFERENCE:
 * 1. Font Configuration:
 *    - Loads `Fraunces`, `Inter`, and `DM_Sans` via `next/font/google` and injects
 *      `--font-fraunces`, `--font-inter`, and `--font-dm-sans` onto `.wisap-fonts`.
 * 2. Scoped CSS & Video Context:
 *    - Injects scoped `globals.css` containing breakpoint REM scales and `.custom-container` rules.
 *    - Wraps children in `<VideoProvider website="Wisap Medical">` for dynamic media lookup.
 */
import type { Metadata } from "next";
import { Fraunces, Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WISAP Medical Technology - Minimally Invasive Surgical Solutions",
  description:
    "WISAP is a Germany-based medical technology company specializing in precision-engineered surgical instruments and advanced solutions for minimally invasive procedures.",
};

export default function WisapMedicalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${fraunces.variable} ${inter.variable} ${dmSans.variable} wisap-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full`}
    >
      <VideoProvider website="Wisap Medical">{children}</VideoProvider>
    </div>
  );
}
