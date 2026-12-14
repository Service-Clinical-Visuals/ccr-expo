/**
 * MedCare Route Layout
 *
 * 1. Font Configuration:
 *    - Uses Next.js font optimization with Google Fonts "Plus Jakarta Sans" (`--font-jakarta`)
 *      and "DM Sans" (`--font-dm-sans`).
 * 2. Video Context:
 *    - Wraps children in `<VideoProvider website="MedCare">` for dynamic media lookup.
 */
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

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
  title: "MedCare Solutions - Precision Orthopaedic Implants & Surgical Instruments",
  description:
    "MedCare Solutions GmbH develops and manufactures high-quality orthopaedic implants and surgical instruments, delivering innovative solutions for orthopaedics and traumatology.",
};

export default function MedCareLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${plusJakartaSans.variable} ${dmSans.variable} medcare-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full`}
    >
      <VideoProvider website="MedCare">{children}</VideoProvider>
    </div>
  );
}
