import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { VideoProvider } from "@/app/_context/VideoContext";
import "./global.css";

// Closest Google Fonts match for the design's geometric sans.
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RG Medical - Minimal Invasive Surgery Products",
  description:
    "RG Medical is a worldwide market leader and pioneer in ISO certified Minimal Invasive Surgery products: endoscopes, video systems, surgical instruments and disposables.",
};

export default function RgTechnologyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <VideoProvider website="rg-technology">
      <div
        // Override the theme font variables with the self-hosted next/font family.
        style={
          {
            "--font-head": `${dmSans.style.fontFamily}, sans-serif`,
            "--font-body": `${dmSans.style.fontFamily}, sans-serif`,
          } as React.CSSProperties
        }
        className="font-body bg-white text-[var(--body)] antialiased selection:bg-[#D01A25] selection:text-white"
      >
        {children}
      </div>
    </VideoProvider>
  );
}
