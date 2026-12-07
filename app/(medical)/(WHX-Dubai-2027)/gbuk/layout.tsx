import type { Metadata } from "next";
import { Catamaran, DM_Sans } from "next/font/google";
import { VideoProvider } from "@/app/_context/VideoContext";
import "./global.css";

const catamaran = Catamaran({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GBUK Group - Innovative Medical Devices & Healthcare Solutions",
  description:
    "GBUK Group is a UK-based medical technology company established in 2008, specialising in innovative medical devices for endourology, enteral feeding, patient handling and more.",
};

export default function GbukLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <VideoProvider website="gbuk">
      <div
        // Override the theme font variables with the self-hosted next/font families.
        style={
          {
            "--font-head": `${catamaran.style.fontFamily}, sans-serif`,
            "--font-body": `${dmSans.style.fontFamily}, sans-serif`,
          } as React.CSSProperties
        }
        className="font-body bg-white text-[var(--body)] antialiased selection:bg-[#C2185B] selection:text-white"
      >
        {children}
      </div>
    </VideoProvider>
  );
}
