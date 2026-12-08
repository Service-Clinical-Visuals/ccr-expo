import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { VideoProvider } from "@/app/_context/VideoContext";
import "./global.css";

const spaceGrotesk = Space_Grotesk({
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
  title: "Ingenious Medical - Innovative Solutions For Modern Surgery",
  description:
    "Ingenious Medical GmbH, Freiburg im Breisgau, develops high-quality endoscopic, gynecological, laparoscopic, urological and open surgery instruments and AR technologies for operating rooms worldwide.",
};

export default function IngeniousLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <VideoProvider website="ingenious">
      <div
        // Override the theme font variables with the self-hosted next/font families.
        style={
          {
            "--font-head": `${spaceGrotesk.style.fontFamily}, sans-serif`,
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
