/**
 * Genostis AG Route Layout
 *
 * Scoped CSS, Cal Sans & Outfit font variables, and VideoProvider wrapper.
 */
import type { Metadata } from "next";
import { Cal_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

const calSans = Cal_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cal-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Genostis AG - Swiss Osteosynthesis Implant Systems",
  description:
    "Swiss manufacturer of cost-effective osteosynthesis implant systems with EU-MDR certification and FDA clearance, ensuring quality, safety, reliability, and advanced surgical solutions.",
};

export default function GenostisLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${calSans.variable} ${outfit.variable} genostis-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full`}
    >
      <VideoProvider website="genostis-ag">{children}</VideoProvider>
    </div>
  );
}
