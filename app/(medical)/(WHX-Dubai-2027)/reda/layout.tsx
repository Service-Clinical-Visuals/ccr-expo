import type { Metadata } from "next";
import { Poppins, Urbanist } from "next/font/google";
import { VideoProvider } from "@/app/_context/VideoContext";
import "./global.css";

// Closest Google Fonts match for the design's Gilroy headings.
const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["800"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "REDA Instrumente GmbH - Precision Surgical Instruments",
  description:
    "REDA Instrumente is a German medical instrument manufacturer from Tuttlingen producing high-quality surgical and diagnostic instruments for diverse surgical disciplines.",
};

export default function RedaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <VideoProvider website="reda">
      <div
        // Override the theme font variables with the self-hosted next/font families.
        style={
          {
            "--font-head": `Gilroy, ${urbanist.style.fontFamily}, sans-serif`,
            "--font-body": `${poppins.style.fontFamily}, sans-serif`,
          } as React.CSSProperties
        }
        className="font-body bg-white text-[var(--body)] antialiased selection:bg-[#DF127F] selection:text-white"
      >
        {children}
      </div>
    </VideoProvider>
  );
}
