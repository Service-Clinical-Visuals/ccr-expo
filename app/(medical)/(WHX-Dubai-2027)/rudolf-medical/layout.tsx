/**
 * RUDOLF Medical Route Layout
 *
 * Loads Space Grotesk, DM Sans, Inter, Plus Jakarta Sans, and JetBrains Mono
 * via `next/font/google` so all font weights are preloaded and bound to CSS
 * variables for `globals.css` and Tailwind `@theme inline`.
 */
import type { Metadata } from "next";
import {
  Space_Grotesk,
  DM_Sans,
  Inter,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";
import SmoothAOS from "./_components/SmoothAOS";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RUDOLF Medical - German Medical Technology",
  description:
    "Precision in Every Instrument. Excellence in Every Procedure. High-quality surgical instruments and medical devices engineered in Germany.",
};

export default function RudolfMedicalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} rudolf-fonts min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] antialiased overflow-x-hidden relative w-full`}
    >
      <SmoothAOS />
      <VideoProvider website="rudolf-medical">{children}</VideoProvider>
    </div>
  );
}
