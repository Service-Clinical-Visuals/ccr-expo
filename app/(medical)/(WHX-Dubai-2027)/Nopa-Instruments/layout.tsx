/**
 * Nopa Instruments Route Layout
 *
 * ARCHITECTURAL REFERENCE:
 * 1. Font Configuration:
 *    - Loads DM Sans (primary headings), Inter (secondary body/UI), and Poppins via `next/font/google`,
 *      injected as CSS variables (`--font-dm-sans`, `--font-inter`, `--font-poppins`).
 * 2. Scoped CSS & Video Context:
 *    - Injects scoped `globals.css` containing breakpoint REM scales and `.custom-container` definitions.
 *    - Wraps children in `<VideoProvider website="Nopa-Instruments">` for dynamic media lookup.
 */
import type { Metadata } from "next";
import { DM_Sans, Inter, Poppins } from "next/font/google";
import "./globals.css";
import { VideoProvider } from "@/app/_context/VideoContext";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nopa Instruments - Precision in Every Instrument",
  description:
    "For over 35 years, Nopa Instruments has delivered high-quality surgical, endoscopic, dental, and veterinary instruments to customers in over 120 countries worldwide.",
};

export default function NopaInstrumentsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${dmSans.variable} ${inter.variable} ${poppins.variable} nopa-fonts min-h-screen bg-white antialiased overflow-x-hidden relative w-full`}
    >
      <VideoProvider website="Nopa-Instruments">
        {children}
      </VideoProvider>
    </div>
  );
}
