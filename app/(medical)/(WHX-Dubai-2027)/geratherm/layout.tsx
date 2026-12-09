import type { Metadata } from "next";
import { DM_Sans, Familjen_Grotesk } from "next/font/google";
import { VideoProvider } from "@/app/_context/VideoContext";
import "./global.css";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Geratherm Medical AG - Advancing Healthcare Through Innovative Medical Technology",
  description:
    "Geratherm is a German medical technology company delivering innovative healthcare solutions in respiratory diagnostics, home care and neonatal MRI systems through precision engineering and decades of experience.",
};

export default function GerathermLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <VideoProvider website="geratherm">
      <div
        // Override the theme font variables with the self-hosted next/font families.
        style={
          {
            "--font-head": `${familjen.style.fontFamily}, sans-serif`,
            "--font-body": `${dmSans.style.fontFamily}, sans-serif`,
          } as React.CSSProperties
        }
        className="font-body bg-white text-[var(--body)] antialiased selection:bg-[var(--primary)] selection:text-white"
      >
        {children}
      </div>
    </VideoProvider>
  );
}
