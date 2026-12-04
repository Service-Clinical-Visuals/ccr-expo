/**
 * KaWe Route Layout
 *
 * 1. Font Configuration:
 *    - Loads `Plus_Jakarta_Sans` (--font-jakarta) and `DM_Sans` (--font-dm-sans) via `next/font/google`.
 * 2. Scoped CSS & Video Context:
 *    - Injects scoped `globals.css` containing breakpoint REM scales and `.custom-container` rules.
 *    - Wraps children in `<VideoProvider website="kawe">` for dynamic media lookup.
 * 3. Smooth Scrolling:
 *    - Mounts `<SmoothAOS />` to manage Lenis smooth scrolling and AOS animation triggers.
 */
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";
import SmoothAOS from "./_components/SmoothAOS";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KaWe - Precision in Medical Diagnostics Since 1890",
  description:
    "KIRCHNER & WILHELM GmbH + Co. KG — Family-owned German medical diagnostic instrument manufacturing since 1890.",
};

export default function KaWeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${plusJakartaSans.variable} ${dmSans.variable} kawe-fonts min-h-screen bg-white text-[#111111] antialiased overflow-x-hidden relative w-full`}
    >
      <SmoothAOS />
      <VideoProvider website="kawe">{children}</VideoProvider>
    </div>
  );
}
