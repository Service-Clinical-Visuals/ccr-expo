/**
 * Prime Medical Route Layout
 *
 * 1. Font Configuration:
 *    - Loads Google Fonts "Orbitron" (primary/headings) and "Baloo Thambi 2" (secondary/body)
 *      via `next/font/google` and exposes `--font-orbitron` and `--font-baloo` CSS variables.
 * 2. Scoped CSS & Video Context:
 *    - Injects scoped `globals.css` containing breakpoint REM scales and container definitions.
 *    - Wraps children in `<VideoProvider website="prime-medical">` for dynamic media lookup.
 */
import type { Metadata } from "next";
import { Orbitron, Baloo_Thambi_2 } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const balooThambi2 = Baloo_Thambi_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prime Medical Solutions - Pressure Care & Medical Devices",
  description:
    "PRIME Medical Solutions brings decades of experience and extensive research to pressure ulcer prevention, treatment, and patient care.",
};

export default function PrimeMedicalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${orbitron.variable} ${balooThambi2.variable} prime-fonts min-h-screen bg-[var(--color-background)] antialiased overflow-x-hidden relative w-full`}
    >
      <VideoProvider website="prime-medical">
        {children}
      </VideoProvider>
    </div>
  );
}
