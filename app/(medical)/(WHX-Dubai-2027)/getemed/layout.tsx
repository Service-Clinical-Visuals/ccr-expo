import type { Metadata } from "next";
import { Familjen_Grotesk, Inter } from "next/font/google";
import { VideoProvider } from "@/app/_context/VideoContext";
import "./global.css";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GETEMED - Patient Monitoring, Cardiac Diagnostics & Telemonitoring",
  description:
    "GETEMED is a German medical technology company from Teltow specializing in patient monitoring, Holter ECG cardiac diagnostics and innovative telemonitoring solutions.",
};

export default function GetemedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <VideoProvider website="getemed">
      <div
        // Override the theme font variables with the self-hosted next/font families.
        style={
          {
            "--font-head": `${familjen.style.fontFamily}, sans-serif`,
            "--font-body": `${inter.style.fontFamily}, sans-serif`,
          } as React.CSSProperties
        }
        className="font-body bg-white text-[var(--body)] antialiased selection:bg-[#0079A3] selection:text-white"
      >
        {children}
      </div>
    </VideoProvider>
  );
}
