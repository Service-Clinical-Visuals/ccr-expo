import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "INBENTUS Medical - Medical Technology at the Service of Everyone",
  description:
    "INBENTUS is a Spain-based medical technology company specializing in advanced mechanical ventilators and innovative respiratory care solutions.",
};

export default function InbentusMedicalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${spaceGrotesk.variable} ${inter.variable} inbentus-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full`}
    >
      <VideoProvider website="INBENTUS-Medical">{children}</VideoProvider>
    </div>
  );
}
