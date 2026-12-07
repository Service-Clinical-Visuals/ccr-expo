import type { Metadata } from "next";
import {
  DM_Sans,
  Exo_2,
  Plus_Jakarta_Sans,
  Instrument_Sans,
} from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-exo2",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-jakarta",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "JFR Medical Instruments GmbH - Advanced Respiratory Care Technology",
  description:
    "German medical technology company specialising in innovative non-invasive homecare ventilation and respiratory therapy devices.",
};

export default function JFRMedicalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${dmSans.variable} ${exo2.variable} ${plusJakartaSans.variable} ${instrumentSans.variable} jfr-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full`}
    >
      <VideoProvider website="JFR-Medical">
        {children}
      </VideoProvider>
    </div>
  );
}
